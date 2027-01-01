const CACHE = 'pecalang-shell-v1'
const SHELL = ['/', '/index.html', '/manifest.webmanifest', '/brand/pecalang-logo.png', '/icons/icon-192.png', '/icons/icon-512.png', '/favicon-32x32.png']
async function cacheShell(cache, response) {
  const html = await response.clone().text()
  const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map(match => match[1])
  await cache.addAll(assets)
  await cache.put('/index.html', response)
}
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(async cache => {
    await cache.addAll(SHELL)
    const response = await cache.match('/index.html')
    await cacheShell(cache, response)
  }).then(() => self.skipWaiting()))
})
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('pecalang-shell-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', event => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(async response => {
      if (response.ok) await caches.open(CACHE).then(cache => cacheShell(cache, response.clone())).catch(() => {})
      return response
    }).catch(() => caches.match('/index.html')))
    return
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok && (url.pathname.startsWith('/assets/') || SHELL.includes(url.pathname))) {
      const copy = response.clone()
      caches.open(CACHE).then(cache => cache.put(request, copy))
    }
    return response
  })))
})
