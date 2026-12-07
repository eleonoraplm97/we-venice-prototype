// Service worker minimo: serve solo a rendere l'app installabile (Android/Chrome).
// Non salva niente in cache: ogni richiesta va in rete, così si vede sempre l'ultima versione pubblicata.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (e) => { e.respondWith(fetch(e.request)) })
