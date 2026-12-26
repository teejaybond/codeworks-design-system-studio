import type { ReactNode } from 'react';
export function HoverCard({ trigger, children }: { trigger: ReactNode; children: ReactNode }) {
  return <div className="ds-popover-wrap">
    <button type="button" className="ds-nav-link">{trigger}</button>
    <div className="ds-popover-panel ds-hover-card">{children}</div>
  </div>;
}
