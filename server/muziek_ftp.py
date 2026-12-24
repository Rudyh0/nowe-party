#!/usr/bin/env python3
"""Ftp-server voor de pauzemuziek van NoWe Party!

Eén gebruiker, die meteen in de muziekmap uitkomt en daar niet uit kan. Alleen versleuteld (FTPS), en alleen
muziekbestanden. Wordt ingesteld en gestart door muziek.sh.
"""
import hashlib
import hmac
import json
import os
import shutil
import sys

# Alleen de pakketten van Ubuntu zelf: losse pip-pakketten in /usr/local botsen soms met elkaar.
sys.path = [p for p in sys.path if not p.startswith("/usr/local/")]

from pyftpdlib.authorizers import AuthenticationFailed, DummyAuthorizer  # noqa: E402
from pyftpdlib.handlers import TLS_FTPHandler  # noqa: E402
from pyftpdlib.servers import FTPServer  # noqa: E402
from OpenSSL import SSL  # noqa: E402

MAG = {".mp3", ".m4a", ".aac", ".ogg", ".opus", ".flac", ".wav"}
MIN_VRIJ = 1024 ** 3        # zoveel schijfruimte blijft altijd over voor de rest van de server


def versleutel(wachtwoord, zout):
    return hashlib.scrypt(wachtwoord.encode(), salt=bytes.fromhex(zout), n=2 ** 14, r=8, p=1).hex()


class Toegang(DummyAuthorizer):
    def __init__(self, inst):
        super().__init__()
        self.inst = inst
        self.add_user(inst["gebruiker"], "", inst["map"], perm="elradfmwMT", msg_login="Welkom! Zet hier je muziek neer.",
                      msg_quit="Moi!")

    def validate_authentication(self, username, password, handler):
        goed = hmac.compare_digest(versleutel(password or "", self.inst["zout"]), self.inst["hash"])
        if not (goed and hmac.compare_digest(username.encode(), self.inst["gebruiker"].encode())):
            raise AuthenticationFailed("Gebruikersnaam of wachtwoord klopt niet.")


class Ftp(TLS_FTPHandler):
    banner = "NoWe Party! pauzemuziek"
    tls_control_required = True
    tls_data_required = True
    max_login_attempts = 3
    timeout = 600
    use_sendfile = False
    # Tls 1.3 stuurt na het verbinden nog kaartjes terug. Heeft de ander dan al opgehangen, dan raakt het einde van een
    # upload zoek (gemeten: elk bestand werd afgekapt). Met tls 1.2 gebeurt dat niet.
    ssl_options = TLS_FTPHandler.ssl_options | SSL.OP_NO_TLSv1_3 | SSL.OP_NO_TLSv1 | SSL.OP_NO_TLSv1_1

    def ftp_STOR(self, file, mode="w"):
        if os.path.splitext(file)[1].lower() not in MAG:
            self.respond("553 Alleen muziek (mp3, m4a, aac, ogg, opus, flac, wav).")
            return None
        if shutil.disk_usage(self.authorizer.inst["map"]).free < MIN_VRIJ:
            self.respond("552 De schijf van de server is bijna vol.")
            return None
        return super().ftp_STOR(file, mode)


def main():
    pad = sys.argv[1] if len(sys.argv) > 1 else "/etc/nowe-party/ftp.json"
    with open(pad, encoding="utf-8") as f:
        inst = json.load(f)
    if "--maak-hash" in sys.argv:       # muziek.sh: vul het wachtwoord op stdin in als hash
        zout = os.urandom(16).hex()
        inst.update(zout=zout, hash=versleutel(sys.stdin.readline().rstrip("\n"), zout))
        with open(pad, "w", encoding="utf-8") as f:
            json.dump(inst, f, indent=1)
        return
    Ftp.authorizer = Toegang(inst)
    Ftp.certfile = inst["certificaat"]
    Ftp.keyfile = inst["sleutel"]
    Ftp.passive_ports = range(inst["passief"][0], inst["passief"][1] + 1)
    if inst.get("extern"):
        Ftp.masquerade_address = inst["extern"]
    server = FTPServer((inst.get("adres", ""), inst["poort"]), Ftp)
    server.max_cons = 20
    server.max_cons_per_ip = 10
    server.serve_forever()


if __name__ == "__main__":
    main()
