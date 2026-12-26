import type { InputHTMLAttributes } from 'react';
import { FormField, fieldDescription } from './FormField';

type Props = InputHTMLAttributes<HTMLInputElement> & { id: string; label: string; hint?: string; error?: string };

export function TextInput({ id, label, hint, error, className = '', ...props }: Props) {
  return <FormField {...{id, label, hint, error}}>
    <input {...props} id={id} className={`ds-input ${className}`} aria-invalid={error ? true : undefined} aria-describedby={fieldDescription(id, hint, error)} />
  </FormField>;
}
