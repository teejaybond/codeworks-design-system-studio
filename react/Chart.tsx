import { useMemo } from 'react';
import { chartMarkup, chartColor, type ChartPoint, type ChartType } from '../shared/chart-engine.mjs';
export type { ChartPoint, ChartType } from '../shared/chart-engine.mjs';
export function Chart({ title, data, type = 'bar' }: { title: string; data: ChartPoint[]; type?: ChartType }) {
  const svg = useMemo(() => chartMarkup(type, data, title), [type, data, title]);
  const keys = (['series','x','y','low','q1','median','q3','high'] as const).filter(k => data.some(d => d[k] !== undefined));
  return <figure className="ds-chart">
    <figcaption>{title}</figcaption>
    <div className="ds-chart-visual" dangerouslySetInnerHTML={{__html: svg}} />
    <ul className="ds-chart-legend">{data.map((d,i) => <li key={i}><span style={{backgroundColor: chartColor(type,d,i,data)}} />{d.label}{d.series ? ' · '+d.series : ''}<strong>{d.value}</strong></li>)}</ul>
    <details className="ds-chart-data"><summary>View data table</summary><div className="ds-table-wrap"><table className="ds-table">
      <thead><tr><th scope="col">Label</th><th scope="col">Value</th>{keys.map(k => <th key={k} scope="col">{k}</th>)}</tr></thead>
      <tbody>{data.map((d,i) => <tr key={i}><td>{d.label}</td><td>{d.value}</td>{keys.map(k => <td key={k}>{d[k] ?? '—'}</td>)}</tr>)}</tbody>
    </table></div></details>
  </figure>;
}
