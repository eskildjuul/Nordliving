import type { Category, Priority } from '../types/inquiry'

const names: Category[] = ['Levering', 'Reklamation', 'Retur', 'Ordre', 'Produkt', 'Andet']
export const categories = names.map((name) => ({ label: name, value: name }))

export const priorities = [
  { label: 'Høj', value: 'high' },
  { label: 'Middel', value: 'medium' },
  { label: 'Lav', value: 'low' },
]

export const statuses = [
  { label: 'Ny', value: 'new' },
  { label: 'Under behandling', value: 'open' },
  { label: 'Afsluttet', value: 'closed' },
]

export const activeStatuses = statuses.filter((status) => status.value !== 'closed')

export function getPriorityLabel(priority: Priority) {
  return priorities.find((option) => option.value === priority)?.label
}
