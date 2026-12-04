import { Link } from 'react-router-dom'
import { Avatar, Badge, Button, Card, StatCard } from '../../components/ui'
import { BarChart } from '../../components/app/BarChart'
import { StatusBadge } from '../../components/app/StatusBadge'
import { activity, currentUser } from '../../data/team'
import { clientById } from '../../data/clients'
import { invoiceTotal, invoices, revenueByMonth } from '../../data/invoices'
import { expenses } from '../../data/expenses'
import { date, money } from '../../lib/format'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import '../../components/app/AppLayout.css'

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0)

export function Dashboard() {
  useDocumentTitle('Dashboard')
  const outstanding = sum(invoices.filter((i) => i.status === 'sent' || i.status === 'overdue').map(invoiceTotal))
  const overdue = sum(invoices.filter((i) => i.status === 'overdue').map(invoiceTotal))
  const paidNov = sum(invoices.filter((i) => i.status === 'paid' && i.issued.startsWith('2026-11')).map(invoiceTotal))
  const spent = sum(expenses.filter((e) => e.date.startsWith('2026-11')).map((e) => e.amount))
  const upcoming = invoices.filter((i) => i.status === 'sent' || i.status === 'overdue').slice(0, 4)
  return (
    <>
      <div className="page-title">
        <div>
          <h1>Good morning, {currentUser.name.split(' ')[0]}</h1>
          <p>Here is where the studio stands on 4 December.</p>
        </div>
        <Button to="/app/invoices" icon="plus">
          New invoice
        </Button>
      </div>
      <div className="grid-stats">
        <StatCard label="Outstanding" value={money(outstanding)} delta="4 invoices open" />
        <StatCard label="Overdue" value={money(overdue)} delta="2 need a nudge" trend="down" />
        <StatCard label="Paid in November" value={money(paidNov)} delta="+18% vs October" trend="up" />
        <StatCard label="Spent in November" value={money(spent, { cents: true })} delta="-6% vs October" trend="up" />
      </div>
      <div className="grid-2">
        <Card title="Revenue, last 8 months" action={<Badge tone="brand">USD</Badge>}>
          <BarChart data={revenueByMonth} />
        </Card>
        <Card title="Recent activity">
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {activity.map((a) => (
              <li key={a.id} className="cell-person" style={{ alignItems: 'flex-start' }}>
                <Avatar name={a.who} size="sm" />
                <span style={{ fontSize: 'var(--text-sm)' }}>
                  <strong>{a.who}</strong> {a.what} {a.target}
                  <br />
                  <span className="muted">{a.when}</span>
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Card title="Needs attention" padding="md" style={{ marginTop: 'var(--space-4)' }} action={<Link to="/app/invoices">View all</Link>}>
        <div className="stack" style={{ gap: 'var(--space-3)' }}>
          {upcoming.map((i) => (
            <div key={i.id} className="cell-person" style={{ justifyContent: 'space-between' }}>
              <span>
                <Link className="link-strong" to={`/app/invoices/${i.id}`}>
                  {i.number}
                </Link>{' '}
                <span className="muted">{clientById(i.clientId)?.name}, due {date(i.due)}</span>
              </span>
              <span className="cell-person">
                <StatusBadge status={i.status} />
                <strong className="num">{money(invoiceTotal(i))}</strong>
              </span>
            </div>
          ))}
        </div>
      </Card>
    </>
  )
}
