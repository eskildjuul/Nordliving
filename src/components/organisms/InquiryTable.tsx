import { formatWaitingTime } from '../../utils/formatWaitingTime'
import InquiryRow from '../molecules/InquiryRow'

import type { Inquiry } from '../../types/inquiry'

interface InquiryTableProps {
  inquiries: Inquiry[]
  onOpen: (id: string) => void
}

function InquiryTable({ inquiries, onOpen }: InquiryTableProps) {
  return (
    <div className="inquiry-table">
      <table className="inquiry-table__table" aria-label="Indbakke">
        <thead>
          <tr>
            {['Kunde', 'Emne', 'Kategori', 'Prioritet', 'Ventetid', 'Status'].map((label) => (
              <th key={label} scope="col">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {inquiries.map((inquiry) => (
            <InquiryRow
              key={inquiry.id}
              customerName={inquiry.customerName}
              subject={inquiry.subject}
              category={inquiry.category}
              priority={inquiry.priority}
              waitingTime={inquiry.status === 'closed' ? '—' : formatWaitingTime(inquiry.receivedAt)}
              status={inquiry.status}
              onClick={() => onOpen(inquiry.id)}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default InquiryTable
