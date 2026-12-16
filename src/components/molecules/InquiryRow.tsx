import PriorityBadge from '../atoms/PriorityBadge'
import Status from '../atoms/Status'
import type { Category, Priority, InquiryStatus } from '../../types/inquiry'

interface InquiryRowProps {
  customerName: string
  subject: string
  category: Category
  priority: Priority
  waitingTime: string
  status: InquiryStatus
  onClick: () => void
}

function InquiryRow({
  customerName, subject, category, priority, waitingTime, status, onClick,
}: InquiryRowProps) {
  return (
    <tr className="inquiry-row">
      <th scope="row">
        <button
          type="button"
          onClick={onClick}
          className="inquiry-row__button"
          aria-label={`Åbn henvendelse fra ${customerName} om ${subject}`}
        >
          {customerName}
        </button>
      </th>
      <td>{subject}</td>
      <td>{category}</td>
      <td><PriorityBadge priority={priority} /></td>
      <td>{waitingTime}</td>
      <td><Status status={status} /></td>
    </tr>
  )
}

export default InquiryRow
