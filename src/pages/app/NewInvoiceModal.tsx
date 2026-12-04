import { useState } from 'react'
import { Button, Field, Input, Modal, Select, Textarea } from '../../components/ui'
import { clients } from '../../data/clients'
import type { LineItem } from '../../data/types'
import { money } from '../../lib/format'
import { cx } from '../../lib/format'
import './NewInvoiceModal.css'

export interface NewInvoiceInput {
  clientId: string
  due: string
  items: LineItem[]
  note: string
}

const steps = ['Client', 'Line items', 'Review']

export function NewInvoiceModal({ open, onClose, onCreate }: { open: boolean; onClose: () => void; onCreate: (i: NewInvoiceInput) => void }) {
  const [step, setStep] = useState(0)
  const [clientId, setClientId] = useState('')
  const [due, setDue] = useState('2026-12-18')
  const [items, setItems] = useState<LineItem[]>([{ description: '', qty: 1, rate: 0 }])
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  const total = items.reduce((s, i) => s + i.qty * i.rate, 0)
  const reset = () => {
    setStep(0)
    setClientId('')
    setItems([{ description: '', qty: 1, rate: 0 }])
    setNote('')
    setError('')
  }
  const close = () => {
    reset()
    onClose()
  }
  const next = () => {
    if (step === 0 && !clientId) return setError('Choose a client to continue.')
    if (step === 1 && items.some((i) => !i.description.trim() || i.rate <= 0)) return setError('Every line needs a description and a rate.')
    setError('')
    setStep((s) => s + 1)
  }
  const update = (idx: number, patch: Partial<LineItem>) => setItems((l) => l.map((it, i) => (i === idx ? { ...it, ...patch } : it)))

  return (
    <Modal
      open={open}
      onClose={close}
      title="New invoice"
      description={`Step ${step + 1} of 3: ${steps[step]}`}
      size="lg"
      footer={
        <>
          {step > 0 ? (
            <Button variant="secondary" onClick={() => setStep((s) => s - 1)}>
              Back
            </Button>
          ) : (
            <Button variant="ghost" onClick={close}>
              Cancel
            </Button>
          )}
          {step < 2 ? (
            <Button onClick={next}>Continue</Button>
          ) : (
            <Button
              onClick={() => {
                onCreate({ clientId, due, items, note })
                reset()
              }}
            >
              Create draft
            </Button>
          )}
        </>
      }
    >
      <ol className="stepper" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s} className={cx('stepper__item', i === step && 'is-current', i < step && 'is-done')}>
            <span className="stepper__dot">{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
      {error && (
        <p className="field__error" role="alert" style={{ marginBottom: 'var(--space-3)' }}>
          {error}
        </p>
      )}
      {step === 0 && (
        <div className="stack">
          <Field label="Client">
            {({ id }) => <Select id={id} value={clientId} onChange={(e) => setClientId(e.target.value)} placeholder="Choose a client" options={clients.map((c) => ({ value: c.id, label: c.name }))} />}
          </Field>
          <Field label="Due date" help="Most clients here pay on 14-day terms.">
            {({ id }) => <Input id={id} type="date" value={due} onChange={(e) => setDue(e.target.value)} />}
          </Field>
        </div>
      )}
      {step === 1 && (
        <div className="stack">
          {items.map((it, idx) => (
            <div className="line-edit" key={idx}>
              <Field label={idx === 0 ? 'Description' : 'Description '}>
                {({ id }) => <Input id={id} value={it.description} onChange={(e) => update(idx, { description: e.target.value })} placeholder="Brand guidelines" />}
              </Field>
              <Field label="Qty">{({ id }) => <Input id={id} type="number" min={1} value={it.qty} onChange={(e) => update(idx, { qty: Number(e.target.value) })} />}</Field>
              <Field label="Rate">{({ id }) => <Input id={id} type="number" min={0} value={it.rate || ''} onChange={(e) => update(idx, { rate: Number(e.target.value) })} leading="$" />}</Field>
              <Button variant="ghost" iconOnly icon="trash" aria-label="Remove line" disabled={items.length === 1} onClick={() => setItems((l) => l.filter((_, i) => i !== idx))} />
            </div>
          ))}
          <div>
            <Button variant="secondary" size="sm" icon="plus" onClick={() => setItems((l) => [...l, { description: '', qty: 1, rate: 0 }])}>
              Add line
            </Button>
          </div>
        </div>
      )}
      {step === 2 && (
        <div className="stack">
          <div className="review">
            <div>
              <span className="muted">Client</span>
              <strong>{clients.find((c) => c.id === clientId)?.name}</strong>
            </div>
            <div>
              <span className="muted">Due</span>
              <strong>{due}</strong>
            </div>
            <div>
              <span className="muted">Total</span>
              <strong className="review__total">{money(total, { cents: true })}</strong>
            </div>
          </div>
          <Field label="Note to client" optional>
            {({ id }) => <Textarea id={id} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Thank you for the lovely project." />}
          </Field>
        </div>
      )}
    </Modal>
  )
}
