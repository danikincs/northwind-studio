import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../../lib/format'
import './Card.css'

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  variant?: 'outline' | 'raised' | 'tinted' | 'ink'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  interactive?: boolean
  title?: ReactNode
  action?: ReactNode
}

export function Card({ variant = 'outline', padding = 'md', interactive = false, title, action, className, children, ...rest }: CardProps) {
  return (
    <div className={cx('card', `card--${variant}`, `card--pad-${padding}`, interactive && 'card--interactive', className)} {...rest}>
      {(title || action) && (
        <div className="card__head">
          {title && <h3 className="card__title">{title}</h3>}
          {action}
        </div>
      )}
      {children}
    </div>
  )
}

export interface StatCardProps {
  label: string
  value: string
  delta?: string
  trend?: 'up' | 'down' | 'flat'
}

export function StatCard({ label, value, delta, trend = 'flat' }: StatCardProps) {
  return (
    <Card className="stat">
      <span className="stat__label">{label}</span>
      <span className="stat__value num">{value}</span>
      {delta && <span className={cx('stat__delta', `stat__delta--${trend}`)}>{delta}</span>}
    </Card>
  )
}
