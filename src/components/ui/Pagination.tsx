import { cx } from '../../lib/format'
import { Icon } from './Icon'
import './Pagination.css'

export interface PaginationProps {
  page: number
  pageCount: number
  onChange: (page: number) => void
}

export function Pagination({ page, pageCount, onChange }: PaginationProps) {
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1)
  return (
    <nav className="pagination" aria-label="Pagination">
      <button type="button" className="pagination__btn" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page">
        <Icon name="chevron-left" size={18} />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          className={cx('pagination__btn', p === page && 'is-current')}
          aria-current={p === page ? 'page' : undefined}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}
      <button type="button" className="pagination__btn" disabled={page >= pageCount} onClick={() => onChange(page + 1)} aria-label="Next page">
        <Icon name="chevron-right" size={18} />
      </button>
    </nav>
  )
}
