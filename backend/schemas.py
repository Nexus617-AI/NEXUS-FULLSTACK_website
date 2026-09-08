from datetime import datetime

from pydantic import BaseModel
from pydantic import EmailStr
from pydantic import ConfigDict


class MessageCreate(BaseModel):

    name: str

    email: EmailStr

    message: str


class MessageResponse(BaseModel):

    id: int

    name: str

    email: EmailStr

    message: str

    created_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )