const S="https://agenda-running-notifs.justdorith.workers.dev",P=self.registration.scope;
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{
  let n={};
  try{n=e.data.json().notification||{}}catch(x){}
  e.waitUntil(self.registration.showNotification(n.title||"Agenda",{body:n.body||"",tag:n.tag,lang:"fr",icon:S+"/icone.png",badge:S+"/pastille.png",data:n.navigate}));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  const d=e.notification.data,u=typeof d==="string"&&d.startsWith(P)?d:P;
  e.waitUntil((async()=>{
    for(const c of await self.clients.matchAll({type:"window"}))if(c.url.startsWith(P))try{return await((await c.navigate(u))||c).focus()}catch(x){}
    return self.clients.openWindow(u);
  })());
});
self.addEventListener("pushsubscriptionchange",e=>e.waitUntil((async()=>{
  const o=e.oldSubscription;
  let s=e.newSubscription;
  if(!s){
    const {cle}=await(await fetch(S+"/cle")).json(),k=Uint8Array.from(atob(cle.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
    s=await self.registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:k});
  }
  const {endpoint,keys}=s.toJSON();
  await fetch(S+"/abonnement",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({endpoint,...keys,ancien:o&&o.endpoint})});
})()));
