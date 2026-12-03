const CACHE_NAME = 'admin-v2'; // Cambiando este número en el futuro, forzamos actualización

self.addEventListener('install', (e) => {
  self.skipWaiting(); // Obliga al nuevo motor a instalarse al instante
});

self.addEventListener('activate', (e) => {
  // Destruye cualquier memoria vieja que no sea la versión actual
  e.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME) {
          return caches.delete(key);
        }
      }));
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  // Estrategia "Network First": Siempre intenta buscar en internet primero
  e.respondWith(
    fetch(e.request).catch(() => {
      return caches.match(e.request);
    })
  );
});
// ==================== [ MÓDULO: NOTIFICACIONES PUSH Y BADGING (PUNTITO ROJO) ] ====================

self.addEventListener('push', (event) => {
  // 1. Encender el puntito rojo en el icono de la App (si el móvil es compatible)
  if ('setAppBadge' in navigator) {
    navigator.setAppBadge().catch(console.error);
  }

  // 2. Extraer los datos del aviso
  const data = event.data ? event.data.json() : { titulo: 'Peña Trinkilin', body: 'Tienes un nuevo aviso', url_accion: '/' };
  
  // 3. Mostrar la notificación visual en la pantalla
  event.waitUntil(
    self.registration.showNotification(data.titulo, {
      body: data.body,
      icon: 'Sello Trinkilin BLANCO.png',
      badge: 'Sello Trinkilin BLANCO.png', // Icono monocromo para la barra superior
      data: { url: data.url_accion }
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  // 1. Apagar el puntito rojo si el usuario toca la notificación
  if ('clearAppBadge' in navigator) {
    navigator.clearAppBadge().catch(console.error);
  }

  // 2. Abrir la App en la pestaña correspondiente
  event.waitUntil(
    clients.openWindow(event.notification.data.url)
  );
});