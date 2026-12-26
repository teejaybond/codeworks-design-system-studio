import type { ReactNode } from 'react';
export type DashboardNavItem = { label: string; href: string; active?: boolean; icon?: ReactNode };
export function DashboardShell({ brand, workspace, items, account, toolbar, children }: {
  brand: ReactNode; workspace: string; items: DashboardNavItem[]; account?: ReactNode; toolbar?: ReactNode; children: ReactNode;
}) {
  const nav = <nav className="ds-shell-nav" aria-label="Workspace navigation">
    {items.map(item => <a key={item.href} href={item.href} aria-current={item.active ? 'page' : undefined}>
      {item.icon && <span aria-hidden="true">{item.icon}</span>}{item.label}
    </a>)}
  </nav>;
  return <div className="ds-shell">
    <aside className="ds-shell-sidebar"><div className="ds-shell-brand">{brand}</div>
      <div className="ds-shell-workspace">{workspace}</div><p className="ds-shell-label">Dashboards</p>{nav}
      {account && <div className="ds-shell-account">{account}</div>}
    </aside>
    <div className="ds-shell-body"><header className="ds-shell-toolbar">
      <details className="ds-shell-mobile"><summary>Navigation</summary><div>{nav}{account && <div className="ds-shell-mobile-account">{account}</div>}</div></details>
      <span className="ds-shell-context">{workspace}</span><div className="ds-shell-tools">{toolbar}</div>
    </header>{children}</div>
  </div>;
}
