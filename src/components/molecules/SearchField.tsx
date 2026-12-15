import { useId } from 'react'
import Input from '../atoms/Input'
import Icon from '../atoms/Icon'

interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

function SearchField({ value, onChange, placeholder = 'Søg efter kunde eller emne' }: SearchFieldProps) {
  const id = useId()

  return (
    <div className="search-field">
      <label className="search-field__label" htmlFor={id}>{placeholder}</label>
      <Icon name="search" />
      <Input id={id} type="search" value={value} onChange={onChange} placeholder={placeholder} />
    </div>
  )
}

export default SearchField
