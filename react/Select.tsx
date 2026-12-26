import type { SelectHTMLAttributes } from 'react';
import { FormField, fieldDescription } from './FormField';
type Props = SelectHTMLAttributes<HTMLSelectElement> & { id: string; label: string; hint?: string; error?: string };
export function Select({ id, label, hint, error, className = '', children, ...props }: Props) {
  return <FormField {...{id, label, hint, error}}><div className="ds-select-wrap">
    <select {...props} id={id} className={`ds-select ${className}`} aria-invalid={error ? true : undefined} aria-describedby={fieldDescription(id, hint, error)}>{children}</select>
    <svg className="ds-select-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
  </div></FormField>;
}
