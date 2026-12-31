const S='yp-sayfa-1',F='yp-foto-1';
const L=['./','kisa/','haber/','haber/uygulama.js','haber/panel.js','haber/panel.css','ortak.js','stil.css','simge.svg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(S).then(c=>c.addAll(L)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('yp-')&&x!==S&&x!==F).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.url.includes('/foto/'))return e.respondWith(caches.match(r).then(m=>m||fetch(r)));
  e.respondWith((async()=>{
    const y=caches.match(r,{ignoreSearch:true});
    const ag=fetch(r).then(async a=>{if(a.ok){const k=a.clone(),u=new URL(r.url);u.search='';(await caches.open(S)).put(u.href,k)}return a});
    ag.catch(()=>{});
    const bek=new Promise(c=>setTimeout(c,2500));
    try{const a=await Promise.race([ag,bek.then(()=>null)]);if(a)return a}catch(_){}
    return (await y)||ag})())});
