# NoWe Party!

Een bordspel met minigames voor op de tv of laptop, met je telefoon als afstandsbediening. Voor Noordenveld en het Westerkwartier, voor 2 tot 12 spelers (computerspelers mogen meedoen).

Eppo Eierbal legt het spel uit en presenteert de quiz. Douwe Rijtsma probeert je munten te vergokken in zijn casino zonder vergunning.

## Installeren op een Ubuntu-server

Eén commando, als root of met sudo:

```bash
curl -fsSL https://raw.githubusercontent.com/Rudyh0/nowe-party/main/install.sh | sudo bash
```

De installer vraagt naar het domein (bijvoorbeeld `party.rudymedia.nl`) en of het via Cloudflare loopt. Daarna regelt hij nginx, HTTPS, de server (alleen intern, op een eigen poort vanaf 8840) en als je wilt automatische updates.

- Nog een keer draaien werkt de installatie bij; je instellingen blijven bewaard.
- Automatisch bijwerken gebeurt elke 10 minuten, maar **nooit terwijl er gespeeld wordt**. Meteen bijwerken kan met `sudo nowe-party-update`, of met `--forceer` ook tijdens een potje.
- Andere apps op dezelfde server (Duitse streken, Marble Tycoon, RecipAI, plan-r) worden niet aangeraakt.

Zonder vragen:

```bash
curl -fsSL https://raw.githubusercontent.com/Rudyh0/nowe-party/main/install.sh | sudo bash -s -- --domein party.rudymedia.nl --cloudflare ja --ja
```

## Spelen

1. Open de site op de tv of laptop en kies **Nieuw spel**.
2. Stel de regels in. Je ziet meteen hoelang het spel ongeveer duurt.
3. Iedereen scant de QR-code, kiest een naam en maakt een poppetje.
   Vul je bij de spelregels je wifinaam en wachtwoord in, dan staat er een tweede QR-code naast die je gasten meteen op je netwerk zet. Je wachtwoord blijft in de browser van het grote scherm en gaat niet naar de server.
4. Klooi wat rond in de lobby en druk op **Ik ben klaar!**

De winnaar is wie aan het eind de meeste punten heeft: je munten, plus 10 punten per Gouden Eierbal.

| Tegel | Wat gebeurt er? |
| --- | --- |
| Neutraal | Niks, of een grap van Eppo |
| Munten / munten kwijt | +5 of −4 |
| Quiz | 3 vragen voor iedereen; 10, 6 en 3 munten voor de top 3 |
| Minigame | Je kiest uit 4 spelletjes; 10, 6 en 3 munten |
| Powerup | Stelen, ruilen, nog een keer gooien, dubbele dobbelsteen of dubbele munten |
| Evil pompeblêd | Douwe bepaalt je inzet, jij kiest uit 4 gokspellen |

Langs Start komen levert 10 munten op. Heb je dat rondje afgesneden over de hangbrug (de kortste route), dan telt het niet: het kost 1 munt en je loopt gewoon nog een rondje. Het spel stopt als iemand alle rondjes heeft gelopen en de beurtenronde is afgemaakt.

**Minigames:** Glibberrace, Ballonnen prikken, De Ring, Vissen (2 tegen 2), Kopbal (1 tegen 1), Wild West Drenthe (6 vakken), Skeeball (2 tot 12 spelers), Hopsakee! (springen over ballen, bomen en vuurpijlen), Teken en Raad en de quiz. Doen er meer mensen mee dan er in een minigame passen, dan gaan de spelers voor die het minst gespeeld hebben.

**Glibberrace:** iedereen heeft een eigen stuk van het scherm met de camera achter zijn kart. Links op de joystick is dus altijd links. Gas geven gaat vanzelf; A is turbo en B is remmen. De sneeuwwal houdt je op de baan.

**Sneeuwballengevecht:** nieuw, voor 2 tot 12 spelers. Je hebt 3 levens, de sneeuwmuren brokkelen af en af en toe valt er een reuzenbal uit de lucht.

**Bowlen:** voor 2 tot 6 spelers, ieder op een eigen baan. Je gooit twee keer, een strike geeft een extra worp. De kegels volgen echte natuurkunde; daarna komen de grijper en de hark.

**Speelhal Ome Loeks:** vijf spellen in een speelhal in Groningen, elk voor 2 tot 12 spelers.

- *Airhockey:* schuif met je vinger je duwer over jouw stuk van de tafel. Tot zes spelers aan één tafel, daarboven aan twee. Bij een oneven aantal doet Ome Loeks mee. Eerste team met 7 goals wint, en aan het eind komt er een tweede puck bij.
- *NoWe Flipperkast:* iedereen een eigen kast met Eppo, Douwe en de Martinitoren. Links en rechts op je telefoon zijn je flippers, en je mag een duw tegen de kast geven. Een tik telt vanaf het moment dat je duim neerkomt: de vertraging van wifi, beeld en tv rekent het spel terug.
- *Pushen met die dingen!:* een muntenschuiver. Mik met de joystick, gooi je munten op het goede moment en duw de rest over de rand. De cadeautjes tellen extra.
- *Mep Douwe!:* tik op je telefoon het gat aan waar Douwe uit komt. Eppo sla je over, die kost je punten.
- *Raak of Mis:* een minuut basketballen. Veeg recht op de ring af, niet te hard en niet te zacht. Drie raak op rij en je ring staat in brand. Later gaat de ring schuiven: mik dan gewoon op de ring zoals je hem ziet.

**Slingeraap:** voor 2 tot 12 spelers. Zwaai met de joystick mee aan het touw, laat op het goede moment los en fladder zo ver mogelijk. Drie keer slingeren, de verste vlucht telt.

**Skischans:** voor 2 tot 12 spelers, van de VAM-berg af. Hurken, op het groene vlak loslaten, in de lucht recht blijven en vlak voor de landing nog een keer drukken voor 5 meter extra. Ook hier telt de verste van drie sprongen. Het record van beide spellen blijft bewaard op de computer van het grote scherm.

**Neongolf:** glow-in-the-dark-minigolf in een zwart gebouwtje op het plein bij Wildlands en het Atlas Theater in Emmen, voor 2 tot 12 spelers. Je krijgt één willekeurige hole uit zeven: De Krokodil, De Olifantenslurf, De Slangenlooping, De Molen, De Vulkaan, De Carrousel of De Buizenpost. Op je telefoon draai je eerst de pijl en zet je hem vast, daarna schuif je de kracht omhoog en sla je. Iedereen speelt tegelijk en de ballen botsen tegen elkaar. De minste slagen wint. Valt je bal van de baan, dan krijg je een strafslag, en na negen slagen is het klaar.

**Snelpool:** een kort potje pool bij All Round aan het A-Kerkhof in Groningen, voor 2 tot 12 spelers. Iedereen heeft een eigen tafel en speelt tegelijk. Op je telefoon zie je jouw tafel van bovenaf met een richtlijn: wijs waar de witte bal heen moet, zet de richting vast en schuif de kracht omhoog. Pot eerst de vijf gekleurde ballen en daarna de zwarte 8. Gaat de witte bal erin, dan komt er een gepotte bal terug op tafel. Zodra iemand klaar is, heeft de rest nog 25 seconden.

**Oliebolbommen:** voor 2 tot 12 spelers, in een doolhof midden op de Grote Markt van Groningen. Leg een explosieve oliebol en ren weg. In de kratten zitten extra's: meer oliebollen, een grotere knal, schaatsen (sneller), een klomp (bollen wegschoppen) en een kerstmuts (vangt één knal op). Je hebt 2 levens. Tegen het eind vallen er van buiten naar binnen reuzenoliebollen, tot er één over is.

**MOI!:** snel kaarten in het bruine café, voor 2 tot 12 spelers. Leg een kaart met hetzelfde plaatje (kerstballen, sterren, eierballen of biertjes) of hetzelfde aantal. Heb je precies dezelfde kaart, dan mag je hem er altijd tussen gooien. Bij je laatste kaart moet je op MOI! drukken, anders pak je er twee. Je telefoon helpt niet: wat past, wat ertussen mag en wanneer je MOI! moet roepen, bedenk je zelf. Leg je iets wat niet past, dan kun je heel even niks. Is na twee minuten nog niemand uit, dan wint wie de minste kaarten heeft.

**Spleef:** voor 2 tot 12 spelers. Hak de sneeuwblokken onder de anderen weg. Een geraakt blok scheurt eerst en valt dan in de lava. Je hebt 3 levens.

**Zombies in Roden:** voor 2 tot 12 spelers, met twee joysticks op je telefoon: links lopen, rechts richten en schieten. Elke ronde komen er meer. In de kisten zitten betere wapens, bommen, snelheid en extra levens, en rode tonnen ontploffen.

**Het kroontje:** wie de meeste munten heeft, krijgt een zwevend kroontje boven het hoofd. Neemt iemand anders de leiding, dan zie je het kroontje overvliegen. Bij een gelijke stand houdt de drager zijn kroon.

Na elke minigame staat de top drie eerst op het podium, daarna volgt de hele lijst. Is een minigametegel gespeeld, dan is hij op tot de eerstvolgende speler zijn rondje afmaakt. Wie niet was ingeloot krijgt 2 munten.

De quiz eindigt met een uitzending bij RTV Zulthe en de reclame van Van Slooten Tweewielers. De jingle staat in `assets/geluid/reclame.mp3`; op welke seconden het aapje slaat, staat bovenin `js/host/reclame.js`.

**In de lobby** kun je dansen op de discovloer, een drankje halen, gokken, een eierbal trekken, muziek kiezen, optreden, voetballen, de Kop van Jut slaan en jezelf uit het kanon laten schieten. Knop A op je telefoon laat zien wat er kan.

**Plaspauze:** elke speler mag het spel twee keer stilzetten (instelbaar van 0 tot 5) voor een plasje, poepje, peukje of drankje. Dat kan alleen als er gedobbeld moet worden, met de gele knop bovenin je telefoon. Je krijgt 7 minuten, en met "Ik ben er weer!" gaat het spel eerder verder.

### Spelen op een 4K-tv

De **4K-tv-modus** staat bij de spelregels en in het menu rechtsboven. Aan betekent dat het spel tekent in de volle resolutie van het aangesloten scherm. Met een losse videokaart staat hij standaard aan, met een ingebouwde uit.

Hapert het op een laptop met een ingebouwde videokaart, zet de tv dan in de beeldscherminstellingen van je computer op 1920 × 1080, 60 Hz en zonder HDR. Een website kan dat niet voor je doen, en het scheelt meer dan de schakelaar in het spel. Druk op **P** voor een metertje met beelden per seconde en de drukte op je videokaart.

### Je eigen muziek in de pauze

Tijdens een plaspauze kan het spel nummers uit je eigen bibliotheek draaien, door elkaar, met een kaartje met titel, artiest en hoes. Instellen doe je één keer op de server:

```
sudo bash /opt/nowe-party/bron/muziek.sh
```

1. Het commando maakt de map `/srv/nowe-party/muziek`, start een kleine ftp-server en toont de gegevens. Bewaar het wachtwoord, want dat zie je maar één keer.
2. Open FileZilla, ga naar Bestand > Sitebeheer en vul de gegevens in. Kies bij Versleuteling "Expliciete FTP over TLS vereist". Je komt meteen in de muziekmap uit, dus sleep je nummers erin. Submappen mogen. Geschikt zijn mp3, m4a, aac, ogg, opus, flac en wav, zonder kopieerbeveiliging.
3. Open de koppellink die het commando toont één keer op de laptop of tv waarop je speelt. Alleen gekoppelde schermen kunnen bij je muziek.

Titel en artiest komen uit de tags in het bestand. Staan die er niet in, dan leest het spel de bestandsnaam als `Artiest - Titel.mp3`. De hoes zoekt de server er zelf bij op Deezer, en anders bij MusicBrainz. Je hebt er geen account of sleutel voor nodig. Vindt hij niets, dan zie je een muzieknoot. Nieuwe nummers doen vanaf de volgende pauze mee.

| Later | Commando |
|---|---|
| Kijken welke hoezen gevonden worden | `sudo nowe-party-muziek --hoezen` |
| Nieuw ftp-wachtwoord | `sudo nowe-party-muziek --nieuw-wachtwoord` |
| Nieuwe koppellink, oude schermen eraf | `sudo nowe-party-muziek --nieuwe-link` |
| Ftp-server weghalen, muziek blijft staan | `sudo nowe-party-muziek --verwijder` |

### Het finalenummer

Zodra de winnaar bekend is, begint een slotshow van 31 seconden waarin vuurwerk, dansjes, lampen en camera precies op de maat lopen. Daarna gaan de gordijnen dicht, loopt alles naar zwart en zit je weer in de lobby met de vraag: nog een game, of game verlaten?

Het spel heeft daar een eigen nummer voor. Zet je in de muziekmap (zie hierboven) een bestand met de naam `finale.mp3`, dan speelt een gekoppeld scherm dat nummer. Het komt niet langs in de pauze. De show is met de hand op één nummer gezet: 90 tellen per minuut, 31 seconden lang, met de klappen op 9,7 en 20,4 seconden. Een nummer met een andere lengte wordt daarom overgeslagen. De tijden staan bovenin `js/host/slotshow.js`.

**Muziek bij het laden:** browsers houden geluid tegen tot je ergens klikt. Zet je in Chrome of Edge bij de site-instellingen Geluid op Toestaan, of installeer je het spel als app via het menu, dan begint de muziek meteen.

**Teken en Raad:** wie de minigame start, krijgt een woord en tekent dat op de telefoon. De rest ziet het live op het grote scherm en raadt mee in de chat. Wie het eerst raadt, wint en de tekenaar wordt tweede. Raadt niemand het, dan wint de tekenaar.

**Vakantietegels:** turkoois brengt je naar de strip van Chersonissos, oranje naar de villa in Orihuela. Je loopt met de joystick een rondje, pakt munten en stapt weer in de taxi. Dat kost iets meer tijd dan een gewone tegel en levert vaak ook wat meer op.

**Na de finale** zit iedereen weer in de lobby. Op je telefoon kies je voor jezelf: nog een game, of game verlaten. Op het grote scherm kies je voor de hele groep. Wie blijft kan zich eerst nog omkleden, en er kunnen anderen bij.

**Aan de beurt?** Kijk met de joystick eerst rond over het bord voor je gooit. Bij een splitsing zie je per route op welke tegel je landt. Wie wacht, kan zijn poppetje laten dansen op het grote scherm.

**Computerspelers** hebben drie niveaus: makkelijk, normaal en pittig. Je kiest het bij de spelregels.

De quiz heeft 12 onderwerpen met samen ruim 400 vragen. Gestelde vragen en teksten van Eppo worden in de browser van het grote scherm onthouden, zodat je niet steeds hetzelfde krijgt.

Het scherm blijft vanzelf aan zolang het spel open staat. In het menu zie je of dat lukt.

Na het eerste uitgespeelde potje kun je de uitleg vooraf overslaan, met de knop op het grote scherm of op de telefoon van de leider.

**Bij Douwe:** blackjack, slotmachine, kraslot, dobbelen, paardenrace, toto, roulette en rad van fortuin. Alles met nepmunten.

**Automatisch opslaan:** na elke worp bewaart het grote scherm de stand. Loopt er iets vast, dan spoelt het spel vanzelf terug naar de laatste worp. Dat kan ook zelf, met **Terug naar de laatste worp** in het menu. Is de pagina dicht of de computer uit geweest, dan staat er op het startscherm **Verder spelen**. Telefoons die nog open staan komen vanzelf terug op hun plek, andere scannen de code en kiezen wie ze waren. De stand staat in de browser van het grote scherm en blijft een dag bewaard.

Valt een telefoon weg, dan speelt de computer even voor die speler. Open de pagina opnieuw en je gaat verder waar je was.

Op het grote scherm: `F` volledig scherm, `M` geluid uit, spatie of Enter om een tekst door te klikken.

## Alles los testen

Met de testgame start je elk onderdeel los: alle minigames, de gokspellen, elke tegel, de quiz per onderwerp, de vakanties, de rampen, de kroon, de uitzending op tv en de finale. Zet hem aan op de server:

```bash
sudo bash /opt/nowe-party/bron/test.sh
```

Daarna heet hetzelfde commando `sudo nowe-party-test`. Op het startscherm staat nu een knop **Testgame**, en je krijgt een link die er meteen heen gaat. Doe mee met je telefoon, druk op "Ik ben klaar!" en het menu staat op je telefoon.

- Na elk onderdeel kom je terug in het menu. Halverwege stoppen kan ook: open het menu op het grote scherm en klik op **Terug naar het testmenu**.
- Bij Instellingen kies je het aantal computerspelers en hun niveau. Daar kun je ook de uitleg en de huldiging overslaan en elke minigame na 30 seconden laten stoppen.
- Na vier uur gaat de testgame vanzelf uit. Eerder uitzetten: `sudo nowe-party-test uit`. Langer aan: `sudo nowe-party-test 12` (uren).

## Aanpassen

| Wat | Waar |
| --- | --- |
| Quizvragen en onderwerpen | `data/vragen.json` (het eerste antwoord is steeds het goede) |
| Teksten van Eppo en Douwe | `js/host/teksten.js` |
| Spelregels en standaardwaarden | `js/host/regels.js` |
| Route en tegels van het bord | `js/host/bordplan.js` |
| Melodieën | `js/host/liedjes.js` |
| Arrangementen | `gereedschap/geluid/arrangementen.py` |
| Geluidsbestanden | `assets/geluid/` |
| Kleding, haar, objecten, dansjes | `js/gedeeld/onderdelen.js` |
| Woorden van het tekenspel | `js/host/minigames/woorden.js` |
| Namen op de winkels en kroegen | `js/host/wereld.js` en `js/host/sier.js` |
| Wegwijzers op het bord | `js/host/plaatsnamen.js` |
| Tijden voor de geschatte speelduur | `TIJD` in `js/host/regels.js` |
| Credits | onderaan `index.html` |
| Vakantietegels | `js/host/vakantie/` (`cherso.js` en `villa.js`), teksten in `js/host/teksten.js` |
| Nieuwe minigame | een klasse in `js/host/minigames/`, en een regel in `index.js` daar |

## Lokaal draaien

```bash
python3 server/nowe_party.py serveer --poort 8000 --adres 0.0.0.0 --statisch .
```

Open `http://localhost:8000`. De QR-code gebruikt dan het adres van je computer in je eigen netwerk. De knop Testgame staat er dan altijd bij.

## De verbinding

Telefoon en groot scherm praten over twee wegen tegelijk:

1. **Via de server** (WebSocket). Die is er altijd en regelt ook het meedoen.
2. **Rechtstreeks** (WebRTC), zodra telefoon en groot scherm elkaar in hetzelfde wifi-netwerk kunnen vinden. Een druk op de knop hoeft dan niet meer via internet heen en terug.

Lukt rechtstreeks niet, dan gaat alles via de server en merk je verder niets. Valt de server tijdens een potje weg, dan speelt wie rechtstreeks verbonden is gewoon door.

- Standen van de joystick en het vizier gaan zonder herhaling: alleen de nieuwste telt. Knoppen, antwoorden en schermen zijn genummerd en gaan over beide wegen; wat het eerst binnen is telt.
- Bij de quiz telt de tijd waarop je tikte, niet de tijd waarop je antwoord aankwam (hooguit een halve seconde verschil).
- Rechtstreeks verbinden werkt binnen het wifi-netwerk zonder instellingen. Voor telefoons op 4G of 5G helpt de server een handje op UDP-poort 3478. De installer zet die poort open, behalve achter Cloudflare.
- De code staat in `js/gedeeld/netwerk.js` (telefoon en scherm), `js/host/spelers.js` en `server/nowe_party.py`.

## Techniek

- HTML, CSS en JavaScript-modules. Het hele spel draait in de browser van het grote scherm.
- De bron staat in `paginas/`, `css/` en `js/`. Daarvan maakt `node gereedschap/bundel.mjs` de site die online gaat: `index.html`, `speel.html` en `lib/app/`. Die bestanden pas je dus niet met de hand aan. Eén keer vooraf: `cd gereedschap && npm install`.
- `server/nowe_party.py`: Python 3 zonder extra pakketten en zonder database. Geeft alleen berichten door tussen het grote scherm en de telefoons.
- Muziek en geluiden staan in `assets/geluid/`. Herkomst en naamsvermelding staan in [GELUID.md](GELUID.md). Lukt het laden niet, dan speelt een ingebouwde synthesizer.
- `lib/three.js` is three.js met alleen de onderdelen die het spel gebruikt en een paar aanpassingen voor snelle scènewissels. Opnieuw maken: `node gereedschap/three/bouw.mjs gereedschap`. Licenties staan in `lib/`.
- Tests: `python3 tests/test_server.py`, `node tests/test_netwerk.mjs` en `node gereedschap/bundel.mjs --kijk` (klopt de site nog met de bron?).

### Snel en soepel

- Alle namen in `lib/app/` bevatten een controlegetal. Een browser bewaart ze en haalt alleen na een update iets nieuws op.
- In de lobby laat het spel de shaders voor later alvast vertalen (`js/host/opwarmen.js`) en haalt het muziek, natuurkunde en quizvragen op.
- Losse stukken decor gaan samen in één tekenopdracht (`js/host/bundel.js`). Een poppetje is één geheel met gewrichten.
- Haalt een computer het niet, dan gaat het beeld omlaag, en later weer omhoog als er ruimte is. Elke scène onthoudt zijn eigen stand. De standen staan in `js/host/motor.js` (`TREDEN`), de keuze in `js/host/beeldkeuze.js`. Narekenen: `node tests/test_beeld.mjs`.
- Het spel herkent of de browser een losse of een ingebouwde videokaart gebruikt (`js/host/videokaart.js`). Bij een ingebouwde tekent het standaard hooguit in Full HD, bij een losse in de volle resolutie van het scherm.
- Zelf vergelijken: `?los` achter het adres tekent elk stuk decor apart, `?fouten` laat shaderfouten zien.
