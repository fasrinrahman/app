# Smart Print — Backend Contracts (Contact + Admin)

## Purpose
Backend will store **Contact form submissions** in MongoDB and provide a simple **password-protected admin** API to view/manage messages and change the admin password.

> Frontend uses `process.env.REACT_APP_BACKEND_URL` and calls all routes under `/api/*`.
> Backend uses `MONGO_URL` from `backend/.env`.

---

## Mongo Collections

### `contact_messages`
- `_id`: Mongo ObjectId
- `id`: string (uuid)
- `name`: string
- `phone`: string
- `message`: string
- `status`: `"new" | "contacted" | "resolved"`
- `created_at`: datetime (UTC)
- `updated_at`: datetime (UTC)

### `settings`
- `_id`: `"admin"`
- `admin_password_hash`: string
- `updated_at`: datetime (UTC)

### `admin_sessions`
- `_id`: string (session token)
- `created_at`: datetime (UTC)
- `expires_at`: datetime (UTC)  
  (TTL index to auto-expire)

---

## Public API

### POST `/api/contact/messages`
Create a new contact message.

**Request**
```json
{ "name": "", "phone": "", "message": "" }
```

**Response**
```json
{ "id": "uuid", "name": "", "phone": "", "message": "", "status": "new", "created_at": "ISO", "updated_at": "ISO" }
```

---

## Admin Auth

### POST `/api/admin/login`
**Request**
```json
{ "password": "admin123" }
```

**Response**
```json
{ "token": "...", "expires_at": "ISO" }
```

### Auth header
All admin endpoints require:
`Authorization: Bearer <token>`

### POST `/api/admin/logout`
Invalidates current token.

### POST `/api/admin/change-password`
**Request**
```json
{ "current_password": "...", "new_password": "..." }
```

**Response**
```json
{ "ok": true }
```

---

## Admin Message Management

### GET `/api/admin/messages?status=&q=&limit=&skip=`
Returns messages (newest first). Supports:
- `status`: optional
- `q`: optional search across name/phone/message
- `limit` default 100 (max 500)
- `skip` default 0

### PATCH `/api/admin/messages/{id}`
**Request**
```json
{ "status": "contacted" }
```

### DELETE `/api/admin/messages/{id}`
Deletes message.

---

## Frontend Integration Notes

### What remains MOCKED
- Services list, testimonials, FAQ remain in `src/mock.js` (static content).

### What will be integrated
- Contact form submission will POST to `/api/contact/messages`.
- New Admin page at `/admin`:
  - Login with password (default `admin123`)
  - View/search messages
  - Change password
  - Mark status + delete
