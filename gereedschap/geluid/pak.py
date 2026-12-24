import json,glob,os,re,struct,shutil
U='/home/claude/klank/uit/'; D='/home/claude/nowe-party/assets/geluid/'
info=json.load(open(U+'info.json')); st={}; data=b''
for b,o in info.items():
    if b[0]=='~': continue
    n=o['n'] if os.path.exists(U+f'{b}_0.mp3') else 1
    for i in range(n):
        p=U+(f'{b}_{i}.mp3' if os.path.exists(U+f'{b}_0.mp3') else f'{b}.mp3'); d=open(p,'rb').read(); st[f'{b}:{i}']=[len(data),len(d)]; data+=d
    o['n']=n
kop=json.dumps({'aantal':{b:o['n'] for b,o in info.items() if b[0]!='~'},'stuk':st},separators=(',',':')).encode()
open(D+'effecten.bin','wb').write(struct.pack('<I',len(kop))+kop+data)
for f in glob.glob(U+'muz_*.mp3')+glob.glob(U+'lus_*.mp3'): shutil.copy(f,D)
m=json.load(open(U+'muziek.json')); p='/home/claude/nowe-party/js/host/geluid.js'; s=open(p).read()
reg="// lengte van elke lus in seconden\nconst LUS = { "+', '.join(f"{k}: {v['lus']}" for k,v in m.items())+" };\nconst SFEER = { "+', '.join(f"{k[1:]}: {v['lus']}" for k,v in info.items() if k[0]=='~')+" };\n"
s=re.sub(r"(//LUSSEN\n|// lengte van elke lus in seconden\nconst LUS.*?\nconst SFEER.*?\n)",lambda _:reg,s,flags=re.S); open(p,'w').write(s); print(reg, len(st),'geluiden',len(data)/1e6,'MB')
