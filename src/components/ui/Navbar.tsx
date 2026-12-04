import { useState, type ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { cx } from '../../lib/format'
import { Icon } from './Icon'
import { Logo } from './Logo'
import './Navbar.css'

export interface NavbarLink {
  to: string
  label: string
}

export interface NavbarProps {
  links: NavbarLink[]
  actions?: ReactNode
  /** Sit on top of a dark hero without a background until scrolled. */
  transparent?: boolean
}

export function Navbar({ links, actions, transparent = false }: NavbarProps) {
  const [open, setOpen] = useState(false)
  return (
    <header className={cx('navbar', transparent && 'navbar--transparent')}>
      <div className="container navbar__inner">
        <Logo />
        <nav className={cx('navbar__links', open && 'is-open')} aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => cx('navbar__link', isActive && 'is-active')} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
          <div className="navbar__actions navbar__actions--mobile">{actions}</div>
        </nav>
        <div className="navbar__actions navbar__actions--desktop">{actions}</div>
        <button type="button" className="navbar__toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'x' : 'menu'} />
        </button>
      </div>
    </header>
  )
}
