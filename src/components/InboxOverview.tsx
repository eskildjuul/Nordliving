import Icon from './Icon'
import PriorityBadge from './PriorityBadge'
import Status from './Status'
import StatCard from './StatCard'

interface InboxOverviewProps {
  newCount: number
  highCount: number
  openCount: number
}

function InboxOverview({ newCount, highCount, openCount }: InboxOverviewProps) {
  return (
    <div className="inbox-overview">
      <StatCard label="Nye henvendelser" value={newCount} indicator={<Status status="new" indicatorOnly />} />
      <StatCard label="Høj prioritet" value={highCount} indicator={<PriorityBadge priority="high" />} />
      <StatCard label="Aktive henvendelser" value={openCount} indicator={<Icon name="inbox" />} />
    </div>
  )
}

export default InboxOverview
