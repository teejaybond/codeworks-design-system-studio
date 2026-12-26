import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');
function colors(block) {
  return Object.fromEntries([...block.matchAll(/--ds-color-([\w-]+):\s*#([\da-f]{6})/gi)]
    .map(([, key, value]) => [key, value]));
}
function luminance(hex) {
  const rgb = hex.match(/../g).map(part => parseInt(part, 16) / 255)
    .map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}
function contrast(a, b) {
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test('semantic text and focus token pairs meet contrast targets', async () => {
  const css = await read('../foundation.css');
  const [lightBlock, darkBlock] = css.split('[data-theme="dark"]');
  const light = colors(lightBlock), dark = { ...light, ...colors(darkBlock) };
  const pairs = [
    ['ink', 'surface', 4.5], ['muted', 'canvas', 4.5], ['brand-700', 'brand-50', 4.5],
    ['success', 'success-surface', 4.5], ['danger', 'danger-surface', 4.5],
    ['warning', 'warning-surface', 4.5], ['focus', 'surface', 3]
  ];
  for (const [theme, palette] of [['light', light], ['dark', dark]]) {
    for (const [fg, bg, minimum] of pairs) {
      assert.ok(palette[fg] && palette[bg], 'Missing token '+fg+' / '+bg);
      const ratio = contrast(palette[fg], palette[bg]);
      assert.ok(ratio >= minimum, theme+' '+fg+' on '+bg+' = '+ratio.toFixed(2));
    }
  }
});

test('dashboard exposes keyboard names and prevents background focus in mobile navigation', async () => {
  const [html, ui] = await Promise.all([read('../dashboards.html'), read('../dashboard-ui.js')]);
  assert.match(html, /id="open-search"[^>]*aria-label="Search workspace"/);
  assert.match(html, /id="nav-toggle"[^>]*aria-expanded="false"/);
  assert.match(ui, /\.inert = open/);
  assert.match(ui, /event\.key === 'Tab'/);
  assert.match(ui, /event\.key === 'Escape'/);
});
