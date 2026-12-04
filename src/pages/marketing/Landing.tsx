import { Link } from 'react-router-dom'
import { Accordion, Avatar, Badge, Button, Card, Icon } from '../../components/ui'
import { faqs, features, logos, plans, testimonials } from '../../data/marketing'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import '../../components/site/Marketing.css'

const steps = [
  { title: 'Add a client', body: 'Save their billing details once. Payment terms and currency come along for every invoice after.' },
  { title: 'Send the invoice', body: 'Drop in line items, preview the paper version, and send it with a payment link in one click.' },
  { title: 'Watch it get paid', body: 'Ledgerly tracks views, reminds politely, and marks it paid the moment the money lands.' },
]

export function Landing() {
  useDocumentTitle('Invoicing and expenses for small studios')
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div>
            <Badge tone="warning" dot>
              New: payment reminders in your voice
            </Badge>
            <h1 style={{ marginTop: 'var(--space-4)' }}>
              Get paid for the work you <em>love</em> making.
            </h1>
            <p className="hero__lede">
              Ledgerly is the calm way for small studios to invoice clients, track expenses and see exactly where the month stands. No spreadsheets, no
              awkward emails.
            </p>
            <div className="hero__cta">
              <Button to="/signup" size="lg" iconPosition="end" icon="arrow-right">
                Start free for 30 days
              </Button>
              <Button to="/features" variant="secondary" size="lg">
                See how it works
              </Button>
            </div>
            <p className="hero__note">No card needed. Cancel any time.</p>
          </div>
          <div style={{ position: 'relative' }}>
            <div className="hero__float">
              <Avatar name="Mira Halden" size="sm" />
              <span>
                <strong>Halden &amp; Rowe</strong> opened your invoice
              </span>
            </div>
            <div className="paper-card">
              <div className="paper-card__top">
                <Badge tone="success" dot>
                  Paid in 6 days
                </Badge>
                <span className="paper-card__no">LDG-1038</span>
              </div>
              <h3>Portfolio site design</h3>
              <dl>
                <div className="paper-card__row">
                  <dt>Design and prototype</dt>
                  <dd style={{ margin: 0 }}>$5,400</dd>
                </div>
                <div className="paper-card__row">
                  <dt>Photography direction</dt>
                  <dd style={{ margin: 0 }}>$840</dd>
                </div>
              </dl>
              <div className="paper-card__total">
                <span className="muted">Total</span>
                <strong>$6,240</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="logos">
        <div className="container logos__inner">
          <span className="logos__label">Trusted by 2,400 studios, from solo to twenty-strong</span>
          {logos.map((l) => (
            <span key={l} className="logos__item">
              {l}
            </span>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">What you get</span>
            <h2 className="section__title">Everything a studio needs, nothing it doesn’t.</h2>
            <p className="section__lede">Six tools that do one thing well each, and look good doing it.</p>
          </div>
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
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="section__head">
            <span className="eyebrow">How it works</span>
            <h2 className="section__title">From first hello to paid in three steps.</h2>
          </div>
          <div className="steps">
            {steps.map((s, i) => (
              <div className="step" key={s.title}>
                <span className="step__no">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <figure className="quote-band" style={{ margin: 0 }}>
            <blockquote>{testimonials[0].quote}</blockquote>
            <figcaption>
              <Avatar name={testimonials[0].name} size="lg" tint={2} />
              <span>
                <strong>{testimonials[0].name}</strong>
                <br />
                <span className="muted">{testimonials[0].role}</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="section__head section__head--center">
            <span className="eyebrow">Pricing</span>
            <h2 className="section__title">Simple plans that grow with you.</h2>
            <p className="section__lede">Start free for 30 days. Pick a plan when you are ready.</p>
          </div>
          <div className="plan-grid">
            {plans.map((p) => (
              <Card key={p.id} variant={p.featured ? 'raised' : 'outline'} className={`plan ${p.featured ? 'plan--featured' : ''}`} padding="lg">
                <div className="plan__name">
                  {p.name}
                  {p.featured && <Badge tone="brand">Most popular</Badge>}
                </div>
                <div className="plan__price">
                  <strong>${p.monthly}</strong>
                  <span className="muted">/ month</span>
                </div>
                <p className="muted">{p.blurb}</p>
              </Card>
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: 'var(--space-5)' }}>
            <Link to="/pricing">Compare every plan in detail →</Link>
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container--narrow container">
          <div className="section__head">
            <span className="eyebrow">Questions</span>
            <h2 className="section__title">Before you ask.</h2>
          </div>
          <Accordion items={faqs} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Send your next invoice in under a minute.</h2>
            <Button to="/signup" size="lg" iconPosition="end" icon="arrow-right">
              Create your free account
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
