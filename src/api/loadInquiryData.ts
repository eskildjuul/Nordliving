import { categories, priorities, statuses } from '../config/inquiryOptions'
import type { Inquiry } from '../types/inquiry'

export async function loadInquiryData(): Promise<Inquiry[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/inquiries.json`)
  if (!response.ok) throw new Error('Kunne ikke hente henvendelser.')

  const inquiries: Inquiry[] = await response.json()
  if (!Array.isArray(inquiries)) throw new Error('Ugyldige henvendelser.')

  const valid = inquiries.every((item) =>
    item?.id && item.customerName && item.email && item.orderNumber &&
    item.subject && item.message && item.orderDetails && item.history &&
    typeof item.reply === 'string' && !isNaN(Date.parse(item.receivedAt)) &&
    categories.some((option) => option.value === item.category) &&
    priorities.some((option) => option.value === item.priority) &&
    statuses.some((option) => option.value === item.status)
  )

  const ids = inquiries.map((item) => item?.id)
  if (!valid || new Set(ids).size !== ids.length) {
    throw new Error('Ugyldige eller gentagne sager.')
  }

  return inquiries
}
