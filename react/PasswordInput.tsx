import { useState } from 'react';
import type { InputHTMLAttributes } from 'react';
import { FormField, fieldDescription } from './FormField';
type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { id: string; label: string; hint?: string; error?: string };
export function PasswordInput({ id, label, hint, error, className = '', ...props }: Props) {
  const [visible, setVisible] = useState(false);
  return <FormField {...{id, label, hint, error}}><div className="ds-password-wrap">
    <input autoComplete="current-password" {...props} id={id} type={visible ? 'text' : 'password'} className={`ds-input ${className}`} aria-invalid={error ? true : undefined} aria-describedby={fieldDescription(id, hint, error)} />
    <button type="button" className="ds-reveal" disabled={props.disabled} onClick={() => setVisible(!visible)} aria-label={visible ? 'Hide password' : 'Show password'} aria-pressed={visible}>{visible ? 'Hide' : 'Show'}</button>
  </div></FormField>;
}
