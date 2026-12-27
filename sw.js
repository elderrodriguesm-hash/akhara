/* AKHARA: guarda o jogo no aparelho para abrir sem internet. As cartas são guardadas pelo próprio jogo. */
const C='akhara-jogo-3d9b420912', NUC=['./','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(NUC)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('akhara-jogo-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ const r=e.request,u=new URL(r.url); if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range')||u.pathname.endsWith('.bin'))return;
  // a página procura a versão nova primeiro; se a rede falhar ou demorar, abre a guardada
  if(r.mode==='navigate'){ e.respondWith((async()=>{ const c=await caches.open(C),g=await c.match('./'); try{ const n=await Promise.race([fetch(r),new Promise((_,x)=>setTimeout(()=>x(new Error('lenta')),g?4000:60000))]); if(n.ok)c.put('./',n.clone()); return n; }catch(_){ return g||Response.error(); } })()); return; }
  e.respondWith(caches.match(r).then(m=>m||fetch(r))); });
