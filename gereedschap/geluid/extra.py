# Later toegevoegde effecten: echte schoten (Free Firearm Sound Library, CC0), kegels, scheppen en lava.
# Voegt ze toe aan het bestaande effecten.bin zonder de rest aan te raken.
from basis import *
import basis, json, struct, sys
KLANK='/home/claude/klank'; BIN='/home/claude/nowe-party/assets/geluid/effecten.bin'; G=KLANK+'/bron/geweer/'; nieuw={}
def bewaar(naam,i,a,doel,mono=True,q=4): schrijf(f'{naam}_{i}',a,doel,mono=mono,q=q); nieuw.setdefault(naam,[]).append(open(f'{KLANK}/uit/{naam}_{i}.mp3','rb').read())
def wav(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',G+p,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
# western: M1917-revolver, Ruger Single-Six en een Winchester 1894; elk schot apart uitgeknipt
for i,(f,t) in enumerate([('1917_B_16P.wav',.6),('Ruger_Single_Six_S_11P.wav',.6),('1917_B_24P.wav',1.3),('Model_1894_L_17P.wav',.59),('Ruger_Single_Six_S_14P.wav',5.45),('1917_B_16P.wav',5.97)]):
    a=wav(f); b=a[int((t-.08)*SR):int((t+1.6)*SR)]; e=np.abs(b).max(1); s=int(np.argmax(e>.12*e.max())); b=b[max(0,s-int(.002*SR)):][:int(1.15*SR)]; b=b/np.abs(b).max(); b=env(b,.0008,.55); b=filt(b,hi=42); b=stapel((b,0,0),(filt(b,lo=160),0,1.5)); bewaar('schot',i,env(filt(np.tanh(b*1.5),hi=30),.0008,.4),-10.5,mono=False,q=3)
r=np.random.default_rng(12)
H=[f'impactWood_heavy_00{i}' for i in range(5)]+[f'impactPlank_medium_00{i}' for i in range(5)]+[f'bfh1_wood_hit_0{i}' for i in (1,2,3)]
def tik(at,g,hoog=0): return S(H[r.integers(len(H))],g,t=r.uniform(3,8)+hoog,at=at,hi=250,p=r.uniform(-.6,.6))
for i in range(4): bewaar('kegel',i,stapel(tik(0,0),tik(.012,-5,3)),-15)
for i,n in enumerate((6,12,20)): bewaar('kegels',i,ruimte(stapel(S('impactWood_heavy_002',1,t=-1),tik(0,1),*[tik(abs(r.normal(0,.09+n*.008)),-r.uniform(1,9)) for _ in range(n)],*[tik(.25+r.uniform(0,.45),-r.uniform(9,17),2) for _ in range(n//2)]),.28,.9),-11.5-(2-i)*1.3,mono=False)
bewaar('balrijd',0,filt(stapel(S('rolling',0,t=-5,duur=1.9,trim=False),S('FEETHmn_ShoeWoodLand_OS_01',2,t=-4)),lo=1500),-16)
for i in range(4): bewaar('schep',i,stapel(S(f'FEETHmn_ShoeSnowRun_OS_0{i+1}',0,t=-2+i*.7),S(f'footstep_snow_00{i}',-2,t=-4)),-14)
n=int(1.3*SR); t=np.linspace(0,1,n)[:,None]; sis=filt(r.normal(size=(n,2)),hi=2200)*np.exp(-4.5*t)*(.6+.4*np.abs(filt(r.normal(size=(n,2)),lo=14)*60).clip(0,1)); blub=stapel(*[(np.sin(2*np.pi*np.cumsum(np.linspace(90+z*30,260+z*50,int(.09*SR)))/SR)[:,None]*np.hanning(int(.09*SR))[:,None]*np.ones((1,2)),.05+z*.16,-6) for z in range(5)]); bewaar('lava',0,stapel((sis/np.abs(sis).max(),0,-3),(blub,0,0)),-14)
b=open(BIN,'rb').read(); m=struct.unpack('<I',b[:4])[0]; k=json.loads(b[4:4+m]); d=b[4+m:]; st={}; uit=b''; aantal=dict(k['aantal']); aantal.update({a:len(v) for a,v in nieuw.items()})
for s,(o,l) in k['stuk'].items():
    if s.split(':')[0] in nieuw: continue
    st[s]=[len(uit),l]; uit+=d[o:o+l]
for a,v in nieuw.items():
    for i,x in enumerate(v): st[f'{a}:{i}']=[len(uit),len(x)]; uit+=x
kop=json.dumps({'aantal':aantal,'stuk':st},separators=(',',':')).encode(); open(BIN,'wb').write(struct.pack('<I',len(kop))+kop+uit); print({a:[len(x) for x in v] for a,v in nieuw.items()},len(uit)/1e6,'MB')
