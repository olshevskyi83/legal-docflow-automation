from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.models import Case, Client, Document, Template
from app.schemas import DashboardSummary

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])


@router.get("/summary", response_model=DashboardSummary)
def get_summary(db: Session = Depends(get_db)):
    return DashboardSummary(
        total_clients=db.query(func.count(Client.id)).scalar() or 0,
        total_cases=db.query(func.count(Case.id)).scalar() or 0,
        total_templates=db.query(func.count(Template.id)).scalar() or 0,
        total_documents=db.query(func.count(Document.id)).scalar() or 0,
    )
