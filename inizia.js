/* La porta d'ingresso: "Chi sei?" e tre percorsi di circa tre minuti fatti con quello che c'è già.
   Si apre alla prima visita, da Esplora > Altro, oppure con ?inizia, ?inizia=curiosi, ?inizia=scuola, ?inizia=musei */
(function(){"use strict";
var F=window.__FEED,A=window.__ATL;if(!F||!A)return;var H=document.documentElement;
var IM={curiosi:["Earthset (art002e009288).jpg","La Terra vista dalla Luna, NASA · Pubblico dominio","center 60%"],scuola:["\"The School of Athens\" by Raffaello Sanzio da Urbino.jpg","Raffaello, La scuola di Atene · Pubblico dominio","center 62%"],musei:["Mask of Tutankhamun in 2025.jpg","Maschera di Tutankhamon, Dawid Wdowczyk · CC BY 4.0","center 25%"]};
function storia(k){F.go("storie");F.goS(F.ST.findIndex(function(s){return s.k===k}),0)}
function scheda(n){F.go("esplora");var e=A.E.filter(function(e){return e.n===n})[0];if(e)A.openModal(e.id)}
var P={
curiosi:{n:"Sono curioso",d:"Una storia, un mistero e un gioco.",p:[["Una storia","Scorri le tappe, da Newton alla Luna",function(){storia("spazio")}],["Un mistero","Un libro che nessuno sa leggere",function(){F.go("esplora");__MIS.apri("voynich")}],["Vero o falso?","Dieci frasi: quante ne indovini?",function(){F.go("esplora");__VF.apri()}]],
 f:"Ogni giorno puoi aprirne una diversa.",b:[["Una storia a caso",function(){F.go("storie");F.goS(Math.floor(Math.random()*F.ST.length),0)}],["Tutti i misteri",function(){F.go("esplora");__MIS.apri()}]]},
scuola:{n:"Insegno",d:"Una lezione, le sue fonti e un gioco per la classe.",p:[["Una lezione","Seconda media: le scoperte e i popoli d\u2019America",function(){F.sec("scuola",{keep:1});__SCUOLA.open("me.p.7")}],["Le fonti","Sotto ogni fatto: da dove viene e che cosa è discusso",function(){scheda("Colombo a Guanahani")}],["Il gioco","Dieci frasi da discutere in classe",function(){F.go("esplora");__VF.apri()}]],
 f:"Gli argomenti sono 119, dalle elementari all\u2019università.",b:[["Scegli la tua classe",function(){F.sec("scuola")}],["Guida per gli insegnanti",function(){location.href="insegnanti.html"}]]},
musei:{n:"Lavoro in un museo o in una casa editrice",d:"Un tema raccontato, il metodo e i reperti.",p:[["Un tema raccontato","L\u2019arte in dieci capolavori",function(){storia("arte")}],["Il metodo","Fonti, immagini con licenza, dubbi dichiarati",function(){scheda("La cupola di Brunelleschi")}],["I reperti","Oggetti in 3D, manoscritti e fotografie dei musei",function(){F.sec("musei")}]],
 f:"Lo stesso metodo può raccontare una collezione o un catalogo.",b:[["Tutte le fonti",function(){F.sec("fonti")}],["Tutte le storie",function(){F.go("lista")}]]}};
var OR=["curiosi","scuola","musei"],K=null,S=0,back=null;
var es=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")};
var O=document.createElement("div");O.id="in";O.hidden=true;O.setAttribute("role","dialog");O.setAttribute("aria-modal","true");O.setAttribute("aria-labelledby","in-t");document.body.appendChild(O);
var B=document.createElement("div");B.id="in-b";B.hidden=true;B.setAttribute("role","region");B.setAttribute("aria-label","Percorso guidato");document.body.appendChild(B);
function mostra(h){if(O.hidden){back=document.activeElement;O.hidden=false}O.innerHTML=h;O.scrollTop=0;var t=O.querySelector("h1");if(t){t.tabIndex=-1;t.focus({preventScroll:true})}}
function nascondi(){O.hidden=true;if(back&&back.focus)try{back.focus({preventScroll:true})}catch(x){}}
function striscia(on){B.hidden=!on;H.classList.toggle("in-on",on);dispatchEvent(new Event("resize"))}
function apri(){striscia(false);K=null;
 mostra('<div class="in-w"><button type="button" class="in-x" data-in="x">Salta</button><h1 id="in-t">Chi sei?</h1><p class="in-s">La storia di tutto il mondo, nello stesso momento, con le prove. Scegli da dove entrare: bastano tre minuti.</p><div class="in-g">'+OR.map(function(k){var p=P[k],m=IM[k];return'<button type="button" class="in-c" data-in="'+k+'" style="--im:url(&quot;'+es(F.SF(m[0],800))+'&quot;);--po:'+m[2]+'"><b>'+p.n+'</b><span>'+p.d+'</span></button>'}).join("")+'</div><details class="in-cr"><summary>Crediti delle immagini</summary>'+OR.map(function(k){return'<a href="'+F.FP(IM[k][0])+'" target="_blank" rel="noopener">'+IM[k][1]+'</a>'}).join(" · ")+'</details></div>')}
function pulisci(f){__CV.vai(function(){__CV.modale(f)})}
function passo(i){S=i;var p=P[K].p[i];nascondi();
 B.innerHTML='<div><p><small>Passo '+(i+1)+' di '+P[K].p.length+'</small><b>'+p[0]+'</b><span>'+p[1]+'</span></p><button type="button" class="in-e" data-in="esci" aria-label="Esci dal percorso">Esci</button><button type="button" class="in-a" data-in="avanti">'+(i<P[K].p.length-1?"Passo "+(i+2):"Fine")+'</button></div>';
 pulisci(function(){striscia(true);p[2]();setTimeout(function(){dispatchEvent(new Event("resize"))},60)})}
function fine(){var p=P[K];pulisci(function(){striscia(false);
 mostra('<div class="in-w in-f"><h1 id="in-t">Ecco l\u2019Atlante.</h1><p class="in-s">'+p.f+'</p><div class="in-l">'+p.b.map(function(b,i){return'<button type="button" data-in="b'+i+'"'+(i?"":' class="k"')+'>'+b[0]+'</button>'}).join("")+'<button type="button" data-in="x">Esplora da solo</button><button type="button" data-in="cambia">Prova un altro percorso</button></div></div>')})}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-in]");if(!b)return;e.preventDefault();e.stopPropagation();var d=b.dataset.in;
 if(P[d]){K=d;return passo(0)}if(d==="avanti")return S<P[K].p.length-1?passo(S+1):fine();
 if(d==="cambia")return apri();if(d==="esci"){striscia(false);K=null;return}
 if(d==="x"){nascondi();if(K)F.go("portale");K=null;return}
 if(d[0]==="b"){var f=P[K].b[+d.slice(1)][1];nascondi();K=null;f()}},true);
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!O.hidden){e.stopPropagation();nascondi();K=null}else if(e.key==="Tab"&&!O.hidden){var L=[].slice.call(O.querySelectorAll("button,a,summary")).filter(function(x){return x.offsetParent}),a=document.activeElement;if(e.shiftKey&&(a===L[0]||!O.contains(a))){e.preventDefault();L[L.length-1].focus()}else if(!e.shiftKey&&a===L[L.length-1]){e.preventDefault();L[0].focus()}}},true);
var st=document.createElement("style");st.textContent=`
html.in-on{--fdh:calc(84px + env(safe-area-inset-bottom,0px))!important}
html.in-on body :is(#om,#mi,#vf,#uv,#nc,#ct,#md){bottom:var(--fdh)!important}
html.in-on body #md .mdbox{max-height:100%!important}
#in{position:fixed;inset:0;z-index:2147483000;background:#000;color:#f5f5f7;overflow-y:auto;font:400 19px/1.5 Inter,system-ui,sans-serif}#in[hidden],#in-b[hidden]{display:none!important}
#in .in-w{max-width:1080px;min-height:100%;box-sizing:border-box;margin:0 auto;padding:clamp(20px,6vh,72px) 20px 28px;position:relative}
#in h1{margin:0 110px 10px 0!important;font:700 clamp(44px,8vw,84px)/1.02 Inter,system-ui,sans-serif!important;letter-spacing:-.04em;color:#f5f5f7;text-shadow:none;outline:0}
#in .in-s{max-width:34em;margin:0 0 28px;color:#c7c7cc;font-size:clamp(18px,2.2vw,22px)}
#in button{font-family:Inter,system-ui,sans-serif;cursor:pointer}#in :is(button,a,summary):focus-visible,#in-b button:focus-visible{outline:3px solid #6cb4ff;outline-offset:3px}
#in .in-x{position:absolute;right:20px;top:clamp(20px,6vh,72px);min-height:48px;padding:0 20px;border:0;border-radius:99px!important;background:#1c1c1e;color:#f5f5f7;font-size:17px;font-weight:600}
#in .in-g{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
#in .in-c{position:relative;display:flex;flex-direction:column;justify-content:flex-end;gap:6px;min-height:clamp(260px,46vh,430px);padding:22px;border:0;border-radius:28px!important;overflow:hidden;text-align:left;color:#fff;background:linear-gradient(180deg,rgba(0,0,0,.05) 25%,rgba(0,0,0,.88) 78%),var(--im) var(--po)/cover #1c1c1e;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
#in .in-c:hover{transform:scale(1.015)}#in .in-c b{font-size:clamp(24px,2.6vw,31px);line-height:1.12;letter-spacing:-.02em}#in .in-c span{font-size:17px;line-height:1.4;color:#e5e5ea}
#in .in-cr{margin:20px 0 0;font-size:14px;color:#a1a1a6}#in .in-cr summary{cursor:pointer;min-height:32px}#in .in-cr a{color:#6cb4ff;text-decoration:underline;text-underline-offset:3px}
#in .in-f{display:flex;flex-direction:column;justify-content:center;max-width:620px}#in .in-f h1{margin-right:0!important}
#in .in-l{display:grid;gap:10px}#in .in-l button{min-height:60px;padding:0 24px;border:0;border-radius:18px!important;background:#1c1c1e;color:#f5f5f7;font-size:19px;font-weight:600;text-align:left}#in .in-l .k{background:#f5f5f7;color:#000}
#in-b{position:fixed;left:0;right:0;bottom:0;height:var(--fdh);z-index:2147482000;box-sizing:border-box;padding-bottom:env(safe-area-inset-bottom,0px);background:#1c1c1e;color:#f5f5f7;font:400 16px/1.3 Inter,system-ui,sans-serif}
#in-b>div{display:flex;align-items:center;gap:10px;max-width:1080px;height:84px;margin:0 auto;padding:0 16px}#in-b p{flex:1;min-width:0;margin:0}#in-b small{display:block;font-size:13px;color:#ffcf7a;font-weight:600}#in-b b{display:block;font-size:18px}#in-b span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#c7c7cc;font-size:15px}
#in-b button{flex:none;min-height:52px;padding:0 20px;border:0;border-radius:99px!important;font:650 17px/1 Inter,system-ui,sans-serif;cursor:pointer}#in-b .in-a{background:#f5f5f7;color:#000}#in-b .in-e{padding:0 12px;background:none;color:#c7c7cc}
@media(max-width:760px){#in .in-g{grid-template-columns:1fr;gap:12px}#in .in-c{min-height:158px;padding:18px}#in .in-s{margin-bottom:20px}#in-b span{display:none}}
@media(prefers-reduced-motion:reduce){#in .in-c{transition:none}}`;document.head.appendChild(st);
window.__IN={apri:apri,vai:function(k){K=k;passo(0)},P:P};
var q=/[?&]inizia(?:=([a-z]+))?/.exec(location.search);
if(q)setTimeout(function(){try{history.replaceState(history.state,"",location.pathname+location.hash)}catch(x){}if(P[q[1]]){K=q[1];passo(0)}else apri()},300);
})();
