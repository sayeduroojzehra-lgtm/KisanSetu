from typing import Optional
from pydantic import BaseModel, ConfigDict

class CropBase(BaseModel):
    id: str
    name: str
    nameHi: Optional[str] = None
    name_hi: Optional[str] = None
    category: str
    season: str
    unit: str = "quintal"
    durationDays: Optional[int] = 90
    duration_days: Optional[int] = 90
    icon: Optional[str] = None
    gradient: Optional[str] = None
    description: Optional[str] = None

class CropCreate(CropBase):
    pass

class CropResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

    id: str
    name: str
    nameHi: Optional[str] = None
    category: str
    season: str
    unit: str = "quintal"
    durationDays: Optional[int] = 90
    icon: Optional[str] = None
    gradient: Optional[str] = None
    description: Optional[str] = None
