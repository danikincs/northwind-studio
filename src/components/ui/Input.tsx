import { forwardRef, useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react'
import { cx } from '../../lib/format'
import './Input.css'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean
  inputSize?: 'sm' | 'md' | 'lg'
  leading?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { invalid, inputSize = 'md', leading, className, ...rest },
  ref,
) {
  return (
    <span className={cx('input-wrap', `input-wrap--${inputSize}`, invalid && 'is-invalid', rest.disabled && 'is-disabled', className)}>
      {leading && <span className="input-wrap__leading">{leading}</span>}
      <input ref={ref} className="input" aria-invalid={invalid || undefined} {...rest} />
    </span>
  )
})

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ invalid, className, ...rest }, ref) {
  return (
    <textarea
      ref={ref}
      className={cx('input', 'input--textarea', invalid && 'is-invalid', className)}
      aria-invalid={invalid || undefined}
      rows={4}
      {...rest}
    />
  )
})

export interface FieldProps {
  label: string
  help?: string
  error?: string
  optional?: boolean
  children: (props: { id: string; describedBy?: string; invalid: boolean }) => ReactNode
}

export function Field({ label, help, error, optional, children }: FieldProps) {
  const id = useId()
  const describedBy = error ? `${id}-error` : help ? `${id}-help` : undefined
  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
        {optional && <span className="field__optional">Optional</span>}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {error ? (
        <p className="field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : help ? (
        <p className="field__help" id={`${id}-help`}>
          {help}
        </p>
      ) : null}
    </div>
  )
}
