// sw.js
// Verhoog dit versienummer telkens je bestanden aanpast!
const CACHE_NAAM = 'smartroom-v2';

// Het "app shell": alles wat nodig is om de app te tonen
const APP_SHELL = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest',
  './img/icon-192.png',
  './img/smart-home.png',
  './offline.html'

];

// 1. INSTALL: app shell in de cache steken
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAAM).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting(); // nieuwe versie meteen actief maken
});

// 2. ACTIVATE: oude caches verwijderen
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((namen) =>
      Promise.all(
        namen
          .filter((naam) => naam !== CACHE_NAAM)
          .map((naam) => caches.delete(naam))
      )
    )
  );
  self.clients.claim();
});

// 3. FETCH: eerst cache, anders netwerk, anders offline-pagina
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Enkel eigen bestanden (GET) behandelen.
  // API-calls (Supabase, ...) laten we gewoon door naar het netwerk.
  if (event.request.method !== 'GET' || url.origin !== location.origin) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      return (
        cached ||
        fetch(event.request).catch(() => caches.match('./offline.html'))
      );
    })
  );
});