from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.crop import Crop
from app.schemas.crop import CropCreate
from app.schemas.response import success_response

router = APIRouter(prefix="/api/crops", tags=["Crops"])

def format_crop_response(crop: Crop) -> dict:
    return {
        "id": crop.id,
        "name": crop.name,
        "nameHi": crop.name_hi,
        "category": crop.category,
        "season": crop.season,
        "unit": crop.unit,
        "durationDays": crop.duration_days,
        "icon": crop.icon or "🌾",
        "gradient": crop.gradient or "from-green-200 to-emerald-600",
        "description": crop.description or "",
    }

@router.get("")
def get_crops(category: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(Crop)
    if category and category != "all":
        query = query.filter(Crop.category == category)
    crops = query.all()
    return success_response(
        data=[format_crop_response(c) for c in crops],
        message="Crops retrieved successfully"
    )

@router.get("/{crop_id}")
def get_crop(crop_id: str, db: Session = Depends(get_db)):
    crop = db.query(Crop).filter(Crop.id == crop_id).first()
    if not crop:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Crop with ID '{crop_id}' not found"
        )
    return success_response(
        data=format_crop_response(crop),
        message="Crop retrieved successfully"
    )

@router.post("", status_code=status.HTTP_201_CREATED)
def create_crop(crop_data: CropCreate, db: Session = Depends(get_db)):
    existing = db.query(Crop).filter(Crop.id == crop_data.id).first()
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Crop with ID '{crop_data.id}' already exists"
        )
    crop = Crop(
        id=crop_data.id,
        name=crop_data.name,
        name_hi=crop_data.nameHi or crop_data.name_hi,
        category=crop_data.category,
        season=crop_data.season,
        unit=crop_data.unit,
        duration_days=crop_data.durationDays or crop_data.duration_days,
        icon=crop_data.icon,
        gradient=crop_data.gradient,
        description=crop_data.description
    )
    db.add(crop)
    db.commit()
    db.refresh(crop)
    return success_response(
        data=format_crop_response(crop),
        message="Crop created successfully"
    )
