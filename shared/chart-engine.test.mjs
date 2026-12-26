import test from 'node:test';
import assert from 'node:assert/strict';
import { chartMarkup, chartTypes } from './chart-engine.mjs';
import './chart-engine-studio.js';

const points = [
  {label:'A',value:20,x:1,y:2,low:4,q1:8,median:12,q3:16,high:24,series:'One'},
  {label:'B',value:35,x:2,y:3,low:5,q1:10,median:15,q3:22,high:30,series:'Two'},
  {label:'C',value:15,x:3,y:1,low:2,q1:5,median:8,q3:12,high:20,series:'One'}
];
for (const type of chartTypes) {
  test(type + ' renders valid numeric SVG and matches Studio', () => {
    const svg = chartMarkup(type, points, 'Example');
    assert.match(svg, /^<svg /);
    assert.match(svg, /<\/svg>$/);
    assert.doesNotMatch(svg, /NaN|Infinity|undefined/);
    assert.equal(globalThis.DSCharts.chartMarkup(type, points, 'Example'), svg);
  });
}
test('empty data and escaped labels', () => {
  assert.match(chartMarkup('bar', []), /No data available/);
  const svg = chartMarkup('bar', [{label:'<script>alert(1)</script>',value:1}], '<img>');
  assert.doesNotMatch(svg, /<script>|<img>/);
  assert.match(svg, /&lt;img&gt;/);
});
test('waterfall supports negative changes', () => {
  assert.doesNotMatch(chartMarkup('waterfall', [{label:'Start',value:10},{label:'Loss',value:-20}]), /NaN|Infinity/);
});
