/* Atlante sincronico – Globo storico a tutto schermo (sul modello di Chronas):
   confini politici colorati anno per anno, nomi degli Stati, eventi dell'Atlante, linea del tempo.
   Confini: Cliopatria (Seshat Global History Databank), CC BY 4.0, ricostruzione semplificata.
   Terre emerse: Natural Earth (pubblico dominio), tramite Datamaps. */
(function(){
"use strict";
if(!window.THREE)return;
const T=THREE,RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const A=()=>Object.assign({},window.__ATL||{},window.__ATLX||{});
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fy=y=>y<0?`${-y} a.C.`:String(y);
const css=`
#gx{position:fixed;inset:0;z-index:2500;background:radial-gradient(120% 90% at 50% 30%,#0c1d36 0,#050a14 70%);color:#e9fbff;font:14px/1.45 "Space Grotesk",Inter,system-ui,sans-serif;display:flex;flex-direction:column}
#gx[hidden]{display:none}
#gx .gtop{display:flex;align-items:center;gap:12px;padding:10px 14px;background:linear-gradient(#050a14ee,#050a1400);position:absolute;left:0;right:0;top:0;z-index:3;pointer-events:none}
#gx .gtop>*{pointer-events:auto}
#gx h2{font-size:17px;margin:0;font-weight:700;letter-spacing:.02em}
#gx h2::after{display:none}
#gx .gy{font-family:Orbitron,system-ui,sans-serif;font-size:30px;color:#4de8ff;text-shadow:0 0 14px rgba(77,232,255,.7);margin-left:auto}
#gx button{font:inherit;color:#e9fbff;background:rgba(14,22,38,.6);border:1px solid rgba(77,232,255,.45);border-radius:12px;padding:6px 11px;cursor:pointer;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
#gx button:hover{border-color:#4de8ff;box-shadow:0 0 16px rgba(77,232,255,.45)}
#gx .gmode{display:flex;gap:6px;flex-wrap:wrap}#gx .gmode button{font-size:13px;padding:5px 10px;border-radius:16px}#gx .gmode button.on{background:linear-gradient(120deg,rgba(77,232,255,.4),rgba(167,123,255,.4));border-color:#4de8ff;box-shadow:0 0 16px rgba(77,232,255,.45)}
#gx .gx-x{font-size:20px;line-height:1;padding:4px 11px}
#gx .gcv{position:absolute;left:0;right:0;top:0;bottom:0;cursor:grab;touch-action:none;overflow:hidden}
#gx .gcv:active{cursor:grabbing}
#gx .gcv canvas{position:absolute;inset:0;display:block;width:100%!important;height:100%!important}
#gx .gbot{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:10px 14px 14px;background:linear-gradient(#050a1400,#050a14f0 40%)}
#gx .grow{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
#gx input[type=range]{flex:1;min-width:180px;accent-color:#4de8ff}
#gx .gep{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
#gx .gep button{font-size:12px;padding:4px 9px;border-radius:14px}
#gx .gep button.on{background:linear-gradient(120deg,rgba(77,232,255,.35),rgba(167,123,255,.35));border-color:#4de8ff}
#gx .ginfo{position:absolute;right:14px;top:64px;width:min(340px,88vw);max-height:calc(100% - 200px);overflow:auto;z-index:3;background:rgba(8,14,28,.82);border:1px solid rgba(77,232,255,.38);border-radius:16px;padding:12px 14px;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 0 30px -8px rgba(77,232,255,.35)}
#gx .ginfo[hidden]{display:none}
#gx .ginfo h3{margin:.1em 0 .3em;font-size:17px;color:#bff6ff}
#gx .ginfo a{color:#7fe9ff}
#gx .ginfo .ev{padding:6px 0;border-top:1px solid rgba(77,232,255,.15);cursor:pointer}
#gx .ginfo .ev:hover{color:#4de8ff}
#gx .gsrc{font-size:11px;color:rgba(200,235,255,.6);margin-top:6px}
#gx .gmsg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;background:rgba(8,14,28,.8);border:1px solid rgba(77,232,255,.38);border-radius:12px;padding:8px 14px;pointer-events:none}
#gx .gmsg[hidden]{display:none}
#gx .gtip{position:absolute;z-index:4;pointer-events:none;background:rgba(5,12,26,.9);border:1px solid rgba(77,232,255,.5);border-radius:10px;padding:5px 9px;font-size:13px;max-width:280px}
#gx .gtip[hidden]{display:none}
#gx .gtip b{color:#4de8ff;margin-right:6px}
@keyframes gx-bob{0%{translate:0 0}50%{translate:var(--fx,1px) calc(var(--fa,5px)*-1)}100%{translate:calc(var(--fx,1px)*-1) var(--fa,5px)}}
#gx .gtop h2,#gx .gy,#gx .gx-x,#gx .grow button,#gx .gep button,#gx .ginfo{animation:gx-bob var(--fd,6s) ease-in-out var(--fdl,0s) infinite alternate;will-change:translate}
#gx .grow button:hover,#gx .gep button:hover,#gx .ginfo:hover{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){#gx *{animation:none!important}}
#gx .cnb{position:absolute;inset:0;pointer-events:none;overflow:hidden;display:none}#gx.cn .cnb{display:block}
#gx .cnb svg{position:absolute;inset:0;width:100%;height:100%}#gx .cnb line{stroke-width:1.5;opacity:.75}
#gx .cnb .cnl{position:absolute;left:0;top:0;display:block;max-width:190px;padding:7px 11px;border-radius:12px;border:1.5px solid;background:rgba(5,11,24,.9);color:#fff;font:600 14px/1.22 Inter,system-ui,sans-serif;text-align:left;backdrop-filter:none;-webkit-backdrop-filter:none;animation:none;box-shadow:none}
#gx .cnb button.cnl{pointer-events:auto;cursor:pointer}#gx .cnb .cnl i{display:block;font:600 12px/1.3 Inter,system-ui,sans-serif;font-style:normal}
#gx .cnl.c{border-color:#ffb340}#gx .cnl.c i{color:#ffb340}#gx .cnl.k{border-color:#4fe08a}#gx .cnl.k i{color:#4fe08a}#gx .cnl.a{border-color:rgba(124,196,255,.7)}#gx .cnl.a i{color:#7cc4ff}
#gx .cnb .cnl.m{background:#fff;color:#000;border-color:#fff;font-size:15px}#gx .cnl.m i{color:#444}
#gx .cnb button.cnl:is(:hover,:focus-visible){background:#fff;color:#000}
#gx.cn .gbot{display:none}#gx.cn .ginfo{animation:none;font:16px/1.45 Inter,system-ui,sans-serif;background:rgba(8,14,28,.94);max-height:calc(100% - 84px);width:min(372px,40vw);box-sizing:border-box}#gx.cn .ginfo h3{font:700 22px/1.15 Inter,system-ui,sans-serif;color:#fff;letter-spacing:-.02em;margin:0 0 8px}#gx.cn .ginfo p{margin:0 0 10px}#gx .cny{color:#c9d3e8;font-weight:600}#gx.cn .cny{margin:0!important}
#gx.cn .ginfo h4{margin:18px 0 4px;font:700 17px/1.3 Inter,system-ui,sans-serif}#gx h4.c,#gx h4.c button{color:#ffb340!important}#gx h4.k,#gx h4.k button{color:#4fe08a!important}#gx h4.a button{color:#7cc4ff!important}
#gx.cn .ginfo h4 button{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;min-height:44px;padding:0;border:0;background:none;font:inherit;text-align:left;box-shadow:none}#gx.cn h4 button span{font-size:14px;font-weight:500;color:#aebbd2;text-decoration:underline;text-underline-offset:3px}
#gx.cn .ginfo .ev{padding:11px 0 11px 12px;border-top:0;border-left:3px solid #56627a;margin:0 0 8px;font-weight:600}#gx.cn .ev.c{border-color:#ffb340}#gx.cn .ev.k{border-color:#4fe08a}#gx.cn .ev.a{border-color:#7cc4ff}#gx.cn .ev b{color:#c9d3e8;font-weight:600}#gx.cn .ev small{display:block;margin-top:3px;font-size:14px;font-weight:400;line-height:1.4;color:#c9d3e8}#gx.cn .ginfo .ev:focus-visible{outline:3px solid #6cb4ff;outline-offset:2px}
#gx .cnf{margin:-2px 0 12px;color:#aebbd2;font-size:14px}#gx .cnf summary{cursor:pointer;min-height:34px;display:flex;align-items:center;list-style:none;font-weight:600}#gx .cnf summary::-webkit-details-marker{display:none}#gx .cnf summary:after{content:"›";margin-left:8px;transform:rotate(90deg)}#gx .cnf[open] summary:after{transform:rotate(-90deg)}#gx .cnf p{margin:0;display:grid;gap:4px}#gx .cnf p>span{display:none}#gx .cnf a{color:#8fd0ff;padding:5px 0;text-decoration:underline;text-underline-offset:3px;line-height:1.35}#gx .cnv{margin:10px 0 2px}#gx.cn .ginfo .gsrc{font-size:13px;color:#aebbd2;margin-top:14px}#gx .cnn{color:#aebbd2;font-size:14px}
#gx.cn .ginfo>button{min-height:44px;font:600 15px Inter,system-ui,sans-serif;border-radius:99px;padding:0 16px}#gx.cn .ginfo>.cno,#gx.cn .ginfo>.cnr{background:#fff;color:#000;border-color:#fff}#gx.cn .ginfo>.cnk{display:block;max-width:100%;margin:0 0 12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#gx.cn .ginfo>.cnr{margin-top:8px}
#gx .cnq{display:block;margin:12px 0 6px;font-weight:600;font-size:14px}#gx .cnq input{display:block;width:100%;min-height:46px;margin-top:6px;padding:0 14px;border-radius:12px;border:1px solid rgba(150,195,255,.45);background:#0a1530;color:#fff;font:16px Inter,system-ui,sans-serif;box-sizing:border-box}
@media (max-width:700px){#gx.cn .gcv{bottom:41%!important}#gx.cn .ginfo{left:0;right:0;bottom:0;top:auto;width:auto;max-height:none;height:41%;box-sizing:border-box;border-radius:20px 20px 0 0;padding:14px 16px 24px}#gx .cnb .cnl{max-width:138px;font-size:13px;padding:6px 9px}#gx .cnb .cnl.m{font-size:14px}#gx.cn #gx-y{display:none}#gx.cn .gx-x{position:absolute;right:14px;top:6px;min-width:44px;min-height:44px}#gx.cn .gtop h2{min-height:34px}}
@media(max-width:700px){#gx .gmode button{font-size:11px;padding:4px 7px}#gx .gtop{flex-wrap:wrap}#gx .gy{font-size:22px}#gx h2{font-size:14px}#gx .gcv{bottom:150px}#gx .ginfo{top:auto;bottom:206px;max-height:36%}#gx .gep{flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px}#gx .gep button{white-space:nowrap;flex:0 0 auto}#gx .grow button{padding:5px 8px}#gx .gsrc .lng{display:none}}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const ov=document.createElement("div");ov.id="gx";ov.hidden=true;ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Globo storico");
ov.innerHTML=`<div class="gtop"><h2>🌍 Globo storico</h2><span class="gmode" id="gx-md"><button type="button" data-m="confini" class="on">🗺️ Confini</button><button type="button" data-m="cosmo">🪐 Cosmo</button><button type="button" data-m="viaggi">🧭 Viaggi</button><button type="button" data-m="legami">🔗 Connessioni</button></span><span class="gy" id="gx-y">1789</span><button class="gx-x" id="gx-x" type="button" aria-label="Chiudi">×</button></div>
<div class="gcv" id="gx-c"><div class="gmsg" id="gx-m" hidden></div><div class="gtip" id="gx-t" hidden></div></div>
<div class="ginfo" id="gx-i" hidden></div>
<div class="gbot"><div class="grow"><button type="button" id="gx-pl" aria-label="Avvia">▶</button><button type="button" id="gx-m100">−100</button><button type="button" id="gx-m10">−10</button>
<input type="range" id="gx-r" min="-3500" max="2026" step="1" aria-label="Anno"><button type="button" id="gx-p10">+10</button><button type="button" id="gx-p100">+100</button></div>
<div class="gep" id="gx-e"></div>
<div class="gsrc">Confini: Cliopatria (Seshat), CC BY 4.0 · ricostruzione semplificata, non confini esatti<span class="lng"> · Dal 2012: luci delle città, NASA Black Marble · Terre emerse: Natural Earth · Punti: schede dell'Atlante · Trascina per ruotare, rotella o due dita per ingrandire, tocca uno Stato o un punto.</span></div></div>`;
document.body.appendChild(ov);
const $=s=>ov.querySelector(s);
const EP=[["Antichità",-500],["Impero romano",117],["Alto Medioevo",800],["Mongoli",1279],["Scoperte",1500],["Rivoluzioni",1789],["Imperi",1900],["Guerra fredda",1962],["Oggi",2020]];
EP.length;$("#gx-e").innerHTML=EP.map(([n,y])=>`<button type="button" data-y="${y}">${n} · ${fy(y)}</button>`).join("");

ov.querySelectorAll(".gtop h2,.gy,.gx-x,.grow button,.gep button,.ginfo").forEach(e=>{const r=(a,b)=>a+Math.random()*(b-a);e.style.setProperty("--fd",r(4.5,8).toFixed(1)+"s");e.style.setProperty("--fdl",(-r(0,7)).toFixed(1)+"s");e.style.setProperty("--fa",(e.classList.contains("ginfo")?r(3,5):r(4,7)).toFixed(1)+"px");e.style.setProperty("--fx",r(-2,2).toFixed(1)+"px")});
let R,sc,cam,G,earth,tex,cnv,ctx,atm,pins,labs,built=false,run=false,Y=1789,dist=3.1,yaw=0,pitch=.35,vy=0,drag=null,landF=null,tmr=null,play=null;
const W=4096,H=2048;let MODE="confini",night=null,glowT=null,cosmo=null;
const SUBN={st:"Stati e imperi",ri:"Rivoluzioni",tr:"Trattati",gu:"Battaglie",co:"Conquiste",vi:"Violenze di massa",ro:"Rotte e commerci",es:"Esplorazioni",fi:"Crisi economiche",sc:"Scienza",ma:"Matematica",ps:"Psicologia",ge:"Geografia",sp:"Spazio",rb:"Robotica e IA",me:"Medicina",fc:"Fisica e chimica",bi:"Biologia",in:"Invenzioni",tp:"Trasporti",re:"Religioni",di:"Diritti",ar:"Arte e sapere",ep:"Popolazione e migrazioni",cl:"Clima",en:"Energia",ac:"Accordi ambientali"};
const THC={pol:"#6f9bff",war:"#ff6b6b",com:"#f0b84a",sci:"#4fd1c5",cul:"#c58cff",env:"#7bd88f"};
function glowTex(){if(glowT)return glowT;const c=document.createElement("canvas");c.width=c.height=128;const g=c.getContext("2d"),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,240,1)");r.addColorStop(.18,"rgba(255,225,140,.95)");r.addColorStop(.45,"rgba(255,170,60,.35)");r.addColorStop(1,"rgba(255,140,30,0)");g.fillStyle=r;g.fillRect(0,0,128,128);glowT=new T.CanvasTexture(c);return glowT}
function nightTex(){if(night)return night;/* Terra senza luci moderne né confini di oggi: vale per ogni epoca */
 const c=document.createElement("canvas"),w=c.width=2048,h=c.height=1024,g=c.getContext("2d"),o=g.createLinearGradient(0,0,0,h);o.addColorStop(0,"#0a2140");o.addColorStop(.5,"#0f3157");o.addColorStop(1,"#0a2140");g.fillStyle=o;g.fillRect(0,0,w,h);
 if(landF&&window.d3){const q=d3.geo.path().projection(d3.geo.equirectangular().scale(w/(2*Math.PI)).translate([w/2,h/2]).precision(.2)).context(g);g.fillStyle=g.strokeStyle="#33604c";g.lineWidth=1;landF.forEach(e=>{g.beginPath();q(e);g.fill();g.stroke()})}
 night=new T.CanvasTexture(c);night.encoding=T.sRGBEncoding;night.anisotropy=8;return night}
const v3=(la,lo,r)=>{const p=(90-la)*Math.PI/180,th=(lo+180)*Math.PI/180;return new T.Vector3(-r*Math.sin(p)*Math.cos(th),r*Math.cos(p),r*Math.sin(p)*Math.sin(th))};
function build(){
 const host=$("#gx-c");
 try{R=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){$("#gx-m").hidden=false;$("#gx-m").textContent="Il tuo dispositivo non supporta la grafica 3D.";return false}
 R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;host.prepend(R.domElement);
 sc=new T.Scene();cam=new T.PerspectiveCamera(35,1,.05,100);
 G=new T.Group();sc.add(G);
 cnv=document.createElement("canvas");cnv.width=W;cnv.height=H;ctx=cnv.getContext("2d");
 tex=new T.CanvasTexture(cnv);tex.encoding=T.sRGBEncoding;tex.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());
 earth=new T.Mesh(new T.SphereGeometry(1,128,96),new T.MeshBasicMaterial({map:tex}));G.add(earth);
 atm=new T.Mesh(new T.SphereGeometry(1.09,64,48),new T.ShaderMaterial({transparent:true,side:T.BackSide,depthWrite:false,blending:T.AdditiveBlending,uniforms:{c:{value:new T.Color(0x4de8ff)}},
  vertexShader:"varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
  fragmentShader:"uniform vec3 c;varying vec3 vN;void main(){float i=pow(max(0.,.65-dot(vN,vec3(0,0,1.))),3.)*.9;gl_FragColor=vec4(c*i,i);}"}));sc.add(atm);
 pins=new T.Group();G.add(pins);labs=new T.Group();G.add(labs);
 /* stelle */
 const sg=new T.BufferGeometry(),sp=[];for(let i=0;i<1500;i++){const v=new T.Vector3().randomDirection?new T.Vector3().randomDirection():new T.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();v.multiplyScalar(30+Math.random()*20);sp.push(v.x,v.y,v.z)}
 sg.setAttribute("position",new T.Float32BufferAttribute(sp,3));sc.add(new T.Points(sg,new T.PointsMaterial({color:0x9fe8ff,size:.08,transparent:true,opacity:.7})));
 try{const topo=window.Datamap&&Datamap.prototype.worldTopo;if(topo&&window.topojson)landF=topojson.feature(topo,topo.objects.world).features}catch(e){}
 const ro=new ResizeObserver(size);ro.observe(host);size();
 /* comandi */
 host.addEventListener("pointerdown",e=>{drag={x:e.clientX,y:e.clientY,m:0,id:e.pointerId};host.setPointerCapture(e.pointerId);vy=0});
 host.addEventListener("pointermove",e=>{if(drag&&drag.id===e.pointerId&&!pinch){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.m+=Math.abs(dx)+Math.abs(dy);const k=.0035*(dist-.95);yaw+=dx*k;pitch=Math.max(-1.3,Math.min(1.3,pitch+dy*k));vy=dx*k;drag.x=e.clientX;drag.y=e.clientY;$("#gx-t").hidden=true;return}hover(e)});
 host.addEventListener("pointerup",e=>{const d=drag;drag=null;if(d&&d.m<6)click(e)});
 host.addEventListener("wheel",e=>{e.preventDefault();cnTw=null;dist=Math.max(1.25,Math.min(MODE==="cosmo"?12:5,dist*(1+Math.sign(e.deltaY)*.08)))},{passive:false});
 let pinch=null;const pts=new Map();
 host.addEventListener("pointerdown",e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const [a,b]=[...pts.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),dist}}});
 host.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);if(pinch&&pts.size===2){const [a,b]=[...pts.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);dist=Math.max(1.25,Math.min(MODE==="cosmo"?12:5,pinch.dist*pinch.d/d))}});
 const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null};host.addEventListener("pointerup",up);host.addEventListener("pointercancel",up);
 addEventListener("atlante:confini",()=>{if(!ov.hidden)sched()});
 built=true;return true;
}
function size(){const h=$("#gx-c");const w=h.clientWidth||1,hh=h.clientHeight||1;R.setSize(w,hh,false);cam.aspect=w/hh;/* con il pannello delle connessioni aperto il globo si sposta a sinistra */if(MODE==="legami"&&innerWidth>=700)cam.setViewOffset(w,hh,Math.min(394,w*.42)/2,0,w,hh);else cam.clearViewOffset();cam.updateProjectionMatrix()}
/* disegno della mappa dell'anno */
/* ===== Viaggi delle idee: strumenti, tecniche e arti che attraversano i continenti ===== */
const W_=n=>"https://en.wikipedia.org/wiki/"+n;
const VG=[
{n:"La carta",ic:"📜",c:"#f5f5dc",y0:105,p:[[34.62,112.45,"Cina",105],[39.65,66.96,"Samarcanda",751],[33.31,44.36,"Baghdad",794],[30.04,31.24,"Il Cairo",900],[38.98,-0.52,"Spagna",1150],[43.34,12.9,"Fabriano",1276]],
 d:"Inventata in Cina, la carta arriva a Samarcanda nell'VIII secolo; da lì passa a Baghdad, dove sorgono grandi cartiere, poi al Cairo, alla Spagna musulmana e infine a Fabriano, da cui si diffonde in Europa.",
 s:[["Robert C. Williams Museum of Papermaking (Georgia Tech), The Birth of Papermaking","https://paper.gatech.edu/index.php/early-papermaking"],["UNESCO, Silk Roads: The importance of paper making technology","https://fr.unesco.org/silkroad/node/11083"]]},
{n:"Dall'oud al liuto",ic:"🪕",c:"#ffb347",y0:800,p:[[33.31,44.36,"Baghdad",800],[37.88,-4.78,"Córdoba",850],[39.86,-4.03,"Toledo",1283],[43.77,11.25,"Firenze",1450]],
 d:"L'oud arabo arriva in Spagna con i Mori nel IX secolo; dal Duecento si distingue il liuto europeo, che nel Rinascimento diventa lo strumento più amato delle corti.",
 s:[["The Metropolitan Museum of Art, The Lute","https://www.metmuseum.org/essays/the-lute"],["Yale Collection of Musical Instruments, Oud","https://music.yale.edu/browse-collection/oud-45501977"]]},
{n:"Le radici africane del banjo",ic:"🎶",c:"#ff6b6b",y0:1600,p:[[13.45,-16.58,"Senegambia",1600],[18.1,-77.3,"Caraibi",1680],[37.27,-76.7,"Virginia",1750]],
 d:"Strumenti a corda con la cassa di zucca dell'Africa occidentale, come l'akonting, attraversano l'Atlantico con le persone schiavizzate: nei Caraibi e in Nord America nasce il banjo, creazione afroamericana.",
 s:[["Smithsonian Music, Banjos","https://music.si.edu/spotlight/banjos-smithsonian"],["National Park Service, Blue Ridge Parkway, The Banjo","https://home.nps.gov/blri/learn/historyculture/the-banjo.htm"]]},
{n:"Il pianoforte",ic:"🎹",c:"#bf5af2",y0:1700,p:[[43.77,11.25,"Firenze",1700],[48.21,16.37,"Vienna",1780],[51.51,-0.13,"Londra",1790]],
 d:"Bartolomeo Cristofori inventa il pianoforte a Firenze intorno al 1700; alla fine del Settecento è lo strumento di Mozart e Beethoven a Vienna e delle grandi fabbriche di Londra.",
 s:[["The Metropolitan Museum of Art, The Pianofortes of Bartolomeo Cristofori","https://www.metmuseum.org/essays/the-piano-the-pianofortes-of-bartolomeo-cristofori-1655-1731"],["Wikipedia, Piano",W_("Piano")]]},
{n:"Il dagherrotipo",ic:"📷",c:"#64d2ff",y0:1839,p:[[48.857,2.337,"Parigi",1839],[40.71,-74.0,"New York",1839]],
 d:"Presentato a Parigi nel 1839, il procedimento di Daguerre viene reso pubblico e in pochi mesi si fanno dagherrotipi anche negli Stati Uniti.",
 s:[["The Metropolitan Museum of Art, Daguerre and the Invention of Photography","https://www.metmuseum.org/essays/daguerre-1787-1851-and-the-invention-of-photography"],["Wikipedia, Daguerreotype",W_("Daguerreotype")]]},
{n:"Le stampe giapponesi in Europa",ic:"🌊",c:"#5ac8fa",y0:1853,p:[[35.68,139.77,"Edo",1853],[48.86,2.35,"Parigi",1867]],
 d:"Dopo la riapertura dei porti giapponesi (1853) le stampe ukiyo-e arrivano in Europa; all'Esposizione di Parigi del 1867 il Giappone ha un padiglione, e Monet, Degas e van Gogh ne sono ispirati.",
 s:[["The Metropolitan Museum of Art, Japonisme","https://www.metmuseum.org/essays/japonisme"],["Wikipedia, Japonisme",W_("Japonisme")]]},
{n:"Il cinema arriva in India",ic:"🎬",c:"#ffd60a",y0:1895,p:[[48.87,2.33,"Parigi",1895],[18.93,72.83,"Bombay",1896]],
 d:"Pochi mesi dopo la prima proiezione a Parigi, il 7 luglio 1896 i film dei Lumière vengono proiettati al Watson's Hotel di Bombay: comincia la storia del cinema in India.",
 s:[["Wikipedia, Cinema of India",W_("Cinema_of_India")],["Deccan Herald, Beginning of the dream world: Indian cinema","https://www.deccanherald.com/features/beginning-dream-world-2330920"]]},
{n:"Il tango conquista Parigi",ic:"💃",c:"#ff375f",y0:1880,p:[[-34.6,-58.38,"Buenos Aires",1880],[48.86,2.35,"Parigi",1912]],
 d:"Nato nei quartieri popolari del Río de la Plata, il tango attraversa l'oceano e prima della Grande guerra diventa una moda nei saloni di Parigi, da cui torna in Argentina come ballo rispettabile.",
 s:[["Wikipedia, Tango",W_("Tango")],["UNESCO, Tango","https://ich.unesco.org/en/RL/00258"]]},
{n:"Il jazz risale il Mississippi",ic:"🎷",c:"#30d158",y0:1900,p:[[29.96,-90.07,"New Orleans",1900],[41.88,-87.63,"Chicago",1922],[40.71,-74.0,"New York",1925],[48.86,2.35,"Parigi",1925]],
 d:"Dal New Orleans di inizio Novecento il jazz segue i musicisti afroamericani verso Chicago e New York e negli anni Venti arriva in Europa.",
 s:[["Wikipedia, Jazz",W_("Jazz")],["National Park Service, New Orleans Jazz National Historical Park","https://www.nps.gov/jazz/"]]}
];
let vg=null,vgSel=-1;
/* ===== Mappa delle connessioni: un fatto al centro, i fili verso quelli che lo hanno causato, che ne sono nati o che gli somigliano.
   Si tocca un nome e quello diventa il centro. I legami sono gli stessi della sezione Cause e conseguenze (rete.js). ===== */
let cnD=3,cg=null,cnId=null,cnVia=[],cnL=[],cnTw=null,cnOff={},cnAll={},cnSol=false;
const CNC={c:"#ffb340",k:"#4fe08a",a:"#7cc4ff"},CNN={c:"Da dove viene",k:"A che cosa ha portato",a:"Altri legami"},CNT={per:"Stesse persone",rot:"Stessi luoghi e scambi",ide:"Stesse idee",sto:"Stesso contesto"};
const CNP=["Caduta del Muro di Berlino","Fine dell'Unione Sovietica","Rivoluzione francese","Colombo a Guanahani","Prima guerra mondiale","Apollo 11"];
const cnBox=document.createElement("div");cnBox.className="cnb";cnBox.innerHTML='<svg aria-hidden="true"></svg>';$("#gx-c").appendChild(cnBox);
["pointerdown","pointerup"].forEach(n=>cnBox.addEventListener(n,e=>{if(e.target.closest("button"))e.stopPropagation()}));
cnBox.addEventListener("click",e=>{const b=e.target.closest("[data-cg]");if(b)cnGo(+b.dataset.cg)});
const cnE=id=>{const a=A();return a.E&&a.E[id]};
function cnRows(id){const r=window.__RETE&&__RETE.legami&&__RETE.legami(id);if(!r)return[];const out=[];["c","k","a"].forEach(g=>r[g].forEach(x=>{if(x.e&&x.e.la!=null)out.push({g,e:x.e,x:x.x,t:x.t,s:x.s||[],ok:(x.s||[]).length>1})}));return out}
/* quali legami stanno sul globo: prima cause e conseguenze, poi gli altri, sempre i più vicini nel tempo */
function cnPick(){const c=cnE(cnId),m=innerWidth<700?8:14,R0=cnRows(cnId).filter(r=>!cnOff[r.g]&&(!cnSol||r.ok)),d=r=>Math.abs(r.e.y-c.y),by=g=>R0.filter(r=>r.g===g).sort((p,q)=>d(p)-d(q)),q={c:by("c"),k:by("k"),a:by("a")},o=[];
 while(o.length<m&&(q.c.length||q.k.length||q.a.length)){["c","k"].forEach(g=>{if(o.length<m&&q[g].length)o.push(q[g].shift())});if(o.length<m&&q.a.length&&(o.length>5||!(q.c.length||q.k.length)))o.push(q.a.shift())}return o}
function cnClear(){if(cg){G.remove(cg);cg.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});cg=null}cnL=[];cnBox.querySelectorAll(".cnl").forEach(b=>b.remove());cnBox.firstChild.innerHTML=""}
function cnArc(a,b){const A0=v3(a.la,a.lo,1),B0=v3(b.la,b.lo,1),ang=A0.angleTo(B0);if(ang<.012)return null;const h=.03+ang*.26,n=Math.max(24,Math.round(ang*40)),p=[];
 let ax=new T.Vector3().crossVectors(A0,B0);if(ax.lengthSq()<1e-6)ax.set(0,1,0);ax.normalize();
 for(let i=0;i<=n;i++){const t=i/n;p.push(A0.clone().applyAxisAngle(ax,ang*t).multiplyScalar(1.008+Math.sin(Math.PI*t)*h))}return p}
function cnDraw(){cnClear();clearLabs();while(pins.children.length)pins.remove(pins.children[0]);const c=cnE(cnId);if(!c)return;
 cg=new T.Group();G.add(cg);const gt=glowTex(),kz=Math.min(1,(cnD-1)/2),dot=(e,col,sz)=>{sz*=kz;const s=new T.Sprite(new T.SpriteMaterial({map:gt,color:col,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));s.scale.set(sz,sz,1);s.position.copy(v3(e.la,e.lo,1.015));s.renderOrder=7;cg.add(s);
  const m=new T.Mesh(new T.SphereGeometry(sz*.15,14,10),new T.MeshBasicMaterial({color:col}));m.position.copy(v3(e.la,e.lo,1.01));cg.add(m)};
 const SV="http://www.w3.org/2000/svg",lab=(e,g,main)=>{const b=document.createElement(main?"span":"button");b.className="cnl "+(main?"m":g);if(!main){b.type="button";b.dataset.cg=e.id;b.setAttribute("aria-label",CNN[g]+": "+e.n+", "+fy(e.y))}b.innerHTML=`<i>${esc(fy(e.y))}</i>${esc(e.n)}`;cnBox.appendChild(b);
  const l=document.createElementNS(SV,"line");l.setAttribute("stroke",main?"#fff":CNC[g]);cnBox.firstChild.appendChild(l);cnL.push({b,l,p:v3(e.la,e.lo,1.015),s:0,w:0,h:0})};
 lab(c,"m",true);dot(c,"#ffffff",.1);
 cnPick().forEach(r=>{const col=CNC[r.g],pts=r.g==="c"?cnArc(r.e,c):cnArc(c,r.e);dot(r.e,col,.075);lab(r.e,r.g);
  if(pts){const cv=new T.CatmullRomCurve3(pts),m=new T.Mesh(new T.TubeGeometry(cv,pts.length*2,(r.ok?.0048:.0018)*kz,8),new T.MeshBasicMaterial({color:col,transparent:true,opacity:r.ok?.95:.5}));m.renderOrder=6;cg.add(m);
   if(!RM&&r.ok){const s=new T.Sprite(new T.SpriteMaterial({map:gt,color:0xffffff,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));s.scale.set(.05*kz,.05*kz,1);s.renderOrder=8;s.userData.vgPts=pts;s.userData.t=Math.random();cg.add(s)}}})}
/* il globo gira fino a mostrare il centro e i suoi fili */
function cnFocus(){const c=cnE(cnId),l=cnPick(),v=v3(c.la,c.lo,1).multiplyScalar(2.2+l.length*.6),me=v3(c.la,c.lo,1);l.forEach(r=>{const q=v3(r.e.la,r.e.lo,1);if(q.angleTo(me)<1.9)v.add(q)});v.normalize();
 const la=Math.asin(Math.max(-1,Math.min(1,v.y))),lo=Math.atan2(v.z,-v.x)-Math.PI;let mx=.18;l.forEach(r=>{const g=q0(r).angleTo(v);if(g<1.6)mx=Math.max(mx,g)});mx=Math.max(mx,me.angleTo(v));
 const mob=innerWidth<700,d=cnD=Math.max(mob?2.5:2.05,Math.min(mob?4.9:3.6,(mob?1.65:1.35)+mx*(mob?2.9:2.05)));let y=-(Math.PI/2)-lo;while(y-yaw>Math.PI)y-=2*Math.PI;while(y-yaw<-Math.PI)y+=2*Math.PI;
 const t={y,p:Math.max(-1.25,Math.min(1.25,la)),d};if(RM){yaw=t.y;pitch=t.p;dist=t.d;cnTw=null}else cnTw=t;vy=0;function q0(r){return v3(r.e.la,r.e.lo,1)}}
function cnGo(id,back){const e=cnE(id);if(!e||e.la==null)return;if(!back&&cnId!=null&&cnId!==id){const i=cnVia.indexOf(id);cnVia=i>=0?cnVia.slice(0,i):cnVia.concat(cnId).slice(-30)}cnId=id;cnAll={};$("#gx-t").hidden=true;
 setYear(e.y,"app");cnFocus();cnDraw();cnPanel();const I=$("#gx-i");I.scrollTop=0}
function cnPanel(){const I=$("#gx-i");I.hidden=false;
 const S0='<label class="cnq"><span>Cerca un fatto</span><input type="search" autocomplete="off" enterkeyhint="search" placeholder="Per esempio: Muro di Berlino"></label><div class="cns"></div>';
 if(cnId==null){const a=A(),l=CNP.map(n=>a.E.find(e=>e.n===n)).filter(Boolean);I.innerHTML='<h3>Mappa delle connessioni</h3><p>Scegli un fatto. Vedrai da dove viene e a che cosa ha portato. Poi tocca un nome sul globo e continua il viaggio.</p>'+S0+l.map(e=>`<div class="ev" role="button" tabindex="0" data-cg="${e.id}"><b>${esc(fy(e.y))}</b> ${esc(e.n)}</div>`).join("")+'<button type="button" class="cnr">Sorprendimi</button>'}
 else{const e=cnE(cnId),T0=cnRows(cnId),nk=T0.filter(r=>r.ok).length,R0=(cnSol?T0.filter(r=>r.ok):T0).sort((a,b)=>a.g==="a"&&b.g==="a"?b.ok-a.ok:0),pv=cnVia.length?cnE(cnVia[cnVia.length-1]):null;
  I.innerHTML=(pv?`<button type="button" class="cnk">‹ ${esc(pv.n)}</button>`:"")+`<p class="cny">${esc(fy(e.y))}</p><h3>${esc(e.n)}</h3><p>${esc(e.d||"")}</p><button type="button" class="cno">Apri la scheda</button><p class="cnv">🟢 ${nk} ${nk===1?"filo":"fili"} su ${T0.length} con almeno due fonti</p>${nk&&nk<T0.length?`<button type="button" class="cnz" aria-pressed="${cnSol}">${cnSol?"Mostra tutti i fili":"Solo quelli con due fonti"}</button>`:""}`+
  ["c","k","a"].map(g=>{const l=R0.filter(r=>r.g===g);if(!l.length)return g==="a"?"":`<h4 class="${g}">${CNN[g]}</h4><p class="cnn">${cnSol?"Nessun filo con due fonti da questa parte.":"Non c’è ancora un legame con le fonti."}</p>`;const m=cnAll[g]?l.length:g==="a"?3:4;
   return`<h4 class="${g}"><button type="button" data-off="${g}" aria-pressed="${!cnOff[g]}">${CNN[g]} <span>${cnOff[g]?"mostra i fili":"nascondi i fili"}</span></button></h4>`+l.slice(0,m).map(r=>`<div class="ev ${g}" role="button" tabindex="0" data-cg="${r.e.id}"><b>${esc(fy(r.e.y))}</b> ${esc(r.e.n)}<small>${r.t?esc(CNT[r.t]||"")+". ":""}${esc(r.x||"")}</small></div><details class="cnf"><summary>${r.ok?"🟢 "+(r.s.length===2?"Due fonti":r.s.length===3?"Tre fonti":r.s.length+" fonti"):"🟡 "+(r.s.length?"Una fonte sul legame":"Accostamento nostro")}</summary><p>${window.__RETE.prova(r,cnId)}</p></details>`).join("")+(l.length>m?`<button type="button" class="cnm" data-all="${g}">Mostra altri ${l.length-m}</button>`:"")}).join("")+
  '<p class="gsrc">I fili uniscono fatti collegati, non sono strade percorse. Filo pieno: almeno due fonti parlano di quel legame. Filo sottile: accostamento nostro, con le fonti dei due fatti.</p>'+S0}
 const q=I.querySelector(".cnq input"),s=I.querySelector(".cns"),nz=t=>String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/['’]/g," ");
 q.oninput=()=>{const v=nz(q.value.trim());s.innerHTML=v.length<2?"":(A().E.filter(e=>!e.hid&&e.la!=null&&nz(e.n).includes(v)).slice(0,6).map(e=>`<div class="ev" role="button" tabindex="0" data-cg="${e.id}"><b>${esc(fy(e.y))}</b> ${esc(e.n)}</div>`).join("")||"<p>Nessun fatto con questo nome.</p>")};q.onkeydown=e=>{e.stopPropagation();if(e.key==="Enter"){const b=s.querySelector("[data-cg]");if(b)cnGo(+b.dataset.cg)}}}
$("#gx-i").addEventListener("click",e=>{if(MODE!=="legami")return;const b=e.target.closest("[data-cg],button");if(!b)return;const d=b.dataset;
 if(d.cg!=null)return cnGo(+d.cg);if(b.matches(".cnk")){const id=cnVia.pop();return cnGo(id,true)}
 if(b.matches(".cnr")){const l=A().E.filter(x=>!x.hid&&x.la!=null&&cnRows(x.id).length>4);return cnGo(l[Math.floor(Math.random()*l.length)].id)}
 if(b.matches(".cno")){const id=cnId;close();return A().openModal(id)}
 if(b.matches(".cnz")){cnSol=!cnSol;cnFocus();cnDraw();cnPanel();return}
 if(d.off){cnOff[d.off]=!cnOff[d.off];cnFocus();cnDraw();const y=$("#gx-i").scrollTop;cnPanel();$("#gx-i").scrollTop=y;return}
 if(d.all){cnAll[d.all]=1;const y=$("#gx-i").scrollTop;cnPanel();$("#gx-i").scrollTop=y}});
$("#gx-i").addEventListener("keydown",e=>{if(MODE==="legami"&&(e.key==="Enter"||e.key===" ")&&e.target.matches(".ev[data-cg]")){e.preventDefault();cnGo(+e.target.dataset.cg)}});
/* nomi sempre leggibili: ogni etichetta cerca un posto libero vicino al suo punto; se non c'è, resta solo il punto */
const cnV=new T.Vector3(),CNS=[[0,-1],[0,1],[1,0],[-1,0],[1,-1],[-1,-1],[1,1],[-1,1],[0,-2],[0,2],[1,-2],[-1,-2],[1,2],[-1,2],[0,-3],[0,3],[1,-3],[-1,3],[1,3],[-1,-3]];
function cnLay(){const h=$("#gx-c"),W0=h.clientWidth,H0=h.clientHeight,mob=innerWidth<700,rx=mob?W0-6:W0-Math.min(394,W0*.42)-4,top=mob?96:62,put=[];
 cnL.forEach(o=>{cnV.copy(o.p).applyMatrix4(G.matrixWorld);const back=cnV.z<.12;cnV.project(cam);o.x=(cnV.x+1)/2*W0;o.y=(1-cnV.y)/2*H0;o.off=back||o.x<0||o.x>rx||o.y<top||o.y>H0;if(!o.off)put.push([o.x-5,o.y-5,o.x+5,o.y+5]);if(!o.w){o.w=o.b.offsetWidth;o.h=o.b.offsetHeight}});
 const hit=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
 cnL.forEach(o=>{let ok=null;if(!o.off){for(let i=-1;i<CNS.length&&!ok;i++){const s=i<0?o.s:i;const c=CNS[s],gx=16+Math.abs(c[1])*4,x=c[0]===0?o.x-o.w/2:c[0]>0?o.x+gx:o.x-gx-o.w,y=c[1]===0?o.y-o.h/2:c[1]<0?o.y-14-o.h-(-c[1]-1)*(o.h+6):o.y+14+(c[1]-1)*(o.h+6);
   const r=[x,y,x+o.w,y+o.h];if(x<6||r[2]>rx||y<top||r[3]>H0-6||put.some(p=>hit(r,p)))continue;ok=r;o.s=s}}
  if(!ok){o.b.style.visibility="hidden";o.l.style.display="none";return}put.push([ok[0]-3,ok[1]-3,ok[2]+3,ok[3]+3]);o.b.style.visibility="";o.b.style.transform=`translate(${ok[0].toFixed(1)}px,${ok[1].toFixed(1)}px)`;
  const ex=Math.max(ok[0],Math.min(ok[2],o.x)),ey=Math.max(ok[1],Math.min(ok[3],o.y));o.l.style.display="";o.l.setAttribute("x1",o.x);o.l.setAttribute("y1",o.y);o.l.setAttribute("x2",ex);o.l.setAttribute("y2",ey)})}
function cnTick(){if(cnTw&&!drag){const k=.075;yaw+=(cnTw.y-yaw)*k;pitch+=(cnTw.p-pitch)*k;dist+=(cnTw.d-dist)*k;if(Math.abs(cnTw.y-yaw)+Math.abs(cnTw.p-pitch)+Math.abs(cnTw.d-dist)<.002)cnTw=null}else if(drag)cnTw=null;
 if(cg)cg.children.forEach(o=>{const u=o.userData;if(u.vgPts){u.t=(u.t+.006)%1;const n=u.vgPts.length-1,f=u.t*n,i0=Math.floor(f);o.position.copy(u.vgPts[i0]).lerp(u.vgPts[Math.min(n,i0+1)],f-i0)}})}
function cnMode(){ov.classList.toggle("cn",MODE==="legami");if(MODE!=="legami"){cnClear();cnTw=null}size()}
function legamiApri(id){if(ov.hidden)open();MODE="legami";ov.querySelectorAll("#gx-md button").forEach(x=>x.classList.toggle("on",x.dataset.m==="legami"));if(cosmo){sc.remove(cosmo);cosmo=null}cnVia=[];cnId=null;cnOff={};cnMode();if(id!=null)cnGo(id);else{cnPanel();paint()}}
function vgPanel(){const I=$("#gx-i");I.hidden=false;
 if(vgSel<0){I.innerHTML=`<h3>🧭 Viaggi delle idee</h3><p style="opacity:.8">Strumenti, tecniche e arti che attraversano i continenti. Tocca un viaggio.</p>`+VG.map((v,i)=>`<div class="ev" data-v="${i}" role="button" tabindex="0"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${v.c};margin-right:8px"></span>${v.ic} ${esc(v.n)} <span style="float:right;opacity:.7">›</span></div>`).join("")+`<div class="gsrc">🟢 Le tappe hanno due fonti ciascuna · 🟡 le linee sono percorsi semplificati, non strade esatte.</div>`;
  I.querySelectorAll("[data-v]").forEach(d=>d.onclick=()=>{vgSel=+d.dataset.v;vgFocus();vgDraw();vgPanel()});return}
 const v=VG[vgSel];I.innerHTML=`<p><a href="#" id="vg-b">← Tutti i viaggi</a></p><h3>${v.ic} ${esc(v.n)}</h3><p>${esc(v.d)}</p>`+v.p.map(q=>`<div class="ev" style="cursor:default"><b>${esc(fy(q[3]))}</b> ${esc(q[2])}</div>`).join("")+
 `<p style="margin:.7em 0 .2em"><b>🟢 Fonti</b></p>`+v.s.map(s=>`<p style="margin:.2em 0"><a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])} ↗</a></p>`).join("")+`<div class="gsrc">🟡 La linea è un percorso semplificato tra le tappe.</div>`;
 $("#vg-b").onclick=e=>{e.preventDefault();vgSel=-1;vgDraw();vgPanel()}}
function vgFocus(){const v=VG[vgSel];if(!v)return;const a=v.p[0],b=v.p[v.p.length-1];const lo=(a[1]+b[1])/2,la=(a[0]+b[0])/2;yaw=-(Math.PI/2)-lo*Math.PI/180;pitch=Math.max(-.9,Math.min(.9,la*Math.PI/180*.8));vy=0}
function vgDraw(){if(vg){G.remove(vg);vg.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(o.material.map&&o.material.map!==glowT)o.material.map.dispose();o.material.dispose()}})}
 vg=new T.Group();G.add(vg);clearLabs();const gt=glowTex();
 VG.forEach((v,i)=>{const on=vgSel<0||vgSel===i,future=v.y0>Y;const col=new T.Color(v.c);const pts=[];
  for(let k=0;k<v.p.length-1;k++){const A0=v3(v.p[k][0],v.p[k][1],1),B0=v3(v.p[k+1][0],v.p[k+1][1],1);const ang=A0.angleTo(B0),h=.04+ang*.22;
   for(let t=0;t<=1.0001;t+=1/48){const p=A0.clone().lerp(B0,t).normalize().multiplyScalar(1.006+Math.sin(Math.PI*t)*h);if(k&&t===0)continue;pts.push(p)}}
  const ln=new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:col,transparent:true,opacity:!on?.12:future?.3:.95,depthWrite:false}));ln.renderOrder=6;vg.add(ln);
  v.p.forEach((q,k)=>{const s=new T.Sprite(new T.SpriteMaterial({map:gt,color:col,transparent:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,opacity:on?1:.25}));const sz=on?.07:.04;s.scale.set(sz,sz,1);s.position.copy(v3(q[0],q[1],1.012));s.renderOrder=7;vg.add(s);
   if(on&&(vgSel===i||k===0)){const L=mkLabel(vgSel===i?q[2]+" · "+fy(q[3]):v.ic+" "+v.n);L.userData.h=vgSel===i?.034:.028;L.position.copy(v3(q[0],q[1],1.05));labs.add(L)}});
  if(on&&!future&&!RM){const c=new T.Sprite(new T.SpriteMaterial({map:gt,color:0xffffff,transparent:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:false}));c.scale.set(.09,.09,1);c.renderOrder=8;c.userData.vgPts=pts;c.userData.t=Math.random();vg.add(c)}});
}
/* luci delle città: solo sul globo di oggi. La ripresa è del 2012: prima di quell'anno non si disegna niente */
let cit=null;
function luciOggi(){if(cit&&cit.ok){ctx.save();ctx.globalAlpha=.8;ctx.drawImage(cit.ok,0,0,W,H);ctx.restore();return}if(cit)return;cit={};
 const im=new Image();im.crossOrigin="anonymous";im.onerror=()=>{cit=null};im.onload=()=>{const c=document.createElement("canvas"),w=c.width=2048,h=c.height=1024,g=c.getContext("2d");g.drawImage(im,0,0,w,h);
  try{const d=g.getImageData(0,0,w,h),p=d.data;for(let i=0;i<p.length;i+=4){const a=Math.max(0,p[i]-45)*3;p[i]=255;p[i+1]=222;p[i+2]=160;p[i+3]=Math.min(255,a)}g.putImageData(d,0,0)}catch(e){return}
  cit.ok=c;if(Y>=2012)sched()};im.src="https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-night.jpg"}
function paint(){
 if(MODE!=="viaggi"&&vg){G.remove(vg);vg=null}
 if(MODE==="viaggi"){earth.material.map=nightTex();earth.material.color.set(0xd6dff0);earth.material.needsUpdate=true;$("#gx-m").hidden=true;while(pins.children.length)pins.remove(pins.children[0]);vgDraw();vgPanel();return}
 if(MODE==="cosmo"){buildCosmo();return}
 if(MODE==="luci"){earth.material.map=nightTex();earth.material.color.set(0xe2e9f5);earth.material.needsUpdate=true;$("#gx-m").hidden=true;oceanLabels();lights();return}
 earth.material.map=tex;earth.material.color.set(MODE==="legami"?0x66738f:0xffffff);earth.material.needsUpdate=true;
 const B=window.BORD;const msg=$("#gx-m");
 const og=ctx.createLinearGradient(0,0,0,H);og.addColorStop(0,"#0b2747");og.addColorStop(.5,"#123a63");og.addColorStop(1,"#0b2747");ctx.fillStyle=og;ctx.fillRect(0,0,W,H);
 ctx.strokeStyle="rgba(77,232,255,.10)";ctx.lineWidth=2;for(let lo=-180;lo<=180;lo+=15){const x=(lo+180)/360*W;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let la=-75;la<=75;la+=15){const y=(90-la)/180*H;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
 if(landF&&window.d3){const path=d3.geo.path().projection(d3.geo.equirectangular().scale(W/(2*Math.PI)).translate([W/2,H/2]).precision(.2)).context(ctx);ctx.fillStyle="#34475e";ctx.strokeStyle="rgba(190,230,255,.35)";ctx.lineWidth=1.5;landF.forEach(f=>{ctx.beginPath();path(f);ctx.fill();ctx.stroke()})}
 let ok=false;if(B&&B.has(Y)){ok=B.draw(ctx,W,H,Y,{fa:Y>=2012?.5:.86,sa:1,sl:86,lw:2.4})}
 if(Y>=2012)luciOggi();
 tex.needsUpdate=true;
 msg.hidden=ok;if(!ok)msg.textContent=B&&!B.has(Y)?"Carico i confini…":"Nessun confine disponibile per questo anno.";
 if(MODE==="legami"){clearLabs();return}
 labels(ok);events();vaiPin();
}
/* "Vedi sul globo": porta il globo grande sul luogo e sull'anno di un fatto o di una persona */
let vaiE=null;
function vaiPin(){if(!vaiE)return;const p=v3(vaiE.la,vaiE.lo,1.016),s=new T.Sprite(new T.SpriteMaterial({map:glowTex(),color:0xffffff,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));s.scale.set(.14,.14,1);s.position.copy(p);s.renderOrder=8;s.raycast=()=>{};pins.add(s);
 const m=new T.Mesh(new T.SphereGeometry(.016,16,12),new T.MeshBasicMaterial({color:0xffffff}));m.position.copy(p);if(vaiE.id!=null)m.userData.e=vaiE;pins.add(m)}
function vai(e){if(!e||e.la==null)return;window.__GX.open();if(!built)return;MODE="confini";cnMode();if(cosmo){sc.remove(cosmo);cosmo=null}ov.querySelectorAll("#gx-md button").forEach(x=>x.classList.toggle("on",x.dataset.m==="confini"));
 vaiE=e;const mob=innerWidth<700;yaw=-(Math.PI/2)-e.lo*Math.PI/180;pitch=Math.max(-1.2,Math.min(1.2,e.la*Math.PI/180-(mob?.22:0)));dist=mob?3.7:2.7;vy=0;setYear(e.y,"app");
 const I=$("#gx-i");I.hidden=false;I.innerHTML=`<h3>${esc(e.n)}</h3><p><b>${esc(e.yt||fy(e.y))}</b></p><p>${esc(mob?(String(e.d||"").match(/^.{40,}?[.!?](?= |$)/)||[e.d||""])[0]:e.d||"")}</p>${e.y<-3500?'<p style="opacity:.75">Il globo comincia dal 3500 a.C.: il punto indica solo il luogo.</p>':""}${e.id!=null?'<button type="button" id="gx-open">Torna alla scheda</button>':""}`;const b=$("#gx-open");if(b)b.onclick=()=>{close();const a=A();a&&a.openModal&&a.openModal(e.id)}}
function sched(){clearTimeout(tmr);tmr=setTimeout(paint,play?0:140)}
function mkLabel(txt,big){const c=document.createElement("canvas"),g=c.getContext("2d"),f=big?40:30,font=`700 ${f}px "Space Grotesk",Inter,system-ui,sans-serif`;g.font=font;
 const w=Math.ceil(g.measureText(txt).width)+16;c.width=w;c.height=f+12;g.font=font;g.lineJoin="round";g.lineWidth=7;g.strokeStyle="rgba(3,8,18,.85)";g.strokeText(txt,8,f*.86+4);g.fillStyle="#f2fdff";g.fillText(txt,8,f*.86+4);
 const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;const s=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false,depthTest:false}));s.renderOrder=10;s.userData.ar=w/c.height;return s}
function labels(ok){while(labs.children.length){const s=labs.children.pop();s.material.map.dispose();s.material.dispose()}
 const B=window.BORD;if(!ok||!B)return;const rs=(B.act(Y)||[]).slice().sort((a,b)=>b.ar-a.ar).slice(0,innerWidth<700?22:45);
 rs.forEach((r,i)=>{let n="";try{n=B.nm(r)}catch(e){}if(!n)return;if(n.length>28)n=n.slice(0,27)+"…";
  let best=null,ba=-1;for(const a of r.rs){let x0=180,x1=-180,y0=90,y1=-90;for(let k=0;k<a.length;k+=2){const x=a[k],yy=a[k+1];if(x<x0)x0=x;if(x>x1)x1=x;if(yy<y0)y0=yy;if(yy>y1)y1=yy}const ar=(x1-x0)*(y1-y0);if(ar>ba){ba=ar;best=[x0,y0,x1,y1]}}
  const bb=best||r.bb;const s=mkLabel(n,i<8);const h=Math.max(.022,Math.min(.06,Math.sqrt(r.ar)*.0016));s.userData.h=h;s.scale.set(h*s.userData.ar,h,1);s.position.copy(v3((bb[1]+bb[3])/2,(bb[0]+bb[2])/2,1.012));s.userData.r=r;labs.add(s)})}
const COL={};
function events(){while(pins.children.length)pins.remove(pins.children[0]);const a=A();if(!a||!a.E)return;
 if(!Object.keys(COL).length)(a.CO||(window.__ATL&&window.__ATL.CO)||[]).forEach(c=>COL[c.k]=c.hx);
 const w=Y<-3000?600:Y<0?200:Y<1500?60:Y<1900?25:8;const g=new T.SphereGeometry(1,12,10);
 a.E.filter(e=>e.la!=null&&Math.abs(e.y-Y)<=w).slice(0,400).forEach(e=>{const m=new T.Mesh(g,new T.MeshBasicMaterial({color:COL[e.c]||"#ffd36a"}));const k=1-Math.abs(e.y-Y)/(w+1);m.scale.setScalar(.007+.009*k);m.position.copy(v3(e.la,e.lo,1.014));m.userData.e=e;pins.add(m)})}
function cosmoHit(){if(!cosmo)return null;const objs=[];cosmo.children.forEach(o=>{if(o.userData.k){objs.push(o);o.children.forEach(c=>objs.push(c))}else if(o.userData.planet)objs.push(o)});const h=rc.intersectObjects(objs,false)[0];if(!h)return null;const o=h.object;return o.userData.k?o:o.userData.hitOf||o.userData.planet||null}
let cosmoHover=null;
function clearLabs(){while(labs.children.length){const s=labs.children.pop();s.material.map.dispose();s.material.dispose()}}
function oceanLabels(){clearLabs();[["Oceano Atlantico",20,-38],["Oceano Pacifico",5,-150],["Oceano Pacifico",-10,170],["Oceano Indiano",-20,78],["Oceano Artico",80,10],["Mar Mediterraneo",35.5,17],["Oceano Antartico",-62,40]].forEach(([n,la,lo])=>{const c=document.createElement("canvas"),g=c.getContext("2d"),f=34,font=`italic 500 ${f}px "Playfair Display",Georgia,serif`;g.font=font;const w=Math.ceil(g.measureText(n).width)+12;c.width=w;c.height=f+12;g.font=font;g.fillStyle="rgba(200,230,255,.8)";g.fillText(n,6,f*.85+4);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const sp=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthWrite:false,depthTest:false}));sp.renderOrder=10;sp.userData.ar=w/c.height;sp.userData.h=.04;sp.position.copy(v3(la,lo,1.012));labs.add(sp)})}
function lights(){while(pins.children.length)pins.remove(pins.children[0]);const a=A();if(!a||!a.E)return;const gt=glowTex();
 const w=Y<-3000?600:Y<0?200:Y<1500?60:Y<1900?25:8;
 a.E.filter(e=>e.la!=null&&e.y<=Y).forEach(e=>{const near=Math.abs(e.y-Y)<=w;const sp=new T.Sprite(new T.SpriteMaterial({map:gt,color:near?0xffffff:0xffd27a,transparent:true,opacity:near?1:.55,blending:T.AdditiveBlending,depthWrite:false,depthTest:false}));sp.renderOrder=5;const sz=near?.1:.055;sp.scale.set(sz,sz,1);sp.userData.sz=sz;sp.userData.glow=1;sp.position.copy(v3(e.la,e.lo,1.01));sp.userData.e=e;pins.add(sp)});
 /* piccolo nucleo cliccabile per ogni luce */
 const g=new T.SphereGeometry(1,8,6);pins.children.slice().forEach(sp=>{const m=new T.Mesh(g,new T.MeshBasicMaterial({color:0xfff3c4,transparent:true,opacity:.9}));m.scale.setScalar(.006);m.position.copy(sp.position);m.userData.e=sp.userData.e;pins.add(m)})}
function buildCosmo(){clearLabs();while(pins.children.length)pins.remove(pins.children[0]);$("#gx-m").hidden=true;earth.material.map=nightTex();earth.material.color.set(0xb8c4d8);earth.material.needsUpdate=true;
 if(cosmo){sc.remove(cosmo);}cosmo=new T.Group();sc.add(cosmo);const a=A();if(!a||!a.E)return;
 const cnt={},th={};a.E.forEach(e=>{if(e.y>Y)return;cnt[e.sc]=(cnt[e.sc]||0)+1;th[e.sc]=e.t});
 const keys=Object.keys(cnt).filter(k=>SUBN[k]).sort((p,q)=>cnt[q]-cnt[p]);
 keys.forEach((k,i)=>{const n=cnt[k],ring=1.7+(i%4)*.55+Math.floor(i/12)*.25,ang=i*2.399,r=.035+Math.sqrt(n)*.017;
  const c=document.createElement("canvas");c.width=256;c.height=128;const g=c.getContext("2d"),col=new T.Color(THC[th[k]]||"#9fe8ff");
  for(let y=0;y<128;y+=8){const l=.35+.4*Math.abs(Math.sin(y*.07+i));g.fillStyle=`rgb(${(col.r*255*l+40)|0},${(col.g*255*l+40)|0},${(col.b*255*l+40)|0})`;g.fillRect(0,y,256,8)}
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;
  const m=new T.Mesh(new T.SphereGeometry(r,32,24),new T.MeshBasicMaterial({map:t}));m.userData={k,n,ring,ang,sp:.05+.12/ring,tilt:.25*Math.sin(i)};cosmo.add(m);const hit=new T.Mesh(new T.SphereGeometry(Math.max(r*2.6,.16),12,8),new T.MeshBasicMaterial({visible:false}));hit.userData.hitOf=m;m.add(hit);
  const orb=new T.Mesh(new T.RingGeometry(ring-.004,ring+.004,128),new T.MeshBasicMaterial({color:0x4de8ff,transparent:true,opacity:.08,side:T.DoubleSide,depthWrite:false}));orb.rotation.x=Math.PI/2;cosmo.add(orb);
  const lab=mkLabel(`${SUBN[k]} · ${n}`,false);lab.material.sizeAttenuation=false;lab.userData.h=.021;lab.userData.planet=m;cosmo.add(lab)});
 const el=mkLabel("TERRA",false);el.material.sizeAttenuation=false;el.userData.h=.024;el.position.set(0,-.62,0);cosmo.add(el)}
/* interazione */
const rc=new T.Raycaster(),mp=new T.Vector2();
function ray(e){const r=$("#gx-c").getBoundingClientRect();mp.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);rc.setFromCamera(mp,cam)}
function hitPin(){rc.params.Points={threshold:.01};const h=rc.intersectObjects(pins.children)[0];return h&&h.object.userData.e}
function hitLL(){const h=rc.intersectObject(earth)[0];if(!h)return null;const p=G.worldToLocal(h.point.clone()).normalize();const la=90-Math.acos(Math.max(-1,Math.min(1,p.y)))*180/Math.PI;let lo=Math.atan2(p.z,-p.x)*180/Math.PI-180;if(lo<-180)lo+=360;return[la,lo]}
function hover(e){ray(e);const tip=$("#gx-t");let txt=null;if(MODE==="viaggi"||MODE==="legami"){tip.hidden=true;return}
 if(MODE==="cosmo"){const pl=cosmoHit();cosmoHover=pl;$("#gx-c").style.cursor=pl?"pointer":"";if(pl){txt=esc(SUBN[pl.userData.k])+" · "+pl.userData.n+" schede · tocca per aprirle"}if(!txt){tip.hidden=true;return}const r=$("#gx-c").getBoundingClientRect();tip.innerHTML=txt;tip.hidden=false;tip.style.left=(e.clientX-r.left+14)+"px";tip.style.top=(e.clientY-r.top+14)+"px";return}
 const ev=hitPin();
 if(ev)txt=`<b>${esc(fy(ev.y))}</b>${esc(ev.n)}`;else if(MODE==="confini"){const ll=hitLL();if(ll&&window.BORD){const r=BORD.at(ll[0],ll[1],Y);if(r)txt=esc(BORD.nm(r))}}
 if(!txt){tip.hidden=true;return}const r=$("#gx-c").getBoundingClientRect();tip.innerHTML=txt;tip.hidden=false;tip.style.left=(e.clientX-r.left+14)+"px";tip.style.top=(e.clientY-r.top+14)+"px"}
function click(e){ray(e);const I=$("#gx-i");if(MODE==="viaggi"||MODE==="legami")return;
 if(MODE==="cosmo"&&cosmo){const pl=cosmoHit();if(pl){const k=pl.userData.k,a=A();const L=a.E.filter(x=>x.sc===k&&x.y<=Y).sort((p,q)=>p.y-q.y);
  I.hidden=false;I.innerHTML=`<h3>🪐 ${esc(SUBN[k])} · ${L.length}</h3><p style="opacity:.8">Schede dell'Atlante fino al ${esc(fy(Y))}. Tocca una scheda per aprirla con le sue fonti.</p>`+L.map(x=>`<div class="ev" data-id="${x.id}" role="button" tabindex="0"><b>${esc(fy(x.y))}</b> ${esc(x.n)} <span style="float:right;opacity:.7">›</span></div>`).join("");
  I.querySelectorAll(".ev").forEach(d=>d.onclick=()=>{const id=+d.dataset.id;close();const a=A();if(a){a.select(id,true);a.openModal&&a.openModal(id)}});}else I.hidden=true;return}
 const ev=hitPin();
 if(ev){I.hidden=false;I.innerHTML=`<h3>${esc(ev.n)}</h3><p><b>${esc(fy(ev.y))}</b></p><p>${esc(ev.d||"")}</p><button type="button" id="gx-open">Apri la scheda con le fonti</button>`;$("#gx-open").onclick=()=>{close();const a=A();if(a){a.select(ev.id,true);a.openModal&&a.openModal(ev.id)}};return}
 if(MODE!=="confini"){I.hidden=true;return}
 const ll=hitLL();if(!ll||!window.BORD){I.hidden=true;return}const r=BORD.at(ll[0],ll[1],Y);if(!r){I.hidden=true;return}
 const a=A(),near=a&&a.E?a.E.filter(x=>x.la!=null&&x.lo>=r.bb[0]&&x.lo<=r.bb[2]&&x.la>=r.bb[1]&&x.la<=r.bb[3]&&Math.abs(x.y-Y)<=50&&BORD.at(x.la,x.lo,Y)===r).sort((p,q)=>Math.abs(p.y-Y)-Math.abs(q.y-Y)).slice(0,8):[];
 const wu=BORD.wurl&&BORD.wurl(r.w);
 I.hidden=false;I.innerHTML=`<h3>${esc(BORD.nm(r))}</h3><p>Esiste in questa forma dal <b>${esc(fy(r.f))}</b> al <b>${esc(fy(r.t))}</b> <span style="opacity:.7">(secondo Cliopatria)</span></p>
 ${wu?`<p><a href="${esc(wu)}" target="_blank" rel="noopener">Approfondisci su Wikipedia</a></p>`:""}
 ${near.length?`<p style="margin:.6em 0 .2em"><b>Eventi dell'Atlante qui, intorno al ${esc(fy(Y))}</b></p>`+near.map(x=>`<div class="ev" data-id="${x.id}"><b>${esc(fy(x.y))}</b> ${esc(x.n)}</div>`).join(""):""}
 <div class="gsrc">🟡 Confini ricostruiti e semplificati: indicativi, non esatti.</div>`;
 I.querySelectorAll(".ev").forEach(d=>d.onclick=()=>{const id=+d.dataset.id;close();const a=A();if(a){a.select(id,true);a.openModal&&a.openModal(id)}})}
$("#gx-md").addEventListener("click",e=>{const b=e.target.closest("[data-m]");if(!b)return;if(b.dataset.m==="legami")return legamiApri(cnId);MODE=b.dataset.m;cnMode();ov.querySelectorAll("#gx-md button").forEach(x=>x.classList.toggle("on",x===b));$("#gx-i").hidden=true;
 if(MODE!=="cosmo"&&cosmo){sc.remove(cosmo);cosmo=null}if(MODE==="cosmo"){dist=innerWidth<700?9.5:6.8;pitch=.35}else{dist=innerWidth<700?4.6:3.35}paint()});
/* anno */
function setYear(y,from){Y=Math.max(-3500,Math.min(2026,Math.round(y)));$("#gx-y").textContent=fy(Y);$("#gx-r").value=Y;
 ov.querySelectorAll("#gx-e button").forEach(b=>b.classList.toggle("on",+b.dataset.y===Y));
 if(from!=="app"){const a=A();try{a&&a.setY&&a.setY(Y)}catch(e){}}sched()}
$("#gx-r").addEventListener("input",e=>setYear(+e.target.value));
[["#gx-m100",-100],["#gx-m10",-10],["#gx-p10",10],["#gx-p100",100]].forEach(([s,d])=>$(s).onclick=()=>setYear(Y+d));
$("#gx-e").addEventListener("click",e=>{const b=e.target.closest("[data-y]");if(b){setYear(+b.dataset.y);const ll=EP.find(x=>x[1]===+b.dataset.y)}});
$("#gx-pl").onclick=()=>{if(play){clearInterval(play);play=null;$("#gx-pl").textContent="▶";return}$("#gx-pl").textContent="⏸";play=setInterval(()=>{const step=Y<0?50:Y<1500?20:5;if(Y+step>2026){clearInterval(play);play=null;$("#gx-pl").textContent="▶";return}setYear(Y+step)},700)};
/* ciclo */
function loop(){if(!run)return;requestAnimationFrame(loop);
 if(!drag){vy*=.94;yaw+=vy}
 const tt=performance.now()/1000;G.rotation.set(pitch,yaw,0,"XYZ");if(MODE==="legami"){G.position.set(0,0,0);atm.position.copy(G.position)}else if(!RM){G.position.y=Math.sin(tt*.7)*.035;G.position.x=Math.sin(tt*.45)*.015;atm.position.copy(G.position)}if(MODE==="cosmo")cam.position.set(0,dist*.62,dist*.8);else cam.position.set(0,0,dist);cam.lookAt(0,0,0);
 /* nomi: più grandi quando ci si avvicina, nascosti sul retro */
 const k=Math.max(.55,Math.min(1.6,dist/3));const cw=new T.Vector3();
 labs.children.forEach((s,i)=>{if(!s.userData.p0)s.userData.p0=s.position.clone();const b=RM?0:Math.sin(tt*1.3+i*1.7)*.006;s.position.copy(s.userData.p0).multiplyScalar(1+b+.006);s.getWorldPosition(cw);const vis=cw.z>.3;s.visible=vis;const h=s.userData.h*k;s.scale.set(h*s.userData.ar,h,1)});
 if(MODE==="cosmo"&&cosmo){earth.scale.setScalar(.5);atm.scale.setScalar(.5);labs.visible=false;cosmo.children.forEach(o=>{const u=o.userData;if(u.k){u.ang+=(RM||o===cosmoHover)?0:u.sp*.01;o.position.set(Math.cos(u.ang)*u.ring,Math.sin(u.ang*1.3)*.12+u.tilt*.3+(RM?0:Math.sin(tt+u.ring)*.03),Math.sin(u.ang)*u.ring);o.rotation.y+=.01}else if(u.planet){o.position.copy(u.planet.position);o.position.y+=u.planet.geometry.parameters.radius+.07;const h=u.h;o.scale.set(h*u.ar,h,1)}else if(u.h&&!u.planet){const h=u.h;o.scale.set(h*u.ar,h,1)}})}else{earth.scale.setScalar(1);atm.scale.setScalar(1);labs.visible=true}
 pins.children.forEach((m,i)=>{if(m.userData.glow){m.getWorldPosition(cw);m.visible=cw.z>.05;const tw=RM?1:.8+.35*Math.sin(tt*3+i*1.3);m.scale.set(m.userData.sz*tw,m.userData.sz*tw,1);return}if(!m.userData.s0){m.userData.s0=m.scale.x;m.userData.p0=m.position.clone()}if(!RM){const b=Math.sin(tt*2+i);m.position.copy(m.userData.p0).multiplyScalar(1.004+.006*(b*.5+.5));m.scale.setScalar(m.userData.s0*(1+.25*b))}});
 if(MODE==="viaggi"&&vg)vg.children.forEach(o=>{const u=o.userData;if(u.vgPts){u.t=(u.t+.0035)%1;const n=u.vgPts.length-1,f=u.t*n,i0=Math.floor(f);o.position.copy(u.vgPts[i0]).lerp(u.vgPts[Math.min(n,i0+1)],f-i0)}});
 if(MODE==="legami")cnTick();R.render(sc,cam);if(MODE==="legami")cnLay()}
function open(){ov.hidden=false;document.documentElement.style.overflow="hidden";if(!built&&!build())return;
 const a=A();const y=a&&a.S?a.S.y:1789;
 /* guarda verso l'Europa e il Mediterraneo */
 yaw=-(Math.PI/2)-15*Math.PI/180;pitch=.6;dist=innerWidth<700?4.6:3.35;
 setYear(y,"app");paint();run=true;size();loop()}
function close(){ov.hidden=true;vaiE=null;run=false;document.documentElement.style.overflow="";if(play){clearInterval(play);play=null;$("#gx-pl").textContent="▶"}}
$("#gx-x").onclick=close;
document.addEventListener("keydown",e=>{if(ov.hidden)return;if(e.key==="Escape")close();if(MODE==="legami")return;if(e.key==="ArrowRight")setYear(Y+(e.shiftKey?100:10));if(e.key==="ArrowLeft")setYear(Y-(e.shiftKey?100:10))});
window.__GX={open(){if(MODE==="legami"){MODE="confini";cnMode();$("#gx-i").hidden=true;ov.querySelectorAll("#gx-md button").forEach(x=>x.classList.toggle("on",x.dataset.m==="confini"))}open()},close,legami:legamiApri,vai,viaggi:VG,viaggio(i){open();setTimeout(()=>{const b=document.querySelector('#gx-md [data-m="viaggi"]');if(b)b.click();vgSel=i;const p=VG[i].p;setYear(p[p.length-1][3],"app");vgFocus();vgDraw();vgPanel()},900)},pickAt:(x,y)=>{ray({clientX:x,clientY:y});const ll=hitLL();return{ll,r:ll&&window.BORD?(BORD.at(ll[0],ll[1],Y)||{}).n:null,hits:rc.intersectObject(earth).length}}};
/* pulsante nell'intestazione, accanto a «Volo nel tempo 4D» */
function addBtn(){if(document.getElementById("gxbtn"))return;const ref=document.getElementById("heroflt")||document.getElementById("wdbtn");if(!ref)return;
 const b=document.createElement("button");b.id="gxbtn";b.type="button";b.className=ref.className;b.textContent="🌍 Globo storico";b.onclick=open;ref.parentNode.insertBefore(b,ref);
 /* anche il globo dell'intestazione apre il globo grande con un doppio clic */
 const h=document.getElementById("hero3d");if(h)h.addEventListener("dblclick",open)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",addBtn);else addBtn();
})();
