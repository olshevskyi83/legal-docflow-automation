import Card from '../components/Card'

export default function Dashboard({ summary }) {
  return (
    <div className="stats-grid">
      <Card title="Clients" value={summary.total_clients} subtitle="Stored client records" />
      <Card title="Cases" value={summary.total_cases} subtitle="Tracked legal matters" />
      <Card title="Templates" value={summary.total_templates} subtitle="Reusable document blueprints" />
      <Card title="Documents" value={summary.total_documents} subtitle="Generated outputs" />
    </div>
  )
}
