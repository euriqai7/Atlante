/* Atlante – prologo cinematografico (nero assoluto, titolo grande, globo che si accende con lo scorrimento) */
(function(){
"use strict";
if(document.getElementById("xdr"))return;
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
var css=`
#xdr{background:#000;color:#f5f5f7;position:relative;font-family:Inter,system-ui,sans-serif}
#xdr *{box-sizing:border-box}
#xdr .xs-stage{height:330vh;position:relative}
#xdr .xs-sticky{position:sticky;top:0;height:100vh;overflow:hidden;background:#000}
#xdr canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#xdr .xs-head{position:absolute;left:0;right:0;top:13vh;text-align:center;padding:0 20px;will-change:transform,opacity,filter;pointer-events:none}
#xdr .xs-eye{font-size:clamp(15px,1.6vw,21px);font-weight:600;letter-spacing:.01em;color:#f5f5f7;margin:0 0 12px}
#xdr h1,#xdr h2,#xdr h3{font-family:Inter,system-ui,sans-serif!important}
#xdr h1{font-weight:700;font-size:clamp(40px,7.4vw,96px);line-height:1.04;letter-spacing:-.035em;margin:0;color:#f5f5f7}
#xdr h1 em{font-style:normal;background:linear-gradient(90deg,#ffd27a,#ff8a5c 40%,#c77dff 75%,#6ab8ff);-webkit-background-clip:text;background-clip:text;color:transparent}
#xdr .xs-year{position:absolute;left:0;right:0;bottom:15vh;text-align:center;font-family:Inter,system-ui,sans-serif;font-weight:700;font-size:clamp(34px,5vw,64px);letter-spacing:-.03em;font-variant-numeric:tabular-nums;opacity:0;color:#fff;text-shadow:0 0 30px rgba(255,200,120,.35);pointer-events:none}
#xdr .xs-year small{display:block;font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:#86868b;margin-bottom:6px;text-shadow:none}
#xdr .xs-stat{position:absolute;left:0;right:0;bottom:8vh;text-align:center;font-size:clamp(15px,1.5vw,19px);color:#a1a1a6;opacity:0;pointer-events:none}
#xdr .xs-stat b{color:#f5f5f7;font-weight:600}
#xdr .xs-skip{position:absolute;left:50%;bottom:4.5vh;transform:translateX(-50%);color:#2997ff;font-size:15px;text-decoration:none;background:none;border:0;cursor:pointer;font-family:inherit;z-index:2}
#xdr .xs-skip:hover{text-decoration:underline}
#xdr .xs-txt{max-width:980px;margin:0 auto;padding:22vh 24px 18vh;text-align:center}
#xdr .xs-txt .xs-eye{color:#86868b}
#xdr .xs-txt h2{font-weight:700;font-size:clamp(34px,5.6vw,72px);letter-spacing:-.03em;line-height:1.06;margin:0 0 34px;color:#f5f5f7}
#xdr .xs-txt p{font-size:clamp(21px,2.6vw,32px);line-height:1.3;font-weight:600;letter-spacing:-.01em;margin:0}
#xdr .xs-txt p span{color:#3a3a3c;transition:color .25s}
#xdr .xs-txt p span.on{color:#f5f5f7}
#xdr .xs-txt p span.on.hl{color:#ffcf7a}
#xdr .xs-cards{padding:0 0 16vh}
#xdr .xs-ct{max-width:1200px;margin:0 auto 26px;padding:0 24px;display:flex;align-items:end;justify-content:space-between;gap:16px}
#xdr .xs-ct h2{font-weight:700;font-size:clamp(30px,4.4vw,56px);letter-spacing:-.03em;margin:0;line-height:1.05}
#xdr .xs-arr{display:flex;gap:10px}
#xdr .xs-arr button{width:40px;height:40px;border-radius:50%;border:0;background:#1d1d1f;color:#f5f5f7;font-size:20px;cursor:pointer}
#xdr .xs-arr button:hover{background:#2c2c2e}
#xdr .xs-row{display:flex;gap:22px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px max(24px,calc((100vw - 1200px)/2)) 24px;scrollbar-width:none}
#xdr .xs-row::-webkit-scrollbar{display:none}
#xdr .xs-card{flex:0 0 min(380px,82vw);min-height:520px;border-radius:28px;background:#0b0b0d;border:1px solid #1f1f22;scroll-snap-align:center;padding:32px 30px;display:flex;flex-direction:column;position:relative;overflow:hidden;transition:transform .5s cubic-bezier(.2,.8,.2,1),border-color .3s}
#xdr .xs-card:hover{transform:translateY(-6px) scale(1.01);border-color:#3a3a3c}
#xdr .xs-card .k{font-size:14px;font-weight:600;color:#86868b;margin:0 0 10px}
#xdr .xs-card h3{font-size:30px;line-height:1.1;letter-spacing:-.02em;margin:0 0 14px;font-weight:700;color:#f5f5f7}
#xdr .xs-card p{font-size:17px;line-height:1.45;color:#a1a1a6;margin:0}
#xdr .xs-card .big{display:block;text-align:left;font-family:Inter,system-ui,sans-serif!important;font-size:clamp(64px,7vw,92px);font-weight:700;letter-spacing:-.04em;line-height:1;margin:auto 0 6px;background:var(--g);-webkit-background-clip:text;background-clip:text;color:transparent}
#xdr .xs-card .sm{font-size:14px;color:#86868b;margin-bottom:22px}
#xdr .xs-card .glow{position:absolute;inset:auto -30% -40% -30%;height:70%;background:radial-gradient(closest-side,var(--c),transparent);opacity:.28;filter:blur(10px);pointer-events:none}
#xdr .xs-pill{align-self:flex-start;background:#0071e3;color:#fff;border:0;border-radius:980px;padding:11px 22px;font-size:16px;font-weight:500;cursor:pointer;font-family:inherit;text-decoration:none;position:relative;z-index:1}
#xdr .xs-pill:hover{background:#0077ed}
#xdr .xs-chips{display:flex;flex-wrap:wrap;gap:8px;margin:auto 0 22px;position:relative;z-index:1}
#xdr .xs-chips a{color:#f5f5f7;text-decoration:none;font-size:14px;padding:7px 13px;border-radius:980px;background:#1d1d1f;border:1px solid #2c2c2e}
#xdr .xs-chips a:hover{background:#2c2c2e}
body.xs-on #dock,body.xs-on #wdx-btn,body.xs-on #fx-orbs,body.xs-on #fx-toast{opacity:0!important;pointer-events:none!important;transition:opacity .4s}
.xr{opacity:0;transform:translateY(40px);filter:blur(8px);transition:opacity 1s cubic-bezier(.2,.8,.2,1),transform 1s cubic-bezier(.2,.8,.2,1),filter 1s}
.xr.in{opacity:1;transform:none;filter:none}
@media (max-width:700px){#xdr .xs-stage{height:260vh}#xdr .xs-head{top:11vh}#xdr .xs-card{min-height:460px}#xdr .xs-arr{display:none}}
@media (prefers-reduced-motion:reduce){#xdr .xs-stage{height:100vh}.xr{opacity:1;transform:none;filter:none}}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

var TXT="Cinque continenti sulla stessa scala del tempo. Scegli un anno e guarda che cosa accadeva, nello stesso istante, dall'altra parte del pianeta. Ogni fatto porta un bollino e almeno *due *fonti. Quello che è *ricostruito, lo *diciamo.";
var words=TXT.split(" ").map(function(w){var h=w[0]==="*";return '<span'+(h?' class="hl"':'')+'>'+(h?w.slice(1):w)+'</span>'}).join(" ");

var S=document.createElement("section");S.id="xdr";S.setAttribute("aria-label","Presentazione");
S.innerHTML=
'<div class="xs-stage"><div class="xs-sticky"><canvas aria-hidden="true"></canvas>'+
'<div class="xs-head"><p class="xs-eye">Atlante sincronico del mondo</p><h1>Tutta la storia.<br><em>In un solo istante.</em></h1></div>'+
'<div class="xs-year"><small>Anno</small><span>3500 a.C.</span></div>'+
'<div class="xs-stat"><b class="xs-n">0</b> eventi accesi · <b>5</b> continenti · ogni fatto con <b>2 fonti</b></div>'+
'<button class="xs-skip" type="button">Salta la presentazione ↓</button></div></div>'+
'<div class="xs-txt"><p class="xs-eye xr">Il metodo</p><h2 class="xr">A colpo d\u2019occhio. Con le prove.</h2><p class="xs-w">'+words+'</p></div>'+
'<div class="xs-cards"><div class="xs-ct"><h2 class="xr">Esplora.</h2><div class="xs-arr"><button type="button" data-d="-1" aria-label="Indietro">‹</button><button type="button" data-d="1" aria-label="Avanti">›</button></div></div><div class="xs-row">'+
card("Globo storico","Confini, luci, cosmo.","I confini del mondo anno per anno, la Terra di notte che si accende di storia, le materie come pianeti.","#5ac8fa","linear-gradient(90deg,#5ac8fa,#0a84ff)",'<b class="big">3</b><div class="sm">viste del globo</div>','<button class="xs-pill" data-a="globo">Apri il globo</button>')+
card("Luci","La Terra di notte.","Ogni evento è un punto d\u2019oro. Premi play e guarda il mondo accendersi secolo dopo secolo.","#ffcf7a","linear-gradient(90deg,#ffe29a,#ff9f43)",'<b class="big xs-ne">362</b><div class="sm">luci della storia</div>','<button class="xs-pill" data-a="luci">Accendi</button>')+
card("Viaggio temporale","Sei mondi in 3D.","Cammina tra i personaggi. Ogni frase ha il suo bollino: documentato, ricostruito, inventato.","#c77dff","linear-gradient(90deg,#e0aaff,#9d4edd)",'<div class="xs-chips"><a href="africa.html">Africa · 100.000 anni fa</a><a href="tebe.html">Tebe · 1250 a.C.</a><a href="roma.html">Roma · 80</a><a href="firenze.html">Firenze · 1490</a><a href="nassau.html">Nassau · 1717</a><a href="parigi.html">Parigi · 1789</a></div>','')+
card("Griglia comparativa","Lo stesso anno, ovunque.","Cinque continenti affiancati sulla stessa scala del tempo.","#30d158","linear-gradient(90deg,#7ee8a2,#30d158)",'<b class="big">5</b><div class="sm">continenti in parallelo</div>','<button class="xs-pill" data-a="#griglia">Apri la griglia</button>')+
card("Chiedi all\u2019Atlante","Una domanda, le fonti.","Fai una domanda: la risposta cita le schede dell\u2019Atlante. È un assistente AI, e lo diciamo.","#ff6b6b","linear-gradient(90deg,#ff9a8b,#ff5e62)",'<b class="big">AI</b><div class="sm">con le fonti citate</div>','<button class="xs-pill" data-a="#chiedi">Chiedi</button>')+
card("Fonti","Due, sempre.","Ogni fatto documentato ha almeno due fonti aperte. Le ricostruzioni sono dichiarate.","#64d2ff","linear-gradient(90deg,#a0e9ff,#64d2ff)",'<b class="big">2+</b><div class="sm">fonti per ogni fatto</div>','<a class="xs-pill" href="crediti.html">Vedi le fonti</a>')+
'</div></div>';
function card(k,h,p,c,g,mid,btn){return '<article class="xs-card" style="--c:'+c+';--g:'+g+'"><p class="k">'+k+'</p><h3>'+h+'</h3><p>'+p+'</p>'+mid+btn+'<div class="glow"></div></article>'}

var first=document.querySelector("header.top")||document.body.firstElementChild;
document.body.insertBefore(S,first);

var $=function(q){return S.querySelector(q)};
var stage=$(".xs-stage"),head=$(".xs-head"),yearEl=$(".xs-year"),yearT=$(".xs-year span"),stat=$(".xs-stat"),nEl=$(".xs-n"),cv=$("canvas");
var spans=[].slice.call(S.querySelectorAll(".xs-w span"));
function fy(y){y=Math.round(y);return y<0?(-y)+" a.C.":String(y)}

/* azioni */
$(".xs-skip").onclick=function(){var tg=document.getElementById("hub")||first,t=tg.getBoundingClientRect().top+scrollY;scrollTo({top:t,behavior:RM?"auto":"smooth"})};
S.querySelector(".xs-arr").onclick=function(e){var b=e.target.closest("button");if(!b)return;var r=$(".xs-row");r.scrollBy({left:(+b.dataset.d)*Math.min(420,innerWidth*.85),behavior:"smooth"})};
S.querySelector(".xs-row").addEventListener("click",function(e){var b=e.target.closest("button[data-a]");if(!b)return;var a=b.dataset.a;
 if(a[0]==="#"){var el=document.querySelector(a);if(el)scrollTo({top:el.getBoundingClientRect().top+scrollY-10,behavior:"smooth"});return}
 if(window.__GX){__GX.open();if(a==="luci")setTimeout(function(){var m=document.querySelector('#gx-md [data-m=luci]');if(m)m.click()},900)}});

/* comparsa dei titoli in tutta la pagina */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -12% 0px"});
function markReveal(){S.querySelectorAll(".xr").forEach(function(el){io.observe(el)});
 document.querySelectorAll("section.band > h2, section.band .h2, section.band > header h2").forEach(function(el){if(el.closest("#xdr"))return;el.classList.add("xr");io.observe(el)})}
markReveal();

/* globo notturno */
var T,R,scene,cam,earth,grp,halo,pts=[],ready=false,E=[];
function clamp(v,a,b){return v<a?a:v>b?b:v}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function glowTex(r,g,b){var c=document.createElement("canvas");c.width=c.height=64;var x=c.getContext("2d"),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,"rgba(255,255,255,1)");gr.addColorStop(.18,"rgba("+r+","+g+","+b+",.9)");gr.addColorStop(.5,"rgba("+r+","+g+","+b+",.25)");gr.addColorStop(1,"rgba("+r+","+g+","+b+",0)");x.fillStyle=gr;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)}
function v3(la,lo,r){var p=(90-la)*Math.PI/180,t=(lo+180)*Math.PI/180;return new T.Vector3(-r*Math.sin(p)*Math.cos(t),r*Math.cos(p),r*Math.sin(p)*Math.sin(t))}
function build(){
 T=window.THREE;if(!T)return false;
 try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){return false}
 R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setClearColor(0x000000,1);
 scene=new T.Scene();cam=new T.PerspectiveCamera(32,1,.1,100);
 grp=new T.Group();scene.add(grp);
 var tl=new T.TextureLoader();tl.setCrossOrigin("anonymous");
 var tex=tl.load("https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-night.jpg",function(){draw()});
 earth=new T.Mesh(new T.SphereGeometry(1,96,64),new T.MeshBasicMaterial({map:tex,color:0xffffff}));grp.add(earth);
 var hc=document.createElement("canvas");hc.width=hc.height=256;var hx=hc.getContext("2d"),hg=hx.createRadialGradient(128,128,0,128,128,128);hg.addColorStop(0,"rgba(90,160,255,0)");hg.addColorStop(.74,"rgba(90,160,255,0)");hg.addColorStop(.79,"rgba(120,180,255,.55)");hg.addColorStop(.86,"rgba(80,150,255,.14)");hg.addColorStop(1,"rgba(80,150,255,0)");hx.fillStyle=hg;hx.fillRect(0,0,256,256);
 halo=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(hc),transparent:true,depthWrite:false,blending:T.AdditiveBlending}));halo.scale.set(2.62,2.62,1);scene.add(halo);
 var gold=glowTex(255,196,110),white=glowTex(255,250,235);
 E=((window.__ATL&&__ATL.E)||[]).filter(function(e){return isFinite(e.la)&&isFinite(e.lo)}).sort(function(a,b){return a.y-b.y});
 E.forEach(function(e,i){var s=new T.Sprite(new T.SpriteMaterial({map:gold,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));s.position.copy(v3(e.la,e.lo,1.012));s.visible=false;s.userData={y:e.y,ph:Math.random()*6.28,w:white,g:gold};grp.add(s);pts.push(s)});
 var ne=S.querySelector(".xs-ne");if(ne&&E.length)ne.textContent=E.length;
 ready=true;size();return true}
function size(){if(!R)return;var w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();draw()}
var P=0,lastY=null;
function prog(){var r=stage.getBoundingClientRect(),tot=r.height-innerHeight;return tot>0?clamp(-r.top/tot,0,1):0}
function draw(t){
 P=RM?.55:prog();
 /* testo */
 var a=clamp(1-P*4,0,1);head.style.opacity=a;head.style.transform="translateY("+(-P*140)+"px) scale("+(1-P*.15)+")";head.style.filter="blur("+(P*20).toFixed(1)+"px)";
 var yp=ease(clamp((P-.18)/.64,0,1)),Y=-3500+(2026+3500)*yp;
 yearEl.style.opacity=clamp((P-.12)*6,0,1)*clamp((1-P)*8,0,1);yearT.textContent=fy(Y);
 stat.style.opacity=clamp((P-.82)*8,0,1);
 if(!ready)return;
 var mob=innerWidth<700;
 /* il globo sale dal basso e cresce fino a riempire lo schermo */
 var g=ease(clamp(P/.85,0,1));
 var d0=mob?11:8.6,d1=mob?5.6:4.1;cam.position.set(0,0,d0+(d1-d0)*g);
 var oy=(mob?-1.05:-1.15)*(1-g);grp.position.y=oy;halo.position.y=oy;
 cam.lookAt(0,0,0);
 var tt=(t||performance.now())/1000;
 grp.rotation.y=-2.2+P*6.2832+(RM?0:tt*.02);grp.rotation.x=.32-.18*g;
 var on=0,sz=mob?.07:.055;
 for(var i=0;i<pts.length;i++){var s=pts[i],u=s.userData;if(u.y<=Y){s.visible=true;on++;var age=Y-u.y,fresh=age<120;s.material.map=fresh?u.w:u.g;var k=(fresh?1.9:1)*(1+.25*Math.sin(tt*2+u.ph));s.scale.set(sz*k,sz*k,1);s.material.opacity=fresh?1:.85}else s.visible=false}
 nEl.textContent=on;
 R.render(scene,cam)}
/* parole che si accendono */
function words_(){var r=S.querySelector(".xs-w").getBoundingClientRect(),vh=innerHeight;var p=clamp((vh*.85-r.top)/(r.height+vh*.35),0,1),n=Math.round(p*spans.length);for(var i=0;i<spans.length;i++)spans[i].classList.toggle("on",i<n)}
var vis=true,raf=0;
new IntersectionObserver(function(es){vis=es[0].isIntersecting;document.body.classList.toggle("xs-on",vis);if(vis&&!raf)loop()}).observe(stage);
function loop(){raf=0;if(!vis)return;draw();if(!RM)raf=requestAnimationFrame(loop)}
addEventListener("scroll",function(){words_();if(RM)draw()},{passive:true});
addEventListener("resize",size);
words_();
(function wait(n){if(window.THREE&&window.__ATL&&__ATL.E){if(build()){size();loop()}}else if(n<80)setTimeout(function(){wait(n+1)},150);else draw()})(0);
draw();
})();

/* ===== Tema "nero assoluto" per tutta la pagina ===== */
(function(){
"use strict";
window.__XA=true;
document.documentElement.classList.add("xa");
var css=`
html.xa{color-scheme:dark;--bg:#000;--ink:#f5f5f7;--mut:#86868b;--line:#1d1d1f;--pan:#0b0b0d;--sea:#000;--acc:#2997ff;background:#000}
html.xa body{background:#000!important;color:#f5f5f7;font-family:Inter,system-ui,-apple-system,sans-serif!important;-webkit-font-smoothing:antialiased}
html.xa body a{color:#2997ff}
html.xa .band{border-top:0!important;background:#000!important;padding-block:clamp(72px,10vw,150px)!important}
html.xa .band:nth-of-type(even){background:#000!important}
html.xa section.band h2,html.xa header.top h1{font-family:Inter,system-ui,sans-serif!important;font-weight:700!important;letter-spacing:-.035em!important;line-height:1.05!important;color:#f5f5f7!important;background:none!important;border:0!important;box-shadow:none!important;transform:none!important;text-shadow:none!important;filter:none!important;padding:0!important;-webkit-text-fill-color:#f5f5f7}
html.xa section.band h2{display:block!important;text-align:center!important;font-size:clamp(36px,5vw,68px)!important;margin:0 auto .4em!important;max-width:16ch}
html.xa section.band h2::after,html.xa section.band h2::before{display:none!important}
html.xa .xa-eye{display:block;text-align:center;font:600 clamp(15px,1.5vw,19px)/1.2 Inter,system-ui,sans-serif;color:#86868b;margin:0 0 12px;letter-spacing:0}
html.xa section.band .lede{text-align:center;font-size:clamp(17px,1.6vw,21px)!important;line-height:1.45!important;color:#86868b!important;max-width:760px;margin:0 auto clamp(36px,5vw,64px)!important;font-weight:500}
html.xa section.band h3{font-family:Inter,system-ui,sans-serif!important;letter-spacing:-.02em;color:#f5f5f7}
html.xa section.band button,html.xa section.band .btn,html.xa section.band select{font-family:Inter,system-ui,sans-serif!important;background:#1d1d1f!important;color:#f5f5f7!important;border:1px solid #2c2c2e!important;border-radius:980px!important;box-shadow:none!important;text-shadow:none!important;transition:background .2s,transform .2s}
html.xa section.band button:hover{background:#2c2c2e!important}
html.xa section.band button.on,html.xa section.band button[aria-pressed=true],html.xa section.band button.act,html.xa section.band button.sel,html.xa section.band .primary{background:#0071e3!important;border-color:#0071e3!important;color:#fff!important}
html.xa section.band input,html.xa section.band textarea{font-family:Inter,system-ui,sans-serif!important;background:#1d1d1f!important;color:#f5f5f7!important;border:1px solid #2c2c2e!important;border-radius:14px!important;box-shadow:none!important}
html.xa section.band input:focus,html.xa section.band textarea:focus{border-color:#0071e3!important;outline:none}
html.xa section.band input[type=range]{background:transparent!important;border:0!important;accent-color:#0071e3}
html.xa .askbox,html.xa .chart,html.xa .ogtoday,html.xa section.band [class*=card],html.xa section.band [class*=panel],html.xa section.band [class*=box]:not(input),html.xa section.band .tile{border-radius:24px!important;border-color:#1f1f22!important}
html.xa .chart,html.xa .askbox,html.xa .ogtoday{background:#0b0b0d!important;border:1px solid #1f1f22!important}
/* intestazione principale */
html.xa header.top{background:#000!important;padding-block:clamp(60px,8vw,110px)!important}
html.xa header.top::after,html.xa #fx-sky{display:none!important}
html.xa header.top h1{font-size:clamp(40px,5.6vw,76px)!important}
html.xa header.top p{color:#86868b!important;font-size:clamp(17px,1.6vw,21px)!important}
html.xa #hy,html.xa .hy{font-family:Inter,system-ui,sans-serif!important;font-weight:700!important;letter-spacing:-.04em;color:#f5f5f7!important;text-shadow:none!important;background:linear-gradient(180deg,#fff,#a1a1a6);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
html.xa header.top .big small{color:#86868b!important;letter-spacing:.12em}
html.xa header.top button,html.xa #gxbtn{font-family:Inter,system-ui,sans-serif!important;background:#1d1d1f!important;color:#f5f5f7!important;border:1px solid #2c2c2e!important;border-radius:980px!important;box-shadow:none!important;backdrop-filter:none!important}
html.xa header.top button:hover,html.xa #gxbtn:hover{background:#2c2c2e!important;transform:none!important}
html.xa #heroimm,html.xa #gxbtn{background:#0071e3!important;border-color:#0071e3!important;color:#fff!important}
html.xa #heroimm:hover,html.xa #gxbtn:hover{background:#0077ed!important}
/* barra delle sezioni: vetro scuro come Apple */
html.xa nav.nv{background:rgba(0,0,0,.72)!important;backdrop-filter:saturate(180%) blur(20px);-webkit-backdrop-filter:saturate(180%) blur(20px);border:0!important;border-bottom:1px solid #1d1d1f!important;box-shadow:none!important}
html.xa nav.nv a,html.xa nav.nv button{font-family:Inter,system-ui,sans-serif!important;color:#d2d2d7!important;font-size:13px!important;font-weight:500!important;background:none!important;border:0!important;box-shadow:none!important;text-shadow:none!important}
html.xa nav.nv a:hover,html.xa nav.nv a.on,html.xa nav.nv button.on,html.xa nav.nv [aria-selected=true]{color:#fff!important}
/* barra del tempo in basso */
html.xa #dock{background:rgba(0,0,0,.78)!important;backdrop-filter:saturate(180%) blur(20px);-webkit-backdrop-filter:saturate(180%) blur(20px);border-top:1px solid #1d1d1f!important;box-shadow:none!important}
html.xa #dock button{font-family:Inter,system-ui,sans-serif!important;border-radius:980px!important;background:#1d1d1f!important;color:#f5f5f7!important;border:1px solid #2c2c2e!important;box-shadow:none!important}
html.xa #dock button.on,html.xa #dock button[aria-pressed=true]{background:#0071e3!important;border-color:#0071e3!important;color:#fff!important}
html.xa #dock b,html.xa #dock strong{font-family:Inter,system-ui,sans-serif!important;letter-spacing:-.02em}
html.xa #wdx-btn{font-family:Inter,system-ui,sans-serif!important;background:#1d1d1f!important;border:1px solid #2c2c2e!important;color:#f5f5f7!important;border-radius:980px!important;box-shadow:none!important}
html.xa footer{background:#000!important;color:#86868b!important;font-size:12px;border-top:1px solid #1d1d1f!important;padding:28px 0!important}
html.xa footer a{color:#d2d2d7!important}
html.xa section.band .lede,html.xa section.band p,html.xa section.band li{font-family:Inter,system-ui,sans-serif!important;font-style:normal!important}
html.xa section.band button.xa-blk{border-radius:20px!important;text-align:left}
html.xa nav.nv,html.xa nav.nv *{scrollbar-width:none}
html.xa nav.nv ::-webkit-scrollbar,html.xa nav.nv::-webkit-scrollbar{display:none}
html.xa #md.md{z-index:2147483000!important;background:rgba(0,0,0,.72)!important;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
html.xa #md .mdbox{background:#0b0b0d!important;border:1px solid #1f1f22!important;border-radius:28px!important;box-shadow:0 40px 120px rgba(0,0,0,.8)!important;font-family:Inter,system-ui,sans-serif!important;color:#f5f5f7}
html.xa #md .mdh{background:transparent!important;border-bottom:1px solid #1d1d1f!important;color:#f5f5f7!important}
html.xa #md .mdtags span{background:#1d1d1f!important;color:#d2d2d7!important;border:1px solid #2c2c2e!important;border-radius:980px!important;font-family:Inter,system-ui,sans-serif!important;font-weight:500;box-shadow:none!important}
html.xa #md .mdtags .fco{color:#30d158!important}
html.xa #md .mdy{font-family:Inter,system-ui,sans-serif!important;font-weight:700!important;letter-spacing:-.04em!important;background:linear-gradient(180deg,#fff,#a1a1a6)!important;-webkit-background-clip:text!important;background-clip:text!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important}
html.xa #md h2,html.xa #md h3{font-family:Inter,system-ui,sans-serif!important;font-weight:700!important;letter-spacing:-.025em!important;color:#f5f5f7!important;background:none!important;border:0!important;box-shadow:none!important;transform:none!important;padding:0!important}
html.xa #md h2::after{display:none!important}
html.xa #md p,html.xa #md li,html.xa #md small{font-family:Inter,system-ui,sans-serif!important;font-style:normal!important}
html.xa #md button{font-family:Inter,system-ui,sans-serif!important;background:#1d1d1f!important;color:#f5f5f7!important;border:1px solid #2c2c2e!important;border-radius:980px!important;box-shadow:none!important}
html.xa #md button:hover{background:#2c2c2e!important}
html.xa #md button.pri{background:#0071e3!important;border-color:#0071e3!important;color:#fff!important}
html.xa #md a{color:#2997ff!important}
html.xa ::selection{background:#0071e3;color:#fff}
`;
var st=document.createElement("style");st.id="xa-tema";st.textContent=css;document.head.appendChild(st);
var EYE={arti:"Le arti",oggi:"Oggi",chiedi:"Assistente",griglia:"Confronta",linea:"Il tempo",doppia:"Tempo e spazio",popolo:"Vita quotidiana",epoche:"Epoche",confronto:"Confronto",aree:"Aree del mondo",protagonisti:"Persone",scuola:"Per la scuola",globo:"Il pianeta",rete:"Connessioni",gioca:"Gioca","controfattuali":"E se…",editor:"I tuoi contenuti",passaporto:"Passaporto",origini:"Prima della storia","mappa-storica":"Mappe",musei:"Collezioni"};
var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io2.unobserve(e.target)}})},{rootMargin:"0px 0px -10% 0px"});
document.querySelectorAll("section.band").forEach(function(sec){if(sec.closest("#xdr"))return;var h=sec.querySelector("h2");if(!h)return;
 if(EYE[sec.id]&&!sec.querySelector(".xa-eye")){var p=document.createElement("p");p.className="xa-eye xr";p.textContent=EYE[sec.id];h.parentNode.insertBefore(p,h);io2.observe(p)}
 [h,sec.querySelector(".lede")].forEach(function(el){if(el&&!el.classList.contains("xr")){el.classList.add("xr");io2.observe(el)}})});
function blk(){document.querySelectorAll("section.band button").forEach(function(b){if(b.closest("#xdr"))return;b.classList.toggle("xa-blk",b.offsetHeight>50)})}
var bt=0;function sched(){clearTimeout(bt);bt=setTimeout(blk,400)}
blk();addEventListener("resize",sched);new MutationObserver(sched).observe(document.body,{childList:true,subtree:true});
})();
