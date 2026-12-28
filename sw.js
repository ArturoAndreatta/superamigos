/* Guarda no navegador os arquivos do Manual e da wiki que não mudaram, pra segunda visita não baixar nada de novo.
   Só entra o que tem ?v=<resumo> no endereço (posto pelo tools/make_web.py) e cujo conteúdo bate com o resumo: arquivo
   velho ou pela metade nunca fica. Página, pack.json e status do server passam direto, sempre da rede. */
const CAIXA="netheria-1";
addEventListener("install",()=>skipWaiting());
addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("netheria-")&&k!==CAIXA)await caches.delete(k);await clients.claim()})()));
const resumo=async b=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",b))].slice(0,5).map(x=>x.toString(16).padStart(2,"0")).join("");
async function guarda(pedido,r){
 const u=new URL(pedido.url);if(await resumo(await r.clone().arrayBuffer())!==u.searchParams.get("v"))return;
 const c=await caches.open(CAIXA);await c.put(pedido.url,r);
 for(const k of await c.keys()){const o=new URL(k.url);if(o.pathname===u.pathname&&o.search!==u.search)await c.delete(k)}}
addEventListener("fetch",e=>{
 const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||!/^\?v=[0-9a-f]{10}$/.test(u.search))return;
 e.respondWith((async()=>{
  const tem=await caches.match(e.request.url).catch(()=>null);if(tem)return tem;
  const r=await fetch(e.request);if(r.status===200)e.waitUntil(guarda(e.request,r.clone()).catch(()=>{}));
  return r})())});
