import { chartMarkup, chartColor } from '../shared/chart-engine.mjs';
export default function dsChart({ type = 'bar', data = [], title = 'Chart' } = {}) {
  return {
    type, data, title,
    get svg() { return chartMarkup(this.type, this.data, this.title); },
    color(i) { return chartColor(this.type, this.data[i], i, this.data); }
  };
}
