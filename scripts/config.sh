#!/bin/sh
# Genera config.js al momento del deploy (Cloudflare Pages o Netlify), leggendo le variabili d'ambiente.
# Le chiavi non stanno mai nel codice. L'indirizzo del webhook Make NON finisce nel file pubblico:
# su Cloudflare le domande passano da /api/chiedi (functions/api/chiedi.js), che lo legge sul server.
set -e
# Prima di tutto: controlla dati e codice. Se qualcosa è rotto, la pubblicazione si ferma qui.
node scripts/check.js
HOOK_PUB=""
if [ -n "${CF_PAGES:-}" ]; then HOOK_PUB="/api/chiedi"; elif [ -n "${ATLANTE_HOOK:-}" ]; then HOOK_PUB="${ATLANTE_HOOK}"; fi
cat > config.js <<CFG
/* Generato durante il deploy: non modificare a mano. */
window.ATLANTE_CFG = {
  mapsKey: "${ATLANTE_MAPS_KEY:-}",
  myMapsMid: "${ATLANTE_MYMAPS_MID:-}",
  europeanaKey: "${ATLANTE_EUROPEANA_KEY:-}",
  siKey: "${ATLANTE_SMITHSONIAN_KEY:-}",
  hook: "${HOOK_PUB}"
};
CFG
echo "config.js generato"
