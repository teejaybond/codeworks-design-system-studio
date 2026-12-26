import type { HTMLAttributes } from 'react';
export function FilterToolbar({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) { return <div {...props} className={`ds-data-toolbar ${className}`} />; }
