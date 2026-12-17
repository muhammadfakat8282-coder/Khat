// Offline support for «Хат». Bump VER when the app shell changes.
const VER='khat-v18',SHELL=['./','index.html','learn.js','games.js','travel.js','bio.js','fonts/nastaliq.woff2','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
const IDX=['rudaki/index.json','shn/index.json','nosir/index.json','khayyam/index.json','rumi/index.json','saadi/index.json','hafez/index.json','variants.json','dict.json'];
self.addEventListener('install',e=>{e.waitUntil(Promise.all([caches.open(VER).then(c=>c.addAll(SHELL)),caches.open('khat-data').then(c=>c.addAll(IDX)).catch(()=>{})]).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VER&&k!=='khat-data').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const put=(name,req,res)=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(name).then(x=>x.put(req,c))}return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 // fonts: cache first
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>put('khat-data',r,res))));return}
 if(u.origin!==location.origin)return;
 // poems, dictionary: serve cached copy at once, refresh it in the background
 if(u.pathname.endsWith('.json')){e.respondWith(caches.open('khat-data').then(c=>c.match(r).then(m=>{const f=fetch(r).then(res=>put('khat-data',r,res)).catch(()=>m);return m||f})));return}
 // page, code, icons: network first (revalidated, so a new version shows at once), cache when offline
 e.respondWith((r.mode==='navigate'?fetch(r):fetch(r.url,{cache:'no-cache',credentials:'same-origin'})).then(res=>put(VER,r,res)).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):undefined))))});
