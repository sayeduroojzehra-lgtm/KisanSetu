from datetime import datetime
from sqlalchemy import Column, String, Text, DateTime
from app.database import Base

class Advisory(Base):
    __tablename__ = "advisory"

    id = Column(String(64), primary_key=True, index=True)
    user_id = Column(String(64), nullable=True)
    crop = Column(String(128), nullable=False)
    question = Column(Text, nullable=False)
    asked_by_name = Column(String(255), nullable=False)
    answer = Column(Text, nullable=True)
    answered_by = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    answered_at = Column(DateTime, nullable=True)
