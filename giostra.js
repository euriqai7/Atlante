/* Giostra 3D: una fila di schede in profondita', quella al centro in primo piano. Si scorre col dito, si apre con un tocco.
   La usano la Home (Esplora, Viaggia, Scopri) e ogni scheda (i fatti collegati, in ordine di tempo). */
(function(){
"use strict";
var A=window.__ATL,F=window.__FEED;if(!A||!F||window.__GS)return;
var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})},fy=function(y){return y<0?(-y).toLocaleString("it-IT",{useGrouping:-y>9999})+" a.C.":String(y)};
var CC={eu:"#64b5ff",am:"#ff8a5c",as:"#ffcf7a",af:"#4fd78a",oc:"#c58bff"},CN={eu:"Europa",am:"Americhe",as:"Asia",af:"Africa",oc:"Oceania"};
var piatto=matchMedia("(prefers-reduced-motion: reduce)");
var css=`
.gi{--w:min(62vw,250px);--h:310px;position:relative}
.gi-s{display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;padding:12px calc(50% - var(--w)/2) 22px;overscroll-behavior-x:contain}
.gi-s::-webkit-scrollbar{display:none}
.gi-i{position:relative;flex:0 0 var(--w);scroll-snap-align:center;box-sizing:border-box}
:is(html,#_#_) .gi-i>button{position:relative!important;display:block!important;box-sizing:border-box;width:100%!important;height:var(--h)!important;min-height:0!important;aspect-ratio:auto!important;margin:0!important;padding:0!important;border:0!important;border-radius:26px!important;overflow:hidden;background:#1c1c1e!important;color:#fff!important;text-align:left!important;cursor:pointer;will-change:transform;backface-visibility:hidden;box-shadow:0 24px 50px rgba(0,0,0,.55),inset 0 0 0 1px rgba(255,255,255,.16)!important;transition:none!important;filter:none!important}
:is(html,#_#_) .gi-i>button:focus-visible{outline:3px solid #6cb4ff!important;outline-offset:3px}
.gi-i .gi-m{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#1c1c1e}
.gi-i .gi-o{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.3),rgba(0,0,0,0) 26%,rgba(0,0,0,.12) 42%,rgba(0,0,0,.92) 88%)}
.gi-i .gi-v{position:absolute;inset:0;display:grid;place-items:center;padding-bottom:70px;font:700 46px/1 Inter,system-ui,sans-serif;letter-spacing:-.04em;color:rgba(255,255,255,.92)}
.gi-i .gi-k{position:absolute;left:12px;top:12px;max-width:calc(100% - 24px);box-sizing:border-box;padding:6px 12px;border-radius:99px;background:rgba(18,18,20,.82);color:#fff;font:600 13px/1.3 Inter,system-ui,sans-serif}
.gi-i .gi-k.c{background:#ffcf7a;color:#201400}.gi-i .gi-k.k{background:#7ee2a8;color:#04210f}.gi-i .gi-k.q{background:#fff;color:#000}
.gi-i .gi-b{position:absolute;left:16px;right:14px;bottom:15px}
.gi-i .gi-b i{display:block;font:600 15px/1.3 Inter,system-ui,sans-serif;font-style:normal;color:#ffcf7a;font-variant-numeric:tabular-nums}
.gi-i .gi-b b{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;margin-top:3px;font:700 20px/1.18 Inter,system-ui,sans-serif;letter-spacing:-.02em;color:#fff;text-wrap:balance}
.gi-i .gi-b small{display:block;margin-top:5px;font:500 14px/1.32 Inter,system-ui,sans-serif;color:#e3e3e8}
:is(html,#_#_) .gi-f{position:absolute!important;z-index:200;top:50%;width:48px!important;height:48px!important;min-height:0!important;margin:-24px 0 0!important;padding:0!important;border:0!important;border-radius:50%!important;background:rgba(44,44,48,.88)!important;color:#fff!important;font:400 26px/1 Inter,system-ui,sans-serif!important;cursor:pointer;display:none}
:is(html,#_#_) .gi-f.p{left:6px}:is(html,#_#_) .gi-f.n{right:6px}:is(html,#_#_) .gi-f:disabled{opacity:.25}
@media (hover:hover) and (min-width:760px){:is(html,#_#_) .gi-f{display:block}.gi{--w:260px;--h:330px}}
/* scelta a segmenti */
.gs-sg{display:flex;gap:4px;padding:4px;margin:0 0 6px;border-radius:16px;background:#1c1c1e}
:is(html,#_#_) .gs-sg button{box-shadow:none!important;flex:1 1 auto;min-height:44px!important;padding:0 8px!important;border:0!important;border-radius:12px!important;background:none!important;color:#d2d2d7!important;font:600 15px/1.2 Inter,system-ui,sans-serif!important;cursor:pointer;white-space:nowrap}
:is(html,#_#_) .gs-sg button[aria-selected=true]{background:#f5f5f7!important;color:#000!important}
:is(html,#_#_) .gs-sg button:focus-visible{outline:3px solid #6cb4ff!important;outline-offset:1px}
/* scheda a linguette */
html.xa #md .mdf{display:none!important}
html.xa #md .mdbox{overflow-x:hidden}
#md .gs-t{position:sticky;top:64px;z-index:6;margin:14px -4px 16px;box-shadow:0 0 0 8px #0b0b0d}
#md .gs-p[hidden]{display:none!important}
#md .gs-p .tr-q>i{display:none}
html.xa #md .gs-p>.tr-q:first-child{margin-top:4px}
#md .gs-p>.sc-f{display:flex!important;flex-wrap:nowrap;gap:8px;overflow-x:auto;scrollbar-width:none;margin-left:-16px;margin-right:-16px;padding:0 16px}#md .gs-p>.sc-f::-webkit-scrollbar{display:none}#md .gs-p>.sc-f>*{flex:0 0 auto}
:is(html,#_#_) #md .gs-bk{display:block!important;max-width:100%;min-height:44px!important;margin:-6px 0 6px!important;padding:0!important;border:0!important;background:none!important;color:#64a8ff!important;font:600 16px/1.3 Inter,system-ui,sans-serif!important;text-align:left!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer}
.gs-c{margin:26px 0 0}
.gs-c>h3{margin:0 0 12px!important;font:700 24px/1.2 Inter,system-ui,sans-serif!important;letter-spacing:-.025em!important;color:#f5f5f7!important}
.gs-c .gi{margin:0 -16px}
.gs-as{display:flex;justify-content:space-between;margin:10px 2px 0;font:600 14px/1.3 Inter,system-ui,sans-serif;color:#a1a1a6}
.gs-x{min-height:92px;padding:14px 16px;border-radius:18px;background:#161618;font:400 16px/1.45 Inter,system-ui,sans-serif;color:#e3e3e8}
.gs-x p{margin:0!important;font-size:16px!important;line-height:1.45!important;color:#e3e3e8!important}.gs-x .gs-pr{margin-top:8px!important;font-size:14px!important;color:#a1a1a6!important}.gs-x .gs-pr span{display:block}.gs-x .gs-pr a{display:inline-block;padding:5px 14px 5px 0;color:#64a8ff;text-decoration:underline;text-underline-offset:3px}
:is(html,#_#_) .gs-gl{display:flex!important;align-items:center;justify-content:center;width:100%!important;min-height:50px!important;margin:12px 0 0!important;border:0!important;border-radius:99px!important;background:#2c2c2e!important;color:#f5f5f7!important;font:600 16px Inter,system-ui,sans-serif!important;cursor:pointer}
@keyframes gs-in{from{opacity:0;transform:perspective(900px) translate3d(40px,0,-120px) rotateY(-10deg)}to{opacity:1;transform:none}}
#md .mdc.gs-in{animation:gs-in .38s cubic-bezier(.2,.8,.2,1)}
@media (min-width:900px){#md .mdc{grid-template-columns:minmax(0,1fr)!important}.gs-c .gi{margin:0}}
@media (prefers-reduced-motion:reduce){#md .mdc.gs-in{animation:none}}
@media print{#md .gs-p[hidden]{display:block!important}.gs-t,.gs-c .gi,.gs-gl{display:none!important}}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

/* items = html dei pulsanti; i = indice di partenza; su(i) quando cambia quella al centro */
function giostra(el,items,i,su){el.classList.add("gi");i=i||0;el.innerHTML='<div class="gi-s">'+items.map(function(){return '<div class="gi-i"></div>'}).join("")+'</div><button type="button" class="gi-f p" aria-label="Precedente">\u2039</button><button type="button" class="gi-f n" aria-label="Successiva">\u203a</button>';
 var s=el.firstChild,K=[].slice.call(s.children),N=K.length,c=-1,raf=0,pr=el.children[1],nx=el.children[2],W=0,pieni={};
 /* solo le schede vicine esistono davvero: con centinaia di fatti la pagina resta leggera */
 function riempi(n){for(var j=Math.max(0,n-5);j<=Math.min(N-1,n+5);j++)if(!pieni[j]){pieni[j]=1;K[j].innerHTML=typeof items[j]==="function"?items[j]():items[j]}
  if(N>24)for(var q in pieni)if(Math.abs(q-n)>9&&!K[q].contains(document.activeElement)){K[q].innerHTML="";delete pieni[q]}}
 riempi(i);
 function disegna(){raf=0;W=K[0]?K[0].offsetWidth:0;if(!W)return;var x=s.scrollLeft/W,n=Math.max(0,Math.min(N-1,Math.round(x)));if(n!==c)riempi(n);
  for(var j=Math.max(0,n-5);j<=Math.min(N-1,n+5);j++){var k=K[j],b=k.firstChild,d=Math.max(-3,Math.min(3,j-x)),a=Math.abs(d);if(!b)continue;k.style.zIndex=100-Math.round(a*20);
   b.style.transform=piatto.matches?"scale("+(a<.5?1:.94)+")":"perspective(1000px) translate3d("+(-d*15).toFixed(2)+"%,0,"+(-Math.min(a,2)*110).toFixed(1)+"px) rotateY("+(-Math.max(-1,Math.min(1,d))*34).toFixed(2)+"deg)";b.style.opacity=a>2.6?0:1-Math.min(a,2)*.2}
  if(n!==c){c=n;pr.disabled=n===0;nx.disabled=n===N-1;if(su)su(n)}}
 function poi(){if(!raf)raf=requestAnimationFrame(disegna)}
 function vai(n,l){s.scrollTo({left:n*W,behavior:l&&!piatto.matches?"smooth":"instant"})}
 s.addEventListener("scroll",poi,{passive:true});pr.onclick=function(e){e.stopPropagation();vai(c-1,1)};nx.onclick=function(e){e.stopPropagation();vai(c+1,1)};
 var pos=false;new ResizeObserver(function(){var w=K[0]?K[0].offsetWidth:0;if(!w)return;if(!pos||w!==W){var n=pos?Math.max(c,0):i;W=w;pos=true;vai(n)}poi()}).observe(s);
 return{vai:vai}}

/* una scheda della giostra per un evento */
function carta(e,k,cl){var m=F.img(e.n);return '<button type="button" data-gs="'+e.id+'">'+(m?'<img class="gi-m" alt="" loading="lazy" src="'+esc(F.SF(m.f,500))+'" style="object-position:'+esc(m.p||"center 30%")+'" onerror="this.remove()">':'<span class="gi-v" style="background:linear-gradient(150deg,'+CC[e.c]+'55,#141416 70%)">'+fy(e.y)+'</span>')+'<span class="gi-o"></span><span class="gi-k '+(cl||"")+'">'+esc(k)+'</span><span class="gi-b"><i>'+fy(e.y)+" \u00b7 "+CN[e.c]+'</i><b>'+esc(e.n)+'</b></span></button>'}

/* ---- scheda ---- */
var TI={per:"Stesse persone o temi",rot:"Stessi luoghi e scambi",ide:"Stesse idee",sto:"Stesso contesto",cau:"Causa"},ult=null,pila=[],ind=false;
function ids(x){return x?[].map.call(x.querySelectorAll("[data-id]"),function(b){return{id:+b.dataset.id,b:b}}):[]}
function scheda(B,M,m,sec,e){if(!e||m.querySelector(".gs-t"))return;
 if(ind)ind=false;else if(ult!=null&&ult!==e.id){var q=pila.indexOf(e.id);if(q>=0)pila=pila.slice(0,q);else pila.push(ult)}
 var nuovo=ult!==e.id;ult=e.id;
 var P={};["f","p","s","a"].forEach(function(k){var d=document.createElement("div");d.className="gs-p";d.id="gs-"+k;d.setAttribute("role","tabpanel");d.hidden=k!=="f";P[k]=d});
 /* ogni blocco al suo posto: il titolo decide dove va quello che segue */
 var z=null,in1=null,do1=null;[].slice.call(m.children).forEach(function(x){if(x.matches(".tr-q")){var t=x.textContent;z=/successo/.test(t)?"f":/intanto/i.test(t)?"i":/Perch/.test(t)?"p":/dopo/i.test(t)?"d":z}
  if(!z)return;if(x.matches(".sc-s"))return P.s.appendChild(x);if(x.matches(".cv,.ntz,.mdmeta"))return P.a.appendChild(x);
  if(z==="i"){if(x.matches(".tr-l"))in1=x;if(x.matches(".tr-l,.tr-q"))return x.remove()}if(z==="d"){if(x.matches(".tr-l"))do1=x;if(x.matches(".tr-l,.tr-q"))return x.remove()}
  P[z==="p"?"p":"f"].appendChild(x)});
 var T=sec.querySelector(".sg-t");if(T)T.remove();[].slice.call(sec.children).forEach(function(x){(x.dataset.g==="fonti"?P.s:P.a).appendChild(x)});
 P.a.classList.add("mdsec");P.s.classList.add("mdsec");sec.hidden=true;
 if(!P.p.children.length)P.p.innerHTML='<p class="gs-x">Per questo fatto non abbiamo ancora una causa con le fonti. Guarda i fatti collegati nella prima pagina.</p>';
 var cx=P.f.querySelector("[data-cnx]");if(cx)cx.remove();
 var nv=document.createElement("div");nv.className="gs-sg gs-t";nv.setAttribute("role","tablist");nv.setAttribute("aria-label","Parti della scheda");nv.innerHTML=[["f","Il fatto"],["p","Perch\u00e9"],["s","Fonti"],["a","Altro"]].map(function(t){return '<button type="button" role="tab" data-p="'+t[0]+'" aria-controls="gs-'+t[0]+'" aria-selected="'+(t[0]==="f")+'">'+t[1]+'</button>'}).join("");
 m.appendChild(nv);["f","p","s","a"].forEach(function(k){m.appendChild(P[k])});
 function apri(k){[].forEach.call(nv.children,function(b){b.setAttribute("aria-selected",String(b.dataset.p===k))});for(var j in P)P[j].hidden=j!==k;var d=nv.getBoundingClientRect().top-B.getBoundingClientRect().top;if(d<66||B.scrollTop>nv.offsetTop)B.scrollTop=Math.max(0,P[k].getBoundingClientRect().top-B.getBoundingClientRect().top+B.scrollTop-138)}
 nv.addEventListener("click",function(ev){var b=ev.target.closest("button");if(b){ev.stopPropagation();apri(b.dataset.p)}});
 nv.addEventListener("keydown",function(ev){var d=ev.key==="ArrowRight"?1:ev.key==="ArrowLeft"?-1:0;if(!d)return;ev.preventDefault();ev.stopPropagation();var b=[].slice.call(nv.children),i=(b.indexOf(document.activeElement)+d+4)%4;b[i].focus();apri(b[i].dataset.p)});
 if(pila.length){var bk=document.createElement("button");bk.type="button";bk.className="gs-bk";bk.textContent="\u2039 Torna a: "+A.E[pila[pila.length-1]].n;bk.onclick=function(ev){ev.stopPropagation();ind=true;A.openModal(pila.pop())};m.insertBefore(bk,m.firstChild)}
 collegati(P.f,e,in1,do1);
 if(nuovo&&pila.length){var c=m.parentNode;c.classList.remove("gs-in");void c.offsetWidth;c.classList.add("gs-in");setTimeout(function(){c.classList.remove("gs-in")},450)}}
function collegati(h,e,in1,do1){var R=window.__RETE,l=R?R.legami(e.id):{c:[],k:[],a:[]};if(l.c==null)return;
 var v={},L=[];v[e.id]=1;
 var met=function(r,k,cl){if(!r.e||r.e.hid||v[r.e.id])return;v[r.e.id]=1;L.push({e:r.e,k:k,cl:cl,x:r.x,r:r})};
 l.c.forEach(function(r){met(r,"Causa","c")});var qui=L.length;L.push({e:e,k:"Sei qui",cl:"q",x:"Scorri a sinistra per vedere da dove nasce questo fatto, a destra per vedere che cosa ha portato."});
 l.k.forEach(function(r){met(r,"Conseguenza","k")});ids(do1).forEach(function(o){var x=A.E[o.id];if(x)met({e:x,x:""},"Venuto dopo","k")});
 var I=ids(in1).map(function(o){var x=A.E[o.id],s=o.b.querySelector("small"),t=(s?s.textContent:"").split(" \u00b7 ")[1]||"Stesso periodo";return x&&{e:x,k:t,x:x.d}}).filter(Boolean);
 var S=l.a.filter(function(r){return r.e&&!r.e.hid}).map(function(r){return{e:r.e,k:TI[r.t]||"Collegato",x:r.x,r:r}});
 var V=[["t","Prima e dopo",L.length>1?L:[],qui],["i","Intanto",I,0],["s","Simili",S,0]].filter(function(x){return x[2].length});if(!V.length)return;
 var b=document.createElement("section");b.className="gs-c";b.innerHTML='<h3>I fatti collegati</h3>'+(V.length>1?'<div class="gs-sg" role="tablist" aria-label="Quali fatti">'+V.map(function(x,i){return '<button type="button" role="tab" data-i="'+i+'" aria-selected="'+(i===0)+'">'+x[1]+'</button>'}).join("")+'</div>':"")+'<div class="gs-as" aria-hidden="true"></div><div class="gs-g"></div><div class="gs-x"></div>'+(window.__GX&&__GX.legami?'<button type="button" class="gs-gl" data-cnx data-cid="'+e.id+'">Vedili sul mappamondo</button>':"");
 var mz=h.querySelector(".sc-mz");h.insertBefore(b,mz||null);
 var g=b.querySelector(".gs-g"),x=b.querySelector(".gs-x"),as=b.querySelector(".gs-as");
 function mostra(i){var z=V[i],l=z[2],n=document.createElement("div");g.replaceWith(n);g=n;n.className="gs-g";as.innerHTML=z[0]==="t"?'<span>'+(z[3]>0?"\u2039 Prima":"")+'</span><span>'+(l.length-1>z[3]?"Dopo \u203a":"")+'</span>':"";
  giostra(n,l.map(function(r){return carta(r.e,r.k,r.cl)}),z[3],function(j){var r=l[j];x.innerHTML='<p>'+esc(r.x||r.e.d)+'</p>'+(r.r&&r.r.x&&R?'<p class="gs-pr">'+R.prova(r.r,e.id)+'</p>':"")});
  [].forEach.call(b.querySelectorAll(".gs-sg button"),function(t,j){t.setAttribute("aria-selected",String(j===i))})}
 b.addEventListener("click",function(ev){var t=ev.target.closest("button");if(!t)return;if(t.dataset.i!=null){ev.stopPropagation();return mostra(+t.dataset.i)}if(t.dataset.gs!=null){ev.stopPropagation();if(+t.dataset.gs!==e.id)A.openModal(+t.dataset.gs)}});
 mostra(0)}
var MD=document.getElementById("md");if(MD)new MutationObserver(function(){if(MD.hidden){ult=null;pila=[]}}).observe(MD,{attributes:true,attributeFilter:["hidden"]});
window.__GS={giostra:giostra,scheda:scheda};
})();
