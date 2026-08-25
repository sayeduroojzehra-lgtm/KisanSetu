from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict

class UserBase(BaseModel):
    name: str
    email: str
    phone: str
    role: str = "farmer"  # 'farmer' | 'buyer'
    state: Optional[str] = None
    district: Optional[str] = None
    location: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    state: Optional[str] = None
    district: Optional[str] = None
    location: Optional[str] = None

class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

    id: str
    name: str
    email: str
    phone: str
    role: str
    state: Optional[str] = None
    district: Optional[str] = None
    location: Optional[str] = None
    createdAt: Optional[str] = None
    created_at: Optional[datetime] = None
