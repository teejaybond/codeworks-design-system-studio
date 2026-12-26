import type { HTMLAttributes } from 'react';
export function DataList({ className = '', ...props }: HTMLAttributes<HTMLUListElement>) { return <ul {...props} className={`grid divide-y divide-line text-sm text-ink ${className}`} />; }
