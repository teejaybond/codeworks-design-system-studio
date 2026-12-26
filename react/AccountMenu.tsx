import { useEffect, useRef, type ReactNode } from 'react';
export type AccountMenuItem = { key: string; label: string; href?: string; danger?: boolean; icon?: ReactNode };
export function AccountMenu({ name, role, initials, items, onAction }: {
  name: string; role: string; initials: string; items: AccountMenuItem[]; onAction?: (key: string) => void;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: PointerEvent) => { if (ref.current && !ref.current.contains(event.target as Node)) ref.current.open = false; };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);
  return <details ref={ref} className="ds-account-menu" onKeyDown={event => {
    if (event.key === 'Escape' && ref.current?.open) { ref.current.open = false; ref.current.querySelector('summary')?.focus(); }
  }}>
    <summary><span className="ds-account-avatar" aria-hidden="true">{initials}</span><span><strong>{name}</strong><small>{role}</small></span><span aria-hidden="true">⌃</span></summary>
    <div className="ds-account-popover">
      {items.map(item => item.href
        ? <a key={item.key} href={item.href} className={item.danger ? 'ds-account-danger' : ''}>{item.icon}{item.label}</a>
        : <button key={item.key} type="button" className={item.danger ? 'ds-account-danger' : ''} onClick={() => {
          if (ref.current) ref.current.open = false;
          onAction?.(item.key);
        }}>{item.icon}{item.label}</button>)}
    </div>
  </details>;
}
