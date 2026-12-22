/* Proposte di correzione dei visitatori: inoltra allo scenario Make (stesso webhook dell'assistente,
   azione "contributo"), che le salva in Airtable nella tabella "Proposte dei visitatori" con stato "Da leggere".
   Nessuna proposta entra nel gioco senza verifica. Non raccoglie dati personali.
   Limiti: solo POST dal sito, testi brevi, fonte obbligatoria, al massimo 3 proposte al minuto e 10 all'ora per IP. */
const PER_MIN = 3, PER_ORA = 10, MAX_BYTES = 4000;
const ORIGINI = [/^https:\/\/([a-z0-9-]+\.)?atlante-sincronico\.pages\.dev$/, /^http:\/\/localhost(:\d+)?$/];

function risposta(stato, testo, extra = {}) {
  return new Response(JSON.stringify(stato === 200 ? { ok: true } : { errore: testo }), {
    status: stato,
    headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, extra)
  });
}

async function conta(chiave, finestra, limite) {
  const cache = caches.default;
  const url = new URL("https://limiti.atlante.invalid/c/" + encodeURIComponent(chiave));
  const vecchio = await cache.match(url);
  const n = vecchio ? (parseInt(await vecchio.text(), 10) || 0) + 1 : 1;
  await cache.put(url, new Response(String(n), { headers: { "Cache-Control": "max-age=" + finestra } }));
  return n <= limite;
}

const pulisci = (v, max) => String(v == null ? "" : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);

export async function onRequestPost({ request, env }) {
  const hook = env.ATLANTE_HOOK;
  if (!hook) return risposta(503, "Servizio non configurato.");
  const origine = request.headers.get("Origin") || "";
  if (origine && !ORIGINI.some(r => r.test(origine))) return risposta(403, "Origine non ammessa.");
  const lung = parseInt(request.headers.get("Content-Length") || "0", 10);
  if (lung > MAX_BYTES) return risposta(413, "Proposta troppo lunga.");
  let d;
  try { const t = await request.text(); if (t.length > MAX_BYTES) return risposta(413, "Proposta troppo lunga."); d = JSON.parse(t); }
  catch (e) { return risposta(400, "Proposta non valida."); }
  const p = {
    azione: "contributo",
    mondo: pulisci(d.mondo, 80),
    frase: pulisci(d.frase, 600),
    correzione: pulisci(d.correzione, 1500),
    fonte: pulisci(d.fonte, 500),
    lingua: pulisci(d.lingua, 5) || "it"
  };
  if (p.correzione.length < 5 || p.fonte.length < 4) return risposta(400, "Servono una correzione e una fonte.");
  const ip = request.headers.get("CF-Connecting-IP") || "sconosciuto";
  const ora = Date.now();
  const okMin = await conta(ip + ":m:" + Math.floor(ora / 60000), 70, PER_MIN);
  const okOra = await conta(ip + ":h:" + Math.floor(ora / 3600000), 3700, PER_ORA);
  if (!okMin || !okOra) return risposta(429, "Troppe proposte in poco tempo.", { "Retry-After": "300" });
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 20000);
  try {
    const r = await fetch(hook, { method: "POST", body: JSON.stringify(p), headers: { "Content-Type": "application/json" }, signal: ctl.signal });
    return r.ok ? risposta(200) : risposta(502, "Invio non riuscito.");
  } catch (e) {
    return risposta(504, "Il servizio non ha risposto in tempo.");
  } finally { clearTimeout(t); }
}

export async function onRequest({ request }) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204 });
  return risposta(405, "Usa POST.", { Allow: "POST" });
}
