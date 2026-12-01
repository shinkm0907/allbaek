// 인터넷 우선: 항상 최신 버전을 먼저 받고, 오프라인일 때만 저장본을 씀
const C='allbaek-v2';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const req=e.request.mode==='navigate'?new Request(e.request.url,{cache:'no-cache'}):e.request;
  e.respondWith(fetch(req).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c)).catch(()=>{});return r}).catch(()=>caches.match(e.request)));
});
