import { bootstrap } from './app';
import { register } from './serviceWorker';
import { initializeAnalytics } from './services/analytics.js';

window.__isAppExecuted__ = true;
initializeAnalytics();
bootstrap('casl-docs');
register();

window.onShareThisLoaded = () => {
  window.__sharethis__.config['sticky-share-buttons'].id = 'share-buttons';
}
