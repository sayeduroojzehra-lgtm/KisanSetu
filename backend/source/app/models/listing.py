from datetime import datetime
from sqlalchemy import Column, String, Float, Boolean, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class Listing(Base):
    __tablename__ = "listings"

    id = Column(String(64), primary_key=True, index=True)
    farmer_id = Column(String(64), ForeignKey("users.id"), nullable=False, index=True)
    crop_id = Column(String(64), ForeignKey("crops.id"), nullable=False, index=True)
    crop_name = Column(String(255), nullable=False)
    variety = Column(String(255), nullable=False)
    quantity = Column(Float, nullable=False)
    unit = Column(String(32), default="quintal", nullable=False)
    price = Column(Float, nullable=False)  # price per unit
    quality_grade = Column(String(16), default="A", nullable=False)
    location = Column(String(255), nullable=True)
    district = Column(String(128), nullable=False)
    state = Column(String(128), nullable=False)
    farmer_name = Column(String(255), nullable=False)
    farmer_phone = Column(String(64), nullable=False)
    description = Column(Text, nullable=True)
    organic = Column(Boolean, default=False, nullable=False)
    status = Column(String(32), default="active", nullable=False, index=True)  # 'active' | 'sold'
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    farmer = relationship("User", foreign_keys=[farmer_id])
    crop = relationship("Crop", foreign_keys=[crop_id])
