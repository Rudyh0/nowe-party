# Basketbal door het net (Raak of Mis): de bal schuurt langs de touwtjes, het net klapt omhoog en wappert na. Geen belletje of toon.
# Voegt het toe aan het bestaande effecten.bin zonder de rest aan te raken.
from basis import *
import json, struct, sys
KLANK='/home/claude/klank'; BIN=sys.argv[1] if len(sys.argv)>1 else '/home/claude/gfx/assets/geluid/effecten.bin'; r=np.random.default_rng(12)
stof=np.concatenate([filt(laad(f),hi=1500) for f in ('Scratchy_Fabric_1','Scratchy_Fabric_2')]); n=int(.012*SR); hard=np.array([np.sqrt((stof[i:i+n]**2).mean()) for i in range(0,len(stof)-n,n)]); plek=np.where(hard>np.quantile(hard,.72))[0]*n
def touw(duur):   # één touwtje dat langs de bal schiet: een paar milliseconden echte stof
    i=r.choice(plek); a=stof[i:i+int(duur*SR)].copy(); a/=np.abs(a).max()+1e-9; m=len(a); return a*(np.minimum(1,np.arange(m)/(.0009*SR))*np.exp(-np.arange(m)/(m*.33)))[:,None]
def net(v):
    L=[]
    for _ in range(46): t=max(0,r.normal(.048,.022)); L.append((pan(touw(r.uniform(.006,.016)),r.uniform(-.5,.5)),t,-9+r.uniform(-5,2)))                       # de bal zakt erdoor
    for _ in range(38): t=max(0,r.normal(.128+v*.006,.013)); L.append((pan(toon(touw(r.uniform(.004,.011)),3),r.uniform(-.6,.6)),t,-4+r.uniform(-5,2)))         # hij schiet eruit en het net klapt op
    for k,(t,g) in enumerate(((.215,-15),(.285,-20),(.365,-25))):
        for _ in range(7): L.append((touw(r.uniform(.006,.014)),t+v*.008+r.normal(0,.008),g+r.uniform(-3,2)))                                                     # nog even wapperen
    L.append(S('Scratchy_Fabric_2',-7,t=4+v*.6,vanaf=.07,duur=.15,hi=1300)); L.append(S('fast-cloth-swish',-6,t=3+v*.5,at=.062,duur=.17,hi=900,trim=False)); L.append(S('light-rope-whoosh',-13,t=1+v*.4,duur=.2,lo=900,hi=160))
    return ruimte(stapel(*L),.05,.5,6000)
nieuw={'netbal':[]}
for i in range(4): print(i,round(schrijf(f'netbal_{i}',net(i),-14,mono=True,q=3),2),'s'); nieuw['netbal'].append(open(f'{KLANK}/uit/netbal_{i}.mp3','rb').read())
b=open(BIN,'rb').read(); m=struct.unpack('<I',b[:4])[0]; k=json.loads(b[4:4+m]); d=b[4+m:]; st={}; uit=b''; aantal=dict(k['aantal']); aantal.update({a:len(v) for a,v in nieuw.items()})
for s,(o,l) in k['stuk'].items():
    if s.split(':')[0] in nieuw: continue
    st[s]=[len(uit),l]; uit+=d[o:o+l]
for a,v in nieuw.items():
    for i,x in enumerate(v): st[f'{a}:{i}']=[len(uit),len(x)]; uit+=x
kop=json.dumps({'aantal':aantal,'stuk':st},separators=(',',':')).encode(); open(BIN,'wb').write(struct.pack('<I',len(kop))+kop+uit); print(len(st),'stukken',round(len(uit)/1e6,2),'MB')
