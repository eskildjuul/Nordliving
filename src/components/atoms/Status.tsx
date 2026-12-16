import type { InquiryStatus } from '../../types/inquiry'
import Icon from './Icon'

interface StatusProps {
  status: InquiryStatus
  indicatorOnly?: boolean
}

const labels = {
  new: 'Ny',
  open: 'Under behandling',
  closed: 'Afsluttet',
}

function Status({ status, indicatorOnly }: StatusProps) {
  return (
    <span className={`status status--${status}`}>
      {status === 'closed' && <Icon name="check" size="small" />}
      {!indicatorOnly && labels[status]}
    </span>
  )
}

export default Status
