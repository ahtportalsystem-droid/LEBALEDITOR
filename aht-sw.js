// AHT PWA installation shell. No interception or caching of quality records, credentials or API requests.
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method==='GET' && e.request.mode==='navigate' && new URL(e.request.url).origin===self.location.origin){e.respondWith(fetch(e.request));}});
