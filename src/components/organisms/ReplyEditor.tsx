import Button from '../atoms/Button'
import Icon from '../atoms/Icon'

interface ReplyEditorProps {
  value: string
  readOnly?: boolean
  pendingSuggestion?: boolean
  approved?: boolean
  canSend?: boolean
  onChange: (value: string) => void
  onAnalyze: () => void
  onSend: () => void
}

function ReplyEditor({
  value, readOnly, pendingSuggestion, approved, canSend = true, onChange, onAnalyze, onSend,
}: ReplyEditorProps) {
  return (
    <section className="reply-editor">
      <h2 id="reply-heading">{readOnly ? 'Svar til kunden' : '2. Besvar henvendelsen'}</h2>
      {!readOnly && (
        <p>Skriv et svar selv, eller anvend AI til at udarbejde et forslag.</p>
      )}
      {!readOnly && approved && (
        <p className="reply-editor__confirmation" role="status">
          <Icon name="check" size="small" />
          Forslaget er godkendt. Du kan stadig redigere svaret.
        </p>
      )}
      {!readOnly && <label htmlFor="customer-reply">Svar til kunden *</label>}
      <textarea
        id="customer-reply"
        required={!readOnly}
        placeholder={readOnly ? undefined : 'Skriv dit svar til kunden her...'}
        className="reply-editor__text"
        aria-labelledby={readOnly ? 'reply-heading' : undefined}
        rows={6}
        value={value}
        readOnly={readOnly}
        onChange={(event) => onChange(event.target.value)}
      />
      {!readOnly && <p className="reply-editor__hint">* Obligatoriske felter</p>}
      {!readOnly && (
        <div className="reply-editor__actions">
          <Button variant="ai" disabled={pendingSuggestion} onClick={onAnalyze}>Analysér med AI</Button>
          <Button onClick={onSend} disabled={pendingSuggestion || !canSend || !value.trim()}>Send svar</Button>
        </div>
      )}
    </section>
  )
}

export default ReplyEditor
