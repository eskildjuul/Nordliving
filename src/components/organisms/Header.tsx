import Button from '../atoms/Button'

interface HeaderProps {
  employeeNumber: string
  onLogout: () => void
}

function Header({ employeeNumber, onLogout }: HeaderProps) {
  return (
    <header className="header">
      <strong className="header__logo">NordLiving</strong>
      <div className="header__employee">
        <strong>Kundeservice</strong>
        <span>Personalenr. {employeeNumber}</span>
      </div>
      <Button variant="secondary" onClick={onLogout}>Log af</Button>
    </header>
  )
}

export default Header
