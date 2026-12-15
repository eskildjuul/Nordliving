import Button from '../atoms/Button'
import Select from '../atoms/Select'
import Icon from '../atoms/Icon'
import FormField from '../molecules/FormField'
import Accordion from '../molecules/Accordion'

import type { AISuggestion, Priority } from '../../types/inquiry'
import { categories, priorities } from '../../inquiryOptions'

interface AIAssistancePanelProps {
  suggestion: AISuggestion
  onChange: (suggestion: AISuggestion) => void
  onApprove: () => void
  onReject: () => void
}

function AIAssistancePanel({
  suggestion, onChange, onApprove, onReject,
}: AIAssistancePanelProps) {
  return (
    <section className="ai-assistance-panel">
      <h2>AI-forslag</h2>
      <strong className="ai-assistance-panel__notice">Simuleret AI · Kontrollér før godkendelse</strong>
      <p>{suggestion.summary}</p>
      <div className="ai-assistance-panel__fields">
        <FormField id="ai-category" label="Foreslået kategori">
          <Select
            id="ai-category"
            value={suggestion.category}
            options={categories}
            onChange={(category) => onChange({ ...suggestion, category })}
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
      <FormField id="ai-draft" label="Svarudkast">
        <textarea
          className="ai-assistance-panel__text"
          id="ai-draft"
          rows={5}
          value={suggestion.draft}
          onChange={(event) => onChange({ ...suggestion, draft: event.target.value })}
        />
      </FormField>
      <p className="ai-assistance-panel__warning">
        <Icon name="alert" />
        {suggestion.warning}
      </p>
      <Accordion title="Begrundelse og retningslinjer">
        <p>{suggestion.reason}</p>
        <p>{suggestion.guidelines}</p>
      </Accordion>
      <div className="ai-assistance-panel__actions">
        <Button variant="ai" onClick={onApprove}>Godkend forslag</Button>
        <Button variant="secondary" onClick={onReject}>Afvis forslag</Button>
      </div>
    </section>
  )
}

export default AIAssistancePanel
