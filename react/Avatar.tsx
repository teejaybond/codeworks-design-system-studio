import { useState } from 'react';
import type { HTMLAttributes } from 'react';
import type { ControlSize } from './Button';

type Props = HTMLAttributes<HTMLSpanElement> & { name: string; src?: string; size?: ControlSize };

export function Avatar({ name, src, size = 'md', className = '', ...props }: Props) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const initials = name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  return <span {...props} className={`ds-avatar ds-avatar-${size} ${className}`}>
    {src && src !== failedSrc ? <img src={src} alt={name} className="size-full object-cover" onError={() => setFailedSrc(src)} />
      : <span role="img" aria-label={name}>{initials}</span>}
  </span>;
}
