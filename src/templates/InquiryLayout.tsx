import type { ReactNode } from 'react'
import Header from '../components/organisms/Header'
import Button from '../components/atoms/Button'

interface InquiryLayoutProps {
  employeeNumber: string
  onLogout: () => void
  caseNumber: string
  backLabel: string
  onBack: () => void
  customer: ReactNode
  children: ReactNode
  aiPanel?: ReactNode
}

function InquiryLayout({
  employeeNumber, onLogout, caseNumber, backLabel, onBack, customer, children, aiPanel,
}: InquiryLayoutProps) {
  return (
    <div className="inquiry-layout">
      <Header employeeNumber={employeeNumber} onLogout={onLogout} />
      <main className="inquiry-layout__workspace">
        <nav className="inquiry-layout__nav" aria-label="Sagsnavigation">
          <Button variant="secondary" onClick={onBack}>← {backLabel}</Button>
          <h1>Sag {caseNumber}</h1>
        </nav>
        <div className={aiPanel ? 'inquiry-layout__grid inquiry-layout__grid--ai' : 'inquiry-layout__grid'}>
          <aside aria-label="Kundeoplysninger">{customer}</aside>
          <div>{children}</div>
          {aiPanel && <aside aria-label="AI-forslag">{aiPanel}</aside>}
        </div>
      </main>
    </div>
  )
}

export default InquiryLayout
