import numpy as np, subprocess, os, glob, functools
from scipy.signal import fftconvolve, butter, sosfiltfilt, resample_poly
KLANK='/home/claude/klank'; SR=44100; rng=np.random.default_rng(4)
IDX={}
for r in ['bron/meta/corpora/oculus-audio-pack/ogg','bron/sfxlib/sounds','bron/los','esc']:
    for d,_,fs in os.walk(KLANK+'/'+r):
        for f in fs:
            if f.lower().endswith(('.ogg','.wav','.mp3')): IDX.setdefault(os.path.splitext(f)[0].replace(' ','_'),os.path.join(d,f))
GEBRUIKT=set()
@functools.lru_cache(400)
def _laad(p):
    b=subprocess.run(['ffmpeg','-v','error','-i',p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True).stdout
    return np.frombuffer(b,np.float32).reshape(-1,2).astype(np.float64)
def vind(n):
    if n in IDX: return IDX[n]
    raise KeyError(n)
def db(x): return 10**(x/20)
def laad(n,trim=True):
    p=vind(n); GEBRUIKT.add(p); a=_laad(p).copy(); m=np.abs(a).max() or 1; a/=m
    if trim:
        e=np.abs(a).max(1); w=np.where(e>0.02)[0]
        if len(w): a=a[max(0,w[0]-60):w[-1]+400]
    return a
def filt(a,lo=None,hi=None):
    if lo: a=sosfiltfilt(butter(2,lo,'low',fs=SR,output='sos'),a,axis=0)
    if hi: a=sosfiltfilt(butter(2,hi,'high',fs=SR,output='sos'),a,axis=0)
    return a
def toon(a,st):          # toonhoogte (halve tonen) door sneller/langzamer afspelen
    if not st: return a
    f=2**(st/12); n=int(len(a)/f); x=np.arange(n)*f; i=np.minimum(x.astype(int),len(a)-2); g=(x-i)[:,None]; return a[i]*(1-g)+a[i+1]*g
def env(a,inn=0.002,uit=0.02):
    n=len(a); i=min(n,int(inn*SR)); u=min(n,int(uit*SR)); a=a.copy()
    if i: a[:i]*=np.linspace(0,1,i)[:,None]
    if u: a[-u:]*=np.linspace(1,0,u)[:,None]**1.5
    return a
_ir={}
def ruimte(a,mix=0.2,dur=1.2,lo=5200):
    k=(dur,lo)
    if k not in _ir:
        n=int(dur*SR); t=np.linspace(0,1,n)[:,None]; r=np.random.default_rng(7).normal(size=(n,2))*np.exp(-6.2*t); r[:int(.012*SR)]=0; r=filt(r,lo=lo,hi=180); _ir[k]=r/np.sqrt((r**2).sum(0))
    ir=_ir[k]; nat=np.stack([fftconvolve(a[:,c],ir[:,c]) for c in (0,1)],1); d=np.zeros_like(nat); d[:len(a)]=a; return d+nat*mix*1.6
def pan(a,p):
    return a*np.array([np.cos((p+1)*np.pi/4),np.sin((p+1)*np.pi/4)])*1.414
def stapel(*L):          # lagen: (geluid, start in sec, dB)
    n=max(int(s*SR)+len(a) for a,s,_ in L); u=np.zeros((n,2))
    for a,s,g in L: i=int(s*SR); u[i:i+len(a)]+=a*db(g)
    return u
def S(n,g=0,t=0,at=0,duur=None,vanaf=0,lo=None,hi=None,uit=0.03,p=None,trim=True):   # één laag
    a=laad(n,trim); a=a[int(vanaf*SR):]; a=toon(a,t)
    if lo or hi: a=filt(a,lo,hi)
    if duur: a=a[:int(duur*SR)]
    a=env(a,uit=uit if not duur else max(uit,min(0.25,duur*0.3)))
    if p is not None: a=pan(a,p)
    return (a,at,g)
def luid(a):
    k=filt(a,hi=120); w=int(.05*SR); e=(k**2).mean(1); c=np.convolve(e,np.ones(w)/w,'same'); return np.sqrt(np.sort(c)[int(len(c)*.0):].max()+1e-12)
def schrijf(naam,a,doel=-13,mono=False,q=4):
    a=a-a.mean(0); a*=db(doel)/luid(a); a=np.tanh(a*0.9)/0.9*1.0; m=np.abs(a).max(); a=a*(0.94/m) if m>0.94 else a
    e=np.abs(a).max(1); w=np.where(e>0.0012)[0]; a=a[:w[-1]+200]; a=env(a,0.001,0.02)
    p=f'/home/claude/klank/uit/{naam}.mp3'; subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-ac','1' if mono else '2','-c:a','libmp3lame','-q:a',str(q),p],input=a.astype(np.float32).tobytes(),check=True); return len(a)/SR
# ------------------------------------------------ orkest: noten naar geluid met FluidSynth
import struct
def midi(events,tempo=120,staart=2.0,galm=0.35):   # events: (start_sec, duur, kanaal, programma, noot, kracht) ; kanaal 9 = slagwerk
    TPQ=480; sec=lambda s:int(round(s*TPQ*tempo/60)); ev=[]; prog={}
    for s,d,k,pr,n,v in events:
        if k!=9 and prog.get(k)!=pr: ev.append((max(0,sec(s)-1),0,bytes([0xC0|k,pr]))); prog[k]=pr
        ev.append((sec(s),2,bytes([0x90|k,int(n),max(1,min(127,int(v)))]))); ev.append((sec(s+d),1,bytes([0x80|k,int(n),0])))
    for k in {e[2] for e in events}: ev.append((0,-1,bytes([0xB0|k,91,int(galm*127)]))); ev.append((0,-1,bytes([0xB0|k,93,12])))
    ev.sort(key=lambda e:(e[0],e[1])); 
    def vlq(n):
        b=[n&127]; n>>=7
        while n: b.append((n&127)|128); n>>=7
        return bytes(reversed(b))
    tr=b'\x00\xff\x51\x03'+int(60e6/tempo).to_bytes(3,'big'); t=0
    for q,_,m in ev: tr+=vlq(q-t)+m; t=q
    tr+=vlq(sec(staart))+b'\xff\x2f\x00'
    return b'MThd'+struct.pack('>IHHH',6,0,1,TPQ)+b'MTrk'+struct.pack('>I',len(tr))+tr
def orkest(events,tempo=120,staart=2.0,galm=0.35,naam='x',gain=0.6):
    p=f'/home/claude/klank/werk/{naam}'; open(p+'.mid','wb').write(midi(events,tempo,staart,galm))
    subprocess.run(['fluidsynth','-ni','-q','-g',str(gain),'-r',str(SR),'-o','synth.reverb.active=1','-o','synth.reverb.room-size=0.55','-o','synth.reverb.level=0.7','-o','synth.reverb.damp=0.25','-o','synth.chorus.active=1','-o','synth.polyphony=512','-F',p+'.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',p+'.mid'],check=True,capture_output=True)
    return _laad.__wrapped__(p+'.wav').copy()
