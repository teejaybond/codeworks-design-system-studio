import { Button, type ButtonVariant, type ControlSize } from './Button';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Props = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'size'> & {
  label: string;
  icon: ReactNode;
  variant?: ButtonVariant;
  size?: ControlSize;
};

export function IconButton({ label, icon, className = '', ...props }: Props) {
  return <Button {...props} aria-label={label} className={`ds-icon-button ${className}`}><span aria-hidden="true">{icon}</span></Button>;
}
