var CACHE='aide-interrogatoire-v2';
var FILES=["index.html", "douleur-pelvienne-aigue.html", "douleur-pelvienne-chronique.html", "mastodynie.html", "calculatrices-obstetricales.html", "credits.html", "assets/nav.css", "assets/icon.svg", "assets/asgo-2022.jpg", "assets/asgo-2025.jpg", "manifest.webmanifest"];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==CACHE}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(function(r){var c=r.clone();caches.open(CACHE).then(function(x){x.put(e.request,c)});return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true})}))});
