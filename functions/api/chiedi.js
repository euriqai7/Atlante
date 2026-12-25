/* Assistente AI dell'Atlante: inoltra le domande allo scenario Make.
   L'indirizzo del webhook resta sul server (variabile d'ambiente ATLANTE_HOOK di Cloudflare Pages)
   e non compare mai nel codice pubblico. Limiti: solo POST dal sito, domande brevi,
   al massimo 6 domande al minuto e 40 all'ora per indirizzo IP,
   più un tetto giornaliero complessivo (variabile ATLANTE_LIMITE_GIORNO, predefinito 300) per contenere la spesa. */
const PER_MIN = 6, PER_ORA = 40, MAX_BYTES = 6000;
const ORIGINI = [/^https:\/\/([a-z0-9-]+\.)?atlante-sincronico\.pages\.dev$/, /^http:\/\/localhost(:\d+)?$/];

function risposta(stato, testo, extra = {}) {
  return new Response(JSON.stringify({ errore: testo }), {
    status: stato,
    headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, extra)
  });
}

async function conta(chiave, finestra, limite) {
  /* contatore approssimato nella cache del nodo Cloudflare (non serve configurare nulla) */
  const cache = caches.default;
  const url = new URL("https://limiti.atlante.invalid/" + encodeURIComponent(chiave));
  const vecchio = await cache.match(url);
  const n = vecchio ? (parseInt(await vecchio.text(), 10) || 0) + 1 : 1;
  await cache.put(url, new Response(String(n), { headers: { "Cache-Control": "max-age=" + finestra } }));
  return n <= limite;
}

export async function onRequestPost({ request, env }) {
  const hook = env.ATLANTE_HOOK;
  if (!hook) return risposta(503, "Assistente non configurato.");
  const origine = request.headers.get("Origin") || "";
  if (origine && !ORIGINI.some(r => r.test(origine))) return risposta(403, "Origine non ammessa.");
  const lung = parseInt(request.headers.get("Content-Length") || "0", 10);
  if (lung > MAX_BYTES) return risposta(413, "Domanda troppo lunga.");
  const corpo = await request.text();
  if (corpo.length > MAX_BYTES || corpo.trim().length < 4) return risposta(400, "Domanda non valida.");
  const ip = request.headers.get("CF-Connecting-IP") || "sconosciuto";
  const ora = Date.now();
  const okMin = await conta(ip + ":m:" + Math.floor(ora / 60000), 70, PER_MIN);
  const okOra = await conta(ip + ":h:" + Math.floor(ora / 3600000), 3700, PER_ORA);
  const tetto = parseInt(env.ATLANTE_LIMITE_GIORNO || "300", 10);
  const okGiorno = await conta("tutti:g:" + Math.floor(ora / 86400000), 90000, tetto);
  if (!okGiorno) return risposta(429, "L'assistente ha raggiunto il limite di domande per oggi: riprova domani.", { "Retry-After": "3600" });
  if (!okMin || !okOra) return risposta(429, "Troppe domande in poco tempo: riprova tra qualche minuto.", { "Retry-After": "60" });
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 45000);
  try {
    const r = await fetch(hook, { method: "POST", body: corpo, headers: { "Content-Type": (()=>{ try { JSON.parse(corpo); return "application/json"; } catch (e) { return request.headers.get("Content-Type") || "text/plain"; } })() }, signal: ctl.signal });
    const testo = await r.text();
    return new Response(testo, { status: r.ok ? 200 : 502, headers: { "Content-Type": r.headers.get("Content-Type") || "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
  } catch (e) {
    return risposta(504, "L'assistente non ha risposto in tempo.");
  } finally { clearTimeout(t); }
}

export async function onRequest({ request }) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204 });
  return risposta(405, "Usa POST.", { Allow: "POST" });
}
