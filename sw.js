// Beauty Backhand: alerts. Shows the push and opens the right page when it's tapped. No caching here.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { b: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.t || 'Beauty Backhand', {
    body: d.b || '', icon: '/icon-192.png', badge: '/badge.png', tag: d.g || undefined, renotify: !!d.g, data: { u: d.u || '/' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.u) || '/', self.location.origin).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) {
      if (new URL(c.url).origin !== self.location.origin) continue;
      return c.focus().then(w => (w || c).navigate ? (w || c).navigate(url) : self.clients.openWindow(url)).catch(() => self.clients.openWindow(url));
    }
    return self.clients.openWindow(url);
  }));
});
