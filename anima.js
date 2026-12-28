/* Animazioni d'apertura: l'universo per le Storie, i confini che cambiano per la Scuola, il cosmo delle materie per Esplora, i viaggi delle idee per Tempo,
   tutte le schede come punti per Cerca, la propria costellazione per Salvati.
   Si fermano da sole fuori dallo schermo, con il pulsante di pausa e con «riduci movimento». Confini: Cliopatria (Seshat), CC BY 4.0, semplificati. */
(function(){
"use strict";
var A=window.__ATL,F=window.__FEED,SC=window.__SCUOLA,H=document.documentElement;if(!A||!F||window.__ANIMA)return;
var RMQ=matchMedia("(prefers-reduced-motion: reduce)"),D2=Math.PI/180;
var get=function(k){try{return localStorage.getItem(k)}catch(e){return null}},put=function(k,v){try{localStorage.setItem(k,v)}catch(e){}};
var fermo=get("vt-anim")==="0"||RMQ.matches&&get("vt-anim")!=="1";
var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var fy=function(y){return y<0?(-y)+" a.C.":String(y||1)},cl=function(v,a,b){return v<a?a:v>b?b:v},es=function(t){t=cl(t,0,1);return t*t*(3-2*t)},mx=function(a,b,t){return a+(b-a)*t};
var by={};A.E.forEach(function(e){by[e.n]=e});
var css=`
.an-h{position:relative;overflow:hidden;border-radius:22px;background:#050a16;margin:0 0 20px;font-family:Inter,system-ui,sans-serif;color:#f5f5f7;isolation:isolate}
.an-h canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.an-h .an-t{position:absolute;left:16px;right:70px;bottom:14px;pointer-events:none;text-align:left}
.an-h .an-t b{display:block;font-size:34px;font-weight:700;letter-spacing:-.035em;line-height:1;font-variant-numeric:tabular-nums;color:#fff}
.an-h .an-t span{display:block;margin-top:5px;font-size:16px;font-weight:500;line-height:1.3;color:#e3e3e8}
.an-h::after{content:"";position:absolute;inset:auto 0 0;height:58%;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.78));pointer-events:none;z-index:0}
.an-h .an-t,.an-h .an-p,.an-h .an-op{z-index:1}
.an-h button.an-p,#an-st button.an-p{position:absolute;right:12px;bottom:12px;width:44px!important;height:44px!important;min-height:0!important;padding:0!important;border:0!important;border-radius:50%!important;background:rgba(60,60,64,.72)!important;color:#fff!important;display:grid;place-items:center;cursor:pointer;margin:0!important;z-index:3}
.an-p svg{width:18px;height:18px;fill:currentColor}
.an-sc{height:clamp(180px,25vh,300px)}html.fd.fd-sec body>#scuola.fd-on>.in{max-width:900px;box-sizing:content-box}
#scuola .sk p.an-cr{margin:-12px 0 20px!important;font-size:12px;line-height:1.35;color:#98989d;text-align:left}
#lz .lz-mm{position:relative;height:min(34vh,300px);border-radius:20px;overflow:hidden;background:#050a16}#lz .lz-mm canvas{width:100%;height:100%;display:block}
#fd .an-es{height:clamp(230px,32vh,330px);margin:26px 0 12px;width:100%;border:0;padding:0;display:block}
#fd .an-es .an-op{position:absolute;inset:0;width:100%;height:100%;background:none;border:0;padding:0;cursor:pointer}
#fd .an-tm{height:clamp(220px,32vh,330px);margin:0 0 8px}
#fd .an-tv{display:block;width:100%;min-height:44px;margin:0 0 18px;padding:0;border:0;background:none;color:#2997ff;font:500 16px Inter,system-ui,sans-serif;text-align:left;cursor:pointer}
#fd .an-ce{height:clamp(220px,31vh,280px);margin:14px 0 16px}#fd .an-sa{height:clamp(260px,40vh,380px);margin:0 0 18px}#fd h1+.an-sa{margin-top:16px}
.an-h .an-t.an-pic b{font-size:22px}
#an-st{position:absolute;inset:0;z-index:6;background:#000;display:none;overflow:hidden;transition:transform .55s cubic-bezier(.3,.7,.2,1),opacity .55s;touch-action:none;font-family:Inter,system-ui,sans-serif}
#an-st.on{display:block}#an-st.via{transform:translateY(-100%);opacity:.2}
#an-st canvas{position:absolute;inset:0;width:100%;height:100%}
#an-st .an-w{position:absolute;left:0;right:0;bottom:0;padding:90px 22px 22px;text-align:center;background:linear-gradient(180deg,rgba(0,0,0,0),rgba(0,0,0,.82) 55%)}
#an-st h1{margin:0 0 8px;font:700 clamp(36px,9vw,64px)/1.04 Inter,system-ui,sans-serif;letter-spacing:-.04em;color:#fff;text-wrap:balance}
#an-st p{margin:0 0 18px;font-size:17px;line-height:1.4;color:#d2d2d7;min-height:48px;font-variant-numeric:tabular-nums}#an-st p b{color:#ffcf7a;font-weight:600}
#an-st .an-go{display:block;width:100%;max-width:420px;margin:0 auto;min-height:54px;border:0;border-radius:99px;background:#f5f5f7;color:#000;font-size:18px;font-weight:600}
#an-st button.an-p{top:14px;bottom:auto}
@media (prefers-reduced-motion:reduce){#an-st{transition:none}}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var IP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/></svg>',IG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg>';
/* ---- motore: un solo ciclo per tutte le tele visibili ---- */
var L=[],raf=0,last=0;
function an(cv,draw){var o={cv:cv,draw:draw,vis:false,t:0,dirty:true};L.push(o);o.io=new IntersectionObserver(function(e){o.vis=e[e.length-1].isIntersecting;o.dirty=true;kick()});o.io.observe(cv);
 if(window.ResizeObserver){o.ro=new ResizeObserver(function(){o.dirty=true;kick()});o.ro.observe(cv)}o.stop=function(){L=L.filter(function(x){return x!==o});o.io.disconnect();if(o.ro)o.ro.disconnect()};return o}
function kick(){if(!raf)raf=requestAnimationFrame(tick)}
function tick(now){raf=0;var dt=Math.min(200,now-last);last=now;var again=false;L.slice().forEach(function(o){if(!o.cv.isConnected){o.stop();return}if(!o.vis||document.hidden)return;if(fermo&&!o.dirty)return;if(!fermo){o.t+=dt;again=true}o.dirty=false;frame(o)});if(again)kick()}
function frame(o){var c=o.cv,w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;var d=Math.min(devicePixelRatio||1,2),W=Math.round(w*d),HH=Math.round(h*d);if(c.width!==W||c.height!==HH){c.width=W;c.height=HH;o.sz=1}var g=c.getContext("2d");g.setTransform(d,0,0,d,0,0);o.draw(g,w,h,o,d);o.sz=0}
document.addEventListener("visibilitychange",kick);
function segna(){document.documentElement.classList.toggle("an-off",fermo)}
segna();
function pb(){var b=document.createElement("button");b.type="button";b.className="an-p";set(b);b.addEventListener("click",function(e){e.stopPropagation();fermo=!fermo;put("vt-anim",fermo?"0":"1");document.querySelectorAll(".an-p").forEach(set);L.forEach(function(o){o.dirty=true});kick()});return b}
function set(b){segna();b.innerHTML=fermo?IG:IP;b.setAttribute("aria-label",fermo?"Avvia l\u2019animazione":"Ferma l\u2019animazione")}
/* ---- terra e confini ---- */
var LAND=null;function rings(P,cs){cs.forEach(function(r){if(r.every(function(p){return p[1]<-60}))return;var o=0,a=0,b=0,q=r.map(function(p,i){if(i){var d=p[0]-r[i-1][0];if(d>180)o-=360;else if(d<-180)o+=360}a=Math.min(a,o);b=Math.max(b,o);return[p[0]+o,-p[1]]});if(o){q.push([q[q.length-1][0],90],[q[0][0],90])} /* anelli a cavallo dell'antimeridiano: si disegnano su entrambi i lati */
 (o||!a&&!b?[0]:a?[0,360]:[0,-360]).forEach(function(s){q.forEach(function(p,i){if(i)P.lineTo(p[0]+s,p[1]);else P.moveTo(p[0]+s,p[1])});P.closePath()})})}
function land(){if(LAND)return LAND;var t=F.DM&&F.DM();if(!t)return null;var P=new Path2D();(t.features||[t]).forEach(function(f){var q=f.geometry||f;if(q.type==="Polygon")rings(P,q.coordinates);else if(q.type==="MultiPolygon")q.coordinates.forEach(function(c){rings(P,c)})});return LAND=P}
var CF=null,CP=null,hue=function(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)%360};
function conf(){if(CP)return CP;return CP=fetch("dati/confini-anima.json").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
 CF={K:j.K,r:j.r.map(function(r){return{n:r[0],a:r[1],b:r[2],g:j.g[r[3]],h:hue(r[0])}}),q:j.q};L.forEach(function(o){o.dirty=true});kick();return CF}).catch(function(){CP=null;return null})}
function path(r){if(r.p)return r.p;var P=new Path2D(),x0=999,x1=-999,y0=999,y1=-999,best=0,q=CF.q;r.g.forEach(function(a){var x=0,y=0,ar=0,px,py,bx0=999,bx1=-999,by0=999,by1=-999;for(var i=0;i<a.length;i+=2){px=x;py=y;x+=a[i];y+=a[i+1];var X=x/q,Y=y/q;if(i){P.lineTo(X,-Y);ar+=px*y-x*py}else P.moveTo(X,-Y);bx0=Math.min(bx0,X);bx1=Math.max(bx1,X);by0=Math.min(by0,Y);by1=Math.max(by1,Y)}P.closePath();ar=Math.abs(ar);if(ar>best){best=ar;r.cx=(bx0+bx1)/2;r.cy=(by0+by1)/2}});r.ar=best;return r.p=P}
function near(y){var b=0;for(var i=1;i<CF.K.length;i++)if(Math.abs(CF.K[i]-y)<Math.abs(CF.K[b]-y))b=i;return b}
var it=function(n){try{var t=window.BORD.nm({n:n});return t!==n?t.replace(/^\((.*)\)$/,"$1"):null}catch(e){return null}};
function vista(P,w,h){ /* P: punti [lat,lon]; inquadra i punti lasciando spazio al testo in basso */
 if(!P)return{cx:12,cy:22,k:Math.max(w/330,h/150),c:1};
 var la=P.map(function(p){return p[0]}),lo=P.map(function(p){return p[1]}),a=Math.min.apply(0,la),b=Math.max.apply(0,la),l=Math.min.apply(0,lo),r=Math.max.apply(0,lo),cy=(a+b)/2,c=Math.max(.45,Math.cos(cy*D2)),sw=Math.max(r-l,30/c)*1.35,sh=Math.max(b-a,18)*1.25,k=Math.min(w/(sw*c),(h*.66)/sh);k=Math.max(k,w/(350*c));return{cx:(l+r)/2,cy:cy-h*.13/k,k:k,c:c}}
function xy(v,w,h,la,lo){return[w/2+(lo-v.cx)*v.k*v.c,h/2-(la-v.cy)*v.k]}
function mappa(v,w,h,d,i,nomi){var c=document.createElement("canvas");c.width=w*d;c.height=h*d;var g=c.getContext("2d");g.setTransform(d,0,0,d,0,0);g.fillStyle="#081222";g.fillRect(0,0,w,h);
 var geo=function(){g.setTransform(d*v.k*v.c,0,0,d*v.k,d*(w/2-v.cx*v.k*v.c),d*(h/2+v.cy*v.k))};g.save();geo();var P=land();if(P){g.fillStyle="#22334a";g.fill(P)}
 if(CF&&i>=0){var rs=CF.r.filter(function(r){return r.a<=i&&i<=r.b});rs.forEach(path);rs.sort(function(a,b){return b.ar-a.ar});g.lineJoin="round";rs.forEach(function(r){g.fillStyle="hsla("+r.h+",62%,54%,.42)";g.fill(r.p);g.strokeStyle="hsla("+r.h+",80%,78%,.85)";g.lineWidth=1.1/v.k;g.stroke(r.p)});g.restore();
  if(nomi){g.font="600 12px Inter,system-ui,sans-serif";g.textAlign="center";var box=[],n=0;rs.forEach(function(r){if(n>=nomi)return;var t=it(r.n);if(!t)return;var p=xy(v,w,h,r.cy,r.cx),tw=g.measureText(t).width/2+4;if(p[0]-tw<4||p[0]+tw>w-4||p[1]<16||p[1]>h*.66)return;if(box.some(function(b){return Math.abs(b[0]-p[0])<b[2]+tw&&Math.abs(b[1]-p[1])<17}))return;box.push([p[0],p[1],tw]);n++;g.lineWidth=3;g.strokeStyle="rgba(0,0,0,.6)";g.strokeText(t,p[0],p[1]);g.fillStyle="#fff";g.fillText(t,p[0],p[1])})}}else g.restore();return c}
function punto(g,p,t,big){if(big){var q=fermo?.45:(t/1500)%1;g.beginPath();g.arc(p[0],p[1],7+q*20,0,7);g.strokeStyle="rgba(255,207,122,"+(1-q)*.9+")";g.lineWidth=2.5;g.stroke()}g.beginPath();g.arc(p[0],p[1],big?6.5:4,0,7);g.fillStyle=big?"#ffcf7a":"rgba(255,207,122,.6)";g.fill();g.lineWidth=big?2:1;g.strokeStyle="#000";g.stroke()}
/* ---- Scuola ---- */
function hero(){var h=document.createElement("div");h.className="an-h an-sc";h.innerHTML='<canvas role="img"></canvas><div class="an-t"><b></b><span></span></div>';h.appendChild(pb());return h}
function testo(o,a,b){if(o._a!==a){o._a=a;o.B.textContent=a}if(o._b!==b){o._b=b;o.S.textContent=b}}
function cambia(g,w,h,o,d,v,i,nomi){var k=i+"|"+w+"|"+h+"|"+!!CF;if(o.k!==k){o.old=o.cur;o.cur=mappa(v,w,h,d,i,nomi);o.k=k;o.ch=o.t}g.globalAlpha=1;var f=fermo||!o.old?1:es((o.t-o.ch)/320);if(f<1){g.drawImage(o.old,0,0,w,h);g.globalAlpha=f}g.drawImage(o.cur,0,0,w,h);g.globalAlpha=1}
var TOUR=[-3000,-2500,-2000,-1500,-1000,-700,-500,-300,-200,-100,1,100,200,300,400,500,600,700,800,900,1000,1100,1200,1250,1300,1400,1500,1550,1600,1650,1700,1750,1800,1825,1850,1875,1900,1910,1920,1930,1940,1950,1960,1970,1980,1990,2000,2010,2020];
function giro(){var h=hero(),c=h.querySelector("canvas"),o=an(c,function(g,w,hh,o,d){var n=fermo?25:Math.floor(o.t/900)%TOUR.length,y=TOUR[n];cambia(g,w,hh,o,d,vista(null,w,hh),CF?near(y):-1,w>600?9:0);testo(o,fy(y),"I confini del mondo, secolo dopo secolo")});o.B=h.querySelector("b");o.S=h.querySelector("span");c.setAttribute("aria-label","Mappa animata: i confini degli Stati dal 3000 a.C. a oggi");conf();return h}
function percorso(t){var E=t.e.map(function(n){return by[n]}).filter(function(e){return e&&!e.hid&&e.la!=null});if(F.rev())E.reverse();if(E.length<2)return null;var h=hero(),c=h.querySelector("canvas"),T=3000,o=an(c,function(g,w,hh,o,d){
  var n=(o.jump||0)+Math.floor(o.t/T),i=((n%E.length)+E.length)%E.length,e=E[i],q=o.t%T,v=vista(E.map(function(x){return[x.la,x.lo]}),w,hh);cambia(g,w,hh,o,d,v,CF?near(e.y):-1,w>600?7:4);
  E.slice(0,i).forEach(function(x){punto(g,xy(v,w,hh,x.la,x.lo),0,false)});punto(g,xy(v,w,hh,e.la,e.lo),o.t,true);
  var p=i?E[i-1].y:e.y,y=fermo?e.y:Math.round(mx(p,e.y,es(q/650)));testo(o,fy(y),e.n);
  var bw=(w-32-4*(E.length-1))/E.length;for(var j=0;j<E.length;j++){g.fillStyle=j<i?"rgba(255,255,255,.9)":"rgba(255,255,255,.28)";g.fillRect(16+j*(bw+4),12,bw,3);if(j===i){g.fillStyle="#fff";g.fillRect(16+j*(bw+4),12,bw*(fermo?1:q/T),3)}}});
 o.B=h.querySelector("b");o.S=h.querySelector("span");c.setAttribute("aria-label","Mappa animata delle tappe: "+E.map(function(e){return fy(e.y)+", "+e.n}).join("; "));c.style.cursor="pointer";c.addEventListener("click",function(ev){var b=ev.offsetX<c.clientWidth*.35?-1:1;o.jump=((o.jump||0)+Math.floor(o.t/T)+b);o.t=0;o.dirty=true;kick()});conf();return h}
function scuola(){var S=document.getElementById("scuola"),R=S&&S.querySelector(".sk");if(!R||!SC)return;var cr='<p class="an-cr">Confini: Cliopatria (Seshat), CC BY 4.0. Semplificati: quelli antichi sono approssimativi.</p>',G=null;
 function metti(){if(R.querySelector(".an-h"))return;var lv=R.querySelector(".sk-lv"),go=R.querySelector(".sk-gs"),h;if(lv){h=G||(G=giro());if(!L.some(function(o){return o.cv===h.querySelector("canvas")}))h=G=giro();R.insertBefore(h,lv);h.insertAdjacentHTML("afterend",cr)}
  else if(go){var k=R.querySelector(".sk-go").dataset.r,t=null;SC.L.forEach(function(l){l.c.forEach(function(c){c.a.forEach(function(x){if(x.k===k)t=x})})});h=t&&percorso(t);if(h){go.after(h);h.insertAdjacentHTML("afterend",cr)}}}
 new MutationObserver(metti).observe(R,{childList:true});metti()}
/* mappa al posto dell'immagine nelle tappe che non ne hanno una */
function mini(box,e){var c=document.createElement("canvas");c.setAttribute("role","img");c.setAttribute("aria-label","Il luogo sulla mappa, con i confini del "+fy(e.y));box.appendChild(c);an(c,function(g,w,h,o,d){var v=vista([[e.la-9,e.lo-16],[e.la+9,e.lo+16]],w,h);v.cy=e.la;cambia(g,w,h,o,d,v,CF?near(e.y):-1,5);punto(g,xy(v,w,h,e.la,e.lo),o.t,true)});conf()}
/* ---- globo e stelle ---- */
function stelle(n){var a=[];for(var i=0;i<n;i++)a.push([Math.random(),Math.random(),.4+Math.random()*1.3,Math.random()*7]);return a}
function cielo(g,w,h,S,t,al){S.forEach(function(s){g.globalAlpha=al*(.35+.45*(.5+.5*Math.sin(t/900+s[3])));g.fillStyle="#dfe8ff";g.fillRect(s[0]*w,s[1]*h,s[2],s[2])});g.globalAlpha=1}
var pr=null,pt=null;function globo(g,x,y,r,lon,lat){if(!window.d3||r<2)return;if(!pr){pr=d3.geo.orthographic().clipAngle(90).precision(.6);pt=d3.geo.path().projection(pr)}
 var hl=g.createRadialGradient(x,y,r*.9,x,y,r*1.28);hl.addColorStop(0,"rgba(90,160,255,.55)");hl.addColorStop(1,"rgba(90,160,255,0)");g.fillStyle=hl;g.beginPath();g.arc(x,y,r*1.28,0,7);g.fill();
 var s=g.createRadialGradient(x-r*.4,y-r*.4,r*.1,x,y,r);s.addColorStop(0,"#2a63b8");s.addColorStop(1,"#071a3d");g.fillStyle=s;g.beginPath();g.arc(x,y,r,0,7);g.fill();
 var q=F.DM&&F.DM();if(q){pr.scale(r).translate([x,y]).rotate(lat==null?[lon-95,-18]:[-lon,-lat]);pt.context(g);g.beginPath();pt(q);g.fillStyle="#4d8a68";g.fill()}
 var o=g.createRadialGradient(x-r*.45,y-r*.45,r*.3,x+r*.1,y+r*.1,r*1.05);o.addColorStop(0,"rgba(0,0,0,0)");o.addColorStop(1,"rgba(0,0,8,.72)");g.fillStyle=o;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
/* ---- Esplora: ogni materia è un pianeta ---- */
var NM={st:"Stati e imperi",ri:"Rivoluzioni",tr:"Trattati",gu:"Battaglie",co:"Conquiste",ro:"Commerci",es:"Esplorazioni",sc:"Scienza",ma:"Matematica",ps:"Psicologia",ge:"Geografia",sp:"Spazio",rb:"Robotica e IA",me:"Medicina",fc:"Fisica e chimica",bi:"Biologia","in":"Invenzioni",re:"Religioni",di:"Diritti",ar:"Arte e sapere",cl:"Clima",mu:"Musica",le:"Letteratura",pi:"Pittura",da:"Danza"},TC={pol:"#6f9bff",war:"#ff6b6b",com:"#f0b84a",sci:"#4fd1c5",cul:"#c58cff",env:"#7bd88f"};
function cosmo(){var n={},th={};A.E.forEach(function(e){if(e.hid)return;n[e.sc]=(n[e.sc]||0)+1;th[e.sc]=e.t});var P=Object.keys(n).filter(function(k){return NM[k]}).sort(function(a,b){return n[b]-n[a]}).slice(0,16).map(function(k,i){return{k:k,n:n[k],t:NM[k],c:TC[th[k]]||"#9fe8ff",ring:.52+(i%4)*.155+(i>7?.05:0),a:i*2.399,v:(i%2?.00011:.00014)*(1-(i%4)*.13)}});
 var h=document.createElement("div"),S=stelle(110);h.className="an-h an-es";h.innerHTML='<canvas aria-hidden="true"></canvas><div class="an-t"><b>Cosmo</b><span>Ogni materia è un pianeta. Più schede ha, più è grande.</span></div><button type="button" class="an-op" data-x="cosmo" aria-label="Apri il Cosmo: ogni materia è un pianeta"></button>';h.appendChild(pb());
 an(h.querySelector("canvas"),function(g,w,hh,o){var t=o.t,x=w/2,y=hh*.42,R=Math.min(w*.5,hh*1.05),r=Math.min(w,hh)*.125,TI=.4;g.fillStyle="#03060f";g.fillRect(0,0,w,hh);cielo(g,w,hh,S,t,1);
  [.52,.675,.83,.985].forEach(function(q){g.beginPath();g.ellipse(x,y,R*q,R*q*TI,0,0,7);g.strokeStyle="rgba(120,200,255,.16)";g.lineWidth=1;g.stroke()});
  var Q=P.map(function(p){var a=p.a+t*p.v*2,z=Math.sin(a);return{p:p,x:x+Math.cos(a)*R*p.ring,y:y+z*R*p.ring*TI,z:z,r:(3+Math.sqrt(p.n)*1.05)*(1+z*.28)}}).sort(function(a,b){return a.z-b.z}),box=[],fatto=false;
  function pian(q){var G=g.createRadialGradient(q.x-q.r*.4,q.y-q.r*.4,q.r*.1,q.x,q.y,q.r);G.addColorStop(0,"#fff");G.addColorStop(.3,q.p.c);G.addColorStop(1,"#0a0f1e");g.globalAlpha=.65+.35*(q.z+1)/2;g.fillStyle=G;g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill();g.globalAlpha=1}
  Q.forEach(function(q){if(!fatto&&q.z>0){globo(g,x,y,r,t*.012);fatto=true}pian(q)});if(!fatto)globo(g,x,y,r,t*.012);
  g.font="600 12.5px Inter,system-ui,sans-serif";g.textAlign="center";Q.slice().reverse().forEach(function(q){if(q.z<-.15)return;var tw=g.measureText(q.p.t).width/2+5,ty=q.y+q.r+15;if(q.x-tw<2||q.x+tw>w-2||ty>hh-74)return;if(box.some(function(b){return Math.abs(b[0]-q.x)<b[2]+tw&&Math.abs(b[1]-ty)<16}))return;box.push([q.x,ty,tw]);g.globalAlpha=cl((q.z+.15)*4,0,1);g.fillStyle="#e8f0ff";g.fillText(q.p.t,q.x,ty)});g.globalAlpha=1});return h}
function esplora(){var p=document.querySelector('#fd [data-p="esplora"]');if(!p)return;function metti(){var w=p.querySelector(".fz-tg");if(w&&!p.querySelector(".an-es"))w.before(cosmo())}new MutationObserver(metti).observe(p,{childList:true});metti()}
/* ---- Tempo: i viaggi delle idee, seguiti dal globo ---- */
function viaggi(V){var h=document.createElement("div"),S=stelle(110),LG=1900,FI=2200;h.className="an-h an-tm";h.innerHTML='<canvas role="img" aria-label="Globo animato: '+esc(V.map(function(v){return v.n+", "+v.p.map(function(q){return q[2]+" "+fy(q[3])}).join(", ")}).join("; "))+'"></canvas><div class="an-t"><b></b><span></span></div>';h.appendChild(pb());
 var W=V.map(function(v){return{v:v,d:(v.p.length-1)*LG+FI,s:v.p.slice(1).map(function(q,k){var a=v.p[k];return d3.geo.interpolate([a[1],a[0]],[q[1],q[0]])})}}),bt=document.createElement("button"),c=h.querySelector("canvas");bt.type="button";bt.className="an-tv";bt.textContent="Apri il viaggio: "+V[0].n+" \u203a";
 var o=an(c,function(g,w,hh,o){if(o.i==null)o.i=0;var J=W[o.i],t=o.t-(o.t0||0);if(!fermo&&t>J.d){o.i=(o.i+1)%W.length;o.t0=o.t;t=0;J=W[o.i]}if(fermo)t=J.d-1;
  var v=J.v,n=J.s.length,u=t/LG,k=Math.min(n-1,Math.floor(u)),f=u>=n?1:es(cl((u-k)/.86,0,1)),P=J.s[k](f),x=w/2,y=hh*.43,r=Math.min(w*.46,hh*.4);
  if(o.vi!==o.i){o.vi=o.i;if(!o.C)o.C=P.slice();bt.textContent="Apri il viaggio: "+v.n+" \u203a"}
  /* la camera segue il viaggio con un po' di ritardo */
  var dl=((P[0]-o.C[0]+540)%360)-180,q=fermo?1:.09;o.C[0]+=dl*q;o.C[1]+=(P[1]*.8-o.C[1])*q;
  g.fillStyle="#03060f";g.fillRect(0,0,w,hh);cielo(g,w,hh,S,o.t,1);globo(g,x,y,r,o.C[0],o.C[1]);
  g.save();g.lineCap=g.lineJoin="round";g.strokeStyle=v.c;for(var m=0;m<=k;m++){var B=[],N=36,e=m<k?1:f;for(var z=0;z<=N;z++)B.push(J.s[m](e*z/N));[[7,.25],[2.6,1]].forEach(function(z){g.globalAlpha=z[1];g.lineWidth=z[0];g.beginPath();pt.context(g);pt({type:"LineString",coordinates:B});g.stroke()})}g.restore();
  var vis=function(p){var C=[o.C[0],o.C[1]];return d3.geo.distance(C,p)<1.5},box=[];g.font="600 13px Inter,system-ui,sans-serif";g.textAlign="center";
  for(var a=k+(f>=1?1:0);a>=0;a--){var S0=v.p[a],L0=[S0[1],S0[0]];if(!vis(L0))continue;var X=pr(L0);g.beginPath();g.arc(X[0],X[1],4.5,0,7);g.fillStyle=v.c;g.fill();g.lineWidth=1.5;g.strokeStyle="#000";g.stroke();var tx=S0[2]+" \u00b7 "+fy(S0[3]),tw=g.measureText(tx).width/2+4,lx=cl(X[0],tw+4,w-tw-4),ly=X[1]-12;if(ly<30)ly=X[1]+20;if(box.some(function(b){return Math.abs(b[0]-lx)<b[2]+tw&&Math.abs(b[1]-ly)<17}))continue;box.push([lx,ly,tw]);g.lineWidth=3.5;g.strokeStyle="rgba(0,0,0,.7)";g.strokeText(tx,lx,ly);g.fillStyle="#fff";g.fillText(tx,lx,ly)}
  if(f<1){var M=pr(P);var hl=g.createRadialGradient(M[0],M[1],0,M[0],M[1],15);hl.addColorStop(0,"#fff");hl.addColorStop(.3,v.c);hl.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=hl;g.beginPath();g.arc(M[0],M[1],15,0,7);g.fill()}
  testo(o,fy(Math.round(mx(v.p[k][3],v.p[k+1][3],f))),v.n);
  var bw=(w-32-4*(W.length-1))/W.length;for(var j=0;j<W.length;j++){g.fillStyle=j<o.i?"rgba(255,255,255,.9)":"rgba(255,255,255,.28)";g.fillRect(16+j*(bw+4),12,bw,3);if(j===o.i){g.fillStyle="#fff";g.fillRect(16+j*(bw+4),12,bw*cl(t/J.d,0,1),3)}}});
 o.B=h.querySelector("b");o.S=h.querySelector("span");c.style.cursor="pointer";c.addEventListener("click",function(e){o.i=((o.i||0)+(e.offsetX<c.clientWidth*.35?-1:1)+W.length)%W.length;o.t0=o.t;o.dirty=true;kick()});
 bt.addEventListener("click",function(e){e.stopPropagation();__GX.viaggio(o.i||0)});return[h,bt]}
function tempo(){var p=document.querySelector('#fd [data-p="tempo"]'),V=window.__GX&&__GX.viaggi,N=null;if(!p||!V||!window.d3)return;function metti(){var s=p.querySelector(".fz-sub");if(!s||p.querySelector(".an-tm"))return;if(!N||!L.some(function(o){return o.cv===N[0].querySelector("canvas")}))N=viaggi(V);s.after(N[0],N[1])}new MutationObserver(metti).observe(p,{childList:true});metti()}
/* ---- Cerca: ogni scheda è un punto, e la ricerca lo accende ---- */
var CC={eu:"#6ab8ff",am:"#ff8a5c",as:"#ffd27a",af:"#5fd38a",oc:"#c77dff"},CO=["eu","as","af","am","oc"];
function cerca(){var p=document.querySelector('#fd [data-p="cerca"]');if(!p)return;var o=null,on=null,q="";
 addEventListener("atlante:cerca",function(e){q=e.detail.q;on=q?{}:null;if(on)e.detail.ids.forEach(function(i){on[i]=1});if(o){o.ca=o.t;o.dirty=true;kick()}});
 function crea(){var h=document.createElement("div"),E=A.E.filter(function(e){return !e.hid}).sort(function(a,b){return a.y-b.y||a.id-b.id}),P=E.map(function(e,i){return{e:e,x:i/(E.length-1),r:CO.indexOf(e.c),s:Math.random()*7,v:0,w:Math.random()-.5}}),TK=[-3000,-500,500,1500,1800,1900,2000].map(function(y){var i=0;while(i<E.length-1&&E[i].y<y)i++;return[y,i/(E.length-1)]});
  h.className="an-h an-ce";h.innerHTML='<canvas role="img" aria-label="Tutte le schede come punti, dalla più antica alla più recente. Quelle trovate si accendono."></canvas><div class="an-t an-pic"><b></b><span></span></div>';h.appendChild(pb());var c=h.querySelector("canvas"),pos=[];
  o=an(c,function(g,w,hh,o){g.fillStyle="#050a16";g.fillRect(0,0,w,hh);var n=0,top=34,H1=hh-34-78,pk=Math.floor(o.t/2600)%P.length,sp=null;pos=[];
   /* a riposo, una scheda alla volta si fa avanti */
   var sc=on?null:P[(pk*97+31)%P.length];g.font="500 11px Inter,system-ui,sans-serif";g.textAlign="center";var lx=-99;TK.forEach(function(k){var x=14+k[1]*(w-28),t=k[0]<0?(-k[0])+" a.C.":String(k[0]),tw=g.measureText(t).width/2;g.fillStyle="rgba(255,255,255,.07)";g.fillRect(x,top-6,1,H1+12);if(x-tw<lx+8||x-tw<6||x+tw>w-6)return;lx=x+tw;g.fillStyle="#a1a1a6";g.fillText(t,x,18)});
   P.forEach(function(z){var t=on?(on[z.e.id]?1:-.75):0;z.v+=(t-z.v)*(fermo?1:.14);if(t>0)n++;var x=14+z.x*(w-28),y=top+(z.r+.5+z.w*.72)*H1/5+(fermo?0:Math.sin(o.t/1100+z.s)*2),a=.62+z.v*(z.v<0?.66:.38),r=1.7+Math.max(0,z.v)*2.6;g.globalAlpha=a;g.fillStyle=CC[z.e.c];if(z.v>.3){g.globalAlpha=.25*z.v;g.beginPath();g.arc(x,y,r*2.6,0,7);g.fill();g.globalAlpha=1}g.beginPath();g.arc(x,y,r,0,7);g.fill();if(!on||t>0)pos.push([x,y,z.e]);if(z===sc)sp=[x,y]});g.globalAlpha=1;
   if(sp){var u=fermo?.5:(o.t%2600)/2600;g.beginPath();g.arc(sp[0],sp[1],5+u*13,0,7);g.strokeStyle="rgba(255,255,255,"+(1-u)+")";g.lineWidth=2;g.stroke();g.beginPath();g.arc(sp[0],sp[1],4,0,7);g.fillStyle="#fff";g.fill();testo(o,fy(sc.e.y),sc.e.n);o.sc=sc.e}
   else{testo(o,n?(n===1?"1 scheda accesa":n+" schede accese"):"Nessuna scheda",n?"Tocca un punto per aprirla":"Prova con un\u2019altra parola");o.sc=null}});
  o.B=h.querySelector("b");o.S=h.querySelector("span");c.style.cursor="pointer";c.addEventListener("click",function(ev){var b=null,d=28;pos.forEach(function(z){var k=Math.hypot(z[0]-ev.offsetX,z[1]-ev.offsetY);if(k<d){d=k;b=z[2]}});if(!b&&o.sc&&ev.offsetY>c.clientHeight-90)b=o.sc;if(b)A.openModal(b.id)});return h}
 function metti(){var s=p.querySelector(".fz-sb");if(s&&!p.querySelector(".an-ce"))s.after(crea())}new MutationObserver(metti).observe(p,{childList:true});metti()}
/* ---- Salvati: le proprie schede, unite come una costellazione ---- */
function salvati(){var p=document.querySelector('#fd [data-p="salvati"]');if(!p)return;
 function crea(){var E=F.salvati(),vuoto=!E.length,h=document.createElement("div"),S=stelle(130),MAX=14,V=E.length>MAX?E.slice(0,MAX):E,n=vuoto?7:V.length,pos=[];
  /* posizioni fisse: la stessa raccolta disegna sempre la stessa figura */
  var N=[];for(var i=0;i<n;i++){var k=vuoto?i*3+1:V[i].id,a=((k*137)%100)/100;N.push({x:n===1?.5:.1+.8*i/(n-1),y:.16+.62*(n===1?.4:i%2?a*.42:.52+a*.42),e:V[i],m:null});if(!vuoto){var m=F.img(V[i].n);if(m){N[i].m=new Image();N[i].m.src=F.SF(m.f,320)}}}
  h.className="an-h an-sa";h.innerHTML='<canvas role="img" aria-label="'+(vuoto?"Una costellazione vuota":"La tua costellazione: "+esc(V.map(function(e){return e.n}).join(", ")))+'"></canvas><div class="an-t an-pic"><b></b><span></span></div>';h.appendChild(pb());var c=h.querySelector("canvas");
  var o=an(c,function(g,w,hh,o){g.fillStyle="#03060f";g.fillRect(0,0,w,hh);cielo(g,w,hh,S,o.t,1);var T=fermo?1e9:o.t,H1=hh-64,Q=N.map(function(z,i){return[z.x*w,z.y*H1+(fermo?0:Math.sin(o.t/1500+i*1.7)*4),z]}),st=420;pos=Q;
   g.lineWidth=1.6;g.lineCap="round";for(var i=1;i<Q.length;i++){var f=es((T-i*st)/st);if(f<=0)break;var a=Q[i-1],b=Q[i];g.setLineDash(vuoto?[4,7]:[]);g.strokeStyle=vuoto?"rgba(160,190,255,.32)":"rgba(255,207,122,.6)";g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(mx(a[0],b[0],f),mx(a[1],b[1],f));g.stroke()}g.setLineDash([]);
   var cur=vuoto||n<1?-1:Math.floor(Math.max(0,o.t-n*st)/2400)%n,R=cl(w/(n+2.5),13,30);
   Q.forEach(function(q,i){var f=es((T-i*st)/300);if(f<=0)return;var z=q[2],r=(vuoto?3.5:R*(i===cur?1.22:1))*f,gl=g.createRadialGradient(q[0],q[1],r*.5,q[0],q[1],r*2);gl.addColorStop(0,vuoto?"rgba(160,190,255,.5)":"rgba(255,207,122,.4)");gl.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gl;g.beginPath();g.arc(q[0],q[1],r*2,0,7);g.fill();
    if(z.m&&z.m.complete&&z.m.naturalWidth){var s=Math.min(z.m.naturalWidth,z.m.naturalHeight);g.save();g.beginPath();g.arc(q[0],q[1],r,0,7);g.clip();g.drawImage(z.m,(z.m.naturalWidth-s)/2,(z.m.naturalHeight-s)*.3,s,s,q[0]-r,q[1]-r,r*2,r*2);g.restore()}else{g.fillStyle=vuoto?"#cfe0ff":CC[z.e.c];g.beginPath();g.arc(q[0],q[1],vuoto?r:r*.5,0,7);g.fill()}
    if(!vuoto){g.beginPath();g.arc(q[0],q[1],r,0,7);g.strokeStyle=i===cur?"#fff":"rgba(255,255,255,.5)";g.lineWidth=i===cur?2.5:1.3;g.stroke()}});
   if(vuoto)testo(o,"La tua costellazione","Ogni scheda che salvi diventa una stella.");else testo(o,fy(V[cur].y),V[cur].n)});
  o.B=h.querySelector("b");o.S=h.querySelector("span");if(!vuoto){c.style.cursor="pointer";c.addEventListener("click",function(ev){var b=null,d=36;pos.forEach(function(q){var k=Math.hypot(q[0]-ev.offsetX,q[1]-ev.offsetY);if(k<d){d=k;b=q[2].e}});if(b)A.openModal(b.id)})}return h}
 function metti(){var t=p.querySelector("h1");if(!t||p.querySelector(".an-sa"))return;(p.querySelector(".fz-sub")||t).after(crea())}new MutationObserver(metti).observe(p,{childList:true});metti()}
/* ---- Storie: dal Big Bang alle storie ---- */
var TP=[[0,"13,8 miliardi di anni fa","Il Big Bang"],[1700,"oltre 13 miliardi di anni fa","Le prime stelle e le prime galassie"],[3800,"4,6 miliardi di anni fa","Nasce il Sole"],[5300,"4,5 miliardi di anni fa","Nasce la Terra"],[6900,"300.000 anni fa","Compare Homo sapiens"]];
function apertura(){var fd=document.getElementById("fd");if(!fd||document.getElementById("an-st"))return;var O=document.createElement("div"),n=F.ST.length;O.id="an-st";O.dataset.p="storie";O.setAttribute("aria-label","Apertura");
 O.innerHTML='<canvas aria-hidden="true"></canvas><div class="an-w"><h1>Tutta la storia,<br>in '+n+' storie.</h1><p></p><button type="button" class="an-go">Scorri le storie</button></div>';O.appendChild(pb());fd.appendChild(O);O.classList.add("on");
 var G=[],i,S=stelle(150);for(i=0;i<1500;i++){var rr=Math.pow(Math.random(),1.5),a=(i%4)*Math.PI/2+rr*5.4+Math.pow(Math.random(),3)*(Math.random()<.5?1:-1)*(.4+rr*.5);G.push([Math.cos(a)*rr,Math.sin(a)*rr,.7+Math.random()*1.5,rr<.28?"#ffe0ad":Math.random()<.07?"#ff8fdc":rr<.6?"#cfd8ff":"#7fb2ff"])}
 var I=F.ST.filter(function(s){return s.c}).slice(0,14).map(function(s){var m=new Image();m.src=F.SF(s.c.f,320);return m}),tx=O.querySelector("p"),l=-1,END=9000;
 var o=an(O.querySelector("canvas"),function(g,w,h,o){var t=fermo?END+4000:o.t,x=w/2,y=h*.38,z=es((t-3600)/2600),R=Math.min(w,h)*.62;g.fillStyle="#000";g.fillRect(0,0,w,h);cielo(g,w,h,S,t,cl(t/1500,0,1));
  var ex=es(t/2600),sc=R*(.04+.96*ex)*(1+z*7),fa=1-es((t-5000)/1500)*.9,ro=t*.00011,cr=Math.cos(ro),sr=Math.sin(ro),fx=-.42*z*sc,fyy=.16*z*sc;
  if(fa>.02){g.globalCompositeOperation="lighter";var co=g.createRadialGradient(x+fx,y+fyy,0,x+fx,y+fyy,sc*.4);co.addColorStop(0,"rgba(255,220,165,"+.75*fa+")");co.addColorStop(1,"rgba(255,160,90,0)");g.fillStyle=co;g.fillRect(0,0,w,h);
   for(var j=0;j<G.length;j++){var p=G[j],px=(p[0]*cr-p[1]*sr)*sc+x+fx,py=(p[0]*sr+p[1]*cr)*sc*.5+y+fyy;if(px<-3||px>w+3||py<-3||py>h+3)continue;g.globalAlpha=fa*.85;g.fillStyle=p[3];var q=p[2]*(1+z*.7);g.fillRect(px,py,q,q)}g.globalAlpha=1;g.globalCompositeOperation="source-over"}
  var fl=Math.pow(cl(1-t/1100,0,1),2);if(fl>0){var f=g.createRadialGradient(x,y,0,x,y,Math.max(w,h)*(.25+(1-fl)*.7));f.addColorStop(0,"rgba(255,255,255,"+fl+")");f.addColorStop(.3,"rgba(255,230,190,"+fl*.8+")");f.addColorStop(1,"rgba(120,80,200,0)");g.fillStyle=f;g.fillRect(0,0,w,h)}
  var su=es((t-3800)/900)*(1-es((t-6400)/900));if(su>.01){var sx=x-R*.55,sy=y-R*.35,sg=g.createRadialGradient(sx,sy,0,sx,sy,R*.7);sg.addColorStop(0,"rgba(255,250,225,"+su+")");sg.addColorStop(.15,"rgba(255,215,130,"+su*.8+")");sg.addColorStop(1,"rgba(255,130,40,0)");g.fillStyle=sg;g.fillRect(0,0,w,h)}
  var er=es((t-5100)/1700),r=Math.min(w,h)*.2*er,C=es((t-7200)/1700),Q=[];
  if(C>0)I.forEach(function(m,k){var a=k/I.length*6.2832+t*.00018,zz=Math.sin(a),ra=k%2?1:.78;Q.push({m:m,z:zz,x:x+Math.cos(a)*Math.min(w*.47,h*.4)*ra*C,y:y+(zz*.42+(k%2?-.05:.06))*Math.min(w*.62,h*.46)*ra*C,r:Math.min(w,h)*.062*(1+zz*.32)*C})});Q.sort(function(a,b){return a.z-b.z});
  function fo(q){if(!q.m.complete||!q.m.naturalWidth||q.r<1)return;var m=q.m,s=Math.min(m.naturalWidth,m.naturalHeight);g.save();g.globalAlpha=.55+.45*(q.z+1)/2;g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.clip();g.drawImage(m,(m.naturalWidth-s)/2,(m.naturalHeight-s)*.3,s,s,q.x-q.r,q.y-q.r,q.r*2,q.r*2);g.restore();g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.strokeStyle="rgba(255,255,255,"+(.35+.4*(q.z+1)/2)+")";g.lineWidth=1.5;g.stroke()}
  Q.filter(function(q){return q.z<=0}).forEach(fo);if(er>.01)globo(g,x,y,r,t*.012);Q.filter(function(q){return q.z>0}).forEach(fo);
  var k=TP.length;if(t<END){k=0;TP.forEach(function(p,j){if(t>=p[0])k=j})}if(k!==l){l=k;tx.innerHTML=k<TP.length?"<b>"+TP[k][1]+"</b><br>"+TP[k][2]:A.E.filter(function(e){return !e.hid}).length+" schede, ognuna con le sue fonti."}});
 function via(){if(O._v)return;O._v=1;O.classList.add("via");setTimeout(function(){o.stop();O.remove()},fermo?0:600)}
 O.querySelector(".an-go").onclick=via;var y0=null;O.addEventListener("touchstart",function(e){y0=e.touches[0].clientY},{passive:true});O.addEventListener("touchend",function(e){if(y0!=null&&y0-e.changedTouches[0].clientY>40)via();y0=null},{passive:true});O.addEventListener("wheel",function(e){if(e.deltaY>8)via()},{passive:true});
 addEventListener("keydown",function k(e){if(O._v)return removeEventListener("keydown",k,true);if(!O.classList.contains("on")||H.classList.contains("fd-sec"))return;if(/^(ArrowDown|ArrowRight|Escape|PageDown)$/.test(e.key)){e.preventDefault();e.stopImmediatePropagation();via()}},true)}
window.__ANIMA={mini:mini,apri:function(){F.go("storie",{force:1});apertura()},state:function(){return{f:fermo,n:L.length,c:!!CF}},_L:function(){return L}};
scuola();esplora();tempo();cerca();salvati();
var ss=null;try{ss=sessionStorage.getItem("vt-ap");sessionStorage.setItem("vt-ap","1")}catch(e){}
if(!ss&&!H.classList.contains("fd-intro")&&H.classList.contains("fd-lock")&&F.tab()==="storie"&&!/[?&]s=/.test(location.search))apertura();
})();
