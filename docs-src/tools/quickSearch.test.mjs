import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { fixture as analyticsFixture } from './analyticsFixture.mjs';

const component = readFileSync(new URL('../src/components/QuickSearch.js', import.meta.url), 'utf8')
  .replace(/^import .*;\n/gm, '')
  .replace('export default class QuickSearch', 'globalThis.QuickSearch = class QuickSearch');
const page = { doc: { id: 'guide/intro', title: 'Introduction', categories: ['guide'], headings: [{ id: 'first', title: 'First steps' }] }, hints: {} };

function fixture(search, choice = 'enabled') {
  const f = analyticsFixture({ preference: choice });
  f.ready(); f.load(); f.events.length = 0;
  const queries = [];
  Object.assign(f.context, {
    LitElement: class {
      dispatchEvent() {}
      shadowRoot = { querySelector: () => ({ close() {} }) };
    },
    html: () => '', css: () => '', debounce: fn => fn,
    navigator: { platform: 'Linux' },
    locale: () => 'en',
    content: () => ({ search: (...args) => { queries.push(args); return search(...args); } }),
  });
  vm.runInContext(component, f.context);
  const instance = new f.context.QuickSearch();
  instance._open = true;
  return { instance, events: f.events, queries };
}

const plain = value => JSON.parse(JSON.stringify(value));

test('searches trimmed queries without tracking successful results', async () => {
  const f = fixture(async () => [page]);
  f.instance.value = '  ability  ';
  await f.instance._search();
  assert.deepEqual(plain(f.queries), [['en', 'ability', { prefix: true }]]);
  assert.equal(f.instance._suggestions.length, 2);
  assert.deepEqual(f.events, []);
});

test('does not track queries matching the examples suggestion', async () => {
  const f = fixture(async () => []);
  f.instance.value = 'ExAmP';
  await f.instance._search();
  assert.equal(f.instance._suggestions[0].url, 'https://github.com/stalniy/casl-examples');
  assert.deepEqual(f.events, []);
});

test('tracks zero matches and presents recommendations', async () => {
  const f = fixture(async () => []);
  f.instance.value = 'nomatches';
  await f.instance._search();
  assert.deepEqual(plain(f.events), [['search', { search_term: 'nomatches' }]]);
  assert.equal(f.instance._items().length, 4);
});

test('search works after opting out without sending analytics', async () => {
  for (const choice of ['disabled']) {
    const f = fixture(async () => [], choice);
    f.instance.value = 'ability';
    await f.instance._search();
    assert.equal(f.instance._suggestions.length, 0);
    assert.equal(f.events.length, 0);
  }
});

test('blank input and closed dialogs do not search or track', async () => {
  const f = fixture(async () => [page]);
  f.instance.value = '   ';
  await f.instance._search();
  f.instance.value = 'ability';
  f.instance._open = false;
  await f.instance._search();
  assert.equal(f.queries.length, 0);
  assert.equal(f.events.length, 0);
});

test('superseded and closed searches do not publish results or analytics', async () => {
  for (const close of [false, true]) {
    let resolve;
    const f = fixture(() => new Promise(done => { resolve = done; }));
    f.instance.value = 'ability';
    const pending = f.instance._search();
    if (close) f.instance._close();
    else f.instance._requestId += 1;
    resolve([]);
    await pending;
    assert.equal(f.instance._suggestions, null);
    assert.equal(f.events.length, 0);
  }
});

test('search errors show a fallback without sending a successful search event', async () => {
  const f = fixture(async () => { throw new Error('Offline'); });
  f.instance.value = 'ability';
  f.instance._loading = true;
  await f.instance._search();
  assert.equal(f.instance._error, true);
  assert.equal(f.instance._loading, false);
  assert.equal(f.instance._items().length, 4);
  assert.equal(f.events.length, 0);
});

test('zero-result query text is limited to 50 characters', async () => {
  const f = fixture(async () => []);
  f.instance.value = 'x'.repeat(80);
  await f.instance._search();
  assert.deepEqual(plain(f.events), [['search', { search_term: 'x'.repeat(50) }]]);
});
