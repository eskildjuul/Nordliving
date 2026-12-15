import type { Priority } from '../../types/inquiry'

interface PriorityBadgeProps {
  priority: Priority
}

const labels = {
  high: 'Høj',
  medium: 'Middel',
  low: 'Lav',
}

function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <span className={`priority-badge priority-badge--${priority}`}>
      {labels[priority]}
    </span>
  )
}

export default PriorityBadge
