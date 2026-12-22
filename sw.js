/* 메모장 서비스 워커: 앱 파일·글꼴을 기기에 보관해 오프라인 실행 */
const V='memo-v18';
const SHELL=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','icon-maskable-512.png','share.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.hostname==='api.github.com')return;
  const mine=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(!mine&&!font)return;
  /* 네트워크 우선(최신 버전 반영) → 실패 시 보관본 */
  e.respondWith((async()=>{
    const c=await caches.open(V);
    try{
      const r=await (mine?fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request));
      if(r.ok||r.type==='opaque')c.put(e.request,r.clone());
      return r;
    }catch{
      return (await c.match(e.request,{ignoreSearch:mine}))||(e.request.mode==='navigate'?await c.match('index.html'):Response.error());
    }
  })());
});
