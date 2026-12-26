import { useEffect, useId, useRef, type ReactNode } from 'react';
type Props = { open: boolean; onClose: () => void; title: string; description?: string; children: ReactNode; footer?: ReactNode; placement?: 'center' | 'right' | 'bottom'; alert?: boolean };
export function Dialog({ open, onClose, title, description, children, footer, placement = 'center', alert = false }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) dialog?.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);
  return <dialog ref={ref} role={alert ? 'alertdialog' : 'dialog'} aria-labelledby={titleId}
    aria-describedby={description ? titleId + '-description' : undefined}
    className={`ds-dialog ${placement === 'right' ? 'ds-drawer' : placement === 'bottom' ? 'ds-sheet' : ''}`}
    onClose={() => { if (open) onClose(); }} onClick={e => {
      if (alert || e.target !== e.currentTarget) return;
      const r = e.currentTarget.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) e.currentTarget.close();
    }}>
    <header className="ds-dialog-header"><div><h2 id={titleId} className="ds-dialog-title">{title}</h2>
      {description && <p id={titleId + '-description'} className="ds-dialog-description">{description}</p>}</div>
      <button type="button" className="ds-dialog-close" aria-label="Close dialog" onClick={() => ref.current?.close()}>×</button>
    </header>
    <div>{children}</div>{footer && <footer className="ds-form-actions mt-5">{footer}</footer>}
  </dialog>;
}
