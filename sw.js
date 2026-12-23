const CACHE_NAME='dexco-planner-falhas-v12-iam';
const assets=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png',
 ...['firebase-app.js','firebase-auth.js','firebase-firestore.js','all.min.css','jspdf.js','autotable.js'].map(s=>'./lib/'+s),
 ...['fa-brands-400','fa-regular-400','fa-solid-900','fa-v4compatibility'].map(s=>'./webfonts/'+s+'.woff2')];
const urls=new Set(assets.map(s=>new URL(s,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(assets))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('dexco-planner-falhas-')&&k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='skipWaiting'||e.data?.type==='skipWaiting'||e.data?.action==='skipWaiting')self.skipWaiting()});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);u.search='';u.hash='';
 if(r.method!=='GET'||!urls.has(u.href))return;
 const cache=caches.open(CACHE_NAME);
 const fresh=fetch(r).then(async res=>{if(res.ok)await(await cache).put(u.href,res.clone());return res}).catch(()=>null);
 e.waitUntil(fresh.then(()=>{}));
 e.respondWith(cache.then(async c=>await c.match(u.href)||await fresh||Response.error()));
});
