const C='mawaeed-v6',A=['./','index.html','manifest.webmanifest','logo-192.png','badge-96.png','logo-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok&&r.type==='basic'){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))});
self.addEventListener('push',e=>{e.waitUntil(fetch('push/today',{cache:'no-store'}).then(r=>r.json()).catch(()=>({title:'مواعيد الرواتب والدعم',body:'افتح التطبيق لمعرفة المواعيد',tag:'push'})).then(n=>self.registration.showNotification(n.title,{body:n.body,tag:n.tag,dir:'rtl',lang:'ar',icon:'logo-192.png',badge:'badge-96.png'})))});
