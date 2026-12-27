const PREFIXO='sistemas-lineares-',CACHE=`${PREFIXO}__VERSAO__`;

self.addEventListener('install',evento=>evento.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(__ARQUIVOS__)).then(()=>self.skipWaiting())));
self.addEventListener('activate',evento=>evento.waitUntil(caches.keys().then(nomes=>Promise.all(nomes.filter(nome=>nome.startsWith(PREFIXO)&&nome!==CACHE).map(nome=>caches.delete(nome)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',evento=>{
 const pedido=evento.request;
 if(pedido.method!=='GET'||!pedido.url.startsWith(self.registration.scope))return;
 evento.respondWith((async()=>{
  try{
   const resposta=await fetch(pedido);
   if(resposta.ok){const copia=resposta.clone();evento.waitUntil(caches.open(CACHE).then(cache=>cache.put(pedido,copia)));}
   return resposta;
  }catch(erro){
   const guardada=await caches.match(pedido,{ignoreSearch:true})??(pedido.mode==='navigate'?await caches.match('./'):undefined);
   if(guardada)return guardada;
   throw erro;
  }
 })());
});
