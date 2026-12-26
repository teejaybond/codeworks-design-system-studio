import { useMemo, useState, type ReactNode } from 'react';
import { Table, type Column } from './Table';
import { SearchBar } from './SearchBar';

export function DataTable<T extends { id: string | number }>({ rows, columns, caption, searchable = true, pageSize = 10, selectable = false, onSelectionChange, filter, actions }: {
  rows: T[]; columns: Column<T>[]; caption: string; searchable?: boolean; pageSize?: number; selectable?: boolean;
  onSelectionChange?: (ids: (string | number)[]) => void; filter?: (row: T) => boolean;
  actions?: (row: T) => ReactNode;
}) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<{ key: string; direction: 'asc' | 'desc' }>();
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Set<string | number>>(new Set());
  const visible = useMemo(() => {
    const filtered = rows.filter(row => (!filter || filter(row)) && columns.some(col =>
      String(row[col.key] ?? '').toLocaleLowerCase().includes(query.toLocaleLowerCase().trim())));
    if (!sort) return filtered;
    const key = sort.key as keyof T;
    return filtered.sort((a,b) => {
      const x = a[key], y = b[key];
      const result = typeof x === 'number' && typeof y === 'number' ? x-y : String(x ?? '').localeCompare(String(y ?? ''), undefined, { numeric: true });
      return sort.direction === 'asc' ? result : -result;
    });
  }, [rows, columns, query, sort, filter]);
  const size = Math.max(1, Math.floor(pageSize) || 10);
  const last = Math.max(1, Math.ceil(visible.length / size));
  const current = Math.min(page, last);
  const pageRows = visible.slice((current - 1) * size, current * size);
  function updateSelection(next: Set<string | number>) {
    setSelected(next); onSelectionChange?.(Array.from(next));
  }
  function toggle(id: string | number) {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id); else next.add(id);
    updateSelection(next);
  }
  function togglePage() {
    const next = new Set(selected);
    const remove = pageRows.every(row => next.has(row.id));
    pageRows.forEach(row => remove ? next.delete(row.id) : next.add(row.id));
    updateSelection(next);
  }
  return <div>
    {searchable && <div className="ds-data-toolbar"><SearchBar value={query} onChange={v => { setQuery(v); setPage(1); }} label={`Search ${caption}`} /><span className="text-sm text-muted">{visible.length} records</span></div>}
    {selectable && <p className="mb-2 text-sm text-muted">{selected.size} selected</p>}
    <Table rows={pageRows} columns={columns} caption={caption} sort={sort} actions={actions}
      selected={selected} onToggle={selectable ? toggle : undefined} onTogglePage={togglePage}
      onSort={key => { setSort(prev => ({ key, direction: prev?.key === key && prev.direction === 'asc' ? 'desc' : 'asc' })); setPage(1); }} />
    {last > 1 && <nav aria-label="Table pagination" className="ds-data-toolbar mt-4">
      <button type="button" className="ds-nav-link" disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</button>
      <span className="text-sm text-muted">Page {current} of {last}</span>
      <button type="button" className="ds-nav-link" disabled={current === last} onClick={() => setPage(current + 1)}>Next</button>
    </nav>}
  </div>;
}
