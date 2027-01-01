/* Storie, Tempo e Scuola in giostra: una scelta alla volta, grande, con la foto. Gli elenchi completi restano a un tocco. */
(function(){
"use strict";
var A=window.__ATL,F=window.__FEED,G=window.__GS;if(!A||!F||!G||!F._v||window.__VS)return;
var V=F._v,esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})},fy=function(y){return y<0?(-y).toLocaleString("it-IT",{useGrouping:-y>9999})+" a.C.":String(y)};
var get=function(k,d){try{var x=localStorage.getItem(k);return x==null?d:JSON.parse(x)}catch(e){return d}},put=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
var el=function(t,c,h){var x=document.createElement(t);x.className=c;if(h!=null)x.innerHTML=h;return x};
var css=`
.vs-g.gi{--w:min(72vw,290px);--h:min(46vh,400px);margin:0 -20px}
#scuola .vs-g.gi{--h:300px}
#fd [data-p=tempo] .vs-g.gi{--h:min(36vh,330px)}
.vs-x{text-align:center;max-width:560px;margin:0 auto;min-height:150px}
#fd .vs-x p,#scuola .vs-x p{margin:0 0 14px!important;font:400 17px/1.42 Inter,system-ui,sans-serif!important;color:#d2d2d7!important;text-align:center!important;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
:is(html,#_#_) .vs-go{display:inline-flex!important;align-items:center;justify-content:center;min-height:52px!important;min-width:220px;padding:0 26px!important;border:0!important;border-radius:99px!important;background:#0071e3!important;color:#fff!important;font:600 17px Inter,system-ui,sans-serif!important;cursor:pointer;box-shadow:none!important}
:is(html,#_#_) .vs-go:hover{background:#0077ed!important}
.vs-2{display:flex;justify-content:center;flex-wrap:wrap;gap:10px;margin:18px 0 8px}
:is(html,#_#_) .vs-2 button,:is(html,#_#_) .vs-el>summary{min-height:46px!important;padding:0 18px!important;border:0!important;border-radius:99px!important;background:#1c1c1e!important;color:#f5f5f7!important;font:600 15px Inter,system-ui,sans-serif!important;cursor:pointer;box-shadow:none!important}
:is(html,#_#_) .vs-r{display:flex!important;align-items:center;gap:14px;width:100%!important;min-height:64px!important;margin:4px 0 14px!important;padding:8px 16px 8px 8px!important;border:0!important;border-radius:18px!important;background:#1c1c1e!important;color:#f5f5f7!important;text-align:left!important;font:600 16px/1.3 Inter,system-ui,sans-serif!important;cursor:pointer}
.vs-r img{width:52px;height:52px;border-radius:12px;object-fit:cover;flex:0 0 52px;background:#2c2c2e}.vs-r small{display:block;font-weight:500;font-size:14px;color:#ffcf7a;margin-bottom:1px}
#fd .vs-w>section,#fd .vs-w>.fz-ln.old{display:none}#fd .vs-w.vs-tutto>section{display:block}
#fd .vs-w .fz-sub{margin-bottom:12px}
#fd .vs-on .fz-er,#fd .vs-on .fz-vr{display:none!important}
#fd .vs-on{display:flex;flex-direction:column}#fd .vs-on>*{min-width:0;flex:0 0 auto}#fd .vs-on .vs-vh{order:7}#fd .vs-on .an-tm{order:8}#fd .vs-on .an-tv{order:9}
#fd .vs-on .fz-ch{position:static;background:none;backdrop-filter:none;-webkit-backdrop-filter:none}
#fd .vs-on>.fz-sub{display:none}#fd .vs-t .gs-sg{max-width:340px;margin:0 0 12px}
@media (max-width:759px){#fd .vs-on{position:relative}#fd .vs-on .vs-t{position:absolute;right:20px;top:max(14px,env(safe-area-inset-top));width:190px}#fd .vs-on .vs-t .gs-sg{margin:0}#fd .vs-on>h1{margin-bottom:16px}}
#fd [data-p=tempo] .vs-x p{-webkit-line-clamp:2;margin-bottom:10px!important}
#fd .vs-vh{margin:34px 0 12px;font:700 24px/1.2 Inter,system-ui,sans-serif;letter-spacing:-.025em;color:#f5f5f7}#fd .fz-w:not(.vs-on) .vs-vh{display:none}
.vs-yr{display:flex;align-items:baseline;justify-content:center;gap:12px;margin:8px 0 0;font-variant-numeric:tabular-nums}
.vs-yr b{font:700 clamp(40px,12vw,60px)/1 Inter,system-ui,sans-serif;letter-spacing:-.045em;background:linear-gradient(180deg,#fff,#9a9aa2);-webkit-background-clip:text;background-clip:text;color:transparent}
.vs-yr span{font:500 15px Inter,system-ui,sans-serif;color:#a1a1a6}
#fd .vs-sl{display:block;width:100%;height:44px;margin:0 0 8px;accent-color:#ffcf7a;cursor:pointer;background:none}
.vs-el{margin:18px 0 0}:is(html,#_#_) .vs-el>summary{display:flex;align-items:center;justify-content:center;list-style:none}.vs-el>summary::-webkit-details-marker{display:none}.vs-el[open]>summary{margin-bottom:14px}
.gi-i .gi-n{display:grid;place-items:center;position:absolute;inset:0;padding:24px;text-align:center;font:700 24px/1.2 Inter,system-ui,sans-serif;letter-spacing:-.02em;color:#fff;background:linear-gradient(150deg,#0071e3,#0b1a38)}
@media (min-width:760px){.vs-g.gi{--w:300px;--h:min(43vh,400px);margin:0}}
@media (max-height:700px){.vs-g.gi{--h:300px}}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function foto(m,ti){return m?'<img class="gi-m" alt="" loading="lazy" src="'+esc(F.SF(m.f,640))+'" style="object-position:'+esc(m.p||"center 30%")+'" onerror="this.remove()">':'<span class="gi-v">'+esc(ti||"")+'</span>'}
function carta(at,m,tag,sopra,ti,sotto,cl){return '<button type="button" '+at+'>'+foto(m,sopra)+'<span class="gi-o"></span>'+(tag?'<span class="gi-k '+(cl||"")+'">'+esc(tag)+'</span>':"")+'<span class="gi-b"><i>'+esc(sopra)+'</i><b>'+esc(ti)+'</b>'+(sotto?'<small>'+esc(sotto)+'</small>':"")+'</span></button>'}

/* copertina: quella scelta, oppure la prima tappa con una foto */
function cop(s){var m=F.img(V.COV[s.k]);for(var i=0;!m&&i<s.e.length;i++)m=F.img(s.e[i].n);return m}
/* ---- storie ---- */
var tm="";
function storie(p){var w=p.querySelector(".fz-w"),S=F.ST;w.classList.add("vs-w");w.querySelector(".fz-bk").remove();w.querySelector("h1").textContent="Storie";w.querySelector(".fz-sub").textContent=S.length+" racconti, tappa dopo tappa.";w.querySelector(".fz-ln").classList.add("old");
 var k=V.ult(),i=S.findIndex(function(s){return s.k===k}),pos=i>=0?V.pos()[k]||0:0,prima=w.querySelector("section"),r=el("div","vs-rr");
 if(i>=0&&pos>0&&pos<=S[i].e.length){var c=cop(S[i]);r.innerHTML='<button type="button" class="vs-r" data-vr="'+i+'">'+(c?'<img alt="" src="'+esc(F.SF(c.f,160))+'" style="object-position:'+c.p+'">':"")+'<span><small>Riprendi \u00b7 tappa '+pos+' di '+S[i].e.length+'</small>'+esc(S[i].t)+'</span></button>'}
 var ch=el("div","fz-cs fz-ln","");ch.setAttribute("role","group");ch.setAttribute("aria-label","Tema");ch.innerHTML=[""].concat(V.GR).map(function(g){return '<button type="button" class="fz-chip" data-vt="'+esc(g)+'">'+esc(g||"In primo piano")+'</button>'}).join("");
 var g=el("div","vs-g"),x=el("div","vs-x"),b=el("div","vs-2",'<button type="button" data-va="caso">Sorprendimi</button><button type="button" data-va="tutte" aria-expanded="false">Vedi tutte in elenco</button>');
 [r,ch,g,x,b].forEach(function(n){w.insertBefore(n,prima)});
 function mostra(t){tm=t;[].forEach.call(ch.children,function(c){var on=c.dataset.vt===t;c.classList.toggle("on",on);c.setAttribute("aria-pressed",on)});
  var d=Math.floor(Date.now()/864e5),L=t?S.filter(function(s){return s.g===t}):V.GR.map(function(q){var l=S.filter(function(s){return s.g===q});return l[d%l.length]}).filter(Boolean);
  var n=el("div","vs-g");g.replaceWith(n);g=n;G.giostra(n,L.map(function(s){return carta('data-s="'+S.indexOf(s)+'"',cop(s),t?"":s.g,V.span(s),s.t,"")}),0,function(j){var s=L[j];x.innerHTML='<p>'+esc(s.s)+'</p><button type="button" class="vs-go" data-s="'+S.indexOf(s)+'">Inizia \u00b7 '+s.e.length+' tappe, '+V.mins(s)+' min</button>'})}
 w.addEventListener("click",function(e){var q=e.target.closest("button");if(!q)return;var D=q.dataset;if(D.vt!=null){e.stopPropagation();mostra(D.vt);q.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})}else if(D.vr){e.stopPropagation();F.go("storie");F.goS(+D.vr)}else if(D.va==="caso"){e.stopPropagation();F.go("storie");F.goS(Math.floor(Math.random()*S.length),0)}else if(D.va==="tutte"){e.stopPropagation();var on=w.classList.toggle("vs-tutto");q.setAttribute("aria-expanded",on);q.textContent=on?"Chiudi l\u2019elenco":"Vedi tutte in elenco";if(on)prima.scrollIntoView({behavior:"smooth",block:"start"})}});
 mostra(tm)}

/* ---- tempo ---- */
var ep=null,qui={},vista=get("vt-tempo-vista","g"),gT=null;
function tempo(p){var w=p.querySelector(".fz-w"),ER=V.ERE,sub=w.querySelector(".fz-sub"),L=V.list();
 if(ep==null)ep=V.rev&&F.rev()?ER.length-1:0;
 var h=el("div","vs-t",'<div class="gs-sg" role="tablist" aria-label="Vista"><button type="button" role="tab" data-vv="g">Giostra</button><button type="button" role="tab" data-vv="e">Elenco</button></div>');sub.after(h);
 var cs=w.querySelector(".fz-ln"),y=el("div","vs-yr"),g=el("div","vs-g"),sl=document.createElement("input"),x=el("div","vs-x"),vh=el("h2","vs-vh","Viaggi sul globo");sl.type="range";sl.className="vs-sl";sl.min=0;sl.setAttribute("aria-label","Scorri gli anni");
 var box=el("div","vs-bx");[y,g,sl,x].forEach(function(n){box.appendChild(n)});cs.after(box);box.after(vh);
 function chips(){[].forEach.call(w.querySelectorAll(".fz-ch .fz-chip"),function(c){var on=+c.dataset.e===ep;c.classList.toggle("on",on);if(on)c.parentNode.scrollTo({left:c.offsetLeft-40,behavior:"smooth"})})}
 function riempi(){var r=ER[ep],M=L.filter(function(e){return e.y>=r[2]&&e.y<r[3]});if(F.rev())M=M.slice().reverse();var nx=ER[ep+(F.rev()?-1:1)],n=el("div","vs-g"),t=M.length-1;g.replaceWith(n);g=n;chips();
  if(!M.length){y.innerHTML="";sl.hidden=true;gT=null;n.style.minHeight="0";x.innerHTML='<p>In quest\u2019epoca non abbiamo ancora fatti per questo continente.</p>';return}sl.hidden=M.length<3;
  sl.max=t;var it=M.map(function(e){return function(){return carta('data-o="'+e.id+'"',F.img(e.n),A.CN?A.CN[e.c]:V.CN[e.c],fy(e.y),e.n,"")}});if(nx)it.push(function(){return '<button type="button" data-ve="'+ER.indexOf(nx)+'"><span class="gi-n">'+esc(nx[0])+' \u203a</span></button>'});
  var i0=0,q0=qui[ep];if(q0!=null)M.forEach(function(e,i){if(Math.abs(e.y-q0)<Math.abs(M[i0].y-q0))i0=i});sl.value=i0;var pronto=false;setTimeout(function(){pronto=true},300);gT=G.giostra(n,it,i0,function(j){var e=M[Math.min(j,t)];if(pronto)qui[ep]=e.y;if(document.activeElement!==sl||+sl.value!==j)sl.value=Math.min(j,t);sl.setAttribute("aria-valuetext",fy(e.y)+", "+e.n);
   y.innerHTML='<b>'+fy(e.y)+'</b><span>'+(Math.min(j,t)+1)+' di '+M.length+'</span>';x.innerHTML=j>t?'<p>Hai finito quest\u2019epoca. La prossima \u00e8 '+esc(nx[0])+'.</p><button type="button" class="vs-go" data-ve="'+ER.indexOf(nx)+'">Continua</button>':'<p>'+esc(e.d)+'</p><button type="button" class="vs-go" data-o="'+e.id+'">Apri la scheda</button>'})}
 function modo(){var on=vista==="g";w.classList.toggle("vs-on",on);box.hidden=!on;[].forEach.call(h.querySelectorAll("button"),function(b){b.setAttribute("aria-selected",String(b.dataset.vv===vista))});if(on)riempi();else V.mark()}
 sl.addEventListener("input",function(){if(gT)gT.vai(+sl.value)});
 w.addEventListener("click",function(e){var q=e.target.closest("button");if(!q)return;var D=q.dataset;if(D.vv){e.stopPropagation();vista=D.vv;put("vt-tempo-vista",vista);p.scrollTop=0;return modo()}if(D.ve!=null){e.stopPropagation();ep=+D.ve;delete qui[ep];return riempi()}if(D.e!=null&&vista==="g"&&q.matches(".fz-chip")){e.stopPropagation();ep=+D.e;riempi()}});
 modo()}

/* ---- scuola: chiamata da scuola.js dopo aver disegnato la classe ---- */
function scuola(R,c,l,o){var pr=R.querySelector(".sk-pr"),ls=R.querySelector(".sk-im"),nx=R.querySelector(".sk-nx");if(!pr||!ls)return;
 var k=nx&&nx.querySelector("[data-r]").dataset.r,i0=Math.max(0,c.a.findIndex(function(t){return t.k===k})),ri=nx&&/Riprendi/.test(nx.querySelector("p").textContent),g=el("div","vs-g"),x=el("div","vs-x");if(nx)nx.remove();pr.before(g,x);
 var d=el("details","vs-el","<summary>Vedi in elenco</summary>");ls.before(d);d.appendChild(ls);
 G.giostra(g,c.a.map(function(t,i){var q=t.k===k,f=o.fatta(t);return carta('data-t="'+t.k+'"',o.foto(t),q?(ri?"Riprendi da qui":"Prossima lezione"):f?"Fatta":"Lezione "+(i+1),o.span(t),t.t,t.m,q?"c":f?"k":"")}),i0,function(j){var t=c.a[j],n=(t.x||t.e).length;x.innerHTML='<p>'+esc(t.i||"")+'</p><button type="button" class="vs-go" data-r="'+t.k+'">'+(ri&&t.k===k?"Riprendi":"Inizia")+' \u00b7 '+n+' tappe</button>'})}
window.__VS={storie:storie,tempo:tempo,scuola:scuola};
/* le pagine gia' aperte prima di questo file */
V.rifai();if(window.__SCUOLA&&__SCUOLA.redraw)__SCUOLA.redraw();
})();
