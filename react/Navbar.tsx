import type { HTMLAttributes } from 'react';
export function Navbar({ className = '', ...props }: HTMLAttributes<HTMLElement>) {
  return <nav aria-label="Main navigation" {...props} className={`ds-navbar ${className}`} />;
}
