import type { HTMLAttributes, ReactNode } from 'react';
type Props = HTMLAttributes<HTMLElement> & { elevation?: 'flat' | 'raised'; header?: ReactNode; footer?: ReactNode };
export function Card({ elevation = 'raised', header, footer, className = '', children, ...props }: Props) {
  return <section {...props} className={`ds-card ${elevation === 'flat' ? 'ds-card-flat' : ''} ${className}`}>
    {header && <header className="ds-card-header">{header}</header>}
    {children}
    {footer && <footer className="ds-card-footer">{footer}</footer>}
  </section>;
}
