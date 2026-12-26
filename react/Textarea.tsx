import type { TextareaHTMLAttributes } from 'react';
import { FormField, fieldDescription } from './FormField';
type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & { id: string; label: string; hint?: string; error?: string };
export function Textarea({ id, label, hint, error, className = '', ...props }: Props) {
  return <FormField {...{id, label, hint, error}}>
    <textarea rows={4} {...props} id={id} className={`ds-input ds-textarea ${className}`} aria-invalid={error ? true : undefined} aria-describedby={fieldDescription(id, hint, error)} />
  </FormField>;
}
