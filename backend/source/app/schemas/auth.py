from typing import Optional
from pydantic import BaseModel
from app.schemas.user import UserResponse

class LoginRequest(BaseModel):
    email: str
    password: str

class RegisterRequest(BaseModel):
    name: str
    email: str
    phone: str
    role: str = "farmer"
    password: str
    state: Optional[str] = None
    district: Optional[str] = None
    location: Optional[str] = None

class TokenResponse(BaseModel):
    token: str
    user: UserResponse
    token_type: str = "bearer"
