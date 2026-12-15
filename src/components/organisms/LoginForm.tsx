import Button from '../atoms/Button'
import Input from '../atoms/Input'
import FormField from '../molecules/FormField'

import { useState } from 'react'

interface LoginFormProps {
  onLogin: (employeeNumber: string) => void
}

function LoginForm({ onLogin }: LoginFormProps) {
  const [number, setNumber] = useState('')
  const date = new Date().toLocaleDateString('da-DK', { dateStyle: 'full' })

  return (
    <form
      className="login-form"
      onSubmit={(event) => {
        event.preventDefault()
        if (number.trim()) onLogin(number.trim())
      }}
    >
      <h2>Velkommen</h2>
      <p className="login-form__date">{date}</p>
      <p>Indtast dit personalenummer for at åbne dit arbejdsområde.</p>
      <FormField id="employee-number" label="Personalenummer">
        <Input id="employee-number" value={number} onChange={setNumber} />
      </FormField>
      <Button type="submit" disabled={!number.trim()}>Log ind</Button>
    </form>
  )
}

export default LoginForm
