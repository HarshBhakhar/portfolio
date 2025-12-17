from fastapi import APIRouter, HTTPException, status
from models.contact import ContactMessage, ContactMessageCreate
from typing import List
import logging

logger = logging.getLogger(__name__)

router = APIRouter()


async def get_db():
    """Dependency to get database instance"""
    from server import db
    return db


@router.post("/contact", status_code=status.HTTP_201_CREATED)
async def create_contact_message(contact_data: ContactMessageCreate):
    """
    Submit a contact form message
    """
    try:
        db = await get_db()
        
        # Create contact message object
        contact_message = ContactMessage(**contact_data.dict())
        
        # Insert into database
        result = await db.contact_messages.insert_one(contact_message.dict())
        
        logger.info(f"Contact message created with id: {contact_message.id}")
        
        return {
            "success": True,
            "message": "Message sent successfully! I'll get back to you soon.",
            "id": contact_message.id
        }
    
    except Exception as e:
        logger.error(f"Error creating contact message: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to send message. Please try again later."
        )


@router.get("/contact", response_model=List[ContactMessage])
async def get_contact_messages():
    """
    Get all contact messages (for admin/future use)
    """
    try:
        db = await get_db()
        
        # Fetch all messages sorted by created_at descending
        messages = await db.contact_messages.find().sort("created_at", -1).to_list(100)
        
        return [ContactMessage(**msg) for msg in messages]
    
    except Exception as e:
        logger.error(f"Error fetching contact messages: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch messages"
        )


@router.get("/contact/count")
async def get_contact_count():
    """
    Get count of contact messages
    """
    try:
        db = await get_db()
        total = await db.contact_messages.count_documents({})
        unread = await db.contact_messages.count_documents({"read": False})
        
        return {
            "total": total,
            "unread": unread,
            "read": total - unread
        }
    
    except Exception as e:
        logger.error(f"Error getting message count: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to get message count"
        )
