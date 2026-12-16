import { categories, priorities, statuses } from '../config/inquiryOptions'
import type { Guideline, Inquiry } from '../types/inquiry'

async function readJson<T>(filename: string, errorMessage: string): Promise<T> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/${filename}`)

  if (!response.ok) {
    throw new Error(errorMessage)
  }

  return response.json() as Promise<T>
}

export async function loadNordLivingData() {
  const [inquiries, guidelines] = await Promise.all([
    readJson<Inquiry[]>('inquiries.json', 'Kunne ikke hente henvendelser.'),
    readJson<Guideline[]>('guidelines.json', 'Kunne ikke hente retningslinjer.'),
  ])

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

  if (!Array.isArray(guidelines) || guidelines.some((item) =>
    !item?.id || !item.title || !item.category || !item.description
  )) {
    throw new Error('Ugyldige retningslinjer.')
  }

  return { inquiries, guidelines }
}
