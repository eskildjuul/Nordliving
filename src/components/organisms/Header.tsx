interface HeaderProps {
  employeeNumber: string
}

function Header({ employeeNumber }: HeaderProps) {
  return (
    <header className="header">
      <strong className="header__logo">NordLiving</strong>
      <div className="header__employee">
        <strong>Kundeservice</strong>
        <span>Personalenr. {employeeNumber}</span>
      </div>
    </header>
  )
}

export default Header
