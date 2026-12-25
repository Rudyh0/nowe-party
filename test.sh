#!/usr/bin/env bash
# =============================================================================
#  Testgame van NoWe Party!: elk onderdeel los starten vanaf je telefoon
# =============================================================================
#
#  De eerste keer op de server waar het spel staat:
#
#    sudo bash /opt/nowe-party/bron/test.sh
#
#  Daarna heet hetzelfde commando:  sudo nowe-party-test
#
#  Op het startscherm van het spel staat dan een knop "Testgame". Je opent de testgame ook
#  meteen met de link die dit commando geeft. Na vier uur gaat hij vanzelf weer uit.
#
#  Opties:
#    12        zoveel uur aan laten staan (1 t/m 72)
#    uit       de testgame meteen uitzetten
# =============================================================================
set -euo pipefail

NAAM="nowe-party"; CONFIG_DIR="/etc/$NAAM"; CONFIG="$CONFIG_DIR/config"; TEST="$CONFIG_DIR/test.json"; BIN="/usr/local/bin/$NAAM-test"
if [ -t 1 ]; then BOLD=$'\e[1m'; GROEN=$'\e[32m'; GEEL=$'\e[33m'; ROOD=$'\e[31m'; RESET=$'\e[0m'; else BOLD=""; GROEN=""; GEEL=""; ROOD=""; RESET=""; fi
fout() { echo "${ROOD}${BOLD}Fout:${RESET} $*" >&2; exit 1; }

UREN=4
case "${1:-aan}" in
  aan) ;;
  uit) UREN=0 ;;
  -h|--help) sed -n '2,19p' "$0"; exit 0 ;;
  *) [[ "$1" =~ ^[0-9]{1,2}$ ]] && [ "$((10#$1))" -ge 1 ] && [ "$((10#$1))" -le 72 ] || fout "Onbekende optie: $1 (een aantal uren van 1 t/m 72, of uit)"; UREN="$((10#$1))" ;;
esac
[ "$(id -u)" = 0 ] || fout "Draai dit met sudo."
[ -r "$CONFIG" ] || fout "NoWe Party! is hier nog niet geïnstalleerd. Draai eerst install.sh."
# shellcheck disable=SC1090
. "$CONFIG"

printf '#!/usr/bin/env bash\nexec bash %q "$@"\n' "$CFG_BRON_DIR/test.sh" > "$BIN"; chmod 755 "$BIN"
if [ "$UREN" = 0 ]; then rm -f "$TEST"; echo "De testgame staat uit."; exit 0; fi

chmod 755 "$CONFIG_DIR"
printf '{"tot": %d}\n' "$(( $(date +%s) + UREN * 3600 ))" > "$TEST"; chmod 644 "$TEST"

# Kent de draaiende server de testgame al? Zo niet, dan moet het spel eerst bijgewerkt worden.
STAND="$(curl -fsS --max-time 5 "http://127.0.0.1:${CFG_API_POORT:-8810}/api/test" 2>/dev/null || true)"
if ! grep -q '"aan": *true' <<< "$STAND"; then
  echo "${GEEL}!${RESET} De server kent de testgame nog niet. Werk het spel eerst bij en probeer het opnieuw:"
  echo "    sudo $NAAM-update && sudo $NAAM-test"
  exit 1
fi
if [ -e "/etc/nginx/sites-enabled/$NAAM" ] && ! grep -q 'listen.*443' "/etc/nginx/sites-enabled/$NAAM"; then URL="http://$CFG_DOMEIN"; else URL="https://$CFG_DOMEIN"; fi
echo "${GROEN}${BOLD}De testgame staat aan${RESET}, tot $(date -d "+$UREN hours" +%H:%M) uur."
echo
echo "  Op het grote scherm:  ${BOLD}$URL/?test${RESET}"
echo "  (of klik op Testgame op het startscherm)"
echo "  Scan daar de QR-code met je telefoon. Het menu verschijnt op je telefoon."
echo
echo "  Uitzetten:  sudo $NAAM-test uit"
