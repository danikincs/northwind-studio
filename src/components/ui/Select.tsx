import { forwardRef, type SelectHTMLAttributes } from 'react'
import { cx } from '../../lib/format'
import { Icon } from './Icon'
import './Select.css'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: { value: string; label: string }[]
  placeholder?: string
  invalid?: boolean
  selectSize?: 'sm' | 'md'
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { options, placeholder, invalid, selectSize = 'md', className, ...rest },
  ref,
) {
  return (
    <span className={cx('select', `select--${selectSize}`, invalid && 'is-invalid', rest.disabled && 'is-disabled', className)}>
      <select ref={ref} className="select__control" aria-invalid={invalid || undefined} {...rest}>
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <Icon name="chevron-down" size={18} className="select__chevron" />
    </span>
  )
})
