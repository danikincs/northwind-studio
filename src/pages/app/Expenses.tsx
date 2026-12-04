import { useEffect, useMemo, useState } from 'react'
import { Badge, Button, Card, Checkbox, EmptyState, Field, Input, Modal, Select, SkeletonRows, Table, useToast, type Column } from '../../components/ui'
import { expenses as seed } from '../../data/expenses'
import type { Expense } from '../../data/types'
import { date, money } from '../../lib/format'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import '../../components/app/AppLayout.css'

/** First visit shows a skeleton for a moment; later visits are instant. */
let hasLoadedOnce = false
const categories = ['Software', 'Travel', 'Equipment', 'Meals', 'Contractors', 'Office'] as const

export function Expenses() {
  useDocumentTitle('Expenses')
  const toast = useToast()
  const [loading, setLoading] = useState(!hasLoadedOnce)
  const [list, setList] = useState<Expense[]>(seed)
  const [cat, setCat] = useState('all')
  const [adding, setAdding] = useState(false)
  const [draft, setDraft] = useState({ vendor: '', amount: '', category: 'Software', billable: false })
  const [errors, setErrors] = useState<{ vendor?: string; amount?: string }>({})

  useEffect(() => {
    if (!loading) return
    const t = setTimeout(() => {
      hasLoadedOnce = true
      setLoading(false)
    }, 1400)
    return () => clearTimeout(t)
  }, [loading])

  const rows = useMemo(() => list.filter((e) => cat === 'all' || e.category === cat), [list, cat])
  const total = rows.reduce((s, e) => s + e.amount, 0)

  const columns: Column<Expense>[] = [
    { key: 'date', header: 'Date', render: (e) => date(e.date) },
    { key: 'vendor', header: 'Vendor', render: (e) => <strong>{e.vendor}</strong> },
    { key: 'cat', header: 'Category', hideOnMobile: true, render: (e) => <Badge>{e.category}</Badge> },
    { key: 'bill', header: 'Billable', hideOnMobile: true, render: (e) => (e.billable ? <Badge tone="success">Billable</Badge> : <span className="muted">No</span>) },
    { key: 'amt', header: 'Amount', align: 'right', render: (e) => <strong className="num">{money(e.amount, { cents: true })}</strong> },
  ]

  const save = () => {
    const next: typeof errors = {}
    if (!draft.vendor.trim()) next.vendor = 'Who did you pay?'
    if (!(Number(draft.amount) > 0)) next.amount = 'Enter an amount above zero.'
    setErrors(next)
    if (Object.keys(next).length) return
    setList((l) => [{ id: `e-new-${l.length}`, date: '2026-12-04', vendor: draft.vendor, category: draft.category as Expense['category'], amount: Number(draft.amount), method: 'Visa 4417', billable: draft.billable }, ...l])
    setAdding(false)
    setDraft({ vendor: '', amount: '', category: 'Software', billable: false })
    toast.show({ title: 'Expense saved', body: draft.vendor })
  }

  return (
    <>
      <div className="page-title">
        <div>
          <h1>Expenses</h1>
          <p>{loading ? 'Loading your receipts…' : `${rows.length} expenses, ${money(total, { cents: true })} in total.`}</p>
        </div>
        <Button icon="plus" onClick={() => setAdding(true)} disabled={loading}>
          Log expense
        </Button>
      </div>
      <div className="toolbar">
        <div style={{ width: '13rem' }}>
          <Select aria-label="Category" value={cat} disabled={loading} onChange={(e) => setCat(e.target.value)} options={[{ value: 'all', label: 'All categories' }, ...categories.map((c) => ({ value: c, label: c }))]} />
        </div>
      </div>
      <Card padding="none">
        {loading ? (
          <SkeletonRows rows={7} />
        ) : rows.length === 0 ? (
          <EmptyState icon="receipt" title="Nothing in this category" body="Log an expense and it will show up here." />
        ) : (
          <Table columns={columns} rows={rows} rowKey={(e) => e.id} caption="Expenses" />
        )}
      </Card>
      <Modal
        open={adding}
        onClose={() => setAdding(false)}
        title="Log an expense"
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setAdding(false)}>
              Cancel
            </Button>
            <Button onClick={save}>Save expense</Button>
          </>
        }
      >
        <div className="stack">
          <Field label="Vendor" error={errors.vendor}>
            {({ id, invalid }) => <Input id={id} invalid={invalid} value={draft.vendor} onChange={(e) => setDraft({ ...draft, vendor: e.target.value })} />}
          </Field>
          <div className="form-grid">
            <Field label="Amount" error={errors.amount}>
              {({ id, invalid }) => <Input id={id} invalid={invalid} type="number" leading="$" value={draft.amount} onChange={(e) => setDraft({ ...draft, amount: e.target.value })} />}
            </Field>
            <Field label="Category">
              {({ id }) => <Select id={id} value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} options={categories.map((c) => ({ value: c, label: c }))} />}
            </Field>
          </div>
          <Checkbox label="Billable to a client" description="It will be offered on the next invoice." checked={draft.billable} onChange={(e) => setDraft({ ...draft, billable: e.target.checked })} />
        </div>
      </Modal>
    </>
  )
}
