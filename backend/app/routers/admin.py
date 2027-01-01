from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import User, Complaint
from app.schemas import ComplaintResponse
from app.dependencies import get_current_admin


router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)


# View all complaints
@router.get(
    "/complaints",
    response_model=list[ComplaintResponse]
)
def get_all_complaints(
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    complaints = db.query(Complaint).order_by(
        Complaint.created_at.desc()
    ).all()

    return complaints