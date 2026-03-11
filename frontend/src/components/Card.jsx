export default function Card({ title, value, subtitle }) {
  return (
    <div className="card stat-card">
      <div className="card-title">{title}</div>
      <div className="stat-value">{value}</div>
      {subtitle ? <div className="card-subtitle">{subtitle}</div> : null}
    </div>
  )
}
