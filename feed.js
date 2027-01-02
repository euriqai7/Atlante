/* Viaggio Temporale – struttura dell'app: Storie a scorrimento, Tempo, Esplora, Cerca, Salvati.
   Sostituisce la pagina unica: si vede una cosa alla volta. Le sezioni storiche restano e si aprono da sole, a schermo pieno. */
(function(){
"use strict";
if(document.getElementById("fd")||!window.__ATL||!window.__STORIE)return;
var A=window.__ATL,E=A.E,ST=window.__STORIE.L,IM=window.__STORIE.I,GR=window.__STORIE.G||[],MED=window.__MED||{},H=document.documentElement;
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var CN={eu:"Europa",am:"Americhe",as:"Asia",af:"Africa",oc:"Oceania"},CC={eu:"#6ab8ff",am:"#ff8a5c",as:"#ffd27a",af:"#5fd38a",oc:"#c77dff"},IN={eu:"in Europa",am:"nelle Americhe",as:"in Asia",af:"in Africa",oc:"in Oceania"};
var fy=function(y){return y<0?(-y).toLocaleString("it-IT",{useGrouping:-y>9999})+" a.C.":String(y)};
var SF=function(f,w){return "https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(f)+"?width="+(w||800)},FP=function(f){return "https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(f.replace(/ /g,"_"))};
var by={};E.forEach(function(e){by[e.n]=e});
var get=function(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},put=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
ST=ST.map(function(s){var o={k:s.k,g:s.g,ic:s.ic,t:s.t,s:s.s,r:s.r,m:s.m||{},e:s.e.map(function(n){return by[n]}).filter(Boolean)};return o}).filter(function(s){return s.e.length>2});
/* verso del tempo: dall'inizio alla fine, oppure dalla fine all'inizio */
var REV=!!get("vt-rev",0);ST.forEach(function(s){if(REV||s.r)s.e.reverse()});
/* s.r: storia pensata per partire da oggi, resta sempre all'indietro */
function rv(s){return !!s.r||REV}
function vb(c){return '<button type="button" class="fz-vr '+(c||"")+'" data-verso aria-pressed="'+REV+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/></svg>'+(REV?"Parti dal passato":"Parti dalla fine")+'</button>'}
/* all'indietro ogni tappa chiede da dove viene: PQ distingue la causa vera da ciò che c'era soltanto prima */
var PQ=window.__PERCHE||{P:{},B:{}};
function perche(e){var c=PQ.P[e.n],k=!!c;c=c||PQ.B[e.n];var o=c&&by[c[0]];if(o&&o.hid)o=null;return c&&(o||k)?{c:k,e:o||null,t:c[1],s:k&&c[2]||null}:null}
function pfo(w){if(!w.c)return"";return w.s?'<div class="fz-pf"><span>Fonti di questa causa</span>'+w.s.map(function(s){return'<a href="'+esc(s[1]).replace(/"/g,"&quot;")+'" target="_blank" rel="noopener">'+esc(s[0])+'</a>'}).join("")+'</div>':'<div class="fz-pf fz-pn"><span>Causa scelta dalla redazione, fonti specifiche ancora da aggiungere</span></div>'}
function pbox(e,cls){var w=perche(e);return w?'<details class="fz-pq '+(cls||"")+'"><summary>'+(w.c?"Perché si è arrivati a questo?":"Che cosa c\u2019era prima?")+'</summary><p>'+esc(w.t)+'</p>'+pfo(w)+(w.e?'<button type="button" data-o="'+w.e.id+'">'+fy(w.e.y)+' · '+esc(w.e.n)+'</button>':'')+'</details>':""}
/* nella scheda: la catena dei perché, di causa in causa, finché ne conosciamo una */
window.__PQH=function(e){var w=perche(e),h="",n=0,x=e,seen={};if(!w||!w.c)return"";while(w&&w.c&&n<8&&!seen[x.n]){seen[x.n]=1;h+='<li><p>'+esc(w.t)+'</p>'+pfo(w)+(w.e?'<button type="button" data-id="'+w.e.id+'">'+fy(w.e.y)+' \u00b7 '+esc(w.e.n)+'</button>':'')+'</li>';n++;x=w.e;w=x?perche(x):null}
 return '<details class="fz-ct"'+(e.t==="war"||SV[e.sc]?' open':window.__TRE?' open':'')+'><summary>Di causa in causa</summary><ol>'+h+'</ol><p class="fz-cn">Sono le cause principali scelte dalla redazione, non tutte quelle possibili. Spiegare non vuol dire giustificare.</p></details>'};
/* le tre domande della scheda: che cosa, intanto altrove, perché (e che cosa ne è venuto) */
var OR=["eu","as","af","am","oc"];
function finestra(y){return y<-8000?1500:y<-3000?800:y<-1000?200:y<0?100:y<1000?60:y<1500?30:y<1800?15:y<1900?8:5}
function altrove(e){var w=finestra(e.y),b={};E.forEach(function(o){if(o.hid||o.c===e.c||o.id===e.id)return;var d=Math.abs(o.y-e.y);if(d<=w&&(!b[o.c]||d<b[o.c][0]))b[o.c]=[d,o]});return OR.filter(function(c){return b[c]}).map(function(c){return b[c][1]})}
function poi(e){return E.filter(function(o){var c=PQ.P[o.n];return!o.hid&&c&&c[0]===e.n}).sort(function(a,b){return a.y-b.y}).slice(0,6)}
function qh(n,t){return'<h3 class="tr-q"><i aria-hidden="true">'+n+'</i>'+t+'</h3>'}
function riga(o,s){return'<button type="button" class="tr-r" data-id="'+o.id+'"><i style="background:'+CC[o.c]+'"></i><span><small>'+s+'</small>'+esc(o.n)+'</span></button>'}
window.__TRE={top:function(e){var m=img(e.n);return(m?'<figure class="tr-im"><img src="'+SF(m.f)+'" style="object-position:'+m.p+'" alt="'+esc(m.c||"").replace(/"/g,"&quot;")+'" loading="lazy" onerror="this.parentNode.remove()"><figcaption>'+BD[m.b]+'. '+esc(m.c)+'. <a href="'+FP(m.f)+'" target="_blank" rel="noopener">'+esc(m.a)+' · '+esc(m.l)+'</a></figcaption></figure>':'')+qh(1,"Che cosa è successo?")},
sotto:function(e){var a=altrove(e),w=perche(e),p=poi(e),h=qh(2,"E intanto, nel resto del mondo?");
 h+=a.length?'<div class="tr-l">'+a.map(function(o){var d=o.y-e.y,x=Math.abs(d);return riga(o,CN[o.c]+" · "+(d===0?"stesso anno":(x===1?"un anno":x.toLocaleString("it-IT",{useGrouping:x>9999})+" anni")+(d<0?" prima":" dopo")))}).join("")+'</div>':'<p class="tr-n">Non abbiamo schede di altri continenti vicine a questa data.</p>';
 h+=qh(3,"Perché ci siamo arrivati?")+(w&&w.c?window.__PQH(e):w?'<div class="tr-b"><p>Una causa con le sue fonti non c\u2019è ancora. Prima di questo fatto c\u2019era: '+esc(w.t)+'</p>'+(w.e?riga(w.e,CN[w.e.c]+" · "+fy(w.e.y)):'')+'</div>':'<p class="tr-n">Una causa con le sue fonti non c\u2019è ancora.</p>');
 return h+(p.length?qh("\u2192","E dopo, che cosa ne è venuto?")+'<div class="tr-l">'+p.map(function(o){return riga(o,CN[o.c]+" · "+fy(o.y))}).join("")+'</div>':'')},
/* sulla mappa della scheda: un filo verso ogni fatto che accade intanto */
mappa:function(box,e){var s=box.querySelector(".mdside svg");if(!s)return;var N="http://www.w3.org/2000/svg",X=function(l){return l+180},Y=function(l){return 90-l},g=document.createElementNS(N,"g");g.setAttribute("class","tr-f");altrove(e).forEach(function(o,i){var x1=X(e.lo),y1=Y(e.la),x2=X(o.lo),y2=Y(o.la),q=document.createElementNS(N,"path"),c=document.createElementNS(N,"circle");q.setAttribute("d","M"+x1+" "+y1+"Q"+(x1+x2)/2+" "+(Math.min(y1,y2)-Math.abs(x1-x2)*.18)+" "+x2+" "+y2);q.setAttribute("stroke",CC[o.c]);q.setAttribute("pathLength","1");q.style.animationDelay=(.25+i*.18)+"s";c.setAttribute("cx",x2);c.setAttribute("cy",y2);c.setAttribute("r","2.4");c.setAttribute("fill",CC[o.c]);var t=document.createElementNS(N,"title");t.textContent=o.n;c.appendChild(t);g.appendChild(q);g.appendChild(c)});s.appendChild(g);var k=box.querySelector(".mdside .mdcap");if(k&&g.childNodes.length)k.appendChild(document.createTextNode(" I fili colorati portano ai fatti che accadono intanto negli altri continenti."))}};
var tc=document.createElement("style");tc.textContent=".tr-q{display:flex;align-items:center;gap:10px;margin:26px 0 10px;font:650 20px/1.25 Inter,system-ui,sans-serif;letter-spacing:-.01em;color:#f5f5f7}.tr-q i{flex:0 0 28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#ffcf7a;color:#000;font:700 15px/1 Inter,system-ui,sans-serif}.tr-im{margin:16px 0 6px}.tr-q{scroll-margin-top:120px}@media(max-width:640px){html #md .mdh{align-items:center}html #md .mdtags{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;min-width:0}html #md .mdtags>*{flex:0 0 auto;white-space:nowrap}html #md .mdtools{flex:0 0 auto}}.tr-im img{display:block;width:100%;max-height:340px;object-fit:cover;object-position:center 30%;border-radius:18px;background:#1c1c1e}.tr-im figcaption{margin:8px 0 0;font-size:13px;line-height:1.45;color:#98989d}.tr-im a{color:#64a8ff}.tr-l{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px}html .tr-r{display:flex;align-items:flex-start;gap:12px;width:100%;min-height:56px;padding:12px 14px!important;border:0!important;border-radius:14px!important;background:#1c1c1e;color:#f5f5f7;text-align:left;font:500 16px/1.3 Inter,system-ui,sans-serif;cursor:pointer}html .tr-r:hover{background:#2c2c2e}.tr-r i{flex:0 0 10px;height:10px;margin-top:4px;border-radius:50%}.tr-r small{display:block;margin:0 0 3px;font-size:13px;color:#a1a1a6}.tr-n,.tr-b p{margin:0 0 10px;font-size:16px;line-height:1.5;color:#a1a1a6}.tr-q+.fz-ct{margin-top:0}.tr-f path{fill:none;stroke-width:.9;stroke-linecap:round;opacity:.85;stroke-dasharray:1;animation:trf .9s ease-out both}@keyframes trf{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}html.an-off .tr-f path{animation:none}@media (prefers-reduced-motion:reduce){.tr-f path{animation:none}}";document.head.appendChild(tc);
var SV={vi:1,gu:1,co:1};
function setRev(v){v=!!v;if(v===REV)return;REV=v;put("vt-rev",v?1:0);ST.forEach(function(s,i){if(s.r)return;s.e.reverse();var n=s.e.length,el=F.children[i],f=function(p){return p>0&&p<=n?n+1-p:p};if(POS[s.k])POS[s.k]=f(POS[s.k]);if(el){el._p=f(el._p);if(el._d)draw(i)}});put("vt-pos",POS);pg("tempo")._n=0;if(tab==="tempo")rTempo();dispatchEvent(new Event("atlante:verso"))}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-verso]");if(b){e.preventDefault();e.stopImmediatePropagation();setRev(!REV)}},true);
function img(n){var x=IM[n];if(x)return{f:x[0],b:x[1],c:x[2],a:x[3],l:x[4],p:x[5]||"center 30%"};
 var m=(MED[n]||[]).filter(function(z){return z[0]==="i"})[0];return m?{f:m[1],b:m[5]==="y"?"r":m[5],c:m[2],a:m[3],l:m[4],p:m[6]||"center 30%"}:null}
var BD={g:"Documento d\u2019epoca",a:"Immagine realizzata dopo i fatti",o:"Foto di oggi",r:"Ricostruzione"};
var span=function(s){return fy(s.e[0].y)+" \u2192 "+fy(s.e[s.e.length-1].y)};
var mins=function(s){var w=s.e.reduce(function(t,e){return t+e.d.split(/\s+/).length+8},0);return Math.max(1,Math.round(w/170))};
var IC={
 storie:'<rect x="6" y="3" width="12" height="18" rx="3"/><path d="M2.5 7v10M21.5 7v10"/>',
 tempo:'<path d="M7 3v18"/><circle cx="7" cy="7" r="2.2"/><circle cx="7" cy="16" r="2.2"/><path d="M12.5 7H20M12.5 16H18"/>',
 home:'<path d="M3.500 11L12 4l8.500 7M6 9.500V20h12V9.500M10 20v-6h4v6"/>',scuola:'<path d="M2 9l10-5 10 5-10 5zM6 11.500V16c2 2 10 2 12 0v-4.500M22 9v6"/>',
 esplora:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
 cerca:'<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5L16 16"/>',
 salvati:'<path d="M6 3.5h12v17l-6-4.5-6 4.5z"/>',
 share:'<path d="M12 15V3.5M7.5 7.5L12 3l4.5 4.5M5 12.5v8h14v-8"/>',
 fonti:'<path d="M5 4h10l4 4v12H5z"/><path d="M8.5 11h7M8.5 15h7"/>',
 mondo:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 lista:'<path d="M4 6h16M4 12h16M4 18h16"/>',back:'<path d="M15 4l-8 8 8 8"/>',next:'<path d="M9 4l8 8-8 8"/>',x:'<path d="M5 5l14 14M19 5L5 19"/>',giu:'<path d="M5 9l7 7 7-7"/>'};
var ic=function(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[k]+'</svg>'};
var css=`
html.fd,html.fd body{background:#000!important}
html.fd body>#xdr,html.fd body>#hub,html.fd body>header.top,html.fd body>nav.nv,html.fd body>section.band,html.fd body>footer,html.fd body>#dock,html.fd body>#wdx-btn,html.fd body>#guida,html.fd .sndp{display:none!important}
html.fd.fd-lock{overflow:hidden}
html.fd.fd-sec body>section.band.fd-on{display:block!important;padding-top:76px!important;padding-bottom:120px!important;min-height:100vh}
html.fd.fd-sec.fd-dk body>#dock{display:grid!important;bottom:var(--fdh)!important;opacity:1!important;pointer-events:auto!important}
html.fd.fd-intro body>#xdr{display:block!important}
html.fd.fd-intro #xdr .xs-cards,html.fd.fd-intro #fd,html.fd.fd-intro #fd-tab{display:none!important}
:root{--fdh:calc(58px + env(safe-area-inset-bottom,0px))}
#fd,#fd-tab,#fd-top,#fd-enter{font-family:Inter,system-ui,sans-serif;color:#f5f5f7;-webkit-tap-highlight-color:transparent}
#fd *,#fd-tab *,#fd-top *{box-sizing:border-box}
#fd .fz-fh button,#fd .fz-ac button{white-space:nowrap;flex:0 0 auto;width:auto;max-width:none}
#fd svg{flex:0 0 auto}
#fd button,#fd-tab button,#fd-top button{font-family:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
#fd button:focus-visible,#fd-tab button:focus-visible,#fd-top button:focus-visible,#fd input:focus-visible{outline:2px solid #2997ff;outline-offset:2px}
#fd svg,#fd-tab svg,#fd-top svg{width:24px;height:24px;display:block}
#fd{position:fixed;inset:0 0 var(--fdh);z-index:30;background:#000}
html.fd-sec #fd{display:none}
#fd .fz-pg{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;display:none;scrollbar-width:none}
#fd .fz-pg::-webkit-scrollbar{display:none}#fd .fz-pg.on{display:block}
#fd .fz-w{max-width:860px;margin:0 auto;padding:max(26px,env(safe-area-inset-top)) 20px 60px}
#fd h1{font:700 clamp(32px,7vw,48px)/1.05 Inter,system-ui,sans-serif;letter-spacing:-.035em;margin:0 0 6px;color:#f5f5f7}
#fd .fz-sub{color:#a1a1a6;font-size:17px;line-height:1.4;margin:0 0 22px}
/* barra in basso */
#fd-tab{position:fixed;left:0;right:0;bottom:0;height:var(--fdh);z-index:44;display:flex;justify-content:center;background:rgba(0,0,0,.86);backdrop-filter:saturate(180%) blur(20px);-webkit-backdrop-filter:saturate(180%) blur(20px);border-top:1px solid #1d1d1f;padding-bottom:env(safe-area-inset-bottom,0px)}
#fd-tab button{flex:1;max-width:130px;background:none;border:0;padding:7px 0 0;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px;font-weight:500;color:#98989d}
#fd-tab button[aria-current=page]{color:#fff}
#fd-top{position:fixed;left:0;right:0;top:0;z-index:43;display:none;align-items:center;gap:6px;height:56px;padding:0 10px;background:rgba(0,0,0,.86);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-bottom:1px solid #1d1d1f}
html.fd-sec #fd-top{display:flex}
#fd-top button{display:flex;align-items:center;gap:2px;background:none;border:0;color:#2997ff;font-size:17px;padding:10px 8px;min-height:44px}
#fd-top b{position:absolute;left:50%;transform:translateX(-50%);font-size:16px;font-weight:600;max-width:46vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* storie */
#fd .fz-feed{scroll-snap-type:y mandatory}
#fd .fz-fs{position:relative;height:100%;scroll-snap-align:start;scroll-snap-stop:always;overflow:hidden;background:#000;touch-action:pan-y;user-select:none;-webkit-user-select:none}
#fd .fz-bars{position:absolute;z-index:4;left:12px;right:12px;top:max(10px,env(safe-area-inset-top));display:flex;gap:4px}
#fd .fz-bars i{flex:1;height:3px;border-radius:9px;background:rgba(255,255,255,.28)}#fd .fz-bars i.f{background:#fff}
#fd .fz-fh{position:absolute;z-index:4;left:16px;right:8px;top:calc(max(10px,env(safe-area-inset-top)) + 12px);display:flex;align-items:center;gap:10px}
#fd .fz-fh div{flex:1;min-width:0;text-shadow:0 1px 8px rgba(0,0,0,.8)}
#fd .fz-fh b{display:block;font-size:15px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#fd .fz-fh span{font-size:13px;color:#e3e3e8;font-variant-numeric:tabular-nums}
#fd .fz-fh button{display:flex;align-items:center;gap:6px;border:0;border-radius:99px;background:rgba(0,0,0,.5);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);padding:0 14px 0 11px;height:44px;font-size:14px;font-weight:600}
#fd .fz-fh svg{width:18px;height:18px}
#fd .fz-im{position:absolute;left:0;right:0;top:0;height:64%;background:#050816}
#fd .fz-im img,#fd .fz-im canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
#fd .fz-im img{opacity:0;transition:opacity .35s}#fd .fz-im img.ok{opacity:1}
#fd .fz-im::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.6) 0,rgba(0,0,0,0) 24%,rgba(0,0,0,0) 58%,#000 100%)}
#fd .fz-tz{position:absolute;z-index:2;top:0;bottom:38%;border:0;background:none;padding:0;opacity:0}
#fd .fz-tz.l{left:0;width:32%}#fd .fz-tz.r{right:0;width:68%}
#fd .fz-tx{position:absolute;z-index:3;left:0;right:0;bottom:0;padding:0 20px 14px;pointer-events:none}
#fd .fz-tx>*{pointer-events:auto}
#fd .fz-yr{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}
#fd .fz-yr b{font-size:clamp(40px,12vw,64px);line-height:1;font-weight:700;letter-spacing:-.045em;font-variant-numeric:tabular-nums}
#fd .fz-yr span{font-size:15px;color:#ffcf7a;font-weight:600}
#fd .fz-tx h2{font:700 clamp(23px,6vw,34px)/1.12 Inter,system-ui,sans-serif;letter-spacing:-.025em;margin:8px 0 8px;color:#f5f5f7}
#fd .fz-tx p{font-size:17px;line-height:1.42;margin:0;color:#e3e3e8}
#fd .fz-al{display:flex;align-items:center;gap:10px;width:100%;margin:14px 0 0;padding:10px 14px;border:0;border-radius:14px;background:#161618;text-align:left;font-size:14px;line-height:1.3;color:#d2d2d7}
#fd .fz-al svg{flex:0 0 auto;width:20px;height:20px;color:#ffcf7a}#fd .fz-al b{color:#fff;font-weight:600}
#fd .fz-ac{display:flex;align-items:center;gap:8px;margin-top:12px}
#fd .fz-ac button{display:flex;align-items:center;justify-content:center;gap:7px;height:44px;min-width:44px;border:0;border-radius:99px;background:#1d1d1f;font-size:15px;font-weight:600;padding:0 12px}
#fd .fz-ac button.on{color:#ffcf7a}#fd .fz-ac button.on svg{fill:currentColor}
#fd .fz-ac svg{width:20px;height:20px}
#fd .fz-ac .fz-go{margin-left:auto;background:#f5f5f7;color:#000;padding:0 14px 0 18px}
#fd .fz-tx p.fz-cr{font-size:12px;line-height:1.35;color:#98989d;margin:10px 0 0}#fd .fz-cr a{color:inherit}
#fd .fz-cv .fz-im{height:100%}#fd .fz-cv .fz-im::after{background:linear-gradient(180deg,rgba(0,0,0,.55) 0,rgba(0,0,0,.05) 26%,rgba(0,0,0,.55) 56%,#000 88%)}
#fd .fz-cv .fz-tx h2{font-size:clamp(36px,10vw,64px);line-height:1.02;letter-spacing:-.04em;margin:0 0 10px;text-wrap:balance}
#fd .fz-cv .fz-tx p{font-size:19px}
#fd .fz-cv .fz-sp{font-size:17px;font-weight:600;color:#ffcf7a;margin:0 0 10px;font-variant-numeric:tabular-nums}
#fd .fz-cv .fz-st{width:100%;height:54px;border:0;border-radius:99px;background:#f5f5f7;color:#000;font-size:18px;font-weight:600;margin-top:22px}
#fd .fz-tx p.fz-hint{display:flex;align-items:center;justify-content:center;gap:6px;color:#a1a1a6;font-size:14px;margin:14px 0 0}
#fd .fz-hint svg{width:16px;height:16px;animation:fdb 1.8s ease-in-out infinite}@keyframes fdb{50%{transform:translateY(4px)}}
#fd .fz-en{position:absolute;inset:0;overflow-y:auto;padding:88px 20px 20px;scrollbar-width:none}
#fd .fz-en h2{font:700 30px/1.1 Inter,system-ui,sans-serif;letter-spacing:-.03em;margin:0 0 4px;color:#f5f5f7}
#fd .fz-en p{color:#a1a1a6;margin:0 0 16px;font-size:16px}
#fd .fz-rl{list-style:none;margin:0 0 18px;padding:0;position:relative}
#fd .fz-rl::before{content:"";position:absolute;left:5px;top:16px;bottom:16px;width:2px;background:#2c2c2e}
#fd .fz-rl button{position:relative;display:grid;grid-template-columns:92px 1fr;gap:10px;width:100%;border:0;background:none;text-align:left;padding:10px 0 10px 24px;font-size:16px;line-height:1.3;min-height:44px}
#fd .fz-rl button::before{content:"";position:absolute;left:0;top:14px;width:12px;height:12px;border-radius:50%;background:#ffcf7a}
#fd .fz-rl span{color:#a1a1a6;font-variant-numeric:tabular-nums}
#fd .fz-nx{display:flex;align-items:center;gap:12px;width:100%;border:0;border-radius:18px;background:#1d1d1f;padding:14px 16px;text-align:left;font-size:17px;font-weight:600}
#fd .fz-nx small{display:block;color:#a1a1a6;font-weight:500;font-size:13px}#fd .fz-nx svg{margin-left:auto}
/* elenco storie */
#fd .fz-sl{display:grid;gap:10px}
#fd .fz-sl button{display:grid;grid-template-columns:72px 1fr;gap:14px;align-items:center;border:0;border-radius:18px;background:#111113;padding:10px;text-align:left}
#fd .fz-sl .fz-t{width:72px;height:72px;border-radius:12px;background:#0b1430 center/cover}
#fd .fz-sl b{display:block;font-size:17px;font-weight:600;letter-spacing:-.01em;line-height:1.2}
#fd .fz-sl span{display:block;color:#a1a1a6;font-size:14px;margin-top:3px;font-variant-numeric:tabular-nums}
#fd .fz-bk{display:inline-flex;align-items:center;border:0;background:none;color:#2997ff;font-size:17px;padding:8px 0;min-height:44px;margin:-8px 0 4px -6px}
/* tempo */
#fd .fz-ch{position:sticky;top:0;z-index:5;background:rgba(0,0,0,.9);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);margin:0 -20px;padding:8px 20px 10px;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}
#fd .fz-ch::-webkit-scrollbar{display:none}
#fd .fz-chip{flex:0 0 auto;height:40px;border:0;border-radius:99px;background:#1d1d1f;padding:0 16px;font-size:15px;font-weight:500;color:#f5f5f7}
#fd .fz-chip.on{background:#f5f5f7;color:#000}
#fd .fz-er h2{font:700 26px/1.1 Inter,system-ui,sans-serif;letter-spacing:-.03em;margin:34px 0 2px;color:#f5f5f7}
#fd .fz-er{scroll-margin-top:60px}
#fd .fz-er>p{color:#a1a1a6;margin:0 0 8px;font-size:15px}
#fd .fz-ev{display:grid;grid-template-columns:84px 1fr;gap:12px;width:100%;border:0;border-top:1px solid #1d1d1f;background:none;text-align:left;padding:14px 0;content-visibility:auto;contain-intrinsic-size:auto 86px}
#fd .fz-ev .fz-y{font-size:15px;font-weight:600;font-variant-numeric:tabular-nums;color:#f5f5f7;padding-top:1px}
#fd .fz-ev .fz-y small{display:flex;align-items:center;gap:5px;color:#a1a1a6;font-weight:500;font-size:12px;margin-top:4px}
#fd .fz-ev .fz-y i{width:7px;height:7px;border-radius:50%}
#fd .fz-ev b{display:block;font-size:17px;font-weight:600;letter-spacing:-.01em;line-height:1.25}
#fd .fz-ev p{margin:4px 0 0;color:#a1a1a6;font-size:15px;line-height:1.38;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
/* esplora */
#fd .fz-gt{font:600 20px/1.2 Inter,system-ui,sans-serif;letter-spacing:-.02em;margin:30px 0 12px;color:#f5f5f7}
#fd .fz-tg{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:12px}
#fd .fz-tl{position:relative;aspect-ratio:1.15;border:0;border-radius:20px;overflow:hidden;background:#0b1430 center/cover;text-align:left;padding:0}
#fd .fz-tl.fz-big{grid-column:1/-1;aspect-ratio:auto;height:190px}
#fd .fz-tl::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 25%,rgba(0,0,0,.6) 65%,rgba(0,0,0,.9))}
#fd .fz-tl span{position:absolute;left:14px;right:12px;bottom:12px;font-size:17px;font-weight:600;letter-spacing:-.01em;line-height:1.2}
#fd .fz-tl small{display:block;font-size:13px;font-weight:500;color:#d2d2d7;margin-top:2px}
#fd .fz-rw{border-radius:18px;background:#111113;overflow:hidden}
#fd .fz-rw button,#fd .fz-rw a{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;border:0;border-top:1px solid #232326;background:none;text-align:left;padding:13px 16px;font-size:17px;line-height:1.25;min-height:54px;color:#f5f5f7;text-decoration:none}
#fd .fz-rw>:first-child{border-top:0}#fd .fz-rw small{display:block;color:#a1a1a6;font-size:14px;margin-top:2px}#fd .fz-rw svg{flex:0 0 auto;width:18px;height:18px;color:#636366}
#fd details.fz-cz{margin-top:24px;color:#98989d;font-size:12px;line-height:1.5}#fd details.fz-cz a{color:#a1a1a6}
/* pulizia: ogni sezione si apre con il suo titolo, due righe e il contenuto */
html.fd-sec .xa-eye,html.fd-sec .cubo{display:none!important}
html.fd.fd-sec body>section.band.fd-on h2.fz-h{margin:0 0 8px!important;max-width:none!important;text-align:left!important;font-size:clamp(34px,6vw,54px)!important;line-height:1.05!important}
html.fd.fd-sec body>section.band.fd-on .lede.fz-h{margin:0 0 4px!important;max-width:44em!important;text-align:left!important;font-size:18px!important;line-height:1.45!important}
html.fd-sec .lede.fz-cl{display:-webkit-box!important;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
html.fd.fd-sec body>section.band.fd-on button.fz-al2{display:block;width:auto!important;margin:0 0 14px!important;padding:0!important;min-height:44px!important;border:0!important;border-radius:0!important;background:none!important;color:#2997ff!important;font:500 17px Inter,system-ui,sans-serif!important;cursor:pointer;box-shadow:none!important}html:not(.fd-sec) .fz-al2{display:none}
#fd .fz-tg>.fz-gt{grid-column:1/-1;margin:18px 0 0}
#fd .fz-tg>.nc-tl{order:2}#fd .fz-tg>:is(.om-tl,.mi-tl,.vf-tl,.uv-tl){order:2;grid-column:auto;min-height:0;aspect-ratio:1.15;border-radius:20px}#fd .fz-tg>.fz-tl{order:4}
#fd .fz-tg>:is(.om-tl,.mi-tl,.vf-tl,.uv-tl) span{padding:60px 14px 12px;font-size:17px;letter-spacing:-.01em}#fd .fz-tg>:is(.om-tl,.mi-tl,.vf-tl,.uv-tl) small{display:none}
#fd .fz-tg>.om-tl em{grid-template-columns:1fr 1fr!important}#fd .fz-tg>.om-tl em b:nth-child(n+3){display:none}
#fd .fz-tg>.vf-tl u{width:62%;margin-top:-34%}
#fd .fz-pi{margin:12px 0 0}#fd .fz-pi summary{display:flex;align-items:center;justify-content:space-between;min-height:56px;padding:0 16px;border-radius:18px;background:#111113;font-size:17px;cursor:pointer;list-style:none}#fd .fz-pi summary::-webkit-details-marker{display:none}#fd .fz-pi summary:after{content:"";width:9px;height:9px;margin-right:5px;border:solid #8e8e93;border-width:0 2px 2px 0;transform:rotate(45deg)}#fd .fz-pi[open] summary:after{transform:rotate(-135deg)}#fd .fz-pi[open] summary{margin-bottom:8px}#fd .fz-pi summary:focus-visible{outline:2px solid #2997ff}
/* cerca */
#fd .fz-sb{position:relative}#fd .fz-sb svg{position:absolute;left:16px;top:14px;color:#98989d}
#fd .fz-sb input{width:100%;height:52px;border:0;border-radius:16px;background:#1d1d1f;color:#fff;font:500 17px Inter,system-ui,sans-serif;padding:0 16px 0 50px}
#fd .fz-sb input::placeholder{color:#98989d}
#fd .fz-cs{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}
#fd .fz-ln{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:4px -20px 0;padding:0 20px}#fd .fz-ln .fz-chip{height:36px;padding:0 13px;background:none;border:1px solid #3a3a3c;color:#d2d2d7;font-size:14px}#fd .fz-ln .fz-chip.on{background:#3a3a3c;color:#fff}
#fd .fz-em{color:#a1a1a6;font-size:17px;line-height:1.45;margin:18px 0}
#fd .fz-pri{height:48px;border:0;border-radius:99px;background:#0071e3;color:#fff;font-size:16px;font-weight:600;padding:0 22px}
#fd-enter{position:fixed;right:16px;bottom:max(18px,env(safe-area-inset-bottom));z-index:60;height:48px;padding:0 22px;border:0;border-radius:99px;background:#f5f5f7;color:#000;font-size:16px;font-weight:600;cursor:pointer;display:none}
html.fd-intro #fd-enter{display:block}
@media (min-width:900px){
#fd .fz-fs{display:block}
#fd .fz-im,#fd .fz-cv .fz-im{left:auto;right:0;width:62%;height:100%}
#fd .fz-im::after,#fd .fz-cv .fz-im::after{background:linear-gradient(90deg,#000 0,rgba(0,0,0,.25) 32%,rgba(0,0,0,0) 60%),linear-gradient(180deg,rgba(0,0,0,.5) 0,rgba(0,0,0,0) 18%);left:-3px}
#fd .fz-tx{right:auto;width:46%;padding:0 0 0 5vw;top:50%;bottom:auto;transform:translateY(-50%)}
#fd .fz-tz.l{left:0;width:4vw;bottom:0}#fd .fz-tz.r{width:52%;bottom:0}
#fd .fz-bars,#fd .fz-fh{left:5vw;right:5vw}
#fd .fz-tx p{font-size:20px}#fd .fz-cv .fz-tx p{font-size:22px}#fd .fz-yr b{font-size:80px}#fd .fz-cv .fz-st{width:auto;padding:0 34px}
#fd .fz-tx p.fz-hint{justify-content:flex-start}
#fd .fz-en{max-width:720px;padding-left:5vw}
#fd .fz-sl{grid-template-columns:1fr 1fr}#fd .fz-tg{grid-template-columns:repeat(4,1fr)}
}
@media (max-height:700px) and (max-width:899px){#fd .fz-im{height:52%}#fd .fz-tx p{font-size:16px;line-height:1.36}#fd .fz-yr b{font-size:38px}#fd .fz-al{margin-top:10px;padding:8px 12px}#fd .fz-ac{margin-top:8px}#fd .fz-tx p.fz-cr{margin-top:6px}}
#fd .fz-cp .fz-tx{max-height:calc(100% - 92px);overflow-y:auto;scrollbar-width:none;pointer-events:auto}#fd .fz-cp .fz-yr b{font-size:40px}#fd .fz-cp .fz-tx h2{font-size:24px}#fd .fz-cp .fz-tx p,#fd .fz-cp .fz-tx p.fz-nt{font-size:16px!important;line-height:1.38!important}#fd .fz-cp .fz-tx p.fz-cr{font-size:12px!important}@media (min-width:900px){#fd .fz-cp .fz-tx{top:calc(50% + 40px)}#fd .fz-cp .fz-tx p{font-size:17px!important}}
/* galleggiamento leggero: solo immagini e icone, mai il testo che si legge */
@keyframes fdf{from{transform:translateY(2.5px)}to{transform:translateY(-2.5px)}}
#fd .fz-tl,#fd .fz-sl .fz-t{animation:fdf 5.5s ease-in-out infinite alternate}
#fd :is(.fz-tl,.fz-sl button):nth-child(3n+2),#fd .fz-sl button:nth-child(3n+2) .fz-t{animation-delay:-2.1s}
#fd .fz-tl:nth-child(3n),#fd .fz-sl button:nth-child(3n) .fz-t{animation-delay:-4s}
#fd .fz-tl:is(:hover,:focus-visible),#fd .fz-sl button:is(:hover,:focus-visible) .fz-t,html.an-off #fd :is(.fz-tl,.fz-t){animation-play-state:paused}
@media (prefers-reduced-motion:reduce){#fd :is(.fz-tl,.fz-t){animation:none!important}}
@media (prefers-reduced-motion:reduce){#fd .fz-hint svg{animation:none}#fd .fz-im img{transition:none}}
`;
var se=document.createElement("style");se.textContent=css;document.head.appendChild(se);
var R=document.createElement("main");R.id="fd";
R.innerHTML='<div class="fz-pg fz-feed" data-p="storie" aria-label="Storie"></div><div class="fz-pg" data-p="lista"></div><div class="fz-pg" data-p="tempo"></div><div class="fz-pg" data-p="esplora"></div><div class="fz-pg" data-p="portale"></div><div class="fz-pg" data-p="cerca"></div><div class="fz-pg" data-p="salvati"></div>';
var T=document.createElement("nav");T.id="fd-tab";T.setAttribute("aria-label","Menu principale");
T.innerHTML=[["portale","Home"],["storie","Storie"],["tempo","Tempo"],["scuola","Scuola"],["cerca","Cerca"]].map(function(x){return '<button type="button" data-t="'+x[0]+'">'+ic(x[0]==="portale"?"home":x[0])+x[1]+'</button>'}).join("");
var TP=document.createElement("div");TP.id="fd-top";TP.innerHTML='<button type="button">'+ic("back")+'Indietro</button><b></b>';
var EN=document.createElement("button");EN.id="fd-enter";EN.type="button";EN.textContent="Entra";
document.body.append(R,T,TP,EN);
var pg=function(k){return R.querySelector('[data-p="'+k+'"]')};

/* ---------- storie ---------- */
var F=pg("storie"),POS=get("vt-pos",{}),cur=0,saved=get("vt-salvati",[]);
var isS=function(k){return saved.indexOf(k)>=0};
function near(e){var w=e.y<-3000?800:e.y<0?120:e.y<1400?40:15,b=null,bd=1e9;E.forEach(function(o){if(o.hid||o.c===e.c)return;var d=Math.abs(o.y-e.y);if(d<=w&&d<bd){bd=d;b=o}});return b}
var land=null;function globe(cv,e){var w=cv.clientWidth,h=cv.clientHeight;if(!w||!window.d3)return;var d=Math.min(devicePixelRatio||1,2);cv.width=w*d;cv.height=h*d;var g=cv.getContext("2d");g.scale(d,d);
 try{if(!land){var t=Datamap.prototype.worldTopo;land=topojson.feature(t,t.objects.world)}}catch(x){return}
 var r=Math.min(w,h)*.4,p=d3.geo.orthographic().scale(r).translate([w/2,h*.5]).rotate([-e.lo,-e.la+8]).clipAngle(90),q=d3.geo.path().projection(p).context(g);
 var bg=g.createRadialGradient(w/2-r*.4,h*.5-r*.4,r*.1,w/2,h*.5,r);bg.addColorStop(0,"#16386b");bg.addColorStop(1,"#071226");
 g.beginPath();q({type:"Sphere"});g.fillStyle=bg;g.fill();g.beginPath();q(d3.geo.graticule()());g.strokeStyle="rgba(140,190,255,.12)";g.lineWidth=.7;g.stroke();
 g.beginPath();q(land);g.fillStyle=g.strokeStyle="#3f6f58";g.fill();g.lineWidth=1;g.stroke(); /* niente confini: sarebbero quelli di oggi */
 g.beginPath();q({type:"Sphere"});g.strokeStyle="rgba(140,190,255,.55)";g.lineWidth=1.5;g.stroke();
 var c=p([e.lo,e.la]);if(!c)return;[[22,.18],[13,.35]].forEach(function(z){g.beginPath();g.arc(c[0],c[1],z[0],0,7);g.fillStyle="rgba(255,207,122,"+z[1]+")";g.fill()});g.beginPath();g.arc(c[0],c[1],6,0,7);g.fillStyle="#ffcf7a";g.fill()}
function gap(a,b){var d=b.y-a.y;if(d<0){d=-d;return d===1?"un anno prima":d.toLocaleString("it-IT",{useGrouping:d>9999})+" anni prima"}return d===0?"nello stesso anno":d===1?"un anno dopo":d.toLocaleString("it-IT",{useGrouping:d>9999})+" anni dopo"}
function pic(el,e,m){if(m){var i=new Image();i.alt=m.c||"";i.style.objectPosition=m.p;i.draggable=false;i.onload=function(){i.classList.add("ok")};i.onerror=function(){i.remove();mk()};i.src=SF(m.f);el.appendChild(i)}else mk();
 function mk(){var c=document.createElement("canvas");c.setAttribute("role","img");c.setAttribute("aria-label","Il luogo sul globo: "+CN[e.c]);el.appendChild(c);requestAnimationFrame(function(){globe(c,e)})}}
/* testo lungo su schermi bassi: caratteri più piccoli e, se serve, scorrimento, senza coprire l'intestazione */
function fit(el){var x=el.querySelector(".fz-tx");if(!x||el.classList.contains("fz-cv"))return;el.classList.remove("fz-cp");if(x.offsetHeight>el.clientHeight-(innerWidth<900?96:180))el.classList.add("fz-cp")}
F.addEventListener("toggle",function(e){var el=e.target.closest(".fz-fs");if(el)fit(el)},true);
addEventListener("resize",function(){[].forEach.call(F.children,function(el){if(el._d)fit(el)})});
function draw(i){var s=ST[i],el=F.children[i];if(!s||!el)return;var n=s.e.length,p=el._p;el._d=true;
 var head='<div class="fz-bars" aria-hidden="true">'+s.e.map(function(_,j){return '<i'+(j<p?' class="f"':'')+'></i>'}).join("")+'</div><div class="fz-fh"><div>'+(p===0||p>n?'':'<b>'+esc(s.t)+'</b><span>Tappa '+p+' di '+n+(rv(s)?" · all\u2019indietro":"")+'</span>')+'</div><button type="button" data-a="lista">'+ic("lista")+'Tutte le storie</button></div>';
 if(p===0){var ce=s.e.filter(function(e){return img(e.n)})[0]||s.e[0],cm=img((s.e.filter(function(e){var m=img(e.n);return m&&COV[s.k]===e.n})[0]||ce).n);
  el.className="fz-fs fz-cv";el.innerHTML='<div class="fz-im"></div>'+head+'<div class="fz-tx"><div class="fz-sp">'+span(s)+(window.__V30&&__V30.ha(s.k)?" · e poi verso il 2030":"")+'</div><h2>'+esc(s.t)+'</h2><p>'+esc(s.s)+'</p><button type="button" class="fz-st" data-a="next">Inizia · '+n+' tappe, '+(mins(s)===1?"1 minuto":mins(s)+" minuti")+'</button>'+(s.r?'<p class="fz-nt">Questa storia parte da oggi e torna indietro. A ogni tappa trovi il perché e le fonti.</p>':vb("c"))+'<p class="fz-hint">'+(i<ST.length-1?ic("giu")+'Scorri per la prossima storia':'Questa è l\u2019ultima storia')+'</p></div>';pic(el.querySelector(".fz-im"),ce,cm);return}
 if(p>n){el.className="fz-fs";var nx=ST[i+1];el.innerHTML=head+'<div class="fz-en"><h2>'+esc(s.t)+'</h2><p>'+span(s)+(rv(s)?", all\u2019indietro":"")+'. Tocca una tappa per rileggerla.</p><ol class="fz-rl">'+s.e.map(function(e,j){return '<li><button type="button" data-j="'+(j+1)+'"><span>'+fy(e.y)+'</span>'+esc(e.n)+'</button></li>'}).join("")+'</ol>'+(window.__V30?__V30.html(s.k):"")+(window.__CV&&!s.r?__CV.storia(s.k):"")+(window.__LEZ&&!s.r?'<button type="button" class="fz-st fz-pl" data-a="gioca">Gioca con questa storia</button>':'')+(s.r?'':vb("c"))+(nx?'<button type="button" class="fz-nx" data-a="giu"><div><small>Prossima storia · '+span(nx)+'</small>'+esc(nx.t)+'</div>'+ic("giu")+'</button>':'<button type="button" class="fz-nx" data-a="lista"><div>Tutte le storie</div>'+ic("next")+'</button>')+'</div>';return}
 var e=s.e[p-1],m=img(e.n),o=near(e),k="e:"+e.n;el.className="fz-fs";
 el.innerHTML='<div class="fz-im"></div>'+head+'<button type="button" class="fz-tz l" data-a="prev" tabindex="-1" aria-label="Tappa precedente"></button><button type="button" class="fz-tz r" data-a="next" tabindex="-1" aria-label="Tappa successiva"></button><div class="fz-tx"><div class="fz-yr"><b>'+fy(e.y)+'</b><span>'+(p>1?gap(s.e[p-2],e):CN[e.c])+'</span></div><h2>'+esc(e.n)+'</h2><p>'+esc(e.d)+'</p>'+
 (s.m[e.n]?'<p class="fz-nt">'+esc(s.m[e.n])+'</p>':'')+((rv(s)||(perche(e)||{}).c)&&perche(e)?pbox(e):'')+(o?'<button type="button" class="fz-al" data-o="'+o.id+'">'+ic("mondo")+'<span>Intanto '+IN[o.c]+(o.y!==e.y?', '+fy(o.y):'')+': <b>'+esc(o.n)+'</b></span></button>':'')+
 '<div class="fz-ac"><button type="button" data-o="'+e.id+'">'+ic("fonti")+'Fonti</button><button type="button" data-a="save" data-k="'+esc(k)+'" class="'+(isS(k)?"on":"")+'" aria-pressed="'+isS(k)+'" aria-label="Salva">'+ic("salvati")+'</button><button type="button" data-a="share" aria-label="Condividi">'+ic("share")+'</button><button type="button" class="fz-go" data-a="next" >Avanti'+ic("next")+'</button></div>'+
 (m?'<p class="fz-cr">'+BD[m.b]+'. '+esc(m.c)+'. <a href="'+FP(m.f)+'" target="_blank" rel="noopener">'+esc(m.a)+' · '+esc(m.l)+'</a></p>':'<p class="fz-cr">Il punto segna il luogo dell\u2019evento.</p>')+'</div>';
 pic(el.querySelector(".fz-im"),e,m);fit(el);
 /* spazio per l'immagine: segue l'altezza del testo */
 if(innerWidth<900)requestAnimationFrame(function(){var x=el.querySelector(".fz-tx"),b=el.querySelector(".fz-im");if(x&&b){b.style.height=Math.max(el.clientHeight*.34,el.clientHeight-x.offsetHeight+70)+"px";var c=b.querySelector("canvas");if(c)globe(c,e)}});
 var q=s.e[p];q=q&&img(q.n);if(q)(new Image()).src=SF(q.f)}
var COV={maghreb:"Annual, la disfatta nel Rif",isoleafrica:"Capo Verde, la prima città dei tropici",paci:"La pace del Mozambico si fa a Trastevere",tiranni:"Il banchetto di Muhammad Ali al Cairo",scozia:"Culloden, meno di un'ora",baltici:"Gli estoni si contano cantando",albania:"Skanderbeg, l'ostaggio che si ribellò",maltacipro:"Malta resiste quattro mesi",romania:"La Romania nasce con un trucco",asburgo:"Un imperatore, due Paesi",praga:"Masaryk, il presidente professore",belgio:"L'agnello più rubato del mondo",treni:"I coreani scaricati nella steppa",volcani:"Il vulcano che uccise una città in due minuti",persone:"«Non sono uomini anche loro?»",francia:"La grotta di Lascaux",germania:"Un pane da miliardi",inghilterra:"Il Blitz su Londra",russia:"Caterina prende il trono al marito",esteuropa:"Il vero Dracula",piccoli:"La bolla dei tulipani",antartide:"Shackleton non perde nessuno",cinanuova:"La Rivoluzione culturale",isole:"Hong Kong in piazza",giapponuovo:"Tokyo 1964, il ragazzo di Hiroshima",gerusalemme:"La Cupola della Roccia",turchia:"Sinan disegna Istanbul",levante:"Il Libano si spezza",petrolio:"La guerra del Golfo",indonesia:"Banda, la strage per la noce moscata",filippine:"Lapulapu ferma Magellano",indocina:"Ayutthaya distrutta",bengala:"Morire per una lingua",himalaya:"Il palazzo sulla roccia di Sigiriya",centrale:"I russi prendono Tashkent",spagna:"Don Chisciotte contro i mulini",portogallo:"Aljubarrota, il Portogallo resta libero",irlanda:"Il libro di Kells",grecia:"Smirne brucia, due popoli si scambiano",nord:"Il Vasa affonda dopo venti minuti",canada:"Louis Riel e i Métis",usanov:"Henry Ford e la catena di montaggio",democrazia:"La Costituzione degli Stati Uniti",cuba:"Rivoluzione cubana",haiti:"Il terremoto di Haiti",caraibi:"Nanny, la regina dei Maroon",centro:"Il colpo di Stato in Guatemala",peru:"Machu Picchu",cile:"Il Cile elegge Salvador Allende",colombia:"I Muisca e la leggenda dell'Eldorado",bolivia:"Tiwanaku",messico:"Teotihuacan",argentina:"La grotta delle mani in Patagonia",brasile:"Salvador, prima capitale del Brasile",medio:"Rivoluzione iraniana",prima:"I flauti d'osso di Jiahu",imperiam:"Pachacútec e l'impero inca",atlantico:"La morte di Barbanera a Ocracoke",regni:"Impero Ashanti",scrivere:"I Vangeli di Lindisfarne",vicini:"Silla unifica la Corea",pacifico:"Nan Madol",australia:"L'Opera di Sydney",ucraina:"La Russia si prende la Crimea",shoah:"La conferenza di Wannsee",genocidi:"Il genocidio di Srebrenica",vietnam:"La Francia perde a Dien Bien Phu",stragi:"La strage di Debre Libanos",gaza:"I britannici a Gaza e la Dichiarazione Balfour",egitto:"Akhenaton e la città di Aton",mesop:"Il Codice di Hammurabi",cristiani:"Le 95 tesi di Lutero",barbari:"Incoronazione di Carlo Magno",mongoli:"Gengis Khan",giappone:"La grande onda di Hokusai",india:"Il Taj Mahal",sudest:"Angkor Wat",carte:"La carta del mondo di Mercatore",poli:"Amundsen al Polo Sud",scienza:"Il Sidereus Nuncius di Galileo",atomo:"I Curie scoprono polonio e radio",vita:"La doppia elica del DNA",mente:"L'interpretazione dei sogni di Freud",macchine:"La macchina di Turing",filosofi:"L'Accademia di Platone",scuole:"La Casa dei Bambini di Maria Montessori",epidemie:"Peste nera",danza:"La Sagra della primavera",tratta:"Abolizione negli Stati Uniti",usa:"Ellis Island",latina:"Battaglia di Ayacucho",risorg:"Le Cinque giornate di Milano",africalib:"Battaglia di Adua",europa:"Caduta del Muro di Berlino",oggi:"Smartphone",greci:"Si comincia il Partenone",cina:"Qin Shi Huang unifica la Cina",islam:"L'Alhambra di Granada",medioevo:"Università di Bologna",precol:"Chichén Itzá",viaggi:"Il viaggio di Humboldt in America",numeri:"La pascalina, la calcolatrice di Pascal",medicina:"Il vaccino di Jenner",libri:"I racconti di Canterbury di Chaucer",fredda:"Caduta del Muro di Berlino",donne:"Le note di Ada Lovelace",oceania:"I moai di Rapa Nui",italia:"La spedizione dei Mille",arte:"La Notte stellata di Van Gogh",civ:"La Grande Piramide di Giza",roma:"Inaugurazione dell'Anfiteatro Flavio",seta:"Petra, città carovaniera dei Nabatei",africa:"Le chiese nella roccia di Lalibela",rina:"Leonardo comincia la Gioconda",mondi:"Machu Picchu",rivo:"La presa della Bastiglia",tech:"Brevetto di Watt",foto:"Migrant Mother di Dorothea Lange",musica:"Woodstock",guerre:"Lo sbarco in Normandia",diritti:"La marcia su Washington",spazio:"Earthrise, la Terra vista dalla Luna",sport:"Jesse Owens a Berlino",terra:"Eruzione del Tambora"};
ST.forEach(function(s){s.c=img(COV[s.k])});
ST.forEach(function(s,i){var el=document.createElement("section");el.className="fz-fs";el.setAttribute("aria-label",s.t);el._p=0;el._i=i;F.appendChild(el)});
function step(i,d){var el=F.children[i],n=ST[i].e.length,q=el._p;setP(i,q+d,n);if(el._p!==q&&!RM&&el.animate)el.animate([{transform:"perspective(1100px) translateX("+d*34+"%) rotateY("+d*32+"deg)",opacity:.35},{transform:"none",opacity:1}],{duration:340,easing:"cubic-bezier(.2,.8,.2,1)"})}
function setP(i,p){var n=ST[i].e.length,el=F.children[i];p=Math.max(0,Math.min(n+1,p));if(p===el._p&&el._d)return;el._p=p;POS[ST[i].k]=p;put("vt-pos",POS);draw(i)}
function goS(i,p,sm){i=Math.max(0,Math.min(ST.length-1,i));if(p!=null)F.children[i]._p=p;draw(i);F.scrollTo({top:i*F.clientHeight,behavior:sm&&!RM?"smooth":"instant"});cur=i;put("vt-st",ST[i].k)}
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;var i=x.target._i;[i-1,i,i+1].forEach(function(j){var el=F.children[j];if(el&&!el._d)draw(j)});if(x.intersectionRatio>.6){if(cur!==i){cur=i;put("vt-st",ST[i].k)}}})},{root:F,threshold:[0,.61]});
[].forEach.call(F.children,function(el){io.observe(el)});
var tx=null,sw=0;
F.addEventListener("touchstart",function(e){tx=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
F.addEventListener("touchend",function(e){if(!tx)return;var t=e.changedTouches[0],dx=t.clientX-tx[0],dy=t.clientY-tx[1];tx=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5){sw=Date.now();step(cur,dx<0?1:-1)}},{passive:true});
F.addEventListener("click",function(e){if(Date.now()-sw<350)return;var el=e.target.closest(".fz-fs"),b=e.target.closest("button");if(!el||!b)return;var i=el._i;
 if(b.dataset.o){A.openModal(+b.dataset.o);return}if(b.dataset.j){setP(i,+b.dataset.j);return}
 var a=b.dataset.a;if(a==="gioca")__LEZ.play(ST[i]);else if(a==="next")step(i,1);else if(a==="prev")step(i,-1);else if(a==="giu")goS(i+1,0,true);else if(a==="lista")go("lista");else if(a==="save")save(b);else if(a==="share")share(i,el._p)});
addEventListener("keydown",function(e){if(H.classList.contains("mdopen")||tab!=="storie"||!H.classList.contains("fd-lock")||/INPUT|TEXTAREA/.test((e.target||{}).tagName))return;var k=e.key;if(k==="ArrowRight")step(cur,1);else if(k==="ArrowLeft")step(cur,-1);else if(k==="ArrowDown")goS(cur+1,null,true);else if(k==="ArrowUp")goS(cur-1,null,true);else return;e.preventDefault()});
function toast(t){var x=document.getElementById("toast");if(!x)return;x.textContent=t;x.style.cssText="opacity:1;visibility:visible;transform:translate(-50%,0);bottom:90px;z-index:2147483000";clearTimeout(toast.t);toast.t=setTimeout(function(){x.style.cssText=""},1900)}
function save(b){var k=b.dataset.k,i=saved.indexOf(k);if(i<0)saved.unshift(k);else saved.splice(i,1);put("vt-salvati",saved);b.classList.toggle("on",i<0);b.setAttribute("aria-pressed",i<0);toast(i<0?"Salvato":"Tolto dai salvati")}
function share(i,p){var s=ST[i],e=s.e[p-1],u=(/^https?:/.test(location.origin)&&!/claude/.test(location.host)?location.origin+location.pathname:"https://atlante-sincronico.pages.dev/")+"?s="+s.k+"."+(rv(s)&&p?s.e.length+1-p:p),d={title:e.n,text:fy(e.y)+" · "+e.n,url:u};
 if(navigator.share)navigator.share(d).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){toast("Link copiato")},function(){toast("Copia non riuscita")})}

/* ---------- elenco delle storie ---------- */
function ultima(){var k=get("vt-st",null);return k+":"+(POS[k]||0)}
function sbtn(s,i){var c=img(COV[s.k]);return '<button type="button" data-s="'+i+'"><span class="fz-t" style="'+(c?"background-image:url(&quot;"+esc(SF(c.f,320))+"&quot;);background-position:"+c.p:"")+'"></span><div><b>'+esc(s.t)+'</b><span>'+span(s)+'</span><span>'+s.e.length+' tappe</span></div></button>'}
function rLista(){var p=pg("lista");if(p._d&&p._u===ultima())return;p._u=ultima();p._d=1;p.innerHTML='<div class="fz-w"><button type="button" class="fz-bk" data-g="storie">'+ic("back")+'Storie</button><h1>Tutte le storie</h1><p class="fz-sub">'+ST.length+' storie, con le tappe in ordine di data.</p><div class="fz-cs fz-ln" role="group" aria-label="Tema">'+[""].concat(GR).map(function(g,i){return '<button type="button" class="fz-chip'+(i?"":" on")+'" data-tm="'+g+'" aria-pressed="'+!i+'">'+(g||"Tutte")+'</button>'}).join("")+'</div>'+GR.map(function(g){return '<section data-gr="'+g+'"><h2 class="fz-gt">'+g+'</h2><div class="fz-sl">'+ST.map(function(s,i){return s.g===g?sbtn(s,i):""}).join("")+'</div></section>'}).join("")+'</div>';if(window.__VS)__VS.storie(p)}
function tema(g){[].forEach.call(pg("lista").querySelectorAll("[data-gr]"),function(x){x.hidden=!!g&&x.dataset.gr!==g});[].forEach.call(pg("lista").querySelectorAll("[data-tm]"),function(x){var on=x.dataset.tm===g;x.classList.toggle("on",on);x.setAttribute("aria-pressed",on)})}

/* ---------- tempo ---------- */
var ERE=[["Prime società","Fino al 3500 a.C.",-1e9,-3500],["Civiltà antiche","3500 a.C. – 500",-3500,500],["Medioevo","500 – 1500",500,1500],["Età moderna","1500 – 1800",1500,1800],["Età contemporanea","1800 – oggi",1800,1e9]],fc="";
function evb(e){return '<button type="button" class="fz-ev" data-o="'+e.id+'"><div class="fz-y">'+fy(e.y)+'<small><i style="background:'+CC[e.c]+'"></i>'+CN[e.c]+'</small></div><div><b>'+esc(e.n)+'</b><p>'+esc(e.d)+'</p></div></button>'}
var list=function(){return E.filter(function(e){return !e.hid&&(!fc||e.c===fc)}).sort(function(a,b){return a.y-b.y||a.id-b.id})};
function rTempo(){var p=pg("tempo"),L=list(),O=ERE.map(function(r,i){return[r,i]});if(REV){L.reverse();O.reverse()}p.innerHTML='<div class="fz-w"><h1>Tempo</h1><p class="fz-sub">'+(REV?"Tutta la storia, da oggi all\u2019inizio. Scorri.":"Tutta la storia, dall\u2019inizio a oggi. Scorri.")+'</p>'+vb("t")+'<div class="fz-ch" role="group" aria-label="Vai a un\u2019epoca">'+O.map(function(z){var r=z[0],i=z[1];return '<button type="button" class="fz-chip" data-e="'+i+'">'+r[0]+'</button>'}).join("")+'</div><div class="fz-cs fz-ln" role="group" aria-label="Continente">'+[["","Tutto il mondo"]].concat(Object.keys(CN).map(function(k){return[k,CN[k]]})).map(function(c){return '<button type="button" class="fz-chip'+(c[0]===fc?" on":"")+'" data-c="'+c[0]+'" aria-pressed="'+(c[0]===fc)+'">'+c[1]+'</button>'}).join("")+'</div>'+
 O.map(function(z){var r=z[0],i=z[1],x=L.filter(function(e){return e.y>=r[2]&&e.y<r[3]});return '<section class="fz-er" data-i="'+i+'"><h2>'+r[0]+'</h2><p>'+r[1]+' · '+(x.length===1?"1 evento":x.length+" eventi")+'</p>'+x.map(evb).join("")+'</section>'}).join("")+'</div>';p._n=E.length;if(window.__VS)__VS.tempo(p);else mark()}
function mark(){var p=pg("tempo"),k=0;if(p.querySelector(".vs-on"))return;[].forEach.call(p.querySelectorAll(".fz-er"),function(s,i){if(s.getBoundingClientRect().top<130)k=i});[].forEach.call(p.querySelectorAll(".fz-ch .fz-chip"),function(c,i){var on=i===k;if(on!==c.classList.contains("on")){c.classList.toggle("on",on);if(on)c.parentNode.scrollTo({left:c.offsetLeft-40,behavior:"smooth"})}})}
var mt=0;pg("tempo").addEventListener("scroll",function(){if(!mt)mt=requestAnimationFrame(function(){mt=0;mark()})},{passive:true});

/* ---------- esplora ---------- */
var HI={portale:"earth",scuola:"\"The School of Athens\" by Raffaello Sanzio da Urbino.jpg",globo:"All Gizah Pyramids.jpg",mondi:"Golden Hinde, Londres, Inglaterra, 2014-08-11, DD 107.JPG",xmat:"\"The School of Athens\" by Raffaello Sanzio da Urbino.jpg",arti:"Caravaggio, Michelangelo Merisi da - The Lute-Player.jpg",musei:"Mask of Tutankhamun in 2025.jpg",cosmo:"Galilei telescopes, Museo Galileo, Florence, Inv. 242, 2428, 224088.jpg"};
var HC=[["Le piramidi di Giza, Ricardo Liberato · CC BY-SA 2.0","globo"],["Golden Hinde, Diego Delso · CC BY-SA 4.0","mondi"],["Raffaello, La scuola di Atene · Pubblico dominio","scuola"],["Caravaggio, Il suonatore di liuto · Pubblico dominio","arti"],["Maschera di Tutankhamon, Dawid Wdowczyk · CC BY 4.0","musei"],["Telescopi di Galileo, Zde · CC BY-SA 4.0","cosmo"]];
function tl(k,t,s,cls){return '<button type="button" class="fz-tl '+(cls||"")+'" data-x="'+k+'" style="background-image:url(&quot;'+(k==="portale"?"https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-blue-marble.jpg":esc(SF(HI[k],800)))+'&quot;)'+(k==="portale"?";background-position:center 30%":"")+(k==="scuola"?";background-position:center 62%":"")+'"><span>'+t+'<small>'+s+'</small></span></button>'}
function rw(L){return '<div class="fz-rw">'+L.filter(function(x){return x[0][0]!=="#"||document.getElementById(x[0].slice(1))}).map(function(x){return '<button type="button" data-x="'+x[0]+'"><span>'+x[1]+(x[2]?'<small>'+x[2]+'</small>':'')+'</span>'+ic("next")+'</button>'}).join("")+'</div>'}
/* i riquadri delle sezioni arrivano da altri file: qui l'ordine letto diventa uguale a quello visto */
function ordina(){var g=pg("esplora").querySelector(".fz-tg");if(g)[].slice.call(g.children).map(function(x,i){return[+getComputedStyle(x).order,i,x]}).sort(function(a,b){return a[0]-b[0]||a[1]-b[1]}).forEach(function(x){g.appendChild(x[2])})}
function rEsplora(){var p=pg("esplora");if(p._d)return;p._d=1;setTimeout(ordina,60);setTimeout(ordina,1500);p.innerHTML='<div class="fz-w"><button type="button" class="fz-bk" data-g="portale">'+ic("back")+'Home</button><h1>Altro</h1><p class="fz-sub">Strumenti, approfondimenti e impostazioni.</p>'+
 '<h2 class="fz-gt">Strumenti</h2>'+rw([["#chiedi","Chiedi all\u2019Atlante","Una domanda, una risposta con le fonti"],["#griglia","Griglia del mondo","Cinque continenti, stesso anno"],["#confronto","Confronta due epoche"],["#rete","Cause e conseguenze"],["gioca","Indovina l\u2019anno","Un fatto senza la data: prova a trovarla"],["#fonti","Tutte le fonti"]])+
 '<div class="fz-tg" hidden style="display:none!important"><h2 class="fz-gt" style="order:1">Scopri</h2><h2 class="fz-gt" style="order:3">Studia</h2>'+tl("globo","Globo storico","I confini, anno per anno")+tl("scuola","Scuola","Argomenti per classe")+tl("arti","Arti","Musica, danza, cinema")+tl("musei","Musei","Reperti e collezioni")+'</div>'+'<h2 class="fz-gt">Approfondimenti</h2>'+rw([["#protagonisti","Protagonisti","Chi viveva quando"],["#popolo","Vita quotidiana"],["#origini","Origini dell\u2019uomo"],["#mappa-storica","Mappe storiche"],["#materie","Storia delle materie"],["#controfattuali","E se fosse andata diversamente?"]])+''+
 '<h2 class="fz-gt">La tua app</h2>'+rw([["inizia","Percorsi guidati","Tre percorsi di tre minuti"],["#passaporto","Il tuo passaporto","Gli eventi che hai scoperto"],["#editor","I tuoi contenuti"],["off","Usa l\u2019Atlante offline"],["intro","Rivedi la presentazione"]])+
 '<details class="fz-cz"><summary>Crediti delle immagini</summary>'+HC.map(function(c){return '<a href="'+FP(HI[c[1]])+'" target="_blank" rel="noopener">'+c[0]+'</a>'}).join(" · ")+'. Le immagini delle storie hanno il credito sotto ogni tappa. <a href="crediti.html">Altri crediti</a> · <a href="privacy.html">Privacy</a></details></div>'}

/* ---------- cerca ---------- */
var nz=function(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[\u2019']/g," ")};
function rCerca(){var p=pg("cerca");if(p._d)return;p._d=1;p.innerHTML='<div class="fz-w"><h1>Cerca</h1><div class="fz-sb">'+ic("cerca")+'<input type="search" placeholder="Un anno, una persona, un mistero" aria-label="Cerca nell\u2019Atlante" autocomplete="off" enterkeyhint="search"></div><div class="fz-rs" aria-live="polite"></div></div>';var q=p.querySelector("input"),t=0;q.oninput=function(){clearTimeout(t);t=setTimeout(function(){find(q.value)},140)};find("")}
function avvisa(q,L){try{dispatchEvent(new CustomEvent("atlante:cerca",{detail:{q:q,ids:L.map(function(e){return e.id})}}))}catch(e){}}
/* se la parola compare intera, le corrispondenze parziali («roma» in «romanzi») non servono */
function intere(L,q,tx){var w=L.filter(function(x){return (" "+nz(tx(x)).replace(/[^a-z0-9]+/g," ")+" ").indexOf(" "+q+" ")>=0});return w.length?w:L}
function lezioni(ws){var o=[],q=ws.join(" ");if(window.__SCUOLA)__SCUOLA.L.forEach(function(l){l.c.forEach(function(c){c.a.forEach(function(t){if(__TROVA.dentro(t.t+" "+t.i,ws))o.push([__TROVA.dentro(t.t,ws)?0:1,t,l,c])})})});return intere(o,q,function(x){return x[1].t+" "+x[1].i}).sort(function(a,b){return a[0]-b[0]}).slice(0,6)}
function find(v){var o=pg("cerca").querySelector(".fz-rs"),q=nz(v.trim());if(!q){avvisa("",[]);o.innerHTML='<p class="fz-em">Che cosa succedeva nel mondo nel\u2026</p><div class="fz-cs">'+["500 a.C.","80","800","1324","1492","1789","1914","1969"].map(function(y){return '<button type="button" class="fz-chip" data-q="'+y+'">'+y+'</button>'}).join("")+'</div>';return}
 var m=q.match(/^(-?\d{1,5})\s*(a\.?\s*c\.?)?\s*(d\.?\s*c\.?)?$/),L,h="";
 if(m){var y=+m[1]*(m[2]?-1:1);L=list0().map(function(e){return[Math.abs(e.y-y),e]}).sort(function(a,b){return a[0]-b[0]}).slice(0,14).map(function(x){return x[1]}).sort(function(a,b){return a.y-b.y});h='<p class="fz-em">Gli eventi più vicini al '+fy(y)+'.</p>'}
 else{var tv=__TROVA.trova(v);L=tv.L;if(tv.c||tv.simili)h='<p class="fz-em" style="margin:0 0 14px">'+(tv.simili?'Non trovo un evento con tutte queste parole. Ecco i pi\u00f9 vicini.':'Risultati per \u201c'+esc(tv.p.join(" "))+'\u201d.')+'</p>'}
 var ss=m?[]:ST.map(function(s,i){return[s,i]}).filter(function(x){return __TROVA.dentro(x[0].t+" "+x[0].s,tv.p)});
 ss=intere(ss,q,function(x){return x[0].t+" "+x[0].s});avvisa(q,L);L=L.slice(0,40);var cv=window.__CV?__CV.cerca(m?v.trim().toLowerCase():tv.p.join(" ")):"";var lz=m?[]:lezioni(tv.p);
 o.innerHTML=(m?"":cv)+h+(ss.length?'<h2 class="fz-gt">Storie</h2><div class="fz-sl">'+ss.map(function(x){return sbtn(x[0],x[1])}).join("")+'</div>':"")+(lz.length?'<h2 class="fz-gt">Lezioni</h2><div class="fz-rw">'+lz.map(function(x){return '<button type="button" data-lz="'+x[1].k+'"><span>'+esc(x[1].t)+'<small>'+esc(x[2].n+", "+x[3].n.toLowerCase())+'</small></span>'+ic("next")+'</button>'}).join("")+'</div>':"")+(L.length?(m?"":'<h2 class="fz-gt">'+(L.length===1?"1 evento":(L.length===40?"Primi 40 eventi":L.length+" eventi"))+'</h2>')+L.map(evb).join(""):(ss.length||lz.length||cv?"":'<p class="fz-em">Nessun evento per \u201c'+esc(v)+'\u201d. Prova con un anno o con una parola sola, oppure fai la domanda all\u2019Atlante.</p>'))+(m?cv:'<p style="margin:22px 0 0"><button type="button" class="fz-pri" data-ask="'+esc(v)+'">Chiedi all\u2019Atlante</button></p>')}
var list0=function(){return E.filter(function(e){return !e.hid})};

/* ---------- salvati ---------- */
function salvE(){return saved.map(function(k){return by[k.slice(2)]}).filter(function(e){return e&&!e.hid}).sort(function(a,b){return a.y-b.y||a.id-b.id})}
function rSalvati(){var L=salvE();pg("salvati").innerHTML='<div class="fz-w"><button type="button" class="fz-bk" data-g="portale">'+ic("back")+'Home</button><h1>Salvati</h1>'+(L.length?'<p class="fz-sub">'+(L.length===1?"1 scheda":L.length+" schede")+', in ordine di data. Restano su questo dispositivo.</p>'+(L.length>3?'<button type="button" class="fz-pri" data-sg="1" style="margin:0 0 18px">Gioca con i tuoi salvati</button>':"")+L.map(evb).join(""):'<p class="fz-em">Non hai ancora salvato niente. Nelle storie tocca il segnalibro per ritrovare qui una tappa.</p><button type="button" class="fz-pri" data-g="storie">Vai alle storie</button>')+'</div>'}

/* ---------- navigazione ---------- */
var tab="storie",from="portale",DK={griglia:1,doppia:1,popolo:1};
var NM={materie:"Materie",arti:"Arti",musei:"Musei",chiedi:"Chiedi",griglia:"Griglia del mondo",confronto:"Confronta",protagonisti:"Protagonisti",popolo:"Vita quotidiana",origini:"Origini","mappa-storica":"Mappe storiche",rete:"Cause",controfattuali:"E se\u2026",scuola:"Scuola",passaporto:"Passaporto",editor:"I tuoi contenuti",fonti:"Fonti",linea:"Linea del tempo",doppia:"Vista doppia",epoche:"Epoche",aree:"Aree",globo:"Indovina l\u2019anno",oggi:"Oggi",viaggi:"Viaggi"};
function hist(h,rep){try{history[rep?"replaceState":"pushState"]({fd:h},"",location.pathname+location.search.replace(/[?&]s=[^&]*/,"")+"#/"+h)}catch(e){}}
function go(k,o){o=o||{};if(!pg(k))return document.getElementById(k)?sec(k,o):undefined;var ws=H.classList.contains("fd-sec");H.classList.add("fd","fd-lock");H.classList.remove("fd-sec","fd-dk","fd-intro");var same=tab===k&&!o.force;
 if(k==="lista")rLista();if(k==="tempo"&&pg("tempo")._n!==E.length)rTempo();if(k==="esplora")rEsplora();if(k==="cerca")rCerca();if(k==="salvati")rSalvati();
 if(same&&o.tap)pg(k).scrollTo({top:0,behavior:"smooth"});
 tab=k;[].forEach.call(R.children,function(p){p.classList.toggle("on",p.dataset.p===k)});
 [].forEach.call(T.children,function(b){var on=b.dataset.t===(k==="lista"?"storie":k==="esplora"||k==="salvati"?"portale":k);if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 if(k==="storie"){F.scrollTo({top:cur*F.clientHeight,behavior:"instant"});if(!F.children[cur]._d)draw(cur)}
 if(k==="portale"&&window.__PORTALE)__PORTALE.apri();
 if(k==="tempo")mark();if(!o.nohist&&(!same||ws))hist(k)}
/* il testo d'apertura lungo mostra due righe, il resto a richiesta */
function testa(s){if(s._h)return;s._h=1;var h=s.querySelector("h2"),l=s.querySelector(".lede");if(h)h.classList.add("fz-h");if(!l)return;l.classList.add("fz-h");if(l.textContent.length<150||l.querySelector("button,input,[id]"))return;l.classList.add("fz-cl");var b=document.createElement("button");b.type="button";b.className="fz-al2";b.textContent="Leggi tutto";b.setAttribute("aria-expanded","false");b.onclick=function(){var a=l.classList.toggle("fz-cl");b.textContent=a?"Leggi tutto":"Mostra meno";b.setAttribute("aria-expanded",String(!a))};l.after(b)}
function sec(id,o){o=o||{};var s=document.getElementById(id);s=s&&s.closest("section.band");if(!s)return;from=tab;[].forEach.call(T.children,function(b){if(b.dataset.t===(s.id==="scuola"?"scuola":from==="cerca"?"cerca":"portale"))b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 document.querySelectorAll("section.band.fd-on").forEach(function(x){x.classList.remove("fd-on")});s.classList.add("fd-on");if(s.id==="scuola"&&window.__SCUOLA&&!o.nohist&&!o.keep)__SCUOLA.home();
 testa(s);H.classList.add("fd","fd-sec");H.classList.remove("fd-lock","fd-intro");H.classList.toggle("fd-dk",!!DK[s.id]);
 TP.querySelector("b").textContent=NM[s.id]||"";scrollTo(0,0);requestAnimationFrame(function(){dispatchEvent(new Event("resize"))});setTimeout(function(){dispatchEvent(new Event("resize"))},350);if(!o.nohist)hist("sezione/"+s.id)}
function full(){H.classList.remove("fd","fd-sec","fd-lock","fd-dk","fd-intro");R.style.display=T.style.display=TP.style.display="none";document.querySelectorAll(".fd-on").forEach(function(x){x.classList.remove("fd-on")});scrollTo(0,0);var hb=document.getElementById("hub");dispatchEvent(new Event("resize"));setTimeout(function(){if(hb)scrollTo(0,hb.offsetTop)},120);BK.style.display="block"}
var BK=document.createElement("button");BK.type="button";BK.textContent="\u2039 App";BK.setAttribute("aria-label","Torna all\u2019app a schede");BK.style.cssText="position:fixed;left:14px;top:14px;z-index:120;height:44px;padding:0 18px;border:0;border-radius:99px;background:#f5f5f7;color:#000;font:600 15px Inter,system-ui,sans-serif;cursor:pointer;display:none";BK.onclick=function(){BK.style.display="none";R.style.display=T.style.display=TP.style.display="";go(CASA,{force:1})};document.body.appendChild(BK);
function intro(){H.classList.add("fd","fd-intro");H.classList.remove("fd-lock","fd-sec");scrollTo(0,0);dispatchEvent(new Event("resize"))}
/* prima schermata: il Portale. Per tornare alle Storie basta scrivere "storie" qui */
var CASA="portale";
function enter(){var p=!get("vt-visto",0);put("vt-visto",1);go(CASA,{force:1});if(p&&window.__IN)__IN.apri()}
EN.onclick=enter;
var sk=document.querySelector("#xdr .xs-skip");if(sk)sk.addEventListener("click",function(e){if(H.classList.contains("fd-intro")){e.stopImmediatePropagation();enter()}},true);
T.addEventListener("click",function(e){var b=e.target.closest("button");if(b){var x=H.classList.contains("fd-sec");if(b.dataset.t==="scuola")return sec("scuola");go(b.dataset.t==="storie"?"lista":b.dataset.t,{tap:!x})}});
TP.querySelector("button").onclick=function(){go(from==="cerca"?"cerca":from)};
R.addEventListener("click",function(e){if(e.target.closest(".fz-feed"))return;var b=e.target.closest("button");if(!b)return;var d=b.dataset;
 if(d.lz){sec("scuola",{keep:1});__SCUOLA.open(d.lz);return}if(d.sg)return window.__LEZ&&__LEZ.play({t:"I tuoi salvati",e:salvE()});if(d.tm!=null)return tema(d.tm);if(d.o)return A.openModal(+d.o);if(d.s)return cur=+d.s,F.children[cur]._p=0,F.children[cur]._d=0,put("vt-st",ST[cur].k),go("storie");if(d.g)return go(d.g);
 if(d.e)return pg("tempo").querySelector('.fz-er[data-i="'+d.e+'"]').scrollIntoView({behavior:RM?"auto":"smooth"});
 if(d.c!=null)return fc=d.c,rTempo();
 if(d.q){var q=pg("cerca").querySelector("input");q.value=d.q;find(d.q);return}
 if(d.ask!=null){sec("chiedi");var t=document.getElementById("askq");if(t){t.value=d.ask;document.getElementById("askgo").click()}return}
 var x=d.x;if(!x)return;if(x==="globo"||x==="cosmo"){if(window.__GX){__GX.open();if(x==="cosmo")setTimeout(function(){var c=document.querySelector('#gx-md [data-m="cosmo"]');if(c)c.click()},900)}return}
 if(x==="portale")return go("portale");if(x==="off"){var ob=document.querySelector("#off-bar [data-o=info]");if(ob)ob.click();return}
 if(x==="apri")return window.__ANIMA&&__ANIMA.apri();if(x==="gioca")return window.__GIOCA&&__GIOCA();if(x==="intro")return intro();if(x==="portale")return go("portale");if(x==="inizia")return window.__IN&&__IN.apri();if(x==="tutto")return full();sec(x.replace("#",""))});
/* i pulsanti che portavano a un punto della pagina unica ora aprono quella sezione */
var siv=Element.prototype.scrollIntoView;Element.prototype.scrollIntoView=function(){if(H.classList.contains("fd")&&!H.classList.contains("fd-intro")){var s=this.closest&&this.closest("section.band");if(s&&!s.classList.contains("fd-on"))sec(s.id)}return siv.apply(this,arguments)};
document.addEventListener("click",function(e){if(!H.classList.contains("fd"))return;var a=e.target.closest&&e.target.closest("a[href^='#']");if(!a)return;var el=document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1)));if(el&&el.closest("section.band")){e.preventDefault();sec(el.id);if(!el.matches("section"))siv.call(el)}},true);
addEventListener("popstate",function(e){if(!H.classList.contains("fd")||window.__MZ&&__MZ.fermo())return;var k=(e.state&&e.state.fd)||(location.hash.indexOf("#/")===0?location.hash.slice(2):"");if(!k)return;if(k.indexOf("sezione/")===0)sec(k.slice(8),{nohist:1});else if(pg(k)||document.getElementById(k))go(k,{nohist:1,force:1})});
var rz=0,lw=innerWidth,lh=innerHeight;addEventListener("resize",function(){if(innerWidth===lw&&Math.abs(innerHeight-lh)<2)return;lw=innerWidth;lh=innerHeight;clearTimeout(rz);rz=setTimeout(function(){[].forEach.call(F.children,function(x){if(x._d)draw(x._i)});if(tab==="storie")F.scrollTo({top:cur*F.clientHeight,behavior:"instant"})},150)});

/* avvio */
var gl=document.createElement("style");gl.textContent=".fz-pf{margin:0 0 10px;font-size:14px;line-height:1.45;color:#98989d}.fz-pq .fz-pf{margin:0;padding:0 14px 8px}.fz-pf span{display:block}.fz-pf a{display:inline-block;margin:0 14px 0 0;padding:8px 0;color:#64a8ff;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}.fz-ct{margin:18px 0 0;border-radius:16px;background:#1c1c1e;overflow:hidden}.fz-ct summary{cursor:pointer;list-style:none;padding:13px 16px;font:600 17px/1.35 Inter,system-ui,sans-serif;color:#ffcf7a}.fz-ct summary::-webkit-details-marker{display:none}.fz-ct ol{list-style:none;margin:0;padding:0 16px 4px}.fz-ct li{position:relative;margin:0;padding:0 0 14px 20px;border-left:2px solid #48484a}.fz-ct li::before{content:\"\";position:absolute;left:-6px;top:7px;width:10px;height:10px;border-radius:50%;background:#ffcf7a}.fz-ct li:last-child{border-color:transparent}.fz-ct li p{margin:0 0 6px;font-size:16px;line-height:1.5;color:#e3e3e8}html .fz-ct li button{border:1px solid #3a3a3c;background:none;padding:6px 16px!important;min-height:40px;color:#64a8ff!important;font:600 15px/1.3 Inter,system-ui,sans-serif;text-align:left;cursor:pointer}.fz-ct .fz-cn{margin:0;padding:0 16px 14px;font-size:13px;line-height:1.45;color:#98989d}.fz-nt{margin:14px 0 0!important;padding:10px 14px;border-left:3px solid #ffcf7a;background:rgba(44,44,46,.7);border-radius:0 12px 12px 0;font-size:16px!important;line-height:1.45!important}.fz-pq{margin:14px 0 0;border-radius:14px;background:rgba(44,44,46,.82);text-align:left;overflow:hidden}.fz-pq summary{list-style:none;cursor:pointer;min-height:46px;padding:12px 40px 12px 14px;font:600 16px/1.35 Inter,system-ui,sans-serif;color:#ffcf7a;position:relative}.fz-pq summary::-webkit-details-marker{display:none}.fz-pq summary::after{content:\"+\";position:absolute;right:15px;top:9px;font-size:22px;font-weight:500}.fz-pq[open] summary::after{content:\"\\2212\"}#fd .fz-tx .fz-pq p,.fz-pq p{margin:0!important;padding:0 14px 10px;font-size:16px!important;line-height:1.45!important;color:#f5f5f7!important}.fz-pq button{display:block;width:100%;min-height:44px;border:0!important;border-top:1px solid rgba(255,255,255,.12)!important;border-radius:0!important;background:none!important;box-shadow:none!important;color:#6cb4ff!important;font:500 15px/1.35 Inter,system-ui,sans-serif!important;text-align:left!important;padding:10px 14px!important;margin:0!important;cursor:pointer}.fz-vr{display:inline-flex!important;align-items:center;gap:8px;min-height:44px!important;border:0!important;background:none!important;box-shadow:none!important;color:#2997ff!important;font:500 16px Inter,system-ui,sans-serif!important;padding:0!important;margin:0;cursor:pointer}.fz-vr svg{width:20px!important;height:20px!important;flex:0 0 auto}#fd .fz-vr.c{justify-content:center;width:100%;max-width:520px;color:#fff!important;margin-top:4px}#fd .fz-vr.t{margin:-10px 0 8px}#lz .fz-vr{margin-top:12px}#fd .fz-pl{margin:18px 0 0;width:100%}";document.head.appendChild(gl);
window.__FEED={perche:perche,pbox:pbox,rev:function(){return REV},setRev:setRev,vb:vb,salvati:salvE,tab:function(){return tab},DM:function(){return land||(function(){try{var t=Datamap.prototype.worldTopo;return land=topojson.feature(t,t.objects.world)}catch(x){return null}})()},img:img,SF:SF,FP:FP,BD:BD,go:go,sec:sec,setP:setP,goS:goS,ST:ST,imgs:function(){var o=[];ST.forEach(function(s){s.e.forEach(function(e){var m=img(e.n);if(m)o.push(SF(m.f))});var c=img(COV[s.k]);if(c)o.push(SF(c.f,320))});Object.keys(HI).forEach(function(k){o.push(SF(HI[k],800))});return o}};
window.__FEED._v={GR:GR,COV:COV,CN:CN,ERE:ERE,rev:1,list:list,mark:mark,span:span,mins:mins,pos:function(){return POS},ult:function(){return get("vt-st",null)},rifai:function(){pg("lista")._d=0;if(pg("tempo")._n)rTempo();if(tab==="lista")rLista()}};
var dl=location.search.match(/[?&]s=([a-z]+)(?:\.(\d+))?/),h0=decodeURIComponent(location.hash.slice(1)),ls=get("vt-st",null),k0=dl?dl[1]:ls;
ST.forEach(function(s,i){if(s.k===k0)cur=i;var p=POS[s.k];if(p&&p<=s.e.length)F.children[i]._p=p});
if(dl){var dp=Math.max(0,Math.min(ST[cur].e.length,+(dl[2]||0)));F.children[cur]._p=rv(ST[cur])&&dp?ST[cur].e.length+1-dp:dp}
if(h0.indexOf("/sezione/")===0)sec(h0.slice(9),{nohist:1});
else if(h0[0]==="/"&&/^\/[a-z-]+$/.test(h0)&&document.getElementById(h0.slice(1))&&document.getElementById(h0.slice(1)).matches("section.band"))sec(h0.slice(1),{nohist:1});
else if(h0[0]==="/"&&pg(h0.slice(1))){go(h0.slice(1),{nohist:1,force:1})}
else if(h0&&document.getElementById(h0)&&document.getElementById(h0).closest("section.band"))sec(h0,{nohist:1});
else if(!dl&&!get("vt-visto",0)&&!/[?&](inizia|ancora|continente)/.test(location.search))intro();
else{var c0=dl?"storie":CASA;go(c0,{nohist:1,force:1});hist(c0,true)}
H.classList.remove("fd-boot");
})();
