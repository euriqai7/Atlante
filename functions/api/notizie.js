/* Notizie collegate: cerca parole chiave nell'archivio aperto GDELT.
   Parte solo quando qualcuno tocca il pulsante. Si interroga un solo sito fisso e si accettano solo parole,
   mai indirizzi. Risposte tenute 6 ore; al massimo 8 ricerche al minuto per indirizzo IP. */
const ORE = 6;
const json = (stato, dati, cache) => new Response(JSON.stringify(dati), { status: stato, headers: {
  "Content-Type": "application/json; charset=utf-8", "Cache-Control": cache || "no-store" } });

export async function onRequestGet({ request, waitUntil }) {
  const q = (new URL(request.url).searchParams.get("q") || "").replace(/[^\p{L}\p{N} '’"-]/gu, " ").replace(/\s+/g, " ").trim();
  if (q.length < 3 || q.length > 80) return json(400, { errore: "Ricerca non valida." });
  const cache = caches.default, chiave = new URL("https://notizie.atlante.invalid/2/" + encodeURIComponent(q.toLowerCase()));
  const pronta = await cache.match(chiave);
  if (pronta) return new Response(pronta.body, pronta);
  const ip = request.headers.get("CF-Connecting-IP") || "?", conto = new URL("https://notizie.atlante.invalid/ip/" + encodeURIComponent(ip) + "/" + Math.floor(Date.now() / 60000));
  const v = await cache.match(conto), n = v ? (parseInt(await v.text(), 10) || 0) + 1 : 1;
  if (n > 8) return json(429, { errore: "Troppe ricerche: riprova tra un minuto." });
  await cache.put(conto, new Response(String(n), { headers: { "Cache-Control": "max-age=70" } }));
  const u = "https://api.gdeltproject.org/api/v2/doc/doc?mode=artlist&format=json&maxrecords=12&sort=hybridrel&timespan=1month&query=" + encodeURIComponent(q + " sourcelang:italian");
  /* GDELT accetta poche richieste: un secondo tentativo dopo 6 secondi, poi l'ultima risposta buona (fino a 7 giorni) */
  const scorta = new URL("https://notizie.atlante.invalid/scorta/" + encodeURIComponent(q.toLowerCase()));
  const salva = async d => {
    const visti = new Set(), L = [];
    for (const a of d.articles || []) {
      const t = String(a.title || "").replace(/\s+/g, " ").trim(), k = t.toLowerCase().slice(0, 50);
      if (!t || !/^https?:\/\//.test(a.url || "") || visti.has(k)) continue;
      visti.add(k); L.push({ t: t.slice(0, 160), u: a.url, s: String(a.domain || ""), d: String(a.seendate || "").slice(0, 8) });
      if (L.length === 5) break;
    }
    if (L.length) {
      await cache.put(chiave, json(200, { notizie: L }, "public, max-age=" + ORE * 3600));
      await cache.put(scorta, json(200, { notizie: L }, "public, max-age=604800"));
    }
    return { notizie: L };
  };
  const cerca = async () => {
    for (let i = 0; i < 2; i++) {
      if (i) await new Promise(r => setTimeout(r, 6000));
      try {
        const r = await fetch(u, { signal: AbortSignal.timeout(18000) });
        if (r.ok) { const j = JSON.parse(await r.text() || "{}"); if (j.articles) return salva(j); }
      } catch (e) { /* si riprova */ }
    }
    return null;
  };
  /* chi legge aspetta al massimo 12 secondi; la ricerca prosegue e prepara la risposta per la volta dopo */
  const lavoro = cerca(); waitUntil(lavoro);
  const d = await Promise.race([lavoro, new Promise(r => setTimeout(() => r(null), 12000))]);
  if (!d) {
    const s = await cache.match(scorta);
    if (s) return new Response(s.body, { status: 200, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
    return json(503, { errore: "L'archivio delle notizie è occupato: riprova tra poco." });
  }
  return json(200, d, d.notizie.length ? "public, max-age=" + ORE * 3600 : "no-store");
}
