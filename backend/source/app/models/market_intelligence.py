from sqlalchemy import Column, Integer, String, Float, Date
from app.database import Base

class MarketIntelligence(Base):
    __tablename__ = "market_intelligence"

    id = Column(Integer, primary_key=True, autoincrement=True)
    crop = Column(String(100), nullable=False, index=True)
    market = Column(String(255), nullable=False, index=True)
    current_price = Column(Float, nullable=False)
    previous_price = Column(Float, nullable=False)
    demand = Column(String(50), nullable=False)
    arrival_quantity = Column(Float, nullable=False)
    location = Column(String(255), nullable=False, index=True)
    date = Column(Date, nullable=False, index=True)
    trend = Column(String(50), nullable=False)
    price_change = Column(Float, nullable=False)
