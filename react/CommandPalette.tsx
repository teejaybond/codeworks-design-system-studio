import { useEffect, useRef, useState } from 'react';
type Command = { id: string; label: string; run: () => void };
export function CommandPalette({ open, onClose, commands }: { open: boolean; onClose: () => void; commands: Command[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
    if (!open && dialog.current?.open) dialog.current.close();
  }, [open]);
  return <dialog ref={dialog} className="ds-command" aria-label="Command palette" onClose={() => { setQuery(''); onClose(); }}>
    <input autoFocus className="ds-input" placeholder="Search commands…" aria-label="Search commands" value={query} onChange={e => setQuery(e.target.value)} />
    <div className="mt-2 grid gap-1">{commands.filter(c => c.label.toLowerCase().includes(query.toLowerCase())).map(c =>
      <button type="button" className="ds-menu-item" key={c.id} onClick={() => { dialog.current?.close(); c.run(); }}>{c.label}</button>)}</div>
    <button type="button" className="ds-nav-link" onClick={() => dialog.current?.close()}>Close</button>
  </dialog>;
}
