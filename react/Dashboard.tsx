import type { ReactNode } from 'react';
export function Dashboard({ title, description, actions, children }: { title: string; description?: string; actions?: ReactNode; children: ReactNode }) {
  return <main className="ds-dashboard"><header className="ds-dashboard-header"><div><h1>{title}</h1>{description && <p>{description}</p>}</div>{actions && <div className="ds-dashboard-actions">{actions}</div>}</header><div className="ds-dashboard-grid">{children}</div></main>;
}
export function DashboardWidget({ title, description, span = 'half', actions, children }: {
  title: string; description?: string; span?: 'quarter' | 'third' | 'half' | 'two-thirds' | 'full'; actions?: ReactNode; children: ReactNode;
}) {
  return <section className={'ds-dashboard-widget ds-widget-'+span}><header><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{actions}</header>{children}</section>;
}
export function DashboardMetric({ label, value, change, direction = 'neutral', detail, icon, sparkline, tone }: {
  label: string; value: ReactNode; change?: string; direction?: 'up' | 'down' | 'neutral'; detail?: string;
  icon?: ReactNode; sparkline?: number[]; tone?: 'positive' | 'negative' | 'neutral';
}) {
  const values = (sparkline ?? []).filter(Number.isFinite);
  const low = Math.min(...values), high = Math.max(...values);
  const points = values.map((v,i) => `${3 + 74*i/Math.max(1,values.length-1)},${25 - 22*(v-low)/Math.max(1,high-low)}`).join(' ');
  const status = tone ?? (direction === 'up' ? 'positive' : direction === 'down' ? 'negative' : 'neutral');
  return <section className="ds-dashboard-metric ds-widget-quarter">
    {(icon || values.length > 1) && <div className="ds-metric-visual">
      {icon && <span className="ds-metric-icon" aria-hidden="true">{icon}</span>}
      {values.length > 1 && <svg viewBox="0 0 80 28" aria-hidden="true"><polyline points={points} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
    </div>}
    <p>{label}</p><strong>{value}</strong>
    {(change || detail) && <div>{change && <span className={'ds-metric-change ds-tone-'+status}>{direction === 'up' ? '↑ ' : direction === 'down' ? '↓ ' : ''}{change}</span>}{detail && <small>{detail}</small>}</div>}
  </section>;
}
