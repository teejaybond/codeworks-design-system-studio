export type ChartType = 'bar' | 'horizontal' | 'stacked' | 'line' | 'area' | 'pie' | 'donut' | 'scatter' | 'bubble' | 'radar' | 'heatmap' | 'histogram' | 'boxplot' | 'waterfall' | 'gauge' | 'funnel';
export type ChartPoint = { label: string; value: number; series?: string; x?: number; y?: number; low?: number; q1?: number; median?: number; q3?: number; high?: number };
export const chartColors: string[];
export const chartTypes: ChartType[];
export function chartColor(type: ChartType, point: ChartPoint, index: number, data?: ChartPoint[]): string;
export function chartMarkup(type: ChartType, input: ChartPoint[], title?: string): string;
