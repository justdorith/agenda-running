/* la page a changé d'adresse : ce fichier efface l'ancienne copie hors connexion, puis se retire */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  for(const n of await caches.keys())if(n.startsWith("prepa10k-"))await caches.delete(n);
  await self.registration.unregister();
})()));
