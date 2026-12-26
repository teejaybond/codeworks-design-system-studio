import type { InputHTMLAttributes } from 'react';
import { FormField, fieldDescription } from './FormField';
type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { id: string; label: string; hint?: string; error?: string };
export function RangeSlider({ id, label, hint, error, ...props }: Props) {
  return <FormField {...{id, label, hint, error}}>
    <input {...props} id={id} type="range" className={`ds-range ${props.className ?? ''}`} aria-invalid={error ? true : undefined} aria-describedby={fieldDescription(id, hint, error)} />
  </FormField>;
}
