export function Timeline({ items }: { items: { title: string; detail?: string; time?: string }[] }) {
  return <ol className="ds-timeline">{items.map((item,i) => <li key={i}><span className="ds-timeline-dot" aria-hidden="true" /><div><strong>{item.title}</strong>{item.detail && <p className="text-muted">{item.detail}</p>}{item.time && <small className="text-muted">{item.time}</small>}</div></li>)}</ol>;
}
