// FlightDiary — Service Worker
// Handles background push notifications for upcoming flights.

const VERSION = 'flightdiary-sw-v1';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// When a notification is tapped, open/focus the app
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const c of list) {
        if (c.url.includes(self.location.origin) && 'focus' in c) return c.focus();
      }
      return clients.openWindow('./');
    })
  );
});

// Listen for messages from main thread (future: background sync)
self.addEventListener('message', e => {
  if (e.data?.type === 'PING') {
    e.source?.postMessage({ type: 'PONG', version: VERSION });
  }
});
