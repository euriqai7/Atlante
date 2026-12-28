/* Cause e conseguenze, un fatto alla volta: sopra da dove viene, sotto a che cosa ha portato.
   I "perché" con le fonti arrivano da perche.js, gli altri legami dalla rete dell'Atlante (LNK). */
(function(){"use strict";
var A=window.__ATL,F=window.__FEED,S=document.getElementById("rete");if(!A||!F||!S||!window.__PERCHE)return;
var P=window.__PERCHE.P,L=window.LNK||[],CC={eu:"#64b5ff",am:"#ff8a5c",as:"#ffcf7a",af:"#4fd78a",oc:"#c58bff"},TI={per:"Stesse persone",rot:"Stessi luoghi e scambi",ide:"Stesse idee"};
var es=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")},fy=function(y){return y<0?-y+" a.C.":String(y)},nz=function(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/['\u2019]/g," ")};
var by={},EF={};A.E.forEach(function(e){if(!e.hid)by[e.n]=e});Object.keys(P).forEach(function(n){var c=P[n][0];if(c)(EF[c]=EF[c]||[]).push(n)});
var cur=null,via=[],tutti={};
function vis(id){var e=A.E[id];return e&&!e.hid?e:null}
function legami(e){var c=[],k=[],al=[],vc={},vk={},p=P[e.n];
 if(p){var o=by[p[0]];c.push({e:o||null,x:p[1],s:p[2]||[]});if(o)vc[o.id]=1}
 (EF[e.n]||[]).forEach(function(n){var o=by[n];if(o){vk[o.id]=1;k.push({e:o,x:P[n][1],s:P[n][2]||[]})}});
 L.forEach(function(l){if(l.a!==e.id&&l.b!==e.id)return;var o=vis(l.a===e.id?l.b:l.a);if(!o)return;
  if(l.t!=="cau")return al.push({e:o,x:l.n,t:l.t});
  if(l.b===e.id){if(!vc[o.id]){vc[o.id]=1;c.push({e:o,x:l.n,s:[]})}}else if(!vk[o.id]){vk[o.id]=1;k.push({e:o,x:l.n,s:[]})}});
 var y=function(a,b){return(a.e?a.e.y:-1e6)-(b.e?b.e.y:-1e6)};return{c:c.sort(y),k:k.sort(y),a:al.filter(function(x){return!vc[x.e.id]&&!vk[x.e.id]}).sort(y)}}
function voce(r,g){var o=r.e;return'<li>'+(o?'<button type="button" class="rt-v" data-rt="'+o.id+'" data-g="'+g+'"><i style="background:'+CC[o.c]+'"></i><span><small>'+fy(o.y)+(r.t?" \u00b7 "+TI[r.t]:"")+'</small><b>'+es(o.n)+'</b></span></button>':"")+'<p>'+es(r.x)+'</p>'+(r.t?"":'<p class="rt-so">'+(r.s.length?r.s.map(function(s){return'<a href="'+es(s[1])+'" target="_blank" rel="noopener">'+es(s[0])+'</a>'}).join(""):"Legame proposto dall\u2019Atlante: le fonti sono nelle due schede.")+'</p>')+'</li>'}
function gruppo(l,g,h,no){var m=tutti[g]?l.length:3;return'<section class="rt-g rt-'+g+'"><h3>'+h+'</h3>'+(l.length?'<ul>'+l.slice(0,m).map(function(r){return voce(r,g)}).join("")+'</ul>'+(l.length>m?'<button type="button" class="rt-al" data-rta="'+g+'">Mostra '+(l.length-m===1?"l\u2019altro":"gli altri "+(l.length-m))+'</button>':""):'<p class="rt-no">'+no+'</p>')+'</section>'}
var W=document.createElement("div");W.id="runo";
W.innerHTML='<div class="rt-c"><input type="search" placeholder="Cerca un fatto" aria-label="Cerca un fatto" autocomplete="off" enterkeyhint="search"><div class="rt-s" hidden></div></div><nav class="rt-via" aria-label="I fatti che hai seguito"></nav><div class="rt-w" aria-live="polite"></div>';
var T=document.getElementById("rtab"),q=W.querySelector("input"),su=W.querySelector(".rt-s"),w=W.querySelector(".rt-w"),nv=W.querySelector(".rt-via");
function mostra(id,g,keep){var e=vis(id);if(!e)return;if(!keep)tutti={};cur=id;
 if(!keep){var i=via.indexOf(id);if(i>=0)via=via.slice(0,i+1);else via.push(id);if(via.length>8)via.shift()}
 var l=legami(e),m=F.img(e.n);
 nv.innerHTML=via.length>1?via.map(function(v){return'<button type="button" data-rt="'+v+'"'+(v===id?' aria-current="true"':"")+'>'+es(A.E[v].n)+'</button>'}).join('<i aria-hidden="true">\u203a</i>'):"";nv.scrollLeft=9999;
 w.className="rt-w"+(g==="c"?" su":g==="k"?" giu":g==="a"?" lato":"");void w.offsetWidth;if(!keep)w.classList.add("mo");
 w.innerHTML=gruppo(l.c,"c","Da dove viene","Non abbiamo ancora una causa con le fonti per questo fatto.")+
 '<article class="rt-e"'+(m?' style="--im:url(&quot;'+es(F.SF(m.f,1000))+'&quot;);--po:'+m.p+'"':"")+'><div><p style="color:'+CC[e.c]+'">'+fy(e.y)+'</p><h3 tabindex="-1">'+es(e.n)+'</h3><p>'+es(e.d)+'</p><button type="button" data-rte="'+id+'">Apri la scheda</button></div></article>'+
 (m?'<p class="rt-cr">'+es(F.BD[m.b]||"Immagine")+': '+es(m.a||"")+'. <a href="'+es(F.FP(m.f))+'" target="_blank" rel="noopener">'+es(m.l||"")+', Wikimedia Commons</a></p>':"")+
 gruppo(l.k,"k","A che cosa ha portato","Nell\u2019Atlante non ci sono ancora conseguenze collegate.")+(l.a.length?'<details class="od"'+(tutti.a?" open":"")+'><summary>Altri collegamenti ('+l.a.length+')</summary><ul>'+l.a.map(function(r){return voce(r,"a")}).join("")+'</ul></details>':"");
 if(!keep&&g){var h=w.querySelector(".rt-e h3");h.focus({preventScroll:true});var y=w.querySelector(".rt-e").getBoundingClientRect();if(y.top<70||y.top>innerHeight*.55)scrollTo({top:scrollY+y.top-Math.min(150,innerHeight*.18),behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"})}}
function cerca(){var s=nz(q.value.trim());if(s.length<2){su.hidden=true;su.innerHTML="";return}var l=A.E.filter(function(e){return!e.hid&&nz(e.n).indexOf(s)>=0}).sort(function(a,b){return nz(a.n).indexOf(s)-nz(b.n).indexOf(s)||a.y-b.y}).slice(0,6);su.hidden=false;su.innerHTML=l.length?l.map(function(e){return'<button type="button" data-rt="'+e.id+'" data-g="a"><small>'+fy(e.y)+'</small>'+es(e.n)+'</button>'}).join(""):'<p>Nessun fatto con questo nome.</p>'}
q.addEventListener("input",cerca);q.addEventListener("keydown",function(e){if(e.key==="Enter"){var b=su.querySelector("button");if(b){e.preventDefault();b.click()}}else if(e.key==="Escape"&&!su.hidden){e.stopPropagation();su.hidden=true}});
W.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var d=b.dataset;if(d.rte!=null){e.stopPropagation();return A.openModal(+d.rte)}if(d.rta){tutti[d.rta]=1;return mostra(cur,null,1)}if(d.rt!=null){su.hidden=true;q.value="";q.blur();mostra(+d.rt,d.g||"a")}});
/* tre viste: un fatto alla volta, i percorsi, la rete intera */
var tb=document.createElement("button");tb.dataset.rv="uno";tb.textContent="Un fatto";T.prepend(tb);T.querySelector('[data-rv="per"]').textContent="Percorsi";T.querySelector('[data-rv="net"]').textContent="Rete intera";T.appendChild(T.querySelector('[data-rv="net"]'));
var flt=document.getElementById("rtf");T.after(flt);T.after(W);S.classList.add("rt-on");
function vista(){var v=(T.querySelector('[aria-pressed="true"]')||tb).dataset.rv;W.hidden=v!=="uno";flt.hidden=v!=="net"}
new MutationObserver(vista).observe(T,{subtree:true,attributes:true,attributeFilter:["aria-pressed"]});
function apri(id){if(!T.querySelector('[data-rv="uno"][aria-pressed="true"]'))tb.click();if(id!=null)mostra(id)}
tb.click();vista();var i0=by["Prima guerra mondiale"];if(i0)mostra(i0.id);
/* "Apri nella rete" dalla scheda porta qui */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('[data-cn="net"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();var id=+b.dataset.cid;__CV.modale(function(){F.sec("rete");apri(id)})},true);
var st=document.createElement("style");st.textContent=`
#rete.rt-on #rtab{display:flex;gap:0;width:max-content;max-width:100%;margin:0 0 16px!important;padding:4px;border-radius:14px;background:#1c1c1e}#rete.rt-on #rtab button{min-height:44px!important;padding:0 16px!important;border:0!important;border-radius:11px!important;background:none!important;color:#c7c7cc!important;font:600 16px Inter,system-ui,sans-serif!important;white-space:nowrap}#rete.rt-on #rtab button[aria-pressed=true]{background:#f5f5f7!important;color:#000!important}
#rtf[hidden],#runo[hidden],#runo .rt-s[hidden]{display:none!important}
#runo{max-width:760px;font:400 17px/1.5 Inter,system-ui,sans-serif;color:#f5f5f7}#runo button{font-family:inherit!important;cursor:pointer}#runo :is(button,a,input,summary):focus-visible{outline:3px solid #6cb4ff!important;outline-offset:2px}
#runo .rt-c{position:relative}#runo input{box-sizing:border-box;width:100%;height:52px;padding:0 18px;border:0!important;border-radius:16px!important;background:#1d1d1f!important;color:#fff!important;font:500 17px Inter,system-ui,sans-serif!important}#runo input::placeholder{color:#a1a1a6}
#runo .rt-s{position:absolute;z-index:5;left:0;right:0;top:58px;overflow:hidden;border-radius:16px;background:#2c2c2e;box-shadow:0 18px 50px #000}#runo .rt-s p{margin:0;padding:14px 18px;color:#c7c7cc}#runo .rt-s button{display:flex!important;gap:14px;width:100%;min-height:50px;align-items:center;padding:8px 18px!important;border:0!important;border-radius:0!important;background:none!important;color:#f5f5f7!important;font-size:17px!important;text-align:left}#runo .rt-s small{flex:none;width:70px;color:#ffcf7a;font-size:15px}
#runo .rt-via{display:flex;align-items:center;gap:6px;margin:12px 0 0;overflow-x:auto;scrollbar-width:none}#runo .rt-via:empty{display:none}#runo .rt-via button{flex:none;max-width:210px;min-height:40px;padding:0 4px!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;border:0!important;background:none!important;color:#6cb4ff!important;font-size:15px!important;font-weight:500!important}#runo .rt-via [aria-current]{color:#f5f5f7!important}#runo .rt-via i{color:#6e6e73}
#runo h3{font-family:Inter,system-ui,sans-serif!important;color:#f5f5f7}#runo .rt-g>h3{margin:0 0 10px;font-size:20px;font-weight:650;letter-spacing:-.01em}#runo .rt-w{margin:22px 0 0}
#runo ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}#runo li{padding:14px 16px;border-radius:18px;background:#121214}#runo li p{margin:6px 0 0;color:#d1d1d6}#runo .rt-so{display:flex;flex-wrap:wrap;gap:2px 16px;font-size:14px;line-height:1.5;color:#a1a1a6!important}#runo a{color:#6cb4ff;text-decoration:underline;text-underline-offset:3px}
#runo .rt-v{display:flex!important;align-items:center;gap:12px;width:100%;min-height:44px;padding:0!important;border:0!important;border-radius:8px!important;background:none!important;color:#f5f5f7!important;text-align:left}#runo .rt-v:after{content:"\u203a";margin-left:auto;font-size:26px;line-height:1;color:#8e8e93}#runo .rt-v i{flex:none;width:10px;height:10px;border-radius:50%}#runo .rt-v small{display:block;font-size:14px;font-weight:500;color:#a1a1a6}#runo .rt-v b{font-size:19px;font-weight:650;line-height:1.25}
#runo .rt-al{width:100%;min-height:48px;margin:10px 0 0;border:0!important;border-radius:14px!important;background:#1c1c1e!important;color:#f5f5f7!important;font-size:16px!important;font-weight:600}#runo .rt-no{margin:0;color:#a1a1a6}
#runo .rt-e{position:relative;margin:34px 0;border-radius:26px;background:linear-gradient(180deg,rgba(0,0,0,.12),rgba(0,0,0,.9) 72%),var(--im,none) var(--po,center)/cover #1c1c1e}#runo .rt-e>div{display:flex;flex-direction:column;justify-content:flex-end;min-height:300px;padding:22px}#runo .rt-e:before,#runo .rt-e:after{content:"";position:absolute;left:50%;width:2px;height:26px;background:#6e6e73}#runo .rt-e:before{top:-30px}#runo .rt-e:after{bottom:-30px}
#runo .rt-e p{margin:0 0 6px;color:#f0f0f3}#runo .rt-e p:first-child{font-weight:650}#runo .rt-e h3{margin:0 0 8px;font-size:clamp(27px,5vw,38px);line-height:1.08;letter-spacing:-.03em;outline:0}#runo .rt-e button{align-self:flex-start;min-height:46px;margin-top:8px;padding:0 20px!important;border:0!important;border-radius:99px!important;background:#f5f5f7!important;color:#000!important;font-size:16px!important;font-weight:600}
#runo .rt-cr{margin:-24px 0 26px;padding-right:56%;font-size:13px;color:#a1a1a6}
@keyframes rts{from{opacity:0;transform:translateY(-34px)}}@keyframes rtg{from{opacity:0;transform:translateY(34px)}}@keyframes rtl{from{opacity:0}}#runo .mo.su{animation:rts .42s cubic-bezier(.2,.8,.2,1)}#runo .mo.giu{animation:rtg .42s cubic-bezier(.2,.8,.2,1)}#runo .mo.lato{animation:rtl .35s}@media(prefers-reduced-motion:reduce){#runo .mo{animation:none!important}}
.od{margin:14px 0 0}.od>summary{display:flex;align-items:center;justify-content:space-between;min-height:54px;padding:0 18px;border-radius:16px;background:#1c1c1e;color:#f5f5f7;font:600 17px Inter,system-ui,sans-serif;cursor:pointer;list-style:none}.od>summary::-webkit-details-marker{display:none}.od>summary:after{content:"";width:9px;height:9px;border:solid #a1a1a6;border-width:0 2px 2px 0;transform:rotate(45deg)}.od[open]>summary:after{transform:rotate(-135deg)}.od[open]>summary{margin-bottom:12px}.od>summary:focus-visible{outline:3px solid #6cb4ff;outline-offset:2px}`;document.head.appendChild(st);
window.__RETE={apri:apri};
/* ---- Globo storico: prima il globo e l'anno, il resto si apre a richiesta ---- */
(function(){var g=document.getElementById("globo"),x=document.getElementById("gexp"),$=function(i){return document.getElementById(i)};if(!g||!x)return;
function det(t,l){var d=document.createElement("details");d.className="od";d.innerHTML="<summary>"+t+"</summary>";l.forEach(function(n){if(n)d.appendChild(n)});return d}
var mo=$("gioca"),pl=$("mplay"),fl=$("gflt"),tu=$("tour"),bx=document.createElement("div"),gi=document.createElement("button");gi.type="button";gi.textContent="Gioca: indovina l\u2019anno";gi.onclick=function(){pl.click();$("gg").scrollIntoView({block:"start"});scrollBy(0,-120)};
bx.className="gl-al";fl.textContent="Volo nel tempo";bx.append(fl,gi);tu.parentNode.after(bx);
var gl=$("glay");x.appendChild(det("Livelli e filtri",[$("gl4"),$("ilg")]));x.appendChild(det("Imperi e rotte di quest\u2019anno",[gl]));
g.querySelectorAll(".mapnote:not([hidden])").forEach(function(n){if(n.id!=="ggcap")x.parentNode.appendChild(n)});
$("vglobe").textContent="Globo";$("vgoo").textContent="Google Maps";
function m(){mo.hidden=pl.getAttribute("aria-pressed")!=="true"}new MutationObserver(m).observe(pl,{attributes:true});m();
var s=document.createElement("style");s.textContent=`
#gioca[hidden]{display:none!important}#globo .vsw{gap:0;width:max-content;max-width:100%;padding:4px;border-radius:14px;background:#1c1c1e}#globo .vsw button{min-height:44px!important;padding:0 16px!important;border:0!important;border-radius:11px!important;background:none!important;color:#c7c7cc!important;font:600 16px Inter,system-ui,sans-serif!important;white-space:nowrap}#globo .vsw button[aria-pressed=true]{background:#f5f5f7!important;color:#000!important}
#globo .gl-al{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0 16px}#globo .gl-al button{min-height:50px!important;padding:6px 12px!important;border:0!important;border-radius:16px!important;background:#1c1c1e!important;color:#f5f5f7!important;font:600 16px/1.25 Inter,system-ui,sans-serif!important}
#globo #gexp .gbox{border:0;border-radius:18px;background:#121214}#globo .gleft{gap:14px}#globo #gy{width:100%;height:40px}`;document.head.appendChild(s)})();
})();
