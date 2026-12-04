import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Badge, Card, Pagination, Tabs } from '../../components/ui'
import { posts } from '../../data/posts'
import { date } from '../../lib/format'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import '../../components/site/Marketing.css'

const PAGE_SIZE = 3
const categories = ['all', ...Array.from(new Set(posts.map((p) => p.category)))]

export function Blog() {
  useDocumentTitle('Blog')
  const [cat, setCat] = useState('all')
  const [page, setPage] = useState(1)
  const filtered = useMemo(() => posts.filter((p) => cat === 'all' || p.category === cat), [cat])
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
  return (
    <>
      <div className="container page-head">
        <span className="eyebrow">The Ledger</span>
        <h1>Notes on running a studio.</h1>
        <p>Practical writing about pricing, cash flow and the quiet business of making things.</p>
      </div>
      <section className="container">
        <Tabs
          variant="pill"
          value={cat}
          onChange={(c) => {
            setCat(c)
            setPage(1)
          }}
          tabs={categories.map((c) => ({ id: c, label: c === 'all' ? 'All posts' : c }))}
        />
        <div className="post-grid" style={{ marginTop: 'var(--space-6)' }}>
          {visible.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="post-card">
              <div className="post-card__art" />
              <div className="post-meta">
                <Badge tone="brand">{p.category}</Badge>
                <span>{date(p.date)}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
              <span className="muted" style={{ fontSize: 'var(--text-sm)' }}>
                {p.readMinutes} min read · {p.author}
              </span>
            </Link>
          ))}
        </div>
        {filtered.length > PAGE_SIZE && (
          <div style={{ marginTop: 'var(--space-7)', display: 'flex', justifyContent: 'center' }}>
            <Pagination page={page} pageCount={pageCount} onChange={setPage} />
          </div>
        )}
        <Card variant="tinted" padding="lg" style={{ marginTop: 'var(--space-8)' }}>
          <strong>One email a month.</strong> <span className="muted">Practical notes, no spam. Coming soon.</span>
        </Card>
      </section>
    </>
  )
}
