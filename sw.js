const CACHE_NAME = 'volei-fenix-digital-v12';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/digital/',
  '/digital/index.html',
  '/digital/desafios.html',
  '/digital/desafios/',
  '/digital/desafios/index.html',
  '/manifest.webmanifest',
  '/pwa.js',
  '/styles.css',
  '/app.js',
  '/assets/logo.jpg.png',
  '/assets/banner.jpg.jpeg',
  '/assets/equipe.jpg.jpeg',
  '/assets/escolinha.jpg.jpeg',
  '/assets/jogo.jpg.jpeg',
  '/assets/jogo2.jpeg',
  '/assets/jogo3.jpeg',
  '/assets/jogo4.jpeg',
  '/assets/jogo5.jpeg',
  '/assets/jogo6.jpeg',
  '/assets/quadra.jpg.jpeg',
  '/assets/icon-192.png',
  '/assets/icon-512.png',
  '/assets/icon-maskable-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(CORE_ASSETS.map(async path => {
      try { await cache.add(new Request(path, { cache: 'reload' })); }
      catch (error) { console.warn('Não foi possível pré-carregar:', path, error); }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // A API é dinâmica e autenticada: nunca deve entrar no cache offline.
  if (url.pathname.startsWith('/api/') || url.hostname.includes('supabase.co')) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        const cached = await caches.match(request);
        return cached || await caches.match(url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname)
          || await caches.match('/index.html');
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      return cached || Response.error();
    }
  })());
});
