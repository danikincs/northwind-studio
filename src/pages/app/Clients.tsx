import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Avatar, Button, Card, Field, Input, Modal, Table, Tag, useToast, type Column } from '../../components/ui'
import { clients as seed } from '../../data/clients'
import { invoiceTotal, invoices } from '../../data/invoices'
import type { Client } from '../../data/types'
import { date, money } from '../../lib/format'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import '../../components/app/AppLayout.css'

export function Clients() {
  useDocumentTitle('Clients')
  const navigate = useNavigate()
  const toast = useToast()
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const billed = (c: Client) => invoices.filter((i) => i.clientId === c.id).reduce((s, i) => s + invoiceTotal(i), 0)
  const open = (c: Client) => invoices.filter((i) => i.clientId === c.id && (i.status === 'sent' || i.status === 'overdue')).length

  const columns: Column<Client>[] = [
    {
      key: 'name',
      header: 'Client',
      render: (c) => (
        <span className="cell-person">
          <Avatar name={c.name} />
          <span>
            <Link className="link-strong" to={`/app/clients/${c.id}`} onClick={(e) => e.stopPropagation()}>
              {c.name}
            </Link>
            <br />
            <span className="muted">{c.contact}</span>
          </span>
        </span>
      ),
    },
    { key: 'city', header: 'Location', hideOnMobile: true, render: (c) => `${c.city}, ${c.country}` },
    { key: 'open', header: 'Open', render: (c) => (open(c) ? <Tag>{open(c)} open</Tag> : <span className="muted">None</span>) },
    { key: 'billed', header: 'Billed to date', align: 'right', render: (c) => <strong className="num">{money(billed(c))}</strong> },
  ]

  return (
    <>
      <div className="page-title">
        <div>
          <h1>Clients</h1>
          <p>The people and studios you work with.</p>
        </div>
        <Button icon="plus" onClick={() => setAdding(true)}>
          Add client
        </Button>
      </div>
      <Card padding="none">
        <Table columns={columns} rows={seed} rowKey={(c) => c.id} onRowClick={(c) => navigate(`/app/clients/${c.id}`)} caption="Clients" />
      </Card>
      <Modal
        open={adding}
        onClose={() => setAdding(false)}
        title="Add a client"
        size="sm"
        footer={
          <>
            <Button variant="ghost" onClick={() => setAdding(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (!name.trim()) return setError('A client needs a name.')
                setAdding(false)
                setName('')
                setError('')
                toast.show({ title: 'Client added', body: `${name} is ready for invoices.` })
              }}
            >
              Add client
            </Button>
          </>
        }
      >
        <Field label="Client name" error={error}>
          {({ id, invalid }) => <Input id={id} invalid={invalid} value={name} onChange={(e) => setName(e.target.value)} placeholder="Acme Studio" />}
        </Field>
        <p className="muted" style={{ marginTop: 'var(--space-3)', fontSize: 'var(--text-sm)' }}>
          You can fill in billing details afterwards. Last added: {date('2025-10-02')}.
        </p>
      </Modal>
    </>
  )
}
