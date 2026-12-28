/* Continente per continente: una storia lunga divisa in epoche, una alla volta.
   I fatti arrivano dalle schede dell'Atlante (con le loro fonti): qui ci sono solo epoche, zone e percorsi. */
(function(){"use strict";
var A=window.__ATL,F=window.__FEED;
var C={af:{n:"Africa",t:"Africa, tutta la storia.",s:"Dalle prime piogge sul Sahara alla diga sul Nilo. Scegli un\u2019epoca e tocca i punti.",cen:[17,3],
 z:[["nord","Nord"],["ovest","Ovest"],["centro","Centro"],["est","Est e Corno"],["sud","Sud"]],
 zf:function(e){return e.la>=19.5?"nord":e.la<=-15?"sud":e.lo<10&&e.la>0?"ovest":e.lo>=30||e.la>9?"est":"centro"},
 e:[["Prima dei faraoni",-1e9,-3101,"Il Sahara \u00e8 verde, poi si secca. Si inventano vasi, si allevano mandrie."],
 ["Faraoni, Kush, Cartagine",-3100,-1,"Lungo il Nilo nascono grandi Stati. Verso sud si diffondono le lingue bantu."],
 ["Aksum, Islam, oro",0,1199,"Il Mar Rosso e il Sahara diventano strade: passano merci, libri e religioni."],
 ["Regni e imperi",1200,1599,"Mali, Etiopia, Zimbabwe, Benin, Songhai. Sulle coste arrivano i Portoghesi."],
 ["Tratta e nuovi Stati",1600,1869,"Milioni di persone sono vendute oltre mare. Intanto nascono nuovi regni."],
 ["Conquista e resistenza",1870,1944,"In pochi decenni l\u2019Europa occupa quasi tutto. Molti combattono."],
 ["Indipendenze",1945,1989,"Decine di Paesi si liberano. Restano confini disegnati da altri."],
 ["Fino a oggi",1990,9999,"Fine dell\u2019apartheid, guerre, diritti, unione, energia."]],
 o:["Prima di tutto questo","I resti pi\u00f9 antichi di Homo sapiens finora trovati vengono da Jebel Irhoud, in Marocco: circa 315.000 anni.","origini"],
 st:["africa","nilo","regni","tratta","resistenza","africalib","africaoggi","congo"],
 m:"Le grandi citt\u00e0 swahili, l\u2019Etiopia di Gondar, l\u2019Africa nelle due guerre mondiali, la strage di Sharpeville, la carestia etiope del 1984, la rumba congolese, il calcio e l\u2019atletica, gli scienziati di oggi."},
as:{n:"Asia",t:"Asia, tutta la storia.",s:"Dai primi villaggi al Paese pi\u00f9 popoloso del mondo. Scegli un\u2019epoca e tocca i punti.",cen:[84,28],sc:.62,
 z:[["ovest","Vicino Oriente"],["centro","Centro e India"],["est","Est"],["sud","Sud-est"]],zf:function(e){return e.lo<60?"ovest":e.lo<92?"centro":e.la<22?"sud":"est"},
 e:[["Primi villaggi",-1e9,-3301,"Si smette di spostarsi. Nascono templi, muri, campi coltivati."],
 ["Citt\u00e0 e scrittura",-3300,-551,"Uruk, l\u2019Indo, gli Shang: le prime citt\u00e0, i primi segni, le prime leggi."],
 ["Grandi imperi",-550,599,"Persiani, Maurya, Qin, Han, Gupta. Le strade cominciano a unirli."],
 ["Vie della seta e Islam",600,1199,"Da Baghdad a Chang\u2019an viaggiano carta, numeri, medicine e religioni."],
 ["Mongoli e navigatori",1200,1499,"Il pi\u00f9 grande impero di terra, poi le grandi flotte."],
 ["Imperi della polvere da sparo",1500,1756,"Ottomani, Moghul, Qing e il Giappone dei Tokugawa."],
 ["Colonie e resistenze",1757,1944,"L\u2019Europa prende quasi tutto. India, Cina e Giappone rispondono in modi diversi."],
 ["Stati nuovi",1945,1989,"Finite le colonie, nascono Paesi, confini e nuove guerre."],
 ["Fino a oggi",1990,9999,"Crescita, disastri, scienza e conflitti ancora aperti."]],
 st:["mesop","seta","cina","india","giappone","sudest","vicini","mongoli","medio","gaza"],
 m:"Per ora usa le schede che l\u2019Atlante ha gi\u00e0: l\u2019approfondimento dell\u2019Asia \u00e8 il prossimo passo. Mancano per esempio Hittiti, Persepoli, il Vijayanagara, il Tibet, la rivolta dei Taiping, le due Coree di oggi, il Bangladesh, il cinema giapponese."},
eu:{n:"Europa",t:"Europa, tutta la storia.",s:"Dalle prime tombe d\u2019oro all\u2019Unione. Scegli un\u2019epoca e tocca i punti.",cen:[14,51],sc:2.1,
 z:[["nord","Nord"],["ovest","Ovest"],["centro","Centro"],["est","Est"],["sud","Sud"]],zf:function(e){return e.la>=54?"nord":e.lo>=19&&e.la>=44?"est":e.la<46.5&&(e.lo>=7||e.la<44)?"sud":e.lo<8?"ovest":"centro"},
 e:[["Pietre e palazzi",-1e9,-777,"Villaggi, metalli, monumenti. A Creta i primi palazzi."],
 ["Grecia e Roma",-776,475,"Citt\u00e0, filosofi, legioni. Il Mediterraneo diventa un solo mondo."],
 ["Medioevo",476,1399,"Regni nuovi, monasteri, universit\u00e0, commerci e la peste."],
 ["Rinascimento e scoperte",1400,1599,"Arte, stampa, navi, chiese divise."],
 ["Re, scienza e lumi",1600,1788,"Guerre di religione, telescopi, enciclopedie."],
 ["Rivoluzioni e industria",1789,1913,"Diritti, macchine, nazioni. E colonie negli altri continenti."],
 ["Due guerre mondiali",1914,1945,"Trent\u2019anni di guerre, dittature e stermini."],
 ["Un\u2019Europa divisa",1946,1988,"Ricostruzione, blocco dell\u2019Est e dell\u2019Ovest, primi passi insieme."],
 ["Dal Muro a oggi",1989,9999,"L\u2019Unione cresce. Tornano anche le guerre."]],
 st:["greci","roma","medioevo","rina","rivo","italia","guerre","fredda","europa","ucraina"],
 m:"L\u2019Europa ha gi\u00e0 pi\u00f9 schede di ogni altro continente. Ne mancano per\u00f2 molte su Balcani, Paesi baltici, Polonia, Portogallo e Scandinavia."},
am:{n:"Americhe",t:"Americhe, tutta la storia.",s:"Dalle prime zucche coltivate alla Luna. Scegli un\u2019epoca e tocca i punti.",cen:[-80,14],sc:.56,
 z:[["nord","Nord"],["centro","Messico e Caraibi"],["sud","Sud"]],zf:function(e){return e.la>=28?"nord":e.la>=8?"centro":"sud"},
 e:[["Prime colture e citt\u00e0",-1e9,-1,"Mais, zucche, piramidi: un mondo che cresce senza contatti con gli altri."],
 ["Maya, Moche, Nazca",0,899,"Citt\u00e0, calendari e disegni nel deserto."],
 ["Prima di Colombo",900,1491,"Aztechi, Inca, Pueblo. E un breve arrivo dei Vichinghi."],
 ["Conquista e colonie",1492,1775,"Malattie, argento, piantagioni e persone schiavizzate."],
 ["Indipendenze",1776,1864,"Nascono Stati liberi, ma non per tutti."],
 ["Terre, migranti, macchine",1865,1928,"Ferrovie, invenzioni, nuove musiche. I popoli nativi perdono quasi tutto."],
 ["Crisi, guerra, diritti",1929,1968,"Dal crollo di Wall Street alle marce."],
 ["Dalla Luna a oggi",1969,9999,"Computer, colpi di Stato, clima, spazio."]],
 st:["precol","imperiam","mondi","tratta","usa","latina","danza","spazio"],
 m:"Per ora usa le schede che l\u2019Atlante ha gi\u00e0. Mancano per esempio i popoli amazzonici, Sim\u00f3n Bol\u00edvar, il Canada moderno, Argentina e Brasile del Novecento, Frida Kahlo e la bossa nova."},
oc:{n:"Oceania",t:"Oceania, tutta la storia.",s:"Navigatori, isole, colonie e diritti. Scegli un\u2019epoca e tocca i punti.",cen:[166,-16],sc:.74,
 z:[["aus","Australia"],["nz","Nuova Zelanda"],["isole","Isole del Pacifico"]],zf:function(e){return e.lo>160&&e.la<-32?"nz":e.lo>0&&e.lo<155&&(e.la<-10||e.lo<100)?"aus":"isole"},
 e:[["I primi navigatori",-1e9,999,"Prima gli orti della Nuova Guinea, poi canoe che attraversano il Pacifico."],
 ["Le grandi traversate",1000,1605,"Hawaii, Rapa Nui, Aotearoa: le ultime terre raggiunte dagli esseri umani."],
 ["Arrivano gli europei",1606,1839,"Esploratori, mercanti, prigionieri."],
 ["Colonie e trattati",1840,1900,"Accordi promessi e non mantenuti, oro, guerre."],
 ["Nazioni e bombe",1901,1959,"Nuovi Stati, due guerre mondiali, test nucleari."],
 ["Indipendenze e diritti",1960,9999,"Isole libere, terre restituite, mare che sale."]],
 st:["oceania","pacifico","australia"],
 m:"\u00c8 il continente con meno schede. Mancano soprattutto i popoli aborigeni prima del 1770, la Papua di oggi, la Nuova Caledonia, Tahiti e la musica e l\u2019arte del Pacifico."}};
window.__CT={C:C};if(!A||!F||!window.d3)return;
var H=document.documentElement,D3=d3.geo,COL={nord:"#ffcf7a",ovest:"#4fd78a",centro:"#c58bff",est:"#64b5ff",sud:"#ff8a5c",aus:"#ffcf7a",nz:"#64b5ff",isole:"#4fd78a"};
var es=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")},fy=function(y){return y<0?-y+" a.C.":String(y)},cv=function(y){return y<0?-y+" a.C.":String(y)};
var O=document.createElement("div");O.id="ct";O.hidden=true;O.setAttribute("role","dialog");O.setAttribute("aria-modal","true");O.setAttribute("aria-label","Continente per continente");document.body.appendChild(O);
var K=null,ep=0,zo="",back=null,land=null,pos=[],pr=D3.orthographic().clipAngle(90).precision(.5),pt=D3.path().projection(pr);
function tutti(){return A.E.filter(function(e){return!e.hid&&!e.wd&&e.c===K.k}).sort(function(a,b){return a.y-b.y})}
function lista(i,z){var r=K.e[i];return tutti().filter(function(e){return e.y>=r[1]&&e.y<=r[2]&&(!z||K.zf(e)===z)})}
function mappa(){var c=O.querySelector("canvas");if(!c)return;var w=c.clientWidth,h=c.clientHeight;if(!w)return;var d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;var g=c.getContext("2d");g.scale(d,d);
 try{if(!land){var t=Datamap.prototype.worldTopo;land=topojson.feature(t,t.objects.world)}}catch(x){return}
 var R=Math.min(w,h)*.78*(K.sc||1);pr.scale(R).translate([w/2,h/2]).rotate([-K.cen[0],-K.cen[1]]);pt.context(g);
 g.beginPath();pt({type:"Sphere"});g.fillStyle="#0a1524";g.fill();g.beginPath();pt(land);g.fillStyle=g.strokeStyle="#2f5646";g.fill();g.lineWidth=1;g.stroke();
 pos=[];var on={};lista(ep,zo).forEach(function(e){on[e.id]=1});
 tutti().forEach(function(e){if(D3.distance([e.lo,e.la],K.cen)>1.45)return;var q=pr([e.lo,e.la]);if(!q)return;if(!on[e.id]){g.beginPath();g.arc(q[0],q[1],2,0,7);g.fillStyle="rgba(255,255,255,.22)";g.fill()}});
 lista(ep,zo).forEach(function(e){if(D3.distance([e.lo,e.la],K.cen)>1.45)return;var q=pr([e.lo,e.la]),k=0;while(k<14&&pos.some(function(p){return Math.hypot(p[0]-q[0],p[1]-q[1])<13})){q=[q[0]+13*Math.cos(k*2.2),q[1]+13*Math.sin(k*2.2)];k++}
  pos.push([q[0],q[1],e.id]);g.beginPath();g.arc(q[0],q[1],7,0,7);g.fillStyle=COL[K.zf(e)];g.fill();g.lineWidth=2;g.strokeStyle="#000";g.stroke()})}
function epoca(){var r=K.e[ep],l=lista(ep,zo),P=O.querySelector(".ct-p");
 [].forEach.call(O.querySelectorAll("[data-e]"),function(b){var s=+b.dataset.e===ep;b.setAttribute("aria-pressed",s);if(s){var n=b.parentNode;n.scrollTo({left:b.offsetLeft-n.clientWidth/2+b.offsetWidth/2,behavior:"smooth"})}});
 P.innerHTML='<h2 tabindex="-1">'+es(r[0])+'</h2><p class="ct-y">'+(ep?(r[1]?cv(r[1]):"dall\u2019anno 1")+" \u2013 "+(r[2]>3000?"oggi":cv(r[2])):"fino al "+cv(K.e[1][1]||1))+'</p><p class="ct-s">'+es(r[3])+'</p><div class="ct-z" role="group" aria-label="Zona">'+[["","Tutta"]].concat(K.z).map(function(z){var n=lista(ep,z[0]).length;return n?'<button type="button" data-z="'+z[0]+'" aria-pressed="'+(z[0]===zo)+'">'+(z[0]?'<i style="background:'+COL[z[0]]+'"></i>':"")+z[1]+'</button>':""}).join("")+'</div>';
 var q=!ep&&K.o&&!zo?'<li><button type="button" class="ct-o" data-or="'+K.o[2]+'"><span><small>'+es(K.o[0])+'</small><b>'+es(K.o[1])+'</b></span></button></li>':"";
 O.querySelector(".ct-l").innerHTML=q+l.map(function(e){var m=F.img(e.n);return'<li><button type="button" data-id="'+e.id+'">'+(m?'<img loading="lazy" alt="" src="'+es(F.SF(m.f,500))+'" style="object-position:'+m.p+'">':'<em style="background:'+COL[K.zf(e)]+'"></em>')+'<span><small style="color:'+COL[K.zf(e)]+'">'+fy(e.y)+'</small><b>'+es(e.n)+'</b></span></button></li>'}).join("");
 O.querySelector(".ct-n").innerHTML=ep<K.e.length-1?'<button type="button" data-e="'+(ep+1)+'" data-su="1">Poi: '+es(K.e[ep+1][0])+' \u203a</button>':'<button type="button" data-e="0" data-su="1">Ricomincia dall\u2019inizio</button>';mappa()}
function pagina(k){K=C[k];K.k=k;ep=0;zo="";var S=(window.__STORIE&&__STORIE.L)||[],T=tutti();
 O.innerHTML='<div class="ct-t"><button type="button" data-x="1">\u2039 Chiudi</button><nav aria-label="Continenti">'+["af","as","eu","am","oc"].map(function(x){return'<button type="button" data-c="'+x+'"'+(x===k?' aria-current="true"':"")+'>'+C[x].n+'</button>'}).join("")+'</nav></div><div class="ct-w"><header><h1 tabindex="-1">'+es(K.t)+'</h1><p>'+es(K.s)+'</p></header><nav class="ct-e" aria-label="Epoche">'+K.e.map(function(r,i){return'<button type="button" data-e="'+i+'">'+es(r[0])+'</button>'}).join("")+'</nav><div class="ct-g"><canvas aria-hidden="true"></canvas><div class="ct-p" aria-live="polite"></div></div><ul class="ct-l"></ul><div class="ct-n"></div>'+
 '<section class="ct-st"><h2>Le storie da seguire</h2><div>'+K.st.map(function(s){for(var i=0;i<S.length;i++)if(S[i].k===s)return'<button type="button" data-s="'+i+'"><b>'+es(S[i].t)+'</b><small>'+S[i].e.length+' tappe</small></button>';return""}).join("")+'</div></section><details><summary>Che cosa manca ancora</summary><p>'+T.length+' fatti sono tanti, ma non sono tutta la storia di un continente. '+es(K.m)+'</p></details></div>';
 O.scrollTop=0;epoca();O.querySelector("h1").focus({preventScroll:true})}
function apri(k){k=C[k]?k:"af";if(O.hidden){back=document.activeElement;O.hidden=false;H.style.overflow="hidden";try{history.pushState(Object.assign({},history.state,{ct:1}),"")}catch(x){}}pagina(k)}
function via(){if(O.hidden)return;O.hidden=true;O.innerHTML="";H.style.overflow="";if(back&&back.isConnected)back.focus({preventScroll:true})}
function chiudi(f){via();if(history.state&&history.state.ct){if(f)addEventListener("popstate",function(){setTimeout(f,60)},{once:true});history.back()}else if(f)f()}
var md=function(){return H.classList.contains("mdopen")};
addEventListener("popstate",function(e){if(O.hidden||(e.state&&e.state.ct))return;e.stopImmediatePropagation();via()},true);
addEventListener("resize",function(){if(!O.hidden)mappa()});
O.addEventListener("click",function(e){if(e.target.tagName==="CANVAS"){var b=e.target.getBoundingClientRect(),d=26,h=null;pos.forEach(function(p){var k=Math.hypot(p[0]-e.clientX+b.left,p[1]-e.clientY+b.top);if(k<d){d=k;h=p[2]}});if(h!=null)A.openModal(h);return}
 b=e.target.closest("button");if(!b)return;var s=b.dataset;if(s.x)return chiudi();if(s.id)return A.openModal(+s.id);if(s.c)return pagina(s.c);
 if(s.e!=null){ep=+s.e;zo="";epoca();if(s.su){var n=O.querySelector(".ct-e");O.scrollTop=n.offsetTop-60;O.querySelector(".ct-p h2").focus({preventScroll:true})}return}
 if(s.z!=null){zo=s.z;epoca();return O.querySelector('[data-z="'+zo+'"]').focus({preventScroll:true})}
 if(s.or)return chiudi(function(){F.sec(s.or)});if(s.s)return chiudi(function(){F.go("storie");F.goS(+s.s,0)})});
addEventListener("keydown",function(e){if(O.hidden||md())return;if(e.key==="Escape"){e.stopImmediatePropagation();e.preventDefault();chiudi()}else if(e.key==="Tab"){var f=[].slice.call(O.querySelectorAll("button,summary")),a=document.activeElement;if(e.shiftKey&&(a===f[0]||a.tagName==="H1")){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}}},true);
var st=document.createElement("style");st.textContent=`
#ct{position:fixed;inset:0;z-index:400;background:#000;color:#f5f5f7;overflow-y:auto;overscroll-behavior:contain;font:400 18px/1.5 Inter,system-ui,sans-serif}#ct[hidden]{display:none!important}
#ct button{font-family:inherit;cursor:pointer;border:0;color:inherit}#ct :is(button,summary):focus-visible{outline:3px solid #6cb4ff;outline-offset:3px}#ct :is(h1,h2){outline:0;text-shadow:none;color:#f5f5f7}
#ct .ct-t{position:sticky;top:0;z-index:3;padding:10px 20px;background:rgba(0,0,0,.82);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}#ct .ct-t button{min-height:44px;padding:0 16px;border-radius:99px!important;background:#1c1c1e;font-size:17px}
#ct .ct-t{display:flex;align-items:center;gap:10px}#ct .ct-t>button{flex:none}#ct .ct-t nav{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none}#ct .ct-t nav button{flex:none;padding:0 13px;background:none;color:#a1a1a6}#ct .ct-t nav [aria-current]{color:#f5f5f7;font-weight:650;background:#2c2c2e}
#ct .ct-w{max-width:1180px;margin:0 auto;padding:24px 28px 80px}#ct h1{margin:0 0 12px!important;font:700 clamp(40px,7vw,78px)/1.02 Inter,system-ui,sans-serif!important;letter-spacing:-.045em}#ct header p{max-width:34em;margin:0 0 24px;color:#c7c7cc;font-size:clamp(18px,2vw,21px)}
#ct .ct-e{position:relative;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -28px;padding:4px 28px 14px}#ct .ct-e::-webkit-scrollbar{display:none}#ct .ct-e button{flex:none;min-height:46px;padding:0 18px;border-radius:99px!important;background:#1c1c1e;font-size:17px;font-weight:600;white-space:nowrap}#ct .ct-e button[aria-pressed=true]{background:#f5f5f7;color:#000}
#ct .ct-g{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:40px;align-items:center;margin:8px 0 26px}#ct canvas{display:block;width:100%;height:440px;border-radius:28px;cursor:pointer}
#ct .ct-p h2{margin:0;font:700 clamp(28px,3.6vw,46px)/1.08 Inter,system-ui,sans-serif;letter-spacing:-.035em}#ct .ct-y{margin:6px 0 10px;color:#ffcf7a;font-weight:600}#ct .ct-s{margin:0 0 20px;font-size:clamp(18px,1.9vw,22px);line-height:1.4;color:#d1d1d6}
#ct .ct-z{display:flex;flex-wrap:wrap;gap:8px}#ct .ct-z button{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 15px;border-radius:99px!important;background:#121214;font-size:16px}#ct .ct-z i{width:9px;height:9px;border-radius:50%}#ct .ct-z button[aria-pressed=true]{background:#3a3a3c;font-weight:600}
#ct .ct-l{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}#ct .ct-l li{margin:0}#ct .ct-l button{display:flex;flex-direction:column;width:100%;height:100%;padding:0;overflow:hidden;border-radius:22px!important;background:#121214;text-align:left}#ct .ct-l button:hover{background:#1f1f22}#ct .ct-l img{display:block;width:100%;height:168px;object-fit:cover;background:#1c1c1e}#ct .ct-l em{height:4px;width:100%}#ct .ct-l span{padding:14px 18px 18px}#ct .ct-l small{display:block;font-size:16px;font-weight:600}#ct .ct-l b{display:block;margin-top:3px;font-size:19px;line-height:1.25;font-weight:600}#ct .ct-l .ct-o{background:#1d2a22;justify-content:center}
#ct .ct-n button{width:100%;min-height:58px;margin:18px 0 0;border-radius:99px!important;background:#f5f5f7;color:#000!important;font-size:19px;font-weight:650}
#ct .ct-st{margin:54px 0 0}#ct .ct-st h2{margin:0 0 16px;font:700 28px/1.15 Inter,system-ui,sans-serif;letter-spacing:-.03em}#ct .ct-st div{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr));gap:10px}#ct .ct-st button{min-height:84px;padding:14px 20px;border-radius:22px!important;background:#121214;text-align:left}#ct .ct-st button:hover{background:#1f1f22}#ct .ct-st b{display:block;font-size:19px;line-height:1.25;font-weight:600}#ct .ct-st small{color:#a1a1a6;font-size:15px}
#ct details{margin:40px 0 0;border-top:1px solid #2c2c2e;padding-top:8px}#ct summary{min-height:48px;display:flex;align-items:center;font-weight:600;cursor:pointer}#ct summary::after{content:"+";margin-left:auto;color:#a1a1a6;font-size:24px;font-weight:400}#ct details[open] summary::after{content:"\u2212"}#ct details p{max-width:44em;color:#c7c7cc}
@media(max-width:820px){#ct .ct-w{padding:14px 20px 90px}#ct .ct-e{margin:0 -20px;padding:4px 20px 12px}#ct .ct-g{display:block}#ct canvas{height:min(88vw,380px);border-radius:22px;margin-bottom:18px}#ct .ct-l{grid-template-columns:1fr}#ct .ct-l button{flex-direction:row;align-items:center;min-height:98px}#ct .ct-l img{width:98px;height:98px;flex:none}#ct .ct-l em{width:5px;height:98px;flex:none}#ct .ct-l span{padding:10px 16px}#ct .ct-l b{font-size:18px}}
#fd .fz-tg .ct-tl{order:2}#fd .ct-tl{grid-column:1/-1;position:relative;overflow:hidden;min-height:190px;padding:20px;border:0;border-radius:22px;background:#0b1712;color:#f5f5f7;text-align:left;cursor:pointer;display:flex;align-items:flex-end}#fd .ct-tl img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.62}#fd .ct-tl span{position:relative;font:600 22px/1.2 Inter,system-ui,sans-serif;text-shadow:0 1px 10px #000,0 0 3px #000}#fd .ct-tl small{display:block;margin-top:4px;font-weight:400;font-size:15px;color:#e5e5ea}`;document.head.appendChild(st);
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-cont]");if(b){e.preventDefault();e.stopPropagation();apri(b.dataset.cont)}},true);
Object.assign(window.__CT,{apri:apri,chiudi:chiudi,vai:function(i,z){ep=i;zo=z||"";epoca()}});
var pe=document.querySelector('#fd [data-p="esplora"]');function metti(){var g=pe.querySelector(".fz-tg");if(!g||pe.querySelector(".ct-tl"))return;var b=document.createElement("button"),m=F.img("Le chiese nella roccia di Lalibela");b.type="button";b.className="ct-tl";b.dataset.cont="af";b.innerHTML=(m?'<img loading="lazy" alt="" src="'+es(F.SF(m.f,1000))+'">':"")+"<span>Continente per continente<small>Cinque lunghe storie, divise in epoche</small></span>";g.insertBefore(b,g.firstChild)}
if(pe){new MutationObserver(metti).observe(pe,{childList:true});metti()}
var q=/[?&]continente(?:=([a-z]+))?(?:&|$)/.exec(location.search);if(q)setTimeout(function(){try{history.replaceState(history.state,"",location.pathname+location.hash)}catch(x){}apri(q[1])},300);
})();
