import { getPriorityLabel } from '../config/inquiryOptions'
import type { Priority } from '../types/inquiry'

interface PriorityBadgeProps {
  priority: Priority
}

function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <span className={`priority-badge priority-badge--${priority}`}>
      {getPriorityLabel(priority)}
    </span>
  )
}

export default PriorityBadge
