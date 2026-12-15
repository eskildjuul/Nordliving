import Select from '../atoms/Select'
import FormField from '../molecules/FormField'

import type { Inquiry, InquiryStatus, Priority } from '../../types/inquiry'
import { categories, priorities, statuses } from '../../inquiryOptions'

interface InquiryDetailsProps {
  inquiry: Inquiry
  onChange: (inquiry: Inquiry) => void
}

function InquiryDetails({ inquiry, onChange }: InquiryDetailsProps) {
  return (
    <section className="inquiry-details">
      <h2>{inquiry.subject}</h2>
      <p>Sagsnummer {inquiry.id} · Ventetid {inquiry.waitingTime}</p>
      <div className="inquiry-details__fields">
        <FormField id="case-category" label="Kategori">
          <Select
            id="case-category"
            value={inquiry.category}
            options={categories}
            onChange={(category) => onChange({ ...inquiry, category })}
          />
        </FormField>
        <FormField id="case-priority" label="Prioritet">
          <Select
            id="case-priority"
            value={inquiry.priority}
            options={priorities}
            onChange={(value) => onChange({ ...inquiry, priority: value as Priority })}
          />
        </FormField>
        <FormField id="case-status" label="Status">
          <Select
            id="case-status"
            value={inquiry.status}
            options={statuses}
            onChange={(value) => onChange({ ...inquiry, status: value as InquiryStatus })}
          />
        </FormField>
      </div>
      <p className="inquiry-details__message">{inquiry.message}</p>
    </section>
  )
}

export default InquiryDetails
