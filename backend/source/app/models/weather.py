from datetime import datetime
from sqlalchemy import Column, String, Float, Text, DateTime
from app.database import Base

class Weather(Base):
    __tablename__ = "weather"

    id = Column(String(64), primary_key=True, index=True)
    location = Column(String(255), unique=True, nullable=False, index=True)
    district = Column(String(128), nullable=False)
    state = Column(String(128), nullable=False)
    temperature = Column(Float, nullable=False)
    humidity = Column(Float, nullable=False)
    rainfall = Column(Float, default=0.0, nullable=False)
    forecast = Column(Text, nullable=False)  # JSON-encoded array of day forecasts
    advisories = Column(Text, nullable=False)  # JSON-encoded array of advisories
    updated_at = Column(DateTime, default=datetime.utcnow, nullable=False)
