import type { HTMLAttributes } from 'react';

type Props = HTMLAttributes<HTMLDivElement> & { orientation?: 'horizontal' | 'vertical' };

export function Divider({ orientation = 'horizontal', className = '', ...props }: Props) {
  return <div {...props} role="separator" aria-orientation={orientation} className={`ds-divider ds-divider-${orientation} ${className}`} />;
}
