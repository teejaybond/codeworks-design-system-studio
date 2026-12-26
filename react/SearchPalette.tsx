import { useEffect, useId, useRef, useState } from 'react';
export type SearchItem = { id: string; label: string; description?: string; keywords?: string };
export function SearchPalette({ items, onSelect, label = 'Search workspace' }: {
  items: SearchItem[]; onSelect: (item: SearchItem) => void; label?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null), input = useRef<HTMLInputElement>(null);
  const id = useId();
  const [query, setQuery] = useState(''), [active, setActive] = useState(0);
  const results = items.filter(item => [item.label,item.description,item.keywords].join(' ').toLowerCase().includes(query.trim().toLowerCase())).slice(0,12);
  useEffect(() => {
    if (dialog.current?.open) document.getElementById(id+'-option-'+active)?.scrollIntoView({ block: 'nearest' });
  }, [active, id, query]);
  function open() {
    if (!dialog.current || dialog.current.open || document.querySelector('dialog[open]')) return;
    setQuery(''); setActive(0); dialog.current.showModal(); input.current?.focus();
  }
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) {
        event.preventDefault(); setQuery(''); setActive(0); dialog.current?.showModal(); input.current?.focus();
      }
    }
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  }, []);
  function choose(item: SearchItem) { dialog.current?.close(); onSelect(item); }
  return <>
    <button type="button" className="ds-search-trigger" aria-haspopup="dialog" onClick={open}><span>{label}…</span><kbd>Ctrl / ⌘ K</kbd></button>
    <dialog ref={dialog} className="ds-search-palette" aria-label={label} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="ds-search-input"><input ref={input} role="combobox" aria-label={label} aria-expanded="true"
        aria-controls={id+'-results'} aria-autocomplete="list" aria-activedescendant={results.length ? id+'-option-'+active : undefined}
        value={query} placeholder={label+'…'} onChange={event => { setQuery(event.target.value); setActive(0); }}
        onKeyDown={event => {
          if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && results.length) {
            event.preventDefault(); setActive((active+(event.key === 'ArrowDown' ? 1 : -1)+results.length)%results.length);
          } else if (event.key === 'Enter' && results[active]) { event.preventDefault(); choose(results[active]); }
        }} />
        <button type="button" onClick={() => dialog.current?.close()} aria-label="Close search">Esc</button>
      </div>
      <div id={id+'-results'} role="listbox" aria-label="Search results" className="ds-search-results">
        {results.length ? results.map((item,i) => <div key={item.id} id={id+'-option-'+i} role="option" aria-selected={active === i}
          onMouseDown={event => event.preventDefault()} onClick={() => choose(item)} onPointerMove={() => setActive(i)}>
          <strong>{item.label}</strong>{item.description && <small>{item.description}</small>}
        </div>) : <p>No matching results.</p>}
      </div>
      <footer>↑ ↓ Navigate · Enter Select · Esc Close</footer>
    </dialog>
  </>;
}
