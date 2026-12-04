import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import {
  Accordion, Avatar, AvatarGroup, Badge, Button, Card, Checkbox, Dropdown, EmptyState, Field, Icon, Input, Modal, Navbar, Pagination,
  Select, Sidebar, Skeleton, SkeletonRows, StatCard, Switch, Table, Tabs, Tag, TextField, Textarea, Toast, Tooltip, useToast,
} from '../components/ui'
import { BarChart } from '../components/app/BarChart'
import { revenueByMonth } from '../data/invoices'
import { faqs } from '../data/marketing'
import { ThemeToggle } from '../lib/theme'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import '../components/site/Marketing.css'
import './Styleguide.css'

const swatches = [
  ['--color-bg', 'Background'], ['--color-bg-sunken', 'Sunken'], ['--color-surface', 'Surface'], ['--color-border', 'Border'],
  ['--color-text', 'Text'], ['--color-text-muted', 'Muted text'], ['--color-primary', 'Primary'], ['--color-primary-soft', 'Primary soft'],
  ['--color-accent', 'Accent'], ['--color-accent-soft', 'Accent soft'], ['--color-success', 'Success'], ['--color-warning', 'Warning'],
  ['--color-danger', 'Danger'], ['--color-info', 'Info'],
]
const radii = ['xs', 'sm', 'md', 'lg', 'xl', 'full']
const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl']
const spaces = [1, 2, 3, 4, 5, 6, 7, 8]

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="sg-section" id={id}>
      <h2>{title}</h2>
      <div className="sg-body">{children}</div>
    </section>
  )
}
const Demo = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="sg-demo">
    <span className="sg-label">{label}</span>
    <div className="sg-row">{children}</div>
  </div>
)

const rows = [
  { id: 1, name: 'Halden & Rowe', status: 'Active', amount: 5400 },
  { id: 2, name: 'Tidewater Coffee', status: 'Active', amount: 3250 },
  { id: 3, name: 'Plume Health', status: 'Late', amount: 3490 },
]

export function Styleguide() {
  useDocumentTitle('Style guide')
  const toast = useToast()
  const [modal, setModal] = useState(false)
  const [tab, setTab] = useState('one')
  const [pill, setPill] = useState('a')
  const [page, setPage] = useState(2)
  const [on, setOn] = useState(true)
  return (
    <div className="sg">
      <header className="sg-top">
        <div className="container sg-top__inner">
          <div>
            <span className="eyebrow">Ledgerly design system</span>
            <h1>Style guide</h1>
          </div>
          <div className="row">
            <ThemeToggle />
            <Button to="/" variant="secondary" size="sm">
              Back to site
            </Button>
          </div>
        </div>
      </header>
      <div className="container sg-layout">
        <nav className="sg-nav" aria-label="Sections">
          {['Color', 'Type', 'Space and radius', 'Shadow and motion', 'Buttons', 'Forms', 'Badges', 'Avatars', 'Cards', 'Overlays', 'Menus', 'Tabs', 'Tables', 'Feedback', 'Navigation', 'Charts'].map((s) => (
            <a key={s} href={`#${s.toLowerCase().replace(/ /g, '-')}`}>
              {s}
            </a>
          ))}
        </nav>
        <div className="sg-content">
          <Section id="color" title="Color">
            <div className="sg-swatches">
              {swatches.map(([v, l]) => (
                <div key={v} className="sg-swatch">
                  <span className="sg-swatch__chip" style={{ background: `var(${v})` }} />
                  <strong>{l}</strong>
                  <code>{v}</code>
                </div>
              ))}
            </div>
          </Section>
          <Section id="type" title="Type">
            <div className="stack">
              <p className="muted">Display: Fraunces. Interface: Hanken Grotesk. Data: JetBrains Mono.</p>
              {sizes.map((s) => (
                <div key={s} className="sg-type">
                  <code>--text-{s}</code>
                  <span style={{ fontSize: `var(--text-${s})`, fontFamily: ['xs', 'sm', 'md', 'lg'].includes(s) ? 'var(--font-ui)' : 'var(--font-display)', lineHeight: 1.1 }}>Paid in full, on paper</span>
                </div>
              ))}
              <code style={{ fontFamily: 'var(--font-mono)' }}>LDG-1042 · $6,240.00 · 2026-12-04</code>
            </div>
          </Section>
          <Section id="space-and-radius" title="Space and radius">
            <Demo label="Spacing scale">
              {spaces.map((n) => (
                <div key={n} className="sg-space"><span style={{ width: `var(--space-${n})`, height: `var(--space-${n})` }} />{n}</div>
              ))}
            </Demo>
            <Demo label="Radius scale">
              {radii.map((r) => (
                <div key={r} className="sg-radius" style={{ borderRadius: `var(--radius-${r})` }}>{r}</div>
              ))}
            </Demo>
          </Section>
          <Section id="shadow-and-motion" title="Shadow and motion">
            <Demo label="Shadows">
              {[1, 2, 3].map((n) => (
                <div key={n} className="sg-shadow" style={{ boxShadow: `var(--shadow-${n})` }}>shadow-{n}</div>
              ))}
            </Demo>
            <Demo label="Motion (hover)">
              <Card interactive variant="raised">Lift on hover</Card>
            </Demo>
          </Section>

          <Section id="buttons" title="Buttons">
            {(['primary', 'secondary', 'ghost', 'danger'] as const).map((v) => (
              <Demo key={v} label={v}>
                <Button variant={v} size="sm">Small</Button>
                <Button variant={v}>Medium</Button>
                <Button variant={v} size="lg">Large</Button>
                <Button variant={v} icon="plus">With icon</Button>
                <Button variant={v} icon="arrow-right" iconPosition="end">Icon end</Button>
                <Button variant={v} iconOnly icon="settings" aria-label="Settings" />
                <Button variant={v} loading>Loading</Button>
                <Button variant={v} disabled>Disabled</Button>
              </Demo>
            ))}
            <Demo label="Full width"><div style={{ width: '100%', maxWidth: '24rem' }}><Button fullWidth>Continue</Button></div></Demo>
          </Section>

          <Section id="forms" title="Forms">
            <div className="sg-grid">
              <TextField label="Default" placeholder="Placeholder" help="Helper text sits under the field." />
              <TextField label="With value" defaultValue="Northlight Studio" />
              <TextField label="Error" defaultValue="not-an-email" error="Enter a valid email address." />
              <TextField label="Disabled" defaultValue="Locked" disabled />
              <TextField label="With icon" leading={<Icon name="search" size={18} />} placeholder="Search" />
              <TextField label="Optional" optional placeholder="VAT number" />
              <Field label="Select">{({ id }) => <Select id={id} defaultValue="" placeholder="Choose one" options={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]} />}</Field>
              <Field label="Select, disabled">{({ id }) => <Select id={id} disabled options={[{ value: 'a', label: 'Option A' }]} />}</Field>
              <Field label="Textarea">{({ id }) => <Textarea id={id} placeholder="A longer note" />}</Field>
              <Field label="Textarea, error" error="Please write at least 10 characters.">{({ id, invalid }) => <Textarea id={id} invalid={invalid} />}</Field>
              <Input inputSize="sm" placeholder="Small input" aria-label="Small input" />
              <Input inputSize="lg" placeholder="Large input" aria-label="Large input" />
            </div>
            <Demo label="Checkbox">
              <Checkbox label="Unchecked" />
              <Checkbox label="Checked" defaultChecked />
              <Checkbox label="Disabled" disabled />
              <Checkbox label="With description" description="Extra explanation underneath." />
            </Demo>
            <Demo label="Switch">
              <div className="stack" style={{ width: '22rem' }}>
                <Switch checked={on} onChange={setOn} label="Interactive" description="Click to toggle" />
                <Switch checked onChange={() => undefined} label="On, disabled" disabled />
                <Switch checked={false} onChange={() => undefined} label="Off, disabled" disabled />
              </div>
            </Demo>
          </Section>

          <Section id="badges" title="Badges">
            <Demo label="Tones">
              {(['neutral', 'success', 'warning', 'danger', 'info', 'brand'] as const).map((t) => <Badge key={t} tone={t}>{t}</Badge>)}
            </Demo>
            <Demo label="With dot">
              {(['neutral', 'success', 'warning', 'danger', 'info'] as const).map((t) => <Badge key={t} tone={t} dot>{t}</Badge>)}
            </Demo>
            <Demo label="Tags"><Tag>Retainer</Tag><Tag onRemove={() => undefined}>Removable</Tag></Demo>
          </Section>

          <Section id="avatars" title="Avatars">
            <Demo label="Sizes"><Avatar name="Dana Whitlock" size="sm" /><Avatar name="Dana Whitlock" /><Avatar name="Dana Whitlock" size="lg" /></Demo>
            <Demo label="Tints and status">
              {[1, 2, 3, 4].map((t) => <Avatar key={t} name="Rafael Ortega" tint={t as 1 | 2 | 3 | 4} />)}
              <Avatar name="Yuki Tanabe" status="online" /><Avatar name="Hannah Ellery" status="away" />
            </Demo>
            <Demo label="Group"><AvatarGroup names={['Dana Whitlock', 'Rafael Ortega', 'Yuki Tanabe', 'Hannah Ellery']} /></Demo>
          </Section>

          <Section id="cards" title="Cards">
            <div className="sg-grid">
              <Card title="Outline">Default card with a border.</Card>
              <Card variant="raised" title="Raised">Lifted with a shadow.</Card>
              <Card variant="tinted" title="Tinted">Sunken paper tone.</Card>
              <Card variant="ink" title="Ink">Deep green surface.</Card>
              <Card interactive title="Interactive" action={<Badge tone="brand">New</Badge>}>Hover me.</Card>
              <StatCard label="Stat card" value="$12,480" delta="+12% vs last month" trend="up" />
              <StatCard label="Down trend" value="$3,120" delta="-4% vs last month" trend="down" />
            </div>
          </Section>

          <Section id="overlays" title="Overlays">
            <Demo label="Modal">
              <Button onClick={() => setModal(true)}>Open modal</Button>
              <Modal open={modal} onClose={() => setModal(false)} title="Archive this client?" description="They will be hidden from lists but invoices stay." size="sm" footer={<><Button variant="ghost" onClick={() => setModal(false)}>Cancel</Button><Button variant="danger" onClick={() => setModal(false)}>Archive</Button></>}>
                <p className="muted">You can restore them any time from Settings.</p>
              </Modal>
            </Demo>
            <Demo label="Tooltip">
              <Tooltip content="Top tooltip"><Button variant="secondary">Hover (top)</Button></Tooltip>
              <Tooltip content="Bottom tooltip" side="bottom"><Button variant="secondary">Hover (bottom)</Button></Tooltip>
            </Demo>
          </Section>

          <Section id="menus" title="Menus">
            <Demo label="Dropdown menu">
              <Dropdown align="start" trigger={({ toggle }) => <Button variant="secondary" icon="chevron-down" iconPosition="end" onClick={toggle}>Actions</Button>} items={[{ label: 'Duplicate', icon: 'invoice', onSelect: () => undefined }, { label: 'Download', icon: 'download', onSelect: () => undefined }, { label: 'Unavailable', disabled: true, onSelect: () => undefined }, 'separator', { label: 'Delete', icon: 'trash', tone: 'danger', onSelect: () => undefined }]} />
            </Demo>
          </Section>

          <Section id="tabs" title="Tabs">
            <Demo label="Underline"><div style={{ width: '100%' }}><Tabs value={tab} onChange={setTab} tabs={[{ id: 'one', label: 'Overview' }, { id: 'two', label: 'Invoices', count: 12 }, { id: 'three', label: 'Notes' }]} /></div></Demo>
            <Demo label="Pill"><Tabs variant="pill" value={pill} onChange={setPill} tabs={[{ id: 'a', label: 'Monthly' }, { id: 'b', label: 'Yearly' }]} /></Demo>
            <Demo label="Accordion"><div style={{ width: '100%', maxWidth: '40rem' }}><Accordion items={faqs.slice(0, 3)} /></div></Demo>
          </Section>

          <Section id="tables" title="Tables">
            <Card padding="none">
              <Table caption="Example" rowKey={(r) => String(r.id)} rows={rows} onRowClick={() => undefined} columns={[
                { key: 'n', header: 'Client', render: (r) => <strong>{r.name}</strong> },
                { key: 's', header: 'Status', render: (r) => <Badge tone={r.status === 'Late' ? 'danger' : 'success'} dot>{r.status}</Badge> },
                { key: 'a', header: 'Amount', align: 'right', render: (r) => <span className="num">${r.amount.toLocaleString()}</span> },
              ]} />
            </Card>
            <Demo label="Pagination"><Pagination page={page} pageCount={5} onChange={setPage} /></Demo>
          </Section>

          <Section id="feedback" title="Feedback">
            <Demo label="Toasts (static)">
              <Toast title="Invoice sent" body="Emailed to Mira Halden" />
              <Toast tone="error" title="Could not save" body="Check your connection." />
              <Toast tone="info" title="PDF is ready" />
            </Demo>
            <Demo label="Toast (live)"><Button variant="secondary" onClick={() => toast.show({ title: 'Saved', body: 'Your changes are live.' })}>Trigger toast</Button></Demo>
            <Demo label="Skeleton"><Skeleton width="12rem" /><Skeleton shape="circle" width="2.5rem" height="2.5rem" /><Skeleton shape="block" width="12rem" /></Demo>
            <Card padding="none"><SkeletonRows rows={3} /></Card>
            <div className="sg-grid">
              <Card><EmptyState title="Nothing here yet" body="Create your first invoice to see it listed." action={<Button size="sm">New invoice</Button>} /></Card>
              <Card><EmptyState tone="error" title="Couldn’t load" body="Something went wrong." action={<Button size="sm">Retry</Button>} /></Card>
            </div>
          </Section>

          <Section id="navigation" title="Navigation">
            <Demo label="Navbar"><div style={{ width: '100%', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}><Navbar links={[{ to: '/features', label: 'Features' }, { to: '/pricing', label: 'Pricing' }]} actions={<Button size="sm">Start free</Button>} /></div></Demo>
            <Demo label="Sidebar">
              <div className="sg-frame">
                <Sidebar items={[{ to: '/app', label: 'Dashboard', icon: 'home', end: true }, { to: '/app/invoices', label: 'Invoices', icon: 'invoice', badge: '2' }, { to: '/app/clients', label: 'Clients', icon: 'users' }, { to: '/app/settings', label: 'Settings', icon: 'settings' }]} open onClose={() => undefined} workspace="Northlight Studio" />
              </div>
            </Demo>
            <p className="muted">This frame shows the sidebar on its own. See it docked in the <Link to="/app">app</Link>.</p>
          </Section>

          <Section id="charts" title="Charts">
            <Card><BarChart data={revenueByMonth} /></Card>
          </Section>
        </div>
      </div>
    </div>
  )
}
