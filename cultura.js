/* Viaggio temporale — Suoni e cultura: uno strumento da suonare e il taccuino culturale di ogni mondo.
   Il suono è sintetizzato nel browser (nessuna registrazione): accordatura e timbro sono ricostruiti. */
(function(){
"use strict";
var W=function(n){return"https://en.wikipedia.org/wiki/"+n};
var D={
tebe:{ins:"Arpa ad arco",ic:"𓍯",kind:"pluck",sc:[0,2,5,7,9,12,14,17],base:220,
 doc:[["g","Le arpe erano tra gli strumenti più diffusi nell'antico Egitto: il Metropolitan Museum ne conserva una trovata proprio a Tebe, del 1580-1295 a.C. circa.",[["The Metropolitan Museum of Art, Harp (25.3.306a, b)","https://www.metmuseum.org/art/collection/search/555866"],["Archaeology Magazine, Accompanying the Afterlife","https://archaeology.org/issues/september-october-2026/collection/accompanying-the-afterlife/the-music-of-time/"]]],
      ["y","Dall'Egitto ci restano i testi di centinaia di canti, ma nessuna partitura: la scala che suoni qui è una ricostruzione, non la musica dei faraoni.",[["Archaeology Magazine, Accompanying the Afterlife","https://archaeology.org/issues/september-october-2026/collection/accompanying-the-afterlife/the-music-of-time/"]]]],
 tac:[["Suoni","Arpe, liuti, flauti, sistri e battiti di mani accompagnano feste, banchetti e riti nei templi."],["Vita","Il calendario segue il Nilo: inondazione, semina, raccolto."],["Cultura","Templi, processioni come la festa di Opet, tombe dipinte."],["Memoria","Papiri, iscrizioni, tombe dipinte e oggetti conservati nei musei."]]},
roma:{ins:"Cetra (kithara)",ic:"🎼",kind:"pluck",sc:[0,2,3,5,7,8,10,12],base:196,
 doc:[["g","Nel mondo greco-romano gli strumenti preferiti erano la kithara e la lira, a corde, e l'aulos, a fiato; la musica accompagnava feste, riti e banchetti.",[["The Metropolitan Museum of Art, Music in Ancient Greece","https://www.metmuseum.org/essays/music-in-ancient-greece"],["Wikipedia, Music of ancient Rome",W("Music_of_ancient_Rome")]]],
      ["y","Della musica antica restano pochi frammenti scritti: l'accordatura e il suono di questa cetra sono ricostruiti.",[["The Metropolitan Museum of Art, Music in Ancient Greece","https://www.metmuseum.org/essays/music-in-ancient-greece"]]]],
 tac:[["Suoni","Il vociare del Foro, i suonatori ai giochi dell'anfiteatro, i canti nei templi."],["Vita","Botteghe, terme, tabernae; patrizi, plebei, liberti e schiavi."],["Cultura","Teatro, poesia (Marziale), giochi gladiatori, culto di Vesta."],["Memoria","Iscrizioni, monete, Pompei ed Ercolano, gli autori antichi."]]},
firenze:{ins:"Liuto",ic:"🪕",kind:"pluck",sc:[0,2,4,5,7,9,11,12],base:196,
 doc:[["g","Il liuto europeo deriva dall'oud arabo, arrivato in Spagna nel IX secolo; dal Duecento si distingue come strumento europeo.",[["The Metropolitan Museum of Art, The Lute","https://www.metmuseum.org/essays/the-lute"],["Wikipedia, Lute",W("Lute")]]],
      ["y","Nella Firenze di Lorenzo il Magnifico si cantavano i canti carnascialeschi; la melodia e l'accordatura qui sono ricostruite.",[]]],
 tac:[["Suoni","Campane, canti di Carnevale, prediche in piazza, il martello delle botteghe."],["Vita","Le Arti (corporazioni), le banche, i cantieri del Duomo."],["Cultura","Botteghe d'arte, il giardino di San Marco, l'umanesimo."],["Memoria","Archivi notarili, lettere, dipinti, la cupola di Brunelleschi."]]},
nassau:{ins:"Violino",ic:"🎻",kind:"bow",sc:[0,2,4,5,7,9,11,12],base:294,
 doc:[["g","Il violino prende la sua forma moderna nell'Italia del Nord verso il 1550; il suo suono brillante lo rende adatto alla danza.",[["The Metropolitan Museum of Art, Violin Makers: Amati and Stradivari","https://www.metmuseum.org/essays/violin-makers-nicolo-amati-1596-1684-and-antonio-stradivari-1644-1737"],["Wikipedia, Violin",W("Violin")]]],
      ["y","Le canzoni marinaresche di lavoro (shanty) che conosciamo sono soprattutto dell'Ottocento: nel porto del 1717 si sentivano più probabilmente balli e canzoni popolari dell'epoca.",[["Wikipedia, Sea shanty",W("Sea_shanty")]]]],
 tac:[["Suoni","Il porto: sartie, gabbiani, taverne, il violino nei balli."],["Vita","Marinai, pirati, mercanti, ex schiavi e coloni in una città senza governo."],["Cultura","Le storie dei pirati, poi gonfiate dai libri del 1724 in poi."],["Memoria","Rapporti dei governatori, processi, lettere dei capitani."]]},
parigi:{ins:"Tamburo",ic:"🥁",kind:"drum",sc:[0,0,0,0,0,0,0,0],base:110,
 doc:[["g","I canti più famosi della Rivoluzione nascono dopo la presa della Bastiglia: Ça ira nel 1790, la Marsigliese nel 1792.",[["Wikipedia, Ça ira",W("%C3%87a_ira")],["Wikipedia, La Marseillaise",W("La_Marseillaise")]]],
      ["y","Il 14 luglio 1789 la folla non poteva ancora cantarli: se un personaggio li canta, è un anacronismo. Il ritmo di tamburo qui è ricostruito.",[]]],
 tac:[["Suoni","Tamburi, campane a martello, grida della folla, colpi di fucile."],["Vita","Artigiani del faubourg Saint-Antoine, soldati, venditrici di mercato."],["Cultura","Giornali, libelli, discorsi al Palais-Royal, le coccarde."],["Memoria","Verbali, giornali dell'epoca, lettere, stampe."]]},
africa:{ins:"Pietre e legni",ic:"🪨",kind:"stone",sc:[0,3,5,7,10,12,15,17],base:140,
 doc:[["g","Gli strumenti musicali più antichi che conosciamo sono flauti d'osso e d'avorio di circa 35.000-40.000 anni fa, trovati in grotte della Germania.",[["NPR, A Little Flute Music To Warm The Cave","https://www.npr.org/2009/06/24/105823127/a-little-flute-music-to-warm-the-cave"],["Science News, Evidence of ancient roots","https://www.sciencenews.org/article/evidence-ancient-roots"]]],
      ["r","Che 100.000 anni fa si battessero ritmi con pietre e legni, o si cantasse, è possibile ma non dimostrato: nessuno strumento di quell'epoca è arrivato fino a noi.",[]]],
 tac:[["Suoni","Voci, il vento sul lago, la scheggiatura della pietra."],["Vita","Piccoli gruppi di cacciatori-raccoglitori."],["Cultura","Ocra rossa, conchiglie, scambi a lunga distanza."],["Memoria","Solo scavi: strumenti di pietra, ossa, ocra."]]}
};
function wait(n){var M=window.__VTMETA,bar=document.getElementById("vx-bar");if(M&&bar){if(D[M.id])init(M,bar)}else if(n<100)setTimeout(function(){wait(n+1)},300)}
wait(0);
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var BL={g:"🟢 DOCUMENTATO",y:"🟡 RICOSTRUITO",r:"🔴 NON DIMOSTRATO"};
function init(M,bar){var d=D[M.id];
 var st=document.createElement("style");st.textContent=
 "#vxc{position:fixed;inset:auto 0 0 0;margin:auto;bottom:12px;width:min(760px,96vw);max-height:76vh;overflow:auto;z-index:41;display:none;background:rgba(11,11,13,.94);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);color:#f5f5f7;border:1px solid #2c2c2e;border-radius:24px;padding:18px 20px;font:15px/1.5 Inter,system-ui,sans-serif;box-shadow:0 30px 80px rgba(0,0,0,.7)}"+
 "#vxc h3{margin:0 0 4px;font:700 22px Inter,system-ui,sans-serif;letter-spacing:-.02em}#vxc .k{color:#86868b;font-size:13px;margin-bottom:12px}"+
 "#vxc .x{position:absolute;right:14px;top:10px;background:none;border:0;color:#f5f5f7;font-size:24px;cursor:pointer}"+
 "#vxc .keys{display:flex;gap:8px;margin:14px 0 6px;flex-wrap:wrap}#vxc .keys button{flex:1 1 60px;min-width:56px;height:86px;border-radius:16px;border:1px solid #3a3a3c;background:linear-gradient(180deg,#2c2c2e,#1d1d1f);color:#f5f5f7;font:700 18px Inter,system-ui,sans-serif;cursor:pointer;transition:transform .08s,background .2s}"+
 "#vxc .keys button.on,#vxc .keys button:active{transform:translateY(2px);background:linear-gradient(180deg,#0a84ff,#0060df);border-color:#0a84ff}"+
 "#vxc .keys button small{display:block;font-size:11px;font-weight:500;color:#a1a1a6;margin-top:4px}"+
 "#vxc .ln{margin:10px 0}#vxc .b{display:inline-block;font:700 11px system-ui;padding:2px 8px;border-radius:999px;margin-right:6px;color:#111}#vxc .b.g{background:#30d158}#vxc .b.y{background:#ffd60a}#vxc .b.r{background:#ff453a;color:#fff}"+
 "#vxc .s{font-size:12px;color:#86868b;margin-top:3px}#vxc a{color:#2997ff}"+
 "#vxc .tac{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-top:10px}#vxc .tac div{background:#1d1d1f;border:1px solid #2c2c2e;border-radius:16px;padding:12px}#vxc .tac b{display:block;font-size:13px;color:#86868b;margin-bottom:4px;text-transform:uppercase;letter-spacing:.06em}"+
 "#vxc .tabs{display:flex;gap:8px;margin:6px 0 4px}#vxc .tabs button{border-radius:980px;border:1px solid #3a3a3c;background:#1d1d1f;color:#f5f5f7;padding:7px 14px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}#vxc .tabs button[aria-pressed=true]{background:#0071e3;border-color:#0071e3}";
 document.head.appendChild(st);
 var box=document.createElement("div");box.id="vxc";box.setAttribute("role","dialog");box.setAttribute("aria-label","Suoni e cultura");document.body.appendChild(box);
 ["keydown","keyup"].forEach(function(ev){box.addEventListener(ev,function(e){var n=+e.key;if(ev==="keydown"&&n>=1&&n<=8){play(n-1);var b=box.querySelector('[data-n="'+(n-1)+'"]');if(b){b.classList.add("on");setTimeout(function(){b.classList.remove("on")},140)}}e.stopPropagation()})});
 var tab=0;
 function line(l){return '<div class="ln"><span class="b '+l[0]+'">'+BL[l[0]]+'</span>'+esc(l[1])+(l[2]&&l[2].length?'<div class="s">Fonti: '+l[2].map(function(s){return '<a href="'+esc(s[1])+'" target="_blank" rel="noopener">'+esc(s[0])+'</a>'}).join(" · ")+'</div>':'')+'</div>'}
 function render(){var NM=["Do","Re","Mi","Fa","Sol","La","Si","Do"];
  box.innerHTML='<button class="x" aria-label="Chiudi">×</button><h3>🎵 Suoni e cultura · '+esc(M.mondo)+'</h3><div class="tabs"><button data-t="0" aria-pressed="'+(tab===0)+'">'+d.ic+' Suona</button><button data-t="1" aria-pressed="'+(tab===1)+'">📓 Taccuino della città</button></div>'+
  (tab===0?'<div class="k">Strumento: <b style="color:#f5f5f7">'+esc(d.ins)+'</b> · tocca i tasti o premi i numeri da 1 a 8</div><div class="keys">'+d.sc.map(function(s,i){return '<button type="button" data-n="'+i+'">'+(i+1)+'<small>'+(d.kind==="drum"?(i%2?"colpo":"rullo"):d.kind==="stone"?(i%2?"legno":"pietra"):"nota")+'</small></button>'}).join("")+'</div><div class="ln"><span class="b y">🟡 RICOSTRUITO</span>Il suono è creato dal computer: timbro e accordatura sono ricostruiti, non registrati.</div>'+d.doc.map(line).join("")
  :'<div class="k">Le identità della città, in breve. Sintesi della redazione: i fatti precisi, con le fonti, sono nelle frasi dei personaggi e nell\'Enciclopedia.</div><div class="ln"><span class="b y">🟡 RICOSTRUITO</span>Sintesi della redazione</div><div class="tac">'+d.tac.map(function(t){return '<div><b>'+esc(t[0])+'</b>'+esc(t[1])+'</div>'}).join("")+'</div>');
  box.querySelector(".x").onclick=function(){box.style.display="none"};
  [].forEach.call(box.querySelectorAll("[data-t]"),function(b){b.onclick=function(){tab=+b.dataset.t;render()}});
  [].forEach.call(box.querySelectorAll("[data-n]"),function(b){b.onpointerdown=function(e){e.preventDefault();play(+b.dataset.n);b.classList.add("on");setTimeout(function(){b.classList.remove("on")},140)}});
 }
 var AC=null;
 function ac(){if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C()}if(AC.state==="suspended")AC.resume();return AC}
 function play(i){var c=ac();if(!c)return;var t=c.currentTime,f=d.base*Math.pow(2,d.sc[i]/12),out=c.createGain();out.connect(c.destination);
  if(d.kind==="pluck"){/* corda pizzicata (Karplus-Strong) */var sr=c.sampleRate,N=Math.round(sr/f),len=Math.round(sr*2.2),buf=c.createBuffer(1,len,sr),x=buf.getChannelData(0),ring=new Float32Array(N);for(var k=0;k<N;k++)ring[k]=Math.random()*2-1;var p=0;for(var j=0;j<len;j++){var a=ring[p],b2=ring[(p+1)%N];x[j]=a;ring[p]=(a+b2)*.498;p=(p+1)%N}var s=c.createBufferSource();s.buffer=buf;var lp=c.createBiquadFilter();lp.type="lowpass";lp.frequency.value=3200;s.connect(lp);lp.connect(out);out.gain.value=.55;s.start(t)}
  else if(d.kind==="bow"){var o=c.createOscillator(),v=c.createOscillator(),vg=c.createGain(),lp2=c.createBiquadFilter();o.type="sawtooth";o.frequency.value=f;v.frequency.value=5.5;vg.gain.value=f*.006;v.connect(vg);vg.connect(o.frequency);lp2.type="lowpass";lp2.frequency.value=2600;lp2.Q.value=2;o.connect(lp2);lp2.connect(out);out.gain.setValueAtTime(0,t);out.gain.linearRampToValueAtTime(.22,t+.08);out.gain.setValueAtTime(.22,t+.55);out.gain.linearRampToValueAtTime(0,t+.9);o.start(t);v.start(t);o.stop(t+.95);v.stop(t+.95)}
  else{/* tamburo, pietre e legni */var drum=d.kind==="drum",roll=drum&&i%2===0,hits=roll?6:1;for(var h=0;h<hits;h++){var tt=t+h*.06,len2=Math.round(c.sampleRate*(drum?.25:.12)),nb=c.createBuffer(1,len2,c.sampleRate),y=nb.getChannelData(0);for(var q=0;q<len2;q++)y[q]=(Math.random()*2-1)*Math.pow(1-q/len2,drum?3:6);var ns=c.createBufferSource();ns.buffer=nb;var bp=c.createBiquadFilter();bp.type="bandpass";bp.frequency.value=drum?(i%2?180:320):(i%2?900+f:400+f);bp.Q.value=drum?1.2:6;var g=c.createGain();g.gain.value=drum?(roll?.5:.9):.9;ns.connect(bp);bp.connect(g);g.connect(out);ns.start(tt)}out.gain.value=.9}
 }
 function open(){render();box.style.display="block";box.scrollTop=0;box.tabIndex=-1;box.focus()}
 var b=document.createElement("button");b.innerHTML='🎵 <span>Suoni e cultura</span>';b.title="Suoni e cultura";b.onclick=open;bar.insertBefore(b,bar.children[2]||null);
 window.__VXC={open:open};
}
})();
