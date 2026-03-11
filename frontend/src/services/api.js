const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || 'Request failed')
  }

  return response.json()
}

export const api = {
  getSummary: () => request('/api/dashboard/summary'),
  getClients: () => request('/api/clients'),
  createClient: (payload) => request('/api/clients', { method: 'POST', body: JSON.stringify(payload) }),
  getCases: () => request('/api/cases'),
  createCase: (payload) => request('/api/cases', { method: 'POST', body: JSON.stringify(payload) }),
  getTemplates: () => request('/api/templates'),
  createTemplate: (payload) => request('/api/templates', { method: 'POST', body: JSON.stringify(payload) }),
  getDocuments: () => request('/api/documents'),
  generateDocument: (payload) => request('/api/documents/generate', { method: 'POST', body: JSON.stringify(payload) }),
}
