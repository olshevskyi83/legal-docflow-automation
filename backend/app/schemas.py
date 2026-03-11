from datetime import datetime
from typing import Optional
from pydantic import BaseModel


class ClientBase(BaseModel):
    full_name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    company_name: Optional[str] = None
    notes: Optional[str] = None


class ClientCreate(ClientBase):
    pass


class ClientUpdate(ClientBase):
    pass


class ClientRead(ClientBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class CaseBase(BaseModel):
    client_id: int
    title: str
    case_number: Optional[str] = None
    status: str = "open"
    description: Optional[str] = None


class CaseCreate(CaseBase):
    pass


class CaseUpdate(CaseBase):
    pass


class CaseRead(CaseBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class TemplateBase(BaseModel):
    name: str
    category: str
    content: str


class TemplateCreate(TemplateBase):
    pass


class TemplateUpdate(TemplateBase):
    pass


class TemplateRead(TemplateBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class DocumentRead(BaseModel):
    id: int
    client_id: Optional[int] = None
    case_id: Optional[int] = None
    template_id: Optional[int] = None
    title: str
    content: str
    created_at: datetime

    model_config = {"from_attributes": True}


class GenerateDocumentRequest(BaseModel):
    template_id: int
    client_id: Optional[int] = None
    case_id: Optional[int] = None
    title: str
    lawyer_name: Optional[str] = "Legal Professional"
    notes: Optional[str] = ""


class DashboardSummary(BaseModel):
    total_clients: int
    total_cases: int
    total_templates: int
    total_documents: int
