import { useId, type ReactNode } from 'react'
import { cx } from '../../lib/format'
import './Switch.css'

export interface SwitchProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label: ReactNode
  description?: string
  disabled?: boolean
}

export function Switch({ checked, onChange, label, description, disabled }: SwitchProps) {
  const id = useId()
  return (
    <div className={cx('switch', disabled && 'is-disabled')}>
      <span className="switch__text">
        <label className="switch__label" htmlFor={id}>
          {label}
        </label>
        {description && <span className="switch__desc">{description}</span>}
      </span>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        className={cx('switch__track', checked && 'is-on')}
        onClick={() => onChange(!checked)}
      >
        <span className="switch__thumb" />
      </button>
    </div>
  )
}
