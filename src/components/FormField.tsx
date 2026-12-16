import type { ReactNode } from 'react'

interface FormFieldProps {
  label: string
  id: string
  children: ReactNode
  error?: string
}

function FormField({ label, id, children, error }: FormFieldProps) {
  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label}
        {error && <span className="form-field__error" role="alert">{error}</span>}
      </label>
      {children}
    </div>
  )
}

export default FormField
