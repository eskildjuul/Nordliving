import Button from '../atoms/Button'

interface ReplyEditorProps {
  value: string
  onChange: (value: string) => void
  onAnalyze: () => void
  onSend: () => void
}

function ReplyEditor({ value, onChange, onAnalyze, onSend }: ReplyEditorProps) {
  return (
    <section className="reply-editor">
      <h2 id="reply-heading">Svar til kunden</h2>
      <textarea
        className="reply-editor__text"
        aria-labelledby="reply-heading"
        rows={6}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <div className="reply-editor__actions">
        <Button variant="ai" onClick={onAnalyze}>Analysér med AI</Button>
        <Button onClick={onSend} disabled={!value.trim()}>Send svar</Button>
      </div>
    </section>
  )
}

export default ReplyEditor
