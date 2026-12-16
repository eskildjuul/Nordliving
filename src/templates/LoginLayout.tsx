import type { ReactNode } from 'react'

interface LoginLayoutProps {
  children: ReactNode
}

function LoginLayout({ children }: LoginLayoutProps) {
  return (
    <main className="login-layout">
      <h1 className="login-layout__logo">NordLiving</h1>
      {children}
    </main>
  )
}

export default LoginLayout
