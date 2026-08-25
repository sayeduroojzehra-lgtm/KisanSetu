from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.schemas.auth import LoginRequest, RegisterRequest
from app.schemas.user import UserUpdate, UserResponse
from app.schemas.response import success_response
from app.services.auth_service import (
    get_password_hash,
    verify_password,
    create_access_token,
    get_current_user,
    generate_uid
)

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

def format_user_response(user: User) -> dict:
    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "phone": user.phone,
        "role": user.role,
        "state": user.state,
        "district": user.district,
        "location": user.location,
        "createdAt": user.created_at.isoformat() if user.created_at else None,
    }

@router.post("/register", status_code=status.HTTP_201_CREATED)
def register(request: RegisterRequest, db: Session = Depends(get_db)):
    email = request.email.strip().lower()
    existing = db.query(User).filter(User.email == email).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="An account with this email already exists. Please sign in."
        )

    user = User(
        id=generate_uid("u_"),
        name=request.name.strip(),
        email=email,
        phone=request.phone.strip(),
        role=request.role,
        state=request.state,
        district=request.district,
        location=request.location or (f"{request.district}, {request.state}" if request.district and request.state else request.state),
        password_hash=get_password_hash(request.password)
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(data={"sub": user.id, "email": user.email, "role": user.role})
    user_data = format_user_response(user)
    return success_response(
        data={"user": user_data, "token": token, "token_type": "bearer"},
        message="Registration successful"
    )

@router.post("/login")
def login(request: LoginRequest, db: Session = Depends(get_db)):
    email = request.email.strip().lower()
    user = db.query(User).filter(User.email == email).first()
    if not user or not verify_password(request.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password. Please try again."
        )

    token = create_access_token(data={"sub": user.id, "email": user.email, "role": user.role})
    user_data = format_user_response(user)
    return success_response(
        data={"user": user_data, "token": token, "token_type": "bearer"},
        message="Login successful"
    )

@router.get("/me")
def get_me(current_user: User = Depends(get_current_user)):
    return success_response(
        data=format_user_response(current_user),
        message="User profile retrieved"
    )

@router.patch("/profile")
def update_profile(
    update_data: UserUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if update_data.name is not None:
        current_user.name = update_data.name.strip()
    if update_data.phone is not None:
        current_user.phone = update_data.phone.strip()
    if update_data.state is not None:
        current_user.state = update_data.state
    if update_data.district is not None:
        current_user.district = update_data.district
    if update_data.location is not None:
        current_user.location = update_data.location
        
    db.commit()
    db.refresh(current_user)
    return success_response(
        data=format_user_response(current_user),
        message="Profile updated successfully"
    )
