import { bootstrap } from './app';
import { register } from './serviceWorker';
import { initializeAnalytics } from './services/analytics.js';

window.__isAppExecuted__ = true;
const app = bootstrap('casl-docs');
initializeAnalytics(app);
register();

window.onShareThisLoaded = () => {
  window.__sharethis__.config['sticky-share-buttons'].id = 'share-buttons';
}
