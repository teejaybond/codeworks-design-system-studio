import type { HTMLAttributes } from 'react';
export type Tone = 'info' | 'success' | 'warning' | 'error';
type Props = HTMLAttributes<HTMLSpanElement> & { tone?: Tone };
export function Badge({ tone = 'info', className = '', ...props }: Props) {
  return <span {...props} className={`ds-badge ds-badge-${tone} ${className}`} />;
}
