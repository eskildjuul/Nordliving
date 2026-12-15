import type { InquiryStatus } from '../../types/inquiry'
import Icon from './Icon'

interface StatusProps {
  status: InquiryStatus
}

const labels = {
  new: 'Ny',
  open: 'Under behandling',
  closed: 'Afsluttet',
}

function Status({ status }: StatusProps) {
  return (
    <span className={`status status--${status}`}>
      {status === 'closed' && <Icon name="check" size="small" />}
      {labels[status]}
    </span>
  )
}

export default Status
