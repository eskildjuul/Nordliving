import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ai'
  disabled?: boolean
  onClick?: () => void
  type?: 'button' | 'submit'
}

function Button({ children, variant = 'primary', disabled, onClick, type = 'button' }: ButtonProps) {
  return (
    <button
      className={`button button--${variant}`}
      type={type}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default Button
