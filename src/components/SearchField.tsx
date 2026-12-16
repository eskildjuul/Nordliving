import { useId } from 'react'
import Input from './Input'
import Icon from './Icon'

interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
}

function SearchField({ value, onChange }: SearchFieldProps) {
  const id = useId()
  const placeholder = 'Søg efter kunde eller emne'

  return (
    <div className="search-field">
      <label className="search-field__label" htmlFor={id}>{placeholder}</label>
      <Icon name="search" />
      <Input id={id} type="search" value={value} onChange={onChange} placeholder={placeholder} />
    </div>
  )
}

export default SearchField
