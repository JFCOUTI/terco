const C='rosario-v10';
const F=["./", "gozosos-1.jpg", "gozosos-2.jpg", "gozosos-3.jpg", "gozosos-4.jpg", "gozosos-5.jpg", "luminosos-1.jpg", "luminosos-2.jpg", "luminosos-3.jpg", "luminosos-4.jpg", "luminosos-5.jpg", "dolorosos-1.jpg", "dolorosos-2.jpg", "dolorosos-3.jpg", "dolorosos-4.jpg", "dolorosos-5.jpg", "gloriosos-1.jpg", "gloriosos-2.jpg", "gloriosos-3.jpg", "gloriosos-4.jpg", "gloriosos-5.jpg", "maria.jpg", "crucifixo.jpg", "a4.woff2", "a4i.woff2", "a7.woff2", "sc7.woff2", "icone-180.png", "icone-192.png", "icone-512.png", "manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rosario-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request)).then(r=>r||fetch(e.request)))});
