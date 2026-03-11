from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.models import Case, Client, Document, Template
from app.schemas import DocumentRead, GenerateDocumentRequest
from app.services.audit import create_audit_log
from app.services.template_renderer import render_template

router = APIRouter(prefix="/api/documents", tags=["documents"])


@router.get("", response_model=list[DocumentRead])
def list_documents(db: Session = Depends(get_db)):
    return db.query(Document).order_by(Document.id.desc()).all()


@router.get("/{document_id}", response_model=DocumentRead)
def get_document(document_id: int, db: Session = Depends(get_db)):
    document = db.get(Document, document_id)
    if not document:
        raise HTTPException(status_code=404, detail="Document not found")
    return document


@router.post("/generate", response_model=DocumentRead)
def generate_document(payload: GenerateDocumentRequest, db: Session = Depends(get_db)):
    template = db.get(Template, payload.template_id)
    if not template:
        raise HTTPException(status_code=404, detail="Template not found")

    client = db.get(Client, payload.client_id) if payload.client_id else None
    case = db.get(Case, payload.case_id) if payload.case_id else None

    context = {
        "client_name": client.full_name if client else "",
        "client_email": client.email if client else "",
        "case_title": case.title if case else "",
        "case_number": case.case_number if case else "",
        "lawyer_name": payload.lawyer_name,
        "notes": payload.notes or "",
    }

    rendered_content = render_template(template.content, context)

    document = Document(
        client_id=payload.client_id,
        case_id=payload.case_id,
        template_id=payload.template_id,
        title=payload.title,
        content=rendered_content,
    )
    db.add(document)
    db.commit()
    db.refresh(document)
    create_audit_log(db, "document", document.id, "generate", f"Generated document {document.title}")
    return document


@router.delete("/{document_id}")
def delete_document(document_id: int, db: Session = Depends(get_db)):
    document = db.get(Document, document_id)
    if not document:
        raise HTTPException(status_code=404, detail="Document not found")
    db.delete(document)
    db.commit()
    create_audit_log(db, "document", document_id, "delete", "Deleted document")
    return {"message": "Document deleted"}
