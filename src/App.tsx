import { useEffect, useState } from 'react'
import LoginPage from './pages/LoginPage'
import InboxPage from './pages/InboxPage'
import InquiryPage from './pages/InquiryPage'
import { canSendReply } from './utils/canSendReply'
import { loadNordLivingData } from './api/loadNordLivingData'
import type { Inquiry, Guideline } from './types/inquiry'

type Page = 'login' | 'inbox' | 'inquiry'

function App() {
  const [page, setPage] = useState<Page>('login')
  const [employeeNumber, setEmployeeNumber] = useState('')
  const [menu, setMenu] = useState('Indbakke')
  const [selectedId, setSelectedId] = useState('')

  const [confirmation, setConfirmation] = useState('')

  // AI-assisteret kode (Codex): Den fælles state bevarer sagerne ved navigation og log af indtil genindlæsning.
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [guidelines, setGuidelines] = useState<Guideline[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true

    async function loadData() {
      try {
        const data = await loadNordLivingData()
        if (!active) return
        setInquiries(data.inquiries)
        setGuidelines(data.guidelines)
      } catch {
        if (active) setError(true)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadData()
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (!confirmation) return
    const timer = window.setTimeout(() => setConfirmation(''), 5000)
    return () => window.clearTimeout(timer)
  }, [confirmation])

  // AI-assisteret kode (Codex): Et statustjek beskytter afsluttede sager mod forsinkede ændringer.
  function updateInquiry(updated: Inquiry) {
    setInquiries((items) => items.map((item) =>
      item.id === updated.id && item.status !== 'closed' ? updated : item
    ))
  }

  function login(number: string) {
    setEmployeeNumber(number)
    setPage('inbox')
  }

  function logout() {
    setEmployeeNumber('')
    setSelectedId('')
    setConfirmation('')
    setMenu('Indbakke')
    setPage('login')
  }

  // Kun første åbning flytter en ny sag til behandling.
  function openInquiry(id: string) {
    const inquiry = inquiries.find((item) => item.id === id)
    if (!inquiry) return
    if (inquiry.status === 'new') updateInquiry({ ...inquiry, status: 'open' })
    setConfirmation('')
    setSelectedId(id)
    setPage('inquiry')
  }

  const selected = inquiries.find((inquiry) => inquiry.id === selectedId)

  // Afsendelsen simuleres ved at afslutte sagen i den fælles state.
  function sendReply() {
    if (!selected || !canSendReply(selected)) return

    updateInquiry({ ...selected, status: 'closed' })
    setConfirmation(`Sag ${selected.id} er afsluttet. Afsendelsen er simuleret.`)
    setPage('inbox')
  }

  if (loading) return <p role="status">Indlæser NordLiving…</p>
  if (error) return <p role="alert">Kunne ikke indlæse data. Genindlæs siden for at prøve igen.</p>

  if (page === 'login') {
    return <LoginPage onLogin={login} />
  }

  if (page === 'inquiry' && selected) {
    return (
      <InquiryPage
        key={selected.id}
        employeeNumber={employeeNumber}
        onLogout={logout}
        selected={selected}
        guidelines={guidelines}
        onChange={updateInquiry}
        onSend={sendReply}
        onBack={() => setPage('inbox')}
      />
    )
  }

  return (
    <InboxPage
      onLogout={logout}
      employeeNumber={employeeNumber}
      inquiries={inquiries}
      guidelines={guidelines}
      menu={menu}
      onSelect={setMenu}
      confirmation={confirmation}
      onOpen={openInquiry}
    />
  )
}

export default App
