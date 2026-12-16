import Button from '../atoms/Button'
import Select from '../atoms/Select'
import Icon from '../atoms/Icon'
import FormField from '../molecules/FormField'
import Accordion from '../molecules/Accordion'

import type { Category, AISuggestion, Guideline, Priority } from '../../types/inquiry'
import { categories, priorities } from '../../inquiryOptions'

interface AIAssistancePanelProps {
  guidelines: Guideline[]
  suggestion: AISuggestion
  onChange: (suggestion: AISuggestion) => void
  onApprove: () => void
  onReject: () => void
}

function AIAssistancePanel({
  guidelines, suggestion, onChange, onApprove, onReject,
}: AIAssistancePanelProps) {
  const relevantGuidelines = guidelines.filter((item) => suggestion.guidelineIds.includes(item.id))

  return (
    <section className="ai-assistance-panel">
      <h2>AI-forslag</h2>
      <strong className="ai-assistance-panel__notice">Simuleret AI · Kontrollér før godkendelse</strong>
      <div className="ai-assistance-panel__summary">
        <h3>Resumé af henvendelse</h3>
        <p>{suggestion.summary}</p>
      </div>
      <div className="ai-assistance-panel__fields">
        <FormField id="ai-category" label="Foreslået kategori">
          <Select
            id="ai-category"
            value={suggestion.category}
            options={categories}
            onChange={(category) => onChange({ ...suggestion, category: category as Category })}
          />
        </FormField>
        <FormField id="ai-priority" label="Foreslået prioritet">
          <Select
            id="ai-priority"
            value={suggestion.priority}
            options={priorities}
            onChange={(value) => onChange({ ...suggestion, priority: value as Priority })}
          />
        </FormField>
      </div>
      {suggestion.warning && (
        <div className="ai-assistance-panel__warning">
          <h3><Icon name="alert" size="small" />Kontrolpunkt</h3>
          <p>{suggestion.warning}</p>
        </div>
      )}
      <FormField id="ai-draft" label="Svarudkast">
        <textarea
          className="ai-assistance-panel__text"
          id="ai-draft"
          rows={8}
          value={suggestion.draft}
          onChange={(event) => onChange({ ...suggestion, draft: event.target.value })}
        />
      </FormField>
      <Accordion title="Begrundelse og retningslinjer">
        <p>{suggestion.reason}</p>
        {relevantGuidelines.map((item) => (
          <p key={item.id}><strong>{item.title}. </strong>{item.description}</p>
        ))}
      </Accordion>
      <div className="ai-assistance-panel__actions">
        <Button variant="secondary" onClick={onReject}>Afvis forslag</Button>
        <Button variant="ai" onClick={onApprove}>Godkend forslag</Button>
      </div>
    </section>
  )
}

export default AIAssistancePanel
