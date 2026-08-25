from sqlalchemy import Column, String, Float
from app.database import Base

class MandiPrice(Base):
    __tablename__ = "mandi_prices"

    id = Column(String(64), primary_key=True, index=True)
    crop_id = Column(String(64), nullable=False, index=True)
    crop_name = Column(String(255), nullable=False, index=True)
    mandi_name = Column(String(255), nullable=False, index=True)
    location = Column(String(255), nullable=True)
    district = Column(String(128), nullable=False)
    state = Column(String(128), nullable=False, index=True)
    min_price = Column(Float, nullable=False)
    max_price = Column(Float, nullable=False)
    modal_price = Column(Float, nullable=False)
    unit = Column(String(32), default="quintal", nullable=False)
    trend = Column(String(16), default="stable", nullable=False)
    change_percent = Column(Float, default=0.0, nullable=False)
    price_date = Column(String(32), nullable=False)
