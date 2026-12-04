import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { Avatar, Button, Dropdown, Sidebar, Tooltip, type SidebarItem } from '../ui'
import { useAuth } from '../../lib/auth'
import { ThemeToggle } from '../../lib/theme'
import { studioName } from '../../data/team'
import { invoices } from '../../data/invoices'
import './AppLayout.css'

const overdue = invoices.filter((i) => i.status === 'overdue').length

const items: SidebarItem[] = [
  { to: '/app', label: 'Dashboard', icon: 'home', end: true },
  { to: '/app/invoices', label: 'Invoices', icon: 'invoice', badge: String(overdue) },
  { to: '/app/clients', label: 'Clients', icon: 'users' },
  { to: '/app/expenses', label: 'Expenses', icon: 'receipt' },
  { to: '/app/reports', label: 'Reports', icon: 'chart' },
  { to: '/app/settings', label: 'Settings', icon: 'settings' },
]

export function AppLayout() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const name = user?.name ?? 'Guest'
  return (
    <div className="shell">
      <Sidebar
        items={items}
        open={open}
        onClose={() => setOpen(false)}
        workspace={studioName}
        footer={
          <div className="shell__plan">
            <strong>Studio plan</strong>
            <span>4 of 5 seats used</span>
            <div className="shell__meter" role="progressbar" aria-valuenow={80} aria-valuemin={0} aria-valuemax={100} aria-label="Seats used">
              <span style={{ width: '80%' }} />
            </div>
          </div>
        }
      />
      <div className="shell__main">
        <header className="topbar">
          <Button variant="ghost" iconOnly icon="menu" aria-label="Open menu" className="topbar__menu" onClick={() => setOpen(true)} />
          <span className="topbar__spacer" />
          <Tooltip content="Notifications" side="bottom">
            <Button variant="ghost" iconOnly icon="bell" aria-label="Notifications" />
          </Tooltip>
          <ThemeToggle />
          <Dropdown
            header={
              <div>
                <strong>{name}</strong>
                <div className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                  {user?.email}
                </div>
              </div>
            }
            items={[
              { label: 'Settings', icon: 'settings', onSelect: () => navigate('/app/settings') },
              { label: 'Billing', icon: 'card', onSelect: () => navigate('/app/settings?tab=billing') },
              'separator',
              {
                label: 'Log out',
                icon: 'logout',
                tone: 'danger',
                onSelect: () => {
                  logout()
                  navigate('/login')
                },
              },
            ]}
            trigger={({ open: o, toggle }) => (
              <button type="button" className="topbar__user" onClick={toggle} aria-haspopup="menu" aria-expanded={o} aria-label="User menu">
                <Avatar name={name} status="online" />
                <span className="topbar__name">{name}</span>
              </button>
            )}
          />
        </header>
        <main className="shell__content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
