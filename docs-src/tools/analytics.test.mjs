import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fixture } from './analyticsFixture.mjs';

const key = 'casl:analytics-preference';

test('default analytics waits for both tracker and route readiness, and deduplicates pageviews', () => {
  for (const loadFirst of [true, false]) {
    const f = fixture();
    assert.equal(f.scripts.length, 1);
    assert.equal(f.scripts[0].dataset.autoTrack, 'false');
    assert.equal(f.scripts[0].dataset.fetchCredentials, 'omit');
    assert.equal(f.scripts[0].dataset.saltRotation, 'daily');
    (loadFirst ? f.load : f.ready)();
    assert.equal(f.events.length, 0);
    (loadFirst ? f.ready : f.load)();
    f.ready();
    assert.equal(f.events.length, 1);
    f.context.trackEvent('search', { search_term: 'missing' });
    assert.equal(f.events[1][0], 'search');
  }
});

test('opt-out blocks events even when the tracker loads afterwards; re-enabling resumes tracking', () => {
  const f = fixture();
  f.ready();
  f.context.setAnalyticsEnabled(false);
  f.load();
  f.context.trackEvent('search', {});
  assert.equal(f.context.window.caslAnalyticsBeforeSend('event', {}), false);
  assert.equal(f.events.length, 0);
  assert.equal(f.storage.get(key), 'disabled');
  f.context.setAnalyticsEnabled(true);
  assert.equal(f.scripts.length, 1);
  assert.equal(f.events.length, 1);
});

test('saved opt-out and browser privacy signals prevent tracker loading', () => {
  for (const options of [{ preference: 'disabled' }, { signal: { globalPrivacyControl: true } },
    { signal: { doNotTrack: '1' } }, { signal: { doNotTrack: 'yes' } }, { signal: { msDoNotTrack: '1' } }]) {
    const f = fixture(options);
    f.ready();
    assert.equal(f.scripts.length, 0);
    assert.equal(f.context.analyticsEnabled(), false);
  }
  const f = fixture({ signal: { globalPrivacyControl: true } });
  f.context.setAnalyticsEnabled(true);
  assert.equal(f.scripts.length, 0);
});

test('cross-tab and restored-page preference changes apply immediately', () => {
  const f = fixture();
  f.ready(); f.load();
  f.storage.set(key, 'disabled');
  f.listeners.get('storage')({ key });
  assert.equal(f.context.analyticsEnabled(), false);
  f.storage.clear();
  f.listeners.get('pageshow')({ persisted: true });
  assert.equal(f.context.analyticsEnabled(), false);
  f.listeners.get('storage')({ key: null });
  assert.equal(f.context.analyticsEnabled(), true);
});

test('unready routes and missing content block pageviews and custom events', () => {
  const f = fixture();
  f.ready(); f.load();
  f.context.window.location.pathname = '/v6/en/missing';
  f.context.trackEvent('search', {});
  assert.equal(f.context.window.caslAnalyticsBeforeSend('event', {}), false);
  f.app.notFound = true;
  f.ready();
  assert.equal(f.events.length, 1);
  f.app.notFound = false;
  f.context.document.title = 'Guide';
  f.ready();
  assert.equal(f.events.length, 2);
  const payload = f.context.window.caslAnalyticsBeforeSend('event', { url: 'old', title: 'old' });
  assert.equal(payload.url, '/v6/en/missing');
  assert.equal(payload.title, 'Guide');
});

test('blocked storage honors in-memory preferences and observers can unsubscribe', () => {
  const f = fixture({ blockedStorage: true });
  let changes = 0;
  const unsubscribe = f.context.observeAnalyticsPreference(() => changes++);
  f.context.setAnalyticsEnabled(false);
  assert.equal(f.context.analyticsEnabled(), false);
  unsubscribe();
  f.context.setAnalyticsEnabled(true);
  assert.equal(changes, 1);
});

test('failed script can be retried and an unconfigured website sends nothing', () => {
  const f = fixture();
  f.scripts[0].error();
  assert.equal(f.scripts.length, 0);
  f.context.setAnalyticsEnabled(true);
  assert.equal(f.scripts.length, 1);
  const unconfigured = fixture({ websiteId: '' });
  unconfigured.ready();
  assert.equal(unconfigured.scripts.length, 0);
});
