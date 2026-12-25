# Sneeuwblok dat wegbreekt (Spleef): dof gekraak, geen toonhoogte. Voegt het toe aan het bestaande effecten.bin.
from basis import *
import basis, json, struct
KLANK='/home/claude/klank'; BIN='/home/claude/nowe-party/assets/geluid/effecten.bin'; nieuw={}
def bewaar(naam,i,a,doel): schrijf(f'{naam}_{i}',a,doel,mono=True,q=4); nieuw.setdefault(naam,[]).append(open(f'{KLANK}/uit/{naam}_{i}.mp3','rb').read())
for i in range(5):
    a=stapel(S(f'FEETHmn_ShoeSnowLand_OS_0{i%2+1}',0,t=-5+i*.8),S(f'FEETHmn_ShoeSnowRun_OS_0{i+1}',-3,t=-7+i*.6,at=.025),S(f'footstep_snow_00{i%5}',-5,t=-3,at=.07)); a=filt(a,hi=70,lo=5200); a=a[:int(.42*SR)]; f=np.ones(len(a)); n=int(.16*SR); f[-n:]=np.linspace(1,0,n)**1.6; bewaar('breek',i,a*f[:,None],-19)
b=open(BIN,'rb').read(); m=struct.unpack('<I',b[:4])[0]; k=json.loads(b[4:4+m]); d=b[4+m:]; st={}; uit=b''; aantal=dict(k['aantal']); print('stond er al:',[x for x in nieuw if x in aantal]); aantal.update({a:len(v) for a,v in nieuw.items()})
for s,(o,l) in k['stuk'].items():
    if s.split(':')[0] in nieuw: continue
    st[s]=[len(uit),l]; uit+=d[o:o+l]
for a,v in nieuw.items():
    for i,x in enumerate(v): st[f'{a}:{i}']=[len(uit),len(x)]; uit+=x
kop=json.dumps({'aantal':aantal,'stuk':st},separators=(',',':')).encode(); open(BIN,'wb').write(struct.pack('<I',len(kop))+kop+uit); print({a:[len(x) for x in v] for a,v in nieuw.items()},len(uit)/1e6,'MB',len(aantal),'soorten')
