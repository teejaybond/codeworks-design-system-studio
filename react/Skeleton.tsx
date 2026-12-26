export function Skeleton({ lines = 3 }: { lines?: number }) {
  return <div className="ds-skeleton" aria-hidden="true">{Array.from({length: Math.max(1, Math.min(10, lines))}, (_, i) => <span key={i} />)}</div>;
}
