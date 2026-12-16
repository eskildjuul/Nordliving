interface NavItemProps {
  label: string
  isActive: boolean
  onClick: () => void
}

function NavItem({ label, isActive, onClick }: NavItemProps) {
  return (
    <button
      type="button"
      className="nav-item"
      aria-current={isActive ? 'page' : undefined}
      onClick={onClick}
    >
      {label}
    </button>
  )
}

export default NavItem
