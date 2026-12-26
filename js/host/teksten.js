// Alle teksten van Eppo en Douwe. Pas ze gerust aan: elke regel is een los tekstvak.
// [tekst, gebaar] mag ook. Gebaren Eppo: wijs, juich, schrik, schud. Gebaren Douwe: wijs, lach, boos, spreid.

export const INTRO_1 = [
  ['Moi! Ik ben Eppo Eierbal. Krokant van buiten, zacht van binnen. Net een echte Groninger, maar dan met ei.', 'juich'],
  ['Welkom bij NoWe Party! Het grootste feest tussen Roden en Zuidhorn. Nou ja, het enige feest. Maar toch.', 'wijs'],
];
export const INTRO_DOBBEL = ['Het is simpel. Je springt tegen de dobbelsteen en dan loop je. Lopen kennen we hier wel, want de bus rijdt niet.', 'wijs'];
export const INTRO_MUNT = ['Dit zijn munten. Die wil je hebben. Wie aan het eind de meeste punten heeft, wint. Op groen krijg je munten, op rood raak je ze kwijt. Net als bij de gemeente.', 'juich'];
export const INTRO_QUIZ = ['Blauw met een vraagteken is een quiz. Drie vragen, iedereen doet mee. Ik ben de quizmaster, want ik heb als enige een hoed.', 'wijs'];
export const INTRO_MINI = ['Paars is een minigame. Racen, vissen, voetballen, elkaar uit de ring beuken. Zaterdagavond in de Peperstraat dus. Is hij gespeeld, dan is de tegel op tot iemand een rondje afmaakt.', 'juich'];
export const INTRO_POWER = ['Roze is een powerup. Munten jatten, van plek ruilen, dubbel dobbelen. Mag allemaal, ik kijk de andere kant op.', 'wijs'];
export const INTRO_POMPE = ['En dan heb je nog die donkerblauwe, met dat boze hartje. Dat is geen hartje, dat is een pompeblêd. Kom daar maar niet te vaak op, want dan...', 'schud'];
export const INTRO_SPANNEND = [['Huh? Wat gebeurt daar? Het zal toch geen aardbeving zijn?', 'schrik'], ['Nee... dit is erger. Het komt uit het WESTEN.', 'schrik']];
export const INTRO_DOUWE = [
  ['HAHAHA! Goeie jûn, stelletje aardappelboeren!', 'lach'],
  ['Ik ben Douwe Rijtsma. Zakenman, weldoener en de trotse eigenaar van het grootste casino zonder vergunning van heel het Noorden.', 'spreid'],
  ['Noordenveld! Westerkwartier! Jullie dorpshuizen, jullie kantines, zelfs jullie bushokjes: ik zet ze allemaal vol met gokkasten!', 'wijs'],
  ['Kom op mijn pompeblêden staan en je speelt met mij. Ik kies je inzet, en het huis wint altijd. Nou ja, vaak. Mijn boekhouder zegt: soms.', 'lach'],
  ['Wij komen elkaar nog tegen. It giet oan!', 'lach'],
];
export const INTRO_2 = [
  ['Poeh. Is hij weg? Ik kreeg er bijna een zacht korstje van.', 'schrik'],
  ['Rustig maar, jongens. Een Fries is net als het weer op de Waddenzee: veel wind, en daarna gaat hij weer liggen.', 'wijs'],
  ['We laten ons niet kennen. Wie mag er beginnen? Springen tegen die dobbelsteen, hoogste worp gaat eerst!', 'juich'],
];
export const INTRO_KORT = [['Moi! Eppo Eierbal hier. Springen, lopen, munten pakken. Meeste punten wint.', 'juich'], ['Pas op voor de blauwe pompeblêden, want daar zit Douwe. Hoogste worp mag beginnen!', 'wijs']];

export const BEGINT = (n) => [
  `${n} mag beginnen! Niet zenuwachtig worden, er kijkt maar een half dorp mee.`, `${n} gooit het hoogst en gaat eerst. Kon minder!`, `De eer is aan ${n}. In Stad noemen ze dat geluk, hier noemen we dat talent.`,
  `${n} mag los! De rest mag alvast zenuwachtig worden.`,
  `Kijk eens aan, ${n} vooraan. Dat zag zelfs ik niet aankomen, en ik ben rond.`,
  `${n} begint. Rustig aan, dan breekt het korstje niet.`,
  `De dobbelsteen heeft gesproken: ${n} gaat eerst. In Assen hadden ze hier een commissie voor nodig.`,
  `Hoogste worp voor ${n}! Onthoud dit moment, het kan ook alleen maar minder worden.`,
  `${n} trapt af. Vlammen maar!`,
  `En daar is ${n} al. Altijd dezelfde, zeggen ze achterin.`,
];
export const HALVERWEGE = [
  'Wist je dat de Martinitoren vroeger recht stond? Toen kwam de gaswinning. Grapje. Of niet.',
  'Ik ben ooit in Friesland geweest. Mooie weg terug.',
  'In Groningen gaan de kroegen niet dicht. We weten ook niet waar het slot zit.',
  'Voel je dat? Nee? Dan was het dit keer een vrachtwagen.',
  'Een Fries, een Drent en een Groninger lopen een kroeg in. De Groninger betaalt. Daarom is het een mop.',
  'D’Olle Grieze ziet alles, hoor. Zelfs wat jij afgelopen Koningsnacht op de Vismarkt deed.',
  'Mijn neef is bitterbal in Amsterdam. Daar praten we niet over.',
  'Scheur in de muur? Wij noemen dat ventilatie.',
  'Ik ruik mosterd. Wie heeft er mosterd bij zich? Niet grappig, jongens.',
  'Weet je hoe je een Fries aan het lachen krijgt? Ik ook niet.',
  'Om vijf uur ’s nachts in de rij voor een eierbal: dat is geen honger, dat is cultuur.',
  'Op de Grote Markt waait het zo hard dat je kapsel in Assen aankomt.',
  'In Leek hebben ze een kasteeltje vol koetsen. Handig, want de bus was toch al laat.',
  'Peize was vroeger beroemd om de hop. Zonder Peize geen bier. Even een momentje stilte, graag.',
  'In Roden zeggen ze: doe maar gewoon. En daarna doen ze heel gek met de feestweek.',
  'Ik heb ooit een fiets gekocht in Peize. Hij rijdt nog steeds. Ik niet, want ik heb korte beentjes.',
  'Wist je dat Abel Tasman uit Lutjegast kwam? Die is zo ver mogelijk weggevaren als maar kon.',
  'Een Drent vroeg mij laatst de weg. Hij wist hem al, maar hij wilde even praten.',
  'Vroeger was alles beter. Behalve de frituur. Die is nu op zijn best.',
  'Ik wilde afvallen, maar toen viel mijn korstje eraf.',
  'De snelste weg van Zuidhorn naar Stad? Vroeg vertrekken.',
  'Hunebedden zijn eigenlijk oude Drentse bouwpakketten. Er bleef een steen over, dus toen zijn ze gestopt.',
  'Mijn moeder zei altijd: ga nooit met een frikandel in zee. Ze had gelijk, die drijven niet.',
  'Als het hier mistig is, zien we Friesland niet. Zo heeft elk weer zijn voordelen.',
  'In Marum kennen ze elkaar allemaal. Dat is gezellig, tot je een keer iets uithaalt.',
  'Ik ben niet dik, ik ben ruim gepaneerd.',
  'Er is een nieuwe rotonde. Iedereen is geweest om te kijken. Prachtig ding.',
  'Een echte Groninger zegt niet dat het lekker is. Die zegt: het gaat er wel in.',
  'Wat is het verschil tussen een pinda en een Fries? Een pinda kun je pellen.',
  'Ik heb een hekel aan zondag. Dan is de frituur dicht en heb ik niemand om mee te praten.',
  'Het waait hier nooit. De lucht heeft gewoon haast.',
  'Weet je wat ik zo mooi vind aan de Vismarkt? Er ligt altijd wel iets lekkers op de grond.',
  'Mijn opa was een scharrelei. Die had overal wel een kennis.',
  'De trein naar Leeuwarden heeft vertraging. Niemand klaagt.',
  'Ze zeggen dat geld niet gelukkig maakt. Die mensen hebben nog nooit een eierbal kunnen betalen op zaterdagnacht.',
  'In Norg hebben ze meer bomen dan mensen. De bomen praten ook meer.',
  'Ik deed ooit mee aan een schoonheidswedstrijd. Tweede plaats, achter een kroket. Doorgestoken kaart.',
  'Kijk eens om je heen. Eén van jullie gaat verliezen. Ik weet al wie, maar ik zeg niks.',
  'In de Poelestraat staan ze nu ook te springen, maar dan zonder dobbelsteen.',
  'Ik ken een boer in Grootegast die zijn koeien muziek laat horen. Ze geven nu slagroom.',
  'Wie het laatst lacht, heeft hem niet begrepen. Dat ben ik meestal zelf.',
  'Een goed begin is het halve werk. De andere helft is wachten op de bus.',
  'Bij ons thuis was het arm maar gezellig. We deelden één servetje.',
  'Een Fries kan niet verdwalen. Hij heeft gewoon altijd ergens anders gelijk.',
  'Ik heb een wekker, maar die gebruik ik niet. Ik word vanzelf warm.',
  'Kerst in het noorden is simpel: eten, zitten, eten, en dan nog even naar buiten kijken.',
  'Vorig jaar kreeg ik sokken. Ik heb geen voeten waar sokken op passen. Toch lief.',
  'Zeg nou zelf: dit bord is mooier dan de ringweg. En sneller klaar ook.',
  'Ik mag niet zeggen wie ik het leukst vind. Maar het is iemand met een mosterdvlek.',
  'Als je heel stil bent, hoor je Douwe zijn kleingeld tellen.',
  'In Drenthe gaan ze niet met de tijd mee. De tijd komt daar op de koffie.',
  'Sommige mensen hebben talent. De rest heeft een dobbelsteen.',
  'Ik heb een neefje in de muur zitten. Letterlijk. Vak zeven, warm houden graag.',
  'Weet je wat het geheim is van een goed feestje? Een tweede ronde snacks.',
  'Lopen is gezond, zeggen ze. Dat zeggen altijd mensen met een auto.',
  'Eén keer in de elf jaar vriest het hard genoeg. De rest van de tijd oefenen we met klagen.',
  'Ik was bijna een scotch egg geworden, maar mijn Engels was niet goed genoeg.',
  'Nietap en Leek liggen naast elkaar, maar toch in een andere provincie. Romantisch hè?',
];
export const LEEG = [
  'Niks aan de hand. Letterlijk.', 'Een rustig tegeltje. Net Niekerk op zondag.', 'Hier gebeurt niks. Kon minder!', 'Even op adem komen.', 'Mooi plekje. Niks te doen, maar mooi.',
  'Een neutraal tegeltje. Zwitserland, maar dan plat.',
  'Niks. Nada. Noppes. Neudel.',
  'Hier is het net zo druk als in de bieb op Koningsdag.',
  'Leeg vakje. Je kunt hier wel mooi even zitten.',
  'Dit is het vakje waar ik altijd mijn sleutels verlies.',
  'Geen munten, geen gevaar, geen drama. Heerlijk toch?',
  'Hier stond vroeger een bankje. Dat is ook weg.',
  'Een rustplek. De ANWB zou trots zijn.',
  'Tja. Ze kunnen niet allemaal raak zijn.',
  'Voel je dat? Dat is helemaal niets.',
  'Deze tegel is met vakantie.',
  'Dit vakje is nog in afwachting van een vergunning.',
];
export const AFGESNEDEN = (n) => [
  [`Ho ho, ${n}! Over de hangbrug, hè? Dat telt niet. Het is een marathon, geen sprint!`, 'boos'],
  [`${n}, ik heb je wel gezien hoor, daar op die brug. Eén munt straf, en nog een rondje.`, 'boos'],
  [`Afsnijden? In Noord-Drenthe? Nee ${n}, hier lopen we de hele route. Eén munt, alsjeblieft.`, 'boos'],
  [`Dat was snel, ${n}! Té snel. Dit rondje telt niet, en ik hou een munt in voor de moeite.`, 'wijs'],
  [`${n}, bij de Avondvierdaagse krijg je zo ook geen medaille. Volgende keer langs de Poelestraat.`, 'wijs'],
];
export const RONDJE = (n) => [
  `${n} is langs Start. Alsjeblieft, reiskostenvergoeding!`, `Rondje rond! ${n} krijgt munten van de gemeente. Snel aanpakken, voor ze zich bedenken.`,
  `${n} is het bord rond! Dat verdient een vergoeding en een schouderklopje. Het schouderklopje is op.`,
  `Daar is ${n} weer bij Start. Tien munten, en niet alles in één keer aan snacks uitgeven.`,
  `Langs Start! ${n} krijgt loon naar lopen.`,
  `${n} heeft een heel rondje gelopen. Dokter blij, portemonnee blij.`,
  `Salaris voor ${n}! Bruto is netto vandaag, dus geniet ervan.`,
  `Kijk, ${n} heeft de weg teruggevonden. Hier, tien munten voor de moeite.`,
  `Rondje vol! ${n} mag even bij de kassa langs.`,
  `${n} passeert Start. In Monopoly was je nu rijk geweest, hier krijg je tien.`,
];
export const QUIZ_BEGIN = [
  'Quiztijd! Pak die telefoon er maar bij, en nee, niet googelen. Ik zie alles.', 'Vraagteken! Dat betekent dat ik even slim mag doen.', 'Hersens aan, jongens. Als je ze meegenomen hebt.',
  'Vragenvuur! Wie het weet mag het zeggen, wie het niet weet mag gokken.',
  'Quiz! Eindelijk krijgt die ene die altijd alles beter weet zijn moment.',
  'Blauw vakje, dus het is tijd voor kennis. Of voor heel veel geluk.',
  'Drie vragen! Spieken bij de buurman mag, maar die weet het ook niet.',
  'Zet je denkpet op. Heb je die niet? Een theemuts werkt ook.',
  'Tijd om te laten zien wat je op school had moeten onthouden.',
  'Hier scheiden we de eierballen van de gehaktballen.',
  'Pak je telefoon! Voor een vraag dan hè, niet voor je appjes.',
];
export const QUIZ_EIND = [
  'Kijk aan, er zit toch nog wat in die koppen.', 'De een weet wat, de ander gokt wat. Net de gemeenteraad.', 'Goed gedaan! En wie niks had: meedoen is ook duur.',
  'Nou, daar moeten we het maar mee doen.',
  'Sommigen van jullie verrasten mij. Anderen precies niet.',
  'Knap hoor! Dat krijgen ze bij de provincie niet voor elkaar.',
  'Dat was slim. Of geluk. We vragen niet verder.',
  'Zo, dat waren de hersens. Die mogen nu weer uit.',
  'Ik heb antwoorden gezien waar ik een vlekje van kreeg.',
  'Weer wat geleerd. Morgen zijn we het vergeten, maar toch.',
];
export const MINI_OP = ['Deze minigame is al gespeeld. Hij komt terug zodra iemand een rondje afmaakt.', 'Hier was net nog feest. Nu liggen er alleen nog lege bekers.', 'Op is op! Na het eerstvolgende rondje staat hier weer een minigame.', 'De snackbar is even dicht. Zodra er iemand langs start komt, gaat de frituur weer aan.', 'Net te laat. Deze staat uit tot iemand het rondje vol maakt.', 'Hier valt niks meer te spelen, lutje kameraad. Effen wachten tot er eentje rond is.'];
export const MINI_BEGIN = [
  'Tijd voor een spelletje! Kies maar uit.', 'Minigame! Niet valsspelen, en als je het doet, doe het dan goed.', 'Paars tegeltje, dus nu wordt er gevochten. Sportief natuurlijk.',
  'Minigame! Mouwen omhoog, telefoon vast.',
  'Paars! Dat is de kleur van blauwe plekken en van plezier.',
  'Tijd om uit te zoeken wie hier de baas is. Ik in ieder geval niet.',
  'Kies wijs. Of kies waar je buurman slecht in is.',
  'Actie! Vingers losmaken, schouders eronder.',
  'Er staan munten op het spel, dus vriendschap telt even niet.',
  'Een spelletje! Wie verliest, haalt de snacks.',
  'Kom maar op. Ik houd de EHBO-doos wel vast.',
];
export const MINI_EIND = [
  'Wat een spektakel. Dit was beter dan de Zuidlaardermarkt.', 'Nou, daar praten ze in Marum volgend jaar nog over.', 'Kon minder! En dat is hier het grootste compliment.',
  'Poeh, ik werd al moe van het kijken.',
  'Dat was me een potje. Ik heb er kruimels van op mijn sjaal.',
  'Sportief hoor. Nou ja, bijna iedereen.',
  'Prachtig! Dit gaan we thuis navertellen, maar dan net iets mooier.',
  'Goed gespeeld! En de verliezer: iemand moet het doen.',
  'Dat was spannender dan de bingo in het dorpshuis.',
  'Netjes! Ik geef het een acht. De negen bewaar ik voor mezelf.',
];

export const DOUWE_KOMT = (n) => [
  `Kijk nou, ${n} staat op mijn pompeblêd. Wat ben ik toch een gastvrij man.`, `${n}! Precies op tijd voor een verkeerde beslissing.`, `Ruik je dat, ${n}? Dat is geld. Jouw geld.`, `Welkom in mijn kantoor, ${n}. Let niet op het onweer, dat zit bij de huur in.`, `Ah, ${n}. Ik had je portemonnee al verwacht.`,
  `${n}, jongen toch. Van alle tegels kies jij de mijne. Ik voel me gevleid.`,
  `Doe je jas uit, ${n}. En je horloge. En je munten.`,
  `Goeie, ${n}! Wat zie jij er gelukkig uit. Dat lossen we op.`,
  `Wel, wel, wel. ${n}. Mijn favoriete geldautomaat.`,
  `${n}! Ik rook je portemonnee al vanaf de Afsluitdijk.`,
  `Stil maar, ${n}. Het doet maar even pijn. Daarna doet het lang pijn.`,
];
export const DOUWE_INZET = (n, alles) => (alles ? [`${n} munten. Dat is alles wat je hebt? Zielig. Ik neem het.`] : [`Je inzet is ${n} munten. Nee, daar valt niet over te praten.`, `${n} munten op tafel. Ik ben de beroerdste niet, het had meer kunnen zijn.`, `Ik zie dat je ${n} munten over hebt. Had je, bedoel ik.`]);
export const DOUWE_BLUT = ['Je hebt niks? Helemaal niks? Goed, ik schiet je 5 munten voor. Verlies je, dan staan we quitte. Zo ben ik.', 'Platzak? Dan ben je bij mij aan het goede adres. Hier, 5 munten van Ome Douwe. Verlies je ze, dan zeur ik er niet over.', 'Geen munt op zak en toch op mijn pompeblêd. Brutaal! Ik leg 5 munten voor je neer, daar ben ik een Fries voor.'];
export const DOUWE_KIES = [
  'Kies maar. Ze zijn allemaal even eerlijk.', 'Vier spellen, vier manieren om te verliezen.', 'Zeg het maar. De tijd is geld, en het geld is van mij.',
  'Kies met je hart. Je hoofd heb je blijkbaar thuisgelaten.',
  'Vier kansen. Of nou ja, kansen is een groot woord.',
  'Neem je tijd. Mijn klok loopt per minuut.',
  'Alles is hier eerlijk, behalve de prijzen, de regels en ik.',
];
export const DOUWE_VERLIEST = [
  ['WAT?! Dat kan niet! Wie heeft die machine afgesteld?!', 'boos'], ['Jij hebt valsgespeeld. Ik weet het, want ik speelde ook vals.', 'boos'], ['Neem je munten en verdwijn. Ik ga even huilen in mijn suikerbrood.', 'boos'], ['Dit gaat van de bonus van mijn boekhouder af!', 'boos'], ['Geluk! Puur geluk! Bij ons in Drachten was dit nooit gebeurd!', 'boos'],
  ['Dit is een vergissing. Ik bel mijn moeder!', 'boos'],
  ['Nee! Dat waren de munten voor mijn nieuwe boot!', 'boos'],
  ['Ik wil een hertelling. En een knuffel. Maar vooral een hertelling.', 'boos'],
  ['Potverdikkeme! Wie heeft er aan mijn dobbelstenen gezeten?!', 'boos'],
  ['Jij komt er hier niet meer in. Nou ja, tot de volgende keer.', 'boos'],
];
export const DOUWE_WINT = [
  ['HAHAHA! Bedankt voor je bijdrage aan mijn zwembad.', 'lach'], ['Ach, wat sneu. Zal ik een zakdoek pakken? Dat is dan 3 munten.', 'lach'], ['Het huis wint. Het huis is van mij. Dus ik win. Mooi hè, wiskunde?', 'lach'], ['Niet huilen op mijn pompeblêd, dat geeft vlekken.', 'lach'], ['Volgende keer beter. Voor mij dan.', 'lach'],
  ['Zo makkelijk heb ik ze graag. Tot gauw!', 'lach'],
  ['Ching ching! Dat is het mooiste geluid van Friesland.', 'lach'],
  ['Bedankt! Ik zal aan je denken als ik in mijn bubbelbad zit.', 'lach'],
  ['Je was dichtbij. Niet echt, maar dat klinkt aardiger.', 'lach'],
  ['Ik zeg altijd: geld moet rollen. Mijn kant op.', 'lach'],
];
export const DOUWE_GELIJK = [['Gelijkspel? Dat bestaat bij mij niet. Goed, hou je munten dan maar.', 'boos'], ['Precies gelijk? Dan heeft niemand gewonnen. Dat voelt voor mij als verlies.', 'boos'], ['Bah, gelijk. Zonde van mijn stroomrekening. Pak je munten en wegwezen.', 'boos']];

// Per ramp een paar varianten. Bij een beving horen steeds twee regels: tijdens het schudden en erna.
export const RAMP_BEVING = [
  [['Ho! Voelen jullie dat? Alle tegels liggen door elkaar!', 'schrik'], ['Schadeformulier invullen, tien jaar wachten, en dan krijg je een brief.', 'schud']],
  [['Vasthouden! De grond doet weer eigenwijs!', 'schrik'], ['Zo. Een paar tegels zijn verhuisd. De koffie is gelukkig blijven staan.', 'wijs']],
  [['Rommelt mijn maag nou, of rommelt het hele bord?', 'schrik'], ['Het was het bord. Kijk goed waar je loopt, want niks ligt meer waar het lag.', 'wijs']],
  [['Huuuh! Alles trilt! Zelfs mijn ei!', 'schrik'], ['Klaar. Sommige tegels zijn van plek gewisseld. Gratis verbouwing, noemen ze dat.', 'schud']],
];
export const RAMP_HAPPY = [
  ['Happy hour! De hele volgende ronde zijn groene tegels dubbel zoveel waard!', 'juich'], ['De baas is even weg, dus het is happy hour! Groen telt de hele ronde dubbel!', 'juich'],
  ['Trek je beste schoenen aan: deze ronde leveren groene tegels dubbel op!', 'juich'], ['Bel de bank maar! Happy hour, en groen is een ronde lang dubbel zoveel waard!', 'juich'],
];
export const RAMP_STORM = [
  ['Windkracht tien! De munten waaien zo uit je zak, van de rijkste naar de armste.', 'schrik'], ['Hou je pet vast! Deze wind pakt bij wie veel heeft en geeft aan wie weinig heeft.', 'schrik'],
  ['Daar gaat het tentdoek! En de munten van de koploper vliegen er achteraan.', 'schrik'], ['Een storm uit het westen. Natuurlijk uit het westen. Koploper, hou je portemonnee dicht!', 'schrik'],
];
export const RAMP_PAKKET = [
  ['Er is een kerstpakket bezorgd voor wie er het slechtst voor staat. Geen dank.', 'juich'], ['Ding dong! Een pakketje voor de laatste plaats. Bij de buren afgegeven, maar toch.', 'juich'],
  ['De Kerstman heeft een zwak voor wie achteraan staat. Kijk maar eens onder de boom.', 'juich'], ['Een kerstpakket! Geen vieze thee dit jaar, gewoon munten. Voor wie ze het hardst nodig heeft.', 'juich'],
];
export const RAMP_SNACKKAR = [
  ['De snackkar rijdt langs! Rondje van de zaak: iedereen 3 munten.', 'juich'], ['Ruik je dat? De snackkar! Iedereen krijgt 3 munten wisselgeld.', 'juich'],
  ['Mijn oom rijdt voorbij met de frietwagen. Hij trakteert: 3 munten voor iedereen!', 'juich'], ['Toeter toeter! De snackkar deelt uit. Allemaal 3 munten, en niet dringen.', 'juich'],
];
export const FINALE = [
  [['Dames en heren, jongens en meisjes, schapen en koeien: het zit erop!', 'juich'], ['We gaan de munten tellen. En dat doe ik zelf, want de gemeente doet er zes weken over.', 'wijs']],
  [['Stop! Handen van de dobbelsteen! Dit was het.', 'juich'], ['Even tellen. Ik heb geen vingers, dus dit kan spannend worden.', 'wijs']],
  [['Klaar! Einde! Uit! De lichten mogen aan en de jassen mogen nog even blijven hangen.', 'juich'], ['Eerst de uitslag. Daarna pas ruzie maken.', 'wijs']],
  [['Wat een pot! Zelfs de toren staat er scheef van.', 'juich'], ['Zitten jullie goed? Dan gaan we kijken wie er straks de hele avond over gaat opscheppen.', 'wijs']],
];
export const FINALE_BONUS = [['Maar eerst de Gouden Eierballen! Elke Gouden Eierbal is 10 punten waard.', 'juich'], ['Wacht, niet te vroeg juichen. Eerst de Gouden Eierballen: 10 punten per stuk!', 'juich'], ['Nu het moment waarop de verkeerde opeens wint: de Gouden Eierballen! 10 punten elk.', 'juich']];
export const BONUS = {
  minigames: ['de Gouden Eierbal voor de meeste gewonnen minigames', 'Minigamekanon'], quizgoed: ['de Gouden Eierbal voor de meeste goede quizantwoorden', 'Wijsneus'], gokken: ['de Gouden Eierbal voor de meeste bezoekjes aan Douwe', 'Stamgast van Douwe'],
  stappen: ['de Gouden Eierbal voor de meeste stappen', 'Avondvierdaagse'], verloren: ['de Gouden Eierbal voor de meeste verloren munten', 'Bodemloze put'],
};
export const FINALE_SLOT = (n) => [`Drie keer hoera voor ${n}! De volgende ronde eierballen is voor jouw rekening.`, `Applaus voor ${n}! Morgen op de voorpagina, of in ieder geval in de buurtapp.`, `${n} mag een week lang de baas spelen. Daarna doen we weer normaal.`, `Gefeliciteerd ${n}! En de rest: revanche kan meteen, de dobbelsteen is nog warm.`];
export const LAATSTE = (n) => [[`${n} heeft alle rondjes gelopen! We maken deze ronde nog af, en dan is het klaar.`, 'juich'], [`Kijk nou, ${n} is er al! Deze ronde nog, en dan gaan we tellen.`, 'juich'], [`${n} luidt de bel! Iedereen die nog moet, mag nog één keer. Daarna is het over.`, 'juich'], [`De finish is van ${n}! Nog even de ronde afmaken en dan weten we wie er wint.`, 'juich']];
export const QUIZ_ONDERWERP = (o, t) => [`${o}! Drie vragen, ${t} seconden per vraag. Komt ie!`, `${o} dus. Dapper! Drie vragen, steeds ${t} seconden de tijd.`, `Aha, ${o}! Daar weet ik alles van. Jullie krijgen ${t} seconden per vraag.`, `${o}, daar gaan we. Snel zijn loont, maar je hebt ${t} seconden.`, `Drie vragen over ${o}. ${t} seconden de tijd, en geen gemopper achteraf.`];

// ---------------------------------------------------------------- het beeld van Ot en Sien in Zombies in Roden: elke ronde één opmerking
export const OT_EN_SIEN = {
  vast: ['Kijk Sien, visite!', 'Ot, die meneer mist een arm.', 'Die is dik, Sien. Die lust graag eierballen.', 'Moeder zei: niet met vreemden praten.', 'Zo druk is het hier anders alleen met de Rodermarkt.'],
  los: ['Ik ben niet bang. Ik ben van steen.', 'Ot, doe jij de deur even dicht?', 'In Peize hebben ze hier geen last van.', 'Ren maar, hoor! Wij blijven wel staan.', 'Sien, niet kijken.', 'Die komt vast uit Leek.'],
};
// ---------------------------------------------------------------- de vakantie-eilanden
export const INTRO_VAKANTIE = ['En dan heb je nog twee vakantietegels. Turkoois is Chersonissos, oranje is onze villa in Orihuela. Rondje lopen, munten pakken, en op tijd terug bij de taxi.', 'juich'];
export const CHERSO = {
  WELKOM: [['Welkom in Chersonissos, {naam}! Ik ben je reisleider. Ik ken hier alles, behalve de weg.', 'Loop de strip af, pak de munten en stap daarna in de taxi. En zet nergens je handtekening onder.'], ['Kalispera {naam}! Eén avondje maar, zeiden ze. Dat was in 2019.', 'Eén rondje over de strip en de boulevard. De taxi wacht. Jouw lever niet.'], ['Ruik je dat? Zee, zonnebrand en frituur. Net thuis, maar dan met zon.', 'Munten pakken en terug naar de taxi. Kijk uit voor scooters, die hebben geen remmen.']],
  PROPPER: ['Gratis shotje! Eentje maar!', "Kom binnen, de eerste is gratis! De tweede ook, maar dat zeg ik pas binnen.", 'Moi! Uit het noorden? Dan heb je dorst!'],
  HENNA: ['Zeg eens eerlijk... staat er iets op mijn voorhoofd?', 'Waarom noemt iedereen mij Sjaak? Ik heet Jeroen!', 'Ze zeiden dat het er na twee dagen af ging. Dit is week drie.'],
  DANS: ['Dit is mijn nummer!', 'Ik ga zo naar huis. Dat zei ik gisteren ook.', 'Draai jij ook wat van thuis?'],
  BANK: ['Vijf minuutjes nog...', 'Is dit al het hotel?', 'Ik wacht hier op de bus van gisteren.'],
  MOEDER: ['Ja mam, ik heb me ingesmeerd. Nee mam, het is hier nacht.', 'Nee mam, ik eet ook groente. Er zit sla op de gyros.', 'Rustig hoor mam, we liggen er elke dag om tien uur in. In de ochtend.'],
  SCOOTER: ['Rechts heeft voorrang! Of links!', 'Ik heb hem net een uur!', 'Sorry! Waar zit de rem?'],
  STAVROS: ['Jij ziet er dronken genoeg uit, vriend. Henna op je voorhoofd? Tepelpiercing? Vandaag twee halen, één spijt.', 'Pas op, hè. Morgen word je wakker en dan heb je een tepelpiercing. Of je naam op je voorhoofd, voor als je hem vergeet.', 'Mijn vriend! Je moeder zei: laat niks zetten als je gedronken hebt. Maar jouw moeder is hier niet.'],
  NA_HENNA: ['Prachtig! Gaat er zo weer af. Bij de volgende verhuizing.', 'Klaar! Niet krabben, niet wassen, niet aan je moeder laten zien.', 'Heel stijlvol. Je paspoort klopt nu alleen niet meer.'],
  NA_PIERCING: ['Flauwgevallen? Dat doen ze allemaal. Bij het vliegveld gaat straks alles piepen.', 'Zo, die zitten. Twee weken niet zwemmen. O, jullie zijn op strandvakantie?', 'Kijk eens hoe mooi. En nu nooit meer een trui aan zonder te huilen.'],
  NA_NEE: ['Verstandig. Saai, maar verstandig.', 'Jij komt later wel terug. Ze komen altijd terug. Rond een uur of vier.', 'Dan niet. Ik schrijf je op voor morgen.'],
};
export const VILLA = {
  WELKOM: [['Hola {naam}! Welkom aan de Calle Navia in Orihuela. Negen man, één zwembad, twee badkamers. Reken maar uit.', 'Loop een rondje om het zwembad en kom terug naar de taxi. Blijf je te lang hangen, dan moet je mee naar de watervallen.'], ['Bienvenido {naam}! Het is 38 graden en iemand heeft de airco op 16 gezet.', 'Pak de munten, zeg even hoi, en wegwezen. Want straks begint er weer eentje over die watervallen.'], ['Calle Navia, daar is de villa! De blauwe auto is van ons, de grijze ook. De krassen waren er al.', 'Rondje lopen en op tijd terug. Anders zit je zo twee uur achterin naar de watervallen.']],
  ROOD: ['Ik ben niet verbrand. Dit is mijn basis.', 'Factor 50? Nee joh, ik word altijd eerst rood en dan... nog roder.', 'Kun jij mijn rug even doen? AU! AU! AU!', 'Ik lig hier pas een uurtje. Gisteren begonnen.'],
  DOBBER: ['Ik kom er pas uit als het eten klaar is.', 'Is het al dinsdag?', 'Water is perfect. Niet vragen waarom het hier zo warm is.'],
  FLAMINGO: ['Hij heet Gerrit. Hij is van mij.', 'Wie aan mijn flamingo komt, krijgt ruzie.', 'Kun je mijn drankje aangeven? Nee, dat andere.'],
  TAFEL: ['Zeg, wie heeft er zin in een uitje? Iets met watervallen?', 'Om negen uur vertrekken we naar de watervallen. Oké, elf uur. Eén uur dan.', 'Wie rijdt de blauwe? Want de grijze heeft geen benzine meer.'],
  BBQ: ['Worst is klaar over tien minuten. Dat zei ik een uur geleden ook.', 'Van buiten zwart, van binnen bevroren. Klassieker.', 'Wie wilde er vegetarisch? Hier, brood.'],
  DANS: ['De buren hebben nog niet geklaagd! Vandaag!', 'Harder kan hij niet. Ik heb het geprobeerd.', 'Dit liedje staat al sinds zaterdag op.'],
  WATERVAL: [['Ah, {naam} is er nog! Mooi, dan zijn we compleet. Iedereen instappen, we gaan naar de watervallen!', 'Twee uur rijden, geen airco, en het water is acht graden. Dat wordt lachen.'], ['Wie te lang blijft, gaat mee! {naam}, jij zit in het midden. Achterin. Tussen de koelbox en Rick.', 'O ja, en jij betaalt de benzine.'], ['Stop! Niemand gaat naar huis. Vandaag staat er WATERVALLEN op de planning.', '{naam}, handdoek mee. En iets voor wagenziekte.']],
};

// ---------------------------------------------------------------- willekeurig kiezen zonder herhaling
// Onthoudt per lijst wat er het laatst gezegd is, ook na afloop van een potje, zodat je pas weer hetzelfde hoort als bijna alles geweest is.
const ALLES = { BEGINT, HALVERWEGE, LEEG, RONDJE, AFGESNEDEN, LAATSTE, QUIZ_BEGIN, QUIZ_EIND, QUIZ_ONDERWERP, MINI_BEGIN, MINI_OP, MINI_EIND, DOUWE_KOMT, DOUWE_INZET, DOUWE_KIES, DOUWE_BLUT, DOUWE_GELIJK, DOUWE_VERLIEST, DOUWE_WINT, RAMP_BEVING, RAMP_HAPPY, RAMP_STORM, RAMP_PAKKET, RAMP_SNACKKAR, FINALE, FINALE_BONUS, FINALE_SLOT };
let gezegd = null;
export function trek(naam, ...wat) {
  if (!gezegd) { try { gezegd = JSON.parse(localStorage.getItem('nowe-teksten')) || {}; } catch { gezegd = {}; } if (typeof gezegd !== 'object') gezegd = {}; }
  const bron = ALLES[naam], l = typeof bron === 'function' ? bron(...wat) : bron, oud = (Array.isArray(gezegd[naam]) ? gezegd[naam] : []).filter((i) => i < l.length), kan = l.map((_, i) => i).filter((i) => !oud.includes(i)), i = (kan.length ? kan : [0])[Math.floor(Math.random() * Math.max(1, kan.length))];
  oud.push(i); while (oud.length > Math.floor(l.length * 0.8)) oud.shift(); gezegd[naam] = oud; try { localStorage.setItem('nowe-teksten', JSON.stringify(gezegd)); } catch { /* mag */ } return l[i];
}
