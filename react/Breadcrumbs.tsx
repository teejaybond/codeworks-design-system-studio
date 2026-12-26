type Crumb = { label: string; href?: string };
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return <nav aria-label="Breadcrumb"><ol className="ds-breadcrumbs">
    {items.map((item, i) => <li key={i} className="inline-flex items-center gap-2">
      {i > 0 && <span aria-hidden="true">/</span>}
      {i === items.length - 1 ? <span aria-current="page">{item.label}</span> : item.href ? <a href={item.href}>{item.label}</a> : item.label}
    </li>)}
  </ol></nav>;
}
