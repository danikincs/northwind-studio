import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Avatar, Badge, Button, Card, Field, Input, Modal, Select, Switch, Table, Tabs, Textarea, useToast, type Column } from '../../components/ui'
import { currentUser, studioName, team } from '../../data/team'
import type { TeamMember } from '../../data/types'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import '../../components/app/AppLayout.css'

const tabs = [
  { id: 'profile', label: 'Profile' },
  { id: 'team', label: 'Team' },
  { id: 'billing', label: 'Billing' },
  { id: 'notifications', label: 'Notifications' },
]

export function Settings() {
  useDocumentTitle('Settings')
  const [params, setParams] = useSearchParams()
  const tab = tabs.some((t) => t.id === params.get('tab')) ? (params.get('tab') as string) : 'profile'
  return (
    <>
      <div className="page-title">
        <div>
          <h1>Settings</h1>
          <p>Your profile, your people and your plan.</p>
        </div>
      </div>
      <Tabs tabs={tabs} value={tab} onChange={(id) => setParams({ tab: id })} />
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} style={{ marginTop: 'var(--space-6)' }}>
        {tab === 'profile' && <Profile />}
        {tab === 'team' && <Team />}
        {tab === 'billing' && <Billing />}
        {tab === 'notifications' && <Notifications />}
      </div>
    </>
  )
}

function Profile() {
  const toast = useToast()
  const [name, setName] = useState(currentUser.name)
  const [studio, setStudio] = useState(studioName)
  const [error, setError] = useState('')
  return (
    <Card padding="lg" style={{ maxWidth: '40rem' }}>
      <form
        className="form-card"
        onSubmit={(e) => {
          e.preventDefault()
          if (!name.trim()) return setError('Your name cannot be empty.')
          setError('')
          toast.show({ title: 'Profile saved' })
        }}
      >
        <div className="cell-person">
          <Avatar name={name || 'Ledgerly'} size="lg" />
          <Button variant="secondary" size="sm" type="button">
            Change photo
          </Button>
        </div>
        <div className="form-grid">
          <Field label="Full name" error={error}>
            {({ id, invalid }) => <Input id={id} invalid={invalid} value={name} onChange={(e) => setName(e.target.value)} />}
          </Field>
          <Field label="Studio name">{({ id }) => <Input id={id} value={studio} onChange={(e) => setStudio(e.target.value)} />}</Field>
        </div>
        <Field label="Email" help="Your login email can only be changed by support.">
          {({ id }) => <Input id={id} value={currentUser.email} disabled readOnly />}
        </Field>
        <Field label="Default invoice note" optional>
          {({ id }) => <Textarea id={id} defaultValue="Thank you for your business. Payment is due within 14 days." />}
        </Field>
        <div>
          <Button type="submit">Save changes</Button>
        </div>
      </form>
    </Card>
  )
}

function Team() {
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('Member')
  const [error, setError] = useState('')
  const columns: Column<TeamMember>[] = [
    { key: 'n', header: 'Member', render: (m) => <span className="cell-person"><Avatar name={m.name} /><span><strong>{m.name}</strong><br /><span className="muted">{m.email}</span></span></span> },
    { key: 'r', header: 'Role', hideOnMobile: true, render: (m) => m.role },
    { key: 's', header: 'Status', render: (m) => <Badge tone={m.status === 'Active' ? 'success' : 'warning'} dot>{m.status}</Badge> },
  ]
  return (
    <>
      <div className="toolbar" style={{ justifyContent: 'space-between' }}>
        <span className="muted">4 of 5 seats used on the Studio plan.</span>
        <Button icon="plus" onClick={() => setOpen(true)}>
          Invite member
        </Button>
      </div>
      <Card padding="none">
        <Table columns={columns} rows={team} rowKey={(m) => m.id} caption="Team members" />
      </Card>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Invite a teammate"
        description="They will get an email with a link to join."
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email address.')
                setError('')
                setOpen(false)
                toast.show({ title: 'Invitation sent', body: email })
                setEmail('')
              }}
            >
              Send invite
            </Button>
          </>
        }
      >
        <div className="stack">
          <Field label="Email" error={error}>
            {({ id, invalid }) => <Input id={id} invalid={invalid} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@studio.com" />}
          </Field>
          <Field label="Role">{({ id }) => <Select id={id} value={role} onChange={(e) => setRole(e.target.value)} options={['Admin', 'Member', 'Viewer'].map((r) => ({ value: r, label: r }))} />}</Field>
        </div>
      </Modal>
    </>
  )
}

function Billing() {
  const toast = useToast()
  return (
    <div className="stack" style={{ maxWidth: '40rem' }}>
      <Card padding="lg" variant="ink">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div>
            <span className="eyebrow">Current plan</span>
            <h2 style={{ fontSize: 'var(--text-3xl)', marginTop: 'var(--space-2)' }}>Studio, billed yearly</h2>
            <p style={{ color: 'var(--color-hero-muted)' }}>$288 per year. Renews on 12 March 2027.</p>
          </div>
          <Button to="/pricing" variant="secondary">
            Change plan
          </Button>
        </div>
      </Card>
      <Card title="Payment method" padding="lg">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <span className="cell-person">
            <Badge tone="info">Visa</Badge>
            <span>
              <strong className="num">•••• •••• •••• 4417</strong>
              <br />
              <span className="muted">Expires 08/28</span>
            </span>
          </span>
          <Button variant="secondary" size="sm" onClick={() => toast.show({ tone: 'info', title: 'Card update opens here' })}>
            Update card
          </Button>
        </div>
      </Card>
      <Card title="Billing history" padding="lg">
        {[['12 Mar 2026', '$288.00'], ['12 Mar 2025', '$264.00']].map(([d, a]) => (
          <div key={d} className="row" style={{ justifyContent: 'space-between', padding: 'var(--space-3) 0', borderBottom: '1px solid var(--color-border)' }}>
            <span>{d}</span>
            <span className="num">{a}</span>
            <Badge tone="success">Paid</Badge>
          </div>
        ))}
      </Card>
    </div>
  )
}

function Notifications() {
  const toast = useToast()
  const [prefs, setPrefs] = useState({ paid: true, overdue: true, views: false, digest: true, product: false })
  const set = (k: keyof typeof prefs) => (v: boolean) => {
    setPrefs((p) => ({ ...p, [k]: v }))
    toast.show({ title: 'Preference saved' })
  }
  return (
    <Card padding="lg" style={{ maxWidth: '40rem' }}>
      <div className="stack" style={{ gap: 'var(--space-5)' }}>
        <Switch checked={prefs.paid} onChange={set('paid')} label="Invoice paid" description="Email me the moment a client pays." />
        <Switch checked={prefs.overdue} onChange={set('overdue')} label="Invoice overdue" description="A daily note when something is past due." />
        <Switch checked={prefs.views} onChange={set('views')} label="Invoice viewed" description="Know when a client opens an invoice." />
        <Switch checked={prefs.digest} onChange={set('digest')} label="Weekly digest" description="Monday summary of money in and out." />
        <Switch checked={prefs.product} onChange={set('product')} label="Product news" description="Occasional updates about new features." />
        <Switch checked={false} onChange={() => undefined} disabled label="SMS alerts" description="Available on the Agency plan." />
      </div>
    </Card>
  )
}
