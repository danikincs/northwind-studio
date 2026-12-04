import { Badge, Button, Card, Icon } from '../../components/ui'
import { features } from '../../data/marketing'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import '../../components/site/Marketing.css'

const deep = [
  { eyebrow: 'Invoicing', title: 'Invoices clients actually open.', body: 'A paper-like layout, a clear total, one button to pay. Add your logo and a note, preview it, send it. Recurring invoices fill themselves in each month.', points: ['Reusable line items and templates', 'Online payments by card or transfer', 'See when a client views or pays'] },
  { eyebrow: 'Expenses', title: 'Receipts without the shoebox.', body: 'Log an expense in ten seconds, attach the receipt and mark it billable. At month end, billable costs roll straight into the next invoice.', points: ['Six simple categories', 'Card and transfer tracking', 'Export for your accountant'] },
]

export function Features() {
  useDocumentTitle('Features')
  return (
    <>
      <div className="container page-head">
        <span className="eyebrow">Features</span>
        <h1>Small tools, carefully made.</h1>
        <p>Ledgerly does the boring parts of running a studio so you can get back to the interesting ones.</p>
      </div>
      <section className="container">
        <div className="feature-grid">
          {features.map((f) => (
            <Card key={f.title} className="feature" padding="lg">
              <span className="feature__icon">
                <Icon name={f.icon} size={24} />
              </span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </Card>
          ))}
        </div>
      </section>
      {deep.map((d, i) => (
        <section className="section section--tight" key={d.title}>
          <div className="container split" style={i % 2 ? { direction: 'rtl' } : undefined}>
            <div className="stack" style={{ direction: 'ltr' }}>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 className="section__title">{d.title}</h2>
              <p className="section__lede">{d.body}</p>
              <ul className="plan__list" style={{ listStyle: 'none', padding: 0 }}>
                {d.points.map((p) => (
                  <li key={p}>
                    <Icon name="check" size={18} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <Card variant="tinted" padding="lg" style={{ direction: 'ltr', minHeight: '18rem' }}>
              <div className="stack">
                <Badge tone="info" dot>
                  {d.eyebrow} preview
                </Badge>
                <h3 style={{ fontSize: 'var(--text-3xl)' }}>{i === 0 ? '$6,240.00' : '$128.40'}</h3>
                <p className="muted">{i === 0 ? 'Portfolio site design, due 28 Nov' : 'Nordic Rail, marked billable'}</p>
              </div>
            </Card>
          </div>
        </section>
      ))}
      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>See it with your own numbers.</h2>
            <Button to="/signup" size="lg">
              Start free
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
