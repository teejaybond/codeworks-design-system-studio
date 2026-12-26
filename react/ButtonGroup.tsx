import type { HTMLAttributes } from 'react';

export function ButtonGroup({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div role="group" {...props} className={`ds-button-group ${className}`} />;
}
