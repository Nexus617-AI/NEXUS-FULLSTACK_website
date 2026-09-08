from fastapi import Depends
from fastapi import FastAPI
from fastapi import HTTPException
from fastapi.middleware.cors import CORSMiddleware

from sqlalchemy.orm import Session

from database import Base
from database import engine
from database import get_db

from models import Message

from schemas import MessageCreate
from schemas import MessageResponse


# ==========================================
# APPLICATION
# ==========================================

app = FastAPI(
    title="NEXUS API",
    description="Backend API for NEXUS Full-Stack project",
    version="1.0.0"
)


# ==========================================
# DATABASE
# ==========================================

Base.metadata.create_all(
    bind=engine
)


# ==========================================
# CORS
# ==========================================

app.add_middleware(
    CORSMiddleware,

    allow_origins=["https://nexus-fullstack-website-1.onrender.com"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)


# ==========================================
# ROOT
# ==========================================

@app.get("/")
def root():

    return {
        "success": True,
        "message": "NEXUS API is running"
    }


# ==========================================
# HEALTH CHECK
# ==========================================

@app.get("/api/health")
def health():

    return {
        "status": "ok"
    }


# ==========================================
# CREATE MESSAGE
# ==========================================

@app.post(
    "/api/messages",
    response_model=MessageResponse
)
def create_message(
    data: MessageCreate,
    db: Session = Depends(get_db)
):

    name = data.name.strip()

    message_text = data.message.strip()


    if not name:

        raise HTTPException(
            status_code=400,
            detail="Name cannot be empty"
        )


    if not message_text:

        raise HTTPException(
            status_code=400,
            detail="Message cannot be empty"
        )


    if len(name) > 100:

        raise HTTPException(
            status_code=400,
            detail="Name is too long"
        )


    if len(message_text) > 5000:

        raise HTTPException(
            status_code=400,
            detail="Message is too long"
        )


    new_message = Message(

        name=name,

        email=str(data.email),

        message=message_text

    )


    db.add(new_message)

    db.commit()

    db.refresh(new_message)


    return new_message


# ==========================================
# GET ALL MESSAGES
# ==========================================

@app.get(
    "/api/messages",
    response_model=list[MessageResponse]
)
def get_messages(
    db: Session = Depends(get_db)
):

    messages = (
        db.query(Message)
        .order_by(Message.created_at.desc())
        .all()
    )


    return messages