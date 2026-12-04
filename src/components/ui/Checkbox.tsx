import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react'
import { cx } from '../../lib/format'
import { Icon } from './Icon'
import './Checkbox.css'

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: ReactNode
  description?: string
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({ label, description, className, ...rest }, ref) {
  return (
    <label className={cx('checkbox', rest.disabled && 'is-disabled', className)}>
      <input ref={ref} type="checkbox" className="checkbox__input" {...rest} />
      <span className="checkbox__box">
        <Icon name="check" size={14} />
      </span>
      <span className="checkbox__text">
        <span className="checkbox__label">{label}</span>
        {description && <span className="checkbox__desc">{description}</span>}
      </span>
    </label>
  )
})
