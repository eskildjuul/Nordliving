import LoginLayout from '../templates/LoginLayout'
import LoginForm from '../components/organisms/LoginForm'

interface LoginPageProps {
  onLogin: (employeeNumber: string) => void
}

function LoginPage({ onLogin }: LoginPageProps) {
  return (
    <LoginLayout>
      <div className="login-page">
        <LoginForm onLogin={onLogin} />
      </div>
    </LoginLayout>
  )
}

export default LoginPage
