import { formatWaitingTime } from '../../utils/formatWaitingTime'
import { getRelevantGuidelines } from '../../utils/getGuideline'
import Select from '../atoms/Select'
import Status from '../atoms/Status'
import Accordion from '../molecules/Accordion'
import FormField from '../molecules/FormField'
import type { Category, Guideline, Inquiry, Priority } from '../../types/inquiry'
import { categories, priorities } from '../../inquiryOptions'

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
        <div className="inquiry-details__fields">
          <FormField id="case-category" label={closed ? 'Kategori' : 'Kategori *'}>
            <Select
              disabled={closed}
              required={!closed}
              id="case-category"
              value={inquiry.category}
              options={categories}
              onChange={(value) => onChange({ ...inquiry, category: value as Category })}
            />
          </FormField>
          <FormField id="case-priority" label={closed ? 'Prioritet' : 'Prioritet *'}>
            <Select
              disabled={closed}
              required={!closed}
              id="case-priority"
              value={inquiry.priority}
              options={priorities}
              onChange={(value) => onChange({ ...inquiry, priority: value as Priority })}
            />
          </FormField>
        </div>
      </section>
    </>
  )
}

export default InquiryDetails
