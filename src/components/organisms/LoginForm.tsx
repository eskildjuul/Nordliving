import Button from '../atoms/Button'
import Input from '../atoms/Input'
import FormField from '../molecules/FormField'

import { useState } from 'react'

interface LoginFormProps {
  onLogin: (employeeNumber: string) => void
}

function LoginForm({ onLogin }: LoginFormProps) {
  const [number, setNumber] = useState('')
  const validNumber = /^[0-9]+$/.test(number)
  const today = new Date().toLocaleDateString('da-DK', { dateStyle: 'full' })
  const date = today.charAt(0).toUpperCase() + today.slice(1)

  return (
    <form
      className="login-form"
      onSubmit={(event) => {
        event.preventDefault()
        if (validNumber) onLogin(number)
      }}
    >
      <h2>Velkommen</h2>
      <p className="login-form__date">{date}</p>
      <p>Indtast dit personalenummer for at åbne dit arbejdsområde.</p>
      <FormField id="employee-number" label="Personalenummer">
        <Input
          id="employee-number"
          placeholder="Indtast personalenummer"
          value={number}
          onChange={setNumber}
          error={number && !validNumber ? 'Brug kun tal i personalenummeret.' : undefined}
        />
      </FormField>
      <Button type="submit" disabled={!validNumber}>Log ind</Button>
    </form>
  )
}

export default LoginForm
