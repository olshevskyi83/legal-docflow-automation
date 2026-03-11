# Architecture

The application follows a classic client-server architecture.

## Components

### Frontend
A React single-page application provides:
- dashboard summary
- list views for clients, cases, templates, and documents
- simple document generation form

### Backend
A FastAPI service provides:
- REST API endpoints
- business logic for CRUD operations
- placeholder-based template rendering
- persistence through SQLAlchemy

### Database
The default local setup uses SQLite for convenience.
The data model is intentionally structured so it can be moved to PostgreSQL with minimal changes.

## Core Domain Objects

- **Client**
- **Case**
- **Template**
- **Document**
- **AuditLog**

## Document Generation Flow

1. User selects a template
2. User provides values or links an existing case/client
3. Backend prepares placeholder context
4. Template is rendered into final text
5. Generated document is stored with metadata

## Future Extensions

- document versioning
- file attachments
- permissions
- OCR import
- email sending
- external storage
