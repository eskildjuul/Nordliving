import Icon from './Icon'

interface SelectProps {
  id: string
  value: string
  options: { label: string; value: string }[]
  onChange: (value: string) => void
  required?: boolean
}

function Select({ id, value, options, onChange, required }: SelectProps) {
  return (
    <div className="select">
      <select
        className="select__field"
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
      <Icon name="chevron-down" size="small" />
    </div>
  )
}

export default Select
