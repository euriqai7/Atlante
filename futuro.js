/* Atlante sincronico – aspetto futuristico: campo di stelle, icone olografiche fluttuanti, vetro e neon.
   Solo aspetto: non cambia dati né funzioni. Rispetta "riduci movimento". */
(function(){
"use strict";
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const hero=document.querySelector("header.top.band")||document.querySelector("header");
if(!hero)return;

/* caratteri */
const fl=document.createElement("link");fl.rel="stylesheet";
fl.href="fonts/fonts.css";
document.head.appendChild(fl);

const css=`
:root{--neo1:#4de8ff;--neo2:#a77bff;--neo3:#e8c46a}
header.top.band{position:relative;overflow:hidden;isolation:isolate}
#fx-sky{position:absolute;inset:0;z-index:-1;pointer-events:none}
header.top.band::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;
 background:linear-gradient(rgba(77,232,255,.05) 1px,transparent 1px) 0 0/48px 48px,linear-gradient(90deg,rgba(77,232,255,.05) 1px,transparent 1px) 0 0/48px 48px;
 mask-image:linear-gradient(to bottom,transparent,#000 40%,#000 75%,transparent);-webkit-mask-image:linear-gradient(to bottom,transparent,#000 40%,#000 75%,transparent)}
header.top.band h1{font-family:"Space Grotesk",system-ui,sans-serif!important;font-weight:700;letter-spacing:-.01em;
 background:linear-gradient(100deg,#fff 0%,#bff6ff 35%,var(--neo1) 60%,var(--neo2) 100%);-webkit-background-clip:text;background-clip:text;color:transparent;
 filter:drop-shadow(0 0 18px rgba(77,232,255,.25))}
#hy,.hy{font-family:"Orbitron",system-ui,sans-serif!important;color:var(--neo1)!important;text-shadow:0 0 12px rgba(77,232,255,.7),0 0 34px rgba(77,232,255,.35)}
#heroimm,#gamebtn,#wdbtn,#heroflt,#gxbtn,#wdx-btn{background:rgba(20,30,48,.45)!important;color:#e9fbff!important;border:1px solid rgba(77,232,255,.45)!important;
 backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-radius:14px!important;box-shadow:0 0 0 1px rgba(167,123,255,.15) inset,0 0 18px rgba(77,232,255,.12);
 transition:transform .25s,box-shadow .25s,border-color .25s}
#heroimm:hover,#gamebtn:hover,#wdbtn:hover,#heroflt:hover,#gxbtn:hover,#wdx-btn:hover{transform:translateY(-2px);border-color:var(--neo1)!important;box-shadow:0 0 0 1px rgba(77,232,255,.5) inset,0 0 26px rgba(77,232,255,.45)}
#heroimm,#gxbtn{background:linear-gradient(120deg,rgba(77,232,255,.28),rgba(167,123,255,.28))!important}
h2,h3{font-family:"Space Grotesk",system-ui,sans-serif!important;letter-spacing:-.01em}
h2{text-shadow:0 0 22px rgba(77,232,255,.18)}
h2::after{content:"";display:block;width:84px;height:2px;margin-top:8px;background:linear-gradient(90deg,var(--neo1),var(--neo2),transparent);box-shadow:0 0 10px rgba(77,232,255,.6)}
#wdx h2::after,#md h2::after,.md h2::after{display:none}
#fx-orbs{position:absolute;inset:0;z-index:1;pointer-events:none}
.fx-orb{position:absolute;width:62px;height:62px;border-radius:50%!important;min-width:0!important;pointer-events:auto;cursor:pointer;border:1px solid rgba(77,232,255,.5);
 background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.35),rgba(77,232,255,.12) 38%,rgba(20,24,48,.55) 70%);
 box-shadow:0 0 18px rgba(77,232,255,.35),inset 0 0 14px rgba(167,123,255,.35);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);
 display:flex;align-items:center;justify-content:center;font-size:27px;line-height:1;color:#fff;padding:0;
 animation:fx-float var(--d,9s) ease-in-out var(--dl,0s) infinite alternate;transition:box-shadow .25s,border-color .25s;will-change:transform}
.fx-orb::before{content:"";position:absolute;inset:-7px;border-radius:50%!important;border:1px dashed rgba(77,232,255,.28);animation:fx-spin calc(var(--d,9s)*2) linear infinite}
.fx-orb:hover,.fx-orb:focus-visible{border-color:#fff;box-shadow:0 0 30px rgba(77,232,255,.8),inset 0 0 18px rgba(167,123,255,.6);outline:none}
.fx-orb span.l{position:absolute;top:calc(100% + 9px);left:50%;transform:translateX(-50%);white-space:nowrap;font:600 11px "Space Grotesk",system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#bff6ff;opacity:0;transition:opacity .2s;text-shadow:0 0 8px rgba(0,0,0,.9);pointer-events:none}
.fx-orb:hover span.l,.fx-orb:focus-visible span.l{opacity:1}
.fx-orb.sm{width:46px;height:46px;font-size:20px}
#fx-orbs .fx-orb:not(.sm){width:56px;height:56px;font-size:24px}
@keyframes fx-float{0%{transform:translate3d(0,0,0) rotate(-3deg)}50%{transform:translate3d(var(--x1,10px),var(--y1,-16px),0) rotate(2deg)}100%{transform:translate3d(var(--x2,-8px),var(--y2,12px),0) rotate(-1deg)}}
@keyframes fx-spin{to{transform:rotate(360deg)}}
#fx-toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:3000;background:rgba(10,18,32,.88);color:#e9fbff;border:1px solid rgba(77,232,255,.5);border-radius:12px;padding:8px 14px;font:600 13px "Space Grotesk",system-ui,sans-serif;box-shadow:0 0 20px rgba(77,232,255,.3);opacity:0;transition:opacity .3s;pointer-events:none}
#fx-toast.on{opacity:1}
@media (max-width:760px){.fx-orb{width:40px;height:40px;font-size:18px}.fx-orb.sm{width:38px;height:38px;font-size:17px}.fx-orb.hm{display:none}.fx-orb:not(.sm){display:none}#fx-orbs{display:none}}
@media (prefers-reduced-motion:reduce){.fx-orb,.fx-orb::before{animation:none}}
`;
const st=document.createElement("style");st.id="fx-css";st.textContent=css;document.head.appendChild(st);

/* campo di stelle e particelle */
const cv=document.createElement("canvas");cv.id="fx-sky";hero.prepend(cv);
const cx=cv.getContext("2d");let W=0,H=0,P=[];
function size(){const r=hero.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cv.style.width=W+"px";cv.style.height=H+"px";cx.setTransform(d,0,0,d,0,0);
 const n=Math.round(W*H/6000);P=Array.from({length:Math.min(n,320)},()=>({x:Math.random()*W,y:Math.random()*H,z:Math.random(),v:.05+Math.random()*.25,t:Math.random()*6.28}))}
let mx=0,my=0;
function frame(){cx.clearRect(0,0,W,H);
 for(const p of P){p.t+=.02;if(!RM){p.y-=p.v*(.3+p.z);if(p.y<-4){p.y=H+4;p.x=Math.random()*W}}
  const a=.25+.55*p.z*(.6+.4*Math.sin(p.t)),r=.4+1.4*p.z;const ox=mx*p.z*14,oy=my*p.z*10;
  cx.fillStyle=p.z>.85?`rgba(167,123,255,${a})`:`rgba(160,240,255,${a})`;cx.beginPath();cx.arc(p.x+ox,p.y+oy,r,0,6.28);cx.fill()}
 /* linee di costellazione tra particelle vicine e luminose */
 cx.strokeStyle="rgba(77,232,255,.08)";cx.lineWidth=.6;
 for(let i=0;i<P.length;i+=3){const a=P[i];if(a.z<.6)continue;for(let j=i+3;j<P.length;j+=3){const b=P[j];if(b.z<.6)continue;const dx=a.x-b.x,dy=a.y-b.y;if(dx*dx+dy*dy<9000){cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}}
 if(!RM&&vis)requestAnimationFrame(frame)}
let vis=true;
new IntersectionObserver(es=>{const was=vis;vis=es[0].isIntersecting;if(vis&&!was&&!RM)requestAnimationFrame(frame)}).observe(hero);
size();addEventListener("resize",()=>{size();place()});frame();

/* icone olografiche: scorciatoie verso temi e funzioni */
const toast=document.createElement("div");toast.id="fx-toast";document.body.appendChild(toast);
let tt=null;const say=m=>{toast.textContent=m;toast.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove("on"),2200)};
function theme(t,label){
 const A=window.__ATLX||window.__ATL;
 if(A&&A.S&&A.S.th){A.S.th=new Set([t]);try{A.setY(A.S.y)}catch(e){}say("Filtro: "+label+" · tocca ✦ per tornare a tutto")}
 else say(label);
 const g=document.getElementById("griglia")||document.getElementById("rows");if(g)g.scrollIntoView({behavior:RM?"auto":"smooth",block:"start"});
}
function all(){const A=window.__ATLX||window.__ATL;if(A&&A.S){try{A.S.th=new Set(["pol","war","com","sci","cul","env"]);A.setY(A.S.y)}catch(e){}}say("Tutti i temi")}
const clickId=id=>()=>{const b=document.getElementById(id);if(b)b.click()};
const O=[
 {i:"🏛️",l:"Politica e potere",f:()=>theme("pol","Politica e potere")},
 {i:"⚔️",l:"Conflitti",f:()=>theme("war","Conflitti")},
 {i:"🧭",l:"Economia e scambi",f:()=>theme("com","Economia e scambi")},
 {i:"🔬",l:"Scienza e tecnica",f:()=>theme("sci","Scienza e tecnica")},
 {i:"🎭",l:"Società e cultura",f:()=>theme("cul","Società e cultura")},
 {i:"🌋",l:"Ambiente ed energia",f:()=>theme("env","Ambiente ed energia")},
 {i:"🚀",l:"Volo nel tempo 4D",f:clickId("heroflt"),sm:1},
 {i:"🕶️",l:"Esperienza immersiva",f:clickId("heroimm"),sm:1,hm:1},
 {i:"🎮",l:"Modalità gioco",f:clickId("gamebtn"),sm:1,hm:1},
 {i:"🗺️",l:"Globo storico",f:()=>{window.__GX&&__GX.open()},sm:1},
 {i:"🌐",l:"Enciclopedie aperte",f:()=>{window.__WDX&&__WDX.open()},sm:1},
 {i:"✦",l:"Tutti i temi",f:all,sm:1}
];
const box=document.createElement("div");box.id="fx-orbs";hero.appendChild(box);
const els=O.map((o,k)=>{const b=document.createElement("button");b.type="button";b.className="fx-orb"+(o.sm?" sm":"")+(o.hm?" hm":"");
 b.innerHTML=`<span aria-hidden="true">${o.i}</span><span class="l">${o.l}</span>`;b.setAttribute("aria-label",o.l);b.title=o.l;b.onclick=o.f;
 const rnd=(a,b)=>a+Math.random()*(b-a);
 b.style.setProperty("--d",rnd(7,13).toFixed(1)+"s");b.style.setProperty("--dl",(-rnd(0,8)).toFixed(1)+"s");
 b.style.setProperty("--x1",rnd(-18,18).toFixed(0)+"px");b.style.setProperty("--y1",rnd(-24,-6).toFixed(0)+"px");
 b.style.setProperty("--x2",rnd(-16,16).toFixed(0)+"px");b.style.setProperty("--y2",rnd(6,22).toFixed(0)+"px");
 box.appendChild(b);return b});
/* posizioni: anello attorno al globo a destra e una fascia in alto, lontano dal testo */
function place(){
 const r=hero.getBoundingClientRect(),w=r.width,h=r.height,mob=w<760;
 const g=document.getElementById("hero3d");let gx=w*.75,gy=h*.45,gr=Math.min(w,h)*.26;
 if(g){const q=g.getBoundingClientRect();if(q.width>40){gx=q.left-r.left+q.width/2;gy=q.top-r.top+q.height/2;gr=Math.max(q.width,q.height)/2}}
 let bb=0,bl=w;[...hero.querySelectorAll("button,a")].filter(e=>!e.closest("#fx-orbs")&&e.getBoundingClientRect().left-r.left<w*.6).forEach(e=>{{const q=e.getBoundingClientRect();if(q.width){bb=Math.max(bb,q.bottom-r.top);bl=Math.min(bl,q.left-r.left)}}});
 let tr=0;hero.querySelectorAll("h1,h1+p,.in p").forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&q.top-r.top<h*.6)tr=Math.max(tr,q.right-r.left)});
 const dockY=Math.min(h-34,(bb||h*.7)+46);
 const dock=els.filter((e,k)=>!O[k].sm||O[k].l==="Tutti i temi"),feat=els.filter((e,k)=>O[k].sm&&O[k].l!=="Tutti i temi");
 dock.forEach((b,k)=>{const n=dock.length;let x,y;
  if(mob){x=w*(.07+.86*(k/(n-1)));y=dockY}
  else{const x0=Math.max(30,bl),x1=Math.min(gx+gr*.1,w*.72);x=x0+28+(x1-x0-56)*(k/(n-1));y=dockY+Math.sin(k*1.3)*8}
  b.style.left=(x-b.offsetWidth/2)+"px";b.style.top=(y-b.offsetHeight/2)+"px"});
 feat.forEach((b,k)=>{const n=feat.length;let x,y;
  if(mob){x=w*(.2+.6*(k/(n-1)));y=36}
  else{const a=-Math.PI*.62+k*(Math.PI*.5/(n-1));const R=gr*1.22;x=gx+Math.cos(a)*R;y=gy+Math.sin(a)*R;y=Math.max(40,y);x=Math.min(w-40,Math.max(tr+40,x))}
  b.style.left=(x-b.offsetWidth/2)+"px";b.style.top=(y-b.offsetHeight/2)+"px"});
}
setTimeout(place,60);setTimeout(place,1200);
/* parallasse col mouse */
if(!RM)hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5;
 box.style.transform=`translate3d(${(-mx*14).toFixed(1)}px,${(-my*10).toFixed(1)}px,0)`});

/* ---------- tutto galleggia: ogni blocco ondeggia piano, ognuno col suo ritmo ---------- */
(function(){
 if(RM)return;
 const st2=document.createElement("style");st2.textContent=`
 .fx-fl{animation:fx-bob var(--fd,7s) ease-in-out var(--fdl,0s) infinite alternate;will-change:translate}
 .fx-fl:hover,.fx-fl:focus-within{animation-play-state:paused}
 .fx-off{animation-play-state:paused}
 @keyframes fx-bob{0%{translate:0 0}50%{translate:var(--fx,0px) calc(var(--fa,4px)*-1)}100%{translate:calc(var(--fx,0px)*-1) var(--fa,4px)}}
 #rows .dot{box-shadow:0 0 0 1px rgba(255,255,255,.12),0 0 9px -1px var(--glow,rgba(77,232,255,.6));transition:box-shadow .3s,transform .2s}
 #rows .dot:hover{box-shadow:0 0 0 1px #fff,0 0 16px 2px var(--glow,rgba(77,232,255,.9));transform:scale(1.35)}
 .fx-lev{box-shadow:0 14px 34px -14px rgba(0,0,0,.65),0 0 0 1px rgba(77,232,255,.10),0 0 24px -8px rgba(77,232,255,.25)!important;border-radius:14px}
 `;document.head.appendChild(st2);
 const SKIP="#xdr,#wdx,#wdx-btn,#fx-orbs,#fx-toast,#md,.md,dialog,[role=dialog],input,select,textarea,option,script,style,.dot,#rows,#trk,#rul,#labs,.t3wrap,#t3d,#linea,#tfit,#tzo,#tzi,#tzr,#tsel,#slice,#slh";
 /* chi contiene elementi fissi o adesivi non può muoversi, altrimenti li sposterebbe */
 const lock=new Set();
 function scanLocks(){lock.clear();document.querySelectorAll("body *").forEach(e=>{const p=getComputedStyle(e).position;if(p==="fixed"||p==="sticky"){lock.add(e);let a=e.parentElement;while(a){lock.add(a);a=a.parentElement}}})}
 const SEL="main section > *, section > div > *, button, h2, h3, figure, .card, [class*='card'], [class*='box'], [class*='pane'], [class*='panel'], canvas, svg:not(.fx-orb svg)";
 const io=new IntersectionObserver(es=>es.forEach(en=>en.target.classList.toggle("fx-off",!en.isIntersecting)),{rootMargin:"120px"});
 const done=new WeakSet();let n=0;
 function glow(){document.querySelectorAll("#rows .dot").forEach(d=>{const b=d.style.background||d.style.backgroundColor;if(b&&d.dataset.gl!==b){d.style.setProperty("--glow",b);d.dataset.gl=b}})}
 function apply(){
  glow();
  scanLocks();
  document.querySelectorAll(SEL).forEach(e=>{
   if(done.has(e)||n>420)return;if(lock.has(e))return;if(e.closest(SKIP))return;
   const r=e.getBoundingClientRect();if(r.width<24||r.height<14)return;
   const big=r.width*r.height>250000;
   done.add(e);n++;
   const rnd=(a,b)=>a+Math.random()*(b-a);
   e.style.setProperty("--fd",rnd(5.5,10).toFixed(1)+"s");e.style.setProperty("--fdl",(-rnd(0,9)).toFixed(1)+"s");
   const inHero=!!e.closest("header.top.band");
   e.style.setProperty("--fa",(inHero?(big?rnd(1.5,3):e.tagName==="BUTTON"?rnd(2.5,4.5):rnd(3,6)):(big?rnd(1.5,3):e.tagName==="BUTTON"?rnd(2.5,4.5):rnd(3,5.5))).toFixed(1)+"px");
   e.style.setProperty("--fx",(big?0:rnd(-1.5,1.5)).toFixed(1)+"px");
   e.classList.add("fx-fl");
   if(!big&&/card|box|pane|panel/i.test(e.className||"")||e.tagName==="FIGURE")e.classList.add("fx-lev");
   io.observe(e);
  });
 }
 setTimeout(apply,900);setTimeout(apply,3500);
 /* quando l'app ridisegna parti della pagina, le nuove parti galleggiano anche loro */
 let tm=null;new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(apply,700)}).observe(document.body,{childList:true,subtree:true});
 /* profondità allo scorrere: le sezioni salgono a velocità leggermente diverse */
 const secs=[...document.querySelectorAll("section")].filter(e=>!lock.has(e)).slice(0,30);
 let ticking=false;addEventListener("scroll",()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{const vh=innerHeight;
  secs.forEach((sc,i)=>{const r=sc.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;const k=((r.top+r.height/2)-vh/2)/vh;sc.style.translate=`0 ${(k*-14*((i%3)+1)/2).toFixed(1)}px`});ticking=false})},{passive:true});
})();
})();
