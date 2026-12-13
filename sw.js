'use strict';
const CACHE='lopepol-agenda-v01';
const FILES=['./','./index.html','./style.css','./app.js','./manifest.json','./assets/escudo.png','./assets/marca.png','./assets/gc.png','./assets/pn.png','./assets/icon-180.png','./assets/icon-192.png','./assets/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('lopepol-agenda-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin||!req.url.startsWith(self.registration.scope))return;event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(req);if(response.ok)await cache.put(req,response.clone());return response;}catch{const saved=await cache.match(req);if(saved)return saved;if(req.mode==='navigate')return (await cache.match('./index.html'))||Response.error();return Response.error();}})());});
