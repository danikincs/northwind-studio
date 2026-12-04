import { useState } from 'react'
import { Accordion, Badge, Button, Card, Icon, Switch, Table, type Column } from '../../components/ui'
import { comparison, faqs, plans } from '../../data/marketing'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import '../../components/site/Marketing.css'

type Row = (typeof comparison)[number]

const cell = (v: string | boolean) =>
  v === true ? <Icon name="check" className="yes" /> : v === false ? <span className="no" aria-label="Not included">—</span> : v

export function Pricing() {
  useDocumentTitle('Pricing')
  const [yearly, setYearly] = useState(true)
  const columns: Column<Row>[] = [
    { key: 'feature', header: 'Feature', render: (r) => <strong>{r.feature}</strong> },
    { key: 'solo', header: 'Solo', render: (r) => cell(r.solo) },
    { key: 'studio', header: 'Studio', render: (r) => cell(r.studio) },
    { key: 'agency', header: 'Agency', render: (r) => cell(r.agency) },
  ]
  return (
    <>
      <div className="container page-head">
        <span className="eyebrow">Pricing</span>
        <h1>Pay for the studio you have.</h1>
        <p>Every plan starts with a 30-day free trial. Switch or cancel whenever you like.</p>
        <div className="billing-toggle" style={{ marginTop: 'var(--space-5)' }}>
          <Switch checked={yearly} onChange={setYearly} label="Bill yearly" />
          <Badge tone="success">Save 2 months</Badge>
        </div>
      </div>
      <section className="container">
        <div className="plan-grid">
          {plans.map((p) => (
            <Card key={p.id} variant={p.featured ? 'raised' : 'outline'} className={`plan ${p.featured ? 'plan--featured' : ''}`} padding="lg">
              <div className="plan__name">
                {p.name}
                {p.featured && <Badge tone="brand">Most popular</Badge>}
              </div>
              <div className="plan__price">
                <strong className="num">${yearly ? p.yearly : p.monthly}</strong>
                <span className="muted">/ month{yearly && ', billed yearly'}</span>
              </div>
              <p className="muted">{p.blurb}</p>
              <ul className="plan__list">
                {p.features.map((f) => (
                  <li key={f}>
                    <Icon name="check" size={18} />
                    {f}
                  </li>
                ))}
              </ul>
              <Button to="/signup" variant={p.featured ? 'primary' : 'secondary'} fullWidth>
                Start with {p.name}
              </Button>
            </Card>
          ))}
        </div>
        <Card className="compare" padding="none">
          <Table columns={columns} rows={comparison} rowKey={(r) => r.feature} caption="Plan comparison" />
        </Card>
      </section>
      <section className="section">
        <div className="container container--narrow">
          <div className="section__head">
            <h2 className="section__title">Pricing questions</h2>
          </div>
          <Accordion items={faqs.slice(0, 4)} />
        </div>
      </section>
    </>
  )
}
