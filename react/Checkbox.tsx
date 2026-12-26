import type { InputHTMLAttributes } from 'react';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { id: string; label: string };

export function Checkbox({ id, label, className = '', ...props }: Props) {
  return <label htmlFor={id} className="inline-flex items-center gap-2 text-ink">
    <input {...props} id={id} type="checkbox" className={`ds-checkbox ${className}`} />
    {label}
  </label>;
}
