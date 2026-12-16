import Button from '../components/atoms/Button'
import { getInboxResults } from '../utils/getInboxResults'
import { useState } from 'react'
import DashboardLayout from '../templates/DashboardLayout'
import InboxOverview from '../components/organisms/InboxOverview'
import InboxFilters from '../components/organisms/InboxFilters'
import InquiryTable from '../components/organisms/InquiryTable'
import Accordion from '../components/molecules/Accordion'
import type { Inquiry, Guideline } from '../types/inquiry'

interface InboxPageProps {
  employeeNumber: string
  onLogout: () => void
  inquiries: Inquiry[]
  guidelines: Guideline[]
  menu: string
  onSelect: (menu: string) => void
  confirmation: string
  onOpen: (id: string) => void
}

function InboxPage({
  employeeNumber, onLogout, inquiries, guidelines, menu, onSelect, confirmation, onOpen,
}: InboxPageProps) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [category, setCategory] = useState('')
  const [priority, setPriority] = useState('')
  const [sort, setSort] = useState('priority')

  const active = inquiries.filter((item) => item.status !== 'closed')
  const closed = inquiries.filter((item) => item.status === 'closed')

  const results = getInboxResults(active, { search, status, category, priority, sort })

  function resetFilters() {
    setSearch('')
    setStatus('')
    setCategory('')
    setPriority('')
  }

  return (
    <DashboardLayout employeeNumber={employeeNumber} onLogout={onLogout} activeItem={menu} onSelect={onSelect}>
      <div className="inbox-page">
        <h1>{menu}</h1>
        {menu === 'Indbakke' && (
          <>
            {confirmation && <p role="status">{confirmation}</p>}
            <p className="inbox-page__intro">Vælg en henvendelse for at læse beskeden og svare kunden.</p>
            <InboxOverview
              newCount={active.filter((item) => item.status === 'new').length}
              highCount={active.filter((item) => item.priority === 'high').length}
              openCount={active.length}
            />
            <section className="inbox-page__card" aria-label="Henvendelser">
              <InboxFilters
                search={search}
                status={status}
                category={category}
                priority={priority}
                sort={sort}
                onSearch={setSearch}
                onStatus={setStatus}
                onCategory={setCategory}
                onPriority={setPriority}
                onSort={setSort}
              />
              {results.length === 0 && <p role="status">Ingen henvendelser matcher din søgning.</p>}
              {(search || status || category || priority || results.length === 0) && (
                <div>
                  <Button variant="secondary" onClick={resetFilters}>Nulstil søgning og filtre</Button>
                </div>
              )}
              {results.length > 0 && <InquiryTable inquiries={results} onOpen={onOpen} />}
            </section>
          </>
        )}
        {menu === 'Retningslinjer' && (
          <>
            <p className="inbox-page__intro">Fiktive interne retningslinjer til brug i kundeservice.</p>
            {guidelines.map((item) => (
              <Accordion key={item.id} title={item.title}>{item.description}</Accordion>
            ))}
          </>
        )}
        {menu === 'Afsluttede sager' && (
          <section className="inbox-page__card" aria-label="Afsluttede henvendelser">
            <InquiryTable inquiries={closed} onOpen={onOpen} />
          </section>
        )}
      </div>
    </DashboardLayout>
  )
}

export default InboxPage
