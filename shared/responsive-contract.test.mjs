import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');

test('Studio pages declare a device-width viewport', async () => {
  const files = (await readdir(new URL('../', import.meta.url))).filter(file => file.endsWith('.html'));
  assert.ok(files.length > 0);
  for (const file of files) {
    const html = await read('../' + file);
    assert.match(html, /name=["']viewport["'][^>]*width=device-width/i, file);
  }
});

test('dashboard layout has narrow, medium and wide container rules', async () => {
  const css = await read('../tokens.css');
  assert.match(css, /container:\s*ds-dashboard\s*\/\s*inline-size/);
  assert.match(css, /@container ds-dashboard \(min-width: 40rem\)/);
  assert.match(css, /@container ds-dashboard \(min-width: 72rem\)/);
  for (const span of ['quarter', 'third', 'half', 'two-thirds', 'full']) {
    assert.ok(css.includes('.ds-widget-' + span), span);
  }
  assert.match(css, /minmax\(0, 1fr\)/);
  assert.match(css, /lg:hidden/);
  assert.match(css, /@source "\.\/react"/);
  assert.match(css, /@source "\.\/blade"/);
});

test('preview keeps shared gutters and mobile navigation rules', async () => {
  const [css, foundation] = await Promise.all([read('../dashboard-app.css'), read('../foundation.css')]);
  assert.match(foundation, /--ds-layout-gutter:\s*clamp\(/);
  assert.match(css, /padding-inline:\s*var\(--dash-gutter\)/);
  assert.match(css, /@media\(max-width:900px\)/);
  assert.match(css, /@media\(max-width:760px\)/);
  assert.match(css, /prefers-reduced-motion/);
});

test('dashboard tracks can shrink and the table owns horizontal scrolling', async () => {
  const css = await read('../dashboard-app.css');
  assert.match(css, /\.dash-main\s*\{\s*grid-template-columns:minmax\(0,1fr\)/);
  assert.match(css, /\.dash-analytics, \.dash-work-queue\s*\{\s*grid-template-columns:minmax\(0,1fr\)/);
  assert.match(css, /\.dash-table-scroll\s*\{\s*overflow-x:auto/);
  assert.match(css, /\.dash-table-scroll, \.dash-chart\s*\{\s*max-width:100%/);
});
