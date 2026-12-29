/* Il cervello dell'Atlante: un solo indice che lega le schede dell'enciclopedia a Storie, Scuola, Luci e ombre, Misteri,
   Vero o falso? e Com'era una volta. I legami nascono dagli eventi in comune; EX aggiunge pochi legami scelti a mano. */
(function(){"use strict";
var TP={o:"Luci e ombre",m:"Mistero",v:"Vero o falso?",u:"Com\u2019era una volta",s:"Storia",l:"Lezione"},CO={o:"#c7c7cc",m:"#ffcf7a",v:"#4fe39a",u:"#ff9f6b",s:"#8ec5ff",l:"#c9a7ff"},OR="omvusl";
var CN={eu:"Europa",am:"Americhe",as:"Asia",af:"Africa",oc:"Oceania"},CC={eu:"#64b5ff",am:"#ff8a5c",as:"#ffcf7a",af:"#4fd78a",oc:"#c58bff"};
var EX={"o:dickens":["John Snow e la pompa di Broad Street"],"o:teresa":["Indipendenza e partizione dell'India"],"o:madoff":["Crisi finanziaria globale"],"o:suukyi":["La Convenzione contro il genocidio"],"m:roanoke":["Jamestown"],"m:earhart":["Lindbergh attraversa l'Atlantico"],"m:dodecaedri":["Massima estensione dell'Impero romano"],"v:zanzibar":["Conferenza di Berlino"],"v:salem":["Il Mayflower arriva a Plymouth"],"u:medico:0":["Ippocrate e la medicina come osservazione"],"u:scuola:2":["L'Orbis pictus di Comenio"],"u:viaggio:0":["Massima estensione dell'Impero romano"],"u:viaggio:2":["Locomotiva a vapore"]};
/* il momento di cui parla la scheda: serve a mostrare che cosa succedeva intanto */
var YO={braun:1969,stopes:1921,sims:1849,riefenstahl:1936,onoda:1974,leopoldo:1885,rousseau:1762,jefferson:1776,dickens:1858,einstein:1914,wilson:1914,montanelli:1935,teresa:1979,abbe:1949,dahl:1983,kissinger:1973,savile:1975,watson:1953,madoff:2008,suukyi:2017,armstrong:2012,sbf:2022,picasso:1937,caravaggio:1606,haber:1915,ford:1927,colombo:1492,churchill:1943,gandhi:1930,chanel:1941},
YV={gladiatori:80,sale:-146,denti:1789,ketchup:1834,treno:1895,melassa:1919,marziani:1938,gatta:1963,brioche:1789,napoleone:1804,vichinghi:900,muraglia:-214,piatta:1492,einstein:1895,nerone:64,piramidi:-2560,salem:1692,streghe:1600,ius:1250,pasta:1154,newton:1687,cleopatra:-69,oxford:1325,emu:1932,ghigliottina:1977,statue:-447,ballo:1518,zanzibar:1896,fax:1843,formoso:897,svizzera:1971},YU=[100,1300,1750,1926];
var GR=/massacr|genocid|strage|stermin|Shoah|Holodomor|Hitler|bombard|uccid|uccis|mort[ie] /i;
var es=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")},nz=function(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/<[^>]+>/g," ").replace(/[^a-z0-9]+/g," ").trim()};
var fy=function(y){return y<0?-y+" a.C.":String(y)},N=null,BY={},DI={};
function add(t,k,n,sub,y,e,x,ex){var o={t:t,k:k,n:n,s:sub,y:y,e:(e||[]).concat(EX[t+":"+k]||[]),x:nz(n+" "+sub+" "+x),z:ex||{}};N.push(o);BY[t+":"+k]=o;o.e.forEach(function(q){(DI[q]=DI[q]||[]).push(o)})}
function idx(){if(N)return N;N=[];
 if(window.__OMB)__OMB.P.forEach(function(p){add("o",p.k,p.n,p.r,YO[p.k],p.e,p.l+" "+p.o)});
 if(window.__MIS)__MIS.P.forEach(function(p){add("m",p.k,p.n,p.q,p.y,p.e,p.l,{bim:!!(__MIS.BB||{})[p.k]})});
 if(window.__VF)__VF.P.forEach(function(p){add("v",p.k,p.q,p.v?"":"",YV[p.k],p.e,"",{bim:!!(__VF.BB||{})[p.k]})});
 if(window.__UV)__UV.P.forEach(function(p){p.t.forEach(function(q,i){add("u",p.k+":"+i,p.n+": "+q.b,["Roma antica","Medioevo","Settecento","Cent\u2019anni fa"][i],YU[i],q.e,q.x,{bim:!!(__UV.BB||{})[p.k]})})});
 if(window.__FEED)__FEED.ST.forEach(function(s,i){add("s",s.k,s.t,s.s,null,s.e.map(function(e){return e.n}),"",{i:i,len:s.e.length})});
 if(window.__SCUOLA)__SCUOLA.L.forEach(function(l){l.c.forEach(function(c){c.a.forEach(function(a){add("l",a.k,a.t,l.n+", "+c.n.toLowerCase(),null,a.e,"",{lv:l.k})})})});
 return N}
function liv(){try{return localStorage.getItem("vt-sc-l")||"me"}catch(e){return"me"}}
function riga(o,b){return'<button type="button" class="cv-r" data-cv="'+es(o.t+":"+o.k)+'"'+(b?' data-cvb="1"':"")+'><i style="background:'+CO[o.t]+'"></i><span><small>'+TP[o.t]+(o.s&&o.t!=="v"?" \u00b7 "+es(o.s):"")+'</small>'+o.n+'</span></button>'}
function evr(e,s){return'<button type="button" class="cv-r" data-cve="'+e.id+'"><i style="background:'+CC[e.c]+'"></i><span><small>'+s+'</small>'+es(e.n)+'</span></button>'}
function blocco(t,h){return h?'<div class="cv"><h3>'+t+'</h3><div class="cv-l">'+h+'</div></div>':""}
/* poche voci per tipo: prima le sezioni brevi, poi le storie, poi le lezioni del livello scelto */
function scegli(l,max){var c={},lim={o:3,m:2,v:3,u:2,s:3,l:2},lv=liv();return l.sort(function(a,b){return OR.indexOf(a.t)-OR.indexOf(b.t)||(a.t==="l"?(b.z.lv===lv)-(a.z.lv===lv):(b._n||0)-(a._n||0)||a.e.length-b.e.length)}).filter(function(o){c[o.t]=(c[o.t]||0)+1;return c[o.t]<=lim[o.t]}).slice(0,max||9)}
function parenti(o,f){var m={};o.e.forEach(function(q){(DI[q]||[]).forEach(function(p){if(p!==o){p._n=m[p.t+p.k]=(m[p.t+p.k]||0)+1;m["#"+p.t+p.k]=p}})});return Object.keys(m).filter(function(k){return k[0]==="#"}).map(function(k){var p=m[k];p._n=m[k.slice(1)];return p}).filter(f||function(){return true})}
function E(){return(window.__ATL&&__ATL.E||[]).filter(function(e){return!e.hid})}
function intanto(o){if(o.y==null)return"";var b={},w=o.y<-3000?800:o.y<-1000?250:o.y<0?120:o.y<1000?70:o.y<1500?40:o.y<1800?20:8;E().forEach(function(e){if(o.e.indexOf(e.n)>=0||(o.t==="v"||o.t==="u")&&(e.t==="war"||/^(vi|gu|co)$/.test(e.sc)||GR.test(e.n+" "+e.d)))return;var d=Math.abs(e.y-o.y);if(d<=w&&(!b[e.c]||d<b[e.c][0]))b[e.c]=[d,e]});
 return blocco("E intanto, verso il "+fy(o.y),Object.keys(b).map(function(c){return b[c]}).sort(function(x,y){return x[0]-y[0]}).slice(0,3).map(function(x){return evr(x[1],CN[x[1].c]+" \u00b7 "+fy(x[1].y))}).join(""))}
var CV={
 /* nella scheda di un evento */
 ev:function(e){idx();return blocco("Continua da qui",scegli((DI[e.n]||[]).slice(),9).map(function(o){return riga(o)}).join(""))},
 /* in fondo a una scheda delle sezioni: breve = solo i legami */
 nodo:function(t,k,breve){idx();var o=BY[t+":"+k];if(!o)return"";var ag=breve?"":(EX[t+":"+k]||[]).map(function(n){var e=E().filter(function(e){return e.n===n})[0];return e?evr(e,"Enciclopedia \u00b7 "+fy(e.y)):""}).join("");
  return blocco("Continua da qui",ag+scegli(parenti(o),breve?3:7).map(function(p){return riga(p)}).join(""))+(breve?"":intanto(o))},
 storia:function(k){idx();var o=BY["s:"+k];return o?blocco("Per approfondire",scegli(parenti(o,function(p){return p.t!=="s"&&p.t!=="l"}),5).map(function(p){return riga(p)}).join("")):""},
 /* alle elementari solo le versioni per bambini */
 lezione:function(k,el){idx();var o=BY["l:"+k];return o?blocco("Continua da qui",scegli(parenti(o,function(p){return p.t!=="l"&&(!el||p.z.bim)}),6).map(function(p){return riga(p,el)}).join("")):""},
 cerca:function(q){idx();var S=N.filter(function(o){return"omvu".indexOf(o.t)>=0}),m=q.match(/^(-?\d{1,5})\s*(a\.?\s*c\.?)?\s*(d\.?\s*c\.?)?$/),L;
  if(m){var y=+m[1]*(m[2]?-1:1),w=y>1800?2:y>1000?12:y>0?40:80;L=S.filter(function(o){return o.y!=null&&Math.abs(o.y-y)<=w}).sort(function(a,b){return Math.abs(a.y-y)-Math.abs(b.y-y)})}
  else{var ws=nz(q).split(" ").filter(function(w){return w.length>2});if(!ws.length)return"";L=S.map(function(o){var n=" "+nz(o.n)+" ",x=" "+o.x+" ",s=0;for(var i=0;i<ws.length;i++){var a=" "+ws[i];if(n.indexOf(a)>=0)s+=5;else if(x.indexOf(a+" ")>=0||ws[i].length>4&&x.indexOf(a)>=0)s+=1;else return[0,o]}return[s,o]}).filter(function(x){return x[0]}).sort(function(a,b){return b[0]-a[0]}).map(function(x){return x[1]})}
  return L.length?'<h2 class="fz-gt">Luci, misteri e curiosit\u00e0</h2><div class="cv cv-c"><div class="cv-l">'+L.slice(0,6).map(function(o){return riga(o)}).join("")+'</div></div>':""},
 N:idx,DI:DI};
window.__CV=CV;
function su(){return[["om","__OMB"],["mi","__MIS"],["vf","__VF"],["uv","__UV"],["nc","__NC"],["ct","__CT"],["ap","__AP"]].filter(function(x){var o=document.getElementById(x[0]);return o&&!o.hidden}).map(function(x){return window[x[1]]})[0]}
function vai(f){var a=su();if(a&&a.chiudi)a.chiudi(f);else f()}
function modale(f){var x=document.getElementById("mdx"),a=document.documentElement.classList.contains("mdopen"),h=history.state&&history.state.md;if(x&&a)x.click();if(!f)return;if(a&&h)setTimeout(f,140);else f()}
function apri(id,b){idx();var o=BY[id];if(!o)return;var k=o.k;
 if(o.t==="s"){return modale(function(){__FEED.go("storie");__FEED.goS(o.z.i,0)})}
 if(o.t==="l"){return modale(function(){__FEED.sec("scuola",{keep:1});__SCUOLA.open(k)})}
 if(o.t==="o")return __OMB.apri(k);if(o.t==="m")return __MIS.apri(k,b);if(o.t==="v")return __VF.una(k,b);
 var p=k.split(":");__UV.apri(p[0],b,+p[1])}
CV.apri=apri;CV.vai=vai;CV.modale=function(f){modale(f)};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-cv],[data-cve]");if(!b)return;e.preventDefault();e.stopPropagation();var c=b.dataset.cv,v=b.dataset.cve,bi=!!b.dataset.cvb;vai(function(){if(v!=null)__ATL.openModal(+v);else apri(c,bi)})},true);
var st=document.createElement("style"),Z=":is(#z,*):is(#z,*) ";st.textContent=Z+".cv{margin:28px 0;font-family:Inter,system-ui,sans-serif;text-align:left}"+Z+".cv.cv-c{margin:0 0 8px}"+Z+".cv h3{margin:0 0 10px;font:650 20px/1.25 Inter,system-ui,sans-serif;letter-spacing:-.01em;color:#f5f5f7}"+Z+".cv-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr));gap:8px}"+Z+".cv-r{display:flex;align-items:flex-start;gap:11px;width:100%;min-height:62px;margin:0;padding:12px 14px;border:0;border-radius:16px!important;background:#1c1c1e;color:#f5f5f7;font:600 16px/1.3 Inter,system-ui,sans-serif;letter-spacing:0;text-align:left;cursor:pointer;box-shadow:none}"+Z+".cv-r:hover{background:#2c2c2e}"+Z+".cv-r:focus-visible{outline:3px solid #6cb4ff;outline-offset:2px}"+Z+".cv-r i{flex:0 0 9px;height:9px;margin-top:5px;border-radius:50%}"+Z+".cv-r span{min-width:0}"+Z+".cv-r small{display:block;margin:0 0 2px;font:500 13px/1.35 Inter,system-ui,sans-serif;color:#b0b0b6}";document.head.appendChild(st);
/* Indietro chiude la scheda aperta invece di uscire dalla pagina */
(function(){var H=document.documentElement,on=H.classList.contains("mdopen"),mio=0,md=function(){return!!(history.state&&history.state.md)};
function metti(){if(!md())try{history.pushState(Object.assign({},history.state,{md:1}),"")}catch(x){}}
if(on)metti();
new MutationObserver(function(){var o=H.classList.contains("mdopen");if(o===on)return;on=o;if(o)metti();else if(md()){mio=1;history.back()}}).observe(H,{attributes:true,attributeFilter:["class"]});
addEventListener("popstate",function(e){if(mio){mio=0;e.stopImmediatePropagation();return}
 if(H.classList.contains("mdopen")){if(!md()){e.stopImmediatePropagation();modale()}}
 else if(md()&&!su()){e.stopImmediatePropagation();setTimeout(function(){history.back()},0)}},true)})();
})();
