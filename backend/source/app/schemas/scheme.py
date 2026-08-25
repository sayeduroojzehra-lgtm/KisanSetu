from typing import Optional, List
from pydantic import BaseModel, ConfigDict

class SchemeResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

    id: str
    title: str
    titleHi: Optional[str] = None
    ministry: str
    category: str
    description: str
    benefits: List[str]
    eligibility: List[str]
    applyUrl: str
    note: Optional[str] = None
