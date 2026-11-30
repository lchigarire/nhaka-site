/* Nhaka Scholars offline worker: the site saves itself after the first visit. */
var CACHE='nhaka-v1';
var CORE=['./','index.html','app.js','data/content.js','data/careers.js','data/academy.js','data/companies.json','manifest.webmanifest','icon.svg'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(CORE);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var req=e.request;if(req.method!=='GET')return;
  var url=new URL(req.url);
  var isData=/\.(json|csv)$/.test(url.pathname)||/output=csv/.test(url.search)||url.hostname.indexOf('docs.google.com')>=0;
  if(url.origin!==location.origin&&!isData)return; /* outside course links: leave to the network */
  if(isData){ /* network first, fall back to the last saved copy */
    e.respondWith(fetch(req).then(function(res){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(req,copy);});return res;}).catch(function(){return caches.match(req);}));
    return;
  }
  /* site files: answer from the saved copy instantly, refresh it in the background */
  e.respondWith(caches.match(req).then(function(hit){
    var net=fetch(req).then(function(res){if(res.ok){var copy=res.clone();caches.open(CACHE).then(function(c){c.put(req,copy);});}return res;}).catch(function(){return hit||caches.match('index.html');});
    return hit||net;
  }));
});
