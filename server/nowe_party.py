#!/usr/bin/env python3
"""Server voor NoWe Party!

Alleen Python 3 (3.8 of nieuwer), geen extra pakketten en geen database.
De server is een doorgeefluik tussen het grote scherm (de host) en de telefoons:
het spel zelf draait volledig in de browser van de host.

nginx stuurt /api/ en /ws door naar deze dienst (die alleen op 127.0.0.1 luistert).

Gebruik:
  python3 nowe_party.py serveer --poort 8810
  python3 nowe_party.py serveer --poort 8000 --adres 0.0.0.0 --statisch .     (lokaal testen: spel + server)

REST:
  GET /api/status            -> {ok, versie, kamers, spelers}
  GET /api/kamer/CODE        -> {bestaat, vol, bezig}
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
import json
import mimetypes
import os
import secrets
import signal
import socket
import struct
import sys
import time
from urllib.parse import unquote, urlsplit

VERSIE = "1.0.0"
WS_GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"
KAMER_TEKENS = "ABCDEFGHJKLMNPRSTUVWXYZ"      # zonder I, O en Q: die lijken te veel op andere tekens
MAX_KAMERS = 300
MAX_SPELERS = 12
WACHT_HOST = 15 * 60                          # zo lang blijft een kamer bestaan als het grote scherm wegvalt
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

    async def lees_frame(self):
        kop = await self.lezer.readexactly(2)
        fin = bool(kop[0] & 0x80)
        opcode = kop[0] & 0x0F
        gemaskeerd = kop[1] & 0x80
        n = kop[1] & 0x7F
        if n == 126:
            n = struct.unpack("!H", await self.lezer.readexactly(2))[0]
        elif n == 127:
            n = struct.unpack("!Q", await self.lezer.readexactly(8))[0]
        if n > MAX_BERICHT or not gemaskeerd:
            raise Dicht()
        masker = await self.lezer.readexactly(4)
        data = await self.lezer.readexactly(n)
        if n:
            sleutel = (masker * (n // 4 + 1))[:n]
            data = (int.from_bytes(data, "big") ^ int.from_bytes(sleutel, "big")).to_bytes(n, "big")
        return fin, opcode, data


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
            code = self.nieuwe_code() if len(self.kamers) < MAX_KAMERS else None
            if code is None:
                v.stuur({"t": "fout", "code": "vol", "melding": "Er zijn nu te veel spellen tegelijk bezig. Probeer het zo nog eens."})
                return
            sleutel = secrets.token_urlsafe(18)
            k = Kamer(code, sleutel, maximum)
            k.host = v
            self.kamers[code] = k
        v.rol = "host"
        v.kamer = k
        v.stuur({"t": "kamer", "code": k.code, "sleutel": sleutel, "terug": terug})
        if terug:
            for s in k.spelers.values():
                if s.verbinding:
                    v.stuur({"t": "speler", "id": s.id, "nieuw": False})
                    s.verbinding.stuur({"t": "host_terug"})
                else:
                    v.stuur({"t": "speler_weg", "id": s.id})

    def host_bericht(self, v, msg):
        k = v.kamer
        if k is None or k.host is not v:
            return
        t = msg.get("t")
        d = msg.get("d")
        if t == "naar" and isinstance(d, dict):
            s = k.spelers.get(msg.get("id"))
            if s and s.verbinding:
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
            k.host.stuur({"t": "speler", "id": s.id, "nieuw": nieuw})

    def speler_bericht(self, v, msg):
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
        if k.host:
            k.host.stuur({"t": "van", "id": s.id, "d": msg})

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

    def bericht(self, v, msg):
        t = msg.get("t")
        if t == "ping":
            v.stuur({"t": "pong", "tijd": msg.get("tijd")})
        elif v.rol is None:
            if t == "maak":
                self.host_maak(v, msg)
            elif t == "meedoen":
                self.speler_meedoen(v, msg)
        elif v.rol == "host":
            self.host_bericht(v, msg)
        else:
            self.speler_bericht(v, msg)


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


class Server:
    def __init__(self, statisch=None):
        self.kamers = Kamers()
        self.statisch = os.path.realpath(statisch) if statisch else None
        self.taken = set()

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
        if pad.startswith("/api/"):
            status, data = self.api(pad)
            self.antwoord(schrijver, status, json.dumps(data).encode(), "application/json", methode, {"Cache-Control": "no-store"})
        elif self.statisch:
            self.bestand(schrijver, pad, koppen, methode)
        else:
            self.antwoord(schrijver, 404, b"Niet gevonden", "text/plain", methode)
        await schrijver.drain()
        return blijf

    def api(self, pad):
        if pad == "/api/status":
            ks = self.kamers.kamers
            return 200, {"ok": True, "versie": VERSIE, "kamers": len(ks),
                         "spelers": sum(1 for k in ks.values() for s in k.spelers.values() if s.verbinding)}
        if pad.startswith("/api/kamer/"):
            k = self.kamers.kamers.get(pad[11:].upper()[:6])
            return 200, {"bestaat": bool(k), "vol": bool(k and len(k.spelers) >= k.max), "bezig": bool(k and k.dicht)}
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
        gemist = 0
        lezen = None
        try:
            while v.open:
                if lezen is None:
                    lezen = asyncio.ensure_future(v.lees_frame())
                klaar, _ = await asyncio.wait({lezen}, timeout=15)
                if not klaar:                 # stil: even aantikken; na drie keer geen antwoord is hij weg
                    gemist += 1
                    if gemist > 3:
                        break
                    v.frame(0x9, b"np")
                    continue
                fin, opcode, data = lezen.result()
                lezen = None
                gemist = 0
                if opcode == 0x8:
                    break
                if opcode == 0x9:
                    v.frame(0xA, data)
                    continue
                if opcode not in (0x0, 0x1):
                    continue
                fragment += data
                if len(fragment) > MAX_BERICHT:
                    break
                if not fin:
                    continue
                tekst, fragment = fragment, b""
                if v.te_snel():
                    continue
                try:
                    msg = json.loads(tekst.decode("utf-8"))
                except (UnicodeDecodeError, ValueError, RecursionError):
                    continue
                if isinstance(msg, dict):
                    self.kamers.bericht(v, msg)
        except (Dicht, ConnectionError, OSError, asyncio.IncompleteReadError):
            pass
        finally:
            if lezen is not None:
                lezen.cancel()
            self.kamers.weg(v)
            v.sluit()

    async def onderhoud(self):
        while True:
            await asyncio.sleep(20)
            self.kamers.opruimen()


async def draai(args):
    server = Server(args.statisch)
    luister = await asyncio.start_server(server.verbinding, args.adres, args.poort, limit=64 * 1024, backlog=256)
    print("[nowe-party] luistert op http://%s:%d" % (args.adres, args.poort), flush=True)
    if args.statisch:
        for a in lokale_adressen():
            print("[nowe-party] in je eigen netwerk: http://%s:%d" % (a, args.poort), flush=True)
    onderhoud = asyncio.ensure_future(server.onderhoud())
    stop = asyncio.Event()
    lus = asyncio.get_running_loop()
    for sein in (signal.SIGTERM, signal.SIGINT):
        try:
            lus.add_signal_handler(sein, stop.set)
        except NotImplementedError:
            pass
    await stop.wait()
    onderhoud.cancel()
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
    sub.add_parser("versie")
    args = p.parse_args()
    if args.wat == "versie":
        print(VERSIE)
        return 0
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
