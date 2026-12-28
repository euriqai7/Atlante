/* Luci e ombre: persone ammirate con un lato che si racconta meno. Ogni scheda: che cosa si ricorda, che cosa si racconta meno, che cosa è discusso, fonti. */
(function(){"use strict";
var W="https://en.wikipedia.org/wiki/",T="https://www.treccani.it/enciclopedia/",H="https://www.worldhistory.org/";
/* tipo: f = facciata e realtà, o = grande opera e vita difficile, d = giudizio ancora discusso */
var TP={f:"Diceva una cosa, ne faceva un’altra",o:"Grande opera, vita difficile",d:"Giudizio ancora discusso"};
var P=[
{k:"leopoldo",t:"f",n:"Leopoldo II del Belgio",a:"1835–1909",r:"Re dei Belgi",f:"Leopold II, King of the Belgians by Alexander Bassano (1889).jpg",c:"Alexander Bassano, 1889",
 l:"Si presentava come benefattore. Promosse un’associazione per esplorare e «civilizzare» l’Africa centrale, e nel 1885 ottenne il Congo a titolo personale.",
 o:"Il suo Stato libero del Congo si arricchì con avorio e gomma ottenuti con il lavoro forzato, le violenze e le mutilazioni. Lo scandalo internazionale portò nel 1908 al passaggio della colonia allo Stato belga.",
 d:"Quante persone morirono non si sa con certezza: mancano censimenti affidabili. Le stime del calo di popolazione vanno da 1 a 15 milioni e comprendono anche le malattie.",
 e:["Stato libero del Congo"],s:[["Treccani, Stato libero del Congo",T+"stato-libero-del-congo_(Dizionario-di-Storia)/"],["Treccani, Leopoldo II",T+"leopoldo-ii-re-del-belgio/"],["Wikipedia, Leopold II",W+"Leopold_II_of_Belgium"]]},
{k:"rousseau",t:"f",n:"Jean-Jacques Rousseau",a:"1712–1778",r:"Filosofo",f:"Maurice Quentin de La Tour - Portrait of Jean-Jacques Rousseau - adjusted.jpg",c:"Maurice Quentin de La Tour, 1753",
 l:"Con l’«Emilio» spiegò all’Europa come crescere un bambino rispettandone la natura. È uno dei padri della pedagogia moderna.",
 o:"I figli avuti con Thérèse Levasseur furono affidati al brefotrofio di Parigi, dove la mortalità dei neonati era altissima. Lei era contraria.",
 d:"Lo sappiamo soprattutto da lui, che lo racconta nelle «Confessioni» e se ne dice pentito. Si parla di cinque figli, ma il numero non ha conferme indipendenti.",
 e:["Esce l'Encyclopédie"],s:[["Treccani, Rousseau",T+"jean-jacques-rousseau/"],["World History Encyclopedia, Rousseau",H+"Jean-Jacques_Rousseau/"],["Wikipedia, Rousseau",W+"Jean-Jacques_Rousseau"]]},
{k:"jefferson",t:"f",n:"Thomas Jefferson",a:"1743–1826",r:"Terzo presidente degli Stati Uniti",f:"Official Presidential portrait of Thomas Jefferson (by Rembrandt Peale, 1800).jpg",c:"Rembrandt Peale, 1800",
 l:"È l’autore principale della Dichiarazione d’indipendenza, quella che proclama tutti gli uomini creati uguali.",
 o:"Nel corso della vita tenne in schiavitù circa 600 persone. Ne liberò pochissime.",
 d:"Per la fondazione che cura la sua casa di Monticello, fu il padre di almeno sei figli di Sally Hemings, donna che teneva in schiavitù. La questione è stata discussa per due secoli.",
 e:["Dichiarazione d'indipendenza","Africani schiavizzati in Virginia"],s:[["Monticello, Jefferson e Sally Hemings","https://www.monticello.org/slavery/jefferson-and-sally-hemings/a-brief-account"],["World History Encyclopedia, Jefferson",H+"Thomas_Jefferson/"]]},
{k:"dickens",t:"f",n:"Charles Dickens",a:"1812–1870",r:"Scrittore",f:"Dickens Gurney head.jpg",c:"Fotografia di Jeremiah Gurney, 1867-1868",
 l:"Ha dato voce ai poveri e ai bambini sfruttati dell’Inghilterra vittoriana, e il suo «Canto di Natale» è un inno alla bontà.",
 o:"Nel 1858 si separò in modo pubblico e umiliante dalla moglie Catherine, madre dei suoi dieci figli. Secondo 98 lettere studiate nel 2019 provò anche a farla chiudere in manicomio: il medico rifiutò, perché era sana.",
 d:"Le lettere sono di un vicino di casa, Edward Dutton Cook, che riporta il racconto di Catherine vent’anni dopo i fatti. È una testimonianza importante, ma di seconda mano.",
 e:[],s:[["Università di York, le lettere","https://www.york.ac.uk/news-and-events/news/2019/research/dickens-letters-asylum/"],["Smithsonian Magazine, le lettere","https://www.smithsonianmag.com/smart-news/newly-analyzed-trove-letters-charles-dickens-180971545/"],["Wikipedia, Catherine Dickens",W+"Catherine_Dickens"]]},
{k:"einstein",t:"f",n:"Albert Einstein",a:"1879–1955",r:"Fisico, premio Nobel",f:"Einstein 1921 by F Schmutzer - restoration.jpg",c:"Fotografia di Ferdinand Schmutzer, 1921",
 l:"Con la relatività ha cambiato l’idea di spazio e di tempo. Rifugiato dal nazismo, nel 1946 definì la segregazione dei neri americani una malattia dei bianchi.",
 o:"Nel 1914 scrisse alla moglie Mileva Marić un elenco di condizioni per restare insieme: biancheria in ordine, tre pasti serviti in camera, nessuna intimità. Nei diari di viaggio del 1922-1923 annotò giudizi razzisti, soprattutto sui cinesi.",
 d:"I diari erano privati e le sue posizioni pubbliche contro il razzismo sono successive: per alcuni cambiò idea, per altri convivono due facce. Che Mileva abbia collaborato alla relatività è stato sostenuto, ma la maggior parte degli storici non trova prove.",
 e:["L'anno mirabile di Einstein"],s:[["Einstein Papers, le condizioni del 1914 (Princeton)","https://einsteinpapers.press.princeton.edu/vol8-trans/60"],["Time, il curatore dei diari","https://time.com/5314704/einstein-diaries-racism/"],["NBC News, i diari di viaggio","https://www.nbcnews.com/news/world/travel-diaries-reveal-einstein-s-racist-views-n882931"],["MIT Technology Review, il ruolo di Mileva","https://www.technologyreview.com/2012/04/18/116220/did-einsteins-first-wife-secretly-coauthor-his-1905-relativity-paper/"]]},
{k:"picasso",t:"o",n:"Pablo Picasso",a:"1881–1973",r:"Pittore",f:"Portrait de Picasso, 1908.jpg",c:"Fotografia anonima, 1908",
 l:"Con il cubismo ha cambiato il modo di guardare. «Guernica» è diventata il simbolo della protesta contro la guerra.",
 o:"Françoise Gilot, sua compagna per dieci anni, ha raccontato tradimenti, umiliazioni e violenza fisica. Quando lei lo lasciò, lui chiese ai mercanti d’arte di non comprare i suoi quadri.",
 d:"La fonte principale è il libro di Gilot, del 1964: Picasso provò a bloccarlo in tribunale e perse. Musei e studiosi discutono ancora di come raccontare insieme l’opera e l’uomo.",
 e:["Guernica di Picasso"],s:[["Smithsonian Magazine, Françoise Gilot","https://www.smithsonianmag.com/smart-news/francoise-gilot-dies-180982316/"],["The Art Newspaper, Françoise Gilot","https://www.theartnewspaper.com/2023/08/11/remembering-francoise-gilot-who-showed-that-being-a-muse-of-pablo-picasso-did-not-preclude-being-a-great-artist-herself"],["Wikipedia, Françoise Gilot",W+"Fran%C3%A7oise_Gilot"]]},
{k:"caravaggio",t:"o",n:"Caravaggio",a:"1571–1610",r:"Pittore",f:"Bild-Ottavio Leoni, Caravaggio.jpg",c:"Ottavio Leoni, 1621 circa, dopo la morte del pittore",b:"y",
 l:"Ha inventato una luce nuova: santi con facce di gente comune, che escono dal buio. Mezza Europa lo ha imitato.",
 o:"Le carte della polizia di Roma sono piene delle sue risse. Nel 1606 uccise Ranuccio Tomassoni e scappò, condannato a morte.",
 d:"Non è chiaro se fu una rissa o un duello, né se voleva uccidere. Le versioni antiche non coincidono.",
 e:["Caravaggio a San Luigi dei Francesi"],s:[["Treccani, Caravaggio",T+"michelangelo-merisi-detto-il-caravaggio/"],["Wikipedia, Caravaggio",W+"Caravaggio"]]},
{k:"haber",t:"o",n:"Fritz Haber",a:"1868–1934",r:"Chimico, premio Nobel",f:"Portret van Professor Fritz Haber, een chemicus uit Duitsland (foto 1918- 1934), SFA002023057.jpg",c:"Fotografia anonima, 1918-1934",
 l:"Scoprì come ricavare ammoniaca dall’azoto dell’aria. Da lì vengono i fertilizzanti che nutrono una grande parte del mondo. Nobel per la chimica del 1918.",
 o:"Nella Prima guerra mondiale guidò il programma tedesco dei gas. Il 22 aprile 1915, a Ypres, era sul posto per il primo grande attacco con il cloro.",
 d:"Il suo motto era servire l’umanità in pace e la patria in guerra. Quella patria lo rifiutò: nel 1933, con le leggi razziali naziste, si dimise e morì in esilio. Era di famiglia ebraica.",
 e:["Prima guerra mondiale"],s:[["NobelPrize.org, Fritz Haber","https://www.nobelprize.org/prizes/chemistry/1918/haber/biographical/"],["Springer, il motto di Haber e i gas","https://link.springer.com/chapter/10.1007/978-3-319-51664-6_22"],["KIT di Karlsruhe, Haber","https://www.kit.edu/kit/english/202506-200-years-of-pioneering-spirit-scientific-progress-and-ethical-responsibility.php"],["Science History Institute, Haber","https://sciencehistory.org/education/scientific-biographies/fritz-haber/"]]},
{k:"ford",t:"o",n:"Henry Ford",a:"1863–1947",r:"Industriale",f:"Henry Ford portrait 1915 cropped.png",c:"Ford Motor Company, 1915",
 l:"Con la catena di montaggio mise l’automobile alla portata di molte famiglie. Alzò anche le paghe dei suoi operai.",
 o:"Negli anni Venti il suo giornale, il «Dearborn Independent», pubblicò una lunga campagna contro gli ebrei. Raccolta in volume, «The International Jew», circolò anche in Germania.",
 d:"Nel 1927 chiuse il giornale e chiese scusa in pubblico. Per diversi storici pesò il calo delle vendite più che un vero ripensamento.",
 e:["La Shoah"],s:[["United States Holocaust Memorial Museum","https://encyclopedia.ushmm.org/content/en/article/protocols-of-the-elders-of-zion"],["Wikipedia, Henry Ford",W+"Henry_Ford"]]},
{k:"colombo",t:"d",n:"Cristoforo Colombo",a:"1451–1506",r:"Navigatore",f:"Portrait of a Man, Said to be Christopher Columbus.jpg",c:"Sebastiano del Piombo, 1519, dopo la sua morte: l’identità non è certa",b:"y",
 l:"Le sue quattro traversate aprirono un contatto stabile tra Europa e Americhe.",
 o:"Da governatore di Hispaniola fu accusato di brutalità. Sotto di lui gli abitanti dell’isola furono ridotti in schiavitù. Nel 1500 l’inviato dei sovrani, Bobadilla, lo fece arrestare e rimandare in Spagna in catene.",
 d:"Sull’arresto i giudizi sono diversi: la Treccani parla di abuso di potere da parte di Bobadilla. Sulle sofferenze dei Taíno, invece, le prove sono ampie.",
 e:["Colombo a Guanahani"],s:[["Treccani, Cristoforo Colombo",T+"cristoforo-colombo/"],["World History Encyclopedia, Columbus",H+"Christopher_Columbus/"],["Wikipedia, Columbus",W+"Christopher_Columbus"]]},
{k:"churchill",t:"d",n:"Winston Churchill",a:"1874–1965",r:"Primo ministro britannico",f:"Sir Winston Churchill - 19086236948 (restored).jpg",c:"Fotografia del 30 dicembre 1941",
 l:"Nel 1940 guidò la Gran Bretagna quando resisteva quasi da sola alla Germania nazista.",
 o:"Difese l’impero e usò parole sprezzanti verso gli indiani. Nel 1943, durante la carestia del Bengala, il suo governo concesse molti meno aiuti di quelli richiesti. Secondo le stime morirono tra 2,1 e 3,8 milioni di persone.",
 d:"Quanto pesarono le sue scelte? Madhusree Mukerjee gli attribuisce una grande responsabilità. Zareer Masani risponde che le navi mancavano per la guerra e che il grano fu poi inviato. Amartya Sen insiste sulle cause economiche.",
 e:["Seconda guerra mondiale","Indipendenza e partizione dell'India"],s:[["The New York Review of Books","https://www.nybooks.com/articles/2010/12/23/did-churchill-let-them-starve/"],["The Critic, Zareer Masani","https://www.pressreader.com/uk/the-critic-9yj3/20201201/281599538050028"],["Wikipedia, Bengal famine of 1943",W+"Bengal_famine_of_1943"]]},
{k:"gandhi",t:"d",n:"Mahatma Gandhi",a:"1869–1948",r:"Leader dell’indipendenza indiana",f:"Mahatma-Gandhi, studio, 1931.jpg",c:"Elliott & Fry, 1931",
 l:"Ha mostrato che si può sfidare un impero senza armi. Il suo metodo ha ispirato movimenti per i diritti in tutto il mondo, anche in Africa.",
 o:"Da giovane avvocato in Sudafrica scrisse frasi razziste sui neri africani e chiese diritti per gli indiani, non per loro. Nel 2018 l’Università del Ghana ha tolto la sua statua.",
 d:"Per gli storici Desai e Vahed quel periodo è stato addolcito nelle biografie. Altri ricordano che le sue idee cambiarono con gli anni e che la sua lotta fu un modello per l’African National Congress.",
 e:["Marcia del sale","Indipendenza e partizione dell'India"],s:[["NPR, la statua in Ghana","https://www.npr.org/2018/12/14/676691788/university-of-ghana-removes-gandhi-statue-after-faculty-outcry"],["The Week, il dibattito","https://theweek.com/98519/was-gandhi-racist"],["American Historical Association","https://www.historians.org/perspectives-article/the-african-personality-returns-the-controversy-over-gandhi-at-the-university-of-ghana-march-2017/"]]},
{k:"chanel",t:"d",n:"Coco Chanel",a:"1883–1971",r:"Stilista",f:"Coco Chanel in Los Angeles, 1931 (cropped).jpg",c:"Los Angeles Times, 1931",li:"CC BY 4.0",
 l:"Liberò le donne da corsetti e abiti scomodi, e creò un’idea di eleganza semplice che dura ancora.",
 o:"Nella Parigi occupata ebbe una relazione con un ufficiale tedesco e cercò di usare le leggi antiebraiche per togliere ai soci Wertheimer l’azienda dei profumi. Documenti d’archivio la registrano come agente dei servizi militari tedeschi.",
 d:"Non fu mai processata. Quanto collaborò davvero è discusso, e la famiglia Wertheimer, che possiede ancora il marchio, ha negato che fosse antisemita.",
 e:["Seconda guerra mondiale"],s:[["PBS, Coco Chanel","https://www.pbs.org/wgbh/roadshow/articles/coco-chanel-fashion-designer-nazi-informant"],["Courthouse News, AFP","https://www.courthousenews.com/?p=626423"],["Wikipedia, Coco Chanel",W+"Coco_Chanel"]]}
];
var es=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")},SF=function(f,w){return"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(f)+"?width="+w},FP=function(f){return"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(f.replace(/ /g,"_"))};
var css=`
#om{position:fixed;inset:0;z-index:400;background:#000;color:#f5f5f7;overflow-y:auto;overscroll-behavior:contain;font:400 17px/1.5 Inter,system-ui,sans-serif}#om[hidden]{display:none}
#om *{box-sizing:border-box}#om button{font:inherit;color:inherit;cursor:pointer}#om :is(button,a,input):focus-visible{outline:3px solid #ffcf7a;outline-offset:3px}
#om .om-t{position:sticky;top:0;z-index:3;display:flex;justify-content:space-between;padding:12px 16px;background:linear-gradient(#000 60%,transparent)}
#om .om-t button{min-height:44px;padding:0 18px;border:0;border-radius:99px;background:#1c1c1e;font-weight:600;font-size:15px}
#om .om-w{max-width:1080px;margin:0 auto;padding:8px 20px 60px}
#om h1{font:700 clamp(38px,7vw,68px)/1.02 Inter,system-ui,sans-serif;letter-spacing:-.04em;margin:8px 0 12px}
#om .om-s{max-width:56ch;margin:0 0 22px;color:#a1a1a6;font-size:19px;line-height:1.45}
#om .om-f{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px}#om .om-f button{min-height:44px;padding:0 16px;border:0;border-radius:99px;background:#1c1c1e;font-weight:600;font-size:15px}#om .om-f [aria-pressed=true]{background:#f5f5f7;color:#000}
#om .om-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:14px}
#om .om-c{position:relative;aspect-ratio:3/4;padding:0;border:0;border-radius:22px;overflow:hidden;background:#1c1c1e;text-align:left;animation:omf 5.5s ease-in-out infinite alternate}
#om .om-c:nth-child(3n+2){animation-delay:-2.1s}#om .om-c:nth-child(3n){animation-delay:-4s}#om .om-c:is(:hover,:focus-visible),html.an-off #om .om-c{animation-play-state:paused}@keyframes omf{from{transform:translateY(-3px)}to{transform:translateY(4px)}}
#om .om-c img,#om .om-p img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 22%}
#om .om-k{filter:grayscale(1) brightness(.34) contrast(1.15);clip-path:inset(0 0 0 var(--x,50%))}
#om .om-c .om-k{transition:clip-path .6s cubic-bezier(.2,.7,.2,1)}#om .om-c:is(:hover,:focus-visible){--x:18%}
#om .om-c span{position:absolute;inset:auto 0 0;padding:70px 16px 16px;background:linear-gradient(transparent,rgba(0,0,0,.88));font:600 19px/1.2 Inter,system-ui,sans-serif}#om .om-c small{display:block;margin-top:4px;font-weight:400;font-size:14px;color:#d1d1d6}
#om .om-d{display:grid;grid-template-columns:minmax(0,420px) minmax(0,1fr);gap:40px;align-items:start}
#om .om-p{position:relative;aspect-ratio:4/5;border-radius:26px;overflow:hidden;background:#1c1c1e;touch-action:pan-y}
@property --x{syntax:"<percentage>";inherits:true;initial-value:50%}
#om .om-p{transition:--x .7s cubic-bezier(.2,.7,.2,1)}#om .om-p.dr{transition:none}
#om .om-p i{position:absolute;top:0;bottom:0;left:var(--x);width:2px;margin-left:-1px;background:#ffcf7a;pointer-events:none}#om .om-p i:after{content:"";position:absolute;top:50%;left:50%;width:44px;height:44px;margin:-22px;border-radius:50%;background:#ffcf7a url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 7l-5 5 5 5M15 7l5 5-5 5'/%3E%3C/svg%3E") center/24px no-repeat}
#om .om-p input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}#om .om-p:focus-within{outline:3px solid #ffcf7a;outline-offset:3px}
#om .om-cr{margin:10px 2px 0;font-size:14px;line-height:1.4;color:#a1a1a6}#om a{color:#64a8ff;text-underline-offset:3px}
#om h2{font:700 clamp(32px,5vw,50px)/1.05 Inter,system-ui,sans-serif;letter-spacing:-.035em;margin:0 0 6px}#om .om-r{margin:0 0 20px;color:#a1a1a6}
#om .om-b{display:flex;gap:4px;padding:4px;margin:0 0 18px;border-radius:16px;background:#1c1c1e}#om .om-b button{flex:1;min-height:48px;padding:6px 8px;border:0;border-radius:12px;background:none;font-weight:600;font-size:15px;line-height:1.2}#om .om-b [aria-selected=true]{background:#ffcf7a;color:#000}
#om .om-x{min-height:215px;font-size:22px;line-height:1.42;letter-spacing:-.01em}#om .om-x p{margin:0;animation:omi .45s both}@keyframes omi{from{opacity:0;transform:translateY(10px)}}
#om h3{font:600 17px/1.3 Inter,system-ui,sans-serif;margin:24px 0 6px}#om .om-e{display:flex;flex-wrap:wrap;gap:8px}#om .om-e button{min-height:44px;padding:8px 16px;border:0;border-radius:14px;background:#1c1c1e;font-weight:600;font-size:15px;text-align:left}
#om .om-so a{display:block;padding:8px 0;font-size:16px}#om .om-n{margin:30px 0 0;max-width:68ch;font-size:15px;color:#a1a1a6}
#om .om-nv{display:flex;justify-content:space-between;gap:10px;margin:30px 0 0}#om .om-nv button{min-height:48px;padding:8px 18px;border:0;border-radius:99px;background:#1c1c1e;font-weight:600;font-size:15px}
.om-h{margin:18px 0 0}.om-h button{display:flex;align-items:center;gap:14px;width:100%;min-height:64px;padding:12px 16px;border:0;border-radius:16px;background:linear-gradient(90deg,#3a2c12,#1c1c1e 55%,#0b0b0c);color:#f5f5f7;font:600 17px/1.3 Inter,system-ui,sans-serif;text-align:left;cursor:pointer}.om-h small{display:block;font-weight:400;font-size:14px;color:#c7c7cc}
#fd .om-tl{grid-column:1/-1;position:relative;overflow:hidden;min-height:190px;padding:0;border:0;border-radius:22px;background:#1c1c1e;color:#f5f5f7;text-align:left;cursor:pointer}#fd .om-tl em{position:absolute;inset:0;display:grid;grid-template-columns:repeat(6,1fr)}#fd .om-tl em b{background:center 20%/cover}#fd .om-tl em b:nth-child(even){filter:grayscale(1) brightness(.4)}#fd .om-tl span{position:absolute;inset:auto 0 0;padding:60px 18px 16px;background:linear-gradient(transparent,rgba(0,0,0,.92));font:600 22px/1.2 Inter,system-ui,sans-serif}#fd .om-tl small{display:block;margin-top:4px;font-weight:400;font-size:15px;color:#d1d1d6}
@media(max-width:760px){#om .om-d{grid-template-columns:1fr;gap:20px}#om .om-p{aspect-ratio:1}#om .om-g{grid-template-columns:1fr 1fr;gap:10px}#om .om-c span{font-size:16px;padding:60px 12px 12px}#om .om-x{font-size:19px;min-height:190px}#om .om-b button{font-size:14px}#fd .om-tl em{grid-template-columns:repeat(4,1fr)}#fd .om-tl em b:nth-child(n+5){display:none}}
@media(prefers-reduced-motion:reduce){#om *{animation:none!important;transition:none!important}}`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var O=document.createElement("div");O.id="om";O.hidden=true;O.setAttribute("role","dialog");O.setAttribute("aria-modal","true");O.setAttribute("aria-label","Luci e ombre");document.body.appendChild(O);
var cur=null,flt="",back=null,XV={l:100,o:0,d:50},TB={l:"Si ricorda",o:"Si racconta meno",d:"È discusso"};
function E(){return(window.__ATL&&window.__ATL.E)||[]}
function ev(n){return E().filter(function(e){return e.n===n&&!e.hid})[0]}
var NOTA='<p class="om-n">Capire una persona non vuol dire giustificarla, e nemmeno cancellare quello che ha fatto di buono. Le opere restano, i fatti anche. Dove gli storici non sono d’accordo lo diciamo.</p>';
function lista(){cur=null;O.innerHTML='<div class="om-t"><button type="button" data-om="x">‹ Chiudi</button></div><div class="om-w"><h1>Luci e ombre</h1><p class="om-s">Persone che ammiriamo, e la parte che di solito si racconta meno. Con le fonti.</p><div class="om-f" role="group" aria-label="Filtra">'+[["","Tutti"],["f",TP.f],["o",TP.o],["d",TP.d]].map(function(x){return'<button type="button" data-f="'+x[0]+'" aria-pressed="'+(x[0]===flt)+'">'+x[1]+'</button>'}).join("")+'</div><div class="om-g">'+P.filter(function(p){return!flt||p.t===flt}).map(function(p){var i=es(SF(p.f,480));return'<button type="button" class="om-c" data-k="'+p.k+'"><img src="'+i+'" alt="" loading="lazy"><img class="om-k" src="'+i+'" alt="" loading="lazy"><span>'+p.n+'<small>'+p.r+'</small></span></button>'}).join("")+'</div>'+NOTA+'</div>'}
function scheda(k){var i=P.findIndex(function(p){return p.k===k}),p=P[i];if(!p)return lista();cur=k;var im=es(SF(p.f,900)),pr=P[(i+P.length-1)%P.length],nx=P[(i+1)%P.length],ee=p.e.map(ev).filter(Boolean);
 O.innerHTML='<div class="om-t"><button type="button" data-om="l">‹ Tutti</button><button type="button" data-om="x">Chiudi</button></div><div class="om-w"><div class="om-d"><div><div class="om-p"><img src="'+im+'" alt="Ritratto di '+es(p.n)+'"><img class="om-k" src="'+im+'" alt=""><i></i><input type="range" min="0" max="100" value="100" aria-label="Dalla luce all’ombra"></div><p class="om-cr">'+(p.b?"🟡 Ritratto non dal vero. ":"")+es(p.c)+'. <a href="'+es(FP(p.f))+'" target="_blank" rel="noopener">'+(p.li||"Pubblico dominio")+', Wikimedia Commons</a></p></div><div><h2>'+p.n+'</h2><p class="om-r">'+p.r+', '+p.a+'. '+TP[p.t]+'.</p><div class="om-b" role="tablist">'+["l","o","d"].map(function(x){return'<button type="button" role="tab" id="om-'+x+'" data-v="'+x+'">'+TB[x]+'</button>'}).join("")+'</div><div class="om-x" role="tabpanel" aria-live="polite"></div>'+(ee.length?'<h3>Nell’Atlante</h3><div class="om-e">'+ee.map(function(e){return'<button type="button" data-ev="'+e.id+'">'+es(e.n)+'</button>'}).join("")+'</div>':"")+'<h3>Fonti</h3><div class="om-so">'+p.s.map(function(s){return'<a href="'+es(s[1])+'" target="_blank" rel="noopener">'+es(s[0])+'</a>'}).join("")+'</div></div></div>'+NOTA+'<div class="om-nv"><button type="button" data-k="'+pr.k+'">‹ '+pr.n+'</button><button type="button" data-k="'+nx.k+'">'+nx.n+' ›</button></div></div>';
 O.scrollTop=0;vista(p,"l",true)}
function vista(p,v,mv){var a=O.querySelector(".om-x");if(a.dataset.v!==v){a.dataset.v=v;a.innerHTML="<p>"+es(p[v])+"</p>";a.setAttribute("aria-labelledby","om-"+v);O.querySelectorAll("[data-v]").forEach(function(b){if(b!==a)b.setAttribute("aria-selected",b.dataset.v===v)})}if(mv){var q=O.querySelector(".om-p");q.classList.remove("dr");q.style.setProperty("--x",XV[v]+"%");q.querySelector("input").value=XV[v]}}
function P0(){return P.filter(function(p){return p.k===cur})[0]}
function apri(k){var n=O.hidden;if(n){back=document.activeElement;O.hidden=false;document.documentElement.style.overflow="hidden";try{history.pushState(Object.assign({},history.state,{om:1}),"")}catch(x){}}k?scheda(k):lista();if(n){var b=O.querySelector("button");b&&b.focus({preventScroll:true})}}
function via(){if(O.hidden)return;O.hidden=true;O.innerHTML="";document.documentElement.style.overflow="";if(back&&back.isConnected)back.focus({preventScroll:true})}
function chiudi(f){via();if(history.state&&history.state.om){if(f)addEventListener("popstate",function(){setTimeout(f,60)},{once:true});history.back()}else if(f)f()}
/* il tasto indietro chiude solo questa pagina, senza cambiare quella sotto */
addEventListener("popstate",function(e){if(!O.hidden){e.stopImmediatePropagation();via()}},true);
O.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var d=b.dataset;if(d.om==="x")return chiudi();if(d.om==="l")return lista(),O.scrollTop=0;if(d.f!=null)return flt=d.f,lista(),O.querySelector('[data-f="'+flt+'"]').focus();if(d.k)return scheda(d.k);if(d.v)return vista(P0(),d.v,true);if(d.ev!=null)chiudi(function(){window.__ATL.openModal(+d.ev)})});
O.addEventListener("input",function(e){var x=+e.target.value,q=e.target.parentNode;q.classList.add("dr");q.style.setProperty("--x",x+"%");vista(P0(),x>66?"l":x<34?"o":"d")});
addEventListener("keydown",function(e){if(O.hidden)return;if(e.key==="Escape"){e.stopImmediatePropagation();e.preventDefault();chiudi()}else if(e.key==="Tab"){var f=[].slice.call(O.querySelectorAll("button,a,input")),a=document.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}}},true);
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-ombre]");if(b){e.stopPropagation();e.preventDefault();apri(b.dataset.ombre)}},true);
function hook(l){return l.length?'<div class="om-h">'+l.map(function(p){return'<button type="button" data-ombre="'+p.k+'"><span>Luci e ombre: '+p.n+'<small>Quello che si ricorda e quello che si racconta meno</small></span></button>'}).join("")+'</div>':""}
/* nelle schede evento solo dove la persona è davvero al centro dell’evento */
var CE={"Stato libero del Congo":"leopoldo","Dichiarazione d'indipendenza":"jefferson","Guernica di Picasso":"picasso","Caravaggio a San Luigi dei Francesi":"caravaggio","Colombo a Guanahani":"colombo","Marcia del sale":"gandhi","L'anno mirabile di Einstein":"einstein"};
window.__OMB={apri:apri,P:P,ev:function(e){return hook(P.filter(function(p){return CE[e.n]===p.k}))},pp:function(n){return hook(P.filter(function(p){return p.n===n}))}};
/* riquadro in Esplora */
var pe=document.querySelector('#fd [data-p="esplora"]');function metti(){var g=pe.querySelector(".fz-tg");if(!g||pe.querySelector(".om-tl"))return;var b=document.createElement("button");b.type="button";b.className="om-tl";b.dataset.ombre="";b.innerHTML="<em>"+["picasso","leopoldo","chanel","rousseau","gandhi","dickens"].map(function(k){var p=P.filter(function(q){return q.k===k})[0];return'<b style="background-image:url(&quot;'+es(SF(p.f,480))+'&quot;)"></b>'}).join("")+"</em><span>Luci e ombre<small>Persone ammirate, e la parte che si racconta meno</small></span>";g.appendChild(b)}
if(pe){new MutationObserver(metti).observe(pe,{childList:true});metti()}
})();
