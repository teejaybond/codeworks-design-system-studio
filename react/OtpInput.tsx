import { useRef, useState } from 'react';
import { FormField, fieldDescription } from './FormField';
type Props = { id: string; label: string; value: string; onChange: (value: string) => void; length?: number; disabled?: boolean; hint?: string; error?: string; name?: string };
export function OtpInput({ id, label, value, onChange, length = 6, disabled, hint, error, name }: Props) {
  length = Math.max(1, Math.min(12, Math.floor(length)));
  const input = useRef<HTMLInputElement>(null);
  const [position, setPosition] = useState(0);
  return <FormField {...{id, label, hint, error}}>
    <div className="ds-otp" onClick={() => input.current?.focus()}>
      <input ref={input} id={id} name={name} type="text" inputMode="numeric" autoComplete="one-time-code"
        className="absolute inset-0 size-full cursor-text opacity-0" value={value} disabled={disabled}
        aria-invalid={error ? true : undefined} aria-describedby={fieldDescription(id, hint, error)}
        onSelect={e => setPosition(e.currentTarget.selectionStart ?? 0)}
        onChange={e => { const next = e.target.value.replace(/\D/g, '').slice(0, length); onChange(next); setPosition(Math.min(e.target.selectionStart ?? next.length, next.length)); }} />
      {Array.from({ length }, (_, i) => <span key={i} aria-hidden="true" className="ds-otp-cell" data-active={i === Math.min(position, length - 1)}>{value[i] || '·'}</span>)}
    </div>
  </FormField>;
}
