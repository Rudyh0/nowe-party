# Zombiegeluiden: kreunen (keelpulsen door klinkerfilters), een natte klap en een laser-achtig vuurtje. Gebruikt dezelfde bewaarfunctie als extra.py.
from basis import *
import json, struct
KLANK='/home/claude/klank'; BIN='/home/claude/nowe-party/assets/geluid/effecten.bin'; nieuw={}
def bewaar(naam,i,a,doel,q=4): schrijf(f'{naam}_{i}',a,doel,mono=True,q=q); nieuw.setdefault(naam,[]).append(open(f'{KLANK}/uit/{naam}_{i}.mp3','rb').read())
r=np.random.default_rng(31)
from scipy.signal import lfilter
def kreun(d,f0,f1,klank):
    n=int(d*SR); t=np.arange(n)/SR; u=t/d; f=(f0+(f1-f0)*u+9*np.sin(2*np.pi*3.1*t+r.uniform(0,6)))*(1+.05*np.interp(t,np.arange(0,d+.03,.03),r.normal(size=len(np.arange(0,d+.03,.03))))); ph=np.cumsum(f)/SR%1; g=np.where(ph<.55,np.sin(np.pi*ph/.55)**2,0); g=np.diff(g,prepend=0)*18+r.normal(size=n)*.05*(1+g*3); g*=1+.35*np.sin(np.pi*np.cumsum(f)/SR)   # halve toon eronder: schor
    uit=np.zeros(n)
    for (a,b,w,v) in klank:
        z=[None]; blok=441; zi=np.zeros(2)
        for k in range(0,n,blok):
            q=k/n; fr=a+(b-a)*q; R=np.exp(-np.pi*w/SR); th=2*np.pi*fr/SR; y,zi=lfilter([1-R],[1,-2*R*np.cos(th),R*R],g[k:k+blok],zi=zi); uit[k:k+blok]+=y*v
    e=np.minimum(1,t/.09)*np.minimum(1,(d-t)/.25); uit=np.tanh(uit/np.abs(uit).max()*2.2)*e; return np.stack([uit,uit],1)
K=[(1.15,78,62,[(520,380,90,1),(900,760,120,.7),(2300,2100,260,.25)]),(.95,96,70,[(680,420,100,1),(1100,820,130,.7),(2500,2200,260,.25)]),(1.35,64,82,[(360,620,90,1),(780,1050,120,.7),(2200,2500,260,.25)]),(.75,118,84,[(740,560,110,1),(1250,900,140,.8),(2600,2300,280,.3)]),(1.1,88,58,[(420,340,80,1),(700,640,110,.8),(2100,2000,260,.2)])]
for i,k in enumerate(K): bewaar('kreun',i,ruimte(kreun(*k),.16,.8),-15)
for i in range(4):
    n=int(.28*SR); t=np.arange(n)/SR; f=np.linspace(320-i*30,70,n); a=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*20)*.8+filt(r.normal(size=(n,2)),lo=1500+i*250,hi=220)[:,0]*np.exp(-t*26)*3*(.5+.5*np.sin(2*np.pi*(34+i*7)*t)**2); bewaar('splat',i,np.stack([a,a],1),-14)
for i in range(4):
    n=int(.16*SR); t=np.arange(n)/SR; a=filt(r.normal(size=(n,2)),lo=3800,hi=160)*np.exp(-t*46)[:,None]*2.4+(np.sin(2*np.pi*np.cumsum(np.linspace(210+i*12,60,n))/SR)*np.exp(-t*34))[:,None]*1.5; bewaar('knetter',i,np.tanh(a*1.6),-15)
b=open(BIN,'rb').read(); m=struct.unpack('<I',b[:4])[0]; k=json.loads(b[4:4+m]); d=b[4+m:]; st={}; uit=b''; aantal=dict(k['aantal']); aantal.update({a:len(v) for a,v in nieuw.items()})
for s,(o,l) in k['stuk'].items():
    if s.split(':')[0] in nieuw: continue
    st[s]=[len(uit),l]; uit+=d[o:o+l]
for a,v in nieuw.items():
    for i,x in enumerate(v): st[f'{a}:{i}']=[len(uit),len(x)]; uit+=x
kop=json.dumps({'aantal':aantal,'stuk':st},separators=(',',':')).encode(); open(BIN,'wb').write(struct.pack('<I',len(kop))+kop+uit); print({a:[len(x) for x in v] for a,v in nieuw.items()},len(uit)/1e6,'MB')
