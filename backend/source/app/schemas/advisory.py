from typing import Optional, List
from pydantic import BaseModel, ConfigDict

class AdvisoryCreate(BaseModel):
    question: str
    crop: str
    askedByName: Optional[str] = "Anonymous farmer"
    asked_by_name: Optional[str] = None
    userId: Optional[str] = None

class AdvisoryAnswer(BaseModel):
    answer: str
    expertName: Optional[str] = "KisanSetu Agronomist"
    expert_name: Optional[str] = None

class AdvisoryResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

    id: str
    question: str
    crop: str
    askedByName: str
    askedAt: str
    answer: Optional[str] = None
    answeredBy: Optional[str] = None
    answeredAt: Optional[str] = None

class ExpertResponse(BaseModel):
    id: str
    name: str
    specialization: str
    qualification: str
    experienceYears: int
    languages: List[str]
    rating: float
    consultations: int
    initials: str
    available: bool
