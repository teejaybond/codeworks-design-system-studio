import { useEffect, useRef, useState, type ReactNode } from 'react';
export function Popover({ trigger, children }: { trigger: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function outside(e: PointerEvent) { if (!root.current?.contains(e.target as Node)) setOpen(false); }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  return <div ref={root} className="ds-popover-wrap" onKeyDown={e => {
    if (e.key === 'Escape' && open) { setOpen(false); button.current?.focus(); }
  }}>
    <button ref={button} type="button" className="ds-nav-link" aria-expanded={open} onClick={() => setOpen(!open)}>{trigger}</button>
    {open && <div className="ds-popover-panel">{children}</div>}
  </div>;
}
