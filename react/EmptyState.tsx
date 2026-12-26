import type { ReactNode } from 'react';
export function EmptyState({ title, description, action, icon }: { title: string; description: string; action?: ReactNode; icon?: ReactNode }) {
  return <section className="ds-empty-state"><div className="ds-empty-icon" aria-hidden="true">{icon ?? '✧'}</div><h3>{title}</h3><p>{description}</p>{action}</section>;
}
