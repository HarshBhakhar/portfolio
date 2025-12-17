from pydantic import BaseModel, Field, EmailStr,ConfigDict
from typing import Optional
from datetime import datetime
import uuid


class ContactMessageCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    subject: str
    message: str

    model_config = ConfigDict(extra="ignore")

class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: str
    message: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    read: bool = False

    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }
