import type { ReactNode } from 'react'
import { Icon, type IconName } from './Icon'
import './EmptyState.css'

export interface EmptyStateProps {
  icon?: IconName
  title: string
  body: string
  action?: ReactNode
  tone?: 'default' | 'error'
}

export function EmptyState({ icon = 'invoice', title, body, action, tone = 'default' }: EmptyStateProps) {
  return (
    <div className={`empty empty--${tone}`}>
      <span className="empty__icon">
        <Icon name={tone === 'error' ? 'alert' : icon} size={26} />
      </span>
      <h3 className="empty__title">{title}</h3>
      <p className="empty__body">{body}</p>
      {action && <div className="empty__action">{action}</div>}
    </div>
  )
}
