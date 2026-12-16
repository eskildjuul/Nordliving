import type { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: number | string
  indicator?: ReactNode
}

function StatCard({ label, value, indicator }: StatCardProps) {
  return (
    <div className="stat-card">
      <p className="stat-card__label">{label}</p>
      <div className="stat-card__row">
        <p className="stat-card__value">{value}</p>
        {indicator && <span className="stat-card__indicator" aria-hidden="true">{indicator}</span>}
      </div>
    </div>
  )
}

export default StatCard
