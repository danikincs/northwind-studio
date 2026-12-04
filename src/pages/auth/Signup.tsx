import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Button, Checkbox, Icon, Select, TextField } from '../../components/ui'
import { useAuth } from '../../lib/auth'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import { AuthShell } from './AuthShell'

export function Signup() {
  useDocumentTitle('Create your account')
  const { user, signup } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', size: 'solo', terms: false })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }))

  if (user) return <Navigate to="/app" replace />

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = 'Tell us your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (form.password.length < 8) next.password = 'Use at least 8 characters.'
    if (!form.terms) next.terms = 'Please accept the terms to continue.'
    setErrors(next)
    setFormError(null)
    if (Object.keys(next).length) return
    setLoading(true)
    const err = await signup(form.name, form.email, form.password)
    setLoading(false)
    if (err) setFormError(err)
    else navigate('/app', { replace: true })
  }

  return (
    <AuthShell
      title="Start your free trial"
      lede="30 days, no card. Send your first invoice in a few minutes."
      footer={
        <>
          Already have an account? <Link to="/login">Log in</Link>
        </>
      }
    >
      <form className="form-card" onSubmit={submit} noValidate>
        {formError && (
          <div className="alert alert--error" role="alert">
            <Icon name="alert" size={18} />
            {formError} (Hint: try a different email than taken@ledgerly.test.)
          </div>
        )}
        <TextField label="Full name" value={form.name} onChange={(e) => set('name', e.target.value)} error={errors.name} autoComplete="name" />
        <TextField label="Work email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} error={errors.email} autoComplete="email" />
        <TextField label="Password" type="password" value={form.password} onChange={(e) => set('password', e.target.value)} error={errors.password} help="At least 8 characters." autoComplete="new-password" />
        <div className="field">
          <label className="field__label" htmlFor="size">
            Studio size
          </label>
          <Select id="size" value={form.size} onChange={(e) => set('size', e.target.value)} options={[{ value: 'solo', label: 'Just me' }, { value: 'small', label: '2 to 5 people' }, { value: 'mid', label: '6 to 25 people' }]} />
        </div>
        <div>
          <Checkbox label="I agree to the terms and privacy policy" checked={form.terms} onChange={(e) => set('terms', e.target.checked)} />
          {errors.terms && (
            <p className="field__error" role="alert" style={{ marginTop: 'var(--space-2)' }}>
              {errors.terms}
            </p>
          )}
        </div>
        <Button type="submit" size="lg" loading={loading} fullWidth>
          Create account
        </Button>
        <p className="muted" style={{ fontSize: 'var(--text-sm)' }}>
          Demo login still works: demo@ledgerly.test / demo1234
        </p>
      </form>
    </AuthShell>
  )
}
