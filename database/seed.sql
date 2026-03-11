INSERT INTO clients (full_name, email, phone, address, company_name, notes, created_at, updated_at)
VALUES ('Anatolii Semenovych', 'anatolii@example.com', '+49 000 0000', 'Berlin, Germany', 'Semenov Legal Consulting', 'Demo client for portfolio project', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

INSERT INTO cases (client_id, title, case_number, status, description, created_at, updated_at)
VALUES (1, 'Contract Review', 'LD-2026-001', 'open', 'Initial review of client-side service agreement.', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

INSERT INTO templates (name, category, content, created_at, updated_at)
VALUES (
    'Consultation Summary',
    'memo',
    'Consultation summary for {{client_name}} regarding case {{case_number}}.\n\nMatter: {{case_title}}\nDate: {{today}}\nPrepared by: {{lawyer_name}}\n\nNotes:\n{{notes}}',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
);
