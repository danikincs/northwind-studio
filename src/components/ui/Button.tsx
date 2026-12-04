import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cx } from '../../lib/format'
import { Icon, type IconName } from './Icon'
import './Button.css'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  icon?: IconName
  iconPosition?: 'start' | 'end'
  /** Render only the icon; `aria-label` is then required. */
  iconOnly?: boolean
  fullWidth?: boolean
  /** Render as a router link instead of a button. */
  to?: string
  children?: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconPosition = 'start',
  iconOnly = false,
  fullWidth = false,
  to,
  disabled,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = cx(
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    iconOnly && 'btn--icon-only',
    fullWidth && 'btn--full',
    loading && 'is-loading',
    className,
  )
  const iconEl = icon && !loading ? <Icon name={icon} size={size === 'lg' ? 20 : 18} /> : null
  const content = (
    <>
      {loading && <span className="btn__spinner" aria-hidden="true" />}
      {iconPosition === 'start' && iconEl}
      {!iconOnly && children && <span className="btn__label">{children}</span>}
      {iconPosition === 'end' && iconEl}
    </>
  )
  if (to && !disabled) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    )
  }
  return (
    <button type={type} className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>
      {content}
    </button>
  )
}
