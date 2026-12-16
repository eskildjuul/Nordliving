import { useEffect, useState } from 'react'
import InquiryLayout from '../templates/InquiryLayout'
import CustomerDetails from '../components/CustomerDetails'
import InquiryDetails from '../components/InquiryDetails'
import ReplyEditor from '../components/ReplyEditor'
import AIAssistancePanel from '../components/AIAssistancePanel'
import { canSendReply } from '../utils/canSendReply'
import type { AISuggestion, Inquiry, Guideline } from '../types/inquiry'

interface InquiryPageProps {
  employeeNumber: string
  onLogout: () => void
  selected: Inquiry
  guidelines: Guideline[]
  onChange: (inquiry: Inquiry) => void
  onSend: () => void
  onBack: () => void
}

function InquiryPage({
  employeeNumber, onLogout, selected, guidelines, onChange, onSend, onBack,
}: InquiryPageProps) {
  const closed = selected.status === 'closed'
  const [suggestion, setSuggestion] = useState<AISuggestion | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [approved, setApproved] = useState(false)
  const [feedback, setFeedback] = useState('')
  const pending = analyzing || suggestion !== null

  // AI-assisteret kode (Codex): Simuleret AI-analyse viser et foruddefineret forslag efter en kort pause.
  useEffect(() => {
    if (!analyzing || closed) return

    const timer = window.setTimeout(() => {
      if (selected.suggestion) {
        setSuggestion({ ...selected.suggestion })
      } else {
        setFeedback('Der findes ikke et testforslag til denne sag.')
      }
      setAnalyzing(false)
    }, 800)

    return () => window.clearTimeout(timer)
  }, [analyzing, closed, selected.suggestion])

  function showSuggestion() {
    if (closed || pending) return
    setApproved(false)
    setFeedback('')
    setAnalyzing(true)
  }

  // AI-assisteret kode (Codex): Godkendelse opdaterer sagen. Afvisning fjerner kun forslaget.
  function approveSuggestion() {
    if (closed || !suggestion) return
    onChange({
      ...selected,
      category: suggestion.category,
      priority: suggestion.priority,
      reply: suggestion.draft,
    })
    setSuggestion(null)
    setApproved(true)
  }

  return (
    <InquiryLayout
      employeeNumber={employeeNumber}
      onLogout={onLogout}
      caseNumber={selected.id}
      backLabel={closed ? 'Tilbage til afsluttede sager' : 'Tilbage til indbakken'}
      onBack={onBack}
      customer={
        <div className="inquiry-page__card">
          <CustomerDetails
            name={selected.customerName}
            email={selected.email}
            orderNumber={selected.orderNumber}
            orderDetails={selected.orderDetails}
            history={selected.history}
          />
        </div>
      }
      aiPanel={!closed && suggestion && (
        <AIAssistancePanel
          guidelines={guidelines}
          suggestion={suggestion}
          onChange={setSuggestion}
          onApprove={approveSuggestion}
          onReject={() => setSuggestion(null)}
        />
      )}
    >
      <div className="inquiry-page">
        <InquiryDetails guidelines={guidelines} inquiry={selected} onChange={onChange} />
        <div className="inquiry-page__card">
          <ReplyEditor
            value={selected.reply}
            readOnly={closed}
            pendingSuggestion={pending}
            canSend={canSendReply(selected)}
            approved={approved}
            onChange={(reply) => onChange({ ...selected, reply })}
            onAnalyze={showSuggestion}
            onSend={() => {
              if (!closed && !pending) onSend()
            }}
          />
          {analyzing && <p className="inquiry-page__feedback" role="status">Simuleret AI analyserer henvendelsen…</p>}
          {feedback && <p className="inquiry-page__feedback" role="status">{feedback}</p>}
        </div>
      </div>
    </InquiryLayout>
  )
}

export default InquiryPage
