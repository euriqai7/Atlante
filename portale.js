/* Home: una sola pagina di partenza. In alto cerca e globo, poi tre gruppi (Esplora, Viaggia, Scopri) da quattro riquadri; il resto è in "Altro". Indirizzo: #/portale. */
(function(){
"use strict";
var F=window.__FEED,P=document.querySelector('#fd [data-p="portale"]');if(!F||!P)return;
var SV=function(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'};
/* gruppo, nome, descrizione, icona, immagine, posizione, credito, azione */
var T=[
["e","Globo storico","I confini, anno per anno",'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',"All Gizah Pyramids.jpg","center 58%","Le piramidi di Giza, Ricardo Liberato · CC BY-SA 2.0",{gx:1}],
["e","Continenti","Cinque lunghe storie",'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',"Acropolis Parthenon Athens Greece.jpg","center 55%","Il Partenone, Jebulon · CC0",{at:"data-cont=\"af\""}],
["e","Arti","Musica, danza, cinema, pittura",'<path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2.200-.6-1.500.4-2.800 2-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10zM7.500 11h.01M10 7.500h.01M14.500 7.500h.01M17 11h.01"/>',"Caravaggio, Michelangelo Merisi da - The Lute-Player.jpg","center 22%","Caravaggio, Il suonatore di liuto · Pubblico dominio",{arte:0}],
["e","Musei","Visite guidate e reperti",'<path d="M9 3h6M10 3v3c-3 1.500-5 4-5 7 0 3.500 2.500 6 5 7h4c2.500-1 5-3.500 5-7 0-3-2-5.500-5-7V3M9 21h6M6 11h12"/>',"King Tut Burial Mask (23785641449).jpg","center 28%","Maschera di Tutankhamon, Mark Fischer · CC BY-SA 2.0",{at:'data-visite=""'}],
["v","Storie","racconti a tappe",'<rect x="7" y="4" width="10" height="16" rx="2"/><path d="M3.500 7v10M20.500 7v10"/>',"France-000687 - Tapestry - 38-39 (14994772181) (cropped).jpg","center 48%","Arazzo di Bayeux, foto di Dennis G. Jarvis · CC BY-SA 2.0",{go:"lista"}],
["v","Linea del tempo","Tutti gli eventi in fila",'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>',"Czech-2013-Prague-Astronomical clock face 3.jpg","center","Orologio astronomico di Praga, Godot13 · CC BY-SA 4.0",{go:"tempo"}],
["v","Com\u2019era una volta","La vita di tutti i giorni",'<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v4h4M12 7.500V12l3 2"/>',"Laurentius de Voltolina Vorlesung vor Studenten - Min 1233 - Kupferstichkabinett Berlin.jpg","center 45%","Laurentius de Voltolina, Lezione a Bologna · Pubblico dominio",{ap:"__UV"}],
["v","Non lo sapevano ancora","Quanto ci metteva una notizia",'<rect x="3" y="5.500" width="18" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>',"Claude-Joseph Vernet, A Grand View of the Sea Shore Enriched with Buildings Shipping and Figures.jpg","center 62%","Joseph Vernet, Veduta della costa · Pubblico dominio",{at:"data-ancora"}],
["s","Misteri","Domande ancora aperte|misteri|__MIS",'<circle cx="12" cy="12" r="9"/><path d="M9.300 9.500a2.700 2.700 0 1 1 3.900 2.400c-.8.4-1.200.9-1.200 1.900M12 17h.01"/>',"Voynich Manuscript (32).jpg","center 62%","Manoscritto Voynich, Biblioteca Beinecke · Pubblico dominio",{ap:"__MIS"}],
["s","Luci e ombre","Grandi nomi, visti interi|ritratti|__OMB",'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 7h5.500M12 11h8M12 15h7"/>',"Portrait de Picasso, 1908.jpg","center 24%","Picasso nel 1908, autore anonimo · Pubblico dominio",{ap:"__OMB"}],
["s","Vero o falso?","Dieci frasi da indovinare|frasi|__VF",'<path d="M3 12.500l3.500 3.500L12 8.500M14.500 9l6 6M20.500 9l-6 6"/>',"Emu 1 - Tidbinbilla.jpg","center 20%","Emù, JJ Harrison · CC BY-SA 4.0",{ap:"__VF"}],
["s","Scienza e materie","Dalla matematica ai robot",'<ellipse cx="12" cy="12" rx="9.500" ry="3.800"/><ellipse cx="12" cy="12" rx="9.500" ry="3.800" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.500" ry="3.800" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1"/>',"Open Skies and an Open Dome (iotw2327a).jpg","center 22%","Cupola aperta, CTIO/NOIRLab/NSF/AURA/T. Matsopoulos · CC BY 4.0",{sec:"materie"}]];
var GR=[["e","Esplora","Il mondo, luogo per luogo"],["v","Viaggia","La storia, passo dopo passo"],["s","Scopri","Domande, dubbi e giochi"]];
var css=`
#fd .fz-pg[data-p=portale]{background:radial-gradient(ellipse 90% 520px at 50% 210px,#12305f 0,#081633 48%,#02040c 100%);overflow-x:hidden}
.pzl{position:relative;min-height:100%}.pzl *{box-sizing:border-box}
.pzl-sky{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
.pzl-s{position:relative;z-index:2;max-width:1120px;margin:0 auto;padding:max(18px,env(safe-area-inset-top)) 20px 34px}
.pzl-top{display:flex;align-items:center;justify-content:space-between;gap:12px}
#fd .pzl-top h1{display:flex;align-items:center;gap:12px;margin:0;font-size:clamp(26px,4vw,40px);line-height:1;letter-spacing:-.035em}
#fd .pzl-top h1 svg{width:.95em;height:1.2em;flex:0 0 auto}
#fd .pzl-sv{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 16px 0 12px;border-radius:99px;border:1px solid rgba(130,190,255,.55);background:rgba(4,12,32,.6);color:#f5f5f7;font:600 15px Inter,system-ui,sans-serif;cursor:pointer;flex:0 0 auto}
#fd .pzl-sv svg{width:20px;height:20px}
#fd .pzl-q{display:flex;align-items:center;gap:12px;width:100%;min-height:54px;margin:18px 0 0;padding:0 18px;border-radius:99px;border:1px solid rgba(150,195,255,.45);background:rgba(10,24,56,.78);color:#c9d3e8;font:500 17px Inter,system-ui,sans-serif;text-align:left;cursor:pointer}
#fd .pzl-q svg{width:22px;height:22px;flex:0 0 auto}
.pzl-hero{display:flex;flex-direction:column;align-items:center}
.pzl-g{position:relative;width:min(44vw,210px);aspect-ratio:1;margin:26px 0 14px}
.pzl-g canvas,.pzl-g .pzl-gb{position:absolute;inset:0;width:100%;height:100%;border-radius:50%}
.pzl-g::before{content:"";position:absolute;inset:0;border-radius:50%;background:#04122e;box-shadow:0 0 0 2px rgba(130,205,255,.85),0 0 30px 5px rgba(60,150,255,.75),0 0 90px 20px rgba(40,110,255,.4)}
#fd .pzl-go{position:absolute;z-index:3;inset:0;border:0;border-radius:50%;background:none;padding:0;cursor:pointer}
.pzl-rg{position:absolute;pointer-events:none;border-radius:50%;border:2.5px solid #ffc98a;box-shadow:0 0 14px rgba(255,160,70,.9),inset 0 0 14px rgba(255,160,70,.5);left:-20%;width:140%;top:34%;height:30%;transform:rotate(-7deg)}
.pzl-rg.die{z-index:0;clip-path:inset(-30px -30px 50% -30px)}.pzl-rg.fr{z-index:2;clip-path:inset(50% -30px -30px -30px)}
#fd .pzl-in{display:inline-flex;align-items:center;min-height:44px;padding:0 4px;border:0;background:none;color:#8fc6ff;font:600 16px/1.3 Inter,system-ui,sans-serif;cursor:pointer;text-align:center}
#fd .pzl-gr{margin:26px 0 0}
#fd .pzl-gr h2{margin:0;font:700 26px/1.1 Inter,system-ui,sans-serif;letter-spacing:-.03em;color:#fff}
#fd .pzl-gr p{margin:4px 0 14px;color:#b8c4dc;font-size:16px;line-height:1.35}
.pzl-r{display:grid;grid-template-columns:1fr 1fr;gap:14px}
#fd .pzl-o{display:flex;align-items:stretch;width:100%;min-height:116px;margin:0 0 14px;padding:0;border:0;border-radius:20px;overflow:hidden;background:#0d1f45;color:#fff;text-align:left;cursor:pointer;box-shadow:0 0 0 1.5px rgba(255,205,145,.75),0 10px 28px rgba(30,100,230,.32)}
#fd .pzl-o i{flex:0 0 34%;max-width:260px;background:#0b1a38 center 25%/cover}
#fd .pzl-o span{display:flex;flex-direction:column;justify-content:center;gap:4px;padding:14px 16px;min-width:0}
#fd .pzl-o em{font:600 13px/1.3 Inter,system-ui,sans-serif;color:#ffcf91}
#fd .pzl-o b{font:700 18px/1.2 Inter,system-ui,sans-serif;letter-spacing:-.015em}
#fd .pzl-o small{font-size:14px;line-height:1.35;color:#dfe6f5}
#fd .pzl-t{position:relative;display:block;width:100%;aspect-ratio:1.16;border:0;padding:0;border-radius:20px;background:#0b1a38;color:#fff;text-align:left;cursor:pointer;overflow:hidden;box-shadow:0 0 0 1.5px rgba(150,200,255,.6),0 10px 28px rgba(30,100,230,.32);transition:filter .25s,transform .3s}
#fd .pzl-gr.v .pzl-t{box-shadow:0 0 0 1.5px rgba(255,205,145,.7),0 10px 28px rgba(230,130,40,.26)}
.pzl-t::before{content:"";position:absolute;inset:0;background:var(--im) var(--bp)/cover}
.pzl-t::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(3,8,22,.05) 25%,rgba(3,8,22,.72) 62%,rgba(3,8,22,.94))}
#fd .pzl-t:is(:hover,:focus-visible){filter:brightness(1.15);transform:scale(1.02)}
.pzl-t i{position:absolute;z-index:1;left:10px;top:10px;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:rgba(6,14,34,.78)}
#fd .pzl-t svg{width:21px;height:21px}
.pzl-t span{position:absolute;z-index:1;left:12px;right:10px;bottom:11px;font-size:17px;line-height:1.15;font-weight:700;letter-spacing:-.015em;text-shadow:0 1px 4px #000}
.pzl-t small{display:block;margin-top:3px;font-size:13px;line-height:1.25;font-weight:500;letter-spacing:0;color:#dfe6f5}
#fd .pzl-tb{max-width:520px;margin:4px auto 0;background:rgba(10,24,56,.85);box-shadow:inset 0 0 0 1px rgba(150,195,255,.28)}#fd .pzl-tb button{font-size:17px!important}
#fd .pzl-sb{margin:12px 0 0;text-align:center;color:#b8c4dc;font-size:16px;line-height:1.35}
#fd .pzl-gi{margin:0 -20px;--h:280px}
.pzl-ic{position:absolute;left:12px;top:12px;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:rgba(6,14,34,.8);color:#fff}.pzl-ic svg{width:24px;height:24px}
#fd .pzl-og{max-width:620px;margin:6px auto 0}
#fd .pzl-og .pzl-o{margin:0;min-height:104px;box-shadow:0 0 0 1px rgba(150,195,255,.3)}
#fd .pzl-al{display:flex;align-items:center;justify-content:space-between;width:100%;max-width:620px;min-height:64px;margin:14px auto 0;padding:10px 18px;border:1px solid rgba(150,195,255,.3);border-radius:18px;background:rgba(10,24,56,.6);color:#fff;font:600 17px/1.3 Inter,system-ui,sans-serif;text-align:left;cursor:pointer}
#fd .pzl-al small{display:block;font-weight:400;font-size:14px;color:#b8c4dc}#fd .pzl-al svg{width:20px;height:20px;flex:0 0 auto}
.pzl-c{margin:16px 0 0;font-size:12px;line-height:1.6;color:#98a4ba}.pzl-c summary{cursor:pointer;min-height:44px;display:flex;align-items:center}.pzl-c a{color:#b8c4dc}
@media (min-width:760px){#fd .pzl-gi{margin:0;--h:300px}.pzl-s{padding-top:26px}
.pzl-hero{display:grid;grid-template-columns:1fr auto;grid-template-rows:auto auto;column-gap:90px;align-items:center;padding-right:60px}
.pzl-hero .pzl-l{align-self:end;grid-column:1;grid-row:1}.pzl-hero .pzl-in{justify-self:start;align-self:start;grid-column:1;grid-row:2;margin-top:8px}
.pzl-g{grid-column:2;grid-row:1/3;width:230px;margin:26px 0 22px}
.pzl-r{grid-template-columns:repeat(4,1fr);gap:18px}#fd .pzl-t{aspect-ratio:1.45}.pzl-t span{font-size:18px}}
@media (max-width:759px){.pzl-l{width:100%}.pzl-lt{display:none}}
#fd .pzl-lt{margin:0;font:600 clamp(24px,3vw,34px)/1.15 Inter,system-ui,sans-serif;letter-spacing:-.03em;color:#f5f5f7;max-width:15em}
@media (max-width:350px){.pzl-t span{font-size:15px}.pzl-t small{font-size:12px}}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var es=function(s){return s.replace(/&/g,"&amp;").replace(/"/g,"&quot;")},SF=function(f,w){return F.SF(f,w)};
var fatto=false,R3=null;
function build(){fatto=true;
 var HG='<svg viewBox="0 0 48 60" fill="none" aria-hidden="true"><path d="M8 4h32M8 56h32" stroke="#ffc777" stroke-width="5" stroke-linecap="round"/><path d="M12 7c0 13 9 17 9 23s-9 10-9 23h24c0-13-9-17-9-23s9-10 9-23z" stroke="#ffe7c2" stroke-width="2.200" fill="rgba(255,220,170,.12)"/><path d="M16.500 17c2 5 6 8 7.500 11 1.500-3 5.500-6 7.500-11zM14 52c1-7 6-9 10-12 4 3 9 5 10 12zM23.500 28h1v13h-1z" fill="#ffb347"/></svg>';
 var NX=SV('<path d="M9 4l8 8-8 8"/>');
 P.innerHTML='<div class="pzl"><canvas class="pzl-sky" aria-hidden="true"></canvas><div class="pzl-s"><div class="pzl-top"><h1>'+HG+'Viaggio Temporale</h1><button type="button" class="pzl-sv" data-k="salvati">'+SV('<path d="M6 3.500h12v17l-6-4.500-6 4.500z"/>')+'Salvati</button></div>'+
 '<div class="pzl-hero"><div class="pzl-l"><p class="pzl-lt">Che cosa succedeva nel mondo, e perché.</p><button type="button" class="pzl-q" data-k="cerca">'+SV('<circle cx="11" cy="11" r="7"/><path d="M20.500 20.500L16 16"/>')+'Cerca un anno o un nome</button></div>'+
 '<div class="pzl-g"><div class="pzl-rg die"></div><div class="pzl-gb"></div><div class="pzl-rg fr"></div><button type="button" class="pzl-go" data-k="globo" aria-label="Apri il globo storico"></button></div>'+
 '<button type="button" class="pzl-in" data-k="inizia">Prima volta qui? Fatti guidare \u203a</button></div>'+
 '<div class="pzl-tb gs-sg" role="tablist" aria-label="Sezioni">'+GR.map(function(g,i){return '<button type="button" role="tab" data-g="'+i+'" aria-selected="'+(i===0)+'">'+g[1]+'</button>'}).join("")+'</div><p class="pzl-sb"></p><div class="pzl-gi"></div><div class="pzl-og"></div>'+
 '<button type="button" class="pzl-al" data-k="altro"><span>Altro<small>Chiedi, confronta, fonti e impostazioni</small></span>'+NX+'</button>'+
 '<details class="pzl-c"><summary>Crediti delle immagini</summary>'+T.map(function(t){return '<a href="'+F.FP(t[4])+'" target="_blank" rel="noopener">'+t[6]+'</a>'}).join(" · ")+' · <a href="'+F.FP("BrandenburgerTorDezember1989.jpg")+'" target="_blank" rel="noopener">La Porta di Brandeburgo nel 1989, F. Lee Corkran · Pubblico dominio</a> · <a href="'+F.FP("The Earth seen from Apollo 17.jpg")+'" target="_blank" rel="noopener">La Terra vista dall\u2019Apollo 17, NASA · Pubblico dominio</a>. Terra: NASA Blue Marble, pubblico dominio.</details></div></div>';
 cielo();terra();oggi();gruppo(0)}
/* una sezione alla volta, in una giostra */
function carta(at,im,bp,n,d,ic){return '<button type="button" '+at+'><img class="gi-m" alt="" loading="lazy" src="'+es(im)+'" style="object-position:'+bp+'"><span class="gi-o"></span>'+(ic?'<span class="pzl-ic">'+SV(ic)+'</span>':"")+'<span class="gi-b"><b>'+n+'</b><small>'+d+'</small></span></button>'}
var GA=0;function gruppo(i){GA=i;var g=GR[i],h=P.querySelector(".pzl-gi"),n=document.createElement("div"),L=T.map(function(t,j){return t[0]!==g[0]?"":carta((t[7].at||'data-t="'+j+'"'),SF(t[4],500),t[5],t[1],t[7].go==="lista"?F.ST.length+' racconti a tappe':sub(t[2]),t[3])}).filter(Boolean);
 if(g[0]==="e")L.splice(1,0,carta('data-k="legami"',SF("BrandenburgerTorDezember1989.jpg",500),"center","Mappa delle connessioni","Tocca un fatto sul mappamondo e segui i fili",'<circle cx="6" cy="6" r="2.500"/><circle cx="18" cy="9" r="2.500"/><circle cx="9" cy="18" r="2.500"/><path d="M8.400 6.600l7.200 1.800M6.700 8.400l1.600 7.200M16.300 10.800l-5.600 5.500"/>'));
 if(g[0]==="s"&&window.__AP)L.unshift(carta('data-aperta=""',SF("The Earth seen from Apollo 17.jpg",500),"center","Situazioni ancora aperte",__AP.P.length+' crisi di oggi: dove siamo e da dove vengono','<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'));
 if(g[0]==="s"&&window.__DM){var iA=F.img("Il crollo")||F.img("Crollo di Wall Street"),iB=F.img("Bibbia di Gutenberg")||iA;L.unshift(carta('data-domino=""',SF(iA.f,500),iA.p,"Effetto domino","Togli un fatto e guarda quali altri perdono la causa",'<path d="M5 20V6M10 20l2.500-13.500M15 20l6-11M3 20.500h18"/>'),carta('data-filo=""',SF(iB.f,500),iB.p,"Il filo di oggi","Una sfida al giorno: da un fatto all\u2019altro",'<circle cx="5" cy="18" r="2.500"/><circle cx="19" cy="6" r="2.500"/><path d="M7.500 18c6 0 3-12 9-12"/>'))}
 h.replaceWith(n);n.className="pzl-gi";P.querySelector(".pzl-sb").textContent=g[2];window.__GS.giostra(n,L,1);
 [].forEach.call(P.querySelectorAll(".pzl-tb button"),function(b,j){b.setAttribute("aria-selected",String(j===i))})}
/* quante voci ci sono davvero in ogni sezione */
function sub(x){var a=x.split("|"),m=a[2]&&window[a[2]];return m&&m.P?m.P.length+' '+a[1]+'. '+a[0]:a[0]}
/* la scoperta del giorno: un mistero, un ritratto o un mito, uguale per tutti e diverso ogni giorno. Restano fuori i ritratti che parlano di abusi */
function oggi(){var h=P.querySelector(".pzl-og"),M=window.__MIS,O=window.__OMB,V=window.__VF;if(!h||!M||!O||!V)return;
 var a=[M.P.map(function(p){return["m",p]}),O.P.filter(function(p){return!p.w}).map(function(p){return["o",p]}),V.P.map(function(p){return["v",p]})];
 var d=new Date(),g=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),l=a[g%3],x=l[Math.floor(g/3)*7%l.length],k=x[0],p=x[1];
 var et={m:"Mistero",o:"Luci e ombre",v:"Vero o falso?"}[k],ti=k==="v"?p.q:p.n,so=k==="m"?p.q:k==="o"?p.r+", "+p.a:"Tocca per scoprirlo";
 h.innerHTML='<button type="button" class="pzl-o" '+(k==="m"?'data-mist="'+p.k+'"':k==="o"?'data-ombre="'+p.k+'"':'data-k="oggi" data-v="'+p.k+'"')+'><i style="background-image:url(&quot;'+es(SF(p.h?"Emu 1 - Tidbinbilla.jpg":p.f,500))+'&quot;)"></i><span><em>La scoperta di oggi \u00b7 '+et+'</em><b>'+ti+'</b><small>'+so+'</small></span></button>'}
function cielo(){var c=P.querySelector(".pzl-sky"),w=c.width=c.clientWidth||900,h=c.height=c.clientHeight||600,g=c.getContext("2d");for(var i=0;i<260;i++){var x=(i*7919%9973)/9973*w,y=(i*6151%9967)/9967*h;g.globalAlpha=.25+(i%7)/11;g.fillStyle=i%5?"#dfeaff":"#ffdcae";g.beginPath();g.arc(x,y,i%11?.8:1.5,0,7);g.fill()}}
/* globo: la Terra di giorno, senza luci moderne */
function terra(){var T3=window.THREE,h=P.querySelector(".pzl-gb"),U="https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-blue-marble.jpg";
 var alt=function(){h.style.background="url("+U+") 40% 50%/200% 100%"};if(!T3)return alt();
 var r;try{r=new T3.WebGLRenderer({alpha:true,antialias:true})}catch(e){return alt()}
 r.setPixelRatio(Math.min(devicePixelRatio||1,1.5));r.outputEncoding=T3.sRGBEncoding;h.appendChild(r.domElement);
 var s=new T3.Scene(),c=new T3.PerspectiveCamera(30,1,.1,20);c.position.z=1/Math.sin(Math.PI/12);
 var L=new T3.TextureLoader();L.crossOrigin="anonymous";var m=new T3.MeshLambertMaterial({color:0xffffff});
 L.load(U,function(t){t.encoding=T3.sRGBEncoding;t.anisotropy=8;m.map=t;m.needsUpdate=true;disegna()},undefined,alt);
 var e=new T3.Mesh(new T3.SphereGeometry(1,72,48),m);e.rotation.set(.38,-1.75,0);s.add(e);s.add(new T3.AmbientLight(0xa9c4ff,.85));var l=new T3.DirectionalLight(0xfff2dd,1.05);l.position.set(-2,1.6,3);s.add(l);
 R3={r:r,s:s,c:c,e:e,h:h,w:0,t:0,raf:0}}
function disegna(){if(!R3)return;var w=R3.h.clientWidth;if(!w)return;if(w!==R3.w){R3.w=w;R3.r.setSize(w,w,false)}R3.r.render(R3.s,R3.c)}
var fermo=matchMedia("(prefers-reduced-motion: reduce)").matches;
function giro(t){if(!R3)return;R3.raf=0;if(!P.classList.contains("on")||document.hidden||document.documentElement.classList.contains("fd-sec"))return;
 var gx=document.getElementById("gx");if(!gx||gx.hidden){if(!document.documentElement.classList.contains("an-off")&&!fermo)R3.e.rotation.y+=Math.min(60,t-(R3.t||t))*.00006;disegna()}R3.t=t;R3.raf=requestAnimationFrame(giro)}
function via(){if(R3&&!R3.raf){R3.t=0;disegna();R3.raf=requestAnimationFrame(giro)}}
document.addEventListener("visibilitychange",via);
new ResizeObserver(function(){if(fatto&&P.classList.contains("on")){cielo();disegna()}}).observe(P);
P.addEventListener("click",function(ev){var tg=ev.target.closest(".pzl-tb [data-g]");if(tg){ev.stopPropagation();return gruppo(+tg.dataset.g)}var b=ev.target.closest("[data-t],[data-k]");if(!b)return;ev.stopPropagation();
 var k=b.dataset.k;
 if(k==="legami")return window.__GX&&__GX.legami&&__GX.legami();if(k==="oggi")return window.__VF.una(b.dataset.v);
 if(k==="globo")return window.__GX&&__GX.open();if(k==="salvati")return F.go("salvati");if(k==="altro")return F.go("esplora");if(k==="inizia")return window.__IN&&__IN.apri();
 if(k==="cerca"){F.go("cerca");var q=document.querySelector('#fd [data-p="cerca"] input');if(q)q.focus();return}
 var a=T[+b.dataset.t][7];if(a.ap)return window[a.ap]&&window[a.ap].apri();if(a.gx)return window.__GX&&__GX.open();if(a.go)return F.go(a.go);if(a.sec)return F.sec(a.sec);
 F.sec("arti");if(window.__ARTI)__ARTI.show(a.arte)});
addEventListener("load",function(){if(!fatto)return;oggi();gruppo(GA)});
window.__PORTALE={apri:function(){if(!fatto)build();else oggi();via()},T:T};
if(P.classList.contains("on"))window.__PORTALE.apri();
})();
