from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.models import Template
from app.schemas import TemplateCreate, TemplateRead, TemplateUpdate
from app.services.audit import create_audit_log

router = APIRouter(prefix="/api/templates", tags=["templates"])


@router.get("", response_model=list[TemplateRead])
def list_templates(db: Session = Depends(get_db)):
    return db.query(Template).order_by(Template.id.desc()).all()


@router.post("", response_model=TemplateRead)
def create_template(payload: TemplateCreate, db: Session = Depends(get_db)):
    template = Template(**payload.model_dump())
    db.add(template)
    db.commit()
    db.refresh(template)
    create_audit_log(db, "template", template.id, "create", f"Created template {template.name}")
    return template


@router.get("/{template_id}", response_model=TemplateRead)
def get_template(template_id: int, db: Session = Depends(get_db)):
    template = db.get(Template, template_id)
    if not template:
        raise HTTPException(status_code=404, detail="Template not found")
    return template


@router.put("/{template_id}", response_model=TemplateRead)
def update_template(template_id: int, payload: TemplateUpdate, db: Session = Depends(get_db)):
    template = db.get(Template, template_id)
    if not template:
        raise HTTPException(status_code=404, detail="Template not found")

    for field, value in payload.model_dump().items():
        setattr(template, field, value)

    db.commit()
    db.refresh(template)
    create_audit_log(db, "template", template.id, "update", f"Updated template {template.name}")
    return template


@router.delete("/{template_id}")
def delete_template(template_id: int, db: Session = Depends(get_db)):
    template = db.get(Template, template_id)
    if not template:
        raise HTTPException(status_code=404, detail="Template not found")
    db.delete(template)
    db.commit()
    create_audit_log(db, "template", template_id, "delete", "Deleted template")
    return {"message": "Template deleted"}
