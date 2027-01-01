/* La scheda di un evento in ordine: prima fatto, mondo, perché e fonti; il resto sta in "Approfondisci", in gruppi chiusi.
   Non cambia i contenuti: sposta quello che gli altri file hanno già scritto dentro #mdb. */
(function(){"use strict";
var B=document.getElementById("mdb"),M=document.getElementById("md");if(!B||!M)return;
var G=[["mappa","Mappa e luogo","Dove, in quale Stato, quanta gente"],["foto","Foto, reperti e documenti","Immagini libere e prove originali"],["legami","Collegamenti nel tempo","Prima, dopo e nello stesso momento"],["vita","La vita di tutti i giorni","Come si viveva allora"],["fonti","Controllo delle fonti","Data, archivi e bibliografia"],["strum","Altri strumenti","Griglia, Street View, inglese"]];
var mk=function(t,c,h){var x=document.createElement(t);x.className=c;if(h!=null)x.innerHTML=h;return x};
function dove(x){var s=x.querySelector("summary"),t=s?s.textContent:"";
 if(x.matches(".vita"))return"vita";if(x.matches(".cert")||/^Fonte e approfondimento/.test(t))return"fonti";
 if(x.matches(".mdmedd,.pvd"))return"foto";if(x.matches(".con,.ogbox")||/^(Nello stesso momento|Stesso tema|Protagonisti)/.test(t))return"legami";
 if(/^Imperi e rotte/.test(t))return"mappa";return"foto"}
function ordina(){var m=B.querySelector(".mdmain"),sec=B.querySelector(".mdsec"),d=B.querySelector(".mdd");
 if(!m||!sec||!d||!document.getElementById("mdpv")||B.querySelector(".sg"))return;
 var big=M.classList.contains("mdbig"),q=[].slice.call(m.querySelectorAll(".tr-q")),acts=m.querySelector(".mdacts"),cert=sec.querySelector(".cert"),el={};
 /* etichette in alto: continente e tema, senza ripetizioni */
 [].forEach.call(B.querySelectorAll(".mdtags>span"),function(s,i){if(i===1){var n=s.lastChild,p=n&&n.nodeType===3?n.data.split(" \u00b7 "):[];if(p[1])n.data=p[1]}else if(i>1&&/^Eventi |^Svolte |Fact-check/.test(s.textContent.replace(/^[^A-Za-z]+/,""))||s.matches(".fcb"))s.hidden=true});
 /* tre azioni sotto il fatto; sui massacri niente "Immergiti" in evidenza */
 var fast=mk("div","sc-f");if(acts){["[data-say]","#mdglobe","#mdimm"].forEach(function(k){if(k==="#mdimm"&&/Violenze di massa/.test(B.querySelector(".mdtags").textContent))return;var b=acts.querySelector(k);if(b)fast.appendChild(b)});var cg=B.querySelector('[data-cn="globe"]');if(cg){var cb=mk("button","sc-cx","Connessioni");cb.type="button";cb.dataset.cnx="";cb.dataset.cid=cg.dataset.cid;cb.setAttribute("aria-label","Mappa delle connessioni di questo fatto");var mg=fast.querySelector("#mdglobe");fast.insertBefore(cb,mg?mg.nextSibling:null);if(window.__DM&&__DM.pesa(+cg.dataset.cid)>0&&!/Violenze di massa/.test(B.querySelector(".mdtags").textContent)){var dc=mk("button","sc-cx","Togli questo fatto");dc.type="button";dc.dataset.domino=cg.dataset.cid;dc.setAttribute("aria-label","Effetto domino: togli questo fatto dalla storia");fast.insertBefore(dc,cb.nextSibling)}}[].forEach.call(acts.querySelectorAll(".edtag,[data-ed]"),function(b){fast.appendChild(b)})}
 var dopo=d.nextElementSibling;while(dopo&&dopo.matches(".mdsrc"))dopo=dopo.nextElementSibling;if(fast.children.length)m.insertBefore(fast,dopo);
 /* fatto che non e' finito: porta alla situazione di oggi */
 if(cg&&window.__AP){var ce=__ATL.E[+cg.dataset.cid],pa=ce&&__AP.di(ce.n);if(pa){var ab=mk("button","sc-ap","Situazione ancora aperta: dove siamo adesso");ab.type="button";ab.dataset.aperta=pa.k;ab.style.cssText="display:block;width:100%;min-height:52px;margin:12px 0 0;padding:10px 18px;border:0;border-radius:16px;background:#3d2f0c;color:#ffd98a;font:600 16px/1.3 Inter,system-ui,sans-serif;text-align:left;cursor:pointer";m.insertBefore(ab,dopo)}}
 /* i pezzi di museo di questo fatto, subito dopo il racconto */
 if(cg&&window.__MZ){var me=__ATL.E[+cg.dataset.cid],mh=me&&__MZ.scheda(me);if(mh){var mb=mk("div","sc-mz",mh);m.insertBefore(mb,dopo)}}
 /* intanto nel mondo: una riga che scorre */
 var a=q[1]&&q[1].nextElementSibling;if(a&&a.matches(".tr-l")){a.classList.add("sc-h");a.tabIndex=0;a.setAttribute("role","group");a.setAttribute("aria-label","Intanto, nel resto del mondo")}
 /* catena delle cause: la prima subito, le altre a richiesta */
 var L=m.querySelectorAll(".fz-ct ol>li"),n=L.length-1;if(n>0){[].forEach.call(L,function(x,i){if(i)x.hidden=true});var b=mk("button","sc-p",n===1?"E prima ancora? Un\u2019altra causa":"E prima ancora? Altre "+n+" cause");b.type="button";b.setAttribute("aria-expanded","false");b.onclick=function(){[].forEach.call(L,function(x){x.hidden=false});b.remove();if(L[1]){L[1].tabIndex=-1;L[1].focus({preventScroll:true})}};L[0].parentNode.after(b)}
 /* fonti in chiaro */
 if(cert){var ol=cert.querySelector(".fcs"),bd=cert.querySelector(".fch .fcb"),nt=[].filter.call(cert.querySelectorAll(".fcbox dt"),function(x){return x.textContent.trim()==="Nota"})[0];
  if(ol){var f=mk("section","sc-s",'<h3>Da dove lo sappiamo</h3>');if(bd)f.appendChild(mk("p","sc-b"+(bd.matches(".fco,.fcv")?"":" y"),bd.textContent.replace(/</g,"&lt;")));f.appendChild(ol.cloneNode(true));if(nt)f.appendChild(mk("p","sc-n","<b>Da sapere.</b> "+nt.nextElementSibling.innerHTML));var c=m.querySelector(".cv");m.insertBefore(f,c||m.querySelector(".mdmeta"))}}
 /* continua da qui: due proposte */
 var R=m.querySelectorAll(".cv .cv-r");if(R.length>3){[].forEach.call(R,function(x,i){if(i>1)x.hidden=true});var k=mk("button","sc-p","Mostra altre "+(R.length-2)+" proposte");k.type="button";k.onclick=function(){[].forEach.call(R,function(x){x.hidden=false});k.remove();R[2].focus({preventScroll:true})};R[0].parentNode.after(k)}
 /* il resto, in gruppi */
 var kids=[].slice.call(sec.children),ntz=sec.querySelector(".ntz");if(ntz)m.appendChild(ntz);
 sec.insertBefore(mk("h3","sg-t","Approfondisci"),sec.firstChild);
 G.forEach(function(g){var x=mk("details","sg",'<summary><span>'+g[1]+'<small>'+g[2]+'</small></span></summary>');x.dataset.g=g[0];if(big)x.open=true;x.appendChild(el[g[0]]=mk("div","sg-c"));sec.appendChild(x)});
 [B.querySelector(".mdside"),m.querySelector(".mdmeta")].forEach(function(x){if(x)el.mappa.appendChild(x)});
 kids.forEach(function(x){if(x!==ntz)el[dove(x)].appendChild(x)});
 [acts,m.querySelector(".mden")].forEach(function(x){if(x)el.strum.appendChild(x)});
 G.forEach(function(g){var c=el[g[0]],D=c.querySelectorAll(":scope>details");if(!c.children.length){c.parentNode.remove();return}[].forEach.call(D,function(x,i){x.open=big||i===0;if(D.length===1&&c.children.length===1)x.classList.add("solo")})});
 if(window.__GS&&cg)__GS.scheda(B,M,m,sec,__ATL.E[+cg.dataset.cid])}
new MutationObserver(ordina).observe(B,{childList:true});ordina();
var s=document.createElement("style");s.textContent=`
html.xa #md .mdc{grid-template-columns:minmax(0,1fr)!important;padding-bottom:0}
#md [hidden]{display:none!important}
html.xa #md .tr-r{border-radius:16px!important}
.sc-f{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 6px}html.xa #md .sc-f button{min-height:44px;padding:0 16px!important;font-size:15px;font-weight:600;background:#1d1d1f!important;border-color:#2c2c2e!important;color:#f5f5f7!important}
html.xa #md .sc-p{display:block;min-height:44px;margin:0 16px 8px;padding:0!important;border:0!important;background:none!important;color:#64a8ff!important;font:600 16px/1.3 Inter,system-ui,sans-serif!important;text-align:left;cursor:pointer}html.xa #md .cv .sc-p{margin:6px 0 0}
.sc-s{margin:26px 0 0;padding:16px;border-radius:18px;background:#141416;border:1px solid #2c2c2e}
html.xa #md .sc-s h3{margin:0 0 6px;font-size:20px;line-height:1.25}
html.xa #md .sc-s p{margin:0;font-size:16px;line-height:1.5}html.xa #md .sc-b{color:#7ee2a8;font-weight:600}html.xa #md .sc-b.y{color:#ffcf7a}html.xa #md .sc-s .sc-n{margin-top:10px;color:#d2d2d7}
.sc-s .fcs{list-style:none;margin:4px 0 0;padding:0}.sc-s .fcs li{margin:0}.sc-s .fcs a{display:block;padding:10px 0;font-size:16px;line-height:1.35;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}
html.xa #md .sg-t{margin:22px 0 10px;font-size:24px;line-height:1.2}
.mdsec details.sg{border:1px solid #2c2c2e;border-radius:18px;background:#141416;padding:0;margin:0 0 10px;overflow:hidden}
.mdsec details.sg>summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:64px;padding:10px 16px;font:600 17px/1.3 Inter,system-ui,sans-serif;color:#f5f5f7}
.mdsec details.sg>summary::-webkit-details-marker{display:none}
.mdsec details.sg>summary small{display:block;margin-top:2px;font-size:14px;font-weight:400;color:#a1a1a6}
.mdsec details.sg>summary::after{content:"";flex:0 0 9px;height:9px;margin-right:4px;border-right:2px solid #98989d;border-bottom:2px solid #98989d;transform:rotate(45deg) translate(-2px,-2px);transition:transform .2s}
.mdsec details.sg[open]>summary::after{transform:rotate(225deg) translate(-2px,-2px)}
.mdsec details.sg>summary:focus-visible{outline:3px solid #6cb4ff;outline-offset:-3px;border-radius:18px}
.sg-c{padding:4px 16px 16px}.sg-c>.mdside{margin:0 0 16px}.sg-c>details:first-child{border-top:0}
.sg-c .solo>summary{display:none}.sg-c .mdacts button,.sg-c .mdacts a{min-height:44px}
@media(max-width:700px){.tr-im img{max-height:215px}
.tr-l.sc-h{display:flex;gap:10px;overflow-x:auto;margin:0 -16px;padding:0 16px 4px;scroll-padding:0 16px;scroll-snap-type:x proximity;scrollbar-width:none}.tr-l.sc-h::-webkit-scrollbar{display:none}html .tr-l.sc-h .tr-r{flex:0 0 236px;width:236px;scroll-snap-align:start}}
@media(min-width:900px){.md.mdbig .mdsec{display:grid;grid-template-columns:1fr 1fr;gap:0 14px;align-items:start}.md.mdbig .sg-t{grid-column:1/-1}}
@media(prefers-reduced-motion:reduce){.mdsec details.sg>summary::after{transition:none}}
@media print{.sc-f,.sc-p{display:none!important}}`;document.head.appendChild(s);
})();
