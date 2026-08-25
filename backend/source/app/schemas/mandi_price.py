from typing import Optional, List
from pydantic import BaseModel, ConfigDict

class MandiPriceResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

    id: str
    cropId: str
    cropName: str
    mandi: str
    district: str
    state: str
    minPrice: float
    maxPrice: float
    modalPrice: float
    unit: str
    updatedOn: str
    trend: str
    changePercent: float

class PriceHistoryPoint(BaseModel):
    date: str
    price: float

class PriceStats(BaseModel):
    latest: float
    min: float
    max: float
    avg: float

class PriceTrendResponse(BaseModel):
    cropName: str
    history: List[PriceHistoryPoint]
    stats: PriceStats
