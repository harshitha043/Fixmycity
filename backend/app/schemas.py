
from datetime import datetime
from pydantic import BaseModel, EmailStr, Field, ConfigDict


# User Registration
class UserCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


# User Login
class UserLogin(BaseModel):
    email: EmailStr
    password: str


# User Response
class UserResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    role: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


# Complaint Creation
class ComplaintCreate(BaseModel):
    category: str = Field(min_length=2, max_length=100)
    description: str = Field(min_length=10, max_length=2000)
    location: str = Field(min_length=3, max_length=255)


# Complaint Response
class ComplaintResponse(BaseModel):
    id: int
    complaint_number: str
    user_id: int
    category: str
    description: str
    location: str
    image_path: str | None
    status: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


# Admin Status Update
class ComplaintStatusUpdate(BaseModel):
    new_status: str
    remarks: str | None = Field(default=None, max_length=1000)
