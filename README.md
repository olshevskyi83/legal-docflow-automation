# Legal DocFlow Automation

Legal DocFlow Automation is a portfolio project for automating document-heavy workflows in small legal practices, solo lawyer offices, and consulting environments.

The project demonstrates how structured client/case data can be combined with reusable templates to generate documents faster, keep records organized, and reduce repetitive administrative work.

## Features

- Client registry
- Case management
- Reusable document templates
- Document generation from structured data
- Search and filtering
- DOCX export placeholder architecture
- PDF export placeholder architecture
- Audit log structure
- REST API with FastAPI
- Simple React frontend
- Dockerized local development

## Tech Stack

### Backend
- FastAPI
- SQLAlchemy
- Pydantic
- SQLite by default (easy local demo)
- PostgreSQL-ready structure

### Frontend
- React
- Vite
- Plain CSS

### DevOps
- Docker Compose

## Project Goal

This repository is intended as a practical legal-tech portfolio project showing:

- workflow automation
- document template digitization
- structured records management
- CRUD API design
- frontend/backend integration

## Project Status

Prototype / portfolio version.

## Main Modules

- **Clients** — contact and organization data
- **Cases** — legal matters linked to clients
- **Templates** — reusable text templates with placeholders
- **Documents** — generated documents with saved content and metadata
- **Audit Log** — event tracking structure for future expansion

## Example Template Placeholders

- `{{client_name}}`
- `{{client_email}}`
- `{{case_title}}`
- `{{case_number}}`
- `{{today}}`
- `{{lawyer_name}}`

## Quick Start

### Run with Docker

```bash
docker compose up --build
```

- Backend: `http://localhost:8000`
- API docs: `http://localhost:8000/docs`
- Frontend: `http://localhost:5173`

### Run backend manually

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Run frontend manually

```bash
cd frontend
npm install
npm run dev
```

## Repository Structure

```text
legal-docflow-automation/
├── README.md
├── LICENSE
├── .gitignore
├── docs/
│   ├── architecture.md
│   ├── roadmap.md
│   └── api-spec.md
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── models/
│   │   ├── services/
│   │   ├── templates/
│   │   └── main.py
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   ├── package.json
│   └── Dockerfile
├── database/
│   ├── schema.sql
│   └── seed.sql
├── demo/
│   ├── sample_clients.json
│   ├── sample_cases.json
│   └── sample_templates.json
└── docker-compose.yml
```

## Planned Improvements

- Authentication and role-based access
- PostgreSQL production configuration
- Full DOCX/PDF export services
- OCR import pipeline
- Email integration
- AI-assisted clause suggestions
- Multi-language template support

## Suggested Git Commit Sequence

1. init repository structure
2. add backend database models
3. implement client and case CRUD endpoints
4. add template and document generation services
5. create frontend dashboard and lists
6. connect frontend to backend api
7. add docs and demo data
8. dockerize application stack

## License

MIT
