import { bootstrap } from './app';
import { register } from './serviceWorker';
import { initializeAnalytics } from './services/analytics.js';

window.__isAppExecuted__ = true;
const app = bootstrap('casl-docs');
initializeAnalytics(app);
register({
  onUpdate(worker) {
    app.notify('updateAvailable', {
      onClick() {
        worker.postMessage({ type: 'SKIP_WAITING' });
      }
    });
  }
});
