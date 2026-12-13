import { readFileSync } from 'node:fs';
import vm from 'node:vm';

export function fixture({ preference, signal = {}, blockedStorage = false, websiteId = 'test-website' } = {}) {
  const storage = new Map(preference ? [['casl:analytics-preference', preference]] : []);
  const scripts = [];
  const events = [];
  const listeners = new Map();
  const app = new EventTarget();
  app.notFound = false;
  app.hasAttribute = () => app.notFound;
  const localStorage = {
    getItem(key) { if (blockedStorage) throw Error('Blocked'); return storage.get(key) ?? null; },
    setItem(key, value) { if (blockedStorage) throw Error('Blocked'); storage.set(key, value); },
    removeItem(key) { if (blockedStorage) throw Error('Blocked'); storage.delete(key); },
  };
  const context = vm.createContext({
    WEBSITE_ID: websiteId,
    Event, CustomEvent,
    document: {
      title: 'CASL',
      body: { style: { overflow: '' } },
      head: { appendChild: script => scripts.push(script) },
      createElement: () => ({
        dataset: {},
        addEventListener(name, callback) { this[name] = callback; },
        remove() { scripts.splice(scripts.indexOf(this), 1); },
      }),
    },
    window: {
      navigator: signal, localStorage,
      location: { pathname: '/v6/en/', search: '', hash: '' },
      addEventListener: (name, callback) => listeners.set(name, callback),
      umami: { track: (...args) => events.push(args) },
    },
  });
  const source = readFileSync(new URL('../src/services/analytics.js', import.meta.url), 'utf8')
    .replace(/(?:import.meta.env|process.env).UMAMI_ID/g, 'WEBSITE_ID')
    .replaceAll('export function ', 'function ');
  vm.runInContext(source, context);
  context.initializeAnalytics(app);
  const ready = () => app.dispatchEvent(new Event('route-ready'));
  const load = () => scripts[0]?.load();
  return { context, storage, scripts, events, listeners, app, ready, load };
}
