import { createContext, useState, type HTMLAttributes } from 'react';
export const SidebarCollapsed = createContext(false);
type Props = HTMLAttributes<HTMLElement> & { collapsible?: boolean; label?: string };
export function Sidebar({ collapsible = false, label = 'Sidebar navigation', className = '', children, ...props }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  return <aside {...props} className={`ds-sidebar ${className}`} data-collapsed={collapsed}>
    {collapsible && <button type="button" className="ds-nav-link" aria-expanded={!collapsed} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setCollapsed(!collapsed)}>
      <span aria-hidden="true">{collapsed ? '›' : '‹'}</span>{!collapsed && 'Collapse sidebar'}
    </button>}
    <SidebarCollapsed.Provider value={collapsed}><nav aria-label={label} className="grid gap-1">{children}</nav></SidebarCollapsed.Provider>
  </aside>;
}
