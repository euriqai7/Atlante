const V="atlante-v199";
const MEDIA="atlante-media-1"; // immagini, modelli 3D e librerie esterne: restano anche dopo un aggiornamento
const SHELL=["./","./index.html","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png","./favicon.png",
"./crediti.html","./privacy.html","./insegnanti.html","./config.js","./fonts/fonts.css","./fonts/inter.woff","./fonts/inter-italic.woff","./fonts/playfair.woff","./fonts/playfair-italic.woff","./fonts/fraunces.woff","./fonts/space-grotesk.woff","./fonts/orbitron.woff",
"https://cdnjs.cloudflare.com/ajax/libs/d3/3.5.17/d3.min.js","https://cdnjs.cloudflare.com/ajax/libs/topojson/1.6.9/topojson.min.js",
"https://cdnjs.cloudflare.com/ajax/libs/datamaps/0.5.9/datamaps.world.min.js","https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
"https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-blue-marble.jpg","https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-night.jpg"];
// host esterni che conserviamo per l'uso offline
const EXT=/(^|\.)(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com|dl\.polyhaven\.org|upload\.wikimedia\.org)$/;
const MAXMEDIA=1500;
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{mode:u.startsWith("http")?"no-cors":"same-origin"})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==MEDIA).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function put(cn,req,res){if(res&&(res.ok||res.type==="opaque")){const cp=res.clone();caches.open(cn).then(c=>c.put(req,cp))}return res}
async function trim(){const c=await caches.open(MEDIA),k=await c.keys();for(let i=0;i<k.length-MAXMEDIA;i++)await c.delete(k[i])}
const netFirst=(r,cn)=>fetch(r).then(res=>put(cn,r,res)).catch(()=>caches.match(r,{ignoreSearch:false}).then(h=>h||caches.match(r,{ignoreSearch:true})));
const cacheFirst=(r,cn)=>caches.match(r).then(hit=>hit||fetch(r).then(res=>put(cn,r,res)));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 // archivi PMTiles e video: richieste a intervalli (Range), niente cache
 if(/\.pmtiles$/.test(u.pathname)||r.headers.has("range")||/\.(webm|ogv|mp4)$/i.test(u.pathname))return;
 // pagine: prima la rete, poi la copia salvata (anche i mondi 3D, se li hai aperti o scaricati)
 if(r.mode==="navigate"){
  const home=/^\/(index\.html)?$/.test(u.pathname),key=home?"./index.html":r;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(key,cp))}return res}).catch(()=>caches.match(key,{ignoreSearch:true}).then(h=>h||caches.match("./index.html"))));return}
 // dati della redazione e impostazioni: prima la rete, così gli aggiornamenti arrivano subito
 if(u.origin===location.origin&&(/\/dati\//.test(u.pathname)||/config\.js$/.test(u.pathname))){e.respondWith(netFirst(r,V));return}
 // file del sito (script, font, modelli dei personaggi): prima la cache
 if(u.origin===location.origin){e.respondWith(cacheFirst(r,V));return}
 // elenco dei file di Poly Haven: prima la rete, poi la copia salvata
 if(u.host==="api.polyhaven.com"){e.respondWith(netFirst(r,MEDIA));return}
 // immagini di Wikimedia Commons (anteprime): prima la cache
 if(u.host==="commons.wikimedia.org"&&/Special:FilePath/.test(u.pathname)){e.respondWith(cacheFirst(r,MEDIA));return}
 // librerie, texture, modelli 3D, immagini: prima la cache
 if(EXT.test(u.host)){e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{put(/cdnjs|fonts\./.test(u.host)?V:MEDIA,r,res);return res})))}
});
// pacchetto offline: la pagina manda l'elenco, il service worker scarica e racconta i progressi
self.addEventListener("message",e=>{const d=e.data||{};
 if(d.t==="pack"){const src=e.source;e.waitUntil((async()=>{let ok=0,ko=0;const n=d.urls.length,cs=await caches.open(V),cm=await caches.open(MEDIA);
  for(let i=0;i<n;i+=6){await Promise.all(d.urls.slice(i,i+6).map(async u=>{try{const same=u.startsWith("./")||u.startsWith(self.location.origin);const c=same?cs:cm;
    if(await c.match(u)){ok++;return}const res=await fetch(new Request(u,{mode:same?"same-origin":"no-cors"}));if(res.ok||res.type==="opaque"){await c.put(u,res);ok++}else ko++}catch(x){ko++}}));
   src&&src.postMessage({t:"pack",ok,ko,n})}
  await trim();src&&src.postMessage({t:"packdone",ok,ko,n})})())}
 if(d.t==="status"){const src=e.source;e.waitUntil((async()=>{const out={};for(const u of d.urls){out[u]=!!(await caches.match(u,{ignoreSearch:true}))}src&&src.postMessage({t:"status",out})})())}
});
