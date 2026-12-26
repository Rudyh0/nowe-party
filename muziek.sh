#!/usr/bin/env bash
# =============================================================================
#  Pauzemuziek voor NoWe Party!: een muziekmap met een eigen ftp-server
# =============================================================================
#
#  Eén keer draaien op de server waar het spel staat:
#
#    sudo bash /opt/nowe-party/bron/muziek.sh
#
#  Daarna heet hetzelfde commando:  sudo nowe-party-muziek
#
#  Wat hij doet:
#    - maakt de map /srv/nowe-party/muziek
#    - start een kleine ftp-server (alleen versleuteld) met één gebruiker, die meteen in die map uitkomt
#    - zet de poorten daarvoor open in UFW
#    - geeft je een link waarmee je de computer met het grote scherm koppelt, zodat alleen die je muziek kan afspelen
#
#  Opties:
#    --nieuw-wachtwoord   een nieuw ftp-wachtwoord maken
#    --nieuwe-link        een nieuwe koppellink maken (gekoppelde computers moeten dan opnieuw)
#    --hoezen             per nummer laten zien of de hoes gevonden wordt
#    --verwijder          de ftp-server weghalen (je muziek blijft staan)
# =============================================================================
set -euo pipefail

NAAM="nowe-party"; CONFIG_DIR="/etc/$NAAM"; CONFIG="$CONFIG_DIR/config"; FTP="$CONFIG_DIR/ftp.json"; MUZIEK="$CONFIG_DIR/muziek.json"
MAP="/srv/$NAAM/muziek"; GEBRUIKER="nowe"; DIENST="$NAAM-ftp"; BIN="/usr/local/bin/$NAAM-muziek"; PASSIEF_VAN=40210; PASSIEF_TOT=40229
if [ -t 1 ]; then BOLD=$'\e[1m'; DIM=$'\e[2m'; GROEN=$'\e[32m'; GEEL=$'\e[33m'; ROOD=$'\e[31m'; RESET=$'\e[0m'; else BOLD=""; DIM=""; GROEN=""; GEEL=""; ROOD=""; RESET=""; fi
ok() { echo "  ${GROEN}✓${RESET} $*"; }
let_op() { echo "  ${GEEL}!${RESET} $*"; }
fout() { echo "${ROOD}${BOLD}Fout:${RESET} $*" >&2; exit 1; }

NIEUW_WW=0; NIEUWE_LINK=0; VERWIJDER=0; HOEZEN=0
for a in "$@"; do
  case "$a" in
    --nieuw-wachtwoord) NIEUW_WW=1 ;;
    --nieuwe-link) NIEUWE_LINK=1 ;;
    --hoezen) HOEZEN=1 ;;
    --verwijder) VERWIJDER=1 ;;
    -h|--help) sed -n '2,27p' "$0"; exit 0 ;;
    *) fout "Onbekende optie: $a (zie --help)" ;;
  esac
done
[ "$(id -u)" = 0 ] || fout "Draai dit met sudo."
[ -r "$CONFIG" ] || fout "NoWe Party! is hier nog niet geïnstalleerd. Draai eerst install.sh."
# shellcheck disable=SC1090
. "$CONFIG"
FTP_PY="$CFG_BRON_DIR/server/muziek_ftp.py"

if [ "$HOEZEN" = 1 ]; then
  exec runuser -u "$NAAM" -- /usr/bin/python3 "$CFG_BRON_DIR/server/nowe_party.py" hoezen
fi

if [ "$VERWIJDER" = 1 ]; then
  systemctl disable --now "$DIENST.service" >/dev/null 2>&1 || true
  if [ -r "$FTP" ]; then
    p="$(/usr/bin/python3 -c 'import json,sys; print(int(json.load(open(sys.argv[1]))["poort"]))' "$FTP" 2>/dev/null || true)"
    if command -v ufw >/dev/null 2>&1; then
      [ -n "$p" ] && ufw delete allow "$p/tcp" >/dev/null 2>&1 || true
      ufw delete allow "$PASSIEF_VAN:$PASSIEF_TOT/tcp" >/dev/null 2>&1 || true
    fi
  fi
  rm -f "/etc/systemd/system/$DIENST.service" "$FTP" "$MUZIEK" "$CONFIG_DIR/ftp.crt" "$CONFIG_DIR/ftp.key" "$BIN"
  systemctl daemon-reload || true
  ok "De ftp-server is weg. Je muziek staat nog in $MAP."
  exit 0
fi

[ -r "$FTP_PY" ] || fout "$FTP_PY ontbreekt. Werk eerst het spel bij met: sudo $NAAM-update --forceer"
id -u "$NAAM" >/dev/null 2>&1 || fout "De gebruiker $NAAM ontbreekt. Draai install.sh opnieuw."

echo "${BOLD}Pauzemuziek instellen${RESET}"
export DEBIAN_FRONTEND=noninteractive
apt-get -o DPkg::Lock::Timeout=300 update -q >/dev/null 2>&1 || true
apt-get install -y -q -o DPkg::Lock::Timeout=300 python3-pyftpdlib python3-openssl python3-mutagen openssl curl >/dev/null \
  || fout "De benodigde pakketten installeren is mislukt (python3-pyftpdlib, python3-mutagen)."
# De Python van Ubuntu zelf, ook als iemand een nieuwere versie als standaard heeft ingesteld.
FTP_PYTHON=""
for p in /usr/bin/python3 /usr/bin/python3.1[0-9]; do
  if [ -x "$p" ] && "$p" -c 'import sys; sys.path=[x for x in sys.path if not x.startswith("/usr/local/")]; import mutagen, pyftpdlib.servers; from pyftpdlib.handlers import TLS_FTPHandler' >/dev/null 2>&1; then FTP_PYTHON="$p"; break; fi
done
[ -n "$FTP_PYTHON" ] || fout "Python kan de ftp-pakketten niet laden. Probeer: sudo apt install --reinstall python3-pyftpdlib python3-openssl python3-cryptography"
ok "Ftp-server en taglezer geïnstalleerd"

install -d -m 755 "/srv/$NAAM"
install -d -m 750 -o "$NAAM" -g "$NAAM" "$MAP"
ok "Map: $MAP"

# ---- adres en poort
EXTERN="$(curl -fsS --max-time 8 -4 https://api.ipify.org 2>/dev/null || true)"
[[ "$EXTERN" =~ ^[0-9]{1,3}(\.[0-9]{1,3}){3}$ ]] || EXTERN=""
EIGEN="$(ip -4 -o addr show 2>/dev/null | awk '{sub("/.*","",$4); print $4}' || true)"
NAT=""   # zit de server achter een router, dan moet de ftp-server zijn buitenadres doorgeven
if [ -n "$EXTERN" ] && ! grep -Fxq "$EXTERN" <<< "$EIGEN"; then NAT="$EXTERN"; fi
POORT=""
[ -r "$FTP" ] && POORT="$(/usr/bin/python3 -c 'import json,sys; print(int(json.load(open(sys.argv[1]))["poort"]))' "$FTP" 2>/dev/null || true)"
systemctl stop "$DIENST.service" >/dev/null 2>&1 || true
if [ -z "$POORT" ]; then
  POORT=21
  if grep -Eq '[:.]21$' <<< "$(ss -ltnH 2>/dev/null | awk '{print $4}')"; then POORT=2121; let_op "Poort 21 is al in gebruik; ik neem $POORT."; fi
fi

# ---- certificaat, wachtwoord en koppelsleutel
if [ ! -s "$CONFIG_DIR/ftp.crt" ]; then
  openssl req -x509 -nodes -newkey rsa:2048 -days 3650 -keyout "$CONFIG_DIR/ftp.key" -out "$CONFIG_DIR/ftp.crt" \
    -subj "/CN=$CFG_DOMEIN" -addext "subjectAltName=DNS:$CFG_DOMEIN" >/dev/null 2>&1
fi
chown "root:$NAAM" "$CONFIG_DIR/ftp.key" "$CONFIG_DIR/ftp.crt"; chmod 640 "$CONFIG_DIR/ftp.key" "$CONFIG_DIR/ftp.crt"
chmod 755 "$CONFIG_DIR"

WACHTWOORD=""
if ! grep -qs '"hash"' "$FTP" || [ "$NIEUW_WW" = 1 ]; then WACHTWOORD="$(/usr/bin/python3 -c 'import secrets; print("-".join("".join(secrets.choice("abcdefghjkmnpqrstuvwxyz23456789") for _ in range(5)) for _ in range(4)))')"; fi
umask 027
/usr/bin/python3 - "$FTP" "$MAP" "$GEBRUIKER" "$POORT" "$PASSIEF_VAN" "$PASSIEF_TOT" "$NAT" "$CONFIG_DIR" <<'PY'
import json, os, sys
pad, map_, gebruiker, poort, van, tot, nat, conf = sys.argv[1:]
oud = json.load(open(pad)) if os.path.exists(pad) else {}
oud.update(map=map_, gebruiker=gebruiker, poort=int(poort), passief=[int(van), int(tot)], extern=nat, certificaat=conf + "/ftp.crt", sleutel=conf + "/ftp.key")
json.dump(oud, open(pad, "w"), indent=1)
PY
[ -z "$WACHTWOORD" ] || printf '%s\n' "$WACHTWOORD" | "$FTP_PYTHON" "$FTP_PY" "$FTP" --maak-hash
/usr/bin/python3 - "$MUZIEK" "$MAP" "$NIEUWE_LINK" <<'PY'
import json, os, secrets, sys
pad, map_, nieuw = sys.argv[1:]
oud = json.load(open(pad)) if os.path.exists(pad) else {}
if nieuw == "1" or not oud.get("sleutel"):
    oud["sleutel"] = secrets.token_urlsafe(24)
oud["map"] = map_
json.dump(oud, open(pad, "w"), indent=1)
PY
chown "root:$NAAM" "$FTP" "$MUZIEK"; chmod 640 "$FTP" "$MUZIEK"
SLEUTEL="$(/usr/bin/python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["sleutel"])' "$MUZIEK")"

# ---- dienst
cat > "/etc/systemd/system/$DIENST.service" <<UNIT
[Unit]
Description=NoWe Party!: ftp-server voor de pauzemuziek
After=network.target

[Service]
User=$NAAM
Group=$NAAM
ExecStart=$FTP_PYTHON $FTP_PY $FTP
Restart=on-failure
RestartSec=3
UMask=0077
AmbientCapabilities=CAP_NET_BIND_SERVICE
CapabilityBoundingSet=CAP_NET_BIND_SERVICE
NoNewPrivileges=true
ProtectSystem=strict
ReadWritePaths=$MAP
ProtectHome=true
PrivateTmp=true
PrivateDevices=true
ProtectKernelTunables=true
ProtectKernelModules=true
ProtectControlGroups=true
MemoryMax=192M

[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable "$DIENST.service" >/dev/null 2>&1
systemctl restart "$DIENST.service"
GOED=0
for _ in 1 2 3 4 5 6 7 8; do if (exec 3<>"/dev/tcp/127.0.0.1/$POORT") 2>/dev/null; then GOED=1; break; fi; sleep 1; done
if [ "$GOED" = 1 ]; then ok "Ftp-server draait op poort $POORT"; else let_op "De ftp-server reageert niet. Kijk met: journalctl -u $DIENST"; fi

if command -v ufw >/dev/null 2>&1; then
  ufw allow "$POORT/tcp" comment "NoWe Party ftp" >/dev/null
  ufw allow "$PASSIEF_VAN:$PASSIEF_TOT/tcp" comment "NoWe Party ftp-data" >/dev/null
  ok "UFW: poort $POORT en $PASSIEF_VAN t/m $PASSIEF_TOT staan open"
fi
printf '#!/usr/bin/env bash\nexec bash %q "$@"\n' "$CFG_BRON_DIR/muziek.sh" > "$BIN"; chmod 755 "$BIN"

echo
echo "${GROEN}${BOLD}Klaar!${RESET}"
echo
echo "${BOLD}1. Muziek uploaden${RESET} ${DIM}(bijvoorbeeld met FileZilla, via Bestand > Sitebeheer)${RESET}"
echo "     Protocol       FTP"
echo "     Versleuteling  Expliciete FTP over TLS vereist"
echo "     Host           ${BOLD}${EXTERN:-het IP-adres van deze server}${RESET}"
echo "     Poort          $POORT"
echo "     Gebruiker      ${BOLD}$GEBRUIKER${RESET}"
if [ -n "$WACHTWOORD" ]; then echo "     Wachtwoord     ${BOLD}$WACHTWOORD${RESET}   (bewaar dit; het wordt niet nog eens getoond)"
else echo "     Wachtwoord     dat heb je al (kwijt? sudo $NAAM-muziek --nieuw-wachtwoord)"; fi
echo "     De eerste keer vraagt FileZilla of je het certificaat vertrouwt. Dat is goed."
echo
echo "${BOLD}2. Het grote scherm koppelen${RESET}"
echo "     Open deze link één keer in de browser van de laptop of tv waarop je speelt:"
echo "     ${BOLD}https://$CFG_DOMEIN/#muziek=$SLEUTEL${RESET}"
echo "     Zo kan alleen dat scherm bij je muziek. Deel de link dus niet."
echo
echo "${BOLD}3. Je eigen finalenummer (mag, hoeft niet)${RESET}"
echo "     Zet het in de muziekmap met de naam finale.mp3. Dan hoor je het in de slotshow."
echo
echo "  Heeft je hostingbedrijf een eigen firewall, zet daar dan poort $POORT en $PASSIEF_VAN t/m $PASSIEF_TOT (tcp) open."
