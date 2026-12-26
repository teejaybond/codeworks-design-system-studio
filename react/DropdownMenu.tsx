import type { ReactNode } from 'react';
export function DropdownMenu({ label, children }: { label: string; children: ReactNode }) {
  return <details className="ds-menu"><summary>{label}</summary><div className="ds-menu-panel">{children}</div></details>;
}
