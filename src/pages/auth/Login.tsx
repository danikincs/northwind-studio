import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Button, Checkbox, Icon, TextField } from '../../components/ui'
import { DEMO_EMAIL, DEMO_PASSWORD, useAuth } from '../../lib/auth'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import { AuthShell } from './AuthShell'

export function Login() {
  useDocumentTitle('Log in')
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const from = (location.state as { from?: string } | null)?.from ?? '/app'

  if (user) return <Navigate to="/app" replace />

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email address.'
    if (password.length < 6) next.password = 'Passwords have at least 6 characters.'
    setErrors(next)
    setFormError(null)
    if (Object.keys(next).length) return
    setLoading(true)
    const err = await login(email, password)
    setLoading(false)
    if (err) setFormError(err)
    else navigate(from, { replace: true })
  }

  return (
    <AuthShell
      title="Welcome back"
      lede="Log in to see what is owed, what is paid and what is next."
      footer={
        <>
          New to Ledgerly? <Link to="/signup">Create an account</Link>
        </>
      }
    >
      <div className="auth__hint">
        <span>
          Demo: <code>{DEMO_EMAIL}</code> / <code>{DEMO_PASSWORD}</code>
        </span>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setEmail(DEMO_EMAIL)
            setPassword(DEMO_PASSWORD)
            setErrors({})
          }}
        >
          Fill in
        </Button>
      </div>
      <form className="form-card" onSubmit={submit} noValidate>
        {formError && (
          <div className="alert alert--error" role="alert">
            <Icon name="alert" size={18} />
            {formError}
          </div>
        )}
        <TextField label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} placeholder="you@studio.com" />
        <TextField label="Password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
        <div className="auth__between">
          <Checkbox label="Keep me signed in" defaultChecked />
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
        <Button type="submit" size="lg" loading={loading} fullWidth>
          Log in
        </Button>
      </form>
    </AuthShell>
  )
}
