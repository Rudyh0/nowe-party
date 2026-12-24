# Zet de liedjes uit liedjes.js om naar volledige arrangementen en laat FluidSynth ze spelen.
from basis import *
import json, sys, re, struct
L=json.loads(subprocess.run(['node','liedjesuit.mjs'],capture_output=True,text=True,check=True).stdout)
NN={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def mid(n): m=re.match(r'^([A-G])([#b]?)(-?\d)$',n); return 12*(int(m[3])+1)+NN[m[1]]+(1 if m[2]=='#' else -1 if m[2]=='b' else 0)
SRT={'':[0,4,7],'m':[0,3,7],'7':[0,4,7,10],'maj7':[0,4,7,11],'m7':[0,3,7,10],'6':[0,4,7,9],'m6':[0,3,7,9],'dim':[0,3,6,9],'9':[0,4,10,14],'m7b5':[0,3,6,10],'sus':[0,5,7]}
def akk(a): m=re.match(r'^([A-G][#b]?)(.*)$',a); return mid(m[1]+'3')%12,SRT[m[2]]
# GM-klanken
PIANO,EP,CEL,GLOCK,BOX,VIB,MAR,XYL,BUIS,ORG,KERK,ACC,HARM,NYL,STAAL,JAZZ,CLEAN,MUTE,DRIVE,DIST=0,4,8,9,10,11,12,13,14,17,19,21,22,24,25,26,27,28,29,30
CBAS,VBAS,PBAS,VIOOL,CELLO,TREM,PIZZ,HARP,PAUK,STR,KOOR,OOH,HIT,TPT,TBN,TUBA,MTPT,HRN,BRASS,SOP,ALT,TEN,BARI,HOBO,KLAR,PICC,FLU,PANF,WHIS,BANJO,KAL,VIO2=32,33,34,40,42,44,45,46,47,48,52,53,55,56,57,58,59,60,61,64,65,66,67,68,71,72,73,75,78,105,108,110
class Ork:
    def __init__(s): s.ev=[]; s.kan={}; s.cc=[]
    def k(s,prog,pan=64,vol=100,galm=45,tag=''):
        key=(prog,pan,vol,galm,tag)
        if key not in s.kan:
            n=len(s.kan); n=n if n<9 else n+1; s.kan[key]=n; s.cc+=[(n,10,pan),(n,7,vol),(n,91,galm),(n,93,14)]; s.ev.append((0,-1,bytes([0xC0|(n&15),prog]),n>>4))
        return s.kan[key]
    def n(s,k,t,d,m,v):
        if m<0 or m>127: return
        s.ev.append((t,2,bytes([0x90|(k&15),int(m),int(max(1,min(127,v)))]),k>>4)); s.ev.append((t+max(.03,d),1,bytes([0x80|(k&15),int(m),0]),k>>4))
    def render(s,naam,duur):
        for (n,c,v) in s.cc: s.ev.append((0,-2,bytes([0xB0|(n&15),c,v]),n>>4))
        s.ev+=[(0,-2,bytes([0xB9,7,112]),0),(0,-2,bytes([0xB9,91,30]),0)]
        TPQ=960; bpm=120; q=lambda t:int(round(t*TPQ*2)); sp=[]
        def vlq(n):
            b=[n&127]; n>>=7
            while n: b.append((n&127)|128); n>>=7
            return bytes(reversed(b))
        poorten=sorted({e[3] for e in s.ev}); trs=[]
        for p in poorten:
            tr=b'\x00\xff\x51\x03'+int(60e6/bpm).to_bytes(3,'big'); t=0
            for x,o,m,_ in sorted((e for e in s.ev if e[3]==p),key=lambda e:(q(e[0]),e[1])): tr+=vlq(q(x)-t)+m; t=q(x)
            tr+=vlq(max(0,q(duur)-t))+b'\xff\x2f\x00'; trs.append(tr)
        uit=None
        for p,tr in zip(poorten,trs):    # FluidSynth kent 16 kanalen per bestand: extra partijen apart spelen en optellen
            f=f'/home/claude/klank/werk/m_{naam}_{p}'; open(f+'.mid','wb').write(b'MThd'+struct.pack('>IHHH',6,0,1,TPQ)+b'MTrk'+struct.pack('>I',len(tr))+tr)
            subprocess.run(['fluidsynth','-ni','-q','-g','0.35','-r',str(SR),'-o','synth.reverb.active=1','-o','synth.reverb.room-size=0.5','-o','synth.reverb.level=0.55','-o','synth.reverb.damp=0.3','-o','synth.reverb.width=0.9','-o','synth.chorus.active=1','-o','synth.polyphony=1024','-F',f+'.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',f+'.mid'],check=True,capture_output=True)
            a=_wav(f+'.wav'); os.remove(f+'.wav')
            if uit is None: uit=a
            else: m=max(len(a),len(uit)); u=np.zeros((m,2)); u[:len(uit)]+=uit; u[:len(a)]+=a; uit=u
        return uit
def _wav(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
DR={'k':36,'s':38,'z':37,'h':42,'p':44,'o':46,'r':51,'R':53,'c':49,'C':57,'S':55,'j':54,'l':39,'t':45,'T':47,'m':50,'f':41,'w':76,'W':77,'b':56,'n':62,'N':63,'g':64,'q':60,'Q':61,'x':70,'y':69,'d':81,'D':80,'e':54}
class Lied:
    def __init__(s,naam,**k):
        s.naam=naam; l=L[naam]; s.bpm=k.get('bpm',l['bpm']); s.T=l.get('tellen',4); s.sw=k.get('swing',l.get('swing',0)); s.o=Ork(); s.tel=60/s.bpm; s.rng=np.random.default_rng(len(naam)*7+3)
        s.mel=next(x['m'] for x in l['stemmen'] if 'm' in x) if any('m' in x for x in l['stemmen']) else None; s.ak=l['akkoorden']; s.stemmen=l['stemmen']; s.prog=[]   # prog: lijst maten [(akkoord, sectie, k)]
    def tijd(s,b):   # b in tellen vanaf het begin, met swing op de achtsten
        h=np.floor(b*2+1e-6); f=b*2-h; sch=(s.sw*.5*(1-f) if h%2 else f*s.sw*.5); return (h/2+f/2+sch)*s.tel
    def noot(s,k,b,d,m,v,los=.006,laat=0):
        if s.dst is None: return
        t=s.tijd(b)+s.rng.normal(0,los)+laat; s.o.n(k,max(0,t)+.05,d*s.tel,m,v+s.rng.normal(0,4))
    def chords(s,i): c=[akk(a) for a in s.prog[i].split(' ')]; return c
    def op(s,i,b): c=s.chords(i%len(s.prog)); return c[min(len(c)-1,int(b/s.T*len(c)))]
    # ---- bouwstenen; elk werkt op maat i (b0 = begin in tellen)
    def melodie(s,i,maat,lagen,soli=0):   # lagen: [(kanaal, oct, kracht, lengte)]
        q=maat.split(' '); st=s.T/len(q); b0=i*s.T
        for a,x in enumerate(q):
            if x in '.-': continue
            n=1
            while a+n<len(q) and q[a+n]=='-': n+=1
            for nt in x.split('+'):
                m=mid(nt); b=b0+a*st; acc=6 if (a*st)%1==0 else 0; acc+= 5 if n>1 else 0
                for (k,oc,v,ln) in lagen:
                    s.noot(k,b,n*st*ln,m+12*oc,v+acc)
                    if soli:   # blokakkoord onder de melodie, zoals een blazerssectie
                        r,sr=s.op(i,a*st); tonen=sorted({(r+z)%12 for z in sr}); p=m+12*oc-1; g=0
                        while g<soli and p>m+12*oc-20:
                            if p%12 in tonen and (m+12*oc-p)>2: s.noot(k,b,n*st*ln,p,v+acc-14); g+=1; p-=2
                            p-=1
    def pad(s,i,k,mid0=60,v=52,n=4,knip=0):   # akkoord in de dichtstbijzijnde ligging
        cs=s.chords(i); D=s.T/len(cs)
        for j,(r,sr) in enumerate(cs):
            V=[]
            for x in sr[:n]:
                m=r+x
                while m<mid0-6: m+=12
                while m>mid0+6: m-=12
                V.append(m)
            for m in V: s.noot(k,i*s.T+j*D,D-(knip or .02),m,v,.004)
    def ritme(s,i,p,k,mid0=60,v=70,ln=.5,rol=0,n=4):
        b0=i*s.T
        for a,c in enumerate(p):
            if c in '.-': continue
            b=a*s.T/len(p); L_=1
            while a+L_<len(p) and p[a+L_]=='-': L_+=1
            r,sr=s.op(i,b); V=[]
            for x in sr[:n]:
                m=r+x
                while m<mid0-6: m+=12
                while m>mid0+6: m-=12
                V.append(m)
            for j,m in enumerate(sorted(V)): s.noot(k,b0+b,ln*L_*s.T/len(p)*(1 if ln<=1 else 1),m,v*(1.12 if c=='X' else .92),.004,laat=rol*j)
    def arp(s,i,p,k,basis=60,v=60,ln=1.0):
        for a,c in enumerate(p):
            if c=='.': continue
            b=a*s.T/len(p); r,sr=s.op(i,b); x=int(c); s.noot(k,i*s.T+b,ln*s.T/len(p),r+sr[x%len(sr)]+12*(x//len(sr))+basis,v)
    def lijn(s,i,k,laag=55,v=58,per=2):    # tegenstem: rustige lijn over de leidtonen (terts en septiem)
        for h in range(0,s.T,per):
            r,sr=s.op(i,h); kand=[r+x+12*o for x in sr[1:] for o in range(2,8)]; kand=[m for m in kand if laag<=m<=laag+16]
            if not kand: continue
            prev=getattr(s,'_l',laag+8); m=min(kand,key=lambda z:(abs(z-prev)+(3 if z==prev else 0))); s._l=m; s.noot(k,i*s.T+h,per*.97,m,v,.004)
    def loop(s,i,k,v=92,dub=None):
        T=s.T; volg=s.op(i+1,0)[0]; B=lambda r:(36+r if r<=9 else 24+r); prev=getattr(s,'_b',None)
        for b in range(T):
            r,sr=s.op(i,b); root=B(r); cs=s.chords(i); nieuw=b==0 or (len(cs)>1 and b==T/2)
            if nieuw: m=root
            elif b==T-1 or (len(cs)>1 and b==T/2-1): t=B(volg) if b==T-1 else B(s.op(i,T/2)[0]); m=t+int(s.rng.choice([1,-1,-1,7 if t<40 else -5]))
            else: m=root+int(s.rng.choice([sr[1],sr[2],12 if root<40 else sr[2]-12 if root>42 else sr[2]]))
            if m==prev: m+=12 if m<40 else -12 if m>47 else sr[1] if not nieuw else 0
            prev=m; s.noot(k,i*T+b,.92,m,v+(5 if b%2==0 else 0),.005); 
            if s.rng.random()<.12 and s.sw: s.noot(k,i*T+b+.5,.3,m,v-22)
        s._b=prev
    def bas(s,i,p,k,v=92,ln=.9):
        B=lambda r:(36+r if r<=9 else 24+r)
        for a,c in enumerate(p):
            if c in '.-': continue
            n=1
            while a+n<len(p) and p[a+n]=='-': n+=1
            b=a*s.T/len(p); r,sr=s.op(i,b); s.noot(k,i*s.T+b,ln*n*s.T/len(p),B(r)+{'1':0,'3':sr[1],'5':sr[2],'8':12,'7':sr[3] if len(sr)>3 else 10,'6':9,'2':2,'4':5,'0':-5}[c],v+(6 if a==0 else 0),.004)
    def oempa(s,i,k,v=92):
        for b in range(0,s.T,3 if s.T==3 else 2):
            r,sr=s.op(i,b); m=36+r if r<=9 else 24+r
            if b==2 and len(s.chords(i))==1: m+=sr[2]-12 if m>=40 else sr[2]
            elif s.T==3 and i%2 and len(s.chords(i))==1: m+=sr[2]-12 if m>=40 else sr[2]
            s.noot(k,i*s.T+b,.8,m,v)
    def drums(s,i,pat,v=1.0):
        for c,p in pat.items():
            if isinstance(p,list): p=p[i%len(p)]
            for a,x in enumerate(p):
                if x=='.': continue
                f={'X':112,'x':80,'o':58,',':36}[x]; s.noot(9,i*s.T+a*s.T/len(p),.12,DR[c],f*v,.004)
    def vul(s,i,srt=0,v=1.0):   # overgangetje in de laatste maat
        T=s.T; b0=i*T
        P={0:[(2,'s',.6),(2.5,'s',.7),(2.75,'s',.5),(3,'T',.8),(3.25,'T',.7),(3.5,'t',.9),(3.75,'f',1)],1:[(3,'s',.6),(3.33,'s',.7),(3.66,'s',.9)],2:[(2,'m',.9),(2.25,'m',.7),(2.5,'T',.9),(2.75,'T',.7),(3,'t',.9),(3.25,'t',.8),(3.5,'f',1),(3.75,'s',1)],3:[(3,'s',.5),(3.125,'s',.55),(3.25,'s',.6),(3.375,'s',.65),(3.5,'s',.75),(3.625,'s',.8),(3.75,'s',.9),(3.875,'s',1)]}[srt]
        for b,c,f in P: s.noot(9,b0+b-(4-T),.1,DR[c],100*f*v,.004)
    def gliss(s,i,k,b=2,op=True,v=66,basis=60,n=14):
        r,sr=s.op(i,s.T-.01); tonen=[r+x+12*o+basis-12 for o in range(4) for x in sr][:n]; tonen=tonen if op else tonen[::-1]
        for j,m in enumerate(tonen): s.noot(k,i*s.T+b+j*(s.T-b)/len(tonen),.5,m,v+j,.002)
    def crash(s,i,c='c',v=96): s.noot(9,i*s.T,1.5,DR[c],v)
    # ----
    def maak(s,prog,speel,doel=-17.5,kbps=112):   # twee keer achter elkaar spelen en de tweede keer eruit knippen: zo klopt de naad
        s.prog=prog; n=len(prog); s.dst=1
        for ronde in range(3):
            s.rng=np.random.default_rng(len(s.naam)*7+3); s._l=66; s._b=None; s.basis=ronde*n; prog0=s.prog
            tijd0=Lied.tijd; verschuif=ronde*n*s.T*s.tel; s.tijd=lambda b,v=verschuif: tijd0(s,b)+v
            for i in range(n if ronde<2 else 1): speel(s,i)
        duur=n*s.T*s.tel; a=s.o.render(s.naam,duur*2+s.T*s.tel); lengte=int(round(duur*SR)); c0=int(round((duur+.05-.1)*SR)); a=filt(a,hi=28); p=f'werk/{s.naam}.wav'
        a=a*db(-20)/np.sqrt((a**2).mean()); K='acompressor=threshold=-20dB:ratio=2.2:attack=18:release=180:makeup=1,equalizer=f=120:t=q:w=0.9:g=1.5,equalizer=f=3200:t=q:w=0.8:g=1.2,treble=g=2.5:f=8500'
        def ff(x,af): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af',af,'-f','f32le','-ac','2','-ar',str(SR),'-'],input=x.astype(np.float32).tobytes(),capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
        a=ff(a,K); m=subprocess.run(['ffmpeg','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','ebur128','-f','null','-'],input=a[c0:c0+lengte].astype(np.float32).tobytes(),capture_output=True).stderr.decode(); I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',m)[-1])
        a=ff(a,f'volume={doel-I}dB,alimiter=limit=0.89:attack=4:release=60:level=0')[c0:c0+lengte+int(.6*SR)].copy(); b=int(.1*SR); n=int(.09*SR); f=np.linspace(0,1,n)[:,None]; a[b+lengte-n:b+lengte]=a[b+lengte-n:b+lengte]*(1-f)+a[b-n:b]*f; a[b+lengte:]=a[b:b+len(a)-b-lengte]
        subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a',f'{kbps}k',f'uit/muz_{s.naam}.mp3'],input=a.astype(np.float32).tobytes(),check=True)
        print(f'{s.naam:9s} {duur:6.1f}s  {os.path.getsize(f"uit/muz_{s.naam}.mp3")/1e6:.2f} MB  kanalen {len(s.o.kan)}  was {I:.1f} LUFS',flush=True); return {'lus':round(lengte/SR,5),'begin':.1}
