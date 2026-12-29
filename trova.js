/* Una sola ricerca per tutta l'app: ignora articoli e preposizioni, perdona gli errori di battitura, e se non trova tutto propone il piu' vicino. */
(function(){
"use strict";
var ST={};"a ad al allo alla ai agli alle all b c d da dal dallo dalla dai dagli dalle dall de del dello della dei degli delle dell der des di do dos du e ed el en et i il in l la le les lo gli nel nello nella nei negli nelle nell o of on per su sul sullo sulla sui sugli sulle sull the to tra fra un uno una van von y con che chi cosa come quando dove perche era sono".split(" ").forEach(function(w){ST[w]=1});
var nz=function(s){return String(s==null?"":s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/<[^>]+>/g," ").replace(/[^a-z0-9]+/g," ").trim()};
var D=null,VO=null,n0=0;
function E(){return(window.__ATL&&__ATL.E)||[]}
function idx(){var e=E();if(D&&n0===e.length)return;n0=e.length;D=[];VO={};var CN={};((window.__ATL&&__ATL.CO)||[]).forEach(function(c){CN[c.k]=c.n});
 var agg=function(s,p){s.split(" ").forEach(function(w){if(w.length>2&&(!VO[w]||VO[w]<p))VO[w]=p})};
 e.forEach(function(x){if(x.hid)return;var n=" "+nz(x.n)+" ",i=" "+nz(x.en_n)+" ",t=" "+nz(x.d+" "+(CN[x.c]||""))+" ";D.push({e:x,n:n,i:i,t:t});agg(n,3);agg(i,2);agg(t,1)});
 try{(window.__CV&&__CV.N?__CV.N():[]).forEach(function(o){agg(nz(o.n),3);agg(nz(o.x),1)});(window.__FEED&&__FEED.ST||[]).forEach(function(s){agg(nz(s.t+" "+s.s),2)})}catch(x){}}
/* distanza con scambio di lettere vicine, si ferma oltre il massimo */
function dist(a,b,m){var la=a.length,lb=b.length;if(Math.abs(la-lb)>m)return 9;var p2=[],p=[],c=[],i,j;for(j=0;j<=lb;j++)p[j]=j;for(i=1;i<=la;i++){c=[i];var mi=i;for(j=1;j<=lb;j++){var k=a[i-1]===b[j-1]?0:1;c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+k);if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],p2[j-2]+1);if(c[j]<mi)mi=c[j]}if(mi>m)return 9;p2=p;p=c}return p[lb]}
function parole(q){var w=nz(q).split(" ").filter(Boolean),k=w.filter(function(x){return!ST[x]&&(x.length>1||/\d/.test(x))});return k.length?k:w.filter(function(x){return x.length>1})}
function esiste(w){for(var v in VO)if(v.indexOf(w)===0)return true;return w.length>3&&Object.keys(VO).some(function(v){return v.indexOf(w)>=0})}
/* come suona: ghandi e gandhi, voinich e voynich, tutankamon e tutankhamon */
function suono(w){return w.replace(/ph/g,"f").replace(/h/g,"").replace(/[kq]/g,"c").replace(/[yj]/g,"i").replace(/w/g,"v").replace(/(.)\1/g,"$1")}
function vicina(w){if(w.length<4||/\d/.test(w))return null;var m=w.length>6?2:1,b=null,bs=99,sw=suono(w);for(var v in VO){if(v.length<3)continue;var d=suono(v)===sw?.4:dist(w,v,m);if(d<=m){var s=d*10-VO[v]-(v[0]===w[0]?3:0);if(s<bs){bs=s;b=v}}}return b}
function corr(q){idx();var c=false,inc={},l=parole(q).map(function(w){w={jeanne:"joan"}[w]||w;if(esiste(w))return w;var v=vicina(w);if(v){c=true;if(suono(v)!==suono(w))inc[v]=1;return v}return w});return{p:l.filter(function(w,i){return l.indexOf(w)===i}),c:c,inc:inc}}
function punti(x,w){var a=" "+w;if(x.n.indexOf(a+" ")>=0)return 7;if(x.n.indexOf(a)>=0)return 6;if(w.length>3&&x.n.indexOf(w)>=0)return 4;if(x.i.indexOf(a+" ")>=0)return 5;if(x.i.indexOf(a)>=0&&w.length>3)return 3;if(x.t.indexOf(a+" ")>=0)return 1.5;if(x.t.indexOf(a)>=0)return 1;return w.length>4&&x.t.indexOf(w)>=0?.5:0}
/* L = eventi, simili = vero se nessun evento ha tutte le parole */
function trova(q,f){var k=corr(q),ws=k.p,o=[],r=[];if(!ws.length)return{L:[],p:ws,c:false,simili:false};
 var raro={};ws.forEach(function(w){var c=0,a=" "+w+" ";D.forEach(function(x){if(x.n.indexOf(a)>=0)c++});raro[w]=w.length>3&&c<=7&&!k.inc[w]});
 D.forEach(function(x){if(f&&!f(x.e))return;var s=0,n=0,g=0;ws.forEach(function(w){var p=punti(x,w);if(p){s+=p;n++;if(raro[w]&&p>=5)g+=p;else if(w.length>5&&p===1.5&&!k.inc[w])g+=1}});if(n===ws.length)o.push([s,x.e]);else if(g)r.push([g,x.e])});
 var or=function(a,b){return b[0]-a[0]||a[1].y-b[1].y},si=!o.length,l;o.sort(or);r.sort(or);
 /* pochi risultati precisi: aggiunge quelli che hanno nel titolo il nome cercato */
 l=si?r.slice(0,8):o.length<4&&ws.length>1?o.concat(r.filter(function(z){return z[0]>=5}).slice(0,6)):o;
 return{L:l.map(function(z){return z[1]}),p:ws,c:k.c,simili:si&&l.length>0}}
function dentro(t,ws){var x=" "+nz(t);return ws.length>0&&ws.every(function(w){return x.indexOf(" "+w)>=0||w.length>3&&x.indexOf(w)>=0})}
window.__TROVA={trova:trova,dentro:dentro,corr:corr};
})();
