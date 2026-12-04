import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { cx } from '../../lib/format'
import { Icon, type IconName } from './Icon'
import { Logo } from './Logo'
import './Sidebar.css'

export interface SidebarItem {
  to: string
  label: string
  icon: IconName
  end?: boolean
  badge?: string
}

export interface SidebarProps {
  items: SidebarItem[]
  open: boolean
  onClose: () => void
  footer?: ReactNode
  workspace?: string
}

export function Sidebar({ items, open, onClose, footer, workspace }: SidebarProps) {
  return (
    <>
      <div className={cx('sidebar-scrim', open && 'is-open')} onClick={onClose} aria-hidden="true" />
      <aside className={cx('sidebar', open && 'is-open')} aria-label="App navigation">
        <div className="sidebar__top">
          <Logo to="/app" />
          <button type="button" className="sidebar__close" onClick={onClose} aria-label="Close menu">
            <Icon name="x" />
          </button>
        </div>
        {workspace && <div className="sidebar__workspace">{workspace}</div>}
        <nav className="sidebar__nav">
          {items.map((it) => (
            <NavLink key={it.to} to={it.to} end={it.end} onClick={onClose} className={({ isActive }) => cx('sidebar__item', isActive && 'is-active')}>
              <Icon name={it.icon} size={20} />
              <span>{it.label}</span>
              {it.badge && <span className="sidebar__badge">{it.badge}</span>}
            </NavLink>
          ))}
        </nav>
        {footer && <div className="sidebar__footer">{footer}</div>}
      </aside>
    </>
  )
}
