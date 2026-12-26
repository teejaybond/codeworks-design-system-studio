import type { InputHTMLAttributes } from 'react';
type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { id: string; label: string };
export function Switch({ id, label, className = '', ...props }: Props) {
  return <label htmlFor={id} className="ds-choice"><input {...props} id={id} type="checkbox" role="switch" className={`ds-switch ${className}`} />{label}</label>;
}
