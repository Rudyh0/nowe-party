# Geluid opnieuw maken

Deze scripts zijn alleen nodig als je de muziek of geluiden wilt veranderen. Het spel zelf gebruikt ze niet.

1. Zet de map op `/home/claude/klank`, of pas de paden bovenin `basis.py`, `muziek.py` en `pak.py` aan.
2. Installeer `fluidsynth`, `ffmpeg`, `numpy`, `scipy` en `FluidR3_GM.sf2`.
3. Muziek: `python3 arrangementen.py bord lobby`, of zonder namen voor alle liedjes. `naad.py` controleert de lus, `wrang.py` zoekt valse noten.
4. Effecten: `python3 effecten.py`. Hiervoor zijn de bronopnames uit `GELUID.md` nodig.
   De geluiden van de speelhal staan apart in `speelhal.py` en gaan daarna pas in het pakket. Het basketbalnet staat in `net.py`.
5. `python3 pak.py` zet alles in `assets/geluid/` en werkt de luslengtes in `js/host/geluid.js` bij.
