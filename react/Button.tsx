import type { ButtonHTMLAttributes } from 'react';
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ControlSize = 'sm' | 'md' | 'lg';
type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'size'> & { variant?: ButtonVariant; size?: ControlSize; loading?: boolean };
export function Button({ variant = 'primary', size = 'md', loading = false, disabled, className = '', type = 'button', children, ...props }: Props) {
  return <button {...props} type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={`ds-button ds-${variant} ds-${size} ${className}`}>
    {loading && <span className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none" aria-hidden="true" />}
    {children}
  </button>;
}
