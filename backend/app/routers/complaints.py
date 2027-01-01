from uuid import uuid4
from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import User, Complaint, StatusHistory
from app.schemas import ComplaintCreate, ComplaintResponse
from app.dependencies import get_current_user


router = APIRouter(
    prefix="/complaints",
    tags=["Complaints"]
)


@router.post(
    "/",
    response_model=ComplaintResponse,
    status_code=status.HTTP_201_CREATED
)
def create_complaint(
    complaint_data: ComplaintCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    complaint_number = (
        f"FMC-{datetime.now().strftime('%Y%m%d')}-"
        f"{uuid4().hex[:6].upper()}"
    )

    new_complaint = Complaint(
        complaint_number=complaint_number,
        user_id=current_user.id,
        category=complaint_data.category,
        description=complaint_data.description,
        location=complaint_data.location,
        status="Submitted"
    )

    db.add(new_complaint)
    db.flush()

    initial_history = StatusHistory(
        complaint_id=new_complaint.id,
        old_status=None,
        new_status="Submitted",
        remarks="Complaint submitted by citizen"
    )

    db.add(initial_history)
    db.commit()
    db.refresh(new_complaint)

    return new_complaint
@router.get(
    "/my-complaints",
    response_model=list[ComplaintResponse]
)
def get_my_complaints(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    complaints = db.query(Complaint).filter(
        Complaint.user_id == current_user.id
    ).order_by(
        Complaint.created_at.desc()
    ).all()

    return complaints