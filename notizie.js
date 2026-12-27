/* Notizie collegate: solo per i temi che continuano oggi, e solo quando si tocca il pulsante. */
(function(){
"use strict";
/* GDELT cerca nella traduzione inglese degli articoli italiani: per questo le parole sono in inglese */
var G={'"Gaza Strip"':["Gaza dopo la tregua","La tregua di ottobre a Gaza","Gaza davanti ai giudici internazionali","La guerra a Gaza","L'attacco del 7 ottobre","Hamas prende il controllo di Gaza"],
"Ukraine negotiations":["Invasione russa dell'Ucraina"],
"climate emissions":["Accordo di Parigi","Protocollo di Kyoto","Vertice della Terra di Rio"],
'"artificial intelligence"':["Turing e il gioco dell'imitazione","Il seminario di Dartmouth"],
'"European Union"':["Trattati di Roma","Il trattato di Maastricht"],
'"International Space Station"':["Il primo modulo della Stazione spaziale internazionale"],
'"space telescope" Hubble':["Il telescopio spaziale Hubble"],
"CERN physics":["Il bosone di Higgs al CERN"],"NATO summit":["Nasce la NATO"],
'"Security Council" "United Nations"':["Nascita dell'ONU"],
"OPEC oil":["La crisi petrolifera del 1973"],"Fukushima":["L'incidente di Fukushima"]},M={},IT={'"Gaza Strip"':"Striscia di Gaza","Ukraine negotiations":"Ucraina negoziati","climate emissions":"clima emissioni",'"artificial intelligence"':"intelligenza artificiale",'"European Union"':"Unione europea",'"International Space Station"':"Stazione spaziale internazionale",'"space telescope" Hubble':"telescopio Hubble","CERN physics":"CERN fisica","NATO summit":"vertice NATO",'"Security Council" "United Nations"':"ONU Consiglio di sicurezza","OPEC oil":"petrolio OPEC"};
Object.keys(G).forEach(function(q){G[q].forEach(function(n){M[n]=q})});
var es=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var web=/pages\.dev$|^localhost$/.test(location.hostname);
window.__NTZ=function(e){return web&&M[e.n]?'<div class="ntz"><button type="button" data-ntz="'+es(M[e.n])+'">Notizie collegate</button></div>':""};
var st=document.createElement("style");st.textContent='.ntz{margin:16px 0}html .ntz button{min-height:44px;padding:0 18px;border:0;border-radius:99px;background:#1d1d1f;color:#f5f5f7;font:600 16px Inter,system-ui,sans-serif;cursor:pointer}.ntz p{margin:0 0 6px;font-size:15px;line-height:1.45;color:#a1a1a6}.ntz a{display:block;padding:11px 0;border-top:1px solid #232326;color:#f5f5f7;font:500 16px/1.35 Inter,system-ui,sans-serif;text-decoration:none}.ntz a:hover{color:#2997ff}.ntz small{display:block;margin-top:3px;font-size:13px;color:#a1a1a6}';document.head.appendChild(st);
document.addEventListener("click",function(ev){var b=ev.target.closest&&ev.target.closest("[data-ntz]");if(!b||b.disabled)return;var q=b.dataset.ntz,w=b.parentNode;b.disabled=true;b.textContent="Cerco le notizie\u2026";
 fetch("/api/notizie?q="+encodeURIComponent(q)).then(function(r){return r.json()}).then(function(d){if(d.errore)throw Error(d.errore);
  var L=d.notizie||[];w.innerHTML=L.length?'<p>Titoli dell\u2019ultimo mese, trovati in automatico da GDELT. Non sono verificati dalla redazione.</p>'+L.map(function(a){return '<a href="'+es(a.u)+'" target="_blank" rel="noopener nofollow">'+es(a.t)+'<small>'+es(a.s)+(a.d.length===8?" · "+a.d.slice(6)+"/"+a.d.slice(4,6)+"/"+a.d.slice(0,4):"")+'</small></a>'}).join(""):"<p>Nessuna notizia nell\u2019ultimo mese.</p>"})
 .catch(function(){b.disabled=false;b.textContent="Riprova";var p=w.querySelector("p")||w.insertBefore(document.createElement("p"),b);if(!navigator.onLine){p.textContent="Per le notizie serve internet.";return}
  p.textContent="L\u2019archivio gratuito delle notizie è occupato. Riprova tra poco, oppure cerca direttamente:";if(!w.querySelector("a")){var l=document.createElement("a");l.target="_blank";l.rel="noopener";l.href="https://news.google.com/search?hl=it&gl=IT&ceid=IT:it&q="+encodeURIComponent(IT[q]||q);l.textContent="Apri la ricerca su Google Notizie";p.after(l)}})});
})();
