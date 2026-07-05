const CACHE_NAME = 'discipline-mode-v1';
const urlsToCache = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json'
];

// Install event
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache).catch(err => {
        console.log('Cache addAll error:', err);
        return Promise.resolve();
      });
    })
  );
  self.skipWaiting();
});

// Activate event
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      if (response) {
        return response;
      }
      return fetch(event.request).then(response => {
        if (!response || response.status !== 200 || response.type !== 'basic') {
          return response;
        }
        const responseToCache = response.clone();
        caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, responseToCache);
        });
        return response;
      }).catch(() => {
        return caches.match(event.request);
      });
    })
  );
});

// Background sync for notifications
self.addEventListener('sync', event => {
  if (event.tag === 'sync-discipline') {
    event.waitUntil(
      self.registration.showNotification('Discipline Mode', {
        body: 'Time to check in! Keep your streak going! 💪',
        icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect fill="%230a0a0a" width="192" height="192"/><circle cx="96" cy="96" r="85" fill="%23d4af37"/><text x="96" y="140" font-size="120" font-weight="bold" fill="%230a0a0a" text-anchor="middle">D</text></svg>',
        badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect fill="%23d4af37" width="96" height="96"/><text x="48" y="65" font-size="60" text-anchor="middle">D</text></svg>',
        tag: 'discipline-notification',
        requireInteraction: true
      })
    );
  }
});

// Push notifications
self.addEventListener('push', event => {
  const options = {
    body: event.data ? event.data.text() : 'Time to stay disciplined! 💪',
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect fill="%230a0a0a" width="192" height="192"/><circle cx="96" cy="96" r="85" fill="%23d4af37"/><text x="96" y="140" font-size="120" font-weight="bold" fill="%230a0a0a" text-anchor="middle">D</text></svg>',
    badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect fill="%23d4af37" width="96" height="96"/><text x="48" y="65" font-size="60" text-anchor="middle">D</text></svg>',
    tag: 'discipline-push',
    requireInteraction: true
  };
  
  event.waitUntil(self.registration.showNotification('Discipline Mode', options));
});

// Notification click
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then(clientList => {
      for (let client of clientList) {
        if (client.url === '/' && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow('./');
      }
    })
  );
});