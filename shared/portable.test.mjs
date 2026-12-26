import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
const read = path => readFile(new URL('../' + path, import.meta.url), 'utf8');
test('portable exports and framework sources exist without backend dependencies', async () => {
  const pkg = JSON.parse(await read('package.json'));
  assert.equal(pkg.dependencies?.['@inertiajs/react'], undefined);
  for (const key of ['./portable.css', './portable.js', './tokens.css', './angular']) {
    await access(new URL('../' + pkg.exports[key], import.meta.url));
  }
  for (const path of ['adapters/vue/StudioButton.vue', 'adapters/vue/StudioBadge.vue',
    'adapters/svelte/StudioButton.svelte', 'adapters/svelte/StudioBadge.svelte']) {
    await access(new URL('../' + path, import.meta.url));
  }
});
test('portable styles reference shared tokens and include focus and motion support', async () => {
  const css = await read('portable/components.css');
  const tokens = await read('foundation.css');
  for (const token of new Set(css.match(/--ds-[a-z0-9-]+/g))) {
    assert.ok(tokens.includes(token + ':'), 'Missing token ' + token);
  }
  assert.match(css, /focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
});
