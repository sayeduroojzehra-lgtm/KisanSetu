from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.schemas.user import UserUpdate
from app.schemas.response import success_response
from app.services.auth_service import get_current_user
from app.routers.auth import format_user_response

router = APIRouter(prefix="/api/users", tags=["Users"])

@router.get("/me")
def get_user_me(current_user: User = Depends(get_current_user)):
    return success_response(
        data=format_user_response(current_user),
        message="User profile retrieved"
    )

@router.patch("/profile")
@router.put("/profile")
def update_user_profile(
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

@router.get("/{user_id}")
def get_user_by_id(user_id: str, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    return success_response(
        data=format_user_response(user),
        message="User found"
    )
