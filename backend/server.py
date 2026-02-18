from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

app = FastAPI(title="QR-ResQ API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)


# ── Models ──────────────────────────────────────────────────────────────────

class ContactForm(BaseModel):
    name: str
    email: str
    phone: str
    message: str


class PartnerForm(BaseModel):
    name: str
    business: str
    city: str
    phone: str
    email: str
    message: Optional[str] = ""


# ── Routes ──────────────────────────────────────────────────────────────────

@api_router.get("/")
async def root():
    return {"message": "QR-ResQ API is live", "status": "ok"}


@api_router.post("/contact")
async def submit_contact(form: ContactForm):
    doc = form.model_dump()
    doc["id"] = str(uuid.uuid4())
    doc["type"] = "contact"
    doc["timestamp"] = datetime.now(timezone.utc).isoformat()
    doc["status"] = "new"
    await db.inquiries.insert_one(doc)
    logger.info(f"Contact form submitted: {form.name} ({form.email})")
    return {"success": True, "message": "Contact form submitted successfully"}


@api_router.post("/partner")
async def submit_partner(form: PartnerForm):
    doc = form.model_dump()
    doc["id"] = str(uuid.uuid4())
    doc["type"] = "partner"
    doc["timestamp"] = datetime.now(timezone.utc).isoformat()
    doc["status"] = "new"
    await db.inquiries.insert_one(doc)
    logger.info(f"Partner application submitted: {form.name} from {form.city}")
    return {"success": True, "message": "Partner application submitted successfully"}


@api_router.get("/inquiries")
async def get_inquiries(type: Optional[str] = None):
    query = {}
    if type:
        query["type"] = type
    items = await db.inquiries.find(query, {"_id": 0}).sort("timestamp", -1).to_list(100)
    return items


# ── App Setup ────────────────────────────────────────────────────────────────

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
