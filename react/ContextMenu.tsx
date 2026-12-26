import { useRef, type ReactNode } from 'react';
export function ContextMenu({ label = 'Actions', children }: { label?: string; children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  return <div onContextMenu={e => { e.preventDefault(); if (menu.current) menu.current.open = true; }}>
    <details ref={menu} className="ds-menu"><summary>{label}</summary><div className="ds-menu-panel">{children}</div></details>
  </div>;
}
