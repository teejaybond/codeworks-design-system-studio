import type { ReactNode } from 'react';
import { FieldLabel } from './FieldLabel';
export function fieldDescription(id: string, hint?: string, error?: string) {
  return [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
}
type Props = { id: string; label: string; hint?: string; error?: string; children: ReactNode };
export function FormField({ id, label, hint, error, children }: Props) {
  return <div className="ds-field">
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    {children}
    {hint && <p className="ds-field-hint" id={`${id}-hint`}>{hint}</p>}
    {error && <p className="ds-field-error" id={`${id}-error`}>{error}</p>}
  </div>;
}
