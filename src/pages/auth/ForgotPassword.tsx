import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Button, Icon, TextField } from '../../components/ui'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import { AuthShell } from './AuthShell'

export function ForgotPassword() {
  useDocumentTitle('Reset password')
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter the email you signed up with.')
      return
    }
    setError(undefined)
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSent(true)
    }, 800)
  }

  return (
    <AuthShell
      title="Reset your password"
      lede="We will email you a link to choose a new one."
      footer={
        <>
          Remembered it? <Link to="/login">Back to log in</Link>
        </>
      }
    >
      {sent ? (
        <div className="alert alert--success" role="status">
          <Icon name="mail" size={18} />
          <span>
            If an account exists for <strong>{email}</strong>, a reset link is on its way.
          </span>
        </div>
      ) : (
        <form className="form-card" onSubmit={submit} noValidate>
          <TextField label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={error} placeholder="you@studio.com" />
          <Button type="submit" size="lg" loading={loading} fullWidth>
            Send reset link
          </Button>
        </form>
      )}
    </AuthShell>
  )
}
