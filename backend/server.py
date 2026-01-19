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