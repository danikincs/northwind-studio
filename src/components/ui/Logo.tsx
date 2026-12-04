import { Link } from 'react-router-dom'
import './Logo.css'

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg className="logo__mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" className="logo__tile" />
      <path d="M11 8v14h10" fill="none" className="logo__stroke" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="22" cy="10" r="2.5" className="logo__dot" />
    </svg>
  )
}

export function Logo({ to = '/', tone = 'default' }: { to?: string; tone?: 'default' | 'inverse' }) {
  return (
    <Link to={to} className={`logo logo--${tone}`} aria-label="Ledgerly home">
      <LogoMark />
      <span className="logo__word">Ledgerly</span>
    </Link>
  )
}
