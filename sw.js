/* Çevrimdışı kullanım: uygulama dosyalarını önbellekte tutar, önce ağı dener. */
const C='aksam-v2';
const CORE=['./','index.html','platform.js','config.js','manifest.webmanifest','ikon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(/firestore|googleapis\.com\/identitytoolkit|securetoken/.test(u.href))return;
 const same=u.origin===location.origin,static_=/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net|gstatic\.com\/firebasejs/.test(u.host+u.pathname);
 if(!same&&!static_)return;
 if(same&&/\/fotolar\//.test(u.pathname)||static_){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})));return}
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(h=>h||caches.match('index.html'))));
});
