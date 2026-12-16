interface InputProps {
  id: string
  value: string
  placeholder?: string
  type?: string
  onChange: (value: string) => void
  error?: string
}

function Input({ id, value, placeholder, type = 'text', onChange, error }: InputProps) {
  return (
    <>
      <input
        className={error ? 'input input--error' : 'input'}
        id={id}
        value={value}
        placeholder={placeholder}
        type={type}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && <span className="input__message" id={`${id}-error`}>{error}</span>}
    </>
  )
}

export default Input
