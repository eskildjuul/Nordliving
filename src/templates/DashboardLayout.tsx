import type { ReactNode } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

interface DashboardLayoutProps {
  employeeNumber: string
  onLogout: () => void
  activeItem: string
  onSelect: (item: string) => void
  children: ReactNode
}

function DashboardLayout({ employeeNumber, onLogout, activeItem, onSelect, children }: DashboardLayoutProps) {
  return (
    <div className="dashboard-layout">
      <Header employeeNumber={employeeNumber} onLogout={onLogout} />
      <div className="dashboard-layout__body">
        <Sidebar activeItem={activeItem} onSelect={onSelect} />
        <main className="dashboard-layout__workspace">{children}</main>
      </div>
    </div>
  )
}

export default DashboardLayout
