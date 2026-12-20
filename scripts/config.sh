#!/bin/sh
# Genera config.js al momento del deploy su Netlify, leggendo le variabili d'ambiente
# impostate nel pannello Netlify. Le chiavi non stanno mai nel codice.
set -e
cat > config.js <<CFG
/* Generato da Netlify durante il deploy: non modificare a mano. */
window.ATLANTE_CFG = {
  mapsKey: "${ATLANTE_MAPS_KEY:-}",
  myMapsMid: "${ATLANTE_MYMAPS_MID:-}",
  europeanaKey: "${ATLANTE_EUROPEANA_KEY:-}",
  siKey: "${ATLANTE_SMITHSONIAN_KEY:-}",
  hook: "${ATLANTE_HOOK:-}"
};
CFG
echo "config.js generato"
