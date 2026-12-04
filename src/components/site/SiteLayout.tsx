import { Outlet } from 'react-router-dom'
import { Button } from '../ui/Button'
import { Navbar } from '../ui/Navbar'
import { useAuth } from '../../lib/auth'
import { ThemeToggle } from '../../lib/theme'
import { Footer } from './Footer'

const links = [
  { to: '/features', label: 'Features' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function SiteLayout() {
  const { user } = useAuth()
  return (
    <>
      <Navbar
        links={links}
        actions={
          <>
            <ThemeToggle />
            {user ? (
              <Button to="/app" size="sm">
                Open app
              </Button>
            ) : (
              <>
                <Button to="/login" variant="ghost" size="sm">
                  Log in
                </Button>
                <Button to="/signup" size="sm">
                  Start free
                </Button>
              </>
            )}
          </>
        }
      />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
