/**
 * VSPEC Service Worker
 * Basic PWA functionality with caching
 * Note: Disabled in development to avoid fetch errors
 */

const CACHE_NAME = 'vspec-v1';
const urlsToCache = [
  '/',
  '/vspec-logo-official.svg',
  '/vspec-logo-static.svg',
  '/vspec-logo-white.svg'
];

// Check if we're in development mode
const isDev = self.location.hostname === 'localhost' || self.location.hostname === '127.0.0.1';

// Install event - cache essential assets (skip in dev)
self.addEventListener('install', event => {
  if (isDev) {
    console.log('VSPEC SW: Skipping cache in development mode');
    self.skipWaiting();
    return;
  }
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('VSPEC: Opened cache');
        return cache.addAll(urlsToCache);
      })
      .catch(err => {
        console.log('VSPEC: Cache addAll failed:', err);
      })
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', event => {
  // Skip caching in development mode - let requests pass through
  if (isDev) {
    return;
  }
  
  // Only handle same-origin requests
  if (!event.request.url.startsWith(self.location.origin)) {
    return;
  }
  
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request).catch(() => {
          // Return offline fallback or just fail silently
          return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
        });
      })
      .catch(() => {
        return fetch(event.request);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
