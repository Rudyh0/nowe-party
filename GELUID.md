# Herkomst van muziek en geluid

Alles in `assets/geluid/` is voor dit spel samengesteld uit de bronnen hieronder. Opnames zijn ingekort, gestapeld, verstemd en van galm voorzien.

## Verplichte naamsvermelding

**Oculus Audio Pack 01** van Oculus VR, LLC, licentie [Creative Commons Naamsvermelding 4.0](https://creativecommons.org/licenses/by/4.0/).
Bron: https://developers.meta.com/vr/downloads/package/oculus-audio-pack-1/
Gebruikt voor onder andere voetstappen, klappen, de lach van Douwe, het hinniken en het casinogeroezemoes. De opnames zijn bewerkt.

## Muziek

- *Jingle Bells* (1857), *Deck the Halls* en *We Wish You a Merry Christmas* zijn rechtenvrije melodieën. Alle andere melodieën en alle arrangementen zijn voor dit spel geschreven.
- Gespeeld door [FluidSynth](https://www.fluidsynth.org/) met de klanken van FluidR3 GM van Frank Wen (MIT-licentie).

- Het nummer van de slotshow (`muz_slot.mp3`) is voor dit spel geschreven en gemaakt met `gereedschap/geluid/slotnummer.py`.
- De jingle *Pom* voor Van Slooten Tweewielers (`reclame.mp3`) is van Rudy, gemaakt met Suno.

## Vrij van rechten (CC0)

Vermelding is niet verplicht, wel verdiend:

- Free Firearm Sound Library van Ben Jaszczak en anderen (via github.com/buddingmonkey/FreeFirearmsSFXLibrary): de echte schoten in Wild West Drenthe
- Kenney (kenney.nl): Casino Audio, RPG Audio, Impact Sounds, Interface Sounds
- rubberduck (opengameart.org) en andere makers uit de CC0-verzameling van lavender.pet
- SoundKit van Soundza, sfx-kit van Wyzowl en plinkfx van Maximilian Feix

Losse opnames van Freesound, via het CC0-deel van ESC-50:

- "wind3.wav" door eliasheuninck, http://www.freesound.org/people/eliasheuninck/sounds/29532/
- "chichibu.wav" door Heigh-hoo, http://www.freesound.org/people/Heigh-hoo/sounds/88409/
- "Fireworks - explode and fizz.wav" door soundmary, http://www.freesound.org/people/soundmary/sounds/117615/
- "car-horn.wav" door krissyeliot, http://www.freesound.org/people/krissyeliot/sounds/125520/
- "horn.wav" door guitarguy1985, http://www.freesound.org/people/guitarguy1985/sounds/54086/
- "winter wind 01a.aiff" door klangfabrik, http://www.freesound.org/people/klangfabrik/sounds/117504/
- "Cow mooing in south of France (Limousin)" door felix.blume, http://www.freesound.org/people/felix.blume/sounds/163727/
- "one bark of a poodle dog" door fabiopx, http://www.freesound.org/people/fabiopx/sounds/170015/
- "20120720Thunder.wav" door daveincamas, http://www.freesound.org/people/daveincamas/sounds/161519/
- "Fast food soda with ice, sip slurp straw.wav" door MentalSanityOff, http://www.freesound.org/people/MentalSanityOff/sounds/188191/
- "roaring wind.aiff" door klangfabrik, http://www.freesound.org/people/klangfabrik/sounds/117773/
- "Lightening.wav" door chrscrwfrd18, http://www.freesound.org/people/chrscrwfrd18/sounds/156999/
- "Church Clock Strikes 12.wav" door JarredGibb, http://www.freesound.org/people/JarredGibb/sounds/219044/
- "cheering and clapping crowd 2" door AlaskaRobotics, http://www.freesound.org/people/AlaskaRobotics/sounds/221567/
- "cheering and clapping crowd 1" door AlaskaRobotics, http://www.freesound.org/people/AlaskaRobotics/sounds/221568/
- "sip.wav" door testing_player, http://www.freesound.org/people/testing_player/sounds/243036/

## Opnieuw maken

De scripts staan in `gereedschap/geluid/`. Voor de muziek zijn Python met numpy en scipy, ffmpeg, FluidSynth en het bestand `FluidR3_GM.sf2` nodig. Voor de effecten ook de bronopnames hierboven.
