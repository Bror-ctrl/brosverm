// Newest version first; the saved copy is used offline or when the network is slow.
const C='brosverm';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
  const nav=r.mode==='navigate',key=nav?'./':r;
  const net=fetch(nav?new Request('./',{cache:'no-cache'}):r).then(async a=>{if(a.ok)await(await caches.open(C)).put(key,a.clone());return a});
  e.waitUntil(net.catch(()=>{}));
  const old=()=>caches.match(key);
  e.respondWith(Promise.race([net,new Promise(ok=>setTimeout(ok,8000)).then(old).then(a=>a||net)]).catch(async()=>await old()||Response.error()));
});
