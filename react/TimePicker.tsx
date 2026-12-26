import type { InputHTMLAttributes } from 'react';
import { FormField, fieldDescription } from './FormField';
type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { id: string; label: string; hint?: string; error?: string };
export function TimePicker({ id, label, hint, error, className = '', ...props }: Props) {
  return <FormField {...{id, label, hint, error}}>
    <input {...props} id={id} type="time" className={`ds-input ds-date-input ${className}`}
      aria-invalid={error ? true : undefined} aria-describedby={fieldDescription(id, hint, error)} />
  </FormField>;
}
