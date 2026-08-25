from datetime import datetime
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.advisory import Advisory
from app.models.user import User
from app.schemas.advisory import AdvisoryCreate, AdvisoryAnswer
from app.schemas.response import success_response
from app.services.advisory_service import AdvisoryService
from app.services.auth_service import get_optional_user

router = APIRouter(prefix="/api/advisory", tags=["Expert Advisory"])

def format_advisory_response(a: Advisory) -> dict:
    return {
        "id": a.id,
        "question": a.question,
        "crop": a.crop,
        "askedByName": a.asked_by_name,
        "askedAt": a.created_at.isoformat() if a.created_at else datetime.utcnow().isoformat(),
        "answer": a.answer,
        "answeredBy": a.answered_by,
        "answeredAt": a.answered_at.isoformat() if a.answered_at else None,
    }

@router.get("/history")
def get_advisory_history(db: Session = Depends(get_db)):
    questions = AdvisoryService.get_questions(db)
    return success_response(
        data=[format_advisory_response(q) for q in questions],
        message="Advisory questions retrieved successfully"
    )

@router.get("/experts")
def get_experts_directory():
    experts = AdvisoryService.get_experts()
    return success_response(
        data=experts,
        message="Expert agronomists directory retrieved"
    )

@router.post("", status_code=status.HTTP_201_CREATED)
def ask_advisory_question(
    payload: AdvisoryCreate,
    current_user: Optional[User] = Depends(get_optional_user),
    db: Session = Depends(get_db)
):
    asked_name = payload.askedByName or payload.asked_by_name or (current_user.name if current_user else "Anonymous farmer")
    user_id = current_user.id if current_user else payload.userId
    
    advisory = AdvisoryService.ask_question(
        db=db,
        question=payload.question,
        crop=payload.crop,
        asked_by_name=asked_name,
        user_id=user_id
    )
    return success_response(
        data=format_advisory_response(advisory),
        message="Question submitted and initial agronomic advisory generated"
    )

@router.post("/{question_id}/answer")
def answer_advisory_question(
    question_id: str,
    payload: AdvisoryAnswer,
    db: Session = Depends(get_db)
):
    expert_name = payload.expertName or payload.expert_name or "KisanSetu Agronomist"
    updated = AdvisoryService.answer_question(
        db=db,
        question_id=question_id,
        answer=payload.answer,
        expert_name=expert_name
    )
    if not updated:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Question not found"
        )
    return success_response(
        data=format_advisory_response(updated),
        message="Answer submitted successfully"
    )
