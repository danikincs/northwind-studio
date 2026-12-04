import { useState, type FormEvent } from 'react'
import { Button, Card, Icon, Select, TextField, Textarea, Field, Checkbox } from '../../components/ui'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import '../../components/site/Marketing.css'

interface Errors {
  name?: string
  email?: string
  message?: string
}

export function Contact() {
  useDocumentTitle('Contact')
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const next: Errors = {}
    if (!String(f.get('name')).trim()) next.name = 'Tell us your name.'
    if (!/^\S+@\S+\.\S+$/.test(String(f.get('email')))) next.email = 'Enter a valid email address.'
    if (String(f.get('message')).trim().length < 10) next.message = 'A few more words please (10 characters or more).'
    setErrors(next)
    if (Object.keys(next).length) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSent(true)
    }, 800)
  }

  return (
    <>
      <div className="container page-head">
        <span className="eyebrow">Contact</span>
        <h1>Talk to a human.</h1>
        <p>Questions, feedback or a feature you wish existed. We read everything and reply within one working day.</p>
      </div>
      <section className="container split" style={{ alignItems: 'start' }}>
        <Card padding="lg" variant="raised">
          {sent ? (
            <div className="alert alert--success" role="status">
              <Icon name="check" />
              <span>
                <strong>Message sent.</strong> Thank you, we will be in touch within one working day.
              </span>
            </div>
          ) : (
            <form className="form-card" onSubmit={submit} noValidate>
              <div className="form-grid">
                <TextField label="Your name" name="name" error={errors.name} placeholder="Dana Whitlock" />
                <TextField label="Email" name="email" type="email" error={errors.email} placeholder="you@studio.com" />
              </div>
              <Field label="Topic">{({ id }) => <Select id={id} name="topic" defaultValue="sales" options={[{ value: 'sales', label: 'Pricing and plans' }, { value: 'support', label: 'Help with my account' }, { value: 'press', label: 'Press' }, { value: 'other', label: 'Something else' }]} />}</Field>
              <Field label="Message" error={errors.message}>
                {({ id, invalid, describedBy }) => <Textarea id={id} name="message" invalid={invalid} aria-describedby={describedBy} placeholder="How can we help?" />}
              </Field>
              <Checkbox label="Send me the monthly newsletter" name="newsletter" />
              <Button type="submit" loading={loading} size="lg">
                Send message
              </Button>
            </form>
          )}
        </Card>
        <div className="stack">
          <h2 style={{ fontSize: 'var(--text-2xl)' }}>Other ways to reach us</h2>
          <p className="muted">Email hello@ledgerly.test or find us at Rua do Alecrim 21, Lisbon. Support is open Monday to Friday, 9 to 6 Lisbon time.</p>
          <Card variant="tinted">
            <strong>Average first reply</strong>
            <p className="big-number" style={{ marginTop: 'var(--space-2)' }}>
              3h 20m
            </p>
          </Card>
        </div>
      </section>
    </>
  )
}
