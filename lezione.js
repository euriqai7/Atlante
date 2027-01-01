/* Lezioni interattive: una tappa alla volta, con attività costruite sulle schede e sui collegamenti dell'Atlante. */
(function(){
"use strict";
var SC=window.__SCUOLA,X=window.__SC,A=window.__ATL,F=window.__FEED;if(!SC||!X||!A||!F||window.__LEZ)return;
var BV=SC.B||{},SE=SC.S||{},by={};A.E.forEach(function(e){by[e.n]=e});
var esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var fy=function(y){return y<0?(-y)+" a.C.":String(y||1)},IN={eu:"in Europa",am:"nelle Americhe",as:"in Asia",af:"in Africa",oc:"in Oceania"};
var get=function(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},put=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
var css=`
#lz{position:fixed;inset:0;z-index:60;background:#000;color:#f5f5f7;font-family:Inter,system-ui,sans-serif;display:none;flex-direction:column;-webkit-tap-highlight-color:transparent}
#lz.on{display:flex}html.lz-on{overflow:hidden}
#lz *{box-sizing:border-box}#lz [hidden]{display:none!important}
#lz button,#lz textarea,#lz input{font-family:inherit;color:inherit}#lz button{cursor:pointer;text-shadow:none;box-shadow:none}
#lz :focus-visible{outline:2px solid #2997ff;outline-offset:2px}
#lz .lz-h{display:flex;align-items:center;gap:12px;padding:max(10px,env(safe-area-inset-top)) 12px 10px;max-width:760px;width:100%;margin:0 auto}
#lz .lz-ib{flex:0 0 44px;height:44px;border:0;border-radius:50%;background:#1d1d1f;display:grid;place-items:center;padding:0}
#lz .lz-ib svg{width:20px;height:20px}#lz .lz-ib:disabled{opacity:.35}
#lz .lz-pb{flex:1;height:8px;border-radius:9px;background:#2c2c2e;overflow:hidden}#lz .lz-pb i{display:block;height:100%;width:0;border-radius:9px;background:#30d158;transition:width .3s}
#lz .lz-b{flex:1;overflow-y:auto;overscroll-behavior:contain}
#lz .lz-c{max-width:640px;margin:0 auto;padding:12px 20px 28px;min-height:100%;display:flex;flex-direction:column;justify-content:center}
#lz .lz-f{border-top:1px solid #1d1d1f;padding:12px 20px max(14px,env(safe-area-inset-bottom))}
#lz .lz-f>div{max-width:600px;margin:0 auto}
#lz .lz-p{display:block;width:100%;min-height:52px;border:0;border-radius:99px;background:#0071e3;color:#fff;font-size:17px;font-weight:600;padding:0 22px}
#lz .lz-p:disabled{background:#2c2c2e;color:#8e8e93;cursor:default}
#lz .lz-p2{display:block;width:100%;min-height:48px;margin-top:8px;border:0;border-radius:99px;background:none;color:#2997ff;font-size:17px;font-weight:500}
#lz .lz-fb{margin:0 0 12px;font-size:16px;line-height:1.42;color:#d2d2d7}#lz .lz-fb b{display:block;font-size:19px;margin-bottom:3px}
#lz .lz-fb.si b{color:#30d158}#lz .lz-fb.no b{color:#ff9f0a}
#lz .lz-k{margin:0 0 8px;color:#ffcf7a;font-size:15px;font-weight:600}
#lz h2{font:700 clamp(27px,6.6vw,38px)/1.12 Inter,system-ui,sans-serif;letter-spacing:-.03em;margin:0 0 14px;color:#f5f5f7;text-wrap:balance}
#lz h2.q{font-size:clamp(23px,5.6vw,30px);line-height:1.2}
#lz p{font-size:18px;line-height:1.5;margin:0 0 16px;color:#d2d2d7}#lz.el p.tx{font-size:21px}
#lz p.s{font-size:15px;color:#98989d}
#lz .lz-im{width:100%;height:min(38vh,340px);object-fit:cover;border-radius:20px;background:#111113;display:block}
#lz .lz-cr{font-size:12px!important;line-height:1.35!important;color:#98989d!important;margin:6px 0 16px!important}#lz a{color:#6cb4ff}
#lz .lz-y{font-size:36px;font-weight:700;letter-spacing:-.035em;line-height:1;margin:0 0 6px;font-variant-numeric:tabular-nums}
#lz .lz-r{display:flex;gap:8px;flex-wrap:wrap}
#lz .lz-s{border:0;border-radius:99px;background:#1d1d1f;min-height:44px;padding:0 18px;font-size:15px;font-weight:600;color:#f5f5f7}
#lz .lz-o{display:grid;gap:10px;margin:0;padding:0;list-style:none}
#lz .lz-o button{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;padding:12px 16px;border:2px solid #2c2c2e;border-radius:16px;background:#111113;text-align:left;font-size:17px;font-weight:500;line-height:1.3;color:#f5f5f7}
#lz .lz-o button small{margin-left:auto;flex:0 0 auto;font-size:14px;color:#c7c7cc;font-weight:600}
#lz .lz-o button.pk{border-color:#0071e3}#lz .lz-o button.si{border-color:#30d158;background:#0d2a16}#lz .lz-o button.no{border-color:#ff9f0a;background:#2b1d06}
#lz .lz-o button:disabled{cursor:default;opacity:1}
#lz .lz-o button>i{flex:0 0 28px;height:28px;border-radius:50%;background:#2c2c2e;display:grid;place-items:center;font-style:normal;font-size:15px;font-weight:700}
#lz .lz-o button.pk>i{background:#0071e3}
#lz .lz-m{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:10px}#lz .lz-m .lz-o{align-content:start}#lz .lz-m button{font-size:15px;min-height:64px;padding:10px 12px;overflow-wrap:anywhere}
#lz .lz-mp{position:relative;border-radius:20px;overflow:hidden;background:#0a1a33;height:min(44vh,360px)}#lz .lz-mp canvas{width:100%;height:100%;display:block}
#lz .lz-mp button{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:3px solid #fff;background:#0071e3;color:#fff;font-size:17px;font-weight:700;padding:0}
#lz .lz-mp button.si{background:#30d158;color:#000}#lz .lz-mp button.no{background:#ff9f0a;color:#000}
#lz .lz-sl{text-align:center;padding:10px 0}#lz .lz-sl output{display:block;font-size:56px;font-weight:700;letter-spacing:-.04em;line-height:1.1;font-variant-numeric:tabular-nums;margin-bottom:18px}
#lz input[type=range]{width:100%;height:44px;accent-color:#0071e3;margin:0;background:none}
#lz .lz-e{display:flex;justify-content:space-between;color:#98989d;font-size:14px}
#lz .lz-w{display:grid;gap:8px;margin:4px 0 0}#lz .lz-w button{border:0;border-radius:16px;background:#111113;min-height:56px;padding:12px 16px;text-align:left;font-size:17px;font-weight:600}
#lz .lz-w button span{display:block;margin-top:4px;font-size:16px;font-weight:400;line-height:1.4;color:#c7c7cc}#lz .lz-w button em{float:right;font-style:normal;color:#2997ff;font-size:14px;font-weight:500}
#lz textarea{width:100%;min-height:150px;border:1px solid #3a3a3c;border-radius:16px;background:#111113;padding:14px 16px;font-size:17px;line-height:1.45;resize:vertical}
#lz .lz-st{display:flex;gap:10px;justify-content:center;margin:0 0 18px}#lz .lz-st svg{width:58px;height:58px;fill:#2c2c2e}#lz .lz-st svg.on{fill:#ffcf7a}
#lz .lz-l{margin:0 0 20px;border-radius:18px;background:#111113;overflow:hidden}#lz .lz-l button{display:flex;gap:12px;justify-content:space-between;align-items:center;width:100%;min-height:54px;border:0;border-top:1px solid #232326;background:none;text-align:left;font-size:17px;padding:12px 16px;font-weight:500}#lz .lz-l button:first-child{border-top:0}#lz .lz-l small{color:#98989d;font-size:14px;flex:0 0 auto}
#lz h3{font:600 19px/1.25 Inter,system-ui,sans-serif;margin:6px 0 10px;color:#f5f5f7}
html.lz-on .md{z-index:70}
html.classe #lz p{font-size:26px}html.classe #lz .lz-o button{font-size:23px}
@media (max-height:640px){#lz .lz-im{height:26vh}#lz .lz-c{justify-content:flex-start}}
@media (prefers-reduced-motion:reduce){#lz .lz-pb i{transition:none}}
`;
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var sv=function(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+p+'"/></svg>'};
var Z=document.createElement("div");Z.id="lz";Z.setAttribute("role","dialog");Z.setAttribute("aria-modal","true");Z.setAttribute("aria-label","Lezione interattiva");
Z.innerHTML='<div class="lz-h"><button type="button" class="lz-ib" data-a="x" aria-label="Chiudi">'+sv("M6 6l12 12M18 6L6 18")+'</button><div class="lz-pb" role="progressbar" aria-label="Avanzamento" aria-valuemin="0" aria-valuemax="100"><i></i></div><button type="button" class="lz-ib" data-a="bk" aria-label="Indietro">'+sv("M15 5l-7 7 7 7")+'</button></div><div class="lz-b"><div class="lz-c"></div></div><div class="lz-f"><div><div class="lz-fb" aria-live="polite" hidden></div><button type="button" class="lz-p" data-a="go"></button><button type="button" class="lz-p2" data-a="alt" hidden></button></div></div>';
document.body.appendChild(Z);
var C=Z.querySelector(".lz-c"),B=Z.querySelector(".lz-b"),FB=Z.querySelector(".lz-fb"),GO=Z.querySelector(".lz-p"),AL=Z.querySelector(".lz-p2"),PB=Z.querySelector(".lz-pb");
var K=null,rnd=Math.random;
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(rnd()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
var yl=function(e){return e.lab||fy(e.y)},ok=function(e){return e&&!e.hid};
/* ---- attività: ognuna restituisce null se le schede non bastano per una domanda corretta ---- */
var M={
prima:function(c){var s=sh(c.seen),i,j;for(i=0;i<s.length;i++)for(j=i+1;j<s.length;j++)if(s[i].y!==s[j].y){var a=s[i].y<s[j].y?s[i]:s[j],b=a===s[i]?s[j]:s[i];return{t:"sc",k:"Prima o dopo",q:"Che cosa è successo prima?",o:sh([[a.n,1,yl(a)],[b.n,0,yl(b)]]),x:"Prima «"+a.n+"» ("+yl(a)+"), poi «"+b.n+"» ("+yl(b)+").",r:[a.n,b.n]}}return null},
causa:function(c){var s=sh(c.seen.filter(function(e){return e.id!=null})),i;for(i=0;i<s.length;i++){var e=s[i],L=X.links(e.id).filter(function(l){return l.t==="cau"&&l.n&&ok(l.e)&&l.e.y!==e.y&&(l.dir<0)===(l.e.y<e.y)});if(!L.length)continue;
 var l=sh(L)[0],back=l.dir<0,all=X.links(e.id).map(function(z){return z.e.n});
 /* i distrattori stanno dalla parte sbagliata del tempo: non possono essere la risposta */
 var d=function(P){return P.filter(function(z){return ok(z)&&z.n!==e.n&&all.indexOf(z.n)<0&&(back?z.y>e.y:z.y<e.y)})},D=sh(d(c.ev)).concat(sh(d(c.pool)).sort(function(a,b){return Math.abs(a.y-e.y)-Math.abs(b.y-e.y)}).slice(0,6)).filter(function(z,k,a){return a.indexOf(z)===k}).slice(0,2);if(D.length<2)continue;
 return{t:"sc",k:"Collega i fatti",q:back?"Quale fatto viene prima di «"+e.n+"» ed è collegato?":"Quale fatto viene dopo «"+e.n+"» ed è collegato?",o:sh([[l.e.n,1,yl(l.e)]].concat(D.map(function(z){return[z.n,0,yl(z)]}))),x:l.n+(/[.!?]$/.test(l.n)?"":"."),r:[e.n]}}return null},
intanto:function(c){var s=sh(c.seen.filter(function(e){return e.id!=null&&e.y>-1000})),i;for(i=0;i<s.length;i++){var e=s[i],w=e.y<0?60:e.y<1400?25:e.y<1800?12:3,N=A.E.filter(function(o){return ok(o)&&o.c!==e.c&&Math.abs(o.y-e.y)<=w});if(!N.length)continue;var a=sh(N)[0],far=Math.max(150,w*8),D=[];
 sh(A.E.filter(function(o){return ok(o)&&o.c===a.c&&Math.abs(o.y-e.y)>far}).sort(function(p,q){return Math.abs(p.y-e.y)-Math.abs(q.y-e.y)}).slice(0,7)).forEach(function(o){if(D.length<2)D.push(o)});if(D.length<2)continue;
 return{t:"sc",k:"Intanto nel mondo",q:"Siamo nel "+fy(e.y)+", «"+e.n+"». Che cosa succede "+IN[a.c]+" più o meno negli stessi anni?",o:sh([[a.n,1,fy(a.y)]].concat(D.map(function(z){return[z.n,0,fy(z.y)]}))),x:a.d,r:[a.n]}}return null},
foto:function(c){var s=sh(c.seen.slice(0,-1)),i;for(i=0;i<s.length;i++){var m=F.img(s[i].n);if(!m)continue;var D=sh(c.ev.filter(function(z){var n=F.img(z.n);return z!==s[i]&&(!n||n.f!==m.f)})).slice(0,2);if(D.length<2)return null;
 return{t:"sc",k:"Guarda bene",q:"A quale tappa appartiene questa immagine?",im:m,o:sh([[s[i].n,1,yl(s[i])]].concat(D.map(function(z){return[z.n,0,yl(z)]}))),x:m.c+".",r:[s[i].n]}}return null},
mappa:function(c){if(!window.d3||!F.DM())return null;var s=sh(c.seen.filter(function(e){return e.la!=null})),i;for(i=0;i<s.length;i++){var e=s[i],P=[e],far=function(z){return P.every(function(p){var d=Math.max(Math.abs(p.la-z.la)*1.3,Math.abs(p.lo-z.lo));return d>9&&d<150})};
 sh(c.ev).concat(sh(c.pool)).forEach(function(z){if(P.length<3&&z.la!=null&&far(z))P.push(z)});if(P.length<3)continue;
 var la=P.map(function(p){return p.la}),lo=P.map(function(p){return p.lo}),W=Math.max.apply(0,lo)-Math.min.apply(0,lo),H=Math.max.apply(0,la)-Math.min.apply(0,la),ex=Math.max(W,H*1.1);
 var clear=P.every(function(p,a){return P.every(function(q,b){return a>=b||Math.max(Math.abs(p.lo-q.lo),Math.abs(p.la-q.la))>ex*.24})});if(!clear)continue;
 return{t:"map",k:"Sulla mappa",q:"Dove è successo «"+e.n+"»?",p:sh(P).map(function(p){return{la:p.la,lo:p.lo,n:p.n,g:p===e}}),x:"Gli altri punti sono: "+P.slice(1).map(function(p){return "«"+p.n+"»"}).join(" e ")+".",r:[e.n]}}return null},
parole:function(c){if(!c.w||c.w.length<2||c.pw)return null;c.pw=1;return{t:"mt",k:"Le parole",q:"Abbina ogni parola al suo significato",w:c.w.slice(0,4)}}
};
function ordina(c,n){var u=[],s=sh(c.ev).filter(function(e){if(u.indexOf(e.y)>=0)return false;u.push(e.y);return true}).slice(0,n);if(s.length<3)return null;return{t:"or",k:"Rimetti in ordine",q:"Tocca le tappe dalla più antica alla più recente",o:s.map(function(e){return{n:e.n,y:e.y,l:yl(e)}})}}
function anno(e){var y=e.y,w=y<-1000?2000:y<0?600:y<1400?500:y<1800?240:90,s=y<-1000?50:y<1400?10:1,a=Math.round((y-w*(.2+rnd()*.6))/s)*s,b=a+w;if(b>2025){a-=b-2025;b=2025}return{t:"an",k:"Prova a indovinare",q:"In che anno? «"+e.n+"»",y:y,a:a,b:b,s:s,w:w,r:[e.n]}}
function bivio(n){var b=BV[n];return{t:"sc",biv:1,k:"Al bivio",q:b[0],o:sh([[b[1][0],1,""],[b[1][1],0,""],[b[1][2],0,""]]),x:b[2],r:[n]}}
/* all'indietro: dopo ogni tappa si cerca la causa. Le risposte sbagliate sono fatti successivi, quindi non possono esserlo */
function perche(e,c){var w=e.id!=null&&F.perche&&F.perche(e);if(!w||!w.c||!w.e)return null;var no=function(P){return P.filter(function(z){return ok(z)&&z.y>e.y&&z.n!==w.e.n})},D=sh(no(c.ev)).concat(no(c.pool).sort(function(a,b){return a.y-b.y}).slice(0,6)).filter(function(z,i,a){return a.indexOf(z)===i}).slice(0,2);if(D.length<2)return null;
 return{t:"sc",k:"Perché?",q:"«"+e.n+"»: perché si è arrivati a questo?",o:sh([[w.e.n,1,yl(w.e)]].concat(D.map(function(z){return[z.n,0,yl(z)]}))),x:w.t,r:[e.n]}}
function build(k){rnd=rng(k.seed);var c={ev:k.ev,seen:[],pool:k.pool,w:k.w},S=[],T=k.rev?["mappa","intanto","prima","foto","parole"]:["mappa","causa","intanto","prima","foto","parole"],q=sh(T),el=k.lv==="el";
 function next(){for(var j=0;j<q.length;j++){var f=q[j],r=M[f](c);if(r){q.splice(j,1);q.push(f);return r}}return null}
 if(k.play){c.seen=k.ev.slice();k.ev.filter(function(e){return BV[e.n]}).slice(0,2).forEach(function(e){S.push(bivio(e.n))});q=q.filter(function(f){return f!=="parole"});for(var z=0;z<5;z++){var a=next();if(a)S.splice(Math.min(S.length,z*2),0,a)}S.push(anno(sh(k.ev)[0]));var o=ordina(c,5);if(o)S.push(o);S.push({t:"fine"});return S}
 S.push({t:"in"});
 k.ev.forEach(function(e,i){if(BV[e.n])S.push(bivio(e.n));else if(i&&i%3===2&&!el&&e.id!=null)S.push(anno(e));S.push({t:"tp",e:e,i:i});c.seen.push(e);var pq=k.rev?perche(e,c):null;if(pq&&i%5!==4)S.push(pq);else if(i%2===1&&i<k.ev.length-1){var r=next();if(r)S.push(r)}});
 if(!c.pw){var p=M.parole(c);if(p)S.push(p)}
 var o2=ordina(c,el?4:5);if(o2)S.push(o2);if(k.q&&k.q.length)S.push({t:"ri",q:k.q[Math.floor(rnd()*k.q.length)]});S.push({t:"fine"});return S}
/* ---- avvio ---- */
function evOf(t){return t.x?t.x.map(function(x){return{n:x[1],d:x[2],y:x[5],lab:x[0],s:x[3],im:x[4]&&{f:x[4][0],c:x[4][1],a:x[4][2],l:x[4][3],p:"center"}}}):t.e.map(function(n){return by[n]}).filter(ok)}
function poolOf(l){var o=[];l.c.forEach(function(c){c.a.forEach(function(t){t.e.forEach(function(n){var e=by[n];if(ok(e)&&o.indexOf(e)<0)o.push(e)})})});return o}
var CUR=get("vt-lez-cur",null),DN=get("vt-lez",{});
function start(k,i,ok0){if(k.rev)k.ev.reverse();k.S=build(k);k.i=i||0;k.done={};k.n=0;k.ok=0;k.miss=[];if(ok0){k.ok=ok0.ok;k.n=ok0.n;k.miss=ok0.miss||[];for(var j=0;j<k.i;j++)k.done[j]=1}var K0=K;K=k;k.foc=K0?K0.foc:document.activeElement;
 Z.className="on "+(k.lv||"");document.documentElement.classList.add("lz-on");if(!K0)try{history.pushState({fd:k.play?"storie":"sezione/scuola",lz:1},"",location.href)}catch(e){}show()}
function lesson(t,res){if(typeof t==="string")SC.L.forEach(function(l){l.c.forEach(function(c){c.a.forEach(function(z){if(z.k===t)t=z})})});if(!t||typeof t==="string")return;var r=res&&CUR&&CUR.k===t.k?CUR:null;
 start({key:t.k,t:t,lv:t.lv.k,ti:t.t,intro:t.i,w:t.w,q:t.q,ev:evOf(t),pool:poolOf(t.lv),rev:r?!!r.rev:rev(),seed:r?r.seed:Math.floor(Math.random()*1e9)},r?r.i:0,r)}
function rev(){return !!(F.rev&&F.rev())}
addEventListener("atlante:verso",function(){var k=K;if(!k||k.play||k.i||k.rev===rev())return;k.rev=rev();k.ev.reverse();k.S=build(k);show()});
function play(s){start({play:1,s:s,ti:s.t,w:[],ev:s.e.slice(),pool:A.E.filter(ok),lv:"me",seed:Math.floor(Math.random()*1e9)},0)}
function close(pop){if(!K)return;hush();var k=K;K=null;Z.className="";document.documentElement.classList.remove("lz-on");if(!pop)try{history.back()}catch(e){}if(k.t&&!k.go)SC.open(k.t);if(k.foc&&k.foc.isConnected)try{k.foc.focus()}catch(e){}}
addEventListener("popstate",function(e){if(K&&!(e.state&&e.state.lz))close(1)});
function hush(){try{speechSynthesis.cancel()}catch(e){}}
function feed(y,h){FB.className="lz-fb "+(y?"si":"no");FB.innerHTML="<b>"+h[0]+"</b>"+esc(h[1]);FB.hidden=false;GO.disabled=false;GO.textContent="Continua";AL.hidden=true;GO.focus({preventScroll:true})}
function mark(y,r){if(K.done[K.i])return;K.done[K.i]=1;K.n++;if(y)K.ok++;else(r||[]).forEach(function(n){if(K.miss.indexOf(n)<0)K.miss.push(n)});sv0()}
function sv0(){if(K.play)return;CUR={k:K.key,rev:K.rev?1:0,seed:K.seed,i:K.i,ok:K.ok,n:K.n,miss:K.miss};put("vt-lez-cur",CUR)}
var SI=["Giusto!","Esatto!","Bravo, è così!","Proprio così!"],NO=["Non proprio.","Quasi.","No, ma ora lo sai."];SI[2]="Sì, è così!";
var pk=function(a){return a[Math.floor(Math.random()*a.length)]};
function img(m){return '<img class="lz-im" alt="'+esc(m.c)+'" style="object-position:'+(m.p||"center 30%")+'" src="'+esc(F.SF(m.f,800))+'"><p class="lz-cr">'+(m.b?F.BD[m.b]+". ":"")+esc(m.c)+'. <a href="'+F.FP(m.f)+'" target="_blank" rel="noopener">'+esc(m.a)+" \u00b7 "+esc(m.l)+"</a></p>"}
function show(){hush();var k=K,s=k.S[k.i],h="",pc=Math.round(k.i/(k.S.length-1)*100);PB.firstChild.style.width=pc+"%";PB.setAttribute("aria-valuenow",pc);Z.querySelector("[data-a=bk]").disabled=!k.i;
 FB.hidden=true;AL.hidden=true;GO.disabled=false;GO.textContent="Continua";s._n=[];var hd='<p class="lz-k">'+(s.k||"")+'</p>'+(s.q&&s.t!=="ri"?'<h2 class="q" tabindex="-1">'+esc(s.q)+'</h2>':"");
 if(s.t==="in"){var na=k.S.filter(function(x){return/sc|map|mt|or|an/.test(x.t)}).length;h='<p class="lz-k">'+esc(k.t.lv.n)+" \u00b7 "+esc(k.t.m)+'</p><h2 tabindex="-1">'+esc(k.ti)+'</h2><p class="tx">'+esc(k.intro)+'</p>'+(k.w.length?'<h3>Parole che ti serviranno</h3><div class="lz-w">'+k.w.map(function(w){return '<button type="button" data-w aria-expanded="false"><em>Scopri</em>'+esc(w[0])+'<span hidden>'+esc(w[1])+'</span></button>'}).join("")+'</div>':"")+'<p class="s" style="margin:18px 0 0">'+k.ev.length+' tappe'+(k.rev?", dalla più recente alla più antica,":"")+' e '+na+' attività.</p>'+(F.vb?F.vb():"");GO.textContent="Inizia"}
 else if(s.t==="tp"){var e=s.e,m=e.im||F.img(e.n),tx=k.lv==="el"&&SE[e.n]||e.d,pr=k.ev[s.i-1],g=pr&&e.id!=null?Math.abs(e.y-pr.y):null,ve=k.rev?" prima":" dopo";
  h=(m?img(m):window.__ANIMA&&e.la!=null?'<div class="lz-mm"></div><p class="lz-cr">Il luogo, con i confini dell\u2019epoca. Confini: Cliopatria (Seshat), CC BY 4.0, semplificati.</p>':"")+'<p class="lz-k">Tappa '+(s.i+1)+" di "+k.ev.length+(g?" \u00b7 "+(g===1?"un anno"+ve:g+" anni"+ve):"")+'</p><div class="lz-y"'+(e.lab?' style="font-size:25px"':"")+'>'+yl(e)+'</div><h2 tabindex="-1">'+esc(e.n)+'</h2><p class="tx">'+esc(tx)+'</p><div class="lz-r">'+("speechSynthesis" in window?'<button type="button" class="lz-s" data-a="ao">Ascolta</button>':"")+(e.id!=null?'<button type="button" class="lz-s" data-o="'+e.id+'">Scheda e fonti</button>':"")+(e.id!=null&&window.__MZ&&__MZ.di(e.n).length?'<button type="button" class="lz-s" data-mz="'+esc(__MZ.di(e.n)[0][0].k)+'">Nel museo</button>':"")+'</div>'+(e.id==null&&e.s?'<p class="s" style="margin-top:14px">Fonti: '+e.s.map(function(a){return '<a href="'+esc(a[1])+'" target="_blank" rel="noopener">'+esc(a[0])+'</a>'}).join(" \u00b7 ")+'</p>':"");s._tx=yl(e)+". "+e.n+". "+tx}
 else if(s.t==="sc"){h=hd+(s.im?'<img class="lz-im" alt="Immagine da riconoscere" style="margin-bottom:16px;object-position:'+(s.im.p||"center")+'" src="'+esc(F.SF(s.im.f,800))+'">':"")+'<ul class="lz-o">'+s.o.map(function(o,i){return '<li><button type="button" data-p="'+i+'">'+esc(o[0])+'</button></li>'}).join("")+'</ul>'+(s.biv?'<p class="s" style="margin:14px 0 0">La scena è immaginata. La risposta racconta che cosa accadde.</p>':"");GO.disabled=true;GO.textContent="Scegli una risposta"}
 else if(s.t==="map"){h=hd+'<div class="lz-mp"><canvas aria-hidden="true"></canvas>'+s.p.map(function(p,i){return '<button type="button" data-p="'+i+'" aria-label="Punto '+"ABC"[i]+'">'+"ABC"[i]+'</button>'}).join("")+'</div><p class="s" style="margin:10px 0 0">Tocca il punto giusto.</p>';GO.disabled=true;GO.textContent="Tocca un punto"}
 else if(s.t==="or"){h=hd+'<ul class="lz-o">'+s.o.map(function(o,i){return '<li><button type="button" data-p="'+i+'"><i></i>'+esc(o.n)+'</button></li>'}).join("")+'</ul>';GO.disabled=true;GO.textContent="Controlla";AL.hidden=false;AL.textContent="Ricomincia"}
 else if(s.t==="mt"){rnd=rng(K.seed+K.i);s._r=sh(s.w.map(function(_,i){return i}));s._l=sh(s.w.map(function(_,i){return i}));s._e=0;s._d=0;h=hd+'<div class="lz-m"><ul class="lz-o">'+s._l.map(function(i){return '<li><button type="button" data-l="'+i+'">'+esc(s.w[i][0])+'</button></li>'}).join("")+'</ul><ul class="lz-o">'+s._r.map(function(i){return '<li><button type="button" data-r="'+i+'">'+esc(s.w[i][1])+'</button></li>'}).join("")+'</ul></div>';GO.disabled=true;GO.textContent="Tocca una parola, poi il significato"}
 else if(s.t==="an"){var md=Math.round((s.a+s.b)/2/s.s)*s.s;h=hd+'<div class="lz-sl"><output>'+fy(md)+'</output><input type="range" min="'+s.a+'" max="'+s.b+'" step="'+s.s+'" value="'+md+'" aria-label="Anno" aria-valuetext="'+fy(md)+'"><div class="lz-e"><span>'+fy(s.a)+'</span><span>'+fy(s.b)+'</span></div></div>';GO.textContent="Conferma"}
 else if(s.t==="ri"){h='<p class="lz-k">Per ragionare</p><h2 class="q" tabindex="-1">'+esc(s.q)+'</h2><p class="s">Non c\u2019è una sola risposta giusta. Parlane in classe, o scrivi qui un appunto: resta su questo dispositivo.</p><textarea aria-label="Il tuo appunto" placeholder="Secondo me\u2026">'+esc(get("vt-note",{})[k.key]||"")+'</textarea>'}
 else h=end();
 C.innerHTML=h;B.scrollTop=0;if(s.t==="map")drawMap(s);var mm=C.querySelector(".lz-mm");if(mm)__ANIMA.mini(mm,s.e);var f=C.querySelector("h2");if(f)f.focus({preventScroll:true})}
function drawMap(s){var bx=C.querySelector(".lz-mp"),cv=bx.querySelector("canvas"),w=bx.clientWidth,h=bx.clientHeight,d=Math.min(devicePixelRatio||1,2);cv.width=w*d;cv.height=h*d;var g=cv.getContext("2d");g.scale(d,d);
 var lo=s.p.map(function(p){return p.lo}),la=s.p.map(function(p){return p.la}),W=Math.max.apply(0,lo)-Math.min.apply(0,lo),H=Math.max.apply(0,la)-Math.min.apply(0,la),cx=(Math.max.apply(0,lo)+Math.min.apply(0,lo))/2,cy=(Math.max.apply(0,la)+Math.min.apply(0,la))/2;
 var z=Math.min((w-84)/Math.max(W,18),(h-84)/Math.max(H,14)),p=d3.geo.equirectangular().scale(z*180/Math.PI).center([cx,cy]).translate([w/2,h/2]).precision(.3),q=d3.geo.path().projection(p).context(g);
 g.fillStyle="#0a1a33";g.fillRect(0,0,w,h);g.beginPath();q(d3.geo.graticule()());g.strokeStyle="rgba(140,190,255,.12)";g.lineWidth=.7;g.stroke();g.beginPath();q(F.DM());g.fillStyle=g.strokeStyle="#3f6f58";g.fill();g.lineWidth=1;g.stroke();
 [].forEach.call(bx.querySelectorAll("button"),function(b,i){var c=p([s.p[i].lo,s.p[i].la]);b.style.left=c[0]+"px";b.style.top=c[1]+"px"})}
function end(){var k=K,r=k.n?k.ok/k.n:1,s=r>=.9?3:r>=.6?2:1,h;if(!k.play){var o=DN[k.key];DN[k.key]={s:Math.max(s,o?o.s:0),ok:k.ok,n:k.n};put("vt-lez",DN);CUR=null;put("vt-lez-cur",null)}
 var star=function(on){return '<svg viewBox="0 0 24 24" class="'+(on?"on":"")+'" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/></svg>'};
 h='<div class="lz-st" role="img" aria-label="'+s+' stelle su 3">'+star(1)+star(s>1)+star(s>2)+'</div><h2 tabindex="-1" style="text-align:center">'+esc(k.ti)+'</h2><p style="text-align:center">'+k.ok+(k.ok===1?" risposta giusta":" risposte giuste")+" su "+k.n+'.</p>';
 var ms=k.miss.map(function(n){return by[n]}).filter(ok).slice(0,4);if(ms.length)h+='<h3>Da rivedere</h3><div class="lz-l">'+ms.map(function(e){return '<button type="button" data-o="'+e.id+'">'+esc(e.n)+'<small>'+fy(e.y)+'</small></button>'}).join("")+'</div>';
 if(!k.play){var N=k.ev.map(function(e){return e.n}),R=F.ST.map(function(z,i){return[z.e.filter(function(e){return N.indexOf(e.n)>=0}).length,i,z]}).filter(function(z){return z[0]>1}).sort(function(a,b){return b[0]-a[0]}).slice(0,2);
  if(R.length)h+='<h3>Continua con una storia</h3><div class="lz-l">'+R.map(function(z){return '<button type="button" data-st="'+z[1]+'">'+esc(z[2].t)+'<small>'+z[2].e.length+' tappe</small></button>'}).join("")+'</div>';
  var a=k.t.cl.a,nx=a[a.indexOf(k.t)+1];k.nx=nx;if(nx){GO.textContent="Prossima lezione: "+nx.t}else GO.textContent="Fine"}else GO.textContent="Fine";
 AL.hidden=false;AL.textContent="Rifai con domande nuove";return h}
function go(){var k=K,s=k.S[k.i];if(s.t==="an"&&!s._ok){s._ok=1;var v=+C.querySelector("input").value,df=Math.abs(v-s.y),y=df<=s.w*.1;C.querySelector("input").disabled=true;C.querySelector("output").textContent=fy(s.y);mark(y,s.r);return feed(y,[df<=s.s?"Preciso!":y?"Molto vicino!":"Era più lontano.",df?"La risposta è "+fy(s.y)+". Hai detto "+fy(v)+".":"È proprio il "+fy(s.y)+"."])}
 if(s.t==="or"&&!s._ok){s._ok=1;var g=s.o.slice().sort(function(a,b){return a.y-b.y}),bad=0;[].forEach.call(C.querySelectorAll(".lz-o button"),function(b){var o=s.o[+b.dataset.p],y=g[s._n.indexOf(+b.dataset.p)]===o;if(!y)bad++;b.className=y?"si":"no";b.disabled=true;b.querySelector("i").textContent=g.indexOf(o)+1;b.insertAdjacentHTML("beforeend","<small>"+o.l+"</small>")});mark(!bad,[]);return feed(!bad,[bad?"Quasi.":"Tutto in ordine!",bad?"I numeri ora mostrano l\u2019ordine giusto.":"Hai ricostruito la linea del tempo."])}
 if(s.t==="fine"){if(k.nx){var n=k.nx;k.t=n;start({key:n.k,t:n,lv:n.lv.k,ti:n.t,intro:n.i,w:n.w,q:n.q,ev:evOf(n),pool:poolOf(n.lv),rev:rev(),seed:Math.floor(Math.random()*1e9)},0);return}return close()}
 mv(1)}
function mv(d){K.i=Math.max(0,Math.min(K.S.length-1,K.i+d));var s=K.S[K.i];s._ok=0;if(K.S[K.i].t!=="fine")sv0();show()}
Z.addEventListener("click",function(ev){var b=ev.target.closest("button");if(!b||!K)return;var d=b.dataset,s=K.S[K.i];
 if(d.a==="x")return close();if(d.a==="bk")return mv(-1);if(d.a==="go")return go();
 if(d.a==="ao"){var on=b.textContent==="Ferma";hush();if(on){b.textContent="Ascolta";return}var u=new SpeechSynthesisUtterance(s._tx);u.lang="it-IT";u.rate=K.lv==="el"?.88:1;u.onend=u.onerror=function(){b.textContent="Ascolta"};b.textContent="Ferma";speechSynthesis.speak(u);return}
 if(d.o)return A.openModal(+d.o);
 if(d.st){var i=+d.st;K.go=1;close();setTimeout(function(){F.go("storie",{force:1});F.goS(i,0)},120);return}
 if("w" in d){var sp=b.querySelector("span"),o=sp.hidden;sp.hidden=!o;b.setAttribute("aria-expanded",o);b.querySelector("em").textContent=o?"":"Scopri";return}
 if(d.a==="alt"){if(s.t==="or"){s._n=[];[].forEach.call(C.querySelectorAll(".lz-o button"),function(x){x.className="";x.querySelector("i").textContent=""});GO.disabled=true;return}
  var k=K;k.seed=Math.floor(Math.random()*1e9);k.S=build(k);k.i=0;k.done={};k.n=k.ok=0;k.miss=[];return show()}
 if(d.p!=null&&(s.t==="sc"||s.t==="map")){if(s._a)return;s._a=1;var L=s.t==="sc"?s.o.map(function(o){return o[1]}):s.p.map(function(p){return p.g}),y=!!L[+d.p];
  [].forEach.call(C.querySelectorAll("[data-p]"),function(x){var j=+x.dataset.p;x.disabled=true;if(L[j])x.classList.add("si");else if(x===b)x.classList.add("no");if(s.t==="sc"&&s.o[j][2])x.insertAdjacentHTML("beforeend","<small>"+esc(s.o[j][2])+"</small>")});mark(y,s.r);s._a=0;return feed(y,[y?pk(SI):s.biv?"Andò diversamente.":pk(NO),s.x])}
 if(d.p!=null&&s.t==="or"&&!s._ok){var p=+d.p,j=s._n.indexOf(p);if(j>=0)s._n.splice(j,1);else s._n.push(p);[].forEach.call(C.querySelectorAll(".lz-o button"),function(x){var t=s._n.indexOf(+x.dataset.p);x.className=t>=0?"pk":"";x.querySelector("i").textContent=t>=0?t+1:""});GO.disabled=s._n.length<s.o.length;return}
 if(s.t==="mt"){if(b.classList.contains("si"))return;if(d.l!=null){[].forEach.call(C.querySelectorAll("[data-l]"),function(x){x.classList.toggle("pk",x===b)});s._s=d.l;return}
  if(d.r!=null){var l=C.querySelector("[data-l].pk");if(!l)return;if(l.dataset.l===d.r){l.className=b.className="si";s._d++;[].forEach.call(C.querySelectorAll(".no"),function(x){x.className=""});if(s._d===s.w.length){mark(s._e<2,[]);feed(s._e<2,[s._e?"Fatto!":"Tutte giuste!",s._e?(s._e===1?"Un tentativo sbagliato.":s._e+" tentativi sbagliati."):"Conosci le parole di questa lezione."])}}else{s._e++;b.className="no";setTimeout(function(){if(b.className==="no")b.className=""},700)}}}});
Z.addEventListener("input",function(e){if(!K)return;if(e.target.type==="range"){var y=+e.target.value;C.querySelector("output").textContent=fy(y);e.target.setAttribute("aria-valuetext",fy(y))}else if(e.target.tagName==="TEXTAREA"){var n=get("vt-note",{});n[K.key]=e.target.value;put("vt-note",n)}});
addEventListener("keydown",function(e){if(!K||document.documentElement.classList.contains("mdopen"))return;if(e.key==="Escape"){e.stopPropagation();close()}else if(e.key==="Tab"){var f=[].filter.call(Z.querySelectorAll("button:not(:disabled),a,input,textarea"),function(x){return x.offsetParent});if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}},true);
addEventListener("resize",function(){if(K&&K.S[K.i].t==="map")drawMap(K.S[K.i])});
window.__LEZ={open:lesson,play:play,close:close,res:function(k){return DN[k]},cur:function(){return CUR},build:function(t,seed){return build({t:t,lv:t.lv.k,w:t.w,q:t.q,ev:evOf(t),pool:poolOf(t.lv),seed:seed})},buildS:function(s,seed){return build({play:1,w:[],ev:s.e.slice(),pool:A.E.filter(ok),seed:seed})},state:function(){return K}};
if(!document.getElementById("scuola").querySelector(".sk").hidden)SC.redraw();
})();
