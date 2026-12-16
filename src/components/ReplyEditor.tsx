import Button from './Button'
import Icon from './Icon'

interface ReplyEditorProps {
  value: string
  readOnly?: boolean
  pendingSuggestion?: boolean
  approved?: boolean
  canSend: boolean
  onChange: (value: string) => void
  onAnalyze: () => void
  onSend: () => void
}

function ReplyEditor({
  value, readOnly, pendingSuggestion, approved, canSend, onChange, onAnalyze, onSend,
}: ReplyEditorProps) {
  if (readOnly) {
    return (
      <section className="reply-editor">
        <h2>Afsendt svar</h2>
        <p className="reply-editor__sent">{value}</p>
      </section>
    )
  }

  return (
    <section className="reply-editor">
      <h2>2. Besvar henvendelsen</h2>
      <p>Skriv et svar selv, eller anvend AI til at udarbejde et forslag.</p>
      {approved && (
        <p className="reply-editor__confirmation" role="status">
          <Icon name="check" size="small" />
          Forslaget er godkendt. Du kan stadig redigere svaret.
        </p>
      )}
      <label htmlFor="customer-reply">Svar til kunden *</label>
      <textarea
        id="customer-reply"
        required
        placeholder="Skriv dit svar til kunden her..."
        className="textarea reply-editor__text"
        rows={6}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <p className="reply-editor__hint">* Obligatoriske felter</p>
      <div className="form-actions">
        <Button variant="ai" disabled={pendingSuggestion} onClick={onAnalyze}>Analysér med AI</Button>
        <Button onClick={onSend} disabled={pendingSuggestion || !canSend}>Send svar</Button>
      </div>
    </section>
  )
}

export default ReplyEditor
