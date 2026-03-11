from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import clients, cases, templates, documents, dashboard
from app.database import Base, engine, SessionLocal
from app.models.models import Client, Case, Template

app = FastAPI(title="Legal DocFlow Automation API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(clients.router)
app.include_router(cases.router)
app.include_router(templates.router)
app.include_router(documents.router)
app.include_router(dashboard.router)


@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)
    seed_demo_data()


@app.get("/health")
def health_check():
    return {"status": "ok"}


def seed_demo_data() -> None:
    db = SessionLocal()
    try:
        has_clients = db.query(Client).first()
        if has_clients:
            return

        client = Client(
            full_name="Anatolii Semenovych",
            email="anatolii@example.com",
            phone="+49 111 111111",
            address="Berlin, Germany",
            company_name="Semenov Legal Consulting",
            notes="Demo client for legal-tech portfolio",
        )
        db.add(client)
        db.commit()
        db.refresh(client)

        case = Case(
            client_id=client.id,
            title="Contract Review",
            case_number="LD-2026-001",
            status="open",
            description="Initial service agreement review",
        )
        db.add(case)

        template = Template(
            name="Consultation Summary",
            category="memo",
            content=(
                "Consultation summary for {{client_name}} regarding case {{case_number}}.\n\n"
                "Matter: {{case_title}}\n"
                "Date: {{today}}\n"
                "Prepared by: {{lawyer_name}}\n\n"
                "Notes:\n{{notes}}"
            ),
        )
        db.add(template)
        db.commit()
    finally:
        db.close()
