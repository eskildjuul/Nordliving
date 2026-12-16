import { categories, priorities } from '../config/inquiryOptions'
import type { Inquiry } from '../types/inquiry'

export function canSendReply(inquiry: Inquiry) {
  return inquiry.status !== 'closed'
    && categories.some((option) => option.value === inquiry.category)
    && priorities.some((option) => option.value === inquiry.priority)
    && inquiry.reply.trim().length > 0
}
