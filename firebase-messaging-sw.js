importScripts('https://www.gstatic.com/firebasejs/10.8.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.8.1/firebase-messaging-compat.js');

// Configuración de tu Peña Trinkilin
firebase.initializeApp({
  apiKey: "AIzaSyDuGWit1i591NvFsTUt6dNLWbqPdWVZcWY",
  projectId: "trinkilin-c20a3",
  messagingSenderId: "278916763987",
  appId: "1:278916763987:web:71118165755039631a51a6"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  console.log('Mensaje recibido en segundo plano: ', payload);

  // Enciende el puntito rojo en el icono de la App
  if ('setAppBadge' in navigator) {
      navigator.setAppBadge(1).catch(()=>{});
  }

  // NOTA: Firebase ya se encarga de mostrar la notificación automáticamente, 
  // por lo que no hace falta forzarla manualmente aquí (evitando así el aviso doble).
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  // Al hacer clic, abre la URL enviada o la portada de la App
  const urlToOpen = event.notification.data?.FCM_MSG?.notification?.click_action || event.notification.data?.fcm_options?.link || '/';
  event.waitUntil(clients.openWindow(urlToOpen));
});