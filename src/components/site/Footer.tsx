import { Link } from 'react-router-dom'
import { Logo } from '../ui/Logo'
import './Footer.css'

const cols = [
  { title: 'Product', links: [['Features', '/features'], ['Pricing', '/pricing'], ['Style guide', '/styleguide'], ['Sign up', '/signup']] },
  { title: 'Company', links: [['About', '/about'], ['Blog', '/blog'], ['Contact', '/contact']] },
  { title: 'Account', links: [['Log in', '/login'], ['Forgot password', '/forgot-password'], ['Open app', '/app']] },
]

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo tone="inverse" />
          <p>Invoicing and expenses for small studios. Calm money, warm paper.</p>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h4 className="footer__title">{c.title}</h4>
            <ul>
              {c.links.map(([label, to]) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="container footer__legal">
        <span>© 2026 Ledgerly Studio Ltd. A fictional product.</span>
        <span>Made on warm paper, in Lisbon.</span>
      </div>
    </footer>
  )
}
