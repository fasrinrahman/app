from fastapi import FastAPI, APIRouter, Depends, HTTPException, Header
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Literal
import uuid
from datetime import datetime, timezone, timedelta

from passlib.context import CryptContext


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


# -----------------------------
# Models
# -----------------------------
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field


# -----------------------------
# Admin auth helpers
# -----------------------------
ADMIN_SETTINGS_ID = "admin"
DEFAULT_ADMIN_PASSWORD = "admin123"
SESSION_TTL_HOURS = 24


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


def _hash_password(password: str) -> str:
    return pwd_context.hash(password)


def _verify_password(password: str, password_hash: str) -> bool:
    try:
        return pwd_context.verify(password, password_hash)
    except Exception:
        return False


async def _ensure_admin_settings():
    existing = await db.settings.find_one({"_id": ADMIN_SETTINGS_ID})
    if existing and existing.get("admin_password_hash"):
        return

    await db.settings.update_one(
        {"_id": ADMIN_SETTINGS_ID},
        {
            "$set": {
                "admin_password_hash": _hash_password(DEFAULT_ADMIN_PASSWORD),
                "updated_at": utcnow(),
            }
        },
        upsert=True,
    )

# -----------------------------
# Contact endpoints
# -----------------------------
@api_router.post("/contact/messages", response_model=ContactMessage)
async def create_contact_message(payload: ContactMessageCreate):
    name = payload.name.strip()
    phone = payload.phone.strip()
    message = payload.message.strip()

@app.on_event("startup")
async def startup_tasks():
    # Ensure admin password exists (default is admin123, can be changed via API)
    await _ensure_admin_settings()

    # TTL index for session expiry (safe to call multiple times)
    try:
        await db.admin_sessions.create_index("expires_at", expireAfterSeconds=0)
    except Exception as e:
        logger.warning(f"Could not ensure TTL index for admin_sessions: {e}")


    if not name or not phone or not message:
        raise HTTPException(status_code=400, detail="name, phone, and message are required")

    now = utcnow()
    msg = ContactMessage(
        id=str(uuid.uuid4()),
        name=name,
        phone=phone,
        message=message,
        status="new",
        created_at=now,
        updated_at=now,
    )

    doc = msg.model_dump()
    await db.contact_messages.insert_one(doc)
    return msg


# -----------------------------
# Admin endpoints
# -----------------------------
@api_router.post("/admin/login", response_model=AdminLoginResponse)
async def admin_login(payload: AdminLoginRequest):
    await _ensure_admin_settings()

    settings = await db.settings.find_one({"_id": ADMIN_SETTINGS_ID})
    if not settings or not settings.get("admin_password_hash"):
        raise HTTPException(status_code=500, detail="Admin settings not initialized")

    if not _verify_password(payload.password, settings["admin_password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid password")

    return await _create_admin_session()


@api_router.post("/admin/logout")
async def admin_logout(token: str = Depends(require_admin)):
    await db.admin_sessions.delete_one({"_id": token})
    return {"ok": True}


@api_router.post("/admin/change-password")
async def admin_change_password(
    payload: AdminChangePasswordRequest, token: str = Depends(require_admin)
):
    await _ensure_admin_settings()
    settings = await db.settings.find_one({"_id": ADMIN_SETTINGS_ID})
    if not settings or not settings.get("admin_password_hash"):
        raise HTTPException(status_code=500, detail="Admin settings not initialized")

    if not _verify_password(payload.current_password, settings["admin_password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid current password")

    new_pw = payload.new_password.strip()
    if len(new_pw) < 6:
        raise HTTPException(status_code=400, detail="New password must be at least 6 characters")

    await db.settings.update_one(
        {"_id": ADMIN_SETTINGS_ID},
        {"$set": {"admin_password_hash": _hash_password(new_pw), "updated_at": utcnow()}},
        upsert=True,
    )

    # Invalidate all sessions after password change
    await db.admin_sessions.delete_many({})
    return {"ok": True}


@api_router.get("/admin/messages", response_model=List[ContactMessage])
async def admin_list_messages(
    status: Optional[str] = None,
    q: Optional[str] = None,
    limit: int = 100,
    skip: int = 0,
    token: str = Depends(require_admin),
):
    _ = token
    limit = max(1, min(int(limit), 500))
    skip = max(0, int(skip))

    query: dict = {}
    if status in {"new", "contacted", "resolved"}:
        query["status"] = status

    if q:
        qs = q.strip()
        if qs:
            query["$or"] = [
                {"name": {"$regex": qs, "$options": "i"}},
                {"phone": {"$regex": qs, "$options": "i"}},
                {"message": {"$regex": qs, "$options": "i"}},
            ]

    docs = (
        await db.contact_messages.find(query, {"_id": 0})
        .sort("created_at", -1)
        .skip(skip)
        .limit(limit)
        .to_list(length=limit)
    )

    # Convert string dates to datetime if needed
    for d in docs:
        for k in ("created_at", "updated_at"):
            if isinstance(d.get(k), str):
                try:
                    d[k] = datetime.fromisoformat(d[k])
                except Exception:
                    d[k] = utcnow()

    return [ContactMessage(**d) for d in docs]


@api_router.patch("/admin/messages/{message_id}", response_model=ContactMessage)
async def admin_update_message(
    message_id: str,
    payload: AdminMessageUpdate,
    token: str = Depends(require_admin),
):
    _ = token
    now = utcnow()
    result = await db.contact_messages.update_one(
        {"id": message_id},
        {"$set": {"status": payload.status, "updated_at": now}},
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Message not found")

    doc = await db.contact_messages.find_one({"id": message_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Message not found")

    for k in ("created_at", "updated_at"):
        if isinstance(doc.get(k), str):
            try:
                doc[k] = datetime.fromisoformat(doc[k])
            except Exception:
                doc[k] = utcnow()

    return ContactMessage(**doc)


@api_router.delete("/admin/messages/{message_id}")
async def admin_delete_message(message_id: str, token: str = Depends(require_admin)):
    _ = token
    result = await db.contact_messages.delete_one({"id": message_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Message not found")
    return {"ok": True}



async def _create_admin_session() -> AdminLoginResponse:
    token = str(uuid.uuid4())
    expires_at = utcnow() + timedelta(hours=SESSION_TTL_HOURS)
    await db.admin_sessions.insert_one(
        {
            "_id": token,
            "created_at": utcnow(),
            "expires_at": expires_at,
        }
    )
    return AdminLoginResponse(token=token, expires_at=expires_at)


async def _get_bearer_token(authorization: Optional[str] = Header(default=None)) -> str:
    if not authorization:
        raise HTTPException(status_code=401, detail="Missing Authorization header")

    parts = authorization.split(" ")
    if len(parts) != 2 or parts[0].lower() != "bearer" or not parts[1].strip():
        raise HTTPException(status_code=401, detail="Invalid Authorization header")
    return parts[1].strip()


async def require_admin(token: str = Depends(_get_bearer_token)) -> str:
    doc = await db.admin_sessions.find_one({"_id": token})
    if not doc:
        raise HTTPException(status_code=401, detail="Invalid session")

    exp = doc.get("expires_at")
    if isinstance(exp, str):
        try:
            exp = datetime.fromisoformat(exp)
        except Exception:
            exp = None

    if not exp or exp < utcnow():
        await db.admin_sessions.delete_one({"_id": token})
        raise HTTPException(status_code=401, detail="Session expired")

    return token

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class ContactMessageCreate(BaseModel):
    name: str
    phone: str
    message: str


class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str
    name: str
    phone: str
    message: str
    status: Literal["new", "contacted", "resolved"] = "new"
    created_at: datetime
    updated_at: datetime


class AdminLoginRequest(BaseModel):
    password: str


class AdminLoginResponse(BaseModel):
    token: str
    expires_at: datetime


class AdminChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str


class AdminMessageUpdate(BaseModel):
    status: Literal["new", "contacted", "resolved"]

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()