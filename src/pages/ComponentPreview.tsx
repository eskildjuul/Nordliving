import { useState } from 'react'
import Button from '../components/atoms/Button'
import Input from '../components/atoms/Input'
import Select from '../components/atoms/Select'
import PriorityBadge from '../components/atoms/PriorityBadge'
import Status from '../components/atoms/Status'
import Icon from '../components/atoms/Icon'
import SearchField from '../components/molecules/SearchField'
import FormField from '../components/molecules/FormField'
import StatCard from '../components/molecules/StatCard'
import NavItem from '../components/molecules/NavItem'
import InquiryRow from '../components/molecules/InquiryRow'
import Accordion from '../components/molecules/Accordion'
import Header from '../components/organisms/Header'
import Sidebar from '../components/organisms/Sidebar'
import LoginForm from '../components/organisms/LoginForm'
import InboxOverview from '../components/organisms/InboxOverview'
import InquiryTable from '../components/organisms/InquiryTable'
import InboxFilters from '../components/organisms/InboxFilters'
import CustomerDetails from '../components/organisms/CustomerDetails'
import InquiryDetails from '../components/organisms/InquiryDetails'
import ReplyEditor from '../components/organisms/ReplyEditor'
import AIAssistancePanel from '../components/organisms/AIAssistancePanel'
import { priorities as options } from '../inquiryOptions'

import type { Inquiry, Guideline } from '../types/inquiry'
import { formatWaitingTime } from '../utils/formatWaitingTime'

interface ComponentPreviewProps {
  inquiries: Inquiry[]
  guidelines: Guideline[]
}

function ComponentPreview({ inquiries, guidelines }: ComponentPreviewProps) {
  const example = inquiries[0]?.suggestion
  const [search, setSearch] = useState('')
  const [email, setEmail] = useState('kunde')
  const [priority, setPriority] = useState('medium')
  const [message, setMessage] = useState('')

  const [query, setQuery] = useState('')
  const [customer, setCustomer] = useState('')
  const [level, setLevel] = useState('high')
  const [activeItem, setActiveItem] = useState('Indbakke')
  const [selected, setSelected] = useState('')

  const [employee, setEmployee] = useState('1048')
  const [menu, setMenu] = useState('Indbakke')
  const [filterSearch, setFilterSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [filterCategory, setFilterCategory] = useState('')
  const [filterPriority, setFilterPriority] = useState('')
  const [sort, setSort] = useState('priority')
  const [opened, setOpened] = useState('')
  const [inquiry, setInquiry] = useState<Inquiry>(inquiries[0])
  const [reply, setReply] = useState(inquiries[0]?.reply ?? '')
  const [suggestion, setSuggestion] = useState(example)
  const [showPanel, setShowPanel] = useState(false)
  const [feedback, setFeedback] = useState('')

  if (!inquiry) return <p>Ingen testdata.</p>

  function approveSuggestion() {
    if (!suggestion) return
    setInquiry({ ...inquiry, category: suggestion.category, priority: suggestion.priority })
    setReply(suggestion.draft)
    setShowPanel(false)
    setFeedback('Kategori, prioritet og svarudkast er overført til testfelterne.')
  }

  return (
    <main className="preview">
      <h1>NordLiving · Atoms</h1>

      <section className="preview__section">
        <h2>Button</h2>
        <div className="preview__row">
          <Button onClick={() => setMessage('Primær knap valgt')}>Primær</Button>
          <Button variant="secondary" onClick={() => setMessage('Sekundær knap valgt')}>
            Sekundær
          </Button>
          <Button variant="ai" onClick={() => setMessage('AI-knap valgt')}>AI</Button>
          <Button disabled>Deaktiveret</Button>
        </div>
        <output>{message}</output>
      </section>

      <section className="preview__section">
        <h2>Input</h2>
        <div className="preview__fields">
          <div className="preview__field">
            <label htmlFor="search">Søg</label>
            <Input id="search" value={search} placeholder="Søg efter sag" onChange={setSearch} />
          </div>
          <div className="preview__field">
            <label htmlFor="email">E-mail</label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={setEmail}
              error={email.includes('@') ? undefined : 'Adressen mangler et @.'}
            />
          </div>
          <div className="preview__field">
            <label htmlFor="locked-search">Søgning (deaktiveret)</label>
            <Input id="locked-search" value={search} onChange={setSearch} disabled />
          </div>
        </div>
      </section>

      <section className="preview__section">
        <h2>Select</h2>
        <div className="preview__fields">
          <div className="preview__field">
            <label htmlFor="priority">Prioritet</label>
            <Select id="priority" value={priority} options={options} onChange={setPriority} />
          </div>
          <div className="preview__field">
            <label htmlFor="locked-priority">Prioritet (deaktiveret)</label>
            <Select
              id="locked-priority"
              value={priority}
              options={options}
              onChange={setPriority}
              disabled
            />
          </div>
        </div>
      </section>

      <section className="preview__section">
        <h2>PriorityBadge</h2>
        <div className="preview__row">
          <PriorityBadge priority="high" />
          <PriorityBadge priority="medium" />
          <PriorityBadge priority="low" />
        </div>
      </section>

      <section className="preview__section">
        <h2>Status</h2>
        <div className="preview__row">
          <Status status="new" />
          <Status status="open" />
          <Status status="closed" />
        </div>
      </section>

      <section className="preview__section">
        <h2>Icon</h2>
        <div className="preview__row">
          <Icon name="search" size="small" />
          <Icon name="chevron-down" size="small" />
          <Icon name="check" size="small" />
          <Icon name="alert" size="small" />
          small
        </div>
        <div className="preview__row">
          <Icon name="search" size="medium" />
          <Icon name="chevron-down" size="medium" />
          <Icon name="check" size="medium" />
          <Icon name="alert" size="medium" />
          medium
        </div>
        <div className="preview__row">
          <Icon name="search" size="large" />
          <Icon name="chevron-down" size="large" />
          <Icon name="check" size="large" />
          <Icon name="alert" size="large" />
          large
        </div>
      </section>

      <h1 className="preview__heading">NordLiving · Molecules</h1>

      <section className="preview__section">
        <h2>SearchField</h2>
        <SearchField value={query} onChange={setQuery} />
        {query && <output>Søgetekst: {query}</output>}
      </section>

      <section className="preview__section">
        <h2>FormField</h2>
        <div className="preview__fields">
          <FormField
            label="Kunde"
            id="customer"
            error={customer.trim() ? undefined : 'Skriv kundens navn.'}
          >
            <Input id="customer" value={customer} placeholder="Anna Lund" onChange={setCustomer} />
          </FormField>
          <FormField label="Prioritet" id="level">
            <Select id="level" options={options} value={level} onChange={setLevel} />
          </FormField>
        </div>
      </section>

      <section className="preview__section">
        <h2>StatCard</h2>
        <div className="preview__fields">
          <StatCard label="Nye henvendelser" value={12} />
          <StatCard label="Gennemsnitlig ventetid" value="18 min." />
        </div>
      </section>

      <section className="preview__section">
        <h2>NavItem</h2>
        <nav className="preview__nav" aria-label="Testmenu">
          {['Overblik', 'Indbakke', 'Kunder'].map((item) => (
            <NavItem
              key={item}
              label={item}
              isActive={activeItem === item}
              onClick={() => setActiveItem(item)}
            />
          ))}
        </nav>
      </section>

      <section className="preview__section">
        <h2>InquiryRow</h2>
        <div className="preview__scroll">
          <table className="preview__table" aria-label="Kundehenvendelser">
            <thead>
              <tr>
                <th scope="col">Kunde</th>
                <th scope="col">Emne</th>
                <th scope="col">Kategori</th>
                <th scope="col">Prioritet</th>
                <th scope="col">Ventetid</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {inquiries.slice(0, 2).map((item) => (
                <InquiryRow
                  key={item.id}
                  customerName={item.customerName}
                  subject={item.subject}
                  category={item.category}
                  priority={item.priority}
                  waitingTime={formatWaitingTime(item.receivedAt)}
                  status={item.status}
                  onClick={() => setSelected(item.customerName)}
                />
              ))}
            </tbody>
          </table>
        </div>
        <output>{selected ? `Valgt: ${selected}` : 'Vælg en henvendelse.'}</output>
      </section>

      <section className="preview__section">
        <h2>Accordion</h2>
        <Accordion title="Hvordan følger jeg min pakke?">
          <p>Du finder et link til pakkesporing i din leveringsmail.</p>
        </Accordion>
      </section>

      <h1 className="preview__heading">NordLiving · Organisms</h1>
      <section className="preview__section">
        <h2>Header</h2>
        <Header employeeNumber={employee} onLogout={() => setEmployee('')} />
      </section>

      <section className="preview__section">
        <h2>Sidebar</h2>
        <Sidebar activeItem={menu} onSelect={setMenu} />
      </section>

      <section className="preview__section">
        <h2>LoginForm</h2>
        <LoginForm onLogin={setEmployee} />
        <output>Personalenummer i testheaderen: {employee}</output>
      </section>

      <section className="preview__section">
        <h2>InboxOverview</h2>
        <InboxOverview newCount={12} highCount={4} openCount={23} />
      </section>

      <section className="preview__section">
        <h2>InboxFilters</h2>
        <p>Afprøv felterne. Testtabellen ændres ikke.</p>
        <InboxFilters
          search={filterSearch}
          status={filterStatus}
          category={filterCategory}
          priority={filterPriority}
          sort={sort}
          onSearch={setFilterSearch}
          onStatus={setFilterStatus}
          onCategory={setFilterCategory}
          onPriority={setFilterPriority}
          onSort={setSort}
        />
      </section>

      <section className="preview__section">
        <h2>InquiryTable</h2>
        <InquiryTable inquiries={inquiries} onOpen={setOpened} />
        <output>{opened ? `Valgt sag: ${opened}` : 'Vælg en række for at se sagsnummeret.'}</output>
      </section>

      <section className="preview__section">
        <h2>CustomerDetails</h2>
        <CustomerDetails
          name={inquiry.customerName}
          email={inquiry.email}
          orderNumber={inquiry.orderNumber}
          orderDetails={inquiry.orderDetails}
          history={inquiry.history}
        />
      </section>

      <section className="preview__section">
        <h2>InquiryDetails</h2>
        <InquiryDetails guidelines={guidelines} inquiry={inquiry} onChange={setInquiry} />
      </section>

      <section className="preview__section">
        <h2>ReplyEditor</h2>
        <ReplyEditor
          pendingSuggestion={showPanel && !!suggestion}
          value={reply}
          onChange={setReply}
          onAnalyze={() => {
            if (!showPanel) setSuggestion(example)
            setShowPanel(true)
            setFeedback('Et simuleret forslag vises nedenfor.')
          }}
          onSend={() => setFeedback('Test gennemført. Der er ikke sendt noget svar.')}
        />
        <output>{feedback}</output>
      </section>

      <section className="preview__section">
        <h2>AIAssistancePanel</h2>
        {showPanel && suggestion ? (
          <AIAssistancePanel
            guidelines={guidelines}
            suggestion={suggestion}
            onChange={setSuggestion}
            onApprove={approveSuggestion}
            onReject={() => {
              setShowPanel(false)
              setFeedback('Forslaget er afvist. Dine felter er uændrede.')
            }}
          />
        ) : (
          <p>Vælg “Analysér med AI” for at prøve igen.</p>
        )}
      </section>
    </main>
  )
}

export default ComponentPreview
