import { Link, useNavigate, useParams } from 'react-router-dom'
import { Button, Card, Dropdown, EmptyState, Table, useToast, type Column } from '../../components/ui'
import { StatusBadge } from '../../components/app/StatusBadge'
import { clientById } from '../../data/clients'
import { invoiceById, invoiceTotal } from '../../data/invoices'
import type { LineItem } from '../../data/types'
import { date, money } from '../../lib/format'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import '../../components/app/AppLayout.css'
import './InvoiceDetail.css'

export function InvoiceDetail() {
  const { id = '' } = useParams()
  const inv = invoiceById(id)
  const navigate = useNavigate()
  const toast = useToast()
  useDocumentTitle(inv?.number ?? 'Invoice')

  if (!inv) {
    return <EmptyState title="Invoice not found" body="It may have been deleted, or the link is wrong." action={<Button to="/app/invoices">Back to invoices</Button>} />
  }
  const client = clientById(inv.clientId)
  const total = invoiceTotal(inv)
  const columns: Column<LineItem>[] = [
    { key: 'd', header: 'Description', render: (l) => l.description },
    { key: 'q', header: 'Qty', align: 'right', render: (l) => <span className="num">{l.qty}</span> },
    { key: 'r', header: 'Rate', align: 'right', hideOnMobile: true, render: (l) => <span className="num">{money(l.rate, { cents: true })}</span> },
    { key: 'a', header: 'Amount', align: 'right', render: (l) => <strong className="num">{money(l.qty * l.rate, { cents: true })}</strong> },
  ]
  return (
    <>
      <p className="crumbs">
        <Link to="/app/invoices">Invoices</Link> / {inv.number}
      </p>
      <div className="page-title">
        <div>
          <h1 style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center', flexWrap: 'wrap' }}>
            {inv.number} <StatusBadge status={inv.status} />
          </h1>
          <p>
            For <Link to={`/app/clients/${inv.clientId}`}>{client?.name}</Link>, issued {date(inv.issued)}
          </p>
        </div>
        <div className="row">
          <Button variant="secondary" icon="download" onClick={() => toast.show({ tone: 'info', title: 'PDF is on its way', body: `${inv.number}.pdf` })}>
            Download PDF
          </Button>
          {inv.status !== 'paid' && (
            <Button icon="mail" onClick={() => toast.show({ title: 'Invoice sent', body: `Emailed to ${client?.email}` })}>
              {inv.status === 'draft' ? 'Send invoice' : 'Send reminder'}
            </Button>
          )}
          <Dropdown
            trigger={({ toggle }) => <Button variant="ghost" iconOnly icon="more" aria-label="More actions" onClick={toggle} />}
            items={[
              { label: 'Mark as paid', icon: 'check', onSelect: () => toast.show({ title: 'Marked as paid' }), disabled: inv.status === 'paid' },
              { label: 'Duplicate', icon: 'invoice', onSelect: () => toast.show({ title: 'Invoice duplicated' }) },
              'separator',
              { label: 'Delete', icon: 'trash', tone: 'danger', onSelect: () => { toast.show({ tone: 'error', title: 'Invoice deleted' }); navigate('/app/invoices') } },
            ]}
          />
        </div>
      </div>
      <div className="inv">
        <Card variant="raised" padding="lg" className="inv__paper">
          <div className="inv__head">
            <div>
              <span className="eyebrow">Invoice</span>
              <h2>{inv.number}</h2>
            </div>
            <div className="inv__dates">
              <span className="muted">Issued</span> <strong>{date(inv.issued)}</strong>
              <span className="muted">Due</span> <strong>{date(inv.due)}</strong>
            </div>
          </div>
          <div className="inv__parties">
            <div>
              <span className="muted">From</span>
              <strong>Northlight Studio</strong>
              <span>Rua do Alecrim 21, Lisbon</span>
            </div>
            <div>
              <span className="muted">Bill to</span>
              <strong>{client?.name}</strong>
              <span>{client?.contact}, {client?.city}</span>
            </div>
          </div>
          <Table columns={columns} rows={inv.items} rowKey={(l) => l.description} caption="Line items" />
          <div className="inv__total">
            <span className="muted">Total due</span>
            <strong>{money(total, { cents: true })}</strong>
          </div>
          {inv.note && <p className="inv__note">{inv.note}</p>}
        </Card>
        <Card title="Timeline" className="inv__side">
          <ol className="timeline">
            <li><strong>Created</strong><span className="muted">{date(inv.issued)}</span></li>
            {inv.status !== 'draft' && <li><strong>Sent to {client?.contact}</strong><span className="muted">{date(inv.issued)}</span></li>}
            {inv.status === 'overdue' && <li className="is-alert"><strong>Became overdue</strong><span className="muted">{date(inv.due)}</span></li>}
            {inv.status === 'paid' && <li className="is-done"><strong>Payment received</strong><span className="muted">{date(inv.due)}</span></li>}
          </ol>
        </Card>
      </div>
    </>
  )
}
