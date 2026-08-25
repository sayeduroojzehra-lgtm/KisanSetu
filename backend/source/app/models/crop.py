from sqlalchemy import Column, String, Integer, Text
from app.database import Base

class Crop(Base):
    __tablename__ = "crops"

    id = Column(String(64), primary_key=True, index=True)
    name = Column(String(255), nullable=False, index=True)
    name_hi = Column(String(255), nullable=True)
    category = Column(String(64), nullable=False, index=True)
    season = Column(String(64), nullable=False)
    unit = Column(String(32), default="quintal", nullable=False)
    duration_days = Column(Integer, default=90, nullable=True)
    icon = Column(String(64), nullable=True)
    gradient = Column(String(255), nullable=True)
    description = Column(Text, nullable=True)
