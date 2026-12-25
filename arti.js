/* Atlante – Storia delle arti: un racconto per ogni arte + le tappe documentate dell'Atlante */
(function(){
"use strict";
if(document.getElementById("arti"))return;
var A=[
{k:"mu",n:"Musica",ic:"♪",bib:"mus",c:"#ff9f43",cap:[
["Le origini","fino al 3000 a.C.","La musica è più antica della scrittura. I flauti d'osso più antichi, trovati in Europa, hanno decine di migliaia di anni; quelli di Jiahu, in Cina, circa novemila. Si suonava e si cantava per i riti, il lavoro e la festa."],
["Le grandi civiltà antiche","3000 a.C. – 500 d.C.","In Mesopotamia ed Egitto compaiono arpe e lire; i Greci studiano i rapporti numerici tra i suoni e fanno della musica una parte dell'educazione. Anche in Cina e in India nascono sistemi musicali e teorie proprie."],
["Il Medioevo","500 – 1400","In Europa il canto gregoriano accompagna la liturgia. Intorno al 1025 Guido d'Arezzo mette le note sul rigo e dà loro un nome: per la prima volta una melodia si può leggere senza averla mai sentita. Poi nasce la polifonia, più voci insieme."],
["Rinascimento e Barocco","1400 – 1750","La polifonia raggiunge l'equilibrio di Palestrina; tra Firenze e Mantova nasce l'opera, con l'Orfeo di Monteverdi (1607). Il Barocco è l'epoca di Vivaldi, Händel e Bach."],
["Dal Classicismo al Romanticismo","1750 – 1900","Haydn, Mozart e Beethoven danno forma alla sinfonia e all'orchestra moderna. L'Ottocento è il secolo dell'opera di Verdi e Wagner e delle scuole nazionali, dalla Russia alla Boemia."],
["Il Novecento e oggi","1900 – oggi","Il disco e la radio portano la musica in ogni casa. Dalle comunità afroamericane nascono blues e jazz, poi rock, soul e hip hop; dalla Giamaica il reggae. Oggi la musica viaggia in streaming in tutto il mondo."]]},
{k:"da",n:"Danza",ic:"✦",bib:"dan",c:"#ff6b9d",cap:[
["Rito e comunità","dalla preistoria","La danza esiste in tutte le culture conosciute: le più antiche immagini di persone che danzano sono dipinte sulle rocce. Si danzava per gli dei, per la caccia, per i matrimoni e per stare insieme."],
["Le danze dell'antichità","3000 a.C. – 500 d.C.","In Egitto si danzava nei templi; nella tragedia greca il coro canta e danza. In India il Natyashastra, antico trattato su teatro e danza, fissa gesti ed espressioni ancora usati nelle danze classiche indiane."],
["Le corti e la nascita del balletto","1400 – 1700","Nelle corti italiane e francesi la danza diventa spettacolo. Nel 1581 il Ballet comique de la Reine unisce poesia, musica e danza; Luigi XIV, grande ballerino, fonda nel 1661 un'Accademia reale di danza."],
["Il balletto romantico","1800 – 1900","Le ballerine salgono sulle punte e il balletto racconta storie fantastiche. In Russia Čajkovskij e Petipa creano Il lago dei cigni e Lo schiaccianoci."],
["La danza moderna","1900 – oggi","I Balletti russi scandalizzano Parigi con la Sagra della primavera (1913); Isadora Duncan e Martha Graham inventano la danza moderna. Intanto nascono e girano il mondo il tango, la samba e, negli anni Settanta a New York, l'hip hop."]]},
{k:"fo",n:"Fotografia",ic:"◉",bib:"fot",c:"#64d2ff",cap:[
["La camera oscura","prima del 1800","Da secoli si sa che la luce, passando da un piccolo foro in una stanza buia, proietta un'immagine capovolta. I pittori del Rinascimento usano la camera oscura per disegnare, ma l'immagine svanisce."],
["Fissare la luce","1826 – 1840","Intorno al 1826-1827 Nicéphore Niépce riesce a fissare la vista dalla sua finestra; nel 1839 il dagherrotipo di Daguerre rende la fotografia pratica, e in Inghilterra Talbot inventa il negativo da cui stampare molte copie."],
["Il secolo dell'immagine","1840 – 1900","Nascono gli studi di ritratto in ogni città, le foto di viaggio e di guerra. Nel 1888 la Kodak mette in vendita una macchina semplice per tutti."],
["Il fotogiornalismo","1900 – 1970","Le macchine piccole e la pellicola 35 mm portano i fotografi in strada e al fronte. Fotografie come Migrant Mother di Dorothea Lange mostrano la vita della gente; arriva il colore, e nel 1968 Earthrise mostra la Terra vista dalla Luna."],
["Il digitale","1975 – oggi","La prima macchina fotografica digitale è degli anni Settanta; con gli smartphone, oggi, ogni giorno si scattano miliardi di fotografie."]]},
{k:"ci",n:"Cinema",ic:"▶",bib:"cin",c:"#ffd60a",cap:[
["Prima del cinema","fino al 1895","Lanterne magiche, giocattoli ottici e le fotografie in sequenza dei cavalli in corsa di Muybridge preparano l'idea dell'immagine in movimento."],
["I pionieri","1895 – 1915","Nel 1895 i fratelli Lumière proiettano i loro film a Parigi davanti a un pubblico pagante. Méliès inventa i trucchi e i viaggi fantastici; il cinema arriva presto in tutto il mondo, fino all'India di Phalke (1913)."],
["Il muto","1915 – 1927","Nasce Hollywood con i suoi divi, Chaplin e Keaton fanno ridere il mondo, in Germania e in Unione Sovietica il cinema sperimenta nuovi linguaggi."],
["Il sonoro e il colore","1927 – 1960","Con Il cantante di jazz (1927) il cinema parla; poi arriva il colore. Dopo la guerra il neorealismo italiano gira nelle strade vere; in Giappone e in India nascono grandi autori."],
["Il cinema del mondo","1960 – oggi","Nuove onde in Europa, Bollywood, il cinema africano e Nollywood; poi la televisione, gli effetti digitali e lo streaming cambiano il modo di fare e vedere film."]]},
{k:"te",n:"Teatro",ic:"◐",bib:"tea",c:"#bf5af2",cap:[
["La Grecia e Roma","V secolo a.C. – V d.C.","Ad Atene nascono la tragedia e la commedia, con Eschilo, Sofocle, Euripide e Aristofane, recitate in grandi teatri all'aperto durante le feste di Dioniso. Roma ama la commedia di Plauto."],
["I teatri dell'Asia","dal I millennio","In India il teatro sanscrito ha il suo trattato, il Natyashastra, e il suo poeta, Kalidasa. In Giappone nascono il Nō, verso il 1400, e il kabuki (1603); in Cina l'opera unisce canto, recitazione e acrobazia."],
["Dal Medioevo al Rinascimento","1000 – 1650","Le sacre rappresentazioni portano la Bibbia sulle piazze; in Italia gli attori della commedia dell'arte improvvisano con le maschere. È l'epoca di Shakespeare al Globe, di Lope de Vega in Spagna e poi di Molière in Francia."],
["Il teatro moderno","1700 – oggi","Goldoni riforma la commedia, Ibsen e Čechov portano in scena la vita di tutti i giorni, Pirandello, Brecht e Beckett rompono le regole del palcoscenico."]]},
{k:"le",n:"Letteratura",ic:"❡",bib:"let",c:"#30d158",cap:[
["Le prime storie scritte","fino all'800 a.C.","Con la scrittura le storie non si perdono più: in Mesopotamia l'Epopea di Gilgamesh, in Egitto racconti e inni, in India i Veda."],
["I classici antichi","800 a.C. – 500 d.C.","Omero canta Achille e Ulisse; Atene inventa il teatro, Roma ha Virgilio e Ovidio. In India nascono il Mahabharata e il Ramayana, in Cina si raccolgono i classici confuciani."],
["Il Medioevo nel mondo","500 – 1450","In Cina è l'età d'oro della poesia Tang; in Giappone Murasaki Shikibu scrive il Genji monogatari; nel mondo islamico si raccolgono le Mille e una notte; in Italia Dante, Petrarca e Boccaccio."],
["Stampa e romanzo","1450 – 1800","La stampa moltiplica i libri. Cervantes scrive il Don Chisciotte, Shakespeare le sue tragedie; nel Settecento nasce il romanzo moderno."],
["Dall'Ottocento a oggi","1800 – oggi","Il grande romanzo dell'Ottocento, da Manzoni a Tolstoj e Dostoevskij; poi Kafka, Proust e Joyce. Nel Novecento entrano nella letteratura mondiale le voci dell'Asia, dell'Africa e dell'America Latina, da Tagore a García Márquez."]]},
{k:"pi",n:"Pittura e arti visive",ic:"◆",bib:"art",c:"#ff453a",cap:[
["Le pitture nelle grotte","decine di migliaia di anni fa","I primi pittori dipingono animali, mani e figure sulle pareti delle grotte, dall'Indonesia all'Europa: sono tra le più antiche opere d'arte dell'umanità."],
["L'arte delle civiltà antiche","3000 a.C. – 500 d.C.","Tombe egizie dipinte, vasi greci, affreschi romani come quelli di Pompei; in Cina la pittura su seta, in India le grotte dipinte di Ajanta."],
["Medioevo e Asia","500 – 1400","Icone bizantine e manoscritti miniati in Europa, poi Giotto che dà corpo ed emozione alle figure. In Cina i grandi paesaggi dei Song, nel mondo islamico l'arte della miniatura."],
["Il Rinascimento","1400 – 1600","A Firenze nasce la prospettiva; Leonardo, Michelangelo e Raffaello portano l'arte italiana al suo apice, mentre nelle Fiandre la pittura a olio diventa perfetta."],
["Dal Barocco all'Impressionismo","1600 – 1900","Caravaggio, Rembrandt e Velázquez dipingono luce e ombra; in Giappone le stampe di Hokusai, che arrivate in Europa ispirano gli impressionisti a dipingere la luce all'aria aperta."],
["L'arte moderna","1900 – oggi","Picasso e il cubismo, l'astrazione, il surrealismo, i murales messicani, la pop art: l'arte cambia linguaggio più volte in un solo secolo, fino alla fotografia, al video e al digitale."]]}
];
var css=`
#arti .ar-tabs{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:0 auto 40px;max-width:980px}
#arti .ar-tabs button{border-radius:980px!important;padding:10px 18px!important;font-size:15px!important}
#arti .ar-tabs button[aria-pressed=true]{background:#0071e3!important;border-color:#0071e3!important;color:#fff!important}
#arti .ar-body{max-width:980px;margin:0 auto}
#arti .ar-hd{display:flex;align-items:center;gap:16px;margin-bottom:26px}
#arti .ar-ic{width:56px;height:56px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:28px;color:#000;background:var(--ac);flex:0 0 auto}
#arti .ar-hd h3{font-size:clamp(28px,3.6vw,44px)!important;margin:0!important;font-weight:700;letter-spacing:-.03em}
#arti .ar-badge{display:inline-block;font-size:12px;font-weight:600;color:#ffd60a;border:1px solid #4a3f00;background:#1f1a00;border-radius:980px;padding:4px 10px;margin-top:6px}
#arti .ar-caps{position:relative;padding-left:28px;border-left:2px solid #1f1f22}
#arti .ar-cap{position:relative;margin:0 0 30px}
#arti .ar-cap::before{content:"";position:absolute;left:-36px;top:6px;width:14px;height:14px;border-radius:50%;background:var(--ac);box-shadow:0 0 0 4px #000}
#arti .ar-cap small{display:block;font-size:13px;font-weight:600;color:#86868b;letter-spacing:.04em;text-transform:uppercase;margin-bottom:4px}
#arti .ar-cap b{display:block;font-size:22px;letter-spacing:-.02em;color:#f5f5f7;margin-bottom:6px}
#arti .ar-cap p{margin:0;color:#a1a1a6;font-size:17px;line-height:1.55;max-width:760px}
#arti .ar-tp{margin-top:40px}
#arti .ar-tp h4{font-size:20px;margin:0 0 6px;color:#f5f5f7}
#arti .ar-tp p.m{color:#86868b;font-size:14px;margin:0 0 16px}
#arti .ar-row{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:10px;scrollbar-width:thin}
#arti .ar-ev{flex:0 0 220px;scroll-snap-align:start;text-align:left;background:#0b0b0d!important;border:1px solid #1f1f22!important;border-radius:20px!important;padding:18px!important;cursor:pointer;min-height:130px;display:flex;flex-direction:column;gap:8px;transition:transform .3s,border-color .3s}
#arti .ar-ev:hover{transform:translateY(-4px);border-color:var(--ac)!important}
#arti .ar-ev .y{font-size:26px;font-weight:700;letter-spacing:-.03em;color:var(--ac)}
#arti .ar-ev .t{font-size:15px;color:#f5f5f7;line-height:1.35;font-weight:600}
#arti .ar-ev .g{font-size:12px;color:#30d158;margin-top:auto}
#arti .ar-bib{margin-top:26px;font-size:14px;color:#86868b}
#arti .ar-bib b{color:#d2d2d7}
@media (max-width:700px){#arti .ar-caps{padding-left:20px}#arti .ar-cap::before{left:-28px}}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var S=document.createElement("section");S.className="band";S.id="arti";
S.innerHTML='<div class="in"><h2>Storia delle arti</h2><p class="lede">Musica, danza, fotografia, cinema, teatro, letteratura e pittura: per ogni arte un racconto dall\u2019origine a oggi, e le tappe dell\u2019Atlante con le loro fonti.</p><div class="ar-tabs" role="tablist"></div><div class="ar-body" aria-live="polite"></div></div>';
var ref=document.getElementById("griglia")||document.getElementById("linea");
if(!ref)return;ref.parentNode.insertBefore(S,ref);
var tabs=S.querySelector(".ar-tabs"),body=S.querySelector(".ar-body");
tabs.innerHTML=A.map(function(a,i){return '<button type="button" role="tab" data-i="'+i+'" aria-pressed="'+(i?"false":"true")+'">'+a.ic+' '+a.n+'</button>'}).join("");
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function fy(y){return y<0?(-y)+" a.C.":String(y)}
function show(i){var a=A[i];[].forEach.call(tabs.children,function(b,j){b.setAttribute("aria-pressed",j===i?"true":"false")});
 var E=(window.__ATL&&__ATL.E||[]).filter(function(e){return e.sc===a.k&&!e.hid}).sort(function(x,y){return x.y-y.y});
 var BB={"mus": "Donald J. Grout, Claude V. Palisca|Storia della musica in Occidente", "dan": "Jennifer Homans|Apollo's Angels. A History of Ballet", "fot": "Beaumont Newhall|Storia della fotografia", "cin": "David Bordwell, Kristin Thompson|Storia del cinema", "tea": "Oscar G. Brockett|Storia del teatro", "let": "Erich Auerbach|Mimesis", "art": "Ernst H. Gombrich|La storia dell'arte"},bb=(BB[a.bib]||"").split("|"),B=bb[1]?{a:bb[0],t:bb[1]}:null;
 body.style.setProperty("--ac",a.c);
 body.innerHTML='<div class="ar-hd"><div class="ar-ic" aria-hidden="true">'+a.ic+'</div><div><h3>'+esc(a.n)+'</h3><span class="ar-badge" title="Racconto di sintesi scritto dalla redazione: le date e i fatti precisi sono nelle schede qui sotto, ognuna con due fonti">🟡 Sintesi della redazione</span></div></div>'+
 '<div class="ar-caps">'+a.cap.map(function(c){return '<div class="ar-cap"><small>'+esc(c[1])+'</small><b>'+esc(c[0])+'</b><p>'+esc(c[2])+'</p></div>'}).join("")+'</div>'+
 '<div class="ar-tp"><h4>Le tappe nell\u2019Atlante · '+E.length+'</h4><p class="m">Le schede riportano le loro fonti. Tocca per aprirla.</p><div class="ar-row">'+
 (E.length?E.map(function(e){return '<button type="button" class="ar-ev" data-id="'+e.id+'"><span class="y">'+fy(e.y)+'</span><span class="t">'+esc(e.n)+'</span><span class="g">Apri la scheda ›</span></button>'}).join(""):'<p class="m">In arrivo.</p>')+'</div></div>'+
 (B?'<p class="ar-bib">Per approfondire: <b>'+esc(B.a)+'</b>, '+esc(B.t)+'.</p>':'');
}
window.__ARTI={show:function(i){show(i)}};
tabs.addEventListener("click",function(e){var b=e.target.closest("button[data-i]");if(b)show(+b.dataset.i)});
body.addEventListener("click",function(e){var b=e.target.closest(".ar-ev");if(b&&window.__ATL)__ATL.openModal(+b.dataset.id)});
(function wait(n){if(window.__ATL&&__ATL.E)show(0);else if(n<60)setTimeout(function(){wait(n+1)},200)})(0);
/* link nella barra delle sezioni */
var nv=document.querySelector("nav.nv .in");if(nv&&!nv.querySelector('a[href="#arti"]')){var a=document.createElement("a");a.href="#arti";a.textContent="Arti";var g=nv.querySelector('a[href="#griglia"]');nv.insertBefore(a,g||null)}
})();
