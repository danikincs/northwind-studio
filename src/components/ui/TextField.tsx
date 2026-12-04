import { forwardRef } from 'react'
import { Field } from './Input'
import { Input, type InputProps } from './Input'

export interface TextFieldProps extends InputProps {
  label: string
  help?: string
  error?: string
  optional?: boolean
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, help, error, optional, invalid: invalidProp, ...rest },
  ref,
) {
  return (
    <Field label={label} help={help} error={error} optional={optional}>
      {({ id, describedBy, invalid }) => <Input ref={ref} id={id} aria-describedby={describedBy} invalid={invalid || invalidProp} {...rest} />}
    </Field>
  )
})
