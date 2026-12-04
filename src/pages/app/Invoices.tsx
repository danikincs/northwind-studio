import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Card, EmptyState, Input, Icon, Pagination, Select, Table, Tabs, useToast, type Column } from '../../components/ui'
import { StatusBadge } from '../../components/app/StatusBadge'
import { clientById, clients } from '../../data/clients'
import { invoiceTotal, invoices as seed, TODAY } from '../../data/invoices'
import type { Invoice, InvoiceStatus } from '../../data/types'
import { date, money } from '../../lib/format'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import { NewInvoiceModal, type NewInvoiceInput } from './NewInvoiceModal'
import '../../components/app/AppLayout.css'

const PAGE_SIZE = 8

export function Invoices() {
  useDocumentTitle('Invoices')
  const navigate = useNavigate()
  const toast = useToast()
  const [list, setList] = useState<Invoice[]>(seed)
  const [status, setStatus] = useState<'all' | InvoiceStatus>('all')
  const [query, setQuery] = useState('')
  const [client, setClient] = useState('all')
  const [page, setPage] = useState(1)
  const [creating, setCreating] = useState(false)

  const filtered = useMemo(
    () =>
      list.filter(
        (i) =>
          (status === 'all' || i.status === status) &&
          (client === 'all' || i.clientId === client) &&
          (query === '' || (i.number + ' ' + (clientById(i.clientId)?.name ?? '')).toLowerCase().includes(query.toLowerCase())),
      ),
    [list, status, client, query],
  )
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const rows = filtered.slice((Math.min(page, pageCount) - 1) * PAGE_SIZE, Math.min(page, pageCount) * PAGE_SIZE)
  const count = (s: InvoiceStatus) => list.filter((i) => i.status === s).length

  const columns: Column<Invoice>[] = [
    { key: 'number', header: 'Invoice', render: (i) => <Link className="link-strong" to={`/app/invoices/${i.id}`} onClick={(e) => e.stopPropagation()}>{i.number}</Link> },
    { key: 'client', header: 'Client', render: (i) => clientById(i.clientId)?.name },
    { key: 'status', header: 'Status', render: (i) => <StatusBadge status={i.status} /> },
    { key: 'due', header: 'Due', hideOnMobile: true, render: (i) => date(i.due) },
    { key: 'total', header: 'Amount', align: 'right', render: (i) => <strong className="num">{money(invoiceTotal(i), { cents: true })}</strong> },
  ]

  const create = (input: NewInvoiceInput) => {
    const n = 1042 + list.length - seed.length + 1
    const inv: Invoice = { id: `inv-${n}`, number: `LDG-${n}`, clientId: input.clientId, status: 'draft', issued: TODAY, due: input.due, items: input.items, note: input.note }
    setList((l) => [inv, ...l])
    setCreating(false)
    setStatus('all')
    toast.show({ title: `Draft ${inv.number} created`, body: 'Review it and send when you are ready.' })
  }

  return (
    <>
      <div className="page-title">
        <div>
          <h1>Invoices</h1>
          <p>{list.length} invoices across {clients.length} clients.</p>
        </div>
        <Button icon="plus" onClick={() => setCreating(true)}>
          New invoice
        </Button>
      </div>
      <Tabs
        value={status}
        onChange={(s) => {
          setStatus(s as typeof status)
          setPage(1)
        }}
        tabs={[
          { id: 'all', label: 'All', count: list.length },
          { id: 'draft', label: 'Draft', count: count('draft') },
          { id: 'sent', label: 'Sent', count: count('sent') },
          { id: 'overdue', label: 'Overdue', count: count('overdue') },
          { id: 'paid', label: 'Paid', count: count('paid') },
        ]}
      />
      <div className="toolbar" style={{ marginTop: 'var(--space-4)' }}>
        <div className="toolbar__grow">
          <Input leading={<Icon name="search" size={18} />} placeholder="Search by number or client" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1) }} aria-label="Search invoices" />
        </div>
        <div style={{ width: '14rem' }}>
          <Select aria-label="Filter by client" value={client} onChange={(e) => { setClient(e.target.value); setPage(1) }} options={[{ value: 'all', label: 'All clients' }, ...clients.map((c) => ({ value: c.id, label: c.name }))]} />
        </div>
      </div>
      <Card padding="none">
        {rows.length === 0 ? (
          <EmptyState
            title="No invoices match"
            body="Try another status or client, or clear the search to see everything again."
            action={
              <Button variant="secondary" onClick={() => { setStatus('all'); setClient('all'); setQuery('') }}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <Table columns={columns} rows={rows} rowKey={(i) => i.id} onRowClick={(i) => navigate(`/app/invoices/${i.id}`)} caption="Invoices" />
        )}
      </Card>
      {filtered.length > PAGE_SIZE && (
        <div style={{ marginTop: 'var(--space-5)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
          <span className="muted">Showing {rows.length} of {filtered.length}</span>
          <Pagination page={Math.min(page, pageCount)} pageCount={pageCount} onChange={setPage} />
        </div>
      )}
      <NewInvoiceModal open={creating} onClose={() => setCreating(false)} onCreate={create} />
    </>
  )
}
