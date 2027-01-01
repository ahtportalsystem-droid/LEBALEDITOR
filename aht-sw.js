// AHT offline shell. Never cache API data, login, or Apps Script requests.
const ROOT=new URL('./',self.location.href), CACHE='aht-lebaleditor-offline-2027-r1';
const STATIC=["./", "./index.html", "./aht-manifest.webmanifest", "./aht-icon-192.png", "./aht-icon-512.png"].map(x=>new URL(x,ROOT).href);
const LIBS=[], PREFIXES=[];
const allowed=u=>LIBS.includes(u.href)||PREFIXES.some(p=>u.href.startsWith(p));
async function optional(c,url){try{const r=await fetch(url,{mode:'no-cors',cache:'reload'});if(r.ok||r.type==='opaque')await c.put(url,r)}catch{}}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(STATIC.map(x=>new Request(x,{cache:'reload'})));await Promise.all(LIBS.map(u=>optional(c,u)));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('aht-lebaleditor-offline-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);if(req.method!=='GET')return;
 const home=u.origin===ROOT.origin&&(u.pathname===ROOT.pathname||u.pathname===new URL('./index.html',ROOT).pathname);
 const nav=req.mode==='navigate'&&home;
 if(!nav&&!STATIC.includes(u.href)&&!allowed(u))return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE);
  try{const r=await fetch(req);if(r.ok||r.type==='opaque'){try{await c.put(nav?new URL('./index.html',ROOT).href:req,r.clone())}catch{}return r}
  if(r.status<500)return r;}catch{}
  const cached=await c.match(nav?new URL('./index.html',ROOT).href:req);
  if(cached)return cached;
  return new Response('Offline: open this app once with internet to download required files.',{status:503,headers:{'content-type':'text/plain'}});
 })());
});
