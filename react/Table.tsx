import type { ReactNode } from 'react';
export type Column<T> = { key: keyof T & string; label: string; render?: (row: T) => ReactNode; sortable?: boolean };
export function Table<T extends { id: string | number }>({ rows, columns, caption, sort, onSort, selected, onToggle, onTogglePage, actions }: {
  rows: T[]; columns: Column<T>[]; caption: string; sort?: { key: string; direction: 'asc' | 'desc' }; onSort?: (key: string) => void;
  selected?: Set<string | number>; onToggle?: (id: string | number) => void; onTogglePage?: () => void;
  actions?: (row: T) => ReactNode;
}) {
  return <div className="ds-table-wrap"><table className="ds-table">
    <caption className="sr-only">{caption}</caption>
    <thead><tr>{onToggle && <th scope="col"><input type="checkbox" aria-label="Select current page" checked={!!rows.length && rows.every(row => selected?.has(row.id))} onChange={onTogglePage} /></th>}{columns.map(col => <th key={col.key} scope="col" aria-sort={sort?.key === col.key ? sort.direction === 'asc' ? 'ascending' : 'descending' : undefined}>
      {onSort && col.sortable !== false ? <button type="button" onClick={() => onSort(col.key)} className="inline-flex items-center gap-1">{col.label} <span aria-hidden="true">{sort?.key === col.key ? sort.direction === 'asc' ? '↑' : '↓' : '↕'}</span></button> : col.label}
    </th>)}{actions && <th scope="col">Actions</th>}</tr></thead>
    <tbody>{rows.map(row => <tr key={row.id}>{onToggle && <td><input type="checkbox" aria-label={`Select record ${row.id}`} checked={selected?.has(row.id) ?? false} onChange={() => onToggle(row.id)} /></td>}{columns.map(col => <td key={col.key}>{col.render ? col.render(row) : String(row[col.key] ?? '')}</td>)}{actions && <td><div className="ds-row-actions">{actions(row)}</div></td>}</tr>)}
      {!rows.length && <tr><td colSpan={columns.length + (onToggle ? 1 : 0) + (actions ? 1 : 0)} className="text-muted">No records found.</td></tr>}
    </tbody>
  </table></div>;
}
