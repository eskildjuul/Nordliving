import NavItem from '../molecules/NavItem'

interface SidebarProps {
  activeItem: string
  onSelect: (item: string) => void
}

function Sidebar({ activeItem, onSelect }: SidebarProps) {
  return (
    <nav className="sidebar" aria-label="Arbejdsområde">
      <h2 className="sidebar__title">ARBEJDSOMRÅDE</h2>
      {['Indbakke', 'Retningslinjer', 'Afsluttede sager'].map((item) => (
        <NavItem
          key={item}
          label={item}
          isActive={activeItem === item}
          onClick={() => onSelect(item)}
        />
      ))}
    </nav>
  )
}

export default Sidebar
