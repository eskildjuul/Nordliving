import type { ReactNode } from 'react'

interface FormFieldProps {
  label: string
  id: string
  children: ReactNode
}

function FormField({ label, id, children }: FormFieldProps) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  )
}

export default FormField
