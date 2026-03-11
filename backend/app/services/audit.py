from sqlalchemy.orm import Session
from app.models.models import AuditLog


def create_audit_log(db: Session, entity_type: str, entity_id: int, action: str, details: str = "") -> None:
    entry = AuditLog(
        entity_type=entity_type,
        entity_id=entity_id,
        action=action,
        details=details,
    )
    db.add(entry)
    db.commit()
