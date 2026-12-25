// Overzicht van alle minigames. Een nieuwe toevoegen? Maak een klasse zoals de andere en zet hem hier in de lijst.
import { Race } from './race.js';
import { Ballon } from './ballon.js';
import { Ring } from './ring.js';
import { Vissen } from './vissen.js';
import { Voetbal } from './voetbal.js';
import { Western } from './western.js';
import { Skeeball } from './skeeball.js';
import { Springen } from './springen.js';
import { Teken } from './teken.js';
import { Sneeuwballen } from './sneeuwballen.js';
import { Bowlen } from './bowlen.js';
import { Spleef } from './spleef.js';
import { Zombies } from './zombie.js';
import { Slinger } from './slinger.js';
import { Schans } from './schans.js';
import { Moi } from './moi.js';
import { Oliebol } from './oliebol.js';
import { Golf } from './golf.js';

export const MINIGAMES = [
  { id: 'race', naam: 'Glibberrace', kort: 'Racen over een besneeuwde baan', min: 2, max: 12, muziek: 'race', sfeer: 'race', Spel: Race, start: 'Gas!', eigenTijd: 120, stappen: [['hendel', 'Wijs met de joystick waar je heen wilt.'], ['powerup', 'Met de turboknop ga je even keihard. Dozen geven een nieuwe turbo.'], ['start', 'Drie rondes. Wie het eerst onder de finishboog door is, wint.']] },
  { id: 'ballon', naam: 'Ballonnen prikken', kort: 'Prik de meeste ballonnen lek', min: 2, max: 12, muziek: 'kermis', Spel: Ballon, stappen: [['hendel', 'Loop met je prikhoed onder de ballonnen.'], ['omhoog', 'Spring voor de hoge ballonnen.'], ['ballon', 'Goud is 5 punten. Blauw is van Douwe en kost je 3 punten.']] },
  { id: 'ring', naam: 'De Ring', kort: 'Beuk de anderen van het platform', min: 2, max: 12, muziek: 'strijd', sfeer: 'stadion', Spel: Ring, start: 'Beuken!', stappen: [['hendel', 'Loop en mik met de joystick.'], ['beuk', 'Ram op de knop om iemand weg te beuken.'], ['ring', 'Je hebt 3 levens, en de ring wordt steeds kleiner.']] },
  { id: 'vissen', naam: 'Vissen', kort: '2 tegen 2: schipper en visser', min: 4, max: 4, muziek: 'vissen', sfeer: 'water', Spel: Vissen, start: 'Hengels uit!', stappen: [['hendel', 'De schipper vaart naar links en rechts.'], ['hengel', 'De visser houdt de knop vast om te zakken en laat los om op te halen.'], ['vissen', 'Snoek (5) en goudvis (6) leveren het meeste op. Pas op voor kwallen en laarzen. Halverwege wissel je!']] },
  { id: 'voetbal', naam: 'Kopbal', kort: '1 tegen 1 voetbal', min: 2, max: 2, muziek: 'voetbal', sfeer: 'stadion', Spel: Voetbal, start: 'Aftrap!', stappen: [['hendel', 'Loop naar links en rechts.'], ['omhoog', 'Spring en kop de bal in het doel.'], ['trap', 'Schiet als de bal voor je voeten ligt. Eerste bij 5 goals wint.']] },
  { id: 'western', naam: 'Wild West Drenthe', kort: 'Schiet op alles wat beweegt', min: 2, max: 6, muziek: 'western', sfeer: 'wind', Spel: Western, start: 'Trekken!', tijd: 120, stappen: [['schieten', 'Sleep over je scherm om te richten en druk op Vuur.'], ['western', 'Vliegende doelen en Douwes leveren het meeste op.'], ['minmunt', 'Raak je Eppo, dan gaan er 20 punten af.']] },
  { id: 'skeeball', naam: 'Skeeball', kort: 'Rol de bal in de hoogste ring', min: 2, max: 6, muziek: 'bowl', Spel: Skeeball, start: 'Rollen!', tijd: 120, stappen: [['omhoog', 'Veeg de bal omhoog over je scherm.'], ['skeeball', 'Niet te zacht en niet te hard: het midden is 50 punten.'], ['ster', 'De kleine gaten bovenin zijn 100 punten. Je hebt 10 ballen.']] },
  { id: 'spring', naam: 'Hopsakee!', kort: 'Spring over ballen, bomen en vuurpijlen', min: 2, max: 12, muziek: 'spring', sfeer: 'stadion', Spel: Springen, start: 'Springen!', stappen: [['spring', 'Van de helling komt van alles op je af.'], ['omhoog', 'Druk op Spring als het bijna bij je voeten is.'], ['kroon', 'Je hebt 3 levens en het gaat steeds sneller. De laatste wint.']] },
  { id: 'teken', naam: 'Teken en Raad', kort: 'Eén tekent, de rest raadt', min: 2, max: 12, muziek: 'teken', Spel: Teken, start: 'Tekenen!', eigenTijd: 180, stappen: [['teken', 'Eén speler tekent iets op de telefoon.'], ['chat', 'De rest typt in de chat wat het is.'], ['kroon', 'Wie het als eerste raadt, wint. Raadt niemand het, dan wint de tekenaar.']] },
  { id: 'sneeuwbal', naam: 'Sneeuwballengevecht', kort: 'Bekogel de rest, wie blijft over?', min: 2, max: 12, muziek: 'sneeuw', sfeer: 'wind', Spel: Sneeuwballen, start: 'Gooien!', stappen: [['hendel', 'Loop en mik met de joystick. Je gooit de kant op die je kijkt.'], ['sneeuwbal', 'Gooi! Je hebt 3 ballen. Sta even stil, dan rol je sneller nieuwe.'], ['kroon', 'Je hebt 3 levens. Schuil achter de sneeuwmuren, maar die gaan ook stuk.']] },
  { id: 'bowlen', naam: 'Bowlen', kort: 'Twee worpen, strike is een extra worp', min: 2, max: 6, muziek: 'bowlen', Spel: Bowlen, start: 'Rollen!', eigenTijd: 90, stappen: [['omhoog', 'Veeg de bal omhoog over je scherm. De richting telt!'], ['bowlen', 'Je gooit twee keer op tien kegels.'], ['ster', 'Alles in één worp om? Dan krijg je een extra worp.']] },
  { id: 'spleef', naam: 'Spleef', kort: 'Hak de grond onder de rest weg', min: 2, max: 12, muziek: 'spleef', Spel: Spleef, start: 'Hakken!', eigenTijd: 100, stappen: [['hendel', 'Loop met de joystick. Het gekleurde blok hak je weg.'], ['spleef', 'Hak de sneeuw onder de anderen weg. Een rood blok valt zo naar beneden!'], ['kroon', 'Je hebt 3 levens. Blijf niet stilstaan, want dan smelt je blok.']] },
  { id: 'zombie', naam: 'Zombies in Roden', kort: 'Houd de horde tegen', min: 2, max: 12, muziek: 'zombie', Spel: Zombies, start: 'Overleef!', eigenTijd: 110, stappen: [['hendel', 'Links loop je, rechts richt je. Zolang je richt, schiet je.'], ['zombie', 'Punten voor elke zombie en voor stenen die je opraapt. Pak kisten voor betere wapens!'], ['kroon', 'Je hebt 3 levens en een bom voor als het te druk wordt.']] },
  { id: 'slinger', naam: 'Slingeraap', kort: 'Slinger aan het touw en vlieg het verst', min: 2, max: 12, muziek: 'slinger', sfeer: 'wind', Spel: Slinger, start: 'Slingeren!', eigenTijd: 90, stappen: [['hendel', 'Duw met de joystick mee met de slinger. Zo ga je steeds hoger.'], ['omhoog', 'Laat los als je naar voren omhoog zwaait. In de lucht kun je fladderen!'], ['slinger', 'Drie keer slingeren, je verste vlucht telt. Landen op een schaap? Dan stuiter je door!']] },
  { id: 'schans', naam: 'Skischans', kort: 'Spring het verst van de VAM-berg', min: 2, max: 12, muziek: 'schans', sfeer: 'wind', Spel: Schans, start: 'Van de berg af!', eigenTijd: 90, stappen: [['schans', 'Houd de knop vast om te hurken. Laat los op het groene vlak, vlak voor de rand.'], ['hendel', 'In de lucht blijf je recht met de joystick. Scheef hangen kost meters.'], ['ster', 'Druk vlak voor de landing nog een keer: 5 meter extra. Drie sprongen, de verste telt.']] },
  { id: 'moi', naam: 'MOI!', kort: 'Snel kaarten in het bruine café', min: 2, max: 12, muziek: 'moi', sfeer: null, Spel: Moi, start: 'Kaarten maar!', eigenTijd: 120, stappen: [['moi', 'Leg een kaart met hetzelfde plaatje of hetzelfde aantal. Kan dat niet? Dan pak je er een.'], ['ertussen', 'Heb je precies dezelfde kaart? Gooi hem ertussen, ook als je niet aan de beurt bent!'], ['kroon', 'Nog één kaart over? Druk op MOI!, anders pak je er twee. Wie het eerst alles kwijt is wint.']] },
  { id: 'oliebol', naam: 'Oliebolbommen', kort: 'Knallen op de Grote Markt', min: 2, max: 12, muziek: 'oliebol', sfeer: 'stadion', Spel: Oliebol, start: 'Bakken maar!', eigenTijd: 90, stappen: [['hendel', 'Loop door het doolhof op de Grote Markt.'], ['oliebol', 'Leg een explosieve oliebol en ren weg. Zo ruim je kratten op, en elkaar!'], ['powerup', 'In de kratten zitten extra’s. Wie als laatste overblijft, wint. Je hebt 2 levens.']] },
  { id: 'golf', naam: 'Neongolf', kort: 'Glow in the dark, één gekke hole', min: 2, max: 12, muziek: 'golf', sfeer: null, Spel: Golf, start: 'Slaan maar!', eigenTijd: 120, stappen: [['golf', 'Draai op je telefoon de pijl in de goede richting en zet hem vast.'], ['trap', 'Schuif daarna de kracht omhoog en sla. Iedereen speelt tegelijk!'], ['kroon', 'De minste slagen wint. Valt je bal van de baan? Dan krijg je een strafslag.']] },
  { id: 'quiz', naam: 'Quiz', kort: 'Drie vragen, iedereen doet mee', min: 1, max: 12, stappen: [] },
];
