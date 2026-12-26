import { DataTable } from './DataTable';
export function SortableTable<T extends { id: string | number }>(props: Omit<Parameters<typeof DataTable<T>>[0], 'searchable'>) { return <DataTable {...props} searchable={false} />; }
