/* Impostazioni dell'Atlante sincronico del mondo.
   mapsKey:   chiave di Google Maps Platform (vista Google Maps e Google 3D dentro l'app).
              Limitala in Google Cloud ai siti https://euriqai7.github.io/* e alla "Maps JavaScript API".
   myMapsMid: codice della tua mappa di Google My Maps (la parte dopo "mid=" nel link di condivisione):
              la mappa compare come livello dentro l'Atlante. La mappa deve essere visibile a chi ha il link.
   europeanaKey: chiave API gratuita di Europeana (account su europeana.eu, sezione "API keys"):
              attiva le immagini con licenza aperta di Europeana nelle schede "Reperti e prove".
   hook:      indirizzo del webhook Make che collega Gemini (lo inserisce Claude quando lo scenario è pronto). */
window.ATLANTE_CFG = {
  mapsKey: "",
  myMapsMid: "",
  europeanaKey: "",
  hook: ""
};
