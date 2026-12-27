#!/usr/bin/env python3
"""Server voor NoWe Party!

Alleen Python 3 (3.8 of nieuwer), geen extra pakketten en geen database.
De server is een doorgeefluik tussen het grote scherm (de host) en de telefoons:
het spel zelf draait volledig in de browser van de host. Als het kan leggen telefoon en
scherm daarnaast een rechtstreekse lijn (WebRTC); de server geeft dan alleen de afspraken
daarvoor door en blijft het vangnet. Met --stun helpt hij telefoons op een ander netwerk
aan hun eigen adres.

nginx stuurt /api/ en /ws door naar deze dienst (die alleen op 127.0.0.1 luistert).

Gebruik:
  python3 nowe_party.py serveer --poort 8810                     (en STUN op udp-poort 3478)
  python3 nowe_party.py serveer --poort 8000 --adres 0.0.0.0 --statisch .     (lokaal testen: spel + server)

REST:
  GET /api/status            -> {ok, versie, kamers, spelers}
  GET /api/kamer/CODE        -> {bestaat, vol, bezig}
  GET /api/test              -> {aan}       (staat de testgame aan? zie test.sh)
  GET /api/adres             -> {adressen}  (alleen met --statisch: lokale adressen voor de QR-code)

WebSocket /ws (JSON-berichten):
  host   -> {t:'maak', max, code?, sleutel?}          <- {t:'kamer', code, sleutel, terug}
  host   -> {t:'naar', id, d} / {t:'allen', d} / {t:'kick', id} / {t:'max', max} / {t:'slot', dicht}
  speler -> {t:'meedoen', code, sleutel?}             <- {t:'welkom', id, sleutel, code, host}
  speler -> {t:'in', ...}                             -> host krijgt {t:'van', id, d}
  host krijgt ook {t:'speler', id, nieuw} en {t:'speler_weg', id}
"""
import argparse
import asyncio
import base64
import hashlib
import hmac
import json
import mimetypes
import os
import re
import secrets
import signal
import socket
import struct
import sys
import time
import unicodedata
import urllib.error
import urllib.request
from urllib.parse import unquote, urlencode, urlsplit

VERSIE = "1.0.0"
WS_GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"
KAMER_TEKENS = "ABCDEFGHJKLMNPRSTUVWXYZ"      # zonder I, O en Q: die lijken te veel op andere tekens
MAX_KAMERS = 300
MAX_SPELERS = 12
WACHT_HOST = 60 * 60                          # zo lang blijft een kamer bestaan als het grote scherm wegvalt
WACHT_SPELER = 60 * 60                        # zo lang mag een speler terugkomen
MAX_BERICHT = 32 * 1024
MAX_WACHTRIJ = 512 * 1024                     # te trage verbinding: dan sluiten we hem
BERICHTEN_PER_SECONDE = {"host": 900, "speler": 80, None: 20}


def sha(tekst):
    return hashlib.sha256(tekst.encode()).hexdigest()


def gelijk(a, b):
    return secrets.compare_digest(a, b)


def getal(waarde, laag, hoog, standaard):
    try:
        n = int(waarde)
    except (TypeError, ValueError, OverflowError):
        return standaard
    return max(laag, min(hoog, n))


class Dicht(Exception):
    """De verbinding is weg."""


class Verbinding:
    """Eén WebSocket-verbinding (host of telefoon)."""

    def __init__(self, lezer, schrijver):
        self.lezer = lezer
        self.schrijver = schrijver
        self.open = True
        self.rol = None
        self.kamer = None
        self.speler = None
        self.venster = 0
        self.aantal = 0
        self.buffer = bytearray()
        self.gemist = 0

    def frame(self, opcode, inhoud):
        if not self.open:
            return
        n = len(inhoud)
        if n < 126:
            kop = struct.pack("!BB", 0x80 | opcode, n)
        elif n < 65536:
            kop = struct.pack("!BBH", 0x80 | opcode, 126, n)
        else:
            kop = struct.pack("!BBQ", 0x80 | opcode, 127, n)
        try:
            if self.schrijver.transport.get_write_buffer_size() > MAX_WACHTRIJ:
                self.sluit()
                return
            self.schrijver.write(kop + inhoud)
        except (OSError, RuntimeError):
            self.open = False

    def stuur(self, data):
        self.ruw(json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode())

    def ruw(self, inhoud):
        self.frame(0x1, inhoud)

    def sluit(self):
        if self.open:
            self.frame(0x8, b"\x03\xe8")
        self.open = False
        try:
            self.schrijver.close()
        except (OSError, RuntimeError):
            pass

    def te_snel(self):
        nu = int(time.monotonic())
        if nu != self.venster:
            self.venster = nu
            self.aantal = 0
        self.aantal += 1
        return self.aantal > BERICHTEN_PER_SECONDE.get(self.rol, 20)

    def frames(self):
        """Haalt alle berichten die compleet binnen zijn uit de buffer: (fin, opcode, inhoud)."""
        buf, i, n0 = self.buffer, 0, len(self.buffer)
        uit = []
        while n0 - i >= 6:
            a, b = buf[i], buf[i + 1]
            n, j = b & 0x7F, i + 2
            if n == 126:
                if n0 - i < 8:
                    break
                n, j = (buf[i + 2] << 8) | buf[i + 3], i + 4
            elif n == 127:
                raise Dicht()                # zo groot zijn onze berichten nooit
            if n > MAX_BERICHT or not b & 0x80:
                raise Dicht()
            if n0 < j + 4 + n:
                break
            data = b""
            if n:
                masker = bytes(buf[j:j + 4])
                data = (int.from_bytes(buf[j + 4:j + 4 + n], "big") ^ int.from_bytes((masker * (n // 4 + 1))[:n], "big")).to_bytes(n, "big")
            uit.append((bool(a & 0x80), a & 0x0F, data))
            i = j + 4 + n
        if i:
            del buf[:i]
        return uit


class Speler:
    def __init__(self, sid, sleutel):
        self.id = sid
        self.hash = sha(sleutel)
        self.verbinding = None
        self.weg = time.monotonic()


class Kamer:
    def __init__(self, code, sleutel, maximum):
        self.code = code
        self.hash = sha(sleutel)
        self.max = maximum
        self.host = None
        self.host_weg = time.monotonic()
        self.dicht = False           # op slot zodra het spel begonnen is: dan mogen alleen bekende spelers terugkomen
        self.spelers = {}
        self.volgende = 1

    def allen(self, data):
        ruw = json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode()
        for s in list(self.spelers.values()):
            if s.verbinding:
                s.verbinding.ruw(ruw)


class Kamers:
    def __init__(self):
        self.kamers = {}

    def nieuwe_code(self):
        for _ in range(500):
            code = "".join(secrets.choice(KAMER_TEKENS) for _ in range(4))
            if code not in self.kamers:
                return code
        return None

    def opruimen(self):
        nu = time.monotonic()
        for code, k in list(self.kamers.items()):
            if k.host is None and nu - k.host_weg > WACHT_HOST:
                k.allen({"t": "kamer_weg"})
                for s in list(k.spelers.values()):
                    if s.verbinding:
                        s.verbinding.sluit()
                del self.kamers[code]
                continue
            for sid, s in list(k.spelers.items()):
                if s.verbinding is None and nu - s.weg > WACHT_SPELER:
                    del k.spelers[sid]

    # ---------------------------------------------------------------- host

    def host_maak(self, v, msg):
        code = str(msg.get("code") or "").upper()[:6]
        sleutel = str(msg.get("sleutel") or "")[:80]
        maximum = getal(msg.get("max"), 1, MAX_SPELERS, MAX_SPELERS)
        k = self.kamers.get(code)
        terug = bool(k and sleutel and gelijk(k.hash, sha(sleutel)))
        if terug:
            oud = k.host
            k.host = v
            if oud is not None and oud is not v:
                oud.stuur({"t": "overgenomen"})
                oud.sluit()
        else:
            # Bestaat de kamer van een opgeslagen potje niet meer, dan krijgt het grote scherm dezelfde code terug.
            zelfde = k is None and len(sleutel) >= 20 and len(code) == 4 and all(c in KAMER_TEKENS for c in code)
            if len(self.kamers) >= MAX_KAMERS:
                code = None
            elif not zelfde:
                code = self.nieuwe_code()
            if code is None:
                v.stuur({"t": "fout", "code": "vol", "melding": "Er zijn nu te veel spellen tegelijk bezig. Probeer het zo nog eens."})
                return
            if not zelfde:
                sleutel = secrets.token_urlsafe(18)
            k = Kamer(code, sleutel, maximum)
            if zelfde:                       # nieuwe telefoons mogen niet hetzelfde nummer krijgen als een speler van toen
                k.volgende = 1000 + secrets.randbelow(10 ** 6)
                self.terugzetten(k, msg)
            k.host = v
            self.kamers[code] = k
        v.rol = "host"
        v.kamer = k
        v.stuur({"t": "kamer", "code": k.code, "sleutel": sleutel, "terug": terug})
        if k.spelers:
            for s in k.spelers.values():
                if s.verbinding:
                    v.stuur({"t": "speler", "id": s.id, "nieuw": False, "h": s.hash})
                    s.verbinding.stuur({"t": "host_terug"})
                else:
                    v.stuur({"t": "speler_weg", "id": s.id})

    def terugzetten(self, k, msg):
        """Na een herstart van de server geeft het grote scherm door wie er meededen: [nummer, hash van de sleutel].
        De telefoons komen dan met hun eigen sleutel gewoon weer op hun oude plek terecht."""
        lijst = msg.get("spelers")
        if not isinstance(lijst, list):
            return
        for x in lijst[:MAX_SPELERS]:
            if (isinstance(x, list) and len(x) == 2 and all(isinstance(y, str) for y in x)
                    and re.fullmatch(r"s[0-9]{1,9}", x[0]) and re.fullmatch(r"[0-9a-f]{64}", x[1])):
                s = Speler(x[0], "")
                s.hash = x[1]
                k.spelers[s.id] = s
        k.dicht = bool(msg.get("dicht")) and bool(k.spelers)

    def host_bericht(self, v, msg, tekst):
        k = v.kamer
        if k is None or k.host is not v:
            return
        t = msg.get("t")
        d = msg.get("d")
        if t == "naar" and isinstance(d, dict):
            s = k.spelers.get(msg.get("id"))
            if s and s.verbinding:
                kop = b'{"t":"naar","id":"' + s.id.encode() + b'","d":'
                if len(msg) == 3 and tekst.startswith(kop):       # zo stuurt het grote scherm het altijd
                    s.verbinding.ruw(tekst[len(kop):-1])
                else:
                    s.verbinding.stuur(d)
        elif t == "allen" and isinstance(d, dict):
            k.allen(d)
        elif t == "kick":
            s = k.spelers.pop(msg.get("id"), None)
            if s and s.verbinding:
                s.verbinding.stuur({"t": "gekickt"})
                s.verbinding.sluit()
        elif t == "max":
            k.max = getal(msg.get("max"), 1, MAX_SPELERS, k.max)
        elif t == "slot":
            k.dicht = bool(msg.get("dicht"))

    # ---------------------------------------------------------------- speler

    def speler_meedoen(self, v, msg):
        code = str(msg.get("code") or "").upper()[:6]
        k = self.kamers.get(code)
        if not k:
            v.stuur({"t": "fout", "code": "geen_kamer", "melding": "Dit spel bestaat niet (meer). Scan de QR-code op het grote scherm opnieuw."})
            return
        sleutel = str(msg.get("sleutel") or "")[:80]
        s = None
        if sleutel:
            h = sha(sleutel)
            s = next((x for x in k.spelers.values() if gelijk(x.hash, h)), None)
        nieuw = s is None
        if nieuw:
            if k.dicht:
                v.stuur({"t": "fout", "code": "begonnen", "melding": "Het spel is al begonnen. Doe de volgende ronde mee!"})
                return
            if len(k.spelers) >= k.max:
                # Plekken van mensen die al voor de start weer weg zijn, geven we aan een nieuwe speler.
                weg = next((x for x in k.spelers.values() if x.verbinding is None and time.monotonic() - x.weg > 20), None)
                if weg is None:
                    v.stuur({"t": "fout", "code": "vol", "melding": "Dit spel zit vol. Vraag de host om een extra plek."})
                    return
                del k.spelers[weg.id]
                if k.host:
                    k.host.stuur({"t": "speler_eruit", "id": weg.id})
            sleutel = secrets.token_urlsafe(18)
            s = Speler("s%d" % k.volgende, sleutel)
            k.volgende += 1
            k.spelers[s.id] = s
        oud = s.verbinding
        s.verbinding = v
        v.rol = "speler"
        v.kamer = k
        v.speler = s
        if oud is not None and oud is not v:
            oud.stuur({"t": "overgenomen"})
            oud.sluit()
        v.stuur({"t": "welkom", "id": s.id, "sleutel": sleutel, "code": k.code, "host": k.host is not None})
        if k.host:
            k.host.stuur({"t": "speler", "id": s.id, "nieuw": nieuw, "h": s.hash})

    def speler_bericht(self, v, msg, tekst):
        k = v.kamer
        s = v.speler
        if k is None or s is None or s.verbinding is not v:
            return
        if msg.get("t") == "weg":
            k.spelers.pop(s.id, None)
            if k.host:
                k.host.stuur({"t": "speler_eruit", "id": s.id})
            v.sluit()
            return
        if k.host:                       # de tekst is al gecontroleerd en hoeft niet opnieuw opgebouwd te worden
            k.host.ruw(b'{"t":"van","id":"' + s.id.encode() + b'","d":' + tekst + b"}")

    def weg(self, v):
        k = v.kamer
        if k is None:
            return
        if v.rol == "host" and k.host is v:
            k.host = None
            k.host_weg = time.monotonic()
            k.allen({"t": "host_weg"})
        elif v.rol == "speler" and v.speler and v.speler.verbinding is v:
            v.speler.verbinding = None
            v.speler.weg = time.monotonic()
            if k.host and v.speler.id in k.spelers:
                k.host.stuur({"t": "speler_weg", "id": v.speler.id})

    def bericht(self, v, msg, tekst):
        t = msg.get("t")
        if t == "ping":
            v.stuur({"t": "pong", "tijd": msg.get("tijd")})
        elif v.rol is None:
            if t == "maak":
                self.host_maak(v, msg)
            elif t == "meedoen":
                self.speler_meedoen(v, msg)
        elif v.rol == "host":
            self.host_bericht(v, msg, tekst)
        else:
            self.speler_bericht(v, msg, tekst)


# --------------------------------------------------------------------------- HTTP

STATUS = {200: "OK", 206: "Partial Content", 304: "Not Modified", 400: "Bad Request", 403: "Forbidden",
          404: "Not Found", 405: "Method Not Allowed", 500: "Internal Server Error"}
SOORTEN = {".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".svg": "image/svg+xml",
           ".json": "application/json", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json"}
# Wat er bij lokaal testen getoond mag worden (precies wat de installer ook naar de webmap kopieert).
PUBLIEK = {"index.html", "speel.html", "css", "js", "lib", "assets", "data"}


def lokale_adressen():
    gevonden = []
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        try:
            s.connect(("192.0.2.1", 9))      # verstuurt niets; kiest alleen het juiste netwerk
            gevonden.append(s.getsockname()[0])
        finally:
            s.close()
    except OSError:
        pass
    return [a for a in gevonden if not a.startswith("127.")]


# --------------------------------------------------------------------------- pauzemuziek

# Eigen muziek voor in de pauze. muziek.sh zet de map en de sleutel klaar. Alleen een gekoppeld scherm (met de sleutel
# in een cookie) mag de nummers ophalen, want de site zelf staat open voor iedereen.
MUZIEK_CONFIG = os.environ.get("NOWE_MUZIEK", "/etc/nowe-party/muziek.json")
MUZIEK_SOORT = {".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".aac": "audio/aac", ".ogg": "audio/ogg", ".opus": "audio/ogg",
                ".flac": "audio/flac", ".wav": "audio/wav"}
TEST_CONFIG = os.environ.get("NOWE_TEST", "/etc/nowe-party/test.json")     # test.sh zet hier in tot wanneer de testgame aan staat
HOES_SOORT = {b"\xff\xd8\xff": "image/jpeg", b"\x89PNG": "image/png", b"RIFF": "image/webp"}
MAX_NUMMERS = 3000


def testgame_aan():
    try:
        with open(TEST_CONFIG, encoding="utf-8") as f:
            return time.time() < json.load(f)["tot"]
    except (OSError, ValueError, KeyError, TypeError):
        return False


class Muziek:
    def __init__(self):
        self.nummers = {}       # id -> gegevens
        self.finale = None      # id van finale.mp3, als die er staat
        self.bekend = {}        # (pad, tijd, grootte) -> gegevens, zodat tags maar één keer gelezen worden

    @staticmethod
    def instelling():
        try:
            with open(MUZIEK_CONFIG, encoding="utf-8") as f:
                d = json.load(f)
            if isinstance(d.get("sleutel"), str) and len(d["sleutel"]) >= 20 and os.path.isdir(d.get("map", "")):
                return d
        except (OSError, ValueError, AttributeError):
            pass
        return None

    @staticmethod
    def klopt(inst, sleutel):
        return bool(inst) and hmac.compare_digest(inst["sleutel"].encode(), (sleutel or "").encode("utf-8", "replace"))

    @staticmethod
    def cookie(koppen):
        for deel in koppen.get("cookie", "").split(";"):
            naam, _, waarde = deel.strip().partition("=")
            if naam == "nowe_muziek":
                return waarde
        return ""

    @staticmethod
    def lees_tags(pad):
        """Titel, artiest en album. Zonder tags kijken we naar de bestandsnaam: "Artiest - Titel"."""
        titel = artiest = album = ""
        try:
            import mutagen          # komt mee met muziek.sh
            m = mutagen.File(pad, easy=True)
            if m is not None and m.tags:
                def tag(gewoon, id3):       # wav-bestanden gebruiken de korte id3-namen
                    w = m.tags.get(gewoon) or m.tags.get(id3) or []
                    return [str(x).strip() for x in (getattr(w, "text", w) or [])]
                titel = "".join(tag("title", "TIT2")[:1])
                artiest = ", ".join(tag("artist", "TPE1")[:3])
                album = "".join(tag("album", "TALB")[:1])
        except Exception:           # een kapot bestand mag de lijst niet stukmaken
            pass
        if not titel and pad.lower().endswith(".wav"):
            info = Muziek.wav_info(pad)
            titel, artiest, album = info.get("INAM", ""), artiest or info.get("IART", ""), album or info.get("IPRD", "")
        if not titel:
            naam = re.sub(r"^\d{1,3}[\s._-]+", "", os.path.splitext(os.path.basename(pad))[0]).replace("_", " ").strip()
            delen = [d.strip() for d in re.split(r"\s+[-\u2013\u2014]\s+", naam, maxsplit=1)]
            titel = delen[-1] or "Naamloos"
            artiest = artiest or (delen[0] if len(delen) == 2 else "")
        return titel[:120], artiest[:120], album[:120]

    @staticmethod
    def wav_info(pad):
        """De ouderwetse tags in een wav-bestand (RIFF INFO), zoals veel programma's ze wegschrijven."""
        uit = {}
        try:
            with open(pad, "rb") as f:
                if f.read(12)[8:] != b"WAVE":
                    return uit
                for _ in range(60):
                    kop = f.read(8)
                    if len(kop) < 8:
                        break
                    n = struct.unpack("<I", kop[4:])[0]
                    if kop[:4] != b"LIST" or n > 1_000_000:
                        f.seek(n + (n & 1), 1)
                        continue
                    blok = f.read(n + (n & 1))
                    plek = 4 if blok[:4] == b"INFO" else len(blok)
                    while plek + 8 <= len(blok):
                        lang = struct.unpack("<I", blok[plek + 4:plek + 8])[0]
                        ruw = blok[plek + 8:plek + 8 + lang].split(b"\0")[0]
                        try:
                            tekst = ruw.decode("utf-8")
                        except UnicodeDecodeError:
                            tekst = ruw.decode("cp1252", "replace")
                        uit[blok[plek:plek + 4].decode("latin-1")] = tekst.strip()
                        plek += 8 + lang + (lang & 1)
        except (OSError, struct.error):
            pass
        return uit

    def zoek(self, map_):
        uit, bekend, nu = {}, {}, time.time()
        for basis, mappen, bestanden in os.walk(map_):
            mappen[:] = sorted(m for m in mappen if not m.startswith("."))
            for naam in sorted(bestanden):
                pad = os.path.join(basis, naam)
                if naam.startswith(".") or os.path.splitext(naam)[1].lower() not in MUZIEK_SOORT or os.path.islink(pad):
                    continue
                try:
                    st = os.stat(pad)
                except OSError:
                    continue
                if st.st_size < 1000 or nu - st.st_mtime < 4:       # leeg, of wordt net geüpload
                    continue
                merk = (pad, st.st_mtime_ns, st.st_size)
                g = self.bekend.get(merk)
                if g is None:
                    titel, artiest, album = self.lees_tags(pad)
                    g = {"id": hashlib.sha256(repr(merk).encode()).hexdigest()[:20], "pad": pad, "titel": titel, "artiest": artiest, "album": album}
                bekend[merk] = uit[g["id"]] = g
                if g["id"] and len(uit) >= MAX_NUMMERS:
                    break
            if len(uit) >= MAX_NUMMERS:
                break
        self.bekend, self.nummers = bekend, uit
        slot = max((g for g in uit.values() if self.is_finale(g["pad"])), key=lambda g: os.path.getmtime(g["pad"]) if os.path.exists(g["pad"]) else 0, default=None)
        self.finale = slot and slot["id"]
        return [{k: g[k] for k in ("id", "titel", "artiest")} for g in uit.values() if not self.is_finale(g["pad"])]

    @staticmethod
    def is_finale(pad):
        """finale.mp3 (of .m4a, .wav...) is voor de slotshow en komt niet langs in de pauze."""
        return os.path.splitext(os.path.basename(pad))[0].strip().lower() == "finale"


class Hoezen:
    """Zoekt de hoes bij artiest en titel op: eerst bij Deezer, anders bij MusicBrainz. Allebei zonder account of sleutel."""

    DEEZER = "https://api.deezer.com/search"
    ZOEK = "https://musicbrainz.org/ws/2/recording"
    HOES = "https://coverartarchive.org/release-group/%s/front-500"
    WIE = "NoWeParty/%s ( https://github.com/Rudyh0/nowe-party )" % VERSIE     # MusicBrainz wil weten wie er belt
    TUSSEN = 1.1            # en hooguit één vraag per seconde
    BEWAAR = 120            # zoveel hoezen in het geheugen

    def __init__(self):
        self.klaar = {}     # (artiest, titel, album) -> (tot wanneer, hoes of None)
        self.slot = asyncio.Lock()
        self.vorige = 0.0

    async def geef(self, artiest, titel, album):
        if not titel:
            return None
        wat = (artiest.lower(), titel.lower(), album.lower())
        for ronde in (0, 1):
            al = self.klaar.pop(wat, None)
            if al and al[0] > time.time():
                self.klaar[wat] = al            # achteraan zetten: laatst gebruikt
                return al[1]
            if ronde:
                break
            await self.slot.acquire()           # tijdens het wachten kan een ander hem al gevonden hebben
        try:
            try:
                hoes = await asyncio.to_thread(self.zoek, artiest, titel, album)
                tot = time.time() + 30 * 86400 if hoes else time.time() + 86400
            except (OSError, ValueError, KeyError, TypeError, AttributeError):
                hoes, tot = None, time.time() + 300         # geen internet of te druk: straks nog eens
            self.klaar[wat] = (tot, hoes)
            while len(self.klaar) > self.BEWAAR:
                self.klaar.pop(next(iter(self.klaar)))
            return hoes
        finally:
            self.slot.release()

    def haal(self, url, grens):
        """Geeft de inhoud, of None als hij niet bestaat."""
        vraag = urllib.request.Request(url, headers={"User-Agent": self.WIE, "Accept": "*/*"})
        try:
            with urllib.request.urlopen(vraag, timeout=8) as antwoord:
                if not antwoord.geturl().startswith("https://"):
                    return None
                inhoud = antwoord.read(grens + 1)
                return inhoud if len(inhoud) <= grens else None
        except urllib.error.HTTPError as e:
            if e.code in (400, 404):
                return None
            raise

    @staticmethod
    def kaal(tekst):
        return re.sub(r"[^a-z0-9]+", "", unicodedata.normalize("NFKD", tekst.lower().replace("&", "and")).encode("ascii", "ignore").decode())

    @staticmethod
    def schoon(titel):
        """Haalt weg wat niet bij de echte titel hoort: (Official Video), [Remastered 2011], feat. iemand."""
        kort = re.sub(r"\s*[(\[][^)\]]*(official|video|audio|lyric|remaster|feat|ft\.|live|radio|edit|version|versie|hd|hq)[^)\]]*[)\]]", "", titel, flags=re.I)
        kort = re.sub(r"\s+-\s+[^-]*(remaster|version|edit|mono|stereo)[^-]*$", "", kort, flags=re.I)
        kort = re.sub(r"\s+(feat\.?|ft\.?|featuring)\s.*$", "", kort, flags=re.I)
        return kort.strip() or titel

    def zoek(self, artiest, titel, album):
        self.bron, storing = "", None
        for naam, manier in (("Deezer", self.zoek_deezer), ("MusicBrainz", self.zoek_musicbrainz)):
            try:
                hoes = manier(artiest, titel, album)
            except (OSError, ValueError, KeyError, TypeError, AttributeError) as e:     # deze doet het even niet: de volgende
                storing = e
                continue
            if hoes:
                self.bron = naam
                return hoes
        if storing:
            raise OSError("%s: %s" % (type(storing).__name__, storing))
        return None

    def beeld(self, url):
        inhoud = self.haal(url, 3_000_000)
        for begin, soort in HOES_SOORT.items():
            if inhoud and inhoud.startswith(begin):
                return soort, inhoud
        return None

    @staticmethod
    def eerste_artiest(artiest):
        return re.split(r"\s*(?:,|;|/|\s(?:feat\.?|ft\.?|featuring|vs\.?|x)\s)\s*", artiest, maxsplit=1, flags=re.I)[0].strip() or artiest

    def zoek_deezer(self, artiest, titel, album):
        kort, eerste = self.schoon(titel), self.eerste_artiest(artiest)
        los = lambda t: t.replace('"', " ")
        vragen = ['artist:"%s" track:"%s"' % (los(eerste), los(kort)), "%s %s" % (eerste, kort)] if eerste else [kort]
        t, a = self.kaal(kort), self.kaal(artiest)
        for vraag in vragen:
            data = json.loads(self.haal(self.DEEZER + "?" + urlencode({"q": vraag, "limit": 15}), 2_000_000) or b"{}")
            if "error" in data:
                raise ValueError("Deezer: %s" % data["error"])
            beste = []
            for i, lied in enumerate(data.get("data") or []):
                lt, la = self.kaal(self.schoon(lied.get("title", ""))), self.kaal((lied.get("artist") or {}).get("name", ""))
                plaat = lied.get("album") or {}
                url = plaat.get("cover_big") or ""
                adres = urlsplit(url)
                if adres.scheme != "https" or not (adres.hostname or "").endswith((".dzcdn.net", ".deezer.com")) or "/cover//" in url or not t or not lt:
                    continue
                if a:
                    goed = la and (la in a or self.kaal(eerste) in la) and (t in lt or lt in t)
                else:                       # geen artiest bekend: alleen als de titel precies klopt, of artiest en titel in de naam staan
                    goed = lt == t or (la and la in t and lt in t)
                if goed:
                    beste.append((0 if album and self.kaal(album) == self.kaal(plaat.get("title", "")) else 1, 0 if self.kaal(lied.get("title", "")) in (t, t[len(la):]) else 1, i, url))     # liever de gewone versie dan een liveversie
            for keus in sorted(beste)[:2]:
                hoes = self.beeld(keus[3])
                if hoes:
                    return hoes
        return None

    def zoek_musicbrainz(self, artiest, titel, album):
        if not artiest:
            return None
        titel = self.schoon(titel)
        eerste = self.eerste_artiest(artiest)
        veilig = lambda t: re.sub(r'(["\\])', r"\\\1", t)
        wacht = self.vorige + self.TUSSEN - time.monotonic()
        if wacht > 0:
            time.sleep(wacht)
        self.vorige = time.monotonic()
        vraag = 'recording:"%s" AND artist:"%s" AND status:official' % (veilig(titel), veilig(eerste))
        ruw = self.haal(self.ZOEK + "?" + urlencode({"query": vraag, "fmt": "json", "limit": 25}), 4_000_000)
        groepen = {}
        for opname in json.loads(ruw or b"{}").get("recordings", []):
            if int(opname.get("score", 0)) < 70 or self.kaal(titel) not in self.kaal(opname.get("title", "")):
                continue
            namen = [self.kaal(a.get("name", "")) for a in opname.get("artist-credit", []) if isinstance(a, dict)]
            if not any(n and (n in self.kaal(artiest) or self.kaal(eerste) in n) for n in namen):
                continue
            for uitgave in opname.get("releases", []):
                g = uitgave.get("release-group") or {}
                if not re.fullmatch(r"[0-9a-f-]{36}", g.get("id", "")):
                    continue
                # het album uit de tags eerst, dan gewone albums en singles, verzamelaars en liveplaten achteraan; oudste eerst
                rang = (0 if album and self.kaal(album) == self.kaal(uitgave.get("title", "")) else 1, len(g.get("secondary-types") or []),
                        {"Album": 0, "Single": 1, "EP": 2}.get(g.get("primary-type"), 3), uitgave.get("date") or "9999")
                groepen[g["id"]] = min(rang, groepen.get(g["id"], rang))
        for wie in sorted(groepen, key=groepen.get)[:5]:
            hoes = self.beeld(self.HOES % wie)
            if hoes:
                return hoes
        return None


class Server:
    def __init__(self, statisch=None):
        self.kamers = Kamers()
        self.muziek = Muziek()
        self.hoezen = Hoezen()
        self.statisch = os.path.realpath(statisch) if statisch else None
        self.taken = set()
        self.open = set()       # alle WebSocket-verbindingen

    async def verbinding(self, lezer, schrijver):
        taak = asyncio.current_task()
        self.taken.add(taak)
        try:
            sok = schrijver.get_extra_info("socket")
            if sok is not None:
                try:
                    sok.setsockopt(socket.IPPROTO_TCP, socket.TCP_NODELAY, 1)
                except OSError:
                    pass
            while await self.verzoek(lezer, schrijver):
                pass
        except (Dicht, ConnectionError, OSError, asyncio.IncompleteReadError, asyncio.LimitOverrunError,
                asyncio.TimeoutError, ValueError):
            pass
        except asyncio.CancelledError:
            pass
        finally:
            self.taken.discard(taak)
            try:
                schrijver.close()
            except (OSError, RuntimeError):
                pass

    async def verzoek(self, lezer, schrijver):
        kop = await asyncio.wait_for(lezer.readuntil(b"\r\n\r\n"), 30)
        regels = kop.decode("latin-1").split("\r\n")
        delen = regels[0].split(" ")
        if len(delen) != 3:
            return False
        methode, doel, _ = delen
        koppen = {}
        for r in regels[1:]:
            if ":" in r:
                naam, waarde = r.split(":", 1)
                koppen[naam.strip().lower()] = waarde.strip()
        pad = unquote(urlsplit(doel).path)
        blijf = koppen.get("connection", "").lower() != "close"

        if pad == "/ws":
            await self.websocket(lezer, schrijver, koppen)
            return False
        if methode not in ("GET", "HEAD"):
            self.antwoord(schrijver, 405, b"", "text/plain", methode)
            return False
        if pad.startswith("/api/muziek"):
            await self.pauzemuziek(schrijver, pad, koppen, methode)
        elif pad.startswith("/api/"):
            status, data = self.api(pad)
            self.antwoord(schrijver, status, json.dumps(data).encode(), "application/json", methode, {"Cache-Control": "no-store"})
        elif self.statisch:
            self.bestand(schrijver, pad, koppen, methode)
        else:
            self.antwoord(schrijver, 404, b"Niet gevonden", "text/plain", methode)
        await schrijver.drain()
        return blijf

    async def pauzemuziek(self, schrijver, pad, koppen, methode):
        inst = Muziek.instelling()
        nee = {"Cache-Control": "no-store"}
        if pad == "/api/muziek/koppel":         # de sleutel komt in een eigen kop, zodat hij in geen enkel logboek belandt
            if not Muziek.klopt(inst, koppen.get("x-muziek-sleutel")):
                self.antwoord(schrijver, 403, b'{"ok":false}', "application/json", methode, nee)
                return
            veilig = "; Secure" if koppen.get("referer", "").startswith("https:") else ""
            self.antwoord(schrijver, 200, b'{"ok":true}', "application/json", methode, {
                **nee, "Set-Cookie": "nowe_muziek=%s; Path=/api/muziek; Max-Age=34560000; HttpOnly; SameSite=Strict%s" % (inst["sleutel"], veilig)})
            return
        if not Muziek.klopt(inst, Muziek.cookie(koppen)):
            self.antwoord(schrijver, 200 if pad == "/api/muziek" else 403, b'{"gekoppeld":false,"nummers":[]}', "application/json", methode, nee)
            return
        if pad == "/api/muziek":
            lijst = await asyncio.to_thread(self.muziek.zoek, inst["map"])
            self.antwoord(schrijver, 200, json.dumps({"gekoppeld": True, "nummers": lijst, "finale": self.muziek.finale}, ensure_ascii=False).encode(), "application/json", methode, nee)
            return
        soort, _, wie = pad[len("/api/muziek/"):].partition("/")
        g = self.muziek.nummers.get(wie)
        if g is None or soort not in ("nummer", "hoes"):
            self.antwoord(schrijver, 404, b"{}", "application/json", methode, nee)
            return
        if soort == "hoes":
            hoes = await self.hoezen.geef(g["artiest"], g["titel"], g["album"])
            if hoes is None:
                self.antwoord(schrijver, 404, b"{}", "application/json", methode, nee)
            else:
                self.antwoord(schrijver, 200, hoes[1], hoes[0], methode, {"Cache-Control": "private, max-age=2592000"})
            return
        try:
            f = open(g["pad"], "rb")
        except OSError:
            self.antwoord(schrijver, 404, b"{}", "application/json", methode, nee)
            return
        with f:
            groot = os.fstat(f.fileno()).st_size
            van, tot, status = 0, groot - 1, 200
            m = re.fullmatch(r"bytes=(\d*)-(\d*)", koppen.get("range", ""))
            if m and (m[1] or m[2]):
                if m[1]:
                    van, tot = int(m[1]), min(int(m[2] or groot - 1), groot - 1)
                else:
                    van = max(0, groot - int(m[2]))
                status = 206
                if van > tot:
                    schrijver.write(("HTTP/1.1 416 Range Not Satisfiable\r\nContent-Range: bytes */%d\r\nContent-Length: 0\r\n\r\n" % groot).encode())
                    return
            kop = ["HTTP/1.1 %d %s" % (status, STATUS[status]), "Content-Type: " + MUZIEK_SOORT[os.path.splitext(g["pad"])[1].lower()],
                   "Content-Length: %d" % (tot - van + 1), "Accept-Ranges: bytes", "Cache-Control: private, max-age=86400", "X-Content-Type-Options: nosniff"]
            if status == 206:
                kop.append("Content-Range: bytes %d-%d/%d" % (van, tot, groot))
            schrijver.write(("\r\n".join(kop) + "\r\n\r\n").encode())
            if methode == "HEAD":
                return
            f.seek(van)
            over = tot - van + 1
            while over > 0:
                stuk = f.read(min(over, 128 * 1024))
                if not stuk:
                    raise Dicht()               # bestand werd korter: verbinding verbreken in plaats van te weinig sturen
                schrijver.write(stuk)
                over -= len(stuk)
                await asyncio.wait_for(schrijver.drain(), 120)

    def api(self, pad):
        if pad == "/api/status":
            ks = self.kamers.kamers
            return 200, {"ok": True, "versie": VERSIE, "kamers": len(ks),
                         "spelers": sum(1 for k in ks.values() for s in k.spelers.values() if s.verbinding)}
        if pad.startswith("/api/kamer/"):
            k = self.kamers.kamers.get(pad[11:].upper()[:6])
            return 200, {"bestaat": bool(k), "vol": bool(k and len(k.spelers) >= k.max), "bezig": bool(k and k.dicht)}
        if pad == "/api/test":               # lokaal (met --statisch) staat de testgame altijd aan
            return 200, {"aan": bool(self.statisch) or testgame_aan()}
        if pad == "/api/adres" and self.statisch:
            return 200, {"adressen": lokale_adressen()}
        return 404, {"fout": "Niet gevonden"}

    def antwoord(self, schrijver, status, inhoud, soort, methode="GET", extra=None):
        if soort.startswith("text/") or soort.endswith(("json", "xml")):
            soort += "; charset=utf-8"
        regels = ["HTTP/1.1 %d %s" % (status, STATUS.get(status, "")), "Content-Type: " + soort,
                  "Content-Length: %d" % len(inhoud), "X-Content-Type-Options: nosniff"]
        for naam, waarde in (extra or {}).items():
            regels.append("%s: %s" % (naam, waarde))
        schrijver.write(("\r\n".join(regels) + "\r\n\r\n").encode("latin-1") + (b"" if methode == "HEAD" else inhoud))

    def bestand(self, schrijver, pad, koppen, methode):
        rel = pad.lstrip("/") or "index.html"
        if rel == "speel":                    # korte link in de QR-code; nginx doet hetzelfde
            rel = "speel.html"
        vol = os.path.realpath(os.path.join(self.statisch, rel))
        eerste = os.path.relpath(vol, self.statisch).split(os.sep)[0]   # na het oplossen van .. en links
        if eerste not in PUBLIEK or "\0" in rel or not vol.startswith(self.statisch + os.sep) or not os.path.isfile(vol):
            self.antwoord(schrijver, 404, b"Niet gevonden", "text/plain", methode)
            return
        st = os.stat(vol)
        etag = '"%x-%x"' % (st.st_mtime_ns, st.st_size)
        if koppen.get("if-none-match") == etag:
            schrijver.write(("HTTP/1.1 304 Not Modified\r\nETag: %s\r\nContent-Length: 0\r\n\r\n" % etag).encode())
            return
        with open(vol, "rb") as f:
            inhoud = f.read()
        ext = os.path.splitext(vol)[1].lower()
        soort = SOORTEN.get(ext) or mimetypes.guess_type(vol)[0] or "application/octet-stream"
        self.antwoord(schrijver, 200, inhoud, soort, methode, {"ETag": etag, "Cache-Control": "no-cache"})

    # ------------------------------------------------------------------ websocket

    async def websocket(self, lezer, schrijver, koppen):
        sleutel = koppen.get("sec-websocket-key", "")
        if koppen.get("upgrade", "").lower() != "websocket" or not sleutel:
            self.antwoord(schrijver, 400, b"Alleen voor WebSocket.", "text/plain")
            return
        # Alleen onze eigen pagina mag verbinden (andere websites niet).
        herkomst = koppen.get("origin", "")
        if herkomst and (urlsplit(herkomst).hostname or "") != (urlsplit("//" + koppen.get("host", "")).hostname or "-"):
            self.antwoord(schrijver, 403, b"Verkeerde herkomst.", "text/plain")
            return
        antwoord = base64.b64encode(hashlib.sha1((sleutel + WS_GUID).encode()).digest()).decode()
        schrijver.write(("HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\n"
                         "Sec-WebSocket-Accept: %s\r\n\r\n" % antwoord).encode())
        v = Verbinding(lezer, schrijver)
        fragment = b""
        self.open.add(v)
        try:
            while v.open:
                stuk = await lezer.read(65536)
                if not stuk:
                    break
                v.gemist = 0
                v.buffer += stuk
                for fin, opcode, data in v.frames():
                    if opcode == 0x8:
                        return
                    if opcode == 0x9:
                        v.frame(0xA, data)
                        continue
                    if opcode not in (0x0, 0x1):
                        continue
                    fragment = fragment + data if fragment else data
                    if len(fragment) > MAX_BERICHT:
                        return
                    if not fin:
                        continue
                    tekst, fragment = fragment, b""
                    if v.te_snel():
                        continue
                    try:
                        msg = json.loads(tekst.decode("utf-8"))      # altijd echte UTF-8, want we geven de tekst zelf door
                    except (UnicodeDecodeError, ValueError, RecursionError):
                        continue
                    if isinstance(msg, dict):
                        self.kamers.bericht(v, msg, tekst)
                    if not v.open:
                        return
        except (Dicht, ConnectionError, OSError):
            pass
        finally:
            self.open.discard(v)
            self.kamers.weg(v)
            v.sluit()

    async def hartslag(self):
        """Is het ergens een tijdje stil, dan tikken we die verbinding aan. Drie keer geen antwoord: weg."""
        while True:
            await asyncio.sleep(8)
            for v in list(self.open):
                v.gemist += 1
                if v.gemist > 4:
                    v.sluit()
                elif v.gemist > 1:
                    v.frame(0x9, b"np")

    async def onderhoud(self):
        while True:
            await asyncio.sleep(20)
            self.kamers.opruimen()


def toon_hoezen():
    """Loopt de muziekmap langs en vertelt per nummer waar de hoes vandaan komt (sudo nowe-party-muziek --hoezen)."""
    inst = Muziek.instelling()
    if not inst:
        print("Er is nog geen muziekmap. Draai eerst muziek.sh.")
        return 1
    muziek, hoezen, goed = Muziek(), Hoezen(), 0
    lijst = muziek.zoek(inst["map"])
    for x in lijst:
        g = muziek.nummers[x["id"]]
        try:
            hoes, uitleg = hoezen.zoek(g["artiest"], g["titel"], g["album"]), "niet gevonden"
        except OSError as e:
            hoes, uitleg = None, "storing (%s)" % e
        goed += bool(hoes)
        print("%s  %s - %s: %s" % ("ok " if hoes else "-- ", g["artiest"] or "(geen artiest)", g["titel"], hoezen.bron if hoes else uitleg), flush=True)
    print("%d van de %d nummers hebben een hoes." % (goed, len(lijst)))
    return 0


class Stun(asyncio.DatagramProtocol):
    """Vertelt een telefoon of scherm zijn eigen adres (RFC 5389, alleen 'Binding'). Zo vinden ze elkaar ook vanaf een ander netwerk."""

    KOEK = b"\x21\x12\xa4\x42"

    def __init__(self):
        self.weg = None
        self.teller = {}
        self.venster = 0

    @classmethod
    async def start(cls, poort):
        for adres in ("::", "0.0.0.0"):          # het eerste luistert op IPv4 en IPv6 tegelijk
            sok = None
            try:
                sok = socket.socket(socket.AF_INET6 if adres == "::" else socket.AF_INET, socket.SOCK_DGRAM)
                if adres == "::":
                    sok.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
                sok.setblocking(False)
                sok.bind((adres, poort))
                weg, _ = await asyncio.get_running_loop().create_datagram_endpoint(cls, sock=sok)
                print("[nowe-party] STUN op udp-poort %d" % poort, flush=True)
                return weg
            except OSError as e:
                fout = e
                if sok:
                    sok.close()
        print("[nowe-party] geen STUN: %s" % fout, file=sys.stderr, flush=True)
        return None

    def connection_made(self, transport):
        self.weg = transport

    def datagram_received(self, data, adres):
        if len(data) < 20 or data[:2] != b"\x00\x01" or data[4:8] != self.KOEK or len(data) > 548:
            return
        nu = int(time.monotonic())
        if nu != self.venster:
            self.venster, self.teller = nu, {}
        n = self.teller[adres[0]] = self.teller.get(adres[0], 0) + 1
        if n > 60 or len(self.teller) > 5000:
            return
        ip = adres[0][7:] if adres[0].startswith("::ffff:") else adres[0]
        v6 = ":" in ip
        try:
            ruw = socket.inet_pton(socket.AF_INET6 if v6 else socket.AF_INET, ip.split("%")[0])
        except OSError:
            return
        sleutel = self.KOEK + data[8:20]
        waarde = b"\x00" + (b"\x02" if v6 else b"\x01") + struct.pack("!H", adres[1] ^ 0x2112) + bytes(a ^ b for a, b in zip(ruw, sleutel))
        self.weg.sendto(b"\x01\x01" + struct.pack("!H", 4 + len(waarde)) + self.KOEK + data[8:20] + b"\x00\x20" + struct.pack("!H", len(waarde)) + waarde, adres)

    def error_received(self, exc):
        pass


async def draai(args):
    server = Server(args.statisch)
    luister = await asyncio.start_server(server.verbinding, args.adres, args.poort, limit=64 * 1024, backlog=256)
    print("[nowe-party] luistert op http://%s:%d" % (args.adres, args.poort), flush=True)
    if args.statisch:
        for a in lokale_adressen():
            print("[nowe-party] in je eigen netwerk: http://%s:%d" % (a, args.poort), flush=True)
    onderhoud = [asyncio.ensure_future(server.onderhoud()), asyncio.ensure_future(server.hartslag())]
    poort = args.stun if args.stun is not None else 0 if args.statisch else 3478
    stun = await Stun.start(poort) if poort else None
    stop = asyncio.Event()
    lus = asyncio.get_running_loop()
    for sein in (signal.SIGTERM, signal.SIGINT):
        try:
            lus.add_signal_handler(sein, stop.set)
        except NotImplementedError:
            pass
    await stop.wait()
    for taak in onderhoud:
        taak.cancel()
    if stun:
        stun.close()
    luister.close()
    for taak in list(server.taken):
        taak.cancel()
    await asyncio.sleep(0.1)


def main():
    p = argparse.ArgumentParser(description="Server voor NoWe Party!")
    sub = p.add_subparsers(dest="wat", required=True)
    s = sub.add_parser("serveer", help="de server starten")
    s.add_argument("--adres", default="127.0.0.1")
    s.add_argument("--poort", type=int, default=8810)
    s.add_argument("--statisch", default=None, help="map met het spel (alleen om lokaal te testen)")
    s.add_argument("--stun", type=int, default=None, help="udp-poort waarop telefoons hun eigen adres kunnen vragen (0 = uit; standaard 3478, lokaal uit)")
    sub.add_parser("versie")
    sub.add_parser("hoezen", help="laat per nummer zien of er een hoes gevonden wordt")
    args = p.parse_args()
    if args.wat == "versie":
        print(VERSIE)
        return 0
    if args.wat == "hoezen":
        return toon_hoezen()
    try:
        asyncio.run(draai(args))
    except OSError as e:
        print("[nowe-party] kan niet starten: %s" % e, file=sys.stderr)
        return 1
    except KeyboardInterrupt:
        pass
    return 0


if __name__ == "__main__":
    sys.exit(main())
