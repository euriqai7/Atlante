/* Impostazioni dell'Atlante sincronico del mondo.
   mapsKey:   chiave di Google Maps Platform (vista Google Maps e Google 3D dentro l'app).
              Su Netlify i valori arrivano dalle variabili d'ambiente (scripts/config.sh): questo file resta vuoto nel codice.
   myMapsMid: codice della tua mappa di Google My Maps (la parte dopo "mid=" nel link di condivisione):
              la mappa compare come livello dentro l'Atlante. La mappa deve essere visibile a chi ha il link.
   europeanaKey: chiave API gratuita di Europeana (account su europeana.eu, sezione "API keys"):
              attiva le immagini con licenza aperta di Europeana nelle schede "Reperti e prove".
   siKey:     chiave gratuita di api.data.gov per lo Smithsonian Open Access (immagini CC0).
   hook:      indirizzo del webhook Make che collega Gemini (lo inserisce Claude quando lo scenario è pronto). */
window.ATLANTE_CFG = {
  mapsKey: "",
  myMapsMid: "",
  europeanaKey: "",
  siKey: "",
  hook: ""
};
