/* Atlante sincronico – Esplora le enciclopedie aperte (Wikidata + Wikipedia)
   Dati Wikidata: CC0. Estratti Wikipedia: CC BY-SA 4.0, con attribuzione e link.
   Tutto ciò che arriva da qui è marcato 🟡 DA VERIFICARE: una sola fonte, non controllata dalla redazione. */
(function(){
"use strict";
const SPARQL="https://query.wikidata.org/sparql";
const UA="AtlanteSincronico/1.0 (https://atlante-sincronico.pages.dev)";
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad=n=>String(Math.abs(n)).padStart(4,"0");
/* Wikidata Query Service usa l'anno astronomico: 1 a.C. = 0, 331 a.C. = -330 */
const xd=h=>{const y=h<0?h+1:h;return `"${y<0?"-":""}${pad(y)}-01-01T00:00:00Z"^^xsd:dateTime`};
const fy=y=>y<0?`${-y} a.C.`:String(y);
const LANG=()=>{try{return localStorage.getItem("vt-lang")==="en"?"en":"it"}catch(e){return "it"}};

/* Ogni categoria: descrizione e corpo della query. ?d data, ?c coordinate (facoltative), ?sl notorietà */
const CAT={
 bat:{n:"Battaglie",ic:"⚔️",q:(a,b)=>`{?i wdt:P585 ?d} UNION {?i wdt:P580 ?d}
  FILTER(?d>=${xd(a)} && ?d<${xd(b)})
  ?i wdt:P31 wd:Q178561 .
  OPTIONAL{?i wdt:P625 ?c}`},
 tra:{n:"Trattati",ic:"📜",q:(a,b)=>`{?i wdt:P585 ?d} UNION {?i wdt:P571 ?d}
  FILTER(?d>=${xd(a)} && ?d<${xd(b)})
  ?i wdt:P31/wdt:P279? wd:Q131569 .
  OPTIONAL{?i wdt:P625 ?c0} OPTIONAL{?i wdt:P1071/wdt:P625 ?c1} BIND(COALESCE(?c0,?c1) AS ?c)`},
 cit:{n:"Città fondate",ic:"🏛️",q:(a,b)=>`?i wdt:P571 ?d . hint:Prior hint:rangeSafe true .
  FILTER(?d>=${xd(a)} && ?d<${xd(b)})
  VALUES ?k {wd:Q515 wd:Q1549591 wd:Q1637706 wd:Q5119 wd:Q15661340}
  ?i wdt:P31 ?k .
  OPTIONAL{?i wdt:P625 ?c}`},
 per:{n:"Personaggi nati",ic:"👤",q:(a,b)=>`?i wdt:P569 ?d . hint:Prior hint:rangeSafe true .
  FILTER(?d>=${xd(a)} && ?d<${xd(b)})
  ?i wikibase:sitelinks ?sl . FILTER(?sl>=30)
  OPTIONAL{?i wdt:P19/wdt:P625 ?c}`,sl:1},
 sov:{n:"Sovrani saliti al trono",ic:"👑",q:(a,b)=>`?st pq:P580 ?d . hint:Prior hint:rangeSafe true .
  FILTER(?d>=${xd(a)} && ?d<${xd(b)})
  ?i p:P39 ?st . ?st ps:P39 ?pos . ?pos wdt:P279* wd:Q116 .
  ?i wdt:P31 wd:Q5 .
  OPTIONAL{?pos wdt:P1001/wdt:P36/wdt:P625 ?c}`},
 dis:{n:"Disastri naturali",ic:"🌋",q:(a,b)=>`{?i wdt:P585 ?d} UNION {?i wdt:P580 ?d}
  FILTER(?d>=${xd(a)} && ?d<${xd(b)})
  VALUES ?k {wd:Q7692360 wd:Q7944 wd:Q8070 wd:Q8092 wd:Q8065 wd:Q169950}
  ?i wdt:P31 ?k .
  OPTIONAL{?i wdt:P625 ?c}`}
};

function query(cat,a,b,lim){
 if(CAT[cat].sl&&!lim){ /* personaggi: tante piccole richieste, per non far scadere Wikidata */
  const step=Math.max(a>=1500?5:a>=500?20:100,Math.ceil((b-a)/20)),parts=[];for(let x=a;x<b;x+=step)parts.push([x,Math.min(b,x+step)]);
  const out=[];let k=0;
  const worker=()=>k>=parts.length?Promise.resolve():query1(cat,parts[k][0],parts[k++][1],60).then(r=>{out.push(...r)},()=>{}).then(worker);
  return Promise.all([worker(),worker(),worker()]).then(()=>{if(!out.length)throw new Error("nessuna risposta");return out.sort((x,y)=>y.s-x.s).slice(0,150)});
 }
 return query1(cat,a,b,lim);
}
function query1(cat,a,b,lim){
 const c=CAT[cat];
 const body=c.q(a,b);
 const sl=c.sl?"":"OPTIONAL{?i wikibase:sitelinks ?sl}";
 const L=LANG()==="en"?"en,it":"it,en";
 const q=`SELECT ?i ?iLabel ?iDescription (MIN(?d) AS ?dt) (SAMPLE(?c) AS ?co) (MAX(?sl) AS ?s) WHERE {
 ${body}
 ${sl}
 SERVICE wikibase:label { bd:serviceParam wikibase:language "${L}". }
} GROUP BY ?i ?iLabel ?iDescription ORDER BY DESC(?s) LIMIT ${lim||120}`;
 const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),45000);
 return fetch(SPARQL+"?format=json&query="+encodeURIComponent(q),{headers:{Accept:"application/sparql-results+json","Api-User-Agent":UA},signal:ctl.signal})
  .then(r=>{clearTimeout(to);if(!r.ok)throw new Error("Wikidata ha risposto "+r.status);return r.json()})
  .then(j=>j.results.bindings.map(b=>{
   const id=b.i.value.split("/").pop();const dt=b.dt&&b.dt.value||"";
   const m=/^(-?)(\d+)-/.exec(dt);let y=m?(+m[2])*(m[1]?-1:1):null;if(y!=null&&y<=0)y=y-1;
   let la=null,lo=null;if(b.co){const p=/Point\(([-\d.eE]+) ([-\d.eE]+)\)/.exec(b.co.value);if(p){lo=+p[1];la=+p[2]}}
   return {id,n:b.iLabel?b.iLabel.value:id,ds:b.iDescription?b.iDescription.value:"",y,la,lo,s:b.s?+b.s.value:0}
  }).filter(r=>r.n&&!/^Q\d+$/.test(r.n)));
}

function wikiLinks(id){
 const L=LANG();
 const q=`SELECT ?l ?a WHERE{ VALUES ?l {"${L}" "${L==="it"?"en":"it"}"} ?a schema:about wd:${id}; schema:isPartOf ?w; schema:inLanguage ?l . FILTER(CONTAINS(STR(?w),"wikipedia.org")) }`;
 return fetch(SPARQL+"?format=json&query="+encodeURIComponent(q),{headers:{Accept:"application/sparql-results+json"}}).then(r=>r.json()).then(j=>{const o={};j.results.bindings.forEach(b=>o[b.l.value]=b.a.value);return o}).catch(()=>({}));
}
function wikiSummary(url){
 const m=/^https:\/\/(\w+)\.wikipedia\.org\/wiki\/(.+)$/.exec(url||"");if(!m)return Promise.resolve(null);
 return fetch(`https://${m[1]}.wikipedia.org/api/rest_v1/page/summary/${m[2]}`,{headers:{"Api-User-Agent":UA}}).then(r=>r.ok?r.json():null).catch(()=>null);
}

/* ---------- interfaccia ---------- */
const css=`#wdx-btn{position:fixed;left:14px;bottom:14px;z-index:60;background:#1d2a3a;color:#fff;border:0;border-radius:22px;padding:10px 16px;font:600 14px Inter,system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer}
#wdx{position:fixed;inset:0;z-index:2000;background:rgba(12,18,28,.55);display:flex;align-items:center;justify-content:center}
#wdx[hidden]{display:none}
#wdx .bx{background:#fbf8f2;color:#1d2a3a;width:min(1100px,96vw);height:min(760px,94vh);border-radius:14px;display:flex;flex-direction:column;overflow:hidden;font:14px/1.45 Inter,system-ui,sans-serif}
#wdx header{padding:12px 16px;border-bottom:1px solid #e4ddd0;display:flex;gap:10px;align-items:center;flex-wrap:wrap}
#wdx header h2{font-size:17px;margin:0;flex:1 1 220px}
#wdx .warn{background:#fff4cc;border-bottom:1px solid #eedc8f;padding:7px 16px;font-size:13px}
#wdx select,#wdx input,#wdx button{font:inherit;color:#1d2a3a}
#wdx input,#wdx select{background:#fff;border:1px solid #cfc5b3;border-radius:6px;padding:4px 6px}
#wdx #wdx-go{background:#1d2a3a;color:#fff;border:0;border-radius:6px;padding:5px 12px}
#wdx .tabs{display:flex;gap:6px;flex-wrap:wrap;padding:8px 16px;border-bottom:1px solid #e4ddd0}
#wdx .tabs button{border:1px solid #d8cfbf;background:#fff;color:#1d2a3a;opacity:1;border-radius:16px;padding:5px 11px;cursor:pointer}
#wdx .tabs button.on{background:#1d2a3a;color:#fff;border-color:#1d2a3a}
#wdx .main{flex:1;display:grid;grid-template-columns:1.25fr 1fr;min-height:0}
#wdx .mapw{position:relative;border-right:1px solid #e4ddd0;background:#dfe9ef}
#wdx svg{width:100%;height:100%;display:block}
#wdx .list{overflow:auto;padding:6px 0}
#wdx .it{padding:8px 16px;border-bottom:1px solid #eee6d8;cursor:pointer}
#wdx .it:hover,#wdx .it.on{background:#f1eadc}
#wdx .it b{display:block}
#wdx .it small{color:#6b6253}
#wdx .det{padding:12px 16px}
#wdx .det h3{margin:.2em 0}
#wdx .badge{display:inline-block;background:#ffe9a8;border:1px solid #e7c95a;border-radius:10px;padding:1px 8px;font-size:12px;font-weight:600}
#wdx .lk a{display:inline-block;margin:3px 8px 3px 0}
#wdx .x{border:0;background:none;font-size:22px;cursor:pointer;line-height:1}
#wdx .st{padding:16px;color:#6b6253}
#wdx .lic{font-size:12px;color:#6b6253;margin-top:8px}
@media(max-width:760px){#wdx .main{grid-template-columns:1fr;grid-template-rows:38% 62%}#wdx .mapw{border-right:0;border-bottom:1px solid #e4ddd0}#wdx-btn{bottom:76px;left:10px;width:46px;height:46px;padding:0;border-radius:50%!important;font-size:0;overflow:hidden}#wdx-btn::before{content:"🌐";font-size:22px;line-height:46px}}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

const btn=document.createElement("button");btn.id="wdx-btn";btn.type="button";btn.textContent="🌐 Enciclopedie aperte";btn.title="Esplora migliaia di eventi e personaggi da Wikidata e Wikipedia (da verificare)";
document.body.appendChild(btn);
const ov=document.createElement("div");ov.id="wdx";ov.hidden=true;ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Enciclopedie aperte");
ov.innerHTML=`<div class="bx">
<header><h2>🌐 Enciclopedie aperte</h2>
<label>Anno <input id="wdx-y" type="number" style="width:90px"></label>
<label>± <select id="wdx-w"><option>10</option><option selected>25</option><option>50</option><option>100</option><option>250</option></select> anni</label>
<button id="wdx-go" type="button">Cerca</button>
<button class="x" id="wdx-x" type="button" aria-label="Chiudi">×</button></header>
<div class="warn">🟡 <b>DA VERIFICARE</b> — questi dati arrivano direttamente da Wikidata (una sola fonte) e non sono ancora stati controllati dalla redazione. Le schede verificate con due fonti sono quelle dell'Atlante. Con «Proponi per la verifica» puoi segnalarci quali controllare per prime.</div>
<div class="tabs" id="wdx-t"></div>
<div class="main"><div class="mapw"><svg id="wdx-m" viewBox="0 0 960 480" preserveAspectRatio="xMidYMid meet"></svg></div>
<div class="list" id="wdx-l"><div class="st">Scegli una categoria e premi «Cerca».</div></div></div></div>`;
document.body.appendChild(ov);
const $=s=>ov.querySelector(s);
let cur="bat",rows=[],sel=null,proj=null;
$("#wdx-t").innerHTML=Object.entries(CAT).map(([k,c])=>`<button type="button" data-k="${k}" class="${k===cur?"on":""}">${c.ic} ${c.n}</button>`).join("");

function drawBase(){
 const svg=d3.select($("#wdx-m"));svg.selectAll("*").remove();
 proj=d3.geo.equirectangular().scale(153).translate([480,240]);
 const path=d3.geo.path().projection(proj);
 svg.append("path").datum(d3.geo.graticule()).attr("d",path).attr("fill","none").attr("stroke","#c5d3dc").attr("stroke-width",.5);
 try{const topo=window.Datamap&&Datamap.prototype.worldTopo;if(topo){svg.append("path").datum(topojson.feature(topo,topo.objects.world)).attr("d",path).attr("fill","#efe8d8").attr("stroke","#bfb39c").attr("stroke-width",.5)}}catch(e){}
 svg.append("g").attr("id","wdx-pts");
}
function drawPts(){
 const g=d3.select($("#wdx-m")).select("#wdx-pts");g.selectAll("*").remove();
 rows.forEach((r,i)=>{if(r.la==null)return;const p=proj([r.lo,r.la]);
  g.append("circle").attr("cx",p[0]).attr("cy",p[1]).attr("r",sel===i?7:4.5).attr("fill",sel===i?"#c0392b":"#d39b1d").attr("stroke","#fff").attr("stroke-width",1).style("cursor","pointer")
   .on("click",()=>pick(i)).append("title").text(r.n)});
}
function list(){
 const L=$("#wdx-l");
 if(!rows.length){L.innerHTML=`<div class="st">Nessun risultato in questo intervallo. Prova ad allargare gli anni.</div>`;return}
 L.innerHTML=`<div class="st" style="padding:6px 16px">${rows.length} risultati, ordinati per notorietà (numero di voci Wikipedia collegate). ${rows.filter(r=>r.la==null).length} senza coordinate non compaiono sulla mappa.</div>`+
 rows.map((r,i)=>`<div class="it${sel===i?" on":""}" data-i="${i}"><b>${esc(r.n)}</b><small>${r.y!=null?fy(r.y)+" · ":""}${esc(r.ds)}</small></div>`).join("");
}
function go(){
 const y=+$("#wdx-y").value||0,w=+$("#wdx-w").value;
 $("#wdx-l").innerHTML=`<div class="st">Sto interrogando Wikidata…</div>`;sel=null;rows=[];drawPts();
 query(cur,y-w,y+w+1).then(r=>{rows=r;list();drawPts()}).catch(e=>{$("#wdx-l").innerHTML=`<div class="st">Wikidata non ha risposto in tempo (${esc(e.message||e)}). Riprova con un intervallo più stretto.</div>`});
}
function pick(i){
 sel=i;const r=rows[i];drawPts();
 const L=$("#wdx-l");const qs=encodeURIComponent(r.n);
 L.innerHTML=`<div class="det"><button type="button" id="wdx-bk">← Torna all'elenco</button>
 <h3>${esc(r.n)}</h3><span class="badge">🟡 DA VERIFICARE · fonte unica: Wikidata</span>
 <p>${r.y!=null?"<b>"+fy(r.y)+"</b> · ":""}${esc(r.ds)}</p>
 <div id="wdx-sum"><i>Carico il riassunto da Wikipedia…</i></div>
 <p class="lk"><b>Fonti aperte:</b><br><a href="https://www.wikidata.org/wiki/${r.id}" target="_blank" rel="noopener">Wikidata ${r.id}</a><span id="wdx-wl"></span></p>
 <p class="lk"><b>Approfondisci (link esterni):</b><br>
 <a href="https://www.treccani.it/enciclopedia/ricerca/${qs}/" target="_blank" rel="noopener">Treccani</a>
 <a href="https://www.britannica.com/search?query=${qs}" target="_blank" rel="noopener">Britannica</a>
 <a href="https://www.worldhistory.org/search/?q=${qs}" target="_blank" rel="noopener">World History Encyclopedia</a>
 ${r.y!=null&&r.y<700?`<a href="https://pleiades.stoa.org/search?SearchableText=${qs}" target="_blank" rel="noopener">Pleiades</a>`:""} ${r.la!=null?`<a href="https://www.openstreetmap.org/?mlat=${r.la}&mlon=${r.lo}#map=8/${r.la}/${r.lo}" target="_blank" rel="noopener">OpenStreetMap</a>`:""}</p>
 <p><button type="button" id="wdx-pr">✍️ Proponi per la verifica</button> <span id="wdx-prm"></span></p></div>`;
 $("#wdx-bk").onclick=()=>{list()};
 $("#wdx-pr").onclick=()=>{
  $("#wdx-pr").disabled=true;
  fetch("/api/contributo",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({mondo:"Atlante",frase:r.n+(r.y!=null?" ("+fy(r.y)+")":""),correzione:"Proposta di nuova scheda da Wikidata: "+r.n+" – "+(r.ds||"")+". Da verificare con una seconda fonte.",fonte:"https://www.wikidata.org/wiki/"+r.id,lingua:LANG()})})
   .then(x=>{$("#wdx-prm").textContent=x.ok?"Grazie, l'abbiamo ricevuta.":"Non riuscito, riprova più tardi.";if(!x.ok)$("#wdx-pr").disabled=false})
   .catch(()=>{$("#wdx-prm").textContent="Non riuscito, riprova più tardi.";$("#wdx-pr").disabled=false});
 };
 wikiLinks(r.id).then(o=>{
  const L1=LANG(),L2=L1==="it"?"en":"it";
  $("#wdx-wl")&&($("#wdx-wl").innerHTML=[L1,L2].filter(l=>o[l]).map(l=>` <a href="${esc(o[l])}" target="_blank" rel="noopener">Wikipedia ${l.toUpperCase()}</a>`).join(""));
  const u=o[L1]||o[L2];
  return wikiSummary(u).then(s=>{const el=$("#wdx-sum");if(!el)return;
   if(!s||!s.extract){el.innerHTML="<i>Nessun riassunto disponibile su Wikipedia.</i>";return}
   el.innerHTML=`<p>${esc(s.extract)}</p><div class="lic">Testo da <a href="${esc(u)}" target="_blank" rel="noopener">Wikipedia</a> (autori: vedi cronologia della voce), licenza <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.it" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Non verificato dalla redazione.</div>`});
 });
}
function open(){
 ov.hidden=false;try{const S=window.__ATL&&window.__ATL.S;if(S&&!$("#wdx-y").value)$("#wdx-y").value=S.y}catch(e){}
 if(!$("#wdx-y").value)$("#wdx-y").value=1500;
 if(!proj)drawBase();
}
btn.onclick=open;
$("#wdx-x").onclick=()=>{ov.hidden=true};
ov.addEventListener("click",e=>{if(e.target===ov)ov.hidden=true;const t=e.target.closest("[data-k]");if(t){cur=t.dataset.k;ov.querySelectorAll("[data-k]").forEach(b=>b.classList.toggle("on",b===t));go()}const it=e.target.closest("[data-i]");if(it)pick(+it.dataset.i)});
$("#wdx-go").onclick=go;
$("#wdx-y").addEventListener("keydown",e=>{if(e.key==="Enter")go()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!ov.hidden)ov.hidden=true});
window.__WDX={open,query};
})();
