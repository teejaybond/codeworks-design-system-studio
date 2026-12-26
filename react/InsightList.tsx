export type Insight = { id: string; title: string; description?: string; tone?: 'info' | 'success' | 'warning' | 'danger'; href?: string };
export function InsightList({ items, emptyMessage = 'Nothing needs attention.' }: { items: Insight[]; emptyMessage?: string }) {
  if (!items.length) return <p className="ds-insight-empty">{emptyMessage}</p>;
  return <ul className="ds-insight-list">{items.map(item => {
    const content = <><span className={'ds-insight-dot ds-insight-'+(item.tone ?? 'info')} aria-hidden="true" />
      <span><strong>{item.title}</strong>{item.description && <small>{item.description}</small>}</span></>;
    return <li key={item.id}>{item.href ? <a href={item.href}>{content}</a> : <div>{content}</div>}</li>;
  })}</ul>;
}
