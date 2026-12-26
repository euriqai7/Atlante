/* Atlante offline: avviso quando manca la rete, pacchetto da scaricare, stato di ciò che è salvato */
(function(){
"use strict";
if(window.__OFF)return;
var MONDI=[["africa","Africa · 100.000 anni fa"],["tebe","Tebe · 1250 a.C."],["roma","Roma · 80 d.C."],["firenze","Firenze · 1490"],["nassau","Nassau · 1717"],["parigi","Parigi · 1789"]];
var CHARS=["animazioni","donna","uomo","eyebrows_female","eyebrows_regular","hair_beard","hair_buns","hair_long","hair_simpleparted"].map(function(n){return "./chars/"+n+".glb"});
var CONF=["./dati/confini-anima.json"];for(var i=0;i<=20;i++)CONF.push("./dati/confini/c"+(i<10?"0":"")+i+".json");for(i=1;i<=35;i++)CONF.push("./dati/confini/m"+(i<10?"0":"")+i+".json");
var LIBS=["https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js","https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/RGBELoader.js","https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/objects/Water.js","https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/utils/SkeletonUtils.js","https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/waternormals.jpg"];
function SF(f,w){return "https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(f)+"?width="+w}
function scripts(){return [].slice.call(document.scripts).map(function(s){return s.getAttribute("src")}).filter(function(s){return s&&!/^https?:/.test(s)}).map(function(s){return "./"+s.replace(/^\.\//,"")})}
function images(){var out=[];document.querySelectorAll("#hub .hb-t").forEach(function(b){var m=(b.style.backgroundImage||"").match(/url\("?([^")]+)"?\)/);if(m)out.push(m[1])});
 if(window.__FEED)out=out.concat(__FEED.imgs());var M=window.__MED||{};Object.keys(M).forEach(function(k){M[k].forEach(function(x){if(x[0]==="i")out.push(SF(x[1],800))})});return out.filter(function(u,i){return out.indexOf(u)===i})}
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
bar.innerHTML='<span><b>Sei offline.</b> L\u2019Atlante funziona lo stesso: schede, fonti, griglia, linea del tempo, arti e Chiedi (in versione offline).</span><button type="button" data-o="info">Cosa funziona</button><button type="button" class="x" aria-label="Chiudi">✕</button>';
document.body.appendChild(bar);
var pn=document.createElement("div");pn.id="off-pn";pn.setAttribute("role","dialog");pn.setAttribute("aria-modal","true");pn.setAttribute("aria-label","Atlante offline");
document.body.appendChild(pn);
function show(on){bar.classList.toggle("on",on)}
var hid=false;
bar.addEventListener("click",function(e){if(e.target.closest(".x")){hid=true;show(false)}if(e.target.closest("[data-o=info]"))open()});
addEventListener("offline",function(){hid=false;show(true)});addEventListener("online",function(){show(false)});
if(!navigator.onLine)setTimeout(function(){show(true)},800);
/* stato */
var sw=null;function ctl(){return navigator.serviceWorker&&navigator.serviceWorker.controller}
function ask(msg){return new Promise(function(res){var c=ctl();if(!c)return res(null);var h=function(ev){if(ev.data&&ev.data.t===msg.t){navigator.serviceWorker.removeEventListener("message",h);res(ev.data)}};navigator.serviceWorker.addEventListener("message",h);c.postMessage(msg);setTimeout(function(){res(null)},8000)})}
function mb(b){return b>1e9?(b/1e9).toFixed(1).replace(".",",")+" GB":Math.round(b/1e6)+" MB"}
async function render(prog){
 var imgs=images(),worlds=MONDI.map(function(m){return "./"+m[0]+".html"});
 var s=await ask({t:"status",urls:["./index.html"].concat(worlds,imgs,CHARS,CONF)}),o=(s&&s.out)||{};
 var cnt=function(a){return a.filter(function(u){return o[u]}).length};
 var est=null;try{est=navigator.storage&&await navigator.storage.estimate()}catch(x){}
 var on=navigator.onLine;
 pn.innerHTML='<div class="bx"><h3>📥 Atlante offline</h3><p class="mut">'+(on?'Sei online. Scarica il pacchetto per usare l\u2019Atlante anche senza rete: in treno, a scuola, in un museo.':'Sei offline. Ecco che cosa è salvato su questo dispositivo.')+'</p><ul>'+
 '<li><span>Atlante, 608 schede con le fonti, griglia, linea del tempo, arti</span><span class="'+(o["./index.html"]?"ok":"no")+'">'+(o["./index.html"]?"✓ pronto":"da salvare")+'</span></li>'+
 '<li><span>Confini storici del globo</span><span class="'+(cnt(CONF)===CONF.length?"ok":"no")+'">'+cnt(CONF)+' / '+CONF.length+'</span></li>'+
 '<li><span>Foto d\u2019epoca e immagini della home</span><span class="'+(cnt(imgs)===imgs.length?"ok":"no")+'">'+cnt(imgs)+' / '+imgs.length+'</span></li>'+
 '<li><span>Personaggi dei mondi 3D</span><span class="'+(cnt(CHARS)===CHARS.length?"ok":"no")+'">'+cnt(CHARS)+' / '+CHARS.length+'</span></li>'+
 MONDI.map(function(m){var k=o["./"+m[0]+".html"];return '<li><span>🎮 '+m[1]+'</span><span class="'+(k?"ok":"no")+'">'+(k?"✓ salvato":"da salvare")+'</span></li>'}).join("")+
 '</ul>'+(est?'<p class="mut">Spazio usato dall\u2019Atlante su questo dispositivo: circa '+mb(est.usage||0)+'.</p>':'')+
 (prog?'<div class="bar"><i style="width:'+prog.p+'%"></i></div><p class="mut" id="off-st">'+prog.t+'</p>':'')+
 '<div class="row">'+(on?'<button type="button" data-o="pack"'+(busy?' disabled':'')+'>'+(busy?'Sto scaricando…':'Scarica tutto per l\u2019offline')+'</button>':'')+'<button type="button" class="sec" data-o="close">Chiudi</button></div>'+
 '<h4>Senza rete funziona</h4><div class="two"><div>Tutte le schede, con fonti e collegamenti</div><div>Griglia, linea del tempo, filtri</div><div>Globo storico: confini, cosmo, viaggi</div><div>Storia delle arti e delle materie</div><div>Chiedi all\u2019Atlante, in versione offline</div><div>I mondi 3D salvati, con i suoni</div><div>Foto d\u2019epoca salvate</div><div>Presentazione e home</div></div>'+
 '<h4>Serve la rete</h4><div class="two no"><div>Assistente AI</div><div>Video d\u2019epoca</div><div>Import da Wikidata e Wikipedia</div><div>Mappe stradali, Street View, Google 3D</div><div>Link alle fonti esterne</div><div>Eventi «da verificare» non ancora scaricati</div></div>'+
 '<p class="mut" style="margin-top:16px">Il pacchetto resta salvato nel browser anche dopo gli aggiornamenti dell\u2019Atlante. Il primo scaricamento può richiedere qualche minuto: i mondi 3D vengono aperti uno alla volta, in sottofondo.</p></div>'}
var busy=false;
function open(){pn.classList.add("on");render();try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(x){}}
function close(){pn.classList.remove("on")}
pn.addEventListener("click",function(e){if(e.target===pn||e.target.closest("[data-o=close]"))close();if(e.target.closest("[data-o=pack]"))pack()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&pn.classList.contains("on"))close()});
function upd(p,t){var b=pn.querySelector(".bar i"),s=pn.querySelector("#off-st");if(b){b.style.width=p+"%";s.textContent=t}else render({p:p,t:t})}
async function pack(){if(busy||!ctl())return;busy=true;render({p:0,t:"Preparo l\u2019elenco…"});
 var urls=["./","./index.html","./crediti.html","./privacy.html","./manifest.webmanifest"].concat(scripts(),CONF,CHARS,LIBS,images(),MONDI.map(function(m){return "./"+m[0]+".html"}));
 urls=urls.filter(function(u,i){return urls.indexOf(u)===i});
 await new Promise(function(res){var h=function(ev){var d=ev.data||{};if(d.t==="pack")upd(Math.round(d.ok/d.n*60),"File salvati: "+d.ok+" di "+d.n+(d.ko?" ("+d.ko+" non raggiungibili)":""));if(d.t==="packdone"){navigator.serviceWorker.removeEventListener("message",h);res()}};navigator.serviceWorker.addEventListener("message",h);ctl().postMessage({t:"pack",urls:urls})});
 /* i mondi 3D caricano modelli e texture mentre si aprono: li apriamo in sottofondo, uno alla volta */
 for(var i=0;i<MONDI.length;i++){upd(60+Math.round(i/MONDI.length*40),"Salvo il mondo 3D: "+MONDI[i][1]+"…");
  await new Promise(function(res){var f=document.createElement("iframe");f.id="off-fr";f.setAttribute("aria-hidden","true");f.tabIndex=-1;f.src=MONDI[i][0]+".html?offline=1";document.body.appendChild(f);
   var done=function(){try{f.remove()}catch(x){}res()};f.onload=function(){setTimeout(done,20000)};setTimeout(done,40000)})}
 busy=false;upd(100,"Fatto. L\u2019Atlante è pronto anche senza rete.");setTimeout(function(){render({p:100,t:"Fatto. L\u2019Atlante è pronto anche senza rete."})},400)}
window.__OFF={open:open};
/* pulsante nella barra della home */
(function wait(n){var top=document.querySelector("#hub .hb-top"),s=top&&top.querySelector(".hb-srch");if(s){var b=document.createElement("button");b.type="button";b.className="hb-srch hb-off";b.title="Atlante offline";b.setAttribute("aria-label","Atlante offline");b.textContent="📥";b.onclick=open;top.insertBefore(b,s)}else if(n<60)setTimeout(function(){wait(n+1)},200)})(0);
/* immagini delle schede non salvate */
document.addEventListener("error",function(e){var t=e.target;if(t&&t.tagName==="IMG"){var f=t.closest(".mdfig");if(f)f.classList.add("off")}},true);
})();
