/* Museo: ogni pezzo si apre a tutto schermo, e da li' si va ai fatti, alle lezioni e agli altri pezzi.
   Pezzi: oggetti 3D, manoscritti e fotografie (__MU) piu' i reperti gia' citati nelle schede (__PVE). */
(function(){
"use strict";
var U=window.__MU,A=window.__ATL,F=window.__FEED,S=document.getElementById("musei");if(!U||!A||!F||!S||window.__MZ)return;
var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var fy=function(y){return y<0?(-y).toLocaleString("it-IT",{useGrouping:-y>9999})+" a.C.":String(y)},by={};A.E.forEach(function(e){if(!e.hid)by[e.n]=e});
var nz=function(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim()};
/* legami: 1 = il museo collega il pezzo a quel fatto; frase = accostamento dell'Atlante */
var IND="Gli inizi dell'Islam, di cui il Corano \u00e8 il libro sacro.";
var LG={
"Modulo di comando dell'Apollo 11 \u00abColumbia\u00bb":[["Apollo 11",1],["Sputnik","Dodici anni prima comincia la corsa allo spazio."],["Gagarin, primo uomo nello spazio","Otto anni prima, il primo volo di un uomo."]],
"Il Wright Flyer del 1903":[["Volo dei fratelli Wright",1],["Lindbergh attraversa l'Atlantico","Ventiquattro anni dopo, da solo oltre l'oceano."]],
"Lo scrittoio portatile di Thomas Jefferson":[["Dichiarazione d'indipendenza",1],["La Dichiarazione dei diritti dell'uomo e del cittadino","Tredici anni dopo, in Francia."]],
"Il tasto telegrafico Morse-Vail":[["Telegrafo di Morse",1],["\u00abLO\u00bb, il primo messaggio della rete","Centoventicinque anni dopo, un altro primo messaggio."]],
"Vaso rituale per il vino (gong) con maschere taotie":[["Dinastia Shang",1]],
"Contenitore rituale per il vino (fangyi) con maschere, serpenti e uccelli":[["Dinastia Shang","I Zhou continuano l'arte dei bronzi rituali degli Shang."]],
"Il \u00abBuddha cosmico\u00bb con i Regni del desiderio sulla veste":[["Il primo discorso del Buddha","L'insegnamento che la statua mette in scena, circa mille anni dopo."],["Ashoka, imperatore buddhista","Il sovrano che aiut\u00f2 il buddhismo a diffondersi."]],
"Maschera dal vivo di Abraham Lincoln":[["Abolizione negli Stati Uniti","Lo stampo fu preso nel 1865, l'anno dell'abolizione della schiavit\u00f9."],["Battaglia di Gettysburg","Due anni prima, nella guerra civile."]],
"Bell X-1":[["Volo dei fratelli Wright","Il primo volo a motore, poco pi\u00f9 di quarant'anni prima."],["Gagarin, primo uomo nello spazio","Quindici anni dopo, oltre l'atmosfera."]],
"Mammut lanoso (Mammuthus primigenius)":[["Zhokhov, slitte nell'alto Artico","La vita nell'Artico quando i mammut erano quasi scomparsi."]],
"Vangelo di Tommaso, frammento greco (P.Oxy. IV 654)":[["Editto di Milano","Dopo questo frammento, i cristiani ottengono la libert\u00e0 di culto."],["Il Concilio di Nicea","I vescovi cercano una dottrina comune."]],
"Lettera privata in latino e arabo":[["Sbarco di Tariq: inizia al-Andalus","Negli stessi secoli il mondo latino e quello arabo si incontrano."]],
"I Vangeli di Thorney":[["San Benedetto fonda Montecassino","Thorney era un'abbazia benedettina."]],
"Liber Scivias di Ildegarda di Bingen":[["San Benedetto fonda Montecassino","Ildegarda era una monaca benedettina."]],
"Salterio quadruplo (ebraico-latino, greco-latino)":[["Universit\u00e0 di Bologna","Nello stesso secolo crescono le prime universit\u00e0."]],
"Disegni cinesi di piante con i loro nomi":[["Il Systema Naturae di Linneo","Qualche decennio dopo, in Europa si cerca un nome per ogni pianta."]],
"Versetti del Corano con traduzione in bugis":[["Pescatori di Makassar in Australia","Partivano dalla stessa isola, Sulawesi."],["Egira",IND]],
"Corano dall'isola di Madura":[["Il principe Diponegoro e la guerra di Giava","Madura \u00e8 accanto a Giava, e il secolo \u00e8 lo stesso."],["Egira",IND]],
"Corano dal Daghestan":[["Egira",IND]],
"Fridtjof Nansen e l'equipaggio del Fram":[["Amundsen al Polo Sud",1],["Nansen e Johansen a 86\u00b014\u2032 nord","Quindici anni prima, partiti dalla stessa nave."]],
"Il cantiere del Canale di Panama":[["Canale di Panama",1],["Canale di Suez","Un altro taglio tra due mari, nel 1869."]],
"Soldati serbi curati per l'influenza spagnola":[["Prima guerra mondiale","La guerra \u00e8 finita da tre mesi, l'epidemia no."]],
"Rotterdam dopo il bombardamento tedesco":[["Seconda guerra mondiale",1],["Churchill diventa primo ministro","Nello stesso maggio del 1940."],["Il diario di Anna Frank","Nei Paesi Bassi occupati."]],
"Sukarno e Hatta in conferenza stampa":[["Indipendenza dell'Indonesia",1],["Conferenza di Bandung","Dieci anni dopo, Sukarno ospita i Paesi da poco indipendenti."]],
"Sukarno all'aeroporto di Maguwo dopo l'arresto":[["Indipendenza dell'Indonesia","Gli olandesi provano a riprendersi il Paese."],["Conferenza di Bandung","Sette anni dopo, Sukarno ospita i Paesi da poco indipendenti."]],
"Martin Luther King all'aeroporto di Schiphol":[["La marcia su Washington","Un anno prima."],["Il boicottaggio degli autobus di Montgomery","Nove anni prima."]]};
var TB={"3d":["Oggetto 3D",U.O3],ms:["Manoscritto",U.MS],ph:["Fotografia",U.PH]},P=[],EV={};
function lega(p,n,t){if(!by[n])return;p.l.push([n,t]);(EV[n]=EV[n]||[]).push([p,t])}
Object.keys(TB).forEach(function(k){TB[k][1].forEach(function(x,i){var p={k:k+i,tab:k,i:i,t:x.t,d:x.d,y:x.y,inst:x.inst,th:x.th||x.img,tp:TB[k][0],l:[]};(LG[x.t]||(x.ev?[[x.ev,1]]:[])).forEach(function(l){lega(p,l[0],l[1])});P.push(p)})});
var V=window.__PVE||{};Object.keys(V).forEach(function(n){var e=by[n];if(!e)return;(V[n].ob||[]).forEach(function(o,i){if(/^(Nessun|Studio pubblicato)/.test(o[1]))return;
 var p={k:"re"+e.id+"."+i,tab:"re",t:o[0],inst:o[1],num:o[2],luogo:o[3],u:o[4],g:o[5]==="y"?"y":"g",nt:o[6],y:e.y,d:fy(e.y),tp:/UNESCO/.test(o[1])?"Luogo originale":"Reperto",ev:n,l:[]};lega(p,n,1);P.push(p)})});
var BK={};P.forEach(function(p){BK[p.k]=p});
var RE=P.filter(function(p){return p.tab==="re"}).sort(function(a,b){return a.y-b.y});
var ER=[["Tutti",-1e9,1e9],["Antichit\u00e0",-1e9,475],["Medioevo",476,1491],["Et\u00e0 moderna",1492,1788],["Ottocento",1789,1913],["Dal 1914",1914,1e9]];

var css=`
#musei .mugrid{display:block!important}
#musei .mulist{max-height:none!important;overflow:visible!important;padding:0!important;grid-template-columns:repeat(auto-fill,minmax(155px,1fr));gap:12px!important}
#musei .mulist .musrch{grid-column:1/-1}
#musei .mulist .muit{display:flex!important;flex-direction:column;align-items:stretch;gap:0;padding:0!important;border:0!important;border-radius:20px!important;background:#1c1c1e!important;overflow:hidden;text-align:left;color:#f5f5f7!important}
#musei .mulist .muit img{width:100%!important;height:auto!important;aspect-ratio:1/1;object-fit:cover;border-radius:0!important;background:#26262a;display:block}
#musei .mulist .muit span{display:block;padding:12px 14px 14px}#musei .mulist .muit b{display:block;font-size:16px;line-height:1.25;color:#f5f5f7}#musei .mulist .muit small{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin-top:5px;font-size:14px;line-height:1.35;color:#a1a1a6}
#musei #muview{border:0!important;background:none!important;padding:0!important;min-height:0!important;margin:0 0 14px}
#musei .mutabs{flex-wrap:nowrap!important;overflow-x:auto;scrollbar-width:none;margin:0 -2px 16px!important;padding:2px}#musei .mutabs::-webkit-scrollbar{display:none}#musei .mutabs button{flex:0 0 auto;white-space:nowrap;min-height:44px!important}
#mzre[hidden],#mz[hidden]{display:none!important}
.mz-in{width:100%;min-height:48px;box-sizing:border-box;border:0;border-radius:14px;background:#1c1c1e;color:#f5f5f7;padding:0 16px;font:400 17px Inter,system-ui,sans-serif;margin:0 0 12px}
.mz-er{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 0 14px}.mz-er::-webkit-scrollbar{display:none}
html .mz-er button{flex:0 0 auto;min-height:44px;border:1px solid #3a3a3c!important;border-radius:99px!important;background:none!important;color:#f5f5f7!important;padding:0 16px!important;font:500 15px Inter,system-ui,sans-serif!important;cursor:pointer}
html .mz-er button[aria-pressed=true]{background:#f5f5f7!important;color:#000!important;border-color:#f5f5f7!important}
.mz-l{display:grid;gap:8px}
html .mz-r{display:flex!important;align-items:center;gap:14px;width:100%;min-height:68px;box-sizing:border-box;padding:10px 14px!important;border:0!important;border-radius:16px!important;background:#1c1c1e!important;color:#f5f5f7!important;text-align:left!important;font:600 16px/1.3 Inter,system-ui,sans-serif!important;cursor:pointer;text-shadow:none!important}
html .mz-r:hover{background:#2c2c2e!important}
.mz-r img,.mz-r>i{flex:0 0 56px;width:56px;height:56px;border-radius:12px;object-fit:cover;background:#26262a;display:grid;place-items:center;font-style:normal;color:#ffcf7a}.mz-r>i svg{width:26px;height:26px}
.mz-r span{min-width:0;flex:1}.mz-r small{display:block;margin-top:3px;font-weight:400;font-size:14px;line-height:1.35;color:#a1a1a6}
html .mz-more{display:block;width:100%;min-height:50px;margin:12px 0 0;border:0!important;border-radius:99px!important;background:#2c2c2e!important;color:#f5f5f7!important;font:600 16px Inter,system-ui,sans-serif!important;cursor:pointer}
.mz-n{margin:10px 0 0!important;font-size:14px!important;line-height:1.45!important;color:#98989d!important;text-align:left}
.mz-b{margin:22px 0 0}html .mz-b h3.mz-h{margin:0 0 10px!important;font:650 20px/1.25 Inter,system-ui,sans-serif!important;letter-spacing:-.01em!important;color:#f5f5f7!important;text-align:left!important}
#mz{position:fixed;inset:0;z-index:100;overflow-y:auto;overscroll-behavior:contain;background:#000;color:#f5f5f7;font-family:Inter,system-ui,sans-serif;text-align:left}
#mz h2:focus{outline:none!important}#mz :focus-visible{outline:2px solid #2997ff;outline-offset:2px}
#mz .mz-top{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:8px;padding:max(8px,env(safe-area-inset-top)) 10px 8px;background:rgba(0,0,0,.86);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
#mz .mz-top button{min-height:44px;border:0;background:none;color:#64a8ff;font:500 17px Inter,system-ui,sans-serif;padding:0 10px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:70vw}
#mz .mz-top span{margin-left:auto}#mz .mz-top .q{flex:0 0 44px;width:44px;height:44px;border-radius:50%;background:#1d1d1f;color:#f5f5f7;padding:0;font-size:22px}#mz .mz-top .q:disabled{opacity:.3}
#mz .mz-c{max-width:820px;margin:0 auto;padding:4px 20px calc(40px + env(safe-area-inset-bottom));box-sizing:border-box}
#mz .mz-k{margin:10px 0 4px;font-size:15px;font-weight:600;color:#ffcf7a}
html #mz h2{margin:0 0 6px!important;font:700 clamp(26px,6.4vw,40px)/1.12 Inter,system-ui,sans-serif!important;letter-spacing:-.03em;color:#f5f5f7;text-align:left;text-wrap:balance}
#mz .mz-s{margin:0 0 16px;font-size:16px;line-height:1.4;color:#a1a1a6}
#mz .muview{border:0!important;padding:0!important;background:none!important;min-height:0!important}
#mz .muview .mustage{height:min(52vh,520px)!important;border-radius:22px!important;background:#111114!important}
#mz .muview>h3,#mz .muview p:has([data-muev]){display:none!important}
#mz .muview small{color:#a1a1a6;font-size:14px}#mz .muview a,#mz .mz-d a{color:#64a8ff}
#mz .muview .mubad{display:table;margin:14px 0 8px;padding:0;border:0;background:none!important;color:#d2d2d7!important;font-size:15px;font-weight:600}
#mz dl.muprov,#mz dl.mz-d{display:grid;grid-template-columns:minmax(96px,auto) 1fr;gap:10px 16px;margin:16px 0 0;padding:16px;border-radius:18px;background:#141416;font-size:15px;line-height:1.4}
#mz dl dt{margin:0;color:#98989d;font-weight:400}#mz dl dd{margin:0;color:#f5f5f7;overflow-wrap:anywhere}
#mz .munote,#mz .mz-nt{margin:14px 0 0;padding:14px 16px;border:0;border-radius:18px;background:#141416;color:#d2d2d7;font-size:16px;line-height:1.5}
#mz .mupg button{width:44px;height:44px;border:0;border-radius:50%;background:#2c2c2e;color:#fff}
#mz figure{margin:0}#mz figure img{display:block;width:100%;max-height:46vh;object-fit:cover;object-position:center 30%;border-radius:22px;background:#1c1c1e}#mz figcaption{margin:8px 0 0;font-size:13px;line-height:1.45;color:#98989d}#mz figcaption a{color:#64a8ff}
html #mz .mz-3d{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:2;min-height:50px;padding:0 24px!important;border:0!important;border-radius:99px!important;background:#0071e3!important;color:#fff!important;font:600 17px Inter,system-ui,sans-serif!important;white-space:nowrap;cursor:pointer}
#mz a.mz-go{display:flex;align-items:center;justify-content:center;min-height:52px;margin:16px 0 0;padding:0 20px;border-radius:99px;background:#0071e3;color:#fff;font-weight:600;font-size:17px;text-decoration:none;text-align:center}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var IC={Reperto:'<path d="M9 3h6M10 3v3c-3 1.500-5 4-5 7 0 3.500 2.500 6 5 7h4c2.500-1 5-3.500 5-7 0-3-2-5.500-5-7V3M9 21h6M6 11h12"/>',"Luogo originale":'<path d="M3 21h18M5 21V10M19 21V10M9.500 21V10M14.500 21V10M2.500 10h19L12 3z"/>'},ic=function(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IC[p.tp]||IC.Reperto)+'</svg>'};
function riga(p,s){return '<button type="button" class="mz-r" style="border-radius:16px!important" data-mz="'+esc(p.k)+'">'+(p.th?'<img alt="" loading="lazy" src="'+esc(p.th)+'">':'<i>'+ic(p)+'</i>')+'<span>'+esc(p.t)+'<small>'+(s||esc(p.tp)+" \u00b7 "+esc(p.inst))+'</small></span></button>'}

/* ---- pagina Musei ---- */
var tb=S.querySelector(".mutabs"),ul=S.querySelector("#mulist"),vw=S.querySelector("#muview"),gr=S.querySelector(".mugrid"),RB=document.createElement("div");RB.id="mzre";RB.hidden=true;gr.after(RB);gr.insertBefore(vw,ul);
var b0=document.createElement("button");b0.type="button";b0.className="tw";b0.setAttribute("role","tab");b0.setAttribute("aria-selected","false");b0.dataset.mzt="re";b0.textContent="Reperti delle schede";tb.insertBefore(b0,tb.children[1]||null);
var R={q:"",e:0,n:24};
function reperti(){var z=ER[R.e],q=nz(R.q).split(" ").filter(Boolean),L=RE.filter(function(p){if(p.y<z[1]||p.y>z[2])return false;var x=nz(p.t+" "+p.inst+" "+p.ev);return q.every(function(w){return x.indexOf(w)>=0})});
 RB.querySelector(".mz-o").innerHTML=(L.length?'<div class="mz-l">'+L.slice(0,R.n).map(function(p){return riga(p,esc(p.d)+" \u00b7 "+esc(p.inst)+"<br>"+esc(p.ev))}).join("")+'</div>':'<p class="mz-n">Nessun reperto con queste parole.</p>')+(L.length>R.n?'<button type="button" class="mz-more">Mostra altri ('+(L.length-R.n)+')</button>':"");
 [].forEach.call(RB.querySelectorAll(".mz-er button"),function(b,i){b.setAttribute("aria-pressed",String(i===R.e))})}
function tabRe(on){RB.hidden=!on;gr.hidden=on;gr.style.setProperty("display",on?"none":"block","important");b0.classList.toggle("on",on);b0.setAttribute("aria-selected",String(on));if(on){[].forEach.call(tb.querySelectorAll("[data-mu]"),function(x){x.classList.remove("on");x.setAttribute("aria-selected","false")});
 if(!RB.firstChild){RB.innerHTML='<p class="mz-n" style="margin:0 0 14px!important">'+RE.length+' reperti e luoghi originali citati nelle schede. L\u2019oggetto \u00e8 nel museo indicato: da qui apri la sua pagina ufficiale e il fatto che racconta.</p><input class="mz-in" type="search" placeholder="Cerca un oggetto, un museo, un fatto" aria-label="Cerca tra i reperti"><div class="mz-er">'+ER.map(function(z,i){return '<button type="button" data-e="'+i+'">'+z[0]+'</button>'}).join("")+'</div><div class="mz-o"></div>';RB.querySelector("input").addEventListener("input",function(){R.q=this.value;R.n=24;reperti()})}reperti()}}
S.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b===b0)return tabRe(true);if(b.dataset.mu)return tabRe(false);if(b.dataset.e!=null&&RB.contains(b)){R.e=+b.dataset.e;R.n=24;return reperti()}if(b.matches(".mz-more")){R.n+=40;reperti()}});

/* ---- pezzo a tutto schermo ---- */
var O=document.createElement("div");O.id="mz";O.hidden=true;O.setAttribute("role","dialog");O.setAttribute("aria-modal","true");O.setAttribute("aria-label","Pezzo del museo");document.body.appendChild(O);
var cur=null,da=null,back=null,LV=["el","me","su","un"];
function lezioni(p){var N=p.l.map(function(l){return l[0]}),o=[];if(!window.__SCUOLA)return o;__SCUOLA.L.forEach(function(l){l.c.forEach(function(c){c.a.forEach(function(t){var k=t.e.filter(function(n){return N.indexOf(n)>=0});if(k.length)o.push([t.e.indexOf(N[0])>=0?0:1,t,l])})})});o.sort(function(a,b){return a[0]-b[0]});var s={};return o.filter(function(x){if(s[x[2].k])return false;s[x[2].k]=1;return true}).sort(function(a,b){return LV.indexOf(a[2].k)-LV.indexOf(b[2].k)})}
function vicini(p){return P.filter(function(q){return q!==p&&q.t!==p.t&&(q.tab!=="re"||q.g==="g")}).sort(function(a,b){return Math.abs(a.y-p.y)-Math.abs(b.y-p.y)}).slice(0,3)}
function serie(p){return p.tab==="re"?RE:P.filter(function(q){return q.tab===p.tab})}
function legami(p){var L=lezioni(p),h="",v=vicini(p);
 if(p.l.length)h+='<section class="mz-b"><h3 class="mz-h">Il fatto che racconta</h3><div class="mz-l">'+p.l.map(function(l){var e=by[l[0]],m=F.img&&F.img(l[0]);return '<button type="button" class="mz-r" data-ev="'+e.id+'">'+(m?'<img alt="" loading="lazy" src="'+esc(F.SF(m.f,320))+'">':'<i>'+fy(e.y)+'</i>')+'<span>'+esc(e.n)+'<small>'+fy(e.y)+(l[1]===1?"":" \u00b7 "+esc(l[1]))+'</small></span></button>'}).join("")+'</div>'+(p.l.some(function(l){return l[1]!==1})?'<p class="mz-n">Le righe con una frase sono accostamenti dell\u2019Atlante, per capire il periodo: non sono scritti nella scheda del museo.</p>':"")+'</section>';
 if(L.length)h+='<section class="mz-b"><h3 class="mz-h">A scuola</h3><div class="mz-l">'+L.map(function(x){return '<button type="button" class="mz-r" data-le="'+x[1].k+'"><span>'+esc(x[1].t)+'<small>'+esc(x[2].n)+" \u00b7 "+esc(x[1].m)+" \u00b7 "+x[1].e.length+' tappe</small></span></button>'}).join("")+'</div></section>';
 return h+'<section class="mz-b"><h3 class="mz-h">Altri pezzi della stessa epoca</h3><div class="mz-l">'+v.map(function(q){return riga(q,esc(q.d)+" \u00b7 "+esc(q.inst))}).join("")+'</div></section>'}
function scheda(p){casa();cur=p;var Z=serie(p),i=Z.indexOf(p),re=p.tab==="re";
 O.innerHTML='<div class="mz-top"><button type="button" data-a="x">\u2039 '+(da!=null&&A.E[da]?esc("Torna a: "+A.E[da].n):"Indietro")+'</button><span></span><button type="button" class="q" data-a="p" aria-label="Pezzo precedente"'+(i>0?"":" disabled")+'>\u2039</button><button type="button" class="q" data-a="n" aria-label="Pezzo successivo"'+(i>=0&&i<Z.length-1?"":" disabled")+'>\u203a</button></div><div class="mz-c"><p class="mz-k">'+esc(p.tp)+(re?"":" \u00b7 "+esc(p.d))+'</p><h2 tabindex="-1">'+esc(p.t)+'</h2><p class="mz-s">'+esc(p.inst)+'</p><div class="mz-v"></div><div class="mz-g"></div></div>';
 var v=O.querySelector(".mz-v");
 if(re){var m=F.img&&F.img(p.ev);v.innerHTML=(m?'<figure><img alt="'+esc(m.c)+'" src="'+esc(F.SF(m.f,800))+'" onerror="this.parentNode.remove()"><figcaption>Immagine della scheda \u00ab'+esc(p.ev)+'\u00bb: '+esc(m.c)+'. <a href="'+F.FP(m.f)+'" target="_blank" rel="noopener">'+esc(m.a)+" \u00b7 "+esc(m.l)+'</a></figcaption></figure>':"")+
  (p.nt?'<p class="mz-nt">'+esc(p.nt)+'</p>':"")+'<dl class="mz-d">'+[["Dove si trova",p.inst],["Inventario",p.num&&p.num!=="\u2014"?p.num:""],["Provenienza",p.luogo],["Certezza",p.g==="y"?"\ud83d\udfe1 Da leggere con cautela":"\ud83d\udfe2 Documentato"]].filter(function(r){return r[1]}).map(function(r){return '<dt>'+r[0]+'</dt><dd>'+esc(r[1])+'</dd>'}).join("")+'</dl>'+(p.u?'<a class="mz-go" href="'+esc(p.u)+'" target="_blank" rel="noopener">Apri la pagina ufficiale \u2197</a>':"")}
 else{if(vw.parentNode===gr&&!p.live)HT=vw.innerHTML;v.appendChild(vw);if(!p.live){var t=tb.querySelector('[data-mu="'+p.tab+'"]');if(t&&!t.classList.contains("on"))t.click();U.show(p.i);var fr=vw.querySelector("iframe");if(fr){var sg=fr.parentNode,src=fr.getAttribute("src"),ti=fr.title;fr.remove();sg.innerHTML='<img alt="'+esc(p.t)+'" src="'+esc(p.th)+'"><button type="button" class="mz-3d">Gira l\u2019oggetto in 3D</button>';sg.querySelector("button").onclick=function(){var f=document.createElement("iframe");f.title=ti;f.allow="fullscreen; xr-spatial-tracking";f.src=src;this.textContent="Carico il modello\u2026";this.disabled=true;var b=this;f.onload=function(){setTimeout(function(){b.remove()},1500)};f.style.cssText="position:absolute;inset:0";sg.appendChild(f);sg.appendChild(b)}}}}
 O.querySelector(".mz-g").innerHTML=p.live?"":legami(p);O.scrollTop=0;var h=O.querySelector("h2");h.focus({preventScroll:true})}
var HT=null;function casa(){if(vw.parentNode!==gr){vw.innerHTML=HT||"";gr.insertBefore(vw,ul)}}
var SY=0;function via(){O.hidden=true;casa();document.documentElement.style.overflow="";var y=SY,pz=location.hash;[30,200].forEach(function(t){setTimeout(function(){if(O.hidden&&location.hash===pz&&document.documentElement.classList.contains("fd-sec"))scrollTo(0,y)},t)});cur=null;[].forEach.call(ul.querySelectorAll(".on"),function(x){x.classList.remove("on")});if(back&&back.isConnected)back.focus({preventScroll:true})}
function chiudi(f){var d=da;da=null;if(!f&&d!=null)f=function(){A.openModal(d)};via();if(history.state&&history.state.mz){history.back();if(f)setTimeout(f,160)}else if(f)f()}
function apri(k,ev){var p=typeof k==="string"?BK[k]:k;if(!p)return;if(O.hidden){back=document.activeElement;da=ev==null?null:ev;SY=scrollY;O.hidden=false;document.documentElement.style.overflow="hidden";try{history.pushState(Object.assign({},history.state,{mz:1}),"")}catch(x){}}scheda(p)}
/* prima degli altri ascoltatori: chiudere il pezzo non deve chiudere la lezione o la pagina sotto */
addEventListener("popstate",function(e){if(O.hidden){if(via.t&&Date.now()-via.t<400){e.stopImmediatePropagation()}via.t=0;return}var d=da;da=null;via();e.stopImmediatePropagation();if(d!=null)setTimeout(function(){A.openModal(d)},60)},true);
var hb=history.back.bind(history);chiudi=(function(c){return function(f){if(history.state&&history.state.mz)via.t=Date.now();return c(f)}})(chiudi);
O.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var d=b.dataset;
 if(d.a==="x")return chiudi();if(d.a==="p"||d.a==="n"){var Z=serie(cur);return scheda(Z[Z.indexOf(cur)+(d.a==="n"?1:-1)]||cur)}
 if(d.ev!=null)return chiudi(function(){A.openModal(+d.ev)});
 if(d.le)return chiudi(function(){if(window.__LEZ&&document.documentElement.classList.contains("lz-on")){var x=document.querySelector('#lz [data-a="x"]');x&&x.click();setTimeout(function(){F.sec("scuola",{keep:1});__SCUOLA.open(d.le)},200);return}F.sec("scuola",{keep:1});__SCUOLA.open(d.le)})});
document.addEventListener("keydown",function(e){if(O.hidden)return;if(e.key==="Escape"){e.stopImmediatePropagation();e.preventDefault();chiudi()}else if(e.key==="Tab"){var f=[].filter.call(O.querySelectorAll("button:not(:disabled),a,iframe"),function(x){return x.offsetParent}),a=document.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}}},true);
/* un solo ascoltatore per tutti i pulsanti che portano a un pezzo */
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-mz]");if(t){e.preventDefault();e.stopPropagation();var k=t.dataset.mz,id=t.dataset.da;if(O.contains(t))return scheda(BK[k]);if(id!=null&&window.__CV)return __CV.modale(function(){apri(k,+id)});return apri(k)}
 var m=e.target.closest&&e.target.closest("#mulist [data-mi]");if(m){e.preventDefault();e.stopPropagation();var tb1=tb.querySelector("[data-mu].on"),tk=tb1?tb1.dataset.mu:"3d",i=+m.dataset.mi,p=BK[tk+i];if(p)return apri(p);
  /* foto trovate in Europeana: non sono nostre schede, quindi niente legami */
  p={k:"live",live:1,tab:"ph",i:i,t:m.querySelector("b").textContent,d:"",inst:m.querySelector("small").textContent,tp:"Archivio aperto Europeana",y:0,l:[]};apri(p);U.show(i)}},true);

/* ---- collegamenti dalle altre parti dell'Atlante ---- */
function di(n){return(EV[n]||[]).slice().sort(function(a,b){return(b[1]===1)-(a[1]===1)||(a[0].tab==="re")-(b[0].tab==="re")})}
function blocco(L,ti,da){return L.length?'<section class="mz-b"><h3 class="mz-h">'+ti+'</h3><div class="mz-l">'+L.map(function(x){var r=riga(x[0],(x[1]===1?"":esc(x[1])+"<br>")+esc(x[0].tp)+" \u00b7 "+esc(x[0].inst));return da==null?r:r.replace("data-mz=",'data-da="'+da+'" data-mz=')}).join("")+'</div></section>':""}
window.__MZ={fermo:function(){return !O.hidden||!!(via.t&&Date.now()-via.t<400)},apri:apri,chiudi:chiudi,P:P,di:di,scheda:function(e){return blocco(di(e.n).slice(0,3),"Da vedere nel museo",e.id)},
 scuola:function(N,n){var s={},o=[];N.forEach(function(x){di(x).forEach(function(z){if(!s[z[0].k]&&(z[1]===1||z[0].tab!=="re")&&z[0].g!=="y"){s[z[0].k]=1;o.push(z)}})});o.sort(function(a,b){return(b[1]===1)-(a[1]===1)||(a[0].tab==="re")-(b[0].tab==="re")});return blocco(o.slice(0,n||4).sort(function(a,b){return a[0].y-b[0].y}),"Da vedere nel museo")}};
if(window.__SCUOLA&&__SCUOLA.redraw)__SCUOLA.redraw();
})();
