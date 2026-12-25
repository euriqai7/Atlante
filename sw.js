const V="atlante-v127";
const SHELL=["./","./index.html","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png","./favicon.png",
"https://cdnjs.cloudflare.com/ajax/libs/d3/3.5.17/d3.min.js","https://cdnjs.cloudflare.com/ajax/libs/topojson/1.6.9/topojson.min.js",
"https://cdnjs.cloudflare.com/ajax/libs/datamaps/0.5.9/datamaps.world.min.js","https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{mode:u.startsWith("http")?"no-cors":"same-origin"})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 // archivi PMTiles: richieste a intervalli (Range), niente cache del service worker
 if(/\.pmtiles$/.test(u.pathname)||r.headers.has("range"))return;
 // pagina: prima la rete (aggiornamenti), poi la cache (offline)
 if(r.mode==="navigate"&&!/^\/(index\.html)?$/.test(u.pathname))return; // le altre pagine (nassau, roma) vanno direttamente in rete
 if(r.mode==="navigate"){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put("./index.html",cp));return res}).catch(()=>caches.match("./index.html")));return}
 // dati della redazione e impostazioni: prima la rete, così gli aggiornamenti arrivano subito
 if(u.origin===location.origin&&(/\/dati\//.test(u.pathname)||/config\.js$/.test(u.pathname))){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r)));return}
 // librerie, font, icone: prima la cache
 if(u.origin===location.origin||/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host)){
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res&&(res.ok||res.type==="opaque")){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})))}
});
