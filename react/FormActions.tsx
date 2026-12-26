import type { HTMLAttributes } from 'react';
export function FormActions({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={`ds-form-actions ${className}`} />;
}
