import type { ReactNode } from 'react'
import { Logo } from '../../components/ui'
import '../../components/site/Marketing.css'
import './Auth.css'

export function AuthShell({ title, lede, children, footer }: { title: string; lede: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="auth">
      <aside className="auth__art">
        <Logo tone="inverse" />
        <div>
          <p className="auth__quote">“Ledgerly turned the worst day of my month into a five-minute task.”</p>
          <p className="auth__by">Jonas Ibarra, Tidewater Coffee Co.</p>
        </div>
        <span className="auth__fine">© 2026 Ledgerly</span>
      </aside>
      <main className="auth__main">
        <div className="auth__panel">
          <div className="auth__mobile-logo">
            <Logo />
          </div>
          <h1>{title}</h1>
          <p className="muted">{lede}</p>
          {children}
          {footer && <p className="auth__footer">{footer}</p>}
        </div>
      </main>
    </div>
  )
}
