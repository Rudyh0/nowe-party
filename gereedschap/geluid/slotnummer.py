# Eigen muziek voor de slotshow: 90 bpm, opbouw, klap op 9,72 s, adempauze op 18,7 s, tweede klap op 20,39 s, laatste slag op 30,39 s.
# De melodie is voor dit spel geschreven. Het spel gebruikt dit nummer als er geen eigen finalenummer op de server staat.
from muziek import *
from scipy.signal import butter, sosfilt
VAN,TEL,DUUR=0.389,2/3,31.05; T=lambda q: VAN+q*TEL
L['slot']={'bpm':90,'swing':0,'akkoorden':['G'],'stemmen':[]}
s=Lied('slot'); s.prog=['G']*12; s.dst=1; s.basis=0; K=s.o.k; rng=np.random.default_rng(4)
def N(k,q,d,m,v): s.noot(k,q+2,d,m,v,.003)          # q=-2 is het begin van het bestand
bel=K(BUIS,64,84,80); glk=K(GLOCK,96,84,60); cel=K(CEL,34,80,60); hrp=K(HARP,40,82,60); st=K(STR,64,86,70); st2=K(STR,40,70,70,'h'); koor=K(KOOR,64,88,80); brs=K(BRASS,50,98,45); tpt=K(TPT,78,92,45); hrn=K(HRN,36,92,60); tb=K(TBN,64,92,40); pau=K(PAUK,64,112,50); pia=K(PIANO,64,84,40); glk2=K(VIB,28,70,60)
# akkoorden per twee tellen
def akkoord(q):
    if q<14: return ['Em','C','G','D','Em','C','Am','D'][int((q+2)//2)%8]
    if q<30: return ['G','D','Em','C','G','D','C','D'][int((q-14)//2)%8]
    return ['G','D','Em','C','G','D','C','G'][int((q-30)//2)%8]
WORT={'G':43,'D':38,'Em':40,'C':36,'Am':45}
AK={'G':(55,59,62,67),'D':(54,57,62,66),'Em':(52,55,59,64),'C':(55,60,64,67),'Am':(57,60,64,69)}
# --- opbouw
for q in range(-2,14,2):
    a=akkoord(q); v=52+max(0,q)*3
    for m in AK[a]: N(st,q,1.95,m,v); N(koor,q,1.95,m,v-6 if q>=2 else 1)
    N(st2,q,1.95,WORT[a]+12,v-6)
    for i in range(8):
        m=(AK[a]+tuple(x+12 for x in AK[a]))[[0,2,3,5,4,6,5,3][i]]; N(hrp,q+i*.25,.3,m+12,58+max(0,q)*2.5); 
        if q>=2: N(cel,q+i*.25,.2,m+12,48+q*2)
# herkenbaar motiefje, eerst alleen op de klokken
MOT=[(0,79,.5),(.5,81,.5),(1,83,1),(2,86,.75),(2.75,83,.25),(3,81,1)]
for q0,oct in ((2,0),(6,0)):
    for d,m,l in MOT: N(bel,q0+d,l,m-12+oct,82); N(glk,q0+d,l,m+oct+12,64)
for i in range(6): N(hrn,8+i*.5 if i<4 else 10+(i-4),.45,[62,62,64,66,67,69][i],84+i*4)
for i in range(16): N(pau,12+i*.125,.12,43 if i%4<2 else 38,60+i*4)
for i in range(12): N(9,11.5+i*.125,.1,38,46+i*6)
# --- de twee stukken op volle kracht
MEL=[(0,79,.75),(.75,79,.25),(1,83,.5),(1.5,86,.5),(2,81,.75),(2.75,83,.25),(3,81,.5),(3.5,78,.5),
     (4,83,.75),(4.75,79,.25),(5,76,.5),(5.5,79,.5),(6,84,1),(7,83,.5),(7.5,81,.5)]
MEL2=[(0,83,.75),(.75,83,.25),(1,86,.5),(1.5,91,.5),(2,90,.75),(2.75,86,.25),(3,81,.5),(3.5,86,.5),
      (4,88,.5),(4.5,86,.25),(4.75,83,.25),(5,79,.5),(5.5,83,.5),(6,84,.5),(6.5,86,.5),(7,88,1)]
def stuk(q0,n,mel):
    for q in range(q0,q0+n,8):
        for d,m,l in mel(q):
            if q+d>=q0+n: continue
            N(tpt,q+d,l*.8,m,104); N(brs,q+d,l*.8,m-12,100); N(glk,q+d,l,m+12,84); N(bel,q+d,l,m,60 if l<.6 else 78)
    for q in range(q0,q0+n,2):
        a=akkoord(q)
        for m in AK[a]: N(st,q,1.95,m+12,84); N(koor,q,1.95,m,86); N(hrn,q,1.9,m,70)
        for i,b in enumerate((0,.75,1.5)):
            for m in AK[a]: N(tb,q+b,.22,m,100); N(pia,q+b,.25,m+12,78)
        N(pau,q,.4,WORT[a] if WORT[a]>40 else WORT[a]+12,96)
        for i in range(8): N(9,q+i*.25,.05,83,70 if i%2 else 92); N(9,q+i*.25,.05,42,54 if i%2 else 72)
    for q in range(q0,q0+n,4): N(9,q,1,49,112); N(9,q,1,57,92)
stuk(14,13,lambda q: MEL)
stuk(30,15,lambda q: MEL2 if q==30 else MEL)
# --- adempauze: harp en klokken, en omhoog naar de tweede klap
for d,m in ((27.5,74),(28,79),(28.5,83)): N(bel,d,1.4,m,86); N(glk,d,1,m+12,72)
for m in AK['D']: N(koor,27.5,2.4,m,88); N(st,27.5,2.4,m,80)
for i in range(10): N(hrp,28.75+i*.125,.3,62+[0,2,4,7,9,12,14,16,19,21][i],70+i*4)
for i in range(8): N(9,29+i*.125,.1,38,50+i*9)
# --- laatste slag
for m in (43,55,59,62,67,71,74,79): N(brs,45,1.2,m,112); N(st,45,1.4,m,100); N(koor,45,1.4,m,104)
N(9,45,1,49,120); N(9,45,1,57,118); N(9,45,.3,36,124); N(pau,45,1,43,120); N(bel,45,1.6,79,110); N(glk,45,1.6,91,100)
a=s.o.render('slot',DUUR+2.2); o=int(round((.05+2*TEL-VAN)*SR)); a=a[o:o+int(DUUR*SR)]; a=a/np.abs(a).max()*np.interp(np.arange(len(a))/SR,[0,4,9.3,9.72,18.4,18.8,20.2,20.39,31],[3.4,2.9,2.3,1.35,1.35,3.4,2.8,1.35,1.35])[:,None]
# --- elektronisch: dreun, bas, handklap, ruis, zaagtanden met pompende lucht
n=len(a); t=np.arange(n)/SR; e=np.zeros((n,2)); sos=lambda f,b,o=2: butter(o,np.array(f)/(SR/2),b,output='sos')
def zet(tt,x,v=1,pan=0):
    i=int(tt*SR); x=np.asarray(x)[:max(0,n-i)]; e[i:i+len(x),0]+=x*v*(1-max(0,pan)); e[i:i+len(x),1]+=x*v*(1+min(0,pan))
def dreun(d=.34,f0=150,f1=46): x=np.arange(int(d*SR))/SR; f=f1+(f0-f1)*np.exp(-x*32); return np.tanh(np.sin(2*np.pi*np.cumsum(f)/SR)*1.7)*np.exp(-x*7.5)+.25*rng.normal(size=len(x))*np.exp(-x*260)
def klap(): x=np.arange(int(.3*SR))/SR; r=sosfilt(sos([900,5200],'band'),rng.normal(size=len(x))); return r*(np.exp(-((x-.0)%.011)*220)*(x<.033)+np.exp(-(x-.033).clip(0)*17)*(x>=.033))*.9
def ruis(d,op=True): x=np.linspace(0,1,int(d*SR)); r=sosfilt(sos(2600,'high'),rng.normal(size=len(x))); return r*(x**2.4 if op else np.exp(-x*5.5))
def zaag(m,d):
    x=np.arange(int(d*SR))/SR; y=np.zeros((len(x),2))
    for c,p in ((-14,-.8),(-8,.5),(-3,-.3),(0,0),(4,.35),(9,-.55),(15,.85)):
        f=440*2**((m-69+c/100)/12); w=(f*x+rng.random())%1*2-1; y[:,0]+=w*(1-max(0,p)); y[:,1]+=w*(1+min(0,p))
    return y/7*np.minimum(1,x/.006)[:,None]*np.minimum(1,(d-x)/.03)[:,None]
for q in np.arange(6.5,13.5,.5): zet(T(q),klap(),.10+.02*(q-6.5))
for q in np.arange(6,12,1): zet(T(q),dreun(),.42)
zet(T(10),ruis(3.45*TEL),.16); zet(T(28.5),ruis(1.5*TEL),.15)
x=np.arange(int(.62*SR))/SR; zet(T(13.5),np.sin(2*np.pi*np.cumsum(120*np.exp(-x*3.4)+28)/SR)*np.exp(-x*3)*.8,.7)
P=np.zeros((n,2)); B=np.zeros(n)
for q0,m in ((14,13.5),(30,15)):
    zet(T(q0),ruis(1.6,False),.34); zet(T(q0),dreun(.9,190,36),.95)
    for q in np.arange(q0,q0+m-.01,1):
        k=int(q-q0)
        if k%2==0: zet(T(q),dreun(),.85); zet(T(q+.75),dreun(),.55) if q+.75<q0+m else None
        else: zet(T(q),klap(),.62); zet(T(q),dreun(.2,240,120),.3); zet(T(q+.5),dreun(),.7) if q+.5<q0+m else None
    for q in np.arange(q0,q0+m-.01,2):
        c=akkoord(int(q)); d=min(2,q0+m-q)*TEL; i=int(T(q)*SR)
        for nt in AK[c]+(AK[c][0]+12,):
            y=zaag(nt+12,d)[:n-i]; P[i:i+len(y)]+=y*.2
        xx=np.arange(int(d*SR))/SR; f=440*2**((WORT[c]-69)/12); y=np.tanh(1.8*np.sin(2*np.pi*f*xx)+.5*np.sin(4*np.pi*f*xx))*np.minimum(1,xx/.008)*np.minimum(1,(d-xx)/.02); B[i:i+len(y)]+=y[:n-i]*.25
zet(T(45),dreun(1.0,190,36),1.0); zet(T(45),ruis(.9,False),.3)
P=sosfilt(sos([180,9000],'band'),P,axis=0)
pomp=np.ones(n)
for q0,m in ((14,13.5),(30,15)):
    for q in np.arange(q0,q0+m,.5): i=int(T(q)*SR); w=int(.22*SR); j=min(n,i+w); pomp[i:j]=np.minimum(pomp[i:j],.28+.72*(np.arange(j-i)/w)**.8)
m=a*(.55+.45*pomp)[:,None]+P*pomp[:,None]*1.5+(B*pomp)[:,None]+e*.8
stil=np.ones(n); i0,i1=int((T(14)-.13)*SR),int((T(14)-.004)*SR); stil[i0:i1]=np.linspace(1,.05,i1-i0)**2; stil[i1:int(T(14)*SR)]=.02; m*=stil[:,None]
m=sosfilt(sos(28,'high'),m,axis=0); m=np.tanh(m*.95)/np.tanh(.95); m*=np.minimum(1,(n-np.arange(n))/(.18*SR))[:,None]
m*=.535/np.abs(m).max(); m=np.vstack([np.zeros((int(.1*SR),2)),m])       # net als de andere nummers 0,1 s stilte vooraf
naam='/home/claude/klank/uit/muz_slot.mp3'; subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-q:a','4',naam],input=m.astype(np.float32).tobytes(),check=True)
