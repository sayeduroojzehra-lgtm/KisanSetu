from typing import Optional
from pydantic import BaseModel, ConfigDict

class ListingCreate(BaseModel):
    cropId: Optional[str] = None
    crop_id: Optional[str] = None
    variety: str
    quantity: float
    unit: Optional[str] = "quintal"
    pricePerUnit: Optional[float] = None
    price: Optional[float] = None
    qualityGrade: Optional[str] = "A"
    quality_grade: Optional[str] = "A"
    district: str
    state: str
    location: Optional[str] = None
    description: Optional[str] = ""
    organic: Optional[bool] = False

class ListingUpdate(BaseModel):
    variety: Optional[str] = None
    quantity: Optional[float] = None
    pricePerUnit: Optional[float] = None
    price: Optional[float] = None
    qualityGrade: Optional[str] = None
    quality_grade: Optional[str] = None
    district: Optional[str] = None
    state: Optional[str] = None
    description: Optional[str] = None
    organic: Optional[bool] = None
    status: Optional[str] = None  # 'active' | 'sold'

class ListingResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

    id: str
    cropId: str
    cropName: str
    variety: str
    quantity: float
    unit: str
    pricePerUnit: float
    qualityGrade: str
    district: str
    state: str
    farmerId: str
    farmerName: str
    farmerPhone: str
    description: str
    organic: bool
    status: str
    listedAt: str
