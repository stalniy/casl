const UPDATE_INTERVAL_MS = 5 * 60 * 1000;

export function register() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) {
    return;
  }

  if (document.readyState === 'complete') {
    registerWorker();
  } else {
    window.addEventListener('load', registerWorker, { once: true });
  }
}

async function registerWorker() {
  const { serviceWorker } = navigator;
  const swUrl = new URL(`${import.meta.env.BASE_URL_PATH}/sw.js`, location.origin);
  let controller = serviceWorker.controller;

  function reloadOnUpdate() {
    const next = serviceWorker.controller;
    const updated = controller?.scriptURL === swUrl.href && next?.scriptURL === swUrl.href
      && next !== controller;
    controller = next;

    if (updated) {
      serviceWorker.removeEventListener('controllerchange', reloadOnUpdate);
      location.reload();
    }
  }

  serviceWorker.addEventListener('controllerchange', reloadOnUpdate);

  try {
    const registration = await serviceWorker.register(swUrl.href, { updateViaCache: 'none' });
    window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        registration.update().catch(() => {});
      }
    }, UPDATE_INTERVAL_MS);
  } catch (error) {
    serviceWorker.removeEventListener('controllerchange', reloadOnUpdate);
    console.error('Error during service worker registration:', error);
  }
}
