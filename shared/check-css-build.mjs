import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const css = await readFile(new URL('../dist/design-system.css', import.meta.url), 'utf8');
for (const selector of ['.ds-shell', '.ds-dashboard-grid', '.ds-widget-quarter',
  '.ds-widget-third', '.ds-widget-half', '.ds-widget-two-thirds', '.ds-widget-full',
  '.ds-search-palette', '.ds-account-menu']) {
  assert.ok(css.includes(selector), 'Missing compiled selector '+selector);
}
assert.match(css, /@container ds-dashboard/);
assert.ok(!css.includes('@apply'), 'Uncompiled Tailwind directives remain');
console.log('PASS compiled CSS dashboard and workspace selectors');
