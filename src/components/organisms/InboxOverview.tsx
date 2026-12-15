import StatCard from '../molecules/StatCard'

interface InboxOverviewProps {
  newCount: number
  highCount: number
  openCount: number
}

function InboxOverview({ newCount, highCount, openCount }: InboxOverviewProps) {
  return (
    <div className="inbox-overview">
      <StatCard label="Nye henvendelser" value={newCount} />
      <StatCard label="Høj prioritet" value={highCount} />
      <StatCard label="Åbne henvendelser" value={openCount} />
    </div>
  )
}

export default InboxOverview
