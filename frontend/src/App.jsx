import { useEffect, useState } from 'react'
import { api } from './services/api'
import Dashboard from './pages/Dashboard'
import Section from './components/Section'
import Table from './components/Table'

const emptySummary = {
  total_clients: 0,
  total_cases: 0,
  total_templates: 0,
  total_documents: 0,
}

export default function App() {
  const [summary, setSummary] = useState(emptySummary)
  const [clients, setClients] = useState([])
  const [cases, setCases] = useState([])
  const [templates, setTemplates] = useState([])
  const [documents, setDocuments] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const [clientForm, setClientForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    address: '',
    company_name: '',
    notes: '',
  })

  const [caseForm, setCaseForm] = useState({
    client_id: '',
    title: '',
    case_number: '',
    status: 'open',
    description: '',
  })

  const [templateForm, setTemplateForm] = useState({
    name: '',
    category: 'letter',
    content: 'Dear Sir or Madam,\n\nThis document concerns {{client_name}} and case {{case_number}}.\n\nSincerely,\n{{lawyer_name}}',
  })

  const [generateForm, setGenerateForm] = useState({
    template_id: '',
    client_id: '',
    case_id: '',
    title: '',
    lawyer_name: 'Legal Professional',
    notes: 'Initial draft generated from template.',
  })

  async function loadData() {
    try {
      setLoading(true)
      setError('')
      const [summaryData, clientsData, casesData, templatesData, documentsData] = await Promise.all([
        api.getSummary(),
        api.getClients(),
        api.getCases(),
        api.getTemplates(),
        api.getDocuments(),
      ])
      setSummary(summaryData)
      setClients(clientsData)
      setCases(casesData)
      setTemplates(templatesData)
      setDocuments(documentsData)
    } catch (err) {
      setError(`Failed to load data: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  async function handleClientSubmit(event) {
    event.preventDefault()
    try {
      await api.createClient(clientForm)
      setClientForm({ full_name: '', email: '', phone: '', address: '', company_name: '', notes: '' })
      await loadData()
    } catch (err) {
      setError(`Failed to create client: ${err.message}`)
    }
  }

  async function handleCaseSubmit(event) {
    event.preventDefault()
    try {
      await api.createCase({ ...caseForm, client_id: Number(caseForm.client_id) })
      setCaseForm({ client_id: '', title: '', case_number: '', status: 'open', description: '' })
      await loadData()
    } catch (err) {
      setError(`Failed to create case: ${err.message}`)
    }
  }

  async function handleTemplateSubmit(event) {
    event.preventDefault()
    try {
      await api.createTemplate(templateForm)
      setTemplateForm({
        name: '',
        category: 'letter',
        content: 'Dear Sir or Madam,\n\nThis document concerns {{client_name}} and case {{case_number}}.\n\nSincerely,\n{{lawyer_name}}',
      })
      await loadData()
    } catch (err) {
      setError(`Failed to create template: ${err.message}`)
    }
  }

  async function handleGenerateSubmit(event) {
    event.preventDefault()
    try {
      await api.generateDocument({
        ...generateForm,
        template_id: Number(generateForm.template_id),
        client_id: generateForm.client_id ? Number(generateForm.client_id) : null,
        case_id: generateForm.case_id ? Number(generateForm.case_id) : null,
      })
      setGenerateForm({
        template_id: '',
        client_id: '',
        case_id: '',
        title: '',
        lawyer_name: 'Legal Professional',
        notes: 'Initial draft generated from template.',
      })
      await loadData()
    } catch (err) {
      setError(`Failed to generate document: ${err.message}`)
    }
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <div className="eyebrow">Portfolio project</div>
          <h1>Legal DocFlow Automation</h1>
          <p>
            A legal-tech workflow demo for structured client records, case tracking,
            reusable templates, and fast document generation.
          </p>
        </div>
      </header>

      {error ? <div className="alert error">{error}</div> : null}
      {loading ? <div className="alert">Loading data…</div> : null}

      <Dashboard summary={summary} />

      <div className="grid two-col">
        <Section title="Create Client">
          <form className="form" onSubmit={handleClientSubmit}>
            <input placeholder="Full name" value={clientForm.full_name} onChange={(e) => setClientForm({ ...clientForm, full_name: e.target.value })} required />
            <input placeholder="Email" value={clientForm.email} onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })} />
            <input placeholder="Phone" value={clientForm.phone} onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })} />
            <input placeholder="Company name" value={clientForm.company_name} onChange={(e) => setClientForm({ ...clientForm, company_name: e.target.value })} />
            <textarea placeholder="Address" value={clientForm.address} onChange={(e) => setClientForm({ ...clientForm, address: e.target.value })} />
            <textarea placeholder="Notes" value={clientForm.notes} onChange={(e) => setClientForm({ ...clientForm, notes: e.target.value })} />
            <button type="submit">Save Client</button>
          </form>
        </Section>

        <Section title="Create Case">
          <form className="form" onSubmit={handleCaseSubmit}>
            <select value={caseForm.client_id} onChange={(e) => setCaseForm({ ...caseForm, client_id: e.target.value })} required>
              <option value="">Select client</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>{client.full_name}</option>
              ))}
            </select>
            <input placeholder="Case title" value={caseForm.title} onChange={(e) => setCaseForm({ ...caseForm, title: e.target.value })} required />
            <input placeholder="Case number" value={caseForm.case_number} onChange={(e) => setCaseForm({ ...caseForm, case_number: e.target.value })} />
            <select value={caseForm.status} onChange={(e) => setCaseForm({ ...caseForm, status: e.target.value })}>
              <option value="open">open</option>
              <option value="draft">draft</option>
              <option value="closed">closed</option>
            </select>
            <textarea placeholder="Description" value={caseForm.description} onChange={(e) => setCaseForm({ ...caseForm, description: e.target.value })} />
            <button type="submit">Save Case</button>
          </form>
        </Section>
      </div>

      <div className="grid two-col">
        <Section title="Create Template">
          <form className="form" onSubmit={handleTemplateSubmit}>
            <input placeholder="Template name" value={templateForm.name} onChange={(e) => setTemplateForm({ ...templateForm, name: e.target.value })} required />
            <select value={templateForm.category} onChange={(e) => setTemplateForm({ ...templateForm, category: e.target.value })}>
              <option value="letter">letter</option>
              <option value="memo">memo</option>
              <option value="agreement">agreement</option>
              <option value="request">request</option>
            </select>
            <textarea className="large-textarea" value={templateForm.content} onChange={(e) => setTemplateForm({ ...templateForm, content: e.target.value })} required />
            <button type="submit">Save Template</button>
          </form>
        </Section>

        <Section title="Generate Document">
          <form className="form" onSubmit={handleGenerateSubmit}>
            <select value={generateForm.template_id} onChange={(e) => setGenerateForm({ ...generateForm, template_id: e.target.value })} required>
              <option value="">Select template</option>
              {templates.map((template) => (
                <option key={template.id} value={template.id}>{template.name}</option>
              ))}
            </select>
            <select value={generateForm.client_id} onChange={(e) => setGenerateForm({ ...generateForm, client_id: e.target.value })}>
              <option value="">Optional client</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>{client.full_name}</option>
              ))}
            </select>
            <select value={generateForm.case_id} onChange={(e) => setGenerateForm({ ...generateForm, case_id: e.target.value })}>
              <option value="">Optional case</option>
              {cases.map((item) => (
                <option key={item.id} value={item.id}>{item.case_number || item.title}</option>
              ))}
            </select>
            <input placeholder="Document title" value={generateForm.title} onChange={(e) => setGenerateForm({ ...generateForm, title: e.target.value })} required />
            <input placeholder="Lawyer name" value={generateForm.lawyer_name} onChange={(e) => setGenerateForm({ ...generateForm, lawyer_name: e.target.value })} />
            <textarea placeholder="Notes" value={generateForm.notes} onChange={(e) => setGenerateForm({ ...generateForm, notes: e.target.value })} />
            <button type="submit">Generate Document</button>
          </form>
        </Section>
      </div>

      <Section title="Clients">
        <Table
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'full_name', label: 'Full name' },
            { key: 'company_name', label: 'Company' },
            { key: 'email', label: 'Email' },
          ]}
          data={clients}
        />
      </Section>

      <Section title="Cases">
        <Table
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'title', label: 'Title' },
            { key: 'case_number', label: 'Case number' },
            { key: 'status', label: 'Status' },
            { key: 'client_id', label: 'Client ID' },
          ]}
          data={cases}
        />
      </Section>

      <Section title="Templates">
        <Table
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'name', label: 'Name' },
            { key: 'category', label: 'Category' },
          ]}
          data={templates}
        />
      </Section>

      <Section title="Documents">
        <Table
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'title', label: 'Title' },
            { key: 'template_id', label: 'Template ID' },
            { key: 'client_id', label: 'Client ID' },
            { key: 'case_id', label: 'Case ID' },
          ]}
          data={documents}
        />
      </Section>
    </div>
  )
}
