#!/usr/bin/env python3
"""Test van de doorgeefserver: kamers, meedoen, terugkomen, vol, op slot en misbruik. Alleen Python zelf nodig."""
import base64
import hashlib
import json
import os
import socket
import struct
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request

HIER = os.path.dirname(os.path.abspath(__file__))
SERVER = os.path.join(HIER, "..", "server", "nowe_party.py")


class WS:
    def __init__(self, poort, herkomst=None):
        self.s = socket.create_connection(("127.0.0.1", poort), 5)
        kop = "GET /ws HTTP/1.1\r\nHost: localhost\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Version: 13\r\nSec-WebSocket-Key: %s\r\n" % base64.b64encode(os.urandom(16)).decode()
        if herkomst:
            kop += "Origin: %s\r\n" % herkomst
        self.s.sendall((kop + "\r\n").encode())
        self.buf = b""
        while b"\r\n\r\n" not in self.buf:
            d = self.s.recv(4096)
            if not d:
                break
            self.buf += d
        self.status = int(self.buf.split(b" ")[1])
        self.buf = self.buf.split(b"\r\n\r\n", 1)[1] if self.status == 101 else b""

    def stuur(self, d):
        p = d if isinstance(d, bytes) else json.dumps(d).encode()
        m = os.urandom(4)
        kop = struct.pack("!BB", 0x81, 0x80 | len(p)) if len(p) < 126 else struct.pack("!BBH", 0x81, 0xFE, len(p)) if len(p) < 65536 else struct.pack("!BBQ", 0x81, 0xFF, len(p))
        self.s.sendall(kop + m + bytes(b ^ m[i % 4] for i, b in enumerate(p)))

    def lees(self, tijd=2):
        self.s.settimeout(tijd)
        try:
            while True:
                if len(self.buf) >= 2:
                    n, o = self.buf[1] & 127, 2
                    if n == 126:
                        n, o = struct.unpack("!H", self.buf[2:4])[0], 4
                    if len(self.buf) >= o + n:
                        op, p = self.buf[0] & 15, self.buf[o:o + n]
                        self.buf = self.buf[o + n:]
                        if op == 8:
                            return None
                        if op == 1:
                            return json.loads(p)
                        continue
                d = self.s.recv(65536)
                if not d:
                    return None
                self.buf += d
        except (socket.timeout, OSError):
            return "niets"

    def tot(self, t, tijd=2):
        eind = time.time() + tijd
        while time.time() < eind:
            m = self.lees(tijd)
            if m in (None, "niets") or m["t"] == t:
                return m
        return "niets"

    def dicht(self):
        self.s.close()


def main():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        poort = s.getsockname()[1]
    p = subprocess.Popen([sys.executable, SERVER, "serveer", "--poort", str(poort), "--statisch", os.path.join(HIER, "..")], stdout=subprocess.DEVNULL)
    api = lambda pad: urllib.request.urlopen("http://127.0.0.1:%d%s" % (poort, pad), timeout=5)
    n = 0

    def klopt(wat, goed):
        nonlocal n
        assert goed, "FOUT: " + wat
        n += 1
        print("  ok  " + wat)
    try:
        for _ in range(50):
            try:
                api("/api/status")
                break
            except OSError:
                time.sleep(0.1)
        klopt("status", json.load(api("/api/status"))["ok"])
        klopt("speel zonder .html", b"NoWe" in api("/speel").read())
        for pad in ("/server/nowe_party.py", "/../etc/passwd", "/js/../server/nowe_party.py", "/.git/config", "/install.sh"):
            try:
                api(pad)
                klopt("afgeschermd: " + pad, False)
            except urllib.error.HTTPError as e:
                klopt("afgeschermd: " + pad, e.code == 404)
        klopt("andere website mag niet verbinden", WS(poort, "https://kwaad.example").status == 403)
        klopt("eigen website wel", WS(poort, "http://localhost").status == 101)
        host = WS(poort)
        host.stuur({"t": "maak", "max": 12})
        kamer = host.lees()
        klopt("kamer met code van 4 letters", len(kamer["code"]) == 4)
        sp = []
        for i in range(12):
            w = WS(poort)
            w.stuur({"t": "meedoen", "code": kamer["code"].lower()})
            w.welkom = w.lees()
            sp.append(w)
        klopt("12 spelers doen mee", all(w.welkom["t"] == "welkom" for w in sp) and len({w.welkom["id"] for w in sp}) == 12)
        klopt("host ziet er 12", all(host.lees()["t"] == "speler" for _ in range(12)))
        w = WS(poort)
        w.stuur({"t": "meedoen", "code": kamer["code"]})
        klopt("nummer 13 past er niet bij", w.lees()["code"] == "vol")
        w = WS(poort)
        w.stuur({"t": "meedoen", "code": "QQQQ"})
        klopt("onbekende code", w.lees()["code"] == "geen_kamer")
        sp[3].stuur({"t": "in", "a": "joy", "x": 0.5})
        m = host.lees()
        klopt("invoer komt bij de host", m == {"t": "van", "id": sp[3].welkom["id"], "d": {"t": "in", "a": "joy", "x": 0.5}})
        host.stuur({"t": "naar", "id": sp[3].welkom["id"], "d": {"t": "scherm", "s": "wacht"}})
        klopt("scherm komt bij de juiste speler", sp[3].lees()["t"] == "scherm" and sp[4].lees(0.2) == "niets")
        host.stuur({"t": "allen", "d": {"t": "tril"}})
        klopt("bericht aan iedereen", all(x.lees()["t"] == "tril" for x in sp))
        sp[0].dicht()
        klopt("host hoort dat iemand weg is", host.tot("speler_weg")["id"] == sp[0].welkom["id"])
        host.stuur({"t": "slot", "dicht": True})
        t = WS(poort)
        t.stuur({"t": "meedoen", "code": kamer["code"], "sleutel": sp[0].welkom["sleutel"]})
        klopt("terugkomen in een lopend spel", t.lees()["id"] == sp[0].welkom["id"])
        klopt("host hoort dat hij terug is", host.tot("speler") == {"t": "speler", "id": sp[0].welkom["id"], "nieuw": False, "h": hashlib.sha256(sp[0].welkom["sleutel"].encode()).hexdigest()})
        w = WS(poort)
        w.stuur({"t": "meedoen", "code": kamer["code"]})
        klopt("nieuwe speler mag niet meer instappen", w.lees()["code"] == "begonnen")
        host.dicht()
        klopt("telefoons horen dat het scherm weg is", sp[5].tot("host_weg")["t"] == "host_weg")
        h2 = WS(poort)
        h2.stuur({"t": "maak", "code": kamer["code"], "sleutel": "fout"})
        klopt("kamer kapen lukt niet", h2.lees()["code"] != kamer["code"])
        h3 = WS(poort)
        h3.stuur({"t": "maak", "code": kamer["code"], "sleutel": kamer["sleutel"]})
        klopt("host komt terug in dezelfde kamer", h3.lees()["terug"] is True)
        klopt("telefoons horen dat het scherm terug is", sp[5].tot("host_terug")["t"] == "host_terug")
        for x in (sp[6], sp[7], sp[8]):
            x.tot("host_terug")
        sp[6].stuur(b"\xff\xfe geen json")
        sp[6].stuur([1, 2])
        sp[6].stuur({"t": "naar", "id": "s1", "d": {}})
        sp[6].stuur({"t": "in", "a": "druk"})
        klopt("rommel wordt genegeerd", sp[6].lees(0.3) == "niets" and json.load(api("/api/status"))["ok"])
        sp[7].stuur(b"x" * 40000)
        klopt("te groot bericht sluit alleen die verbinding", sp[7].lees() in (None, "niets") and sp[8].lees(0.2) == "niets")
        for _ in range(400):
            sp[8].stuur({"t": "in", "a": "joy", "x": 0})
        time.sleep(0.4)
        aantal = 0
        while h3.lees(0.3) != "niets":
            aantal += 1
        klopt("te veel berichten worden afgeknepen (%d van 400)" % aantal, aantal < 200)
        h3.stuur({"t": "kick", "id": sp[9].welkom["id"]})
        klopt("speler verwijderen", sp[9].tot("gekickt")["t"] == "gekickt")
        # opgeslagen potje: bestaat de kamer niet meer, dan krijgt het grote scherm dezelfde code terug
        h4 = WS(poort)
        h4.stuur({"t": "maak", "code": "WXYZ", "sleutel": "k" * 24, "max": 4})
        nw = h4.lees()
        klopt("verlopen kamer komt terug met dezelfde code en sleutel", (nw["code"], nw["sleutel"], nw["terug"]) == ("WXYZ", "k" * 24, False))
        t4 = WS(poort)
        t4.stuur({"t": "meedoen", "code": "WXYZ"})
        klopt("nieuwe telefoon krijgt geen nummer van een oude speler", int(t4.lees()["id"][1:]) >= 1000)
        h5 = WS(poort)
        h5.stuur({"t": "maak", "code": "WXYZ", "sleutel": "x" * 24})
        klopt("een ander kan die code niet overnemen", h5.lees()["code"] != "WXYZ")
        # server opnieuw opgestart midden in een spel: het grote scherm geeft door wie er meededen, en de telefoons krijgen hun oude plek terug
        eigen = "telefoonsleutel-van-Rudy"
        t5 = WS(poort)
        t5.stuur({"t": "meedoen", "code": "PRST", "sleutel": eigen})
        klopt("telefoon die eerder terug is dan het grote scherm hoort dat", t5.lees()["code"] == "geen_kamer")
        h6 = WS(poort)
        h6.stuur({"t": "maak", "code": "PRST", "sleutel": "p" * 24, "max": 4, "dicht": True, "spelers": [["s3", hashlib.sha256(eigen.encode()).hexdigest()], ["s4", "rommel"], "x", ["../s", "0" * 64], 7]})
        h6.lees()
        weg = h6.lees()
        klopt("groot scherm hoort wie er nog niet terug is", (weg["t"], weg["id"]) == ("speler_weg", "s3") and h6.lees(0.3) == "niets")
        t5.stuur({"t": "meedoen", "code": "PRST", "sleutel": eigen})
        klopt("telefoon probeert het nog eens en krijgt zijn oude nummer", t5.lees().get("id") == "s3" and h6.lees()["id"] == "s3")
        t6 = WS(poort)
        t6.stuur({"t": "meedoen", "code": "PRST", "sleutel": "iemand anders"})
        klopt("het spel zit nog steeds op slot voor anderen", t6.lees()["code"] == "begonnen")
        # pauzemuziek: alleen met de sleutel, met stukjes (Range) en zonder uitstapjes buiten de map
        klopt("zonder muziekmap is de lijst gewoon leeg", json.load(api("/api/muziek")) == {"gekoppeld": False, "nummers": []})
        with tempfile.TemporaryDirectory() as d:
            sleutel, conf, lied = "s" * 32, os.path.join(d, "muziek.json"), os.path.join(d, "Jan Klaassen - Moi.wav")
            with open(lied, "wb") as f:
                f.write(b"RIFF" + bytes(range(250)) * 40)
            os.utime(lied, (time.time() - 60,) * 2)
            slot = os.path.join(d, "Finale.mp3")
            with open(slot, "wb") as f:
                f.write(b"ID3" + bytes(2000))
            os.utime(slot, (time.time() - 60,) * 2)
            with open(os.path.join(d, "geheim.txt"), "w") as f:
                f.write("x" * 5000)
            with open(conf, "w") as f:
                json.dump({"sleutel": sleutel, "map": d}, f)
            test = os.path.join(d, "test.json")
            p2 = subprocess.Popen([sys.executable, SERVER, "serveer", "--adres", "127.0.0.1", "--poort", str(poort + 1)], env={**os.environ, "NOWE_MUZIEK": conf, "NOWE_TEST": test}, stdout=subprocess.DEVNULL)
            try:
                def haal(pad, **kop):
                    for _ in range(50):
                        try:
                            a = urllib.request.urlopen(urllib.request.Request("http://127.0.0.1:%d%s" % (poort + 1, pad), headers={k.replace("_", "-"): v for k, v in kop.items()}), timeout=5)
                            return a.status, a.headers, a.read()
                        except urllib.error.HTTPError as e:
                            return e.code, e.headers, b""
                        except OSError:
                            time.sleep(0.1)
                standen = [json.loads(haal("/api/test")[2])["aan"]]
                for tot in (time.time() + 60, time.time() - 1, "rommel"):
                    with open(test, "w") as f:
                        json.dump({"tot": tot}, f)
                    standen.append(json.loads(haal("/api/test")[2])["aan"])
                klopt("testgame staat alleen aan zolang test.sh dat zegt", standen == [False, True, False, False])
                klopt("verkeerde sleutel wordt geweigerd", haal("/api/muziek/koppel", X_Muziek_Sleutel="fout")[0] == 403 and haal("/api/muziek/koppel")[0] == 403)
                st, koppen, _ = haal("/api/muziek/koppel", X_Muziek_Sleutel=sleutel, Referer="https://x.nl/")
                koek = koppen["Set-Cookie"]
                klopt("juiste sleutel geeft een veilige cookie", st == 200 and "HttpOnly" in koek and "SameSite=Strict" in koek and "Secure" in koek)
                koek = koek.split(";")[0]
                alles = json.loads(haal("/api/muziek", Cookie=koek)[2])
                lijst = alles["nummers"]
                klopt("finale.mp3 staat apart en is op te halen", len(haal("/api/muziek/nummer/%s" % alles["finale"], Cookie=koek)[2]) == 2003 and haal("/api/muziek/nummer/%s" % alles["finale"])[0] == 403)
                klopt("lijst toont alleen muziek, met naam uit het bestand", [(x["artiest"], x["titel"]) for x in lijst] == [("Jan Klaassen", "Moi")])
                nr = "/api/muziek/nummer/" + lijst[0]["id"]
                klopt("zonder cookie geen muziek", haal(nr)[0] == 403)
                st, koppen, stuk = haal(nr, Cookie=koek, Range="bytes=4-13")
                klopt("een stukje opvragen werkt", st == 206 and stuk == bytes(range(10)) and koppen["Content-Range"] == "bytes 4-13/10004")
                klopt("het hele nummer klopt", len(haal(nr, Cookie=koek)[2]) == 10004)
                klopt("buiten het bestand of de map kan niet", haal(nr, Cookie=koek, Range="bytes=99999-")[0] == 416 and haal("/api/muziek/nummer/../../geheim.txt", Cookie=koek)[0] == 404)
            finally:
                p2.terminate()
                p2.wait(5)
        print("Alles goed: %d controles." % n)
        return 0
    finally:
        p.terminate()
        p.wait(5)


if __name__ == "__main__":
    sys.exit(main())
