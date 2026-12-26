import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import dsSearchPalette from '../alpine/search-palette.js';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');
test('Tailwind and dashboard previews use the shared foundation', async () => {
  const [tokens, preview, foundation] = await Promise.all([
    read('../tokens.css'), read('../dashboard-app.css'), read('../foundation.css')
  ]);
  assert.match(tokens, /@import "\.\/foundation\.css"/);
  assert.match(preview, /@import "\.\/foundation\.css"/);
  const definitions = new Set([...foundation.matchAll(/(--ds-[\w-]+)\s*:/g)].map(m => m[1]));
  for (const source of [foundation, tokens, preview]) {
    for (const [, name] of source.matchAll(/var\((--ds-[\w-]+)/g)) assert.ok(definitions.has(name), 'Missing '+name);
  }
  assert.match(foundation, /\[data-theme="dark"\]/);
});
test('search filters labels, descriptions and keywords', () => {
  const search = dsSearchPalette({ items: [
    {id:'1', label:'Projects', description:'Portfolio'},
    {id:'2', label:'Billing', keywords:'finance invoices'}
  ] });
  search.query = ' FINANCE ';
  assert.deepEqual(search.results.map(item => item.id), ['2']);
  search.query = 'portfolio';
  assert.deepEqual(search.results.map(item => item.id), ['1']);
  search.query = 'missing';
  assert.equal(search.results.length, 0);
});
test('search selection closes the dialog and dispatches the item', () => {
  const search = dsSearchPalette();
  const item = {id:'1', label:'Overview'};
  let closed = false, emitted;
  search.$refs = { dialog: { close: () => { closed = true; } } };
  search.$dispatch = (name, detail) => { emitted = {name, detail}; };
  search.choose(item);
  assert.equal(closed, true);
  assert.deepEqual(emitted, {name:'search-select', detail:{item}});
});
