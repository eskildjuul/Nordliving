import type { Inquiry } from '../types/inquiry'

interface InboxFilters {
  search: string
  status: string
  category: string
  priority: string
  sort: string
}

const priorityOrder = { high: 1, medium: 2, low: 3 }

export function getInboxResults(active: Inquiry[], filters: InboxFilters) {
  const query = filters.search.trim().toLowerCase()

  const matches = active.filter((item) => {
    const matchesSearch = item.customerName.toLowerCase().includes(query)
      || item.subject.toLowerCase().includes(query)

    return matchesSearch
      && (!filters.status || item.status === filters.status)
      && (!filters.category || item.category === filters.category)
      && (!filters.priority || item.priority === filters.priority)
  })

  // AI-assisteret kode (Codex): Filtreringen opretter en kopi, så sorteringen bevarer den oprindelige rækkefølge i state.
  return matches.sort((a, b) => {
    if (filters.sort === 'priority' && a.priority !== b.priority) {
      return priorityOrder[a.priority] - priorityOrder[b.priority]
    }
    return Date.parse(a.receivedAt) - Date.parse(b.receivedAt)
  })
}
