/* Portale: quattordici pannelli e quattro strisce (Luci e ombre, Misteri, Vero o falso, Com'era una volta) attorno al globo. Si apre da Esplora (indirizzo #/portale). */
(function(){
"use strict";
var F=window.__FEED,P=document.querySelector('#fd [data-p="portale"]');if(!F||!P)return;
var SV=function(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'};
/* chiave, nome, icona, immagine, posizione dell'immagine, credito, riquadro (x y larghezza altezza in %), inclinazione, luce, azione */
var T=[
["a","Esplora il Mondo",'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',"All Gizah Pyramids.jpg","center 58%","Le piramidi di Giza, Ricardo Liberato · CC BY-SA 2.0",[2.4,14,30.6,19],"rotateY(16deg) rotateZ(1.6deg)","o",{gx:1}],
["t","Viaggia nel Tempo",'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01"/>',"Czech-2013-Prague-Astronomical clock face 3.jpg","center","Orologio astronomico di Praga, Godot13 · CC BY-SA 4.0",[35.8,22,28.4,12],"rotateX(-8deg)","b",{go:"tempo"}],
["s","Entra nella Storia",'<path d="M7 8h10a4 4 0 0 1 4 4l-.6 4a2.2 2.2 0 0 1-4 .8L15 15H9l-1.400 1.800a2.200 2.200 0 0 1-4-.8L3 12a4 4 0 0 1 4-4zM8 10.500v3M6.500 12h3M15.500 11h.01M17.500 13h.01"/>',"Claude-Joseph Vernet, A Grand View of the Sea Shore Enriched with Buildings Shipping and Figures.jpg","center 62%","Joseph Vernet, Veduta della costa · Pubblico dominio",[67,14,30.6,19],"rotateY(-16deg) rotateZ(-1.6deg)","o",{mondi:1}],
["c","Civiltà",'<path d="M4 9l8-5 8 5zM5 20h14M6 9v8M10 9v8M14 9v8M18 9v8M4 17h16"/>',"Acropolis Parthenon Athens Greece.jpg","center 55%","Il Partenone, Jebulon · CC0",[2.8,34.8,27.4,13],"rotateY(16deg) rotateZ(.5deg)","b",{gx:1,y:-500}],
["m","Musica",'<path d="M9 18V5l10-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',"Caravaggio, Michelangelo Merisi da - The Lute-Player.jpg","center 22%","Caravaggio, Il suonatore di liuto · Pubblico dominio",[69.8,34.8,27.400,13],"rotateY(-16deg) rotateZ(-.5deg)","b",{arte:0}],
["f","Fotografia",'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.500"/>',"Vintage Camera.jpg","center 50%","Macchina fotografica d\u2019epoca, Shein · CC BY 2.0",[2.4,49.400,27.800,13.200],"rotateY(16deg) rotateZ(-.8deg)","b",{arte:2}],
["d","Danza",'<circle cx="13" cy="4.500" r="1.800"/><path d="M5 6l5 3h4l5-3M10 9l1 5-4 6M14 9l-1 5 4 6M11 14h2"/>',"Edgar Degas - Ballet Rehearsal on Stage - Google Art Project.jpg","center 45%","Edgar Degas, Prova di balletto · Pubblico dominio",[69.800,49.400,27.800,13.200],"rotateY(-16deg) rotateZ(.8deg)","o",{arte:1}],
["k","Cinema",'<path d="M4 10h16v10H4zM4 10l-.6-3.500L18.600 4l.6 3.400zM8 6l2 3.500M13 5.200l2 3.600"/>',"A display full of vintage film projectors and film memorabilia - 0735.jpg","center 40%","Proiettori d\u2019epoca, Jorge Royan · CC BY-SA 3.0",[2.800,64.200,29.600,14],"rotateY(16deg) rotateZ(-1.600deg)","o",{arte:3}],
["r","Arte",'<path d="M12 3a9 9 0 1 0 0 18c1.500 0 2-1 1.500-2.200-.6-1.500.4-2.800 2-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10zM7.500 11h.01M10 7.500h.01M14.500 7.500h.01M17 11h.01"/>',"David 05.jpg","54% 9%/290%","David di Michelangelo, Korido · CC BY-SA 4.0",[35.800,64.200,28.400,12.600],"rotateX(8deg)","b",{arte:6}],
["n","Manoscritti",'<path d="M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/>',"Book of Kells ChiRho Folio 34R.png","center 30%","Libro di Kells, folio 34r · Pubblico dominio",[67.600,64.200,29.600,14],"rotateY(-16deg) rotateZ(1.600deg)","o",{arte:5}],
["p","Reperti",'<path d="M9 3h6M10 3v3c-3 1.500-5 4-5 7 0 3.500 2.500 6 5 7h4c2.500-1 5-3.500 5-7 0-3-2-5.500-5-7V3M9 21h6M6 11h12"/>',"King Tut Burial Mask (23785641449).jpg","center 28%","Maschera di Tutankhamon, Mark Fischer · CC BY-SA 2.0",[2.800,79.600,21.600,12.400],"rotateY(14deg) rotateZ(-2deg)","o",{sec:"musei"}],
["x","Scienza",'<ellipse cx="12" cy="12" rx="9.500" ry="3.800"/><ellipse cx="12" cy="12" rx="9.500" ry="3.800" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.500" ry="3.800" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1"/>',"Open Skies and an Open Dome (iotw2327a).jpg","center 22%","Cupola aperta, CTIO/NOIRLab/NSF/AURA/T. Matsopoulos · CC BY 4.0",[75.600,79.600,21.600,12.400],"rotateY(-14deg) rotateZ(2deg)","b",{sec:"materie"}],
["1","Storie",'<rect x="7" y="4" width="10" height="16" rx="2"/><path d="M3.500 7v10M20.500 7v10"/>',"France-000687 - Tapestry - 38-39 (14994772181) (cropped).jpg","center 48%","Arazzo di Bayeux, foto di Dennis G. Jarvis · CC BY-SA 2.0",[26,79.200,23.200,14.400],"rotateY(5deg) rotateZ(-.8deg)","o",{go:"storie"}],
["2","Scuola",'<path d="M2 9l10-5 10 5-10 5zM6 11.500V16c2 2 10 2 12 0v-4.500M22 9v6"/>','"The School of Athens" by Raffaello Sanzio da Urbino.jpg',"center 62%","Raffaello, La scuola di Atene · Pubblico dominio",[50.800,79.200,23.200,14.400],"rotateY(-5deg) rotateZ(.8deg)","b",{sec:"scuola"}],
["q1","Luci e ombre",'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M12 7h5.500M12 11h8M12 15h7"/>',"Portrait de Picasso, 1908.jpg","center 24%","Picasso nel 1908, autore anonimo · Pubblico dominio",[3.400,93.600,22.600,6],"rotateY(4deg)","o",{ap:"__OMB"}],
["q2","Misteri",'<circle cx="12" cy="12" r="9"/><path d="M9.300 9.500a2.700 2.700 0 1 1 3.900 2.400c-.8.4-1.200.9-1.200 1.900M12 17h.01"/>',"Voynich Manuscript (32).jpg","center 62%","Manoscritto Voynich, Biblioteca Beinecke · Pubblico dominio",[26.900,93.600,22.600,6],"rotateY(2deg)","b",{ap:"__MIS"}],
["q3","Vero o falso?",'<path d="M3 12.500l3.500 3.500L12 8.500M14.500 9l6 6M20.500 9l-6 6"/>',"Emu 1 - Tidbinbilla.jpg","center 20%","Emù, JJ Harrison · CC BY-SA 4.0",[50.500,93.600,22.600,6],"rotateY(-2deg)","o",{ap:"__VF"}],
["q4","Com\u2019era una volta",'<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v4h4M12 7.500V12l3 2"/>',"Laurentius de Voltolina Vorlesung vor Studenten - Min 1233 - Kupferstichkabinett Berlin.jpg","center 45%","Laurentius de Voltolina, Lezione a Bologna · Pubblico dominio",[74.100,93.600,22.600,6],"rotateY(-4deg)","b",{ap:"__UV"}]];
var W=[["africa","Africa","100.000 anni fa"],["tebe","Tebe","1250 a.C."],["roma","Roma","80"],["firenze","Firenze","1490"],["nassau","Nassau","1717"],["parigi","Parigi","1789"]];
/* spessore del pannello: strati sottili verso l'esterno e il basso */
function lato(sx,o){var a=[],i,c;for(i=1;i<=9;i++){c=i<3?(o?"#ffd9a0":"#bfe0ff"):i<8?(o?"#5b4a3c":"#2b4a78"):(o?"#ffb457":"#4da3ff");a.push((sx*i*.9).toFixed(1)+"px "+(i*1.1).toFixed(1)+"px 0 "+c)}a.push("0 0 0 1.5px "+(o?"#ffe2b8":"#cfe6ff"),"0 16px 44px 4px "+(o?"rgba(255,150,50,.38)":"rgba(50,130,255,.42)"));return a.join(",")}
var css=`
#fd .fz-pg[data-p=portale]{background:radial-gradient(ellipse 70% 60% at 50% 46%,#12305f 0,#081633 45%,#02040c 100%);container:portale/size;overflow-x:hidden}
.pzl{position:relative;margin:0 auto;overflow:hidden;min-height:100%}
.pzl *{box-sizing:border-box}
.pzl-sky{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.pzl-top{position:absolute;z-index:6;top:14px;left:18px;right:18px;display:flex;gap:12px;pointer-events:none}
#fd .pzl-top button{pointer-events:auto;width:48px;height:48px;border-radius:50%!important;border:1.5px solid rgba(130,190,255,.7);background:rgba(4,12,32,.7);display:grid;place-items:center;box-shadow:0 0 16px rgba(70,140,255,.45);padding:0}
.pzl-top button:nth-child(1){margin-right:auto}.pzl-top button:hover{background:#12305f}
#fd .pzl-top svg{width:22px;height:22px}
.pzl-h{position:absolute;z-index:3;left:28%;top:1.2%;width:44%;text-align:center}
.pzl-h h1{position:relative;display:inline-flex;align-items:center;gap:1.4cqw;margin:0!important;padding:.7cqw 4.4cqw!important;font-size:clamp(24px,3.5cqw,66px)!important;line-height:1!important;letter-spacing:-.035em;text-align:left;text-shadow:0 2px 14px rgba(0,0,0,.7)}
.pzl-h h1::before{content:"";position:absolute;inset:-6% 0;border-radius:50%;border:2.5px solid #ffc98a;border-left-color:#fff1dc;border-bottom-color:rgba(255,180,100,.25);box-shadow:0 0 22px rgba(255,160,70,.65),inset 0 0 22px rgba(255,160,70,.25)}
#fd .pzl-h h1 svg{width:1.55em;height:1.95em;filter:drop-shadow(0 0 12px rgba(255,180,80,.9))}
#fd .pzl-h nav{display:flex;justify-content:center;gap:.7cqw;margin:.7cqw 0 0}#fd .pzl-h nav button{min-height:40px;padding:0 clamp(14px,1.8cqw,30px);border:1.5px solid #7fb2ff;border-radius:99px;background:rgba(6,20,52,.8);color:#f5f5f7;font:600 clamp(15px,1.45cqw,24px)/1 Inter,system-ui,sans-serif;cursor:pointer}#fd .pzl-h nav button:nth-child(2){border-color:#ffc98a}#fd .pzl-h nav button:hover{background:#0f4fb3}
#fd .pzl-t{position:absolute;z-index:3;border:0;padding:0;border-radius:clamp(14px,1.7cqw,30px);background:#0b1a38;color:#fff;transition:filter .25s,transform .35s cubic-bezier(.2,.8,.2,1);transform:perspective(1100px) var(--r)}
.pzl-t::before{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--im) var(--bp)}
.pzl-t::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,0) 22%,rgba(3,8,22,0) 40%,rgba(3,8,22,.82));box-shadow:inset 0 0 0 2px rgba(255,255,255,.22),inset 0 0 22px rgba(90,160,255,.28)}
#fd .pzl-t:hover,#fd .pzl-t:focus-visible{filter:brightness(1.18);transform:perspective(1100px) var(--r) translateY(-5px) scale(1.03);z-index:5}
.pzl-t span{position:absolute;z-index:1;left:0;right:0;bottom:8%;display:flex;align-items:center;justify-content:center;gap:.8cqw;font-size:clamp(15px,1.85cqw,32px);font-weight:600;letter-spacing:-.015em;text-shadow:0 1px 3px #000,0 2px 12px #000;white-space:nowrap}
.pzl-t.q span{top:0;bottom:0;font-size:clamp(14px,1.55cqw,26px)}.pzl-t.q i{width:1.75em;height:1.75em}.pzl-t.q::after{background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(3,8,22,.35) 30%,rgba(3,8,22,.72))}
.pzl-t i{width:2.1em;height:2.1em;border-radius:50%;display:grid;place-items:center;background:rgba(6,14,34,.72);border:1px solid rgba(150,195,255,.4);flex:0 0 auto}
#fd .pzl-t svg{width:1.4em;height:1.4em}
.pzl-g{position:absolute;z-index:2;left:36.6%;top:33%;width:26.800%;aspect-ratio:1}
.pzl-g canvas,.pzl-g .pzl-gb{position:absolute;inset:0;width:100%;height:100%;border-radius:50%}
.pzl-g::before{content:"";position:absolute;inset:0;border-radius:50%;background:#04122e;box-shadow:0 0 0 2px rgba(130,205,255,.85),0 0 34px 6px rgba(60,150,255,.8),0 0 110px 24px rgba(40,110,255,.42)}
#fd .pzl-go{position:absolute;z-index:3;inset:0;border:0;border-radius:50%;background:none;padding:0}
.pzl-rg{position:absolute;pointer-events:none;border-radius:50%;border:3px solid #ffc98a;box-shadow:0 0 14px rgba(255,160,70,.9),inset 0 0 14px rgba(255,160,70,.5)}
.pzl-rg.b{border-color:#8fc6ff;box-shadow:0 0 16px rgba(70,150,255,.95),inset 0 0 14px rgba(70,150,255,.5)}
.pzl-rg.r1{left:-17%;width:134%;top:10%;height:20%;transform:rotate(-3deg)}
.pzl-rg.r2{left:-22%;width:144%;top:38%;height:32%;transform:rotate(-4deg)}
.pzl-rg.die{z-index:0;clip-path:inset(-30px -30px 50% -30px)}.pzl-rg.fr{z-index:2;clip-path:inset(50% -30px -30px -30px)}
.pzl-f{position:absolute;z-index:1;left:-4%;right:-4%;bottom:-7%;height:27%;pointer-events:none}
.pzl-f i{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:50%;border:2px solid rgba(100,170,255,.55);box-shadow:0 0 18px rgba(60,130,255,.45),inset 0 0 26px rgba(60,130,255,.25)}
.pzl-f i:nth-child(1){width:100%;height:100%;background:radial-gradient(ellipse,#17305e 0,#0a1836 45%,#040a1a 72%)}
.pzl-f i:nth-child(2){width:84%;height:82%;border-color:rgba(255,185,110,.7);box-shadow:0 0 18px rgba(255,150,60,.45)}
.pzl-f i:nth-child(3){width:62%;height:60%}
.pzl-f i:nth-child(4){width:40%;height:38%;border-color:rgba(255,185,110,.55)}
.pzl-f i:nth-child(5){width:15%;height:19%;border:0;background:radial-gradient(ellipse,#fff6e4 0,#ffc777 40%,rgba(255,150,60,0) 72%);box-shadow:none}
.pzl-m{position:absolute;z-index:9;inset:0;display:grid;place-items:center;background:rgba(2,6,18,.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}.pzl-m[hidden]{display:none}
.pzl-m>div{width:min(430px,90%);max-height:92%;overflow:auto;border-radius:24px;background:#111113;border:1px solid #2c2c2e;padding:20px}
.pzl-m h2{margin:0 0 10px;font:700 24px/1.2 Inter,system-ui,sans-serif;color:#f5f5f7}
.pzl-m a{display:flex;justify-content:space-between;gap:12px;padding:13px 4px;border-top:1px solid #232326;color:#f5f5f7;text-decoration:none;font-size:17px;font-weight:600}.pzl-m a small{color:#a1a1a6;font-size:15px;font-weight:500}.pzl-m a:hover{color:#2997ff}
#fd .pzl-m button{width:100%;height:46px;margin-top:12px;border:0;border-radius:99px;background:#2c2c2e;font-size:16px;font-weight:600}
.pzl-c{position:relative;z-index:4;margin:0 auto;padding:10px 20px 18px;font-size:12px;line-height:1.6;color:#98989d}.pzl-c summary{cursor:pointer;min-height:30px}.pzl-c a{color:#b8c4dc}
/* schermo largo: scena intera, come un quadro 3:2 */
@container portale (min-width:760px){.pzl-s{container:scena/inline-size;position:relative;margin:0 auto;width:min(100cqw,155cqh);height:min(100cqh,72cqw)}}
/* telefono: due colonne che scorrono */
@container portale (max-width:759px){
.pzl-s{display:grid;grid-template-columns:1fr 1fr;gap:20px 18px;padding:74px 20px 26px;position:relative}
.pzl-h,.pzl-g{position:relative;left:auto;top:auto;grid-column:1/-1}.pzl-h{width:100%}.pzl-h h1{font-size:34px!important;gap:12px;padding:10px 40px!important}#fd .pzl-h nav{gap:8px;margin-top:16px}#fd .pzl-h nav button{min-height:46px;padding:0 18px;font-size:16px}
.pzl-g{width:62%;margin:10px auto 14px}.pzl-h,.pzl-g{order:-2}#fd .pzl-t:is([data-t="12"],[data-t="13"],.q){order:-1}.pzl-t.q span{top:auto;bottom:8%;font-size:14px;gap:5px}.pzl-t.q::after{background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(3,8,22,0) 40%,rgba(3,8,22,.86))}
#fd .pzl-t{position:relative;left:auto!important;top:auto!important;width:100%!important;height:auto!important;aspect-ratio:1.55;transform:none}#fd .pzl-t:is(:hover,:focus-visible){transform:scale(1.02)}
.pzl-t span{font-size:14px;gap:6px;left:4px;right:4px}.pzl-t i{width:30px;height:30px}#fd .pzl-t svg{width:19px;height:19px}.pzl-f{display:none}.pzl-top{position:absolute}}
html:not(.an-off) .pzl-t{animation:pzl-b 6s ease-in-out infinite alternate;animation-delay:var(--d)}
@keyframes pzl-b{from{translate:0 2.5px}to{translate:0 -2.5px}}
.pzl-t:hover{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){html .pzl-t{animation:none!important}}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var es=function(s){return s.replace(/&/g,"&amp;").replace(/"/g,"&quot;")},SF=function(f,w){return F.SF(f,w)};
var fatto=false,R3=null;
function build(){fatto=true;
 var HG='<svg viewBox="0 0 48 60" fill="none" aria-hidden="true"><path d="M8 4h32M8 56h32" stroke="#ffc777" stroke-width="5" stroke-linecap="round"/><path d="M12 7c0 13 9 17 9 23s-9 10-9 23h24c0-13-9-17-9-23s9-10 9-23z" stroke="#ffe7c2" stroke-width="2.200" fill="rgba(255,220,170,.12)"/><path d="M16.500 17c2 5 6 8 7.500 11 1.500-3 5.500-6 7.500-11zM14 52c1-7 6-9 10-12 4 3 9 5 10 12zM23.500 28h1v13h-1z" fill="#ffb347"/></svg>';
 P.innerHTML='<div class="pzl"><div class="pzl-s"><canvas class="pzl-sky" aria-hidden="true"></canvas><div class="pzl-top"><button type="button" data-k="pass" aria-label="Il tuo passaporto">'+SV('<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>')+'</button><button type="button" data-k="cerca" aria-label="Cerca">'+SV('<circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/>')+'</button><button type="button" data-k="off" aria-label="Usa l\u2019Atlante offline">'+SV('<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9.500a4.300 4.300 0 0 1-.5 8.500M12 12v8M9 17l3 3 3-3"/>')+'</button><button type="button" data-k="via" aria-label="Chiudi il portale">'+SV('<path d="M5 5l14 14M19 5L5 19"/>')+'</button></div>'+
 '<div class="pzl-h"><h1>'+HG+'<span>Viaggio<br>Temporale</span></h1><nav aria-label="Tre modi di usare l\u2019app"><button type="button" data-k="via">Esplora</button><button type="button" data-k="viaggia">Viaggia</button><button type="button" data-k="scopri">Scopri</button></nav></div>'+
 '<div class="pzl-f" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>'+
 '<div class="pzl-g"><div class="pzl-rg r1 die"></div><div class="pzl-rg r2 b die"></div><div class="pzl-gb"></div><div class="pzl-rg r1 fr"></div><div class="pzl-rg r2 b fr"></div><button type="button" class="pzl-go" data-k="globo" aria-label="Apri il globo storico"></button></div>'+
 T.map(function(t,i){var q=t[6],sx=q[0]+q[2]/2<48?-1:q[0]+q[2]/2>52?1:0;return '<button type="button" class="pzl-t'+(t[9].ap?" q":"")+'" data-t="'+i+'" style="left:'+q[0]+'%;top:'+q[1]+'%;width:'+q[2]+'%;height:'+q[3]+'%;--r:'+t[7]+';--d:-'+(i*1.3).toFixed(1)+'s;--im:url(&quot;'+es(SF(t[3],800))+'&quot;);--bp:'+(t[4].indexOf("/")<0?t[4]+"/cover":t[4])+';box-shadow:'+lato(sx,t[8]==="o")+'"><span><i>'+SV(t[2])+'</i>'+t[1]+'</span></button>'}).join("")+
 '</div><details class="pzl-c"><summary>Crediti delle immagini</summary>'+T.map(function(t){return '<a href="'+F.FP(t[3])+'" target="_blank" rel="noopener">'+t[5]+'</a>'}).join(" · ")+'. Terra: NASA Blue Marble, pubblico dominio.</details></div>'+
 '<div class="pzl-m" hidden role="dialog" aria-modal="true" aria-label="Scegli un mondo"><div><h2>In quale epoca vuoi entrare?</h2>'+W.map(function(w){return '<a href="'+w[0]+'.html">'+w[1]+'<small>'+w[2]+'</small></a>'}).join("")+'<button type="button" data-k="chiudi">Annulla</button></div></div>';
 cielo();terra()}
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
function globo(y){try{if(y!=null&&window.__ATLX)__ATLX.setY(y)}catch(e){}if(window.__GX){__GX.open()}}
var M=function(){return P.querySelector(".pzl-m")};
P.addEventListener("click",function(ev){if(ev.target===M()){M().hidden=true;return}var b=ev.target.closest("[data-t],[data-k]");if(!b)return;ev.stopPropagation();
 var k=b.dataset.k;if(k==="chiudi"){M().hidden=true;return}if(k==="globo")return globo();if(k==="via")return F.go("esplora");if(k==="viaggia"){M().hidden=false;M().querySelector("a").focus();return}if(k==="scopri")return F.sec("fonti");if(k==="cerca")return F.go("cerca");if(k==="pass")return F.sec("passaporto");
 if(k==="off"){var o=document.querySelector("#off-bar [data-o=info]");if(o)o.click();return}
 var a=T[+b.dataset.t][9];if(a.ap){if(window[a.ap])window[a.ap].apri();return}if(a.gx)return globo(a.y);if(a.go)return F.go(a.go);if(a.sec)return F.sec(a.sec);if(a.mondi){M().hidden=false;M().querySelector("a").focus();return}
 F.sec("arti");if(window.__ARTI)__ARTI.show(a.arte)});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&fatto&&M()&&!M().hidden)M().hidden=true});
window.__PORTALE={apri:function(){if(!fatto)build();else M().hidden=true;via()},T:T};
if(P.classList.contains("on"))window.__PORTALE.apri();
})();
