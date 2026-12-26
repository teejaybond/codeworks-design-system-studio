import type { InputHTMLAttributes } from 'react';
import { useState } from 'react';
import { FormField, fieldDescription } from './FormField';
type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { id: string; label: string; hint?: string; error?: string };
export function ColorPicker({ id, label, hint, error, value, defaultValue, onChange, ...props }: Props) {
  const [localColor, setLocalColor] = useState(String(defaultValue ?? '#000000'));
  const color = String(value ?? localColor);
  return <FormField {...{id, label, hint, error}}><div className="ds-color-control">
    <input {...props} id={id} type="color" value={color} onChange={event => { setLocalColor(event.target.value); onChange?.(event); }} className="ds-color-input" aria-invalid={error ? true : undefined} aria-describedby={fieldDescription(id, hint, error)} />
    <span aria-hidden="true" className="font-mono">{color.toUpperCase()}</span>
  </div></FormField>;
}
