/* Controllo eseguito a ogni pubblicazione: se i dati o il codice sono rotti, la pubblicazione si ferma
   e online resta la versione precedente, che funziona. */
const fs=require("fs");let fail=0;
const say=(ok,m)=>{console.log((ok?"OK   ":"ERRORE ")+m);if(!ok)fail++};
const t=fs.readFileSync("index.html","utf8");
try{const i=t.indexOf("const RAW=[");const j=t.indexOf("\n];",i);const RAW=eval(t.slice(i+10,j+3));
 const bad=RAW.filter(r=>!Array.isArray(r)||r.length!==8||typeof r[1]!=="number"||typeof r[3]!=="string");
 say(!bad.length,`schede dell'Atlante: ${RAW.length}, malformate: ${bad.length}`);
 const bi=t.indexOf("const BIB={"),bk=new Set((t.slice(bi,t.indexOf("\n};",bi)).match(/\n(\w+):\{g:/g)||[]).map(x=>x.slice(1,-4)));const nb=RAW.filter(r=>!bk.has(r[7]));say(!nb.length,`bibliografia mancante: ${nb.map(r=>r[3]).join(", ")||"nessuna"}`);
 const names=new Set(RAW.map(r=>r[3]));say(names.size===RAW.length,`nomi doppi: ${RAW.length-names.size}`);
const W={};new Function("window",fs.readFileSync("storie.js","utf8"))(W);const Y={};RAW.forEach(r=>Y[r[3]]=r[1]);let st=0;W.__STORIE.L.forEach(s=>s.e.forEach((n,i)=>{if(!(n in Y)||(i&&Y[n]<Y[s.e[i-1]])){st++;console.log("   storia "+s.k+": "+n)}}));say(!st,`storie: ${W.__STORIE.L.length}, tappe mancanti o fuori ordine: ${st}`);
const V={document:{createElement:()=>({}),head:{appendChild(){}}}};new Function("window","document",fs.readFileSync("verso2030.js","utf8"))(V,V.document);const vk=new Set(W.__STORIE.L.map(s=>s.k)),vb=Object.entries(V.__V30.S).filter(([k,l])=>!vk.has(k)||l.some(i=>!V.__V30.I[i]||V.__V30.I[i].s.length<2)).map(x=>x[0]);say(!vb.length,`verso il 2030: ${Object.keys(V.__V30.S).length} storie, con problemi: ${vb.join(", ")||0}`);
const N0={};new Function("window",fs.readFileSync("ancora.js","utf8"))(N0);const nb0=[],nn=new Set(RAW.map(r=>r[3]));N0.__NC.P.forEach(p=>{if(p.e&&!nn.has(p.e))nb0.push(p.k+": scheda "+p.e);p.a.forEach((a,i)=>{if(a[4]&&a[6].length<2)nb0.push(p.k+": "+a[0]+" senza due fonti");if(a.t<(i?p.a[i-1].t:0)||a.g<0)nb0.push(p.k+": "+a[0]+" fuori ordine")})});say(!nb0.length,"notizie: "+N0.__NC.P.length+(nb0.length?" "+nb0.join("; "):""));
const PW={document:{createElement:()=>({}),head:{appendChild(){}},body:{}},location:{search:""},addEventListener(){}};new Function("window","document","location","addEventListener","URLSearchParams",fs.readFileSync("ponte.js","utf8"))(PW,PW.document,PW.location,PW.addEventListener,URLSearchParams);const pe=Object.entries(PW.__PONTE.EV).filter(([n,v])=>{const r=RAW.find(r=>r[3]===n);return !r||r[4]!==v.d||r[1]!==v.y});say(!pe.length,`ponte con i mondi: ${Object.keys(PW.__PONTE.EV).length} schede, diverse dall'Atlante: ${pe.map(x=>x[0]).join(", ")||0} (rigenera con ponte-gen.js)`);
}catch(e){say(false,"dati dell'Atlante illeggibili: "+e.message)}
for(const f of fs.readdirSync(".").filter(f=>f.endsWith(".html"))){
 const h=fs.readFileSync(f,"utf8");const re=/<script>([\s\S]*?)<\/script>/g;let m,n=0,e=0;
 while(m=re.exec(h)){try{new Function(m[1]);n++}catch(x){e++;console.log("   "+f+": "+x.message)}}
 say(!e,`${f}: ${n} script, ${e} con errori`);
 if(/fonts\.(googleapis|gstatic)\.com/.test(h))say(false,`${f}: carica ancora caratteri da Google`);
}
for(const f of fs.readdirSync(".").filter(f=>f.endsWith(".js")&&f!=="sw.js"&&f!=="config.js")){
 try{new Function(fs.readFileSync(f,"utf8"));say(true,f)}catch(x){say(false,f+": "+x.message)}
}
if(fail){console.log(`\n${fail} problemi: pubblicazione fermata.`);process.exit(1)}
console.log("\nTutto a posto.");
