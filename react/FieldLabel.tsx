import type { LabelHTMLAttributes } from 'react';
export function FieldLabel({ className = '', ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label {...props} className={`ds-field-label ${className}`} />;
}
