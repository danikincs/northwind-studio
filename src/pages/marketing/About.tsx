import { Avatar, Button, Card } from '../../components/ui'
import { team } from '../../data/team'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import '../../components/site/Marketing.css'

const values = [
  { title: 'Calm over clever', body: 'Finance software should lower your heart rate. We cut every feature that adds noise.' },
  { title: 'Craft shows', body: 'An invoice is a piece of your brand. We sweat the type, the spacing and the paper.' },
  { title: 'Small on purpose', body: 'We are eleven people. We answer every email and ship every week.' },
]

export function About() {
  useDocumentTitle('About')
  return (
    <>
      <div className="container page-head">
        <span className="eyebrow">About</span>
        <h1>Made by a studio, for studios.</h1>
        <p>Ledgerly began as a spreadsheet at a design studio in Lisbon. It grew up, got a logo, and learned to send reminders.</p>
      </div>
      <section className="container section--tight section">
        <div className="values">
          {values.map((v) => (
            <Card key={v.title} padding="lg">
              <h3 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)' }}>{v.title}</h3>
              <p className="muted">{v.body}</p>
            </Card>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div className="stack">
            <span className="eyebrow">In numbers</span>
            <h2 className="section__title">Quietly doing the work.</h2>
            <p className="section__lede">Since 2024 studios have used Ledgerly to send more than 310,000 invoices.</p>
          </div>
          <div className="values" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <div><div className="big-number">2.4k</div><p className="muted">studios</p></div>
            <div><div className="big-number">$61M</div><p className="muted">invoiced</p></div>
            <div><div className="big-number">9 days</div><p className="muted">average time to pay</p></div>
            <div><div className="big-number">4.9</div><p className="muted">support rating</p></div>
          </div>
        </div>
      </section>
      <section className="container section--tight section">
        <div className="section__head">
          <h2 className="section__title">The people</h2>
        </div>
        <div className="values" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {team.map((m) => (
            <Card key={m.id} variant="tinted" className="stack" style={{ alignItems: 'flex-start' }}>
              <Avatar name={m.name} size="lg" />
              <div>
                <strong>{m.name}</strong>
                <p className="muted">{m.role === 'Owner' ? 'Co-founder' : 'Product and support'}</p>
              </div>
            </Card>
          ))}
        </div>
        <div style={{ marginTop: 'var(--space-7)' }}>
          <Button to="/contact" variant="secondary">
            Say hello
          </Button>
        </div>
      </section>
    </>
  )
}
