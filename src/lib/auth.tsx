import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

const KEY = 'ledgerly.session'
export const DEMO_EMAIL = 'demo@ledgerly.test'
export const DEMO_PASSWORD = 'demo1234'

export interface Session {
  name: string
  email: string
}

interface AuthApi {
  user: Session | null
  login: (email: string, password: string) => Promise<string | null>
  signup: (name: string, email: string, password: string) => Promise<string | null>
  logout: () => void
}

const AuthContext = createContext<AuthApi | null>(null)
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

function read(): Session | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Session) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Session | null>(read)

  const persist = useCallback((s: Session | null) => {
    if (s) localStorage.setItem(KEY, JSON.stringify(s))
    else localStorage.removeItem(KEY)
    setUser(s)
  }, [])

  const api = useMemo<AuthApi>(
    () => ({
      user,
      async login(email, password) {
        await wait(700)
        if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
          persist({ name: 'Dana Whitlock', email: DEMO_EMAIL })
          return null
        }
        return 'That email and password do not match. Try the demo login below.'
      },
      async signup(name, email) {
        await wait(900)
        if (email.trim().toLowerCase() === 'taken@ledgerly.test') return 'An account with that email already exists.'
        persist({ name, email })
        return null
      },
      logout() {
        persist(null)
      },
    }),
    [user, persist],
  )
  return <AuthContext.Provider value={api}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <>{children}</>
}
