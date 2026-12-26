import type { ReactNode } from 'react';
export function MetricCard({ label, value, trend }: { label: string; value: ReactNode; trend?: string }) {
  return <section className="ds-metric"><p className="ds-metric-label">{label}</p><p className="ds-metric-value">{value}</p>{trend && <p className="ds-metric-trend">{trend}</p>}</section>;
}
