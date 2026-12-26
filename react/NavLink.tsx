import { useContext, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { SidebarCollapsed } from './Sidebar';
type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { current?: boolean; icon?: ReactNode; label?: string };
export function NavLink({ current, icon, label, children, className = '', ...props }: Props) {
  const collapsed = useContext(SidebarCollapsed);
  const name = label ?? (typeof children === 'string' ? children : 'Navigation link');
  return <a {...props} aria-current={current ? 'page' : undefined} aria-label={collapsed ? name : undefined}
    title={collapsed ? name : undefined} className={`ds-nav-link ${className}`}>
    {(icon || collapsed) && <span aria-hidden="true" className="ds-nav-icon">{icon ?? name[0]}</span>}
    {!collapsed && children}
  </a>;
}
