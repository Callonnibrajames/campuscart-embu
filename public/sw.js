self.addEventListener('push', function(event) {
  let data = { title: 'Campus Cart', body: 'New notification' };
  try { if(event.data) data = event.data.json(); } catch(e){}
  event.waitUntil(
    self.registration.showNotification(data.title || 'Campus Cart', {
      body: data.body || '',
      icon: '/logo.gif',
      badge: '/logo.gif',
      vibrate: [100, 50, 100],
      data: { url: data.url || '/' }
    })
  );
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(clientList) {
      for (var i = 0; i < clientList.length; i++) {
        if (clientList[i].url.includes('campuscart-embu.onrender.com')) {
          clientList[i].focus();
          return;
        }
      }
      return clients.openWindow(event.notification.data.url || '/');
    })
  );
});