from muziek import *
from muziek import _wav
info=json.load(open('uit/muziek.json'))
for n,o in info.items():
    a=_wav(f'uit/muz_{n}.mp3'); b=int(.1*SR); l=int(o['lus']*SR); x=a[b:b+int(.3*SR)]; y=a[b+l:b+l+int(.3*SR)]; m=min(len(x),len(y)); x,y=x[:m],y[:m]
    sp=np.abs(np.diff(np.concatenate([a[b+l-2000:b+l],a[b:b+2000]]),axis=0)).max(1); st=np.abs(a[b]-a[b+l-1]).max(); r=[20*np.log10(np.sqrt((a[int(t*l/12)+b:int((t+1)*l/12)+b]**2).mean())+1e-9) for t in range(12)]
    print(f'{n:9s} naad-overeenkomst {np.corrcoef(x.ravel(),y.ravel())[0,1]:.3f} sprong {st:.3f} (max stap ernaast {np.median(np.sort(sp)[-20:]):.3f}) piek {np.abs(a).max():.2f} verloop', ' '.join(f'{q:.0f}' for q in r))
