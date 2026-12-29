/* Atlante offline: avviso quando manca la rete, pacchetto da scaricare, stato di ciò che è salvato */
(function(){
"use strict";
if(window.__OFF)return;
var MEDIA="atlante-media-2",DATI="atlante-dati-1",FP="https://commons.wikimedia.org/wiki/Special:FilePath/",L=null;
/* elenco preparato a ogni pubblicazione: dati storici e tutte le immagini usate dall'app */
function lista(){return L?Promise.resolve(L):fetch("dati/offline.json").then(function(r){return r.json()}).then(function(j){return L=j})}
function chiave(n){return new URL(FP+encodeURIComponent(n)).href}
var css=`
#off-bar{position:fixed;left:50%;top:12px;transform:translate(-50%,-140%);z-index:2147483100;max-width:min(680px,94vw);background:rgba(28,28,30,.96);color:#f5f5f7;border:1px solid #3a3a3c;border-radius:18px;padding:10px 14px 10px 16px;font:500 14px/1.4 Inter,system-ui,sans-serif;display:flex;gap:12px;align-items:center;box-shadow:0 14px 40px rgba(0,0,0,.6);transition:transform .45s cubic-bezier(.2,.8,.2,1)}
#off-bar.on{transform:translate(-50%,0)}
#off-bar b{color:#ffd60a}#off-bar button{flex:0 0 auto;border:0;border-radius:999px;padding:7px 12px;background:#0071e3;color:#fff;font:600 13px Inter,system-ui,sans-serif;cursor:pointer}
#off-bar .x{background:#2c2c2e}
#off-pn{position:fixed;inset:0;z-index:2147483050;background:rgba(0,0,0,.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:none;align-items:center;justify-content:center;padding:16px}
#off-pn.on{display:flex}
#off-pn .bx{width:min(620px,100%);max-height:92vh;overflow:auto;background:#0b0b0d;border:1px solid #2c2c2e;border-radius:26px;padding:26px 24px;color:#f5f5f7;font:15px/1.5 Inter,system-ui,sans-serif}
#off-pn h3{margin:0 0 6px;font-size:28px;letter-spacing:-.02em}
#off-pn .mut{color:#86868b;font-size:14px;margin:0 0 16px}
#off-pn ul{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:8px}
#off-pn li{display:flex;justify-content:space-between;gap:12px;padding:10px 14px;border-radius:14px;background:#151517;border:1px solid #232326}
#off-pn li span:last-child{white-space:nowrap;font-weight:600}
#off-pn .ok{color:#30d158}#off-pn .no{color:#ff9f0a}#off-pn .na{color:#86868b}
#off-pn .bar{height:8px;border-radius:99px;background:#1d1d1f;overflow:hidden;margin:10px 0 6px}
#off-pn .bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#30d158,#64d2ff);transition:width .3s}
#off-pn .row{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}
#off-pn .row button{border:0;border-radius:999px;padding:11px 18px;font:600 15px Inter,system-ui,sans-serif;cursor:pointer;background:#0071e3;color:#fff}
#off-pn .row button.sec{background:#1d1d1f;color:#f5f5f7;border:1px solid #2c2c2e}
#off-pn .row button:disabled{opacity:.5;cursor:default}
#off-pn h4{margin:18px 0 8px;font-size:16px}
#off-pn .two{display:grid;grid-template-columns:1fr 1fr;gap:6px 16px;font-size:14px;color:#c7c7cc}
#off-pn .two div::before{content:"✓ ";color:#30d158}#off-pn .two.no div::before{content:"✕ ";color:#ff453a}
#off-fr{position:fixed;left:-9999px;top:0;width:640px;height:400px;border:0;opacity:0;pointer-events:none}
.mdfig.off img{display:none}.mdfig.off::before{content:"🖼️ Immagine non salvata: torna online per vederla";display:block;padding:40px 14px;text-align:center;color:#86868b;font-size:13px;background:#111}
.mdfig .offv{padding:36px 14px;text-align:center;color:#86868b;font-size:13px;background:#000}
@media (max-width:560px){#off-pn .two{grid-template-columns:1fr}}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var bar=document.createElement("div");bar.id="off-bar";bar.setAttribute("role","status");
bar.innerHTML='<span><b>Sei offline.</b> L\u2019Atlante funziona lo stesso: schede, storie, fonti, globo e giochi.</span><button type="button" data-o="info">Cosa funziona</button><button type="button" class="x" aria-label="Chiudi">✕</button>';
document.body.appendChild(bar);
var pn=document.createElement("div");pn.id="off-pn";pn.setAttribute("role","dialog");pn.setAttribute("aria-modal","true");pn.setAttribute("aria-label","Atlante offline");
document.body.appendChild(pn);
function show(on){bar.classList.toggle("on",on)}
var hid=false;
bar.addEventListener("click",function(e){if(e.target.closest(".x")){hid=true;show(false)}if(e.target.closest("[data-o=info]"))open()});
addEventListener("offline",function(){hid=false;show(true)});addEventListener("online",function(){show(false)});
/* il browser a volte dice "offline" solo per un attimo, all'avvio: si ricontrolla */
if(!navigator.onLine)setTimeout(function(){if(!navigator.onLine)show(true)},2500);
/* stato: si legge direttamente quello che e' salvato */
async function salvati(cn){try{return new Set((await(await caches.open(cn)).keys()).map(function(r){return r.url}))}catch(x){return new Set()}}
function mb(b){return b>1e9?(b/1e9).toFixed(1).replace(".",",")+" GB":Math.round(b/1e6)+" MB"}
async function render(prog){
 var j=await lista().catch(function(){return null}),M=await salvati(MEDIA),D=await salvati(DATI),on=navigator.onLine;
 var nd=j?j.dati.filter(function(u){return D.has(new URL(u,document.baseURI).href)}).length:0,ni=j?j.img.filter(function(n){return M.has(chiave(n))}).length:0;
 var core=!!(await caches.match("./index.html").catch(function(){}));
 var est=null;try{est=navigator.storage&&await navigator.storage.estimate()}catch(x){}
 var n=window.__ATL?__ATL.E.filter(function(e){return!e.hid}).length:"",st=window.__STORIE?__STORIE.L.length:"";
 var ri=function(t,ok,v){return'<li style="display:flex;gap:12px;box-sizing:border-box"><span style="flex:1;min-width:0">'+t+'</span><span style="flex:none;width:auto;min-width:0;white-space:nowrap;text-align:right" class="'+(ok?"ok":"no")+'">'+v+'</span></li>'};
 var tutto=j&&nd===j.dati.length&&ni>=j.img.length*.97;
 pn.innerHTML='<div class="bx"><h3>Atlante offline</h3><p class="mut">'+(on?(tutto&&core?'È tutto salvato: puoi usare l\u2019Atlante anche senza rete.':'Scarica l\u2019Atlante intero e usalo senza rete: in treno, a scuola, in un museo.'):'Sei senza rete. Ecco che cosa è salvato su questo dispositivo.')+'</p><ul>'+
 ri(n+' schede e '+st+' storie, con perché, fonti e lezioni',core,core?'\u2713 pronto':'da salvare')+
 (j?ri('Confini storici del globo',nd===j.dati.length,nd+' / '+j.dati.length)+ri('Immagini di schede, storie, misteri e giochi',ni>=j.img.length*.97,ni+' / '+j.img.length):'')+
 '</ul>'+(est&&est.usage?'<p class="mut">Spazio usato su questo dispositivo: circa '+mb(est.usage)+'.</p>':'')+
 (prog||busy?'<div class="bar"><i style="width:'+(prog?prog.p:0)+'%"></i></div><p class="mut" id="off-st" role="status">'+(prog?prog.t:'')+'</p>':'')+
 '<div class="row">'+(on?(busy?'<button type="button" data-o="stop">Ferma</button>':'<button type="button" data-o="pack">'+(tutto?'Controlla e aggiorna':ni?'Riprendi il download':'Scarica tutto')+'</button>'):'')+'<button type="button" class="sec" data-o="close">Chiudi</button></div>'+
 (on&&!tutto&&!busy?'<p class="mut" style="margin-top:12px">Meglio con il Wi-Fi: le immagini pesano circa 100 MB. Puoi fermarti e riprendere quando vuoi. Su iPhone aggiungi prima l\u2019Atlante alla schermata Home, altrimenti Safari può cancellare i dati dopo qualche giorno.</p>':'')+
 '<h4>Senza rete funziona</h4><div class="two"><div>Tutte le schede, i perché e le fonti</div><div>Storie, continenti, lezioni</div><div>Globo, confini e linea del tempo</div><div>Misteri, luci e ombre, giochi</div><div>Ricerca e Chiedi, in versione offline</div><div>Immagini del pacchetto</div></div>'+
 '<h4>Serve la rete</h4><div class="two no"><div>Assistente AI</div><div>Video</div><div>Mappe stradali e Google 3D</div><div>Aprire le fonti esterne</div><div>Altre foto dai musei</div><div>Notizie aggiornate</div></div></div>'}
var busy=false,stop=false;
function open(){pn.classList.add("on");render();try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(x){}}
function close(){pn.classList.remove("on")}
pn.addEventListener("click",function(e){if(e.target===pn||e.target.closest("[data-o=close]"))close();if(e.target.closest("[data-o=pack]"))pack();if(e.target.closest("[data-o=stop]"))stop=true});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&pn.classList.contains("on"))close()});
function upd(p,t){var b=pn.querySelector(".bar i"),s=pn.querySelector("#off-st");if(b&&s){b.style.width=p+"%";s.textContent=t}}
function aspetta(ms){return new Promise(function(r){setTimeout(r,ms)})}
/* se il server chiede di rallentare (429) si aspetta e si riprova */
async function prendi(u,o){for(var k=0;k<5;k++){if(stop)throw 0;try{var r=await fetch(u,o);if(r.ok)return r;if(r.status!==429&&r.status<500)throw 0;await aspetta(1500*Math.pow(2,k))}catch(x){if(x===0||k>2)throw 0;await aspetta(900)}}throw 0}
async function coda(a,n,f){var i=0;await Promise.all(Array.from({length:n},async function(){while(i<a.length&&!stop){var x=a[i++];await f(x)}}))}
async function pack(){if(busy||!window.caches)return;busy=true;stop=false;await render({p:0,t:"Preparo l\u2019elenco…"});
 var ko=[],pieno=false;try{
 L=null;var j=await lista(),D=await caches.open(DATI),M=await caches.open(MEDIA),sd=await salvati(DATI),sm=await salvati(MEDIA);
 var d=j.dati.filter(function(u){return!sd.has(new URL(u,document.baseURI).href)}),im=j.img.filter(function(n){return!sm.has(chiave(n))}),tot=j.dati.length+j.img.length,ok=tot-d.length-im.length;
 var passo=function(){ok++;upd(Math.round(ok/tot*100),"Salvati "+ok+" di "+tot)};
 var salva=async function(c,k,r){try{await c.put(k,r)}catch(x){if(x&&x.name==="QuotaExceededError"){pieno=true;stop=true}throw x}};
 await coda(d,4,async function(u){try{var a=new URL(u,document.baseURI).href;await salva(D,a,await prendi(a));passo()}catch(x){ko.push(u)}});
 /* Commons dice dove sta la miniatura; quella si puo' salvare a peso reale */
 var g=[];for(var i=0;i<im.length;i+=40)g.push(im.slice(i,i+40));
 await coda(g,1,async function(b){var mp={};try{var q=await(await prendi("https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&redirects=1&prop=imageinfo&iiprop=url&iiurlwidth=500&titles="+encodeURIComponent(b.map(function(n){return"File:"+n}).join("|")))).json(),T={};
   q.query.pages.forEach(function(p){if(p.imageinfo)T[p.title]=p.imageinfo[0].thumburl||p.imageinfo[0].url});var A={};(q.query.normalized||[]).concat(q.query.redirects||[]).forEach(function(x){A[x.from]=x.to});
   b.forEach(function(n){var t="File:"+n;for(var z=0;z<3&&!T[t]&&A[t];z++)t=A[t];mp[n]=T[t]})}catch(x){}
  await coda(b,4,async function(n){if(!mp[n]){ko.push(n);return}try{await salva(M,chiave(n),await prendi(mp[n],{credentials:"omit"}));passo()}catch(x){ko.push(n)}})});
 }catch(x){ko.push("elenco")}
 var fermo=stop;busy=false;window.__OFF.ko=ko;
 await render({p:100,t:pieno?"Lo spazio sul dispositivo è finito. Quello che è già salvato resta.":fermo?"Fermato. Puoi riprendere quando vuoi.":ko.length?"Finito. "+ko.length+" file non raggiungibili: riprova più tardi.":"Fatto. L\u2019Atlante è pronto anche senza rete."})}
window.__OFF={open:open};
/* pulsante nella barra della home */
(function wait(n){var top=document.querySelector("#hub .hb-top"),s=top&&top.querySelector(".hb-srch");if(s){var b=document.createElement("button");b.type="button";b.className="hb-srch hb-off";b.title="Atlante offline";b.setAttribute("aria-label","Atlante offline");b.textContent="📥";b.onclick=open;top.insertBefore(b,s)}else if(n<60)setTimeout(function(){wait(n+1)},200)})(0);
/* immagini delle schede non salvate */
document.addEventListener("error",function(e){var t=e.target;if(t&&t.tagName==="IMG"){var f=t.closest(".mdfig");if(f)f.classList.add("off")}},true);
})();
