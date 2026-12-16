import Select from '../atoms/Select'
import FormField from '../molecules/FormField'
import SearchField from '../molecules/SearchField'

import { categories, priorities, activeStatuses } from '../../inquiryOptions'

interface InboxFiltersProps {
  search: string
  status: string
  category: string
  priority: string
  sort: string
  onSearch: (value: string) => void
  onStatus: (value: string) => void
  onCategory: (value: string) => void
  onPriority: (value: string) => void
  onSort: (value: string) => void
}

const sorting = [
  { label: 'Prioritet', value: 'priority' },
  { label: 'Ventetid', value: 'waitingTime' },
]

const all = { label: 'Alle', value: '' }

function InboxFilters({
  search, status, category, priority, sort,
  onSearch, onStatus, onCategory, onPriority, onSort,
}: InboxFiltersProps) {
  return (
    <div className="inbox-filters">
      <SearchField value={search} onChange={onSearch} />
      <div className="inbox-filters__fields">
        <FormField id="filter-status" label="Status">
          <Select
            id="filter-status"
            value={status}
            options={[all, ...activeStatuses]}
            onChange={onStatus}
          />
        </FormField>
        <FormField id="filter-category" label="Kategori">
          <Select
            id="filter-category"
            value={category}
            options={[all, ...categories]}
            onChange={onCategory}
          />
        </FormField>
        <FormField id="filter-priority" label="Prioritet">
          <Select
            id="filter-priority"
            value={priority}
            options={[all, ...priorities]}
            onChange={onPriority}
          />
        </FormField>
        <FormField id="filter-sort" label="Sortering">
          <Select
            id="filter-sort"
            value={sort}
            options={sorting}
            onChange={onSort}
          />
        </FormField>
      </div>
    </div>
  )
}

export default InboxFilters
