const V="atlante-v281";
const DATI="atlante-dati-1";    // confini storici: restano dopo un aggiornamento
const MEDIA="atlante-media-2";  // immagini del pacchetto offline: restano dopo un aggiornamento
const VISTE="atlante-viste-1";  // immagini e modelli visti navigando: poche, le ultime
const LOCALI=/*LISTA*/["./", "./index.html", "./manifest.webmanifest", "./favicon.png", "./crediti.html", "./privacy.html", "./insegnanti.html", "./config.js", "./wikidata.js?v=5", "./globo.js?v=28", "./arti.js?v=2", "./materie.js?v=4", "./xdr.js?v=45", "./hub.js?v=9", "./storie.js?v=33", "./perche.js?v=37", "./verso2030.js?v=2", "./trova.js?v=4", "./feed.js?v=50", "./scuola.js?v=19", "./lezione.js?v=7", "./museo.js?v=5", "./anima.js?v=14", "./notizie.js?v=5", "./aperte.js?v=2", "./giostra.js?v=3", "./viste.js?v=3", "./portale.js?v=19", "./ombre.js?v=7", "./misteri.js?v=8", "./vero.js?v=9", "./volta.js?v=4", "./cervello.js?v=13", "./fili.js?v=12", "./rete.js?v=12", "./domino.js?v=2", "./visite.js?v=4", "./ancora.js?v=4", "./continenti.js?v=11", "./inizia.js?v=5", "./scheda.js?v=7", "./profondo.js?v=2", "./offline.js?v=27", "./fonts/OFL-fraunces.txt", "./fonts/OFL-inter.txt", "./fonts/OFL-orbitron.txt", "./fonts/OFL-playfair.txt", "./fonts/OFL-space-grotesk.txt", "./fonts/fonts.css", "./fonts/fraunces.woff", "./fonts/inter-italic.woff", "./fonts/inter.woff", "./fonts/orbitron.woff", "./fonts/playfair-italic.woff", "./fonts/playfair.woff", "./fonts/space-grotesk.woff", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png"]/*FINE*/;
const CDN=["https://cdnjs.cloudflare.com/ajax/libs/d3/3.5.17/d3.min.js","https://cdnjs.cloudflare.com/ajax/libs/topojson/1.6.9/topojson.min.js",
"https://cdnjs.cloudflare.com/ajax/libs/datamaps/0.5.9/datamaps.world.min.js","https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
"https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-blue-marble.jpg","https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-night.jpg","https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-topology.png"];
const LIB=/(^|\.)(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net)$/,EXT=/(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com|dl\.polyhaven\.org|upload\.wikimedia\.org|thumb\.wikimedia\.org)$/;
const MAXVISTE=80;
/* le librerie si chiedono in CORS: cosi' il globo puo' usarle anche senza rete */
const lib=u=>fetch(new Request(u,{mode:"cors",credentials:"omit"}));
/* una risposta arrivata dopo un rinvio non si puo' usare per aprire una pagina: la si ricopia */
const pulita=async r=>r.redirected?new Response(await r.blob(),{status:200,headers:{"Content-Type":r.headers.get("Content-Type")||"text/html; charset=utf-8"}}):r;
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(async c=>{
 const ko=[];await Promise.all(LOCALI.map(u=>fetch(new Request(u,{cache:"reload"})).then(async r=>{if(!r.ok)throw 0;return c.put(u,await pulita(r))}).catch(()=>ko.push(u))));
 await Promise.all(CDN.map(async u=>{const old=await caches.match(u);if(old&&old.type!=="opaque")return c.put(u,old);return lib(u).then(r=>r.ok&&c.put(u,r)).catch(()=>{})}));
 if(ko.length)throw new Error("file non salvati: "+ko.join(", ")) // aggiornamento a meta': resta la versione di prima, che funziona
}).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^atlante-/.test(k)&&![V,DATI,MEDIA,VISTE].includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function put(cn,req,res){if(res&&(res.ok||res.type==="opaque")){const cp=res.clone();caches.open(cn).then(c=>c.put(req,cp).then(()=>cn===VISTE&&trim(c))).catch(()=>{})}return res}
async function trim(c){const k=await c.keys();for(let i=0;i<k.length-MAXVISTE;i++)await c.delete(k[i])}
const netFirst=(r,cn)=>fetch(r).then(res=>{if(!res.ok)throw 0;return put(cn,r,res)}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||Response.error()));
const senza=u=>{const x=new URL(u);x.search="";return x.href};
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url),own=u.origin===location.origin;
 // archivi PMTiles e video: richieste a intervalli (Range), niente cache
 if(/\.pmtiles$/.test(u.pathname)||r.headers.has("range")||/\.(webm|ogv|mp4)$/i.test(u.pathname))return;
 // pagine: prima la rete, poi la copia salvata
 if(r.mode==="navigate"){
  const home=/^\/(index\.html)?$/.test(u.pathname);
  e.respondWith(fetch(r).catch(async()=>{const c=await caches.open(V);return(!home&&(await c.match(r,{ignoreSearch:true})||await c.match("."+u.pathname.replace(/\/$/,"")+".html")))||await c.match("./index.html")||Response.error()}));return}
 if(own&&/^\/api\//.test(u.pathname))return;
 // dati e impostazioni: prima la rete, cosi' gli aggiornamenti arrivano subito
 if(own&&/config\.js$/.test(u.pathname)){e.respondWith(netFirst(r,V));return}
 if(own&&/\/dati\//.test(u.pathname)){e.respondWith(netFirst(r,DATI));return}
 // file del sito: prima la copia esatta, poi la rete, poi una versione vicina
 if(own){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>put(V,r,res)).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||Response.error()))));return}
 // immagini di Wikimedia Commons: vista da poco, rete, pacchetto offline (una sola misura per tutte)
 if(u.host==="commons.wikimedia.org"&&/Special:FilePath/.test(u.pathname)){
  e.respondWith((async()=>{const pk=async()=>(await caches.open(MEDIA)).match(senza(r.url)),v=await(await caches.open(VISTE)).match(r);if(v)return v;
   if(!self.navigator.onLine){const p=await pk();if(p)return p}
   try{return put(VISTE,r,await fetch(r))}catch(x){return await pk()||await caches.match(r,{ignoreSearch:true})||Response.error()}})());return}
 if(u.host==="api.polyhaven.com"){e.respondWith(netFirst(r,VISTE));return}
 if(LIB.test(u.host)){e.respondWith(caches.match(r.url).then(h=>h||lib(r.url).then(res=>put(V,r.url,res)).catch(()=>fetch(r))));return}
 if(EXT.test(u.host)){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>put(VISTE,r,res))))}
});
