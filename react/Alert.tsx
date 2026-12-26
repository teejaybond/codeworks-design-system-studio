import type { HTMLAttributes } from 'react';
import type { Tone } from './Badge';
type Props = HTMLAttributes<HTMLDivElement> & { tone?: Tone };
export function Alert({ tone = 'info', className = '', ...props }: Props) {
  return <div role={tone === 'error' ? 'alert' : 'status'} {...props} className={`ds-alert ds-alert-${tone} ${className}`} />;
}
