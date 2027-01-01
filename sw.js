// Keeps the icons page and the icons on it so it opens with no network.
// The page loads its style sheets from john0ogletree.github.io/css, so the worker keeps them
// with the page and the icons it shows.

const CACHE = 'icon-page-v7';
const CSS = 'https://john0ogletree.github.io/css/kernel.css';
const PAGE_CSS = 'https://john0ogletree.github.io/css/media.css';
const SITE = 'https://john0ogletree.github.io/js/site.js?v=1';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.svg',
  './favicon.ico',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './media/favicon.svg',
  './media/favicon.ico',
  './media/icon-192.png',
  './media/icon-512.png',
  './media/apple-touch-icon.png',
  './jao/favicon.svg',
  './jao/favicon.ico',
  './jao/icon-192.png',
  './jao/icon-512.png',
  './jao/apple-touch-icon.png',
  './tip/favicon.svg',
  './tip/favicon.ico',
  './tip/icon-192.png',
  './tip/icon-512.png',
  './tip/apple-touch-icon.png',
  './banner/favicon.svg',
  './banner/favicon.ico',
  './banner/icon-192.png',
  './banner/icon-512.png',
  './banner/apple-touch-icon.png',
  './css/favicon.svg',
  './css/favicon.ico',
  './css/icon-192.png',
  './css/icon-512.png',
  './css/apple-touch-icon.png',
  './check/favicon.svg',
  './check/favicon.ico',
  './check/icon-192.png',
  './check/icon-512.png',
  './check/apple-touch-icon.png',
  './privacy/favicon.svg',
  './privacy/favicon.ico',
  './privacy/icon-192.png',
  './privacy/icon-512.png',
  './privacy/apple-touch-icon.png',
  './resume/favicon.svg',
  './resume/favicon.ico',
  './resume/icon-192.png',
  './resume/icon-512.png',
  './resume/apple-touch-icon.png',
  './calc/favicon.svg',
  './calc/favicon.ico',
  './calc/icon-192.png',
  './calc/icon-512.png',
  './calc/apple-touch-icon.png',
  './midnight/favicon.svg',
  './midnight/favicon.ico',
  './midnight/icon-192.png',
  './midnight/icon-512.png',
  './midnight/apple-touch-icon.png',
  './storyline/favicon.svg',
  './storyline/favicon.ico',
  './storyline/icon-192.png',
  './storyline/icon-512.png',
  './storyline/apple-touch-icon.png',
  './video/favicon.svg',
  './video/favicon.ico',
  './video/icon-192.png',
  './video/icon-512.png',
  './video/apple-touch-icon.png',
  './review/favicon.svg',
  './review/favicon.ico',
  './review/icon-192.png',
  './review/icon-512.png',
  './review/apple-touch-icon.png',
  './minesweeper/favicon.svg',
  './minesweeper/favicon.ico',
  './minesweeper/icon-192.png',
  './minesweeper/icon-512.png',
  './minesweeper/apple-touch-icon.png',
  './snake/favicon.svg',
  './snake/favicon.ico',
  './snake/icon-192.png',
  './snake/icon-512.png',
  './snake/apple-touch-icon.png',
  './2048/favicon.svg',
  './2048/favicon.ico',
  './2048/icon-192.png',
  './2048/icon-512.png',
  './2048/apple-touch-icon.png',
  './markdown/favicon.svg',
  './markdown/favicon.ico',
  './markdown/icon-192.png',
  './markdown/icon-512.png',
  './markdown/apple-touch-icon.png',
  './links/gofundme.svg',
  './links/chuffed.svg',
  './links/github.svg',
  './links/bluesky.svg',
  './links/facebook.svg',
  './links/instagram.svg',
  './links/threads.svg',
  './links/tiktok.svg',
  './links/x.svg',
  './links/twitch.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES);
    // Keep the shared stylesheet and script too, so the page keeps its look
    // and its footer theme switch offline. A failure here does not stop the
    // page cache.
    for (const url of [CSS, PAGE_CSS, SITE]) {
      try {
        const res = await fetch(url, { mode: 'no-cors', cache: 'no-cache' });
        if (res.ok || res.type === 'opaque') await cache.put(url, res);
      } catch (error) {}
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') {
    event.respondWith(page(request));
  } else if (request.url === CSS || request.url === PAGE_CSS || request.url === SITE) {
    event.respondWith(shared(request));
  } else if (new URL(request.url).origin === self.location.origin) {
    event.respondWith(asset(request));
  }
});

// The network first, so a new page shows when there is a link. The cache
// second, so the page opens with no link at all.
async function page(request) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(request, { cache: 'no-cache' });
    if (fresh.ok) {
      const type = fresh.headers.get('content-type') || '';
      if (type.indexOf('html') !== -1) await cache.put(request.url, fresh.clone());
    }
    return fresh;
  } catch (error) {
    const kept = await cache.match(request, { ignoreSearch: true, ignoreVary: true })
      || await cache.match('./index.html', { ignoreVary: true });
    if (kept) return kept;
    throw error;
  }
}

// The network first for the shared stylesheet and script, so a changed file
// shows on the next visit. The stored copy answers when there is no network.
async function shared(request) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(request, { cache: 'no-cache' });
    if (fresh.ok || fresh.type === 'opaque') await cache.put(request.url, fresh.clone());
    return fresh;
  } catch (error) {
    const kept = await cache.match(request.url, { ignoreVary: true });
    if (kept) return kept;
    throw error;
  }
}

// The stored icon answers first. An icon not stored yet comes from the
// network and is kept for the next visit.
async function asset(request) {
  const cache = await caches.open(CACHE);
  const kept = await cache.match(request, { ignoreSearch: true });
  if (kept) return kept;
  try {
    const fresh = await fetch(request);
    if (fresh.ok) await cache.put(request, fresh.clone());
    return fresh;
  } catch (error) {
    return Response.error();
  }
}
