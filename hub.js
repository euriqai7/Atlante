/* Viaggio Temporale — schermata principale: il globo al centro, le epoche in orbita, le discipline in basso */
(function(){
"use strict";
if(document.getElementById("hub"))return;
var NIGHT="https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-night.jpg",DAY="https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-blue-marble.jpg";
var ERE=[
{k:"or",n:"Origini umane",d:"7 milioni – 300.000 a.C.",ic:"🦴",g:"linear-gradient(135deg,#5b4636,#c9a36b)",pos:"l:2;t:63",go:{sec:"origini"}},
{k:"hs",n:"Homo sapiens",d:"300.000 – 12.000 a.C.",ic:"🦬",g:"linear-gradient(135deg,#6b3a1f,#d9a066)",pos:"l:1;t:41",go:{sec:"origini"}},
{k:"ps",n:"Prime società",d:"12.000 – 3500 a.C.",ic:"🛖",g:"linear-gradient(135deg,#3d5a3a,#c2b280)",pos:"l:13;t:20",go:{y:-7000,sec:"linea"}},
{k:"ca",n:"Civiltà antiche",d:"3500 a.C. – 500 d.C.",ic:"🏛️",g:"linear-gradient(135deg,#8a5a1e,#f3c76a)",pos:"l:40;t:2",go:{y:-500,globe:1}},
{k:"me",n:"Medioevo",d:"500 – 1500",ic:"🏰",g:"linear-gradient(135deg,#334a6b,#a7b8cf)",pos:"r:13;t:20",go:{y:1000,globe:1}},
{k:"mo",n:"Età moderna",d:"1500 – 1800",ic:"⛵",g:"linear-gradient(135deg,#1f3b5c,#e0b36b)",pos:"r:1;t:41",go:{y:1650,globe:1}},
{k:"co",n:"Età contemporanea",d:"1800 – oggi",ic:"🏙️",g:"linear-gradient(135deg,#1b1f4b,#6aa8ff)",pos:"r:2;t:63",go:{y:1950,globe:1}}];
var DIS=[["🎵","Musica",{arte:0}],["📷","Fotografia",{arte:2}],["💃","Danza",{arte:1}],["🎭","Teatro",{arte:4}],["🎬","Cinema",{arte:3}],["🎨","Arte",{arte:6}],["📖","Letteratura",{arte:5}],["🧪","Scienza",{cosmo:1}],["⚙️","Tecnologia",{cosmo:1}]];
var NAV=[["🏠","Home","home"],["📍","Mappa","mappa-storica"],["⏱️","Linea del tempo","linea"],["🏛️","Musei","musei"],["🎮","Esplora 3D","mondi"],["🗂️","Arti","arti"],["🎒","Materie","materie"]];
var MONDI=[["africa","Africa · 100.000 anni fa"],["tebe","Tebe · 1250 a.C."],["roma","Roma · 80"],["firenze","Firenze · 1490"],["nassau","Nassau · 1717"],["parigi","Parigi · 1789"]];
var SF=function(f,w){return "https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(f)+"?width="+(w||900)},FP=function(f){return "https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(f.replace(/ /g,"_"))};
var TL=[
{k:"a",n:"Esplora il Mondo",ic:"🧭",f:"All Gizah Pyramids.jpg",bp:"center 60%",cr:"Le piramidi di Giza, Ricardo Liberato · CC BY-SA 2.0",go:{globe:1},glow:"o"},
{k:"t",n:"Viaggia nel Tempo",ic:"📅",f:"Czech-2013-Prague-Astronomical clock face.jpg",cr:"Godot13 · CC BY-SA 4.0",go:{sec:"linea"},glow:"b"},
{k:"s",n:"Entra nella Storia",ic:"🎮",f:"Golden Hinde, Londres, Inglaterra, 2014-08-11, DD 107.JPG",cr:"Diego Delso · CC BY-SA 4.0",go:{mondi:1},glow:"o"},
{k:"c",n:"Civiltà",ic:"🏛️",f:"Acropolis Parthenon Athens Greece.jpg",cr:"Jebulon · CC0",go:{globe:1,y:-500},glow:"b"},
{k:"m",n:"Musica",ic:"🎵",f:"Caravaggio, Michelangelo Merisi da - The Lute-Player.jpg",cr:"Caravaggio, Il suonatore di liuto · Pubblico dominio",go:{arte:0},glow:"o"},
{k:"f",n:"Fotografia",ic:"📷",f:"Susse Frères Daguerreotype camera 1839.jpg",cr:"Fotocamera per dagherrotipi Susse Frères, 1839 · Pubblico dominio",go:{arte:2},glow:"o"},
{k:"d",n:"Danza",ic:"💃",f:"Edgar Degas - The Ballet Class - Google Art Project.jpg",cr:"Edgar Degas, La lezione di danza · Pubblico dominio",go:{arte:1},glow:"b"},
{k:"k",n:"Cinema",ic:"🎬",f:"Institut Lumière - CINEMATOGRAPHE Camera.jpg",bp:"center 40%",cr:"Cinématographe Lumière all'Institut Lumière di Lione, Victorgrigas · CC BY-SA 4.0",go:{arte:3},glow:"o"},
{k:"r",n:"Arte",ic:"🎨",f:"David 05.jpg",bp:"center 6%",cr:"David di Michelangelo, Korido · CC BY-SA 4.0",go:{arte:6},glow:"b"},
{k:"n",n:"Manoscritti",ic:"📖",f:"Book of Kells ChiRho Folio 34R.png",cr:"Libro di Kells, folio 34r · Pubblico dominio",go:{arte:5},glow:"o"},
{k:"p",n:"Reperti",ic:"🏺",f:"Mask of Tutankhamun in 2025.jpg",cr:"Maschera di Tutankhamon, Dawid Wdowczyk · CC BY 4.0",go:{sec:"musei"},glow:"o"},
{k:"q",n:"Materie",ic:"🎒",f:"\"The School of Athens\" by Raffaello Sanzio da Urbino.jpg",bp:"center 62%",cr:"Raffaello, La scuola di Atene · Pubblico dominio",go:{sec:"materie"},glow:"b"},
{k:"x",n:"Scienza",ic:"⚛️",f:"Galilei telescopes, Museo Galileo, Florence, Inv. 242, 2428, 224088.jpg",cr:"Telescopi di Galileo, Museo Galileo, Zde · CC BY-SA 4.0",go:{cosmo:1},glow:"b"}];
var css2=`
#hub .hb-vw{display:flex;gap:4px;padding:4px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid #2c2c2e;flex:0 0 auto}
#hub .hb-vw button{border:0;background:none;color:#c7cbe0;padding:8px 14px;border-radius:999px;cursor:pointer;font:600 13px Inter,system-ui,sans-serif}
#hub .hb-vw button.on{background:#f5f5f7;color:#000}
#hub.grid .hb-stage,#hub.grid .hb-dock,#hub.grid .hb-note{display:none}
#hub:not(.grid) .hb-grid,#hub:not(.grid) .hb-ttl{display:none}
#hub .hb-ttl{position:relative;z-index:3;text-align:center;margin:4px auto 18px}
#hub .hb-ttl h2{display:inline-flex;align-items:center;gap:14px;margin:0;padding:10px 40px;border-radius:999px;border:2px solid rgba(255,190,110,.75);box-shadow:0 0 30px rgba(255,170,80,.45),inset 0 0 20px rgba(255,170,80,.15);font:700 clamp(28px,4.4vw,56px)/1 Inter,system-ui,sans-serif;letter-spacing:-.03em;color:#fff}
#hub .hb-ttl h2 span{font-size:.9em;filter:drop-shadow(0 0 14px rgba(255,190,110,.9))}
#hub .hb-ttl p{margin:12px 0 0;color:#d2d2d7;font:500 clamp(14px,1.5vw,19px) Inter,system-ui,sans-serif}
#hub .hb-grid{position:relative;z-index:2;max-width:1280px;margin:0 auto;padding:0 24px;display:grid;grid-template-columns:repeat(6,1fr);grid-auto-rows:minmax(120px,15vw);gap:18px;perspective:1400px}
#hub .hb-t{position:relative;border:0;padding:0;border-radius:22px;overflow:hidden;cursor:pointer;color:#fff;background:#0b1430 center/cover no-repeat;font-family:inherit;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}
#hub .hb-t::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(0,0,0,.72) 100%)}
#hub .hb-t.o{box-shadow:0 0 0 2px rgba(255,190,110,.8),0 0 28px rgba(255,160,70,.45),0 18px 40px rgba(0,0,0,.6)}
#hub .hb-t.b{box-shadow:0 0 0 2px rgba(130,190,255,.85),0 0 28px rgba(90,150,255,.45),0 18px 40px rgba(0,0,0,.6)}
#hub .hb-t .lb{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;align-items:center;gap:10px;padding:8px 18px 8px 8px;border-radius:999px;background:rgba(8,12,28,.62);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);white-space:nowrap;font:600 clamp(15px,1.7vw,24px) Inter,system-ui,sans-serif;letter-spacing:-.01em}
#hub .hb-t .lb i{font-style:normal;width:clamp(34px,3vw,46px);aspect-ratio:1;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);font-size:clamp(16px,1.6vw,22px)}
#hub .hb-t.L{transform:rotateY(9deg)}#hub .hb-t.R{transform:rotateY(-9deg)}
#hub .hb-t:hover{transform:translateY(-6px) scale(1.025)}
#hub .hb-t:focus-visible{outline:3px solid #fff;outline-offset:3px}
#hub .hb-gc{grid-column:3/5;grid-row:2/4;position:relative;display:flex;align-items:center;justify-content:center}
#hub .hb-gc .hb-globe,#hub .hb-gc .hb-play{position:absolute;left:50%;top:50%}
#hub .hb-gc .hb-globe{width:min(100%,30vw,400px)}
#hub .hb-gc .hb-ring{position:absolute;left:50%;top:50%;width:min(130%,38vw,520px);height:min(34%,10vw,140px);transform:translate(-50%,-50%) rotate(-8deg);border-radius:50%;border:2px solid rgba(255,190,110,.75);box-shadow:0 0 24px rgba(255,170,80,.6);pointer-events:none}
#hub .hb-gc .hb-ring.b2{width:min(118%,34vw,470px);transform:translate(-50%,-50%) rotate(10deg);border-color:rgba(130,190,255,.75);box-shadow:0 0 24px rgba(90,150,255,.6)}
#hub .hb-cr{position:relative;z-index:3;max-width:1280px;margin:22px auto 0;padding:0 24px;color:#86868b;font-size:12px}
#hub .hb-cr summary{cursor:pointer}#hub .hb-cr a{color:#a1a1a6}
#hub.grid .hb-cr{display:block}#hub:not(.grid) .hb-cr{display:none}
@media (max-width:820px){
#hub .hb-grid{grid-template-columns:1fr 1fr;grid-auto-rows:34vw;gap:12px;padding:0 14px}
#hub .hb-grid .hb-t{grid-column:auto!important;grid-row:auto!important;transform:none!important}
#hub .hb-gc{grid-column:1/-1!important;grid-row:auto!important;height:78vw;order:-1}
#hub .hb-gc .hb-globe,#hub .hb-gc .hb-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)}#hub .hb-gc .hb-globe{width:66vw}#hub .hb-gc .hb-play{width:28vw}
#hub .hb-ttl h2{padding:8px 22px}
#hub .hb-t .lb{font-size:14px;bottom:8px;padding:6px 12px 6px 6px}}
`;
var POS={"a": "1/3;1", "t": "3/5;1", "s": "5/7;1", "c": "1/3;2", "m": "5/7;2", "f": "1/3;3", "d": "5/7;3", "k": "1/3;4", "r": "3/5;4", "n": "5/7;4", "p": "1/3;5", "x": "5/7;5", "q": "3/5;5"};
var css=`
#hub{position:relative;background:radial-gradient(ellipse at 50% 55%,#0b1a3a 0%,#050816 55%,#000 100%);color:#f5f5f7;font-family:Inter,system-ui,sans-serif;overflow:hidden;padding:0 0 40px}
#hub *{box-sizing:border-box}
#hub::before{content:"";position:absolute;inset:0;background-image:radial-gradient(1px 1px at 20% 30%,#fff8,transparent),radial-gradient(1px 1px at 70% 20%,#fff6,transparent),radial-gradient(1.5px 1.5px at 85% 70%,#fff7,transparent),radial-gradient(1px 1px at 35% 80%,#fff5,transparent),radial-gradient(1px 1px at 60% 50%,#fff4,transparent),radial-gradient(1px 1px at 10% 60%,#fff6,transparent);background-size:400px 400px;opacity:.7;pointer-events:none}
#hub .hb-top{position:relative;z-index:3;display:flex;align-items:center;gap:18px;max-width:1280px;margin:0 auto;padding:18px 24px}
#hub .hb-logo{display:flex;align-items:center;gap:12px;font-weight:700;font-size:26px;line-height:1.02;letter-spacing:-.02em;white-space:nowrap}
#hub .hb-logo span:first-child{font-size:38px;filter:drop-shadow(0 0 12px rgba(120,170,255,.7))}
#hub .hb-logo small{display:block;font-weight:400;font-size:24px}
#hub .hb-nav{display:flex;gap:6px;margin:0 auto;flex-wrap:wrap;justify-content:center}
#hub .hb-nav button{background:none;border:0;color:#d2d2d7;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 11px;border-radius:16px;cursor:pointer;font:500 14px Inter,system-ui,sans-serif}
#hub .hb-nav button span{font-size:22px}
#hub .hb-nav button:hover{background:rgba(255,255,255,.06);color:#fff}
#hub .hb-nav button.on{background:rgba(10,132,255,.18);color:#5ac8fa}
#hub .hb-srch{width:52px;height:52px;border-radius:50%;border:1px solid #2c2c2e;background:rgba(0,0,0,.4);color:#fff;font-size:20px;cursor:pointer;flex:0 0 auto}
#hub .hb-stage{position:relative;z-index:2;max-width:1280px;height:min(62vw,640px);margin:0 auto}
#hub .hb-orb{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#hub .hb-globe{position:absolute;left:50%;top:52%;width:min(36vw,440px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:url(${DAY}) 0 0/200% 100% repeat-x #04122e;filter:saturate(1.25) brightness(.95);box-shadow:inset -40px -30px 80px rgba(0,0,0,.85),inset 18px 12px 50px rgba(120,180,255,.25),0 0 60px rgba(70,140,255,.55),0 0 140px rgba(150,80,255,.25);animation:hbspin 90s linear infinite}
#hub .hb-globe::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:2px solid rgba(140,190,255,.55);box-shadow:0 0 24px rgba(120,170,255,.6)}
@keyframes hbspin{from{background-position:0 0}to{background-position:-200% 0}}
#hub .hb-play{position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);width:min(14vw,170px);aspect-ratio:1;border-radius:50%;border:0;cursor:pointer;color:#fff;background:radial-gradient(circle,rgba(10,20,50,.75) 58%,transparent 60%),conic-gradient(from 0deg,#ffd27a,#ff8a5c,#c77dff,#6ab8ff,#ffd27a);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font:600 clamp(13px,1.4vw,18px)/1.15 Inter,system-ui,sans-serif;box-shadow:0 0 40px rgba(199,125,255,.5);transition:transform .3s}
#hub .hb-play:hover{transform:translate(-50%,-50%) scale(1.06)}
#hub .hb-play b{font-size:clamp(26px,3vw,40px);line-height:1}
#hub .hb-era{position:absolute;display:flex;align-items:center;gap:12px;width:min(25vw,300px);padding:8px 14px 8px 8px;border-radius:18px;background:rgba(20,28,52,.55);border:1px solid rgba(160,190,255,.35);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 10px 40px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.12);cursor:pointer;color:#fff;text-align:left;font-family:inherit;animation:hbbob 6s ease-in-out infinite;transition:border-color .3s,transform .3s}
#hub .hb-era:hover{border-color:#8fc1ff;transform:translateY(-4px) scale(1.02)}
#hub .hb-era .th{flex:0 0 auto;width:min(7vw,92px);aspect-ratio:1.15;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:clamp(26px,3vw,40px);box-shadow:inset 0 0 20px rgba(0,0,0,.35)}
#hub .hb-era b{display:block;font-size:clamp(14px,1.6vw,22px);font-weight:600;letter-spacing:-.01em}
#hub .hb-era small{display:block;font-size:clamp(11px,1.15vw,15px);color:#c7cbe0;margin-top:2px}
@keyframes hbbob{0%,100%{translate:0 0}50%{translate:0 -6px}}
#hub .hb-dock{position:relative;z-index:3;display:flex;gap:6px;justify-content:center;max-width:1000px;margin:10px auto 0;padding:10px;border-radius:24px;background:rgba(20,22,40,.6);border:1px solid rgba(170,140,255,.4);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 0 30px rgba(150,100,255,.35),inset 0 1px 0 rgba(255,255,255,.1);overflow-x:auto;scrollbar-width:none}
#hub .hb-dock button{flex:0 0 auto;min-width:96px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 10px;border-radius:16px;border:1px solid transparent;background:rgba(255,255,255,.03);color:#f5f5f7;cursor:pointer;font:500 15px Inter,system-ui,sans-serif;transition:background .2s,border-color .2s,transform .2s}
#hub .hb-dock button span{font-size:30px}
#hub .hb-dock button:hover{background:rgba(255,255,255,.08);border-color:rgba(170,140,255,.5);transform:translateY(-3px)}
#hub .hb-menu{position:absolute;z-index:5;background:rgba(14,16,30,.96);border:1px solid #2c2c2e;border-radius:18px;padding:8px;box-shadow:0 20px 50px rgba(0,0,0,.6);display:none}
#hub .hb-menu a{display:block;color:#f5f5f7;text-decoration:none;padding:10px 14px;border-radius:12px;font-size:15px}
#hub .hb-menu a:hover{background:#1d1d1f}
#hub .hb-note{position:relative;z-index:3;text-align:center;color:#86868b;font-size:12px;margin-top:14px}
body.hb-on #dock,body.hb-on #wdx-btn{opacity:0!important;pointer-events:none!important;transition:opacity .4s}
@media (max-width:820px){
#hub .hb-top{flex-wrap:wrap;gap:10px;padding:14px}#hub .hb-logo{font-size:20px}#hub .hb-logo small{font-size:18px}#hub .hb-logo span:first-child{font-size:30px}
#hub .hb-nav{order:3;width:100%;flex-wrap:nowrap;overflow-x:auto;justify-content:flex-start;scrollbar-width:none}#hub .hb-nav button{flex:0 0 auto;padding:8px 10px;font-size:12px}
#hub .hb-srch{margin-left:auto}
#hub .hb-stage{height:auto;display:flex;flex-direction:column;align-items:center;padding-top:10px}
#hub .hb-orb{display:none}
#hub .hb-globe,#hub .hb-play{position:relative;left:auto;top:auto;transform:none}
#hub .hb-globe{width:78vw;max-width:340px}
#hub .hb-play{position:absolute;top:calc(10px + min(39vw,170px));left:50%;transform:translate(-50%,-50%);width:30vw;max-width:130px}
#hub .hb-play:hover{transform:translate(-50%,-50%)}
#hub .hb-eras{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;padding:18px 14px 0}
#hub .hb-era{position:relative;width:auto;left:auto!important;right:auto!important;top:auto!important;animation:none}
#hub .hb-era .th{width:56px}
#hub .hb-dock{justify-content:flex-start;margin:14px 12px 0}
#hub .hb-dock button{min-width:78px;font-size:13px}#hub .hb-dock button span{font-size:24px}}
@media (prefers-reduced-motion:reduce){#hub .hb-globe,#hub .hb-era{animation:none}}
`;
var st=document.createElement("style");st.textContent=css+css2;document.head.appendChild(st);
var H=document.createElement("section");H.id="hub";H.setAttribute("aria-label","Viaggio Temporale");
function pos(p){var o={};p.split(";").forEach(function(x){var a=x.split(":");o[a[0]]=a[1]});return (o.l!=null?"left:"+o.l+"%;":"")+(o.r!=null?"right:"+o.r+"%;":"")+"top:"+o.t+"%"}
H.innerHTML='<div class="hb-top"><div class="hb-logo"><span aria-hidden="true">⏳</span><div>Viaggio<small>Temporale</small></div></div><nav class="hb-nav" aria-label="Sezioni principali">'+
 NAV.map(function(n,i){return '<button type="button" data-go="'+n[2]+'"'+(i?'':' class="on"')+'><span aria-hidden="true">'+n[0]+'</span>'+n[1]+'</button>'}).join("")+'</nav><div class="hb-vw" role="group" aria-label="Vista"><button type="button" data-v="grid">▦ Griglia</button><button type="button" data-v="orb">◎ Orbita</button></div><button type="button" class="hb-srch" aria-label="Cerca">🔍</button></div>'+
 '<div class="hb-menu" role="menu">'+MONDI.map(function(m){return '<a role="menuitem" href="'+m[0]+'.html">🎮 '+m[1]+'</a>'}).join("")+'</div>'+
 '<div class="hb-ttl"><h2><span aria-hidden="true">⏳</span>Viaggio Temporale</h2><p>Esplora · Vivi · Impara la storia dell\u2019umanità</p></div><div class="hb-grid"></div>'+
 '<div class="hb-stage"><svg class="hb-orb" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="hbg" x1="0" x2="1"><stop offset="0" stop-color="#6ab8ff"/><stop offset=".5" stop-color="#c77dff"/><stop offset="1" stop-color="#6ab8ff"/></linearGradient><filter id="hbf"><feGaussianBlur stdDeviation="3"/></filter></defs>'+
 '<ellipse cx="500" cy="560" rx="440" ry="360" fill="none" stroke="url(#hbg)" stroke-width="5" opacity=".5" filter="url(#hbf)"/><ellipse cx="500" cy="560" rx="440" ry="360" fill="none" stroke="url(#hbg)" stroke-width="2"/>'+
 '<ellipse cx="500" cy="760" rx="470" ry="70" fill="none" stroke="url(#hbg)" stroke-width="2" opacity=".8"/>'+
 [[140,345],[60,560],[95,730],[500,200],[860,345],[940,560],[905,730],[500,830]].map(function(c){return '<circle cx="'+c[0]+'" cy="'+c[1]+'" r="7" fill="#9fd0ff" filter="url(#hbf)"/><circle cx="'+c[0]+'" cy="'+c[1]+'" r="4" fill="#e8f4ff"/>'}).join("")+'</svg>'+
 '<div class="hb-globe" role="img" aria-label="La Terra"></div><button type="button" class="hb-play"><b aria-hidden="true">▶</b>Entra<br>nel tempo</button>'+
 '<div class="hb-eras">'+ERE.map(function(e,i){return '<button type="button" class="hb-era" data-e="'+i+'" style="'+pos(e.pos)+';animation-delay:-'+(i*.8)+'s"><span class="th" style="background:'+e.g+'" aria-hidden="true">'+e.ic+'</span><span><b>'+e.n+'</b><small>'+e.d+'</small></span></button>'}).join("")+'</div></div>'+
 '<div class="hb-dock" role="toolbar" aria-label="Discipline">'+DIS.map(function(d,i){return '<button type="button" data-d="'+i+'"><span aria-hidden="true">'+d[0]+'</span>'+d[1]+'</button>'}).join("")+'</div>'+
 '<details class="hb-cr"><summary>Crediti delle immagini</summary><p>'+TL.map(function(x){return x.n+': <a href="'+FP(x.f)+'" target="_blank" rel="noopener">'+x.cr+'</a>'}).join(' · ')+'. Tutte da Wikimedia Commons, con licenza libera o di pubblico dominio.</p></details>'+
 '<p class="hb-note">Tocca un\u2019epoca per entrarci, una disciplina per la sua storia. Ogni fatto con le sue fonti.</p>';
var hdr=document.querySelector("header.top");if(!hdr)return;hdr.parentNode.insertBefore(H,hdr);
var menu=H.querySelector(".hb-menu");
new IntersectionObserver(function(es){document.body.classList.toggle("hb-on",es[0].isIntersecting)},{threshold:.25}).observe(H);
function to(id){var el=id==="home"?H:document.getElementById(id);if(el)scrollTo({top:el.getBoundingClientRect().top+scrollY-(id==="home"?0:60),behavior:"smooth"})}
function globe(y,mode,play){try{if(y!=null&&window.__ATLX)__ATLX.setY(y)}catch(e){}if(!window.__GX)return;__GX.open();setTimeout(function(){if(mode){var b=document.querySelector('#gx-md [data-m="'+mode+'"]');if(b)b.click()}if(play){var p=document.getElementById("gx-pl");if(p&&p.textContent.indexOf("▶")>=0)p.click()}},900)}
H.querySelector(".hb-nav").addEventListener("click",function(e){var b=e.target.closest("[data-go]");if(!b)return;var g=b.dataset.go;
 if(g==="mondi"){var r=b.getBoundingClientRect(),hr=H.getBoundingClientRect();menu.style.left=Math.max(8,r.left-hr.left-40)+"px";menu.style.top=(r.bottom-hr.top+6)+"px";menu.style.display=menu.style.display==="block"?"none":"block";return}
 menu.style.display="none";to(g)});
document.addEventListener("click",function(e){if(!e.target.closest(".hb-menu")&&!e.target.closest('[data-go="mondi"]'))menu.style.display="none"});
H.querySelector(".hb-srch").onclick=function(){var f=document.getElementById("fnav");if(f){f.click();setTimeout(function(){var q=document.getElementById("fq");if(q)q.focus()},300)}};
H.querySelector(".hb-play").onclick=function(){globe(-3500,"confini",true)};
H.querySelector(".hb-eras").addEventListener("click",function(e){var b=e.target.closest("[data-e]");if(!b)return;var g=ERE[+b.dataset.e].go;
 if(g.globe)return globe(g.y,"confini");try{if(g.y!=null&&window.__ATLX)__ATLX.setY(g.y)}catch(x){}to(g.sec)});
H.querySelector(".hb-dock").addEventListener("click",function(e){var b=e.target.closest("[data-d]");if(!b)return;var g=DIS[+b.dataset.d][2];
 if(g.cosmo)return globe(null,"cosmo");to("arti");if(window.__ARTI)__ARTI.show(g.arte)});
var grid=H.querySelector(".hb-grid"),gc='<div class="hb-gc"><div class="hb-ring" aria-hidden="true"></div><div class="hb-ring b2" aria-hidden="true"></div><div class="hb-globe g2" role="img" aria-label="La Terra"></div><button type="button" class="hb-play g2"><b aria-hidden="true">▶</b>Entra<br>nel tempo</button></div>';
grid.innerHTML=TL.map(function(x){var q=POS[x.k].split(";"),side=q[0]==="1/3"?" L":q[0]==="5/7"?" R":"";return '<button type="button" class="hb-t '+x.glow+side+'" data-t="'+x.k+'" style="grid-column:'+q[0]+';grid-row:'+q[1]+';background-image:url(&quot;'+SF(x.f)+'&quot;);background-position:'+(x.bp||'center')+'"><span class="lb"><i aria-hidden="true">'+x.ic+'</i>'+x.n+'</span></button>'}).join("")+gc;
grid.querySelector(".hb-play.g2").onclick=function(){globe(-3500,"confini",true)};
grid.addEventListener("click",function(e){var b=e.target.closest("[data-t]");if(!b)return;var x=TL.filter(function(z){return z.k===b.dataset.t})[0],g=x.go;
 if(g.mondi){var r=b.getBoundingClientRect(),hr=H.getBoundingClientRect();menu.style.left=Math.max(8,Math.min(r.left-hr.left+20,hr.width-260))+"px";menu.style.top=(r.bottom-hr.top-20)+"px";menu.style.display="block";e.stopPropagation();return}
 if(g.globe)return globe(g.y==null?null:g.y,"confini");if(g.cosmo)return globe(null,"cosmo");if(g.sec)return to(g.sec);to("arti");if(window.__ARTI)__ARTI.show(g.arte)});
function setV(v){H.classList.toggle("grid",v==="grid");H.querySelectorAll(".hb-vw button").forEach(function(b){b.classList.toggle("on",b.dataset.v===v);b.setAttribute("aria-pressed",b.dataset.v===v)});try{localStorage.setItem("vt-vista",v)}catch(e){}}
H.querySelector(".hb-vw").addEventListener("click",function(e){var b=e.target.closest("[data-v]");if(b)setV(b.dataset.v)});
var sv="grid";try{sv=localStorage.getItem("vt-vista")||"grid"}catch(e){}setV(sv);
})();
