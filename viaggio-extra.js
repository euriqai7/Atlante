/* Viaggio temporale — funzioni comuni a tutti i mondi:
   visita guidata con voce, quiz sui bollini, enciclopedia, ieri e oggi, foto, proponi una correzione.
   Usa solo i dati già certificati del mondo (NPC, fonti S, bollini B): non aggiunge fatti nuovi. */
(function(){
"use strict";
const QL=new URLSearchParams(location.search).get("lang");try{if(QL)localStorage.setItem("vt-lang",QL)}catch(e){}
const EN=(QL||(function(){try{return localStorage.getItem("vt-lang")}catch(e){return ""}})()||"").startsWith("en");
const T=(it,en)=>EN&&en?en:it;
if(EN&&!window.__VTEN){const e=document.createElement("script");e.src="viaggio-en.js?v=2";document.head.appendChild(e)}
function wait(){ if(window.__VT&&window.__VTMETA) init(); else setTimeout(wait,300); }
wait();
{const cs=document.createElement("script");cs.src="cultura.js?v=1";cs.defer=true;document.head.appendChild(cs)}
{const pn=document.createElement("script");pn.src="ponte.js?v=3";document.head.appendChild(pn)}

function init(){
const V=window.__VT, M=window.__VTMETA;
const tr=s=>(EN&&window.__VTEN&&window.__VTEN[s])||s;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const BL={g:T("🟢 DOCUMENTATO","🟢 DOCUMENTED"),y:T("🟡 RICOSTRUITO","🟡 RECONSTRUCTED"),r:T("🔴 NON DIMOSTRATO","🔴 NOT PROVEN"),m:T("🎭 INVENTATO","🎭 INVENTED")};
const srcs=keys=>(keys||[]).filter(k=>V.S[k]).map(k=>`<a href="${esc(V.S[k][1])}" target="_blank" rel="noopener">${esc(V.S[k][0])}</a>`).join(" · ");
const line=l=>`<div class="vx-l"><span class="vx-b ${l[0]}">${BL[l[0]]||l[0]}</span> ${esc(tr(l[1]))}${l[2]&&l[2].length?`<div class="vx-s">${T("Fonti","Sources")}: ${srcs(l[2])}</div>`:""}</div>`;
const nm=n=>esc(tr(n.n));
const store={get:(k,d)=>{try{const v=localStorage.getItem("vt-"+M.id+"-"+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem("vt-"+M.id+"-"+k,JSON.stringify(v))}catch(e){}}};

/* tutte le frasi del mondo, con chi le dice */
const ALL=[];
for(const n of V.NPC){const seen=new Set();for(const k in n.T){const N=n.T[k];if(!N||!N.L)continue;for(const l of N.L){if(seen.has(l[1]))continue;seen.add(l[1]);ALL.push({n,l,k})}}}
const isLegend=l=>/^(Verde|Giallo|Rosso|Viola)\s*:/.test(l[1]);

/* ---------- stile ---------- */
const st=document.createElement("style");
st.textContent=`

#vx-bar{position:fixed;left:8px;top:64px;display:flex;flex-direction:column;gap:6px;z-index:30}
#vx-bar button{background:rgba(17,18,20,.88);color:#ece6d8;border:1px solid rgba(216,180,106,.35);border-radius:12px;padding:8px 10px;font:600 13px system-ui,sans-serif;cursor:pointer;text-align:left;min-height:38px}
#vx-bar button:hover{border-color:#d8b46a}
#vx{position:fixed;inset:auto 0 0 0;margin:auto;bottom:12px;width:min(780px,96vw);max-height:72vh;overflow:auto;z-index:40;display:none;
 background:linear-gradient(160deg,#17181c,#0f1012);color:#ece6d8;border:1px solid rgba(216,180,106,.3);border-top:2px solid #d8b46a;border-radius:10px;padding:14px 16px;box-shadow:0 30px 60px -20px #000;font:15px/1.5 system-ui,sans-serif}
#vx h3{margin:0 0 6px;padding-right:28px;font:700 18px Georgia,serif;color:#f6f1e7}
#vx .vx-k{color:#a9a294;font-size:13px;margin-bottom:8px}
#vx .vx-x{position:absolute;right:10px;top:8px;background:none;border:0;color:#ece6d8;font-size:22px;cursor:pointer}
#vx .vx-l{margin:7px 0}
#vx .vx-b{display:inline-block;font:700 11px system-ui;padding:2px 7px;border-radius:999px;margin-right:4px;color:#111}
#vx .vx-b.g{background:#3fbf7f}#vx .vx-b.y{background:#e9c04b}#vx .vx-b.r{background:#e0566a}#vx .vx-b.m{background:#b48cf0}
#vx .vx-s{font-size:12px;color:#a9a294;margin-top:2px}#vx a{color:#d8b46a}
#vx .vx-o{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
#vx .vx-o button{background:#222428;color:#ece6d8;border:1px solid rgba(216,180,106,.35);border-radius:10px;padding:8px 12px;cursor:pointer;font:600 14px system-ui}
#vx .vx-o button.ok{background:#1f4a33;border-color:#3fbf7f}#vx .vx-o button.no{background:#4a1f26;border-color:#e0566a}
#vx input,#vx textarea{width:100%;box-sizing:border-box;background:#0c0d0f;color:#ece6d8;border:1px solid rgba(216,180,106,.3);border-radius:8px;padding:8px;font:14px system-ui;margin:4px 0 8px}
#vx .vx-p{height:4px;background:#2a2b2f;border-radius:4px;margin:6px 0 10px}#vx .vx-p i{display:block;height:4px;background:#d8b46a;border-radius:4px}
#vx iframe{width:100%;height:240px;border:1px solid rgba(216,180,106,.3);border-radius:8px}
#vx .vx-h{font:700 13px system-ui;color:#d8b46a;margin:12px 0 2px;text-transform:uppercase;letter-spacing:.04em}
@media (max-width:700px){#top{flex-wrap:nowrap!important;overflow-x:auto;pointer-events:auto;scrollbar-width:none;padding:6px 8px}#top::-webkit-scrollbar{display:none}#top .chip,#top .btn{white-space:nowrap;flex:0 0 auto;font-size:12px}#top .btn{padding:6px 9px;min-height:34px}#top .sp{display:none}#banner{top:52px!important;font-size:11.5px!important;max-width:92vw}#banner.vx-hide{display:none!important}#vx-bar{top:150px;left:auto;right:6px}#vx-bar button{padding:6px 8px;font-size:12px;min-height:36px}#vx-bar button span{display:none}#vx{max-height:64vh;bottom:6px}}
`;
document.head.appendChild(st);
/* ---------- aspetto futuristico, come nell'Atlante: vetro, neon, tutto galleggia ---------- */
(function(){
 const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const fl=document.createElement("link");fl.rel="stylesheet";fl.href="fonts/fonts.css";document.head.appendChild(fl);
 const f=document.createElement("style");f.id="vx-futuro";
 f.textContent=`
 :root{--neo1:#4de8ff;--neo2:#a77bff}
 #vx-bar button,#top button,#top a,#bmenu,#bparla,#bsnd,#bsrc,#tbtn,#reset,#trun{background:rgba(14,22,38,.55)!important;color:#e9fbff!important;border:1px solid rgba(77,232,255,.45)!important;border-radius:14px!important;
  backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 0 0 1px rgba(167,123,255,.15) inset,0 0 16px rgba(77,232,255,.15);font-family:"Space Grotesk",system-ui,sans-serif!important;transition:box-shadow .25s,border-color .25s}
 #vx-bar button:hover,#top button:hover,#bparla:hover{border-color:var(--neo1)!important;box-shadow:0 0 0 1px rgba(77,232,255,.5) inset,0 0 24px rgba(77,232,255,.45)}
 #banner,#dlg,#quest,#toast,#drawer,#prompt,#help{background:rgba(10,16,30,.72)!important;border:1px solid rgba(77,232,255,.38)!important;border-radius:18px!important;
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 18px 44px -16px rgba(0,0,0,.8),0 0 26px -6px rgba(77,232,255,.3)!important;color:#eaf6ff}
 #dlg h3,#quest h3,#vx h3,#pname{font-family:"Space Grotesk",system-ui,sans-serif!important;color:#bff6ff;text-shadow:0 0 12px rgba(77,232,255,.45)}
 #top{font-family:"Orbitron",system-ui,sans-serif}
 #top b,#top strong{color:var(--neo1);text-shadow:0 0 10px rgba(77,232,255,.6)}
 #knob{background:radial-gradient(circle at 35% 30%,#fff,var(--neo1) 45%,#1a3a66)!important;box-shadow:0 0 18px var(--neo1)!important}
 #joy{border-color:rgba(77,232,255,.5)!important;box-shadow:0 0 20px rgba(77,232,255,.25) inset}
 .vxf{animation:vxf-bob var(--fd,7s) ease-in-out var(--fdl,0s) infinite alternate;will-change:translate}
 .vxf:hover,.vxf:focus-within{animation-play-state:paused}
 @keyframes vxf-bob{0%{translate:0 0}50%{translate:var(--fx,0px) calc(var(--fa,3px)*-1)}100%{translate:calc(var(--fx,0px)*-1) var(--fa,3px)}}
 #overlay .card{background:rgba(8,14,28,.78)!important;border:1px solid rgba(77,232,255,.35)!important;border-radius:22px!important;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 0 40px -10px rgba(77,232,255,.35)!important}
 #overlay h1,#overlay h2,#overlay h3{font-family:"Space Grotesk",system-ui,sans-serif!important;background:linear-gradient(100deg,#fff,#bff6ff 40%,var(--neo1) 70%,var(--neo2));-webkit-background-clip:text;background-clip:text;color:transparent}
 #overlay .era,#overlay .mcard{background:rgba(14,22,38,.6)!important;border:1px solid rgba(77,232,255,.28)!important;border-radius:16px!important;color:#e9fbff!important;transition:box-shadow .25s,border-color .25s}
 #overlay .era.on,#overlay .mcard.on,#overlay .era:hover,#overlay .mcard:hover{border-color:var(--neo1)!important;box-shadow:0 0 0 1px rgba(77,232,255,.5) inset,0 0 22px rgba(77,232,255,.4)!important}
 #overlay .go{background:linear-gradient(120deg,rgba(77,232,255,.85),rgba(167,123,255,.85))!important;color:#06101f!important;border:0!important;border-radius:16px!important;box-shadow:0 0 26px rgba(77,232,255,.55)!important;font-family:"Space Grotesk",system-ui,sans-serif!important;font-weight:700}
 #overlay input,#overlay select{background:rgba(14,22,38,.7)!important;color:#e9fbff!important;border:1px solid rgba(77,232,255,.35)!important;border-radius:10px!important}
 body.vx-ov #vx-bar,body.vx-dl #vx-bar{display:none}body.vx-dl :is(#joy,#trun),body:has(#vx[style*="block"]) :is(#joy,#trun){display:none!important}
 @media (prefers-reduced-motion:reduce){.vxf{animation:none}}`;
 document.head.appendChild(f);
 /* la barra degli strumenti compare solo dentro il mondo, non sulla schermata iniziale */
 const ov=document.getElementById("overlay");
 const chk=()=>document.body.classList.toggle("vx-ov",!!ov&&getComputedStyle(ov).display!=="none");
 chk();if(ov)new MutationObserver(chk).observe(ov,{attributes:true,attributeFilter:["style","class","hidden"]});
 if(RM)return;
 const rnd=(a,b)=>a+Math.random()*(b-a);
 const done=new WeakSet();
 function apply(){
  document.querySelectorAll("#vx-bar button,#top button,#top a,#banner,#quest,#dlg,#toast,#bparla,#bmenu,#bsnd,#bsrc,#tbtn,#overlay .era,#overlay .mcard,#overlay .go").forEach(e=>{
   if(done.has(e))return;done.add(e);
   const big=e.id==="dlg"||e.id==="quest";
   e.style.setProperty("--fd",rnd(5.5,9.5).toFixed(1)+"s");e.style.setProperty("--fdl",(-rnd(0,8)).toFixed(1)+"s");
   e.style.setProperty("--fa",(big?rnd(1.5,2.5):rnd(2.5,4.5)).toFixed(1)+"px");e.style.setProperty("--fx",(big?0:rnd(-1.5,1.5)).toFixed(1)+"px");
   e.classList.add("vxf")});
 }
 apply();setTimeout(apply,1500);setTimeout(apply,5000);
})();
if(matchMedia("(max-width:700px)").matches){const bn=document.getElementById("banner");if(bn){setTimeout(()=>bn.classList.add("vx-hide"),9000);bn.addEventListener("click",()=>bn.classList.add("vx-hide"))}}

/* ---------- pannello ---------- */
const box=document.createElement("div");box.id="vx";document.body.appendChild(box);
function show(html){speechSynthesis&&speechSynthesis.cancel();box.innerHTML=`<button class="vx-x" aria-label="${T("Chiudi","Close")}">×</button>`+html;box.style.display="block";box.querySelector(".vx-x").onclick=close;box.scrollTop=0}
function close(){box.style.display="none";try{speechSynthesis.cancel()}catch(e){};tourOn=false}
["keydown","keyup"].forEach(ev=>box.addEventListener(ev,e=>e.stopPropagation()));

/* ---------- barra ---------- */
const bar=document.createElement("div");bar.id="vx-bar";
const BTN=[["🧭",T("Nell'Atlante","In the Atlas"),atl],["🎧",T("Visita guidata","Guided tour"),tour],["📝",T("Quiz","Quiz"),quiz],["📖",T("Enciclopedia","Encyclopedia"),enc],["🗺️",T("Ieri e oggi","Then and now"),oggi],["📸",T("Foto","Photo"),foto],["✍️",T("Correggi","Suggest a fix"),correggi],["🌐",EN?"Italiano":"English",()=>{try{localStorage.setItem("vt-lang",EN?"it":"en")}catch(e){};const u=new URL(location.href);u.searchParams.set("lang",EN?"it":"en");location.href=u.toString()}]];
for(const [i,t,f] of BTN){const b=document.createElement("button");b.innerHTML=`${i} <span>${t}</span>`;b.title=t;b.onclick=f;bar.appendChild(b)}
document.body.appendChild(bar);

/* ---------- ponte con l'enciclopedia ---------- */
/* testi e fonti delle schede arrivano da ponte.js, generato dall'Atlante */
const PN=()=>window.__PONTE,pw=()=>PN().W[M.id],ptit=x=>EN?PN().EV[x[0]].n2:x[0];
function atl(){if(!PN())return;const w=pw(),L=w.l.map((x,i)=>({x,i,y:PN().EV[x[0]].y})).sort((a,b)=>a.y-b.y);let qui=w.y==null;
 const row=o=>`<button class="pn-r" data-i="${o.i}"><b>${PN().anno(o.y,EN)}</b><span>${esc(ptit(o.x))}</span></button>`;
 const sei=()=>`<div class="pn-q"><b>${PN().anno(w.y,EN)}</b><span>${T("Tu sei qui","You are here")}</span></div>`;
 let h="";for(const o of L){if(!qui&&w.q==null&&o.y>w.y){h+=sei();qui=true}h+=row(o);if(o.i===w.q){h+=sei();qui=true}}if(!qui)h+=sei();
 show(`<h3>🧭 ${T("Nell'Atlante","In the Atlas")} · ${esc(T(w.n,w.en))}</h3><div class="vx-k">${w.y==null?T("Una scoperta che aiuta a capire questi tempi. La data è quella del ritrovamento.","A discovery that helps us understand these times. The date is that of the find."):T("Che cosa è successo prima e dopo questo momento. Tocca una scheda per leggerla.","What happened before and after this moment. Tap a card to read it.")}</div><div class="pn-l">${h}</div><div class="vx-o">${M.id==="africa"?`<a href="./#/sezione/origini"><button>${T("Tutte le origini dell'uomo","All human origins")}</button></a>`:""}<a href="./#/sezione/arti"><button>${T("Musica, danza e arti nella storia","Music, dance and the arts")}</button></a><a href="./#/portale"><button>${T("Apri l'Atlante","Open the Atlas")}</button></a></div>`);
 box.querySelectorAll(".pn-r").forEach(b=>b.onclick=()=>sch(+b.dataset.i))}
function sch(i){const x=pw().l[i],e=PN().EV[x[0]];
 show(`<div class="vx-k">${PN().anno(e.y,EN)}</div><h3>${esc(ptit(x))}</h3><p>${esc(EN?e.d2:e.d)}</p><p class="vx-s">${T("In questo mondo","In this world")}: ${esc(EN?x[2]:x[1])}</p><div class="vx-s">${T("Fonti","Sources")}: ${e.s.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(" · ")}</div><div class="vx-o"><a href="./?scheda=${encodeURIComponent(x[0])}&da=${M.id}"><button class="ok">${T("Apri la scheda completa","Open the full card")}</button></a><button data-a="l">${T("Prima e dopo","Before and after")}</button></div>`);
 box.querySelector('[data-a="l"]').onclick=atl}
{const s=document.createElement("style");s.textContent=".pn-l{display:grid;gap:6px;margin:10px 0}.pn-r,.pn-q{display:grid;grid-template-columns:92px 1fr;gap:12px;align-items:center;width:100%;min-height:46px;padding:9px 14px;border:0;border-radius:12px;background:rgba(77,232,255,.09);color:inherit;font:500 15px/1.35 Inter,system-ui,sans-serif;text-align:left}.pn-r{cursor:pointer}.pn-r:hover,.pn-r:focus-visible{background:rgba(77,232,255,.24)}.pn-l b{color:#4de8ff;font-variant-numeric:tabular-nums}.pn-q{background:#ffcf7a;color:#000}.pn-q b{color:#000}.pn-d{margin:12px 0 0;padding:10px 0 0;border-top:1px solid rgba(77,232,255,.28)}.pn-d p{margin:0 0 7px;font-size:14px;color:#c9d6e2}.pn-d button{margin:0 7px 7px 0;min-height:42px;padding:8px 14px;border:0;border-radius:99px;background:#0071e3;color:#fff;font:600 14px/1.2 Inter,system-ui,sans-serif;cursor:pointer}";document.head.appendChild(s)}
/* sotto ogni dialogo: le schede che riguardano quel personaggio */
{const dl=document.getElementById("dlg");const agg=()=>{if(!PN()||!dl||dl.querySelector(".pn-d"))return;const h=dl.querySelector("h3");if(!h)return;const t=h.textContent.trim(),n=V.NPC.find(n=>n.n===t||tr(n.n)===t),l=n&&pw().p[n.id];if(!l)return;
 const d=document.createElement("div");d.className="pn-d";d.innerHTML=`<p>${T("Approfondisci nell'enciclopedia","Read more in the encyclopedia")}</p>`+l.map(i=>`<button type="button" data-i="${i}">${esc(ptit(pw().l[i]))}</button>`).join("");
 d.querySelectorAll("button").forEach(b=>b.onclick=()=>{window.__closeDlg&&window.__closeDlg();sch(+b.dataset.i)});const f=dl.querySelector("form");f?dl.insertBefore(d,f):dl.appendChild(d)};
 if(dl){new MutationObserver(agg).observe(dl,{childList:true});new MutationObserver(()=>document.body.classList.toggle("vx-dl",getComputedStyle(dl).display!=="none")).observe(dl,{attributes:true,attributeFilter:["style"]})}}

/* ---------- voce ---------- */
let voiceOn=store.get("voce",true),tourOn=false;
function say(list){try{speechSynthesis.cancel();if(!voiceOn||!window.speechSynthesis)return;const lang=EN?"en":"it";const vs=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().startsWith(lang));
 for(const [b,txt] of list){const pre={y:T("Ricostruzione. ","Reconstruction. "),r:T("Ipotesi non dimostrata. ","Not proven. "),m:T("Invenzione. ","Invented. ")}[b]||"";const u=new SpeechSynthesisUtterance(pre+txt);u.lang=EN?"en-GB":"it-IT";if(vs[0])u.voice=vs[0];u.rate=1;speechSynthesis.speak(u)}}catch(e){}}

/* ---------- 1. visita guidata ---------- */
const stops=V.NPC.filter(n=>!n.onlyMode);
let si=0;
function goTo(n){try{const t=V.talkers.find(t=>t.n===n);const p=V.player.position;const tp=t&&t.g?t.g.position:{x:n.pos[0],y:p.y,z:n.pos[1]};
 const a=Math.atan2(p.x-tp.x,p.z-tp.z),d=4.5;p.x=tp.x+Math.sin(a)*d;p.z=tp.z+Math.cos(a)*d;p.y=tp.y;V.player.rotation.y=Math.atan2(tp.x-p.x,tp.z-p.z)}catch(e){}}
function tour(){si=0;tourOn=true;stop()}
function stop(){const n=stops[si];if(!n){return}goTo(n);
 const ls=[];const N0=n.T[n.start];if(N0)ls.push(...N0.L);for(const k in n.T){if(k===n.start||k==="quest")continue;for(const l of n.T[k].L||[])if(!isLegend(l)&&!ls.includes(l))ls.push(l)}
 const sel=ls.filter(l=>!isLegend(l)).slice(0,7);
 show(`<h3>🎧 ${T("Visita guidata","Guided tour")} · ${esc(M.mondo)}</h3><div class="vx-k">${T("Tappa","Stop")} ${si+1} ${T("di","of")} ${stops.length} — <b>${nm(n)}</b> · ${esc(tr(n.k||""))}</div><div class="vx-p"><i style="width:${(si+1)/stops.length*100}%"></i></div>${sel.map(line).join("")}
 <div class="vx-o">${si>0?`<button data-a="prev">◀ ${T("Indietro","Back")}</button>`:""}<button data-a="voice">${voiceOn?"🔊 "+T("Voce attiva","Voice on"):"🔈 "+T("Voce spenta","Voice off")}</button>${si<stops.length-1?`<button data-a="next">${T("Tappa successiva","Next stop")} ▶</button>`:`<button data-a="quiz">📝 ${T("Fine: fai il quiz","Done: take the quiz")}</button>`}<button data-a="talk">💬 ${T("Parla con","Talk to")} ${nm(n)}</button></div>`);
 box.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==="prev"){si--;stop()}else if(a==="next"){si++;stop()}else if(a==="quiz")quiz();else if(a==="talk"){close();const t=V.talkers.find(t=>t.n===n);if(t&&V.talk)V.talk(t)}else if(a==="voice"){voiceOn=!voiceOn;store.set("voce",voiceOn);if(!voiceOn)speechSynthesis.cancel();stop()}});
 say([[ "g",tr(n.n)],...sel.map(l=>[l[0],tr(l[1])])]);
}

/* ---------- quiz sui bollini ---------- */
let Q=[],qi=0,score=0;
function quiz(){const pool=ALL.filter(x=>!isLegend(x.l)&&x.l[1].length>25);const by={};for(const x of pool)(by[x.l[0]]=by[x.l[0]]||[]).push(x);
 const pick=[];const sh=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]);
 for(const k of ["g","y","r","m"])if(by[k]&&by[k].length)pick.push(sh(by[k])[0]);
 for(const x of sh(pool))if(pick.length<7&&!pick.includes(x))pick.push(x);
 Q=sh(pick);qi=0;score=0;ask()}
function ask(){const q=Q[qi];if(!q){const best=Math.max(store.get("quiz",0),score);store.set("quiz",best);
  show(`<h3>📝 ${T("Risultato","Result")}: ${score} / ${Q.length}</h3><div class="vx-k">${T("Record personale","Personal best")}: ${best} / ${Q.length}</div><p>${T("Il quiz mette alla prova la cosa più importante: distinguere un fatto documentato da una ricostruzione, da un'ipotesi o da un'invenzione.","The quiz tests the most important skill: telling a documented fact from a reconstruction, a hypothesis or an invention.")}</p><div class="vx-o"><button data-a="again">↻ ${T("Rifai il quiz","Try again")}</button><button data-a="enc">📖 ${T("Apri l'enciclopedia","Open the encyclopedia")}</button></div>`);
  box.querySelector('[data-a="again"]').onclick=quiz;box.querySelector('[data-a="enc"]').onclick=enc;return}
 show(`<h3>📝 ${T("Quiz","Quiz")} · ${T("domanda","question")} ${qi+1} ${T("di","of")} ${Q.length}</h3><div class="vx-k">${T("Che bollino ha questa frase?","Which badge does this sentence have?")} — ${T("la dice","said by")} <b>${nm(q.n)}</b></div><div class="vx-p"><i style="width:${qi/Q.length*100}%"></i></div><p style="font-size:17px">«${esc(tr(q.l[1]))}»</p>
 <div class="vx-o">${["g","y","r","m"].map(k=>`<button data-k="${k}">${BL[k]}</button>`).join("")}</div><div id="vx-why"></div>`);
 box.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{if(box.dataset.done==="1")return;box.dataset.done="1";const ok=b.dataset.k===q.l[0];if(ok)score++;b.classList.add(ok?"ok":"no");box.querySelector(`[data-k="${q.l[0]}"]`).classList.add("ok");
  const why={g:T("È documentata: la sostengono almeno due fonti.","It is documented: at least two sources support it."),y:T("È una ricostruzione plausibile, non un fatto attestato.","It is a plausible reconstruction, not an attested fact."),r:T("È un'ipotesi o una tradizione senza prove sufficienti.","It is a hypothesis or tradition without enough evidence."),m:T("È inventata per l'esperienza, e il gioco lo dichiara.","It is invented for the experience, and the game says so.")}[q.l[0]];
  box.querySelector("#vx-why").innerHTML=`<p><b>${ok?T("Giusto!","Correct!"):T("Non proprio.","Not quite.")}</b> ${why}</p>${q.l[2]&&q.l[2].length?`<div class="vx-s">${T("Fonti","Sources")}: ${srcs(q.l[2])}</div>`:""}<div class="vx-o"><button data-a="n">${qi<Q.length-1?T("Avanti","Next")+" ▶":T("Vedi il risultato","See result")}</button></div>`;
  box.querySelector('[data-a="n"]').onclick=()=>{box.dataset.done="";qi++;ask()}});
 box.dataset.done="";}

/* ---------- enciclopedia ---------- */
function enc(){const groups=[["g",T("Che cosa sappiamo (documentato)","What we know (documented)")],["r",T("Che cosa non sappiamo (non dimostrato)","What we don't know (not proven)")],["y",T("Che cosa è ricostruito","What is reconstructed")]];
 const body=q=>groups.map(([k,t])=>{const xs=ALL.filter(x=>x.l[0]===k&&!isLegend(x.l)&&(!q||(tr(x.l[1])+" "+tr(x.n.n)).toLowerCase().includes(q)));if(!xs.length)return"";
  return `<div class="vx-h">${t} · ${xs.length}</div>`+xs.map(x=>`<div class="vx-l">${esc(tr(x.l[1]))} <span class="vx-s">— ${nm(x.n)}</span>${x.l[2]&&x.l[2].length?`<div class="vx-s">${T("Fonti","Sources")}: ${srcs(x.l[2])}</div>`:""}</div>`).join("")}).join("")
  +`<div class="vx-h">${T("Tutte le fonti di questo mondo","All sources for this world")} · ${Object.keys(V.S).length}</div>`+Object.keys(V.S).map(k=>`<div class="vx-s">• <a href="${esc(V.S[k][1])}" target="_blank" rel="noopener">${esc(V.S[k][0])}</a></div>`).join("");
 show(`<h3>📖 ${T("Enciclopedia","Encyclopedia")} · ${esc(M.mondo)}</h3><div class="vx-k">${T("Tutto ciò che i personaggi dicono, ordinato per grado di certezza.","Everything the characters say, sorted by how certain it is.")}</div><input id="vx-q" placeholder="${T("Cerca: un nome, un luogo, un oggetto…","Search: a name, a place, an object…")}"><div id="vx-eb">${body("")}</div>`);
 box.querySelector("#vx-q").oninput=e=>{box.querySelector("#vx-eb").innerHTML=body(e.target.value.trim().toLowerCase())}}

/* ---------- ieri e oggi ---------- */
function oggi(){const d=.012;const bb=[M.lon-d*1.6,M.lat-d,M.lon+d*1.6,M.lat+d].join(",");
 show(`<h3>🗺️ ${T("Ieri e oggi","Then and now")}</h3><div class="vx-k">${esc(M.mondo)} → ${T("oggi","today")}: <b>${esc(M.luogo)}</b></div>${M.nota?`<p>${esc(T(M.nota,M.notaEn))}</p>`:""}
 <iframe loading="lazy" title="OpenStreetMap" src="https://www.openstreetmap.org/export/embed.html?bbox=${bb}&layer=mapnik&marker=${M.lat},${M.lon}"></iframe>
 <div class="vx-s">${T("Mappa","Map")} © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">${T("contributori di OpenStreetMap","OpenStreetMap contributors")}</a></div>
 <div class="vx-o"><a href="https://www.openstreetmap.org/?mlat=${M.lat}&mlon=${M.lon}#map=16/${M.lat}/${M.lon}" target="_blank" rel="noopener"><button>🗺️ ${T("Apri la mappa di oggi","Open today's map")}</button></a><a href="${esc(M.wiki)}" target="_blank" rel="noopener"><button>📚 ${T("Che cosa resta oggi","What remains today")}</button></a><button data-a="geo">📍 ${T("Sono sul posto?","Am I on site?")}</button></div><div id="vx-geo"></div>`);
 box.querySelector('[data-a="geo"]').onclick=()=>{const o=box.querySelector("#vx-geo");if(!navigator.geolocation){o.textContent=T("Il tuo dispositivo non condivide la posizione.","Your device does not share location.");return}
  o.textContent=T("Chiedo la posizione al dispositivo (resta sul tuo telefono, non viene inviata)…","Asking your device for its location (it stays on your phone, it is not sent)…");
  navigator.geolocation.getCurrentPosition(p=>{const R=6371,la1=p.coords.latitude*Math.PI/180,la2=M.lat*Math.PI/180,dl=(M.lon-p.coords.longitude)*Math.PI/180;const km=R*Math.acos(Math.min(1,Math.sin(la1)*Math.sin(la2)+Math.cos(la1)*Math.cos(la2)*Math.cos(dl)));
   o.innerHTML=km<1.5?`<p><b>${T("Sei sul posto!","You are on site!")}</b> ${T("Chiudi questo pannello e guarda il mondo ricostruito: poi alza gli occhi e confrontalo con quello che vedi oggi.","Close this panel and look at the reconstructed world, then look up and compare it with what you see today.")}</p>`:`<p>${T("Sei a circa","You are about")} ${km<100?km.toFixed(1):Math.round(km)} km ${T("dal luogo.","from the site.")}</p>`},()=>{o.textContent=T("Posizione non disponibile.","Location not available.")},{timeout:10000})}}

/* ---------- foto ---------- */
function foto(){try{V.R.render(V.scene,V.cam);const src=V.R.domElement;const c=document.createElement("canvas");c.width=src.width;c.height=src.height;const x=c.getContext("2d");x.drawImage(src,0,0);
 const h=Math.max(28,Math.round(c.height*.05));x.fillStyle="rgba(0,0,0,.6)";x.fillRect(0,c.height-h,c.width,h);x.fillStyle="#f6f1e7";x.font=`600 ${Math.round(h*.45)}px system-ui,sans-serif`;x.textBaseline="middle";
 x.fillText(T("Ricostruzione 3D, non una fotografia","3D reconstruction, not a photograph")+" · "+M.mondo+" · Atlante sincronico del mondo",Math.round(h*.4),c.height-h/2);
 c.toBlob(async b=>{const f=new File([b],`viaggio-${M.id}.jpg`,{type:"image/jpeg"});
  const canSh=!!(navigator.canShare&&navigator.canShare({files:[f]}));
  const u=URL.createObjectURL(b);show(`<h3>📸 ${T("Foto del viaggio","Travel photo")}</h3><div class="vx-k">${T("È una ricostruzione 3D, non una fotografia: la scritta in basso lo dichiara.","It is a 3D reconstruction, not a photograph: the caption at the bottom says so.")}</div><img src="${u}" style="width:100%;border-radius:8px"><div class="vx-o"><a href="${u}" download="viaggio-${M.id}.jpg"><button>⬇ ${T("Scarica","Download")}</button></a>${canSh?`<button data-a="share">↗ ${T("Condividi","Share")}</button>`:""}</div>`);
  const sb=box.querySelector('[data-a="share"]');if(sb)sb.onclick=()=>navigator.share({files:[f],title:M.mondo}).catch(()=>{})},"image/jpeg",.9)}catch(e){V.toast&&V.toast(T("Foto non disponibile su questo dispositivo","Photo not available on this device"))}}

/* ---------- proponi una correzione ---------- */
function correggi(){show(`<h3>✍️ ${T("Proponi una correzione","Suggest a correction")}</h3><div class="vx-k">${T("Hai trovato un errore o hai una fonte migliore? Ogni proposta viene letta e verificata prima di entrare nel gioco. Non serve lasciare dati personali.","Found a mistake or have a better source? Every suggestion is read and checked before it goes into the game. No personal data needed.")}</div>
 <label>${T("Quale frase o argomento?","Which sentence or topic?")}<textarea id="vx-c1" rows="2" maxlength="600"></textarea></label>
 <label>${T("Che cosa andrebbe corretto?","What should be corrected?")}<textarea id="vx-c2" rows="3" maxlength="1500"></textarea></label>
 <label>${T("Fonte (indirizzo web o riferimento bibliografico)","Source (web address or bibliographic reference)")}<input id="vx-c3" maxlength="500"></label>
 <div class="vx-o"><button data-a="send">${T("Invia la proposta","Send suggestion")}</button></div><div id="vx-cr" class="vx-s"></div>`);
 box.querySelector('[data-a="send"]').onclick=async()=>{const a=box.querySelector("#vx-c1").value.trim(),b=box.querySelector("#vx-c2").value.trim(),s=box.querySelector("#vx-c3").value.trim(),o=box.querySelector("#vx-cr");
  if(!b||!s){o.textContent=T("Scrivi la correzione e indica una fonte: senza fonte non possiamo verificarla.","Write the correction and give a source: without a source we cannot check it.");return}
  o.textContent=T("Invio…","Sending…");
  try{const r=await fetch("/api/contributo",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({mondo:M.mondo,frase:a,correzione:b,fonte:s,lingua:EN?"en":"it"})});
   o.textContent=r.ok?T("Grazie! La proposta è arrivata e sarà verificata.","Thank you! Your suggestion arrived and will be checked."):(r.status===429?T("Troppe proposte in poco tempo: riprova più tardi.","Too many suggestions in a short time: try again later."):T("Invio non riuscito. Riprova più tardi.","Sending failed. Try again later."))}
  catch(e){o.textContent=T("Invio non riuscito: in questa versione dell'app le proposte non si possono inviare.","Sending failed: suggestions cannot be sent from this version of the app.")}}}
}
})();
