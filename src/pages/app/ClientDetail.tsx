import { Link, useNavigate, useParams } from 'react-router-dom'
import { Avatar, Button, Card, EmptyState, StatCard, Table, useToast, type Column } from '../../components/ui'
import { StatusBadge } from '../../components/app/StatusBadge'
import { clientById } from '../../data/clients'
import { invoiceTotal, invoices } from '../../data/invoices'
import type { Invoice } from '../../data/types'
import { date, money } from '../../lib/format'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import '../../components/app/AppLayout.css'

export function ClientDetail() {
  const { id = '' } = useParams()
  const client = clientById(id)
  const navigate = useNavigate()
  const toast = useToast()
  useDocumentTitle(client?.name ?? 'Client')
  if (!client) return <EmptyState title="Client not found" body="That client does not exist any more." action={<Button to="/app/clients">Back to clients</Button>} />

  const list = invoices.filter((i) => i.clientId === client.id)
  const billed = list.reduce((s, i) => s + invoiceTotal(i), 0)
  const owed = list.filter((i) => i.status === 'sent' || i.status === 'overdue').reduce((s, i) => s + invoiceTotal(i), 0)
  const columns: Column<Invoice>[] = [
    { key: 'n', header: 'Invoice', render: (i) => <Link className="link-strong" to={`/app/invoices/${i.id}`}>{i.number}</Link> },
    { key: 's', header: 'Status', render: (i) => <StatusBadge status={i.status} /> },
    { key: 'd', header: 'Issued', hideOnMobile: true, render: (i) => date(i.issued) },
    { key: 'a', header: 'Amount', align: 'right', render: (i) => <strong className="num">{money(invoiceTotal(i), { cents: true })}</strong> },
  ]
  return (
    <>
      <p className="crumbs">
        <Link to="/app/clients">Clients</Link> / {client.name}
      </p>
      <div className="page-title">
        <div className="cell-person" style={{ gap: 'var(--space-5)' }}>
          <Avatar name={client.name} size="lg" tint={2} />
          <div>
            <h1 style={{ fontSize: 'var(--text-3xl)' }}>{client.name}</h1>
            <p>
              {client.contact} · {client.email} · {client.city}, {client.country}
            </p>
          </div>
        </div>
        <Button icon="mail" variant="secondary" onClick={() => toast.show({ tone: 'info', title: 'Opening your mail app' })}>
          Email contact
        </Button>
      </div>
      <div className="grid-stats" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <StatCard label="Billed to date" value={money(billed)} />
        <StatCard label="Currently owed" value={money(owed)} trend={owed ? 'down' : 'flat'} delta={owed ? 'Awaiting payment' : 'All settled'} />
        <StatCard label="Client since" value={date(client.since)} />
      </div>
      <div className="grid-2">
        <Card title="Invoices" padding="none">
          <div style={{ padding: '0 var(--space-5)' }} />
          <Table columns={columns} rows={list} rowKey={(i) => i.id} onRowClick={(i) => navigate(`/app/invoices/${i.id}`)} caption="Client invoices" />
        </Card>
        <Card title="Notes" variant="tinted">
          <p>{client.notes}</p>
        </Card>
      </div>
    </>
  )
}
