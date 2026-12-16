import Icon from './Icon'
import { statuses } from '../config/inquiryOptions'
import type { InquiryStatus } from '../types/inquiry'

interface StatusProps {
  status: InquiryStatus
  indicatorOnly?: boolean
}

function Status({ status, indicatorOnly }: StatusProps) {
  const label = statuses.find((option) => option.value === status)?.label

  return (
    <span className={`status status--${status}`}>
      {status === 'closed' && <Icon name="check" size="small" />}
      {!indicatorOnly && label}
    </span>
  )
}

export default Status
