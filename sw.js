const prefix = 'kstati-' + self.registration.scope + '-';
const cacheName = prefix + '238e4065c4b40bc1';
const files = ['index.html', 'manifest.webmanifest', 'icon.svg', 'apple-touch-icon.png']
  .map(path => new URL(path, self.registration.scope).href);

self.addEventListener('install', event => event.waitUntil(
  caches.open(cacheName).then(cache => cache.addAll(files.map(url => new Request(url, {cache:'reload'}))))
));
self.addEventListener('activate', event => event.waitUntil(
  caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(prefix) && key !== cacheName)
    .map(key => caches.delete(key))))
));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = event.request.url === self.registration.scope ? files[0] : event.request.url;
  if (files.includes(url)) event.respondWith(
    caches.open(cacheName).then(cache => cache.match(url)).then(hit => hit || fetch(event.request))
  );
});
