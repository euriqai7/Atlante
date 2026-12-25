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
@media(max-width:700px){#gx .gy{font-size:22px}#gx h2{font-size:14px}#gx .gcv{bottom:150px}#gx .ginfo{top:auto;bottom:160px;max-height:38%}#gx .gep{flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px}#gx .gep button{white-space:nowrap;flex:0 0 auto}#gx .grow button{padding:5px 8px}#gx .gsrc .lng{display:none}}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const ov=document.createElement("div");ov.id="gx";ov.hidden=true;ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Globo storico");
ov.innerHTML=`<div class="gtop"><h2>🌍 Globo storico</h2><span class="gy" id="gx-y">1789</span><button class="gx-x" id="gx-x" type="button" aria-label="Chiudi">×</button></div>
<div class="gcv" id="gx-c"><div class="gmsg" id="gx-m" hidden></div><div class="gtip" id="gx-t" hidden></div></div>
<div class="ginfo" id="gx-i" hidden></div>
<div class="gbot"><div class="grow"><button type="button" id="gx-pl" aria-label="Avvia">▶</button><button type="button" id="gx-m100">−100</button><button type="button" id="gx-m10">−10</button>
<input type="range" id="gx-r" min="-3500" max="2026" step="1" aria-label="Anno"><button type="button" id="gx-p10">+10</button><button type="button" id="gx-p100">+100</button></div>
<div class="gep" id="gx-e"></div>
<div class="gsrc">Confini: Cliopatria (Seshat), CC BY 4.0 · ricostruzione semplificata, non confini esatti<span class="lng"> · Terre emerse: Natural Earth · Punti: schede dell'Atlante · Trascina per ruotare, rotella o due dita per ingrandire, tocca uno Stato o un punto.</span></div></div>`;
document.body.appendChild(ov);
const $=s=>ov.querySelector(s);
const EP=[["Antichità",-500],["Impero romano",117],["Alto Medioevo",800],["Mongoli",1279],["Scoperte",1500],["Rivoluzioni",1789],["Imperi",1900],["Guerra fredda",1962],["Oggi",2020]];
EP.length;$("#gx-e").innerHTML=EP.map(([n,y])=>`<button type="button" data-y="${y}">${n} · ${fy(y)}</button>`).join("");

ov.querySelectorAll(".gtop h2,.gy,.gx-x,.grow button,.gep button,.ginfo").forEach(e=>{const r=(a,b)=>a+Math.random()*(b-a);e.style.setProperty("--fd",r(4.5,8).toFixed(1)+"s");e.style.setProperty("--fdl",(-r(0,7)).toFixed(1)+"s");e.style.setProperty("--fa",(e.classList.contains("ginfo")?r(3,5):r(4,7)).toFixed(1)+"px");e.style.setProperty("--fx",r(-2,2).toFixed(1)+"px")});
let R,sc,cam,G,earth,tex,cnv,ctx,atm,pins,labs,built=false,run=false,Y=1789,dist=3.1,yaw=0,pitch=.35,vy=0,drag=null,landF=null,tmr=null,play=null;
const W=4096,H=2048;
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
 host.addEventListener("wheel",e=>{e.preventDefault();dist=Math.max(1.25,Math.min(5,dist*(1+Math.sign(e.deltaY)*.08)))},{passive:false});
 let pinch=null;const pts=new Map();
 host.addEventListener("pointerdown",e=>{pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const [a,b]=[...pts.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),dist}}});
 host.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);if(pinch&&pts.size===2){const [a,b]=[...pts.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);dist=Math.max(1.25,Math.min(5,pinch.dist*pinch.d/d))}});
 const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pinch=null};host.addEventListener("pointerup",up);host.addEventListener("pointercancel",up);
 addEventListener("atlante:confini",()=>{if(!ov.hidden)sched()});
 built=true;return true;
}
function size(){const h=$("#gx-c");const w=h.clientWidth||1,hh=h.clientHeight||1;R.setSize(w,hh,false);cam.aspect=w/hh;cam.updateProjectionMatrix()}
/* disegno della mappa dell'anno */
function paint(){
 const B=window.BORD;const msg=$("#gx-m");
 const og=ctx.createLinearGradient(0,0,0,H);og.addColorStop(0,"#0b2747");og.addColorStop(.5,"#123a63");og.addColorStop(1,"#0b2747");ctx.fillStyle=og;ctx.fillRect(0,0,W,H);
 ctx.strokeStyle="rgba(77,232,255,.10)";ctx.lineWidth=2;for(let lo=-180;lo<=180;lo+=15){const x=(lo+180)/360*W;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let la=-75;la<=75;la+=15){const y=(90-la)/180*H;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
 if(landF&&window.d3){const path=d3.geo.path().projection(d3.geo.equirectangular().scale(W/(2*Math.PI)).translate([W/2,H/2]).precision(.2)).context(ctx);ctx.fillStyle="#34475e";ctx.strokeStyle="rgba(190,230,255,.35)";ctx.lineWidth=1.5;landF.forEach(f=>{ctx.beginPath();path(f);ctx.fill();ctx.stroke()})}
 let ok=false;if(B&&B.has(Y)){ok=B.draw(ctx,W,H,Y,{fa:.86,sa:1,sl:86,lw:2.4})}
 tex.needsUpdate=true;
 msg.hidden=ok;if(!ok)msg.textContent=B&&!B.has(Y)?"Carico i confini…":"Nessun confine disponibile per questo anno.";
 labels(ok);events();
}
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
/* interazione */
const rc=new T.Raycaster(),mp=new T.Vector2();
function ray(e){const r=$("#gx-c").getBoundingClientRect();mp.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);rc.setFromCamera(mp,cam)}
function hitPin(){rc.params.Points={threshold:.01};const h=rc.intersectObjects(pins.children)[0];return h&&h.object.userData.e}
function hitLL(){const h=rc.intersectObject(earth)[0];if(!h)return null;const p=G.worldToLocal(h.point.clone()).normalize();const la=90-Math.acos(Math.max(-1,Math.min(1,p.y)))*180/Math.PI;let lo=Math.atan2(p.z,-p.x)*180/Math.PI-180;if(lo<-180)lo+=360;return[la,lo]}
function hover(e){ray(e);const ev=hitPin(),tip=$("#gx-t");let txt=null;
 if(ev)txt=`<b>${esc(fy(ev.y))}</b>${esc(ev.n)}`;else{const ll=hitLL();if(ll&&window.BORD){const r=BORD.at(ll[0],ll[1],Y);if(r)txt=esc(BORD.nm(r))}}
 if(!txt){tip.hidden=true;return}const r=$("#gx-c").getBoundingClientRect();tip.innerHTML=txt;tip.hidden=false;tip.style.left=(e.clientX-r.left+14)+"px";tip.style.top=(e.clientY-r.top+14)+"px"}
function click(e){ray(e);const ev=hitPin(),I=$("#gx-i");
 if(ev){I.hidden=false;I.innerHTML=`<h3>${esc(ev.n)}</h3><p><b>${esc(fy(ev.y))}</b></p><p>${esc(ev.d||"")}</p><button type="button" id="gx-open">Apri la scheda con le fonti</button>`;$("#gx-open").onclick=()=>{close();const a=A();if(a){a.select(ev.id,true);a.openModal&&a.openModal(ev.id)}};return}
 const ll=hitLL();if(!ll||!window.BORD){I.hidden=true;return}const r=BORD.at(ll[0],ll[1],Y);if(!r){I.hidden=true;return}
 const a=A(),near=a&&a.E?a.E.filter(x=>x.la!=null&&x.lo>=r.bb[0]&&x.lo<=r.bb[2]&&x.la>=r.bb[1]&&x.la<=r.bb[3]&&Math.abs(x.y-Y)<=50&&BORD.at(x.la,x.lo,Y)===r).sort((p,q)=>Math.abs(p.y-Y)-Math.abs(q.y-Y)).slice(0,8):[];
 const wu=BORD.wurl&&BORD.wurl(r.w);
 I.hidden=false;I.innerHTML=`<h3>${esc(BORD.nm(r))}</h3><p>Esiste in questa forma dal <b>${esc(fy(r.f))}</b> al <b>${esc(fy(r.t))}</b> <span style="opacity:.7">(secondo Cliopatria)</span></p>
 ${wu?`<p><a href="${esc(wu)}" target="_blank" rel="noopener">Approfondisci su Wikipedia</a></p>`:""}
 ${near.length?`<p style="margin:.6em 0 .2em"><b>Eventi dell'Atlante qui, intorno al ${esc(fy(Y))}</b></p>`+near.map(x=>`<div class="ev" data-id="${x.id}"><b>${esc(fy(x.y))}</b> ${esc(x.n)}</div>`).join(""):""}
 <div class="gsrc">🟡 Confini ricostruiti e semplificati: indicativi, non esatti.</div>`;
 I.querySelectorAll(".ev").forEach(d=>d.onclick=()=>{const id=+d.dataset.id;close();const a=A();if(a){a.select(id,true);a.openModal&&a.openModal(id)}})}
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
 const tt=performance.now()/1000;G.rotation.set(pitch,yaw,0,"XYZ");if(!RM){G.position.y=Math.sin(tt*.7)*.035;G.position.x=Math.sin(tt*.45)*.015;atm.position.copy(G.position)}cam.position.set(0,0,dist);cam.lookAt(0,0,0);
 /* nomi: più grandi quando ci si avvicina, nascosti sul retro */
 const k=Math.max(.55,Math.min(1.6,dist/3));const cw=new T.Vector3();
 labs.children.forEach((s,i)=>{if(!s.userData.p0)s.userData.p0=s.position.clone();const b=RM?0:Math.sin(tt*1.3+i*1.7)*.006;s.position.copy(s.userData.p0).multiplyScalar(1+b+.006);s.getWorldPosition(cw);const vis=cw.z>.3;s.visible=vis;const h=s.userData.h*k;s.scale.set(h*s.userData.ar,h,1)});
 pins.children.forEach((m,i)=>{if(!m.userData.s0){m.userData.s0=m.scale.x;m.userData.p0=m.position.clone()}if(!RM){const b=Math.sin(tt*2+i);m.position.copy(m.userData.p0).multiplyScalar(1.004+.006*(b*.5+.5));m.scale.setScalar(m.userData.s0*(1+.25*b))}});
 R.render(sc,cam)}
function open(){ov.hidden=false;document.documentElement.style.overflow="hidden";if(!built&&!build())return;
 const a=A();const y=a&&a.S?a.S.y:1789;
 /* guarda verso l'Europa e il Mediterraneo */
 yaw=-(Math.PI/2)-15*Math.PI/180;pitch=.6;dist=innerWidth<700?4.6:3.35;
 setYear(y,"app");paint();run=true;size();loop()}
function close(){ov.hidden=true;run=false;document.documentElement.style.overflow="";if(play){clearInterval(play);play=null;$("#gx-pl").textContent="▶"}}
$("#gx-x").onclick=close;
document.addEventListener("keydown",e=>{if(ov.hidden)return;if(e.key==="Escape")close();if(e.key==="ArrowRight")setYear(Y+(e.shiftKey?100:10));if(e.key==="ArrowLeft")setYear(Y-(e.shiftKey?100:10))});
window.__GX={open,close,pickAt:(x,y)=>{ray({clientX:x,clientY:y});const ll=hitLL();return{ll,r:ll&&window.BORD?(BORD.at(ll[0],ll[1],Y)||{}).n:null,hits:rc.intersectObject(earth).length}}};
/* pulsante nell'intestazione, accanto a «Volo nel tempo 4D» */
function addBtn(){if(document.getElementById("gxbtn"))return;const ref=document.getElementById("heroflt")||document.getElementById("wdbtn");if(!ref)return;
 const b=document.createElement("button");b.id="gxbtn";b.type="button";b.className=ref.className;b.textContent="🌍 Globo storico";b.onclick=open;ref.parentNode.insertBefore(b,ref);
 /* anche il globo dell'intestazione apre il globo grande con un doppio clic */
 const h=document.getElementById("hero3d");if(h)h.addEventListener("dblclick",open)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",addBtn);else addBtn();
})();
