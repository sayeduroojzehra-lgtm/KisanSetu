from sqlalchemy import Column, String, Text
from app.database import Base

class Scheme(Base):
    __tablename__ = "schemes"

    id = Column(String(64), primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    title_hi = Column(String(255), nullable=True)
    ministry = Column(String(255), nullable=False)
    category = Column(String(64), nullable=False, index=True)
    description = Column(Text, nullable=False)
    eligibility = Column(Text, nullable=False)  # JSON-encoded array of strings
    benefits = Column(Text, nullable=False)     # JSON-encoded array of strings
    application_link = Column(String(500), nullable=False)
    note = Column(String(500), nullable=True)
