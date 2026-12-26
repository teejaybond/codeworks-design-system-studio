import type { HTMLAttributes } from 'react';
type Props = HTMLAttributes<HTMLElement> & { title: string; description?: string };
export function FormSection({ title, description, className = '', children, ...props }: Props) {
  return <section {...props} className={`ds-form-section ${className}`}>
    <header><h2 className="ds-form-section-title">{title}</h2>
      {description && <p className="ds-form-section-description">{description}</p>}</header>
    {children}
  </section>;
}
