import type { ReactNode } from 'react';
export function MobileNav({ children, label = 'Navigation' }: { children: ReactNode; label?: string }) {
  return <details className="ds-menu sm:hidden"><summary>{label}</summary><nav aria-label={label} className="ds-menu-panel">{children}</nav></details>;
}
