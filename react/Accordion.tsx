export function Accordion({ items }: { items: { title: string; content: string }[] }) {
  return <div className="ds-accordion">{items.map((item,i) => <details key={i}><summary>{item.title}</summary><div>{item.content}</div></details>)}</div>;
}
