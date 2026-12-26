# Effecten voor de speelhal: airhockey, flipperkast, muntenschuiver, Mep Douwe en basketbal. Uit dezelfde vrije bibliotheken als de rest.
# Voegt ze toe aan het bestaande effecten.bin zonder de rest aan te raken.
from basis import *
import json, struct
KLANK='/home/claude/klank'; BIN='/home/claude/gfx/assets/geluid/effecten.bin'; nieuw={}; r=np.random.default_rng(21)
def bewaar(naam,i,a,doel,mono=True,q=4): schrijf(f'{naam}_{i}',a,doel,mono=mono,q=q); nieuw.setdefault(naam,[]).append(open(f'{KLANK}/uit/{naam}_{i}.mp3','rb').read())
def bel(f,d,at=0,g=0,h=((1,1),(2.76,.5),(5.4,.25),(8.9,.12))):   # belletje van een paar boventonen
    n=int(d*SR); t=np.arange(n)/SR; a=sum(v*np.sin(2*np.pi*f*k*t)*np.exp(-t*(4+k*2.2)/d*1.1) for k,v in h)[:,None]*np.ones((1,2)); return (a/np.abs(a).max(),at,g)
# airhockey: harde plastic tik op de puck, droge tik tegen de rand, en de puck die in de bak rammelt
for i in range(4): bewaar('puck',i,stapel(S(f'impactPlate_light_00{i}' if f'impactPlate_light_00{i}' in IDX else 'PLASImpt_PlasticObjDrop_OS_01',0,t=5+i*.8,duur=.16),S('PLASImpt_PlasticObjDrop_OS_01',-3,t=7+i,duur=.12),S('click-latch-firm',-6,t=2,duur=.08)),-13)
for i in range(3): bewaar('puckwand',i,stapel(S('PLASImpt_PlasticCupDrop_OS_01',0,t=3+i,duur=.12),S('UIClick_WoodConfirm_OS_01',-5,t=4+i,duur=.08)),-17)
bewaar('goaldoos',0,stapel(S('impactWood_heavy_002',0,duur=.3),S('PLASImpt_PlasticObjDrop_OS_01',-3,at=.08),S('PLASImpt_PlasticObjDrop_OS_01',-7,t=2,at=.2,duur=.2),S('PLASImpt_PlasticObjDrop_OS_01',-11,t=3,at=.31,duur=.2)),-13)
# flipperkast: spoel, veer en rubber; bumpers met een bel erbij
for i in range(3): bewaar('flip',i,stapel(S('mechanical-switch-heavy',0,t=-2+i*.5,duur=.12),S('METLImpt_MetalHitSurface_OS_03',-9,t=-3+i,duur=.09),S('mechanical-latch-heavy',-5,t=1,duur=.1)),-15)
for i,f in enumerate((1318.5,1568,1975.5)): bewaar('bumper',i,stapel(S('impactPunch_medium_000',-2,t=2,duur=.12),S('mechanical-latch-heavy',-3,duur=.12),bel(f,.55,.01,-7),bel(f*1.5,.3,.03,-14)),-13)
for i in range(3): bewaar('sling',i,stapel(S('mechanical-latch-heavy',0,t=3+i,duur=.12),S('spring_03',-9,t=4+i,duur=.18),S('impactPunch_medium_002',-6,t=5,duur=.08)),-15)
bewaar('molen',0,stapel(*[S('tick-1',-i*.9,t=2+(i%2)*.4,at=.032*i+i*i*.0032,duur=.05) for i in range(15)]),-19)
# muntenschuiver
for i in range(3): bewaar('muntin',i,stapel(S('money-coin-drop',-2,t=2+i,duur=.5),*[S('tick-1',-10-q,t=9+q,at=.05+q*.07+r.uniform(0,.02),duur=.04) for q in range(4)]),-19)
# Mep Douwe: zachte hamer op een hoge hoed
for i in range(4): bewaar('mep',i,stapel(S(f'FGHTImpt_PunchRegular_OS_0{i+1}',0,t=1+i*.7),S('TOONBoing_BounceCartoony_OS_01' if i%2 else 'TOONBoing_BounceCartoony_OS_03',-9,t=2+i,duur=.4),S('impactPunch_heavy_001',-3,t=-1,duur=.2)),-12)
for i in range(3): bewaar('mepmis',i,stapel(S('impactPunch_heavy_003',0,t=-4+i,duur=.18),S('impactWood_heavy_001',-7,t=-3,duur=.15)),-17)
for i in range(3): bewaar('plopop',i,S(f'Plop_-_Airy_{i+1}',0,t=i)[0],-18)
# basketbal: stuit, ring en bord
def stuit(f,d,g=0): n=int(d*SR); t=np.arange(n)/SR; a=(np.sin(2*np.pi*np.cumsum(f*(1+1.1*np.exp(-t*60)))/SR)*np.exp(-t*26))[:,None]*np.ones((1,2)); return (a,0,g)
for i in range(4): bewaar('stuiter',i,stapel(stuit(92+i*5,.22),S('impactPunch_medium_001',-9,t=-2+i,duur=.12),S('PLASImpt_PlasticBottleDrop_OS_01',-15,t=-5,duur=.08)),-15)
for i in range(3): bewaar('ringtik',i,stapel(S(f'METLImpt_MetalHitSurface_OS_0{i+1}',0,t=1+i,duur=.5),stuit(130,.12,-8),bel(520+i*30,.5,0,-13)),-16)
for i in range(3): bewaar('bordtik',i,stapel(S('impactPlank_medium_002',0,t=-3+i,duur=.3),stuit(120,.16,-4),S('PLASImpt_PlasticObjDrop_OS_01',-12,t=-4,duur=.15)),-14)
for i in range(3): bewaar('netbal',i,stapel(S(f'Classic_Swish_{i+1}',0,t=2+i,duur=.35,hi=900),S('Scratchy_Fabric_1',-7,t=5,duur=.22)),-16)
# in het pakket zetten
b=open(BIN,'rb').read(); m=struct.unpack('<I',b[:4])[0]; k=json.loads(b[4:4+m]); d=b[4+m:]; st={}; uit=b''; aantal=dict(k['aantal']); aantal.update({a:len(v) for a,v in nieuw.items()})
for s,(o,l) in k['stuk'].items():
    if s.split(':')[0] in nieuw: continue
    st[s]=[len(uit),l]; uit+=d[o:o+l]
for a,v in nieuw.items():
    for i,x in enumerate(v): st[f'{a}:{i}']=[len(uit),len(x)]; uit+=x
kop=json.dumps({'aantal':aantal,'stuk':st},separators=(',',':')).encode(); open(BIN,'wb').write(struct.pack('<I',len(kop))+kop+uit); print(len(st),'stukken',round(len(uit)/1e6,2),'MB')
