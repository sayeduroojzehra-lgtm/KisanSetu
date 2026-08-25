import json
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.scheme import Scheme
from app.schemas.response import success_response

router = APIRouter(prefix="/api/schemes", tags=["Government Schemes"])

def parse_json_or_list(val: str) -> List[str]:
    if not val:
        return []
    try:
        data = json.loads(val)
        if isinstance(data, list):
            return data
    except Exception:
        pass
    return [s.strip() for s in val.split("\n") if s.strip()]

def format_scheme_response(s: Scheme) -> dict:
    return {
        "id": s.id,
        "title": s.name,
        "titleHi": s.title_hi or s.name,
        "ministry": s.ministry,
        "category": s.category,
        "description": s.description,
        "benefits": parse_json_or_list(s.benefits),
        "eligibility": parse_json_or_list(s.eligibility),
        "applyUrl": s.application_link,
        "note": s.note,
    }

@router.get("")
def get_schemes(
    category: Optional[str] = None,
    search: Optional[str] = None,
    eligibility: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Scheme)
    if category and category != "all":
        query = query.filter(Scheme.category == category)
        
    rows = query.all()
    
    if search:
        s = search.strip().lower()
        rows = [
            r for r in rows
            if s in r.name.lower() or s in r.description.lower() or s in r.ministry.lower()
        ]
        
    if eligibility:
        e = eligibility.strip().lower()
        rows = [r for r in rows if e in r.eligibility.lower()]
        
    return success_response(
        data=[format_scheme_response(r) for r in rows],
        message="Government schemes retrieved successfully"
    )

@router.get("/{scheme_id}")
def get_scheme(scheme_id: str, db: Session = Depends(get_db)):
    scheme = db.query(Scheme).filter(Scheme.id == scheme_id).first()
    if not scheme:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Government scheme not found"
        )
    return success_response(
        data=format_scheme_response(scheme),
        message="Scheme details retrieved"
    )
