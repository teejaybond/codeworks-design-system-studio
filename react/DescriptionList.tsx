export function DescriptionList({ items }: { items: { label: string; value: string }[] }) {
  return <dl className="ds-description-list">{items.map((item,i) => <div key={i}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>;
}
