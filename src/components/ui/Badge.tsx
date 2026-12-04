import type { ReactNode } from 'react'
import { cx } from '../../lib/format'
import './Badge.css'

export interface BadgeProps {
  tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info' | 'brand'
  /** Show a leading status dot. */
  dot?: boolean
  children: ReactNode
}

export function Badge({ tone = 'neutral', dot = false, children }: BadgeProps) {
  return (
    <span className={cx('badge', `badge--${tone}`)}>
      {dot && <span className="badge__dot" />}
      {children}
    </span>
  )
}

export interface TagProps {
  children: ReactNode
  onRemove?: () => void
}

export function Tag({ children, onRemove }: TagProps) {
  return (
    <span className="tag">
      {children}
      {onRemove && (
        <button type="button" className="tag__remove" onClick={onRemove} aria-label={`Remove ${String(children)}`}>
          ×
        </button>
      )}
    </span>
  )
}
