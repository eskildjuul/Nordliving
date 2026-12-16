import Select from './Select'
import Status from './Status'
import Accordion from './Accordion'
import FormField from './FormField'
import { formatWaitingTime } from '../utils/formatWaitingTime'
import { getRelevantGuidelines } from '../utils/getGuideline'
import { categories, getPriorityLabel, priorities } from '../config/inquiryOptions'
import type { Category, Guideline, Inquiry, Priority } from '../types/inquiry'

interface InquiryDetailsProps {
  inquiry: Inquiry
  guidelines: Guideline[]
  onChange: (inquiry: Inquiry) => void
}

function InquiryDetails({ inquiry, guidelines, onChange }: InquiryDetailsProps) {
  const relevant = getRelevantGuidelines(guidelines, inquiry)
  const closed = inquiry.status === 'closed'

  return (
    <>
      <section className="inquiry-details">
        <h2>{inquiry.subject}</h2>
        <div className="inquiry-details__meta">
          <p className="inquiry-details__waiting">
            Ventetid {closed ? '—' : formatWaitingTime(inquiry.receivedAt)}
          </p>
          <Status status={inquiry.status} />
        </div>
        <div className="inquiry-details__message">
          <h3>Kundens besked</h3>
          <p>{inquiry.message}</p>
        </div>
        <Accordion title="Relevante retningslinjer">
          {relevant.map((item) => (
            <p key={item.id}><strong>{item.title}. </strong>{item.description}</p>
          ))}
        </Accordion>
      </section>

      <section className="inquiry-details">
        <h2>{closed ? 'Vurdering' : '1. Vurdér henvendelsen'}</h2>
        {!closed && (
          <p className="inquiry-details__hint">
            Kontrollér den foreløbige kategori og prioritet, og ret dem efter behov.
          </p>
        )}
        {closed ? (
          <div className="form-grid">
            <div>
              <h3>Kategori</h3>
              <p>{inquiry.category}</p>
            </div>
            <div>
              <h3>Prioritet</h3>
              <p>{getPriorityLabel(inquiry.priority)}</p>
            </div>
          </div>
        ) : (
          <div className="form-grid">
            <FormField id="case-category" label="Kategori *">
              <Select
                required
                id="case-category"
                value={inquiry.category}
                options={categories}
                onChange={(value) => onChange({ ...inquiry, category: value as Category })}
              />
            </FormField>
            <FormField id="case-priority" label="Prioritet *">
              <Select
                required
                id="case-priority"
                value={inquiry.priority}
                options={priorities}
                onChange={(value) => onChange({ ...inquiry, priority: value as Priority })}
              />
            </FormField>
          </div>
        )}
      </section>
    </>
  )
}

export default InquiryDetails
