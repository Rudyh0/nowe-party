from basis import *
import json, sys
N={'C':0,'C#':1,'Db':1,'D':2,'Eb':3,'E':4,'F':5,'F#':6,'G':7,'Ab':8,'G#':8,'A':9,'Bb':10,'B':11}
def nt(s): return N[s[:-1]]+12*(int(s[-1])+1)
O=lambda ev,naam,**k:orkest(ev,naam=naam,**k)
info={}
def E(naam,a,doel=-13,g=1.0,**k):   # naam met :n voor varianten
    f=naam.replace(':','_'); d=schrijf(f,a,doel,**k); b=naam.split(':')[0]; info.setdefault(b,{'n':0,'v':g}); info[b]['n']+=1; info[b]['v']=g; print(f'{f:16s} {d:5.2f}s')
# programma's: 9 glockenspiel, 11 vibrafoon, 12 marimba, 13 xylofoon, 14 buisklokken, 47 pauken, 45 pizzicato, 46 harp, 56 trompet, 57 trombone, 58 tuba, 60 hoorn, 61 koper, 48 strijkers, 52 koor
def akk(t,d,noten,pr=61,k=0,v=105): return [(t,d,k,pr,nt(x),v) for x in noten]
# ---- knoppen en menu
E('klik',stapel(S('UIClick_WoodConfirm_OS_01',0),S('click-button-soft',-6)),-19); E('kies',stapel(S('UIClick_CasualMusicalConfirm_OS_01',0),S('click-snap-soft',-8)),-15)
for i in range(13): E(f'bliep:{i}',stapel((O([(0,.12,0,12,60+i,100),(0,.1,1,45,72+i,70)],'bl',staart=.6),0,0)),-17,mono=True)
E('klaar',stapel(S('notification-success-ding-ding',0)),-16); E('meedoen',stapel(S('MUSCStngr_LevelUpMallet_OS_01',0),S('party-popper-pop-with-air-rush',-7)),-14)
for i in range(3): E(f'tik:{i}',stapel(S('tick-1',0,t=[-3,-3.4,-2.6][i]),S('foley-wood-touch',-6,t=5)),-20,mono=True)
E('aftel',stapel((O([(0,.5,0,47,45,120),(0,.4,1,12,69,115),(0,.4,2,45,57,100)],'af',staart=1),0,0),S('impact-medium-soft',-8)),-13)
E('start',stapel((O(akk(0,1.1,['A3','C#4','E4','A4','C#5'],61,0,120)+akk(0,1.1,['A2'],57,1,115)+[(0,.8,2,47,45,125),(0,.1,9,0,49,115),(0,.1,9,0,36,120),(0,1,3,9,93,90)],'st',staart=1.5),0,0)),-11)
E('tijdom',stapel(S('bell_01',0,duur=.5),S('bell_01',0,at=.26,duur=.5),S('bell_01',0,at=.52)),-13); E('zoemer',S('sports-buzzer')[0],-14)
# fluitje: twee hoge tonen met een erwt erin
t=np.arange(int(.75*SR))/SR; am=.62+.38*np.sin(2*np.pi*31*t+1.2*np.sin(2*np.pi*7*t)); w=(np.sin(2*np.pi*(2870*t+6*np.sin(2*np.pi*31*t)/10))+.55*np.sin(2*np.pi*3085*t)+.12*np.sin(2*np.pi*5750*t))*am+filt(rng.normal(size=(len(t),1)),hi=2200,lo=6500)[:,0]*.28; ev=np.minimum(1,t/.018)*np.where((t>.16)&(t<.2),.12,1)*np.minimum(1,(.75-t)/.05); E('fluitje',ruimte(np.stack([w*ev]*2,1),.3,.9),-14)
# ---- munten
for i in range(8): E(f'munt:{i}',stapel(S(['item_coins_01','item_coins_02','item_coins_03','item_coins_04','money-coin-drop','OBJCoin_CoinDrop_OS_01','money-coin-stack','item_coins_02'][i],0,duur=.5,t=[0,1,0,1,2,0,1,3][i]),(O([(0,.3,0,9,84+[0,2,4,5,7,9,11,12][i],95)],'mu',staart=.7),0,-5)),-15,mono=True)
for i in range(3): E(f'muntweg:{i}',stapel(S(['handleCoins2','handleCoins','money-bag-jingle'][i],0,duur=.6,t=-3),S('swipe-fast-soft',-6)),-17,mono=True)
E('kassa',S('cash-register-closing')[0],-14)
# ---- lopen en springen
for i in range(5): E(f'stap:{i}',stapel(S(f'FEETHmn_ShoeSnowWalk_OS_0{i+1}',0,duur=.35)),-22,mono=True)
P=[60,62,64,67,69,72,74,76,79,81,84,86]
for i in range(12): E(f'tegel:{i}',stapel((O([(0,.4,0,12,P[i],112),(0,.3,1,45,P[i]-12,80)],'te',staart=.8),0,0),S(f'FEETHmn_ShoeWoodRun_OS_0{i%5+1}',-5,duur=.25)),-15,mono=True)
for i in range(4): E(f'spring:{i}',stapel(S(f'Swish_{i+1}',-3,t=1),S(f'TOONBoing_BounceCartoony_OS_0{i+1}',-9,duur=.5),S(f'CLOTHMvmt_ClothingMovement_OS_0{i+1}',-7,duur=.3)),-17,mono=True)
for i in range(2): E(f'land:{i}',stapel(S(f'FEETHmn_ShoeSnowLand_OS_0{i+1}',0),S(f'impact-medium-soft',-7,t=-3+i)),-17,mono=True)
for i in range(4): E(f'dobbeltik:{i}',stapel(S(['dieGrab1','dieGrab2','dieThrow1','dieThrow3'][i],0,duur=.09,t=[2,3,4,1][i])),-22,mono=True)
for i in range(2): E(f'dobbelhit:{i}',stapel(S(f'FGHTImpt_PunchRegular_OS_0{i+2}',0),S('Thunk_1',-3),S(f'dieThrow{i+2}',-3,at=.03),S('UIMisc_BelltreeUp_OS_01',-9,at=.04,duur=1.1,t=3)),-12)
# ---- goed, fout en feest
E('goed',stapel(S('MUSCStngr_VictoryMallet_OS_01',0),S('celebration-popper',-8)),-13); E('fout',stapel(S('game-show-buzzer',-4,duur=.9),S('MUSCStngr_LossMallet_OS_01',0)),-14)
F=.135; fan=[]
for i,c in enumerate([['C4','E4','G4','C5']]*3+[['F4','A4','C5','F5'],None,['D4','G4','B4','D5'],['E4','G4','C5','E5']]):
    if c: L=1.5 if i>5 else F*.85; fan+=akk(i*F,L,c[1:],56,0,118)+akk(i*F,L,c[:2],60,1,112)+akk(i*F,L,[c[0]],57,2,115)+[(i*F,L,3,58,nt(c[0])-24,112),(i*F,.1,9,0,38,95+i*4)]
fan+=[(6*F,1.4,4,47,36,125),(6*F,1.4,9,0,49,120),(6*F,1.4,9,0,36,120)]+[(6*F+q*.07,.4,5,9,n,85) for q,n in enumerate([84,88,91,96,100,103])]; E('fanfare',O(fan,'fa',staart=2.2),-11)
ji=[]
for i,c in enumerate([['E4','G4','C5'],['F4','A4','D5'],['G4','B4','E5'],['A4','C5','F5']]): ji+=akk(i*.1,.09 if i<3 else .8,c,56,0,112)+[(i*.1,.3,1,9,nt(c[2])+12,95),(i*.1,.1,9,0,38,80+i*10)]
ji+=[(.3,1,9,0,49,100),(.3,.8,2,57,nt('F3'),105)]; E('jingle',O(ji,'ji',staart=1.6),-13)
E('womp',stapel(S('fail-party-horn-wah-wah',0)),-13); E('powerup',stapel(S('UIMisc_Powerup_OS_01',0),S('shimmering-harp-arpeggio',-6)),-13)
E('jackpot',stapel(S('money-coins-pour',0,duur=2.6),S('success-fanfare',-4),S('celebration-popper',-6),S('money-coins-pour',-4,at=.5,t=2,duur=2.4,p=.5),S('notification-success-sparkle',-7,at=.3)),-11)
E('toverij',stapel(S('magic-shimmer-burst',0),S('UIMisc_BelltreeUp_OS_01',-3)),-14)
for i,(a,b) in enumerate([('5-221568-A-22','stadium-crowd-applause'),('5-221567-A-22','crowd-clapping'),('5-221568-A-22','celebration-applause-big')]): E(f'applaus:{i}',ruimte(stapel(S(a,-1,duur=3.4,vanaf=i*.5),S(b,0,duur=3.4)),.15),-14)
# publiek dat "oooh" roept: een stem, tien keer net anders
oo=stapel(*[S('ooh',-abs(p)*3-3,t=t0,at=at,p=p) for t0,at,p in [(-5,0,-.6),(-3,.03,.5),(-1,.05,0),(1,.02,-.3),(2,.07,.8),(-6,.06,.2),(-2,.09,-.9),(3,.04,.4),(-4,.1,.7),(0,.0,-.7)]]); E('ooh',ruimte(oo,.45,1.4),-14)
for i,n in enumerate(['VOXMale_Male02Hurt_OS_02','VOXFem_Female01Hurt_OS_02','VOXMale_Male01Hurt_OS_03','VOXFem_Female02Hurt_OS_01']): E(f'au:{i}',stapel(S(n,0,t=4)),-17,mono=True)
# ---- weer en rampen
for i,n in enumerate(['5-156999-A-19','5-156999-C-19','4-161519-A-19']): E(f'donder:{i}',stapel(S(n,0),S('sfx100v2_thunder_01',-3),S('cinematic-thunder-big',-4),S('bass-sub-drop-medium',-8)),-10)
E('beving',stapel(S('bfh1_rock_falling_01',-4),S('bfh1_rock_falling_04',-5,at=.6),S('bfh1_rock_falling_06',-5,at=1.2),S('bass-rumble-long',0),S('METLImpt_MetalObjDrop_OS_02',-14,at=.9),S('dishes_01',-12,at=.5),S('dishes_03',-13,at=1.4),S('4-161519-A-19',-7,lo=300)),-10)
for i in range(3): E(f'lach:{i}',ruimte(stapel(S(f'VOXLaff_EvilLaugh_OS_0{i+1}',0,t=-1)),.35,1.5),-12)
# ---- casino
for i in range(3): E(f'hendel:{i}',stapel(S(f'MECHLvr_LeverPull_OS_0{i+1}',0),S('mechanical-ratchet-heavy',-7,duur=.35)),-14)
for i in range(4): E(f'rol:{i}',stapel(S('mechanical-ratchet-light',0,vanaf=i*.05,duur=.05,t=i-2)),-24,mono=True)
for i in range(3): E(f'rolstop:{i}',stapel(S('mechanical-latch-heavy',0,t=i),S('metalLatch',-4),(O([(0,.5,0,14,72+i*4,95),(0,.3,1,9,84+i*4,85)],'rs',staart=.8),0,-4)),-14)
for i in range(6): E(f'kaart:{i}',stapel(S(['cardSlide1','cardSlide3','cardSlide5','cardPlace1','cardPlace3','cardSlide7'][i],0)),-17,mono=True)
for i in range(4): E(f'kras:{i}',stapel(S(['writing-chalk-write','writing-scribble','writing-eraser','writing-pencil-draw'][i],0,duur=.16,vanaf=.12,hi=900)),-22,mono=True)
for i in range(5): E(f'bal:{i}',stapel(S(['chipLay1','chipLay2','chipLay3','chipsCollide1','chipsCollide3'][i],0,duur=.12,t=4+i%3)),-20,mono=True)
E('fiches',S('chipsStack3')[0],-16); E('gokrad',S('mechanical-ratchet-heavy')[0],-16)
for i in range(3): E(f'galop:{i}',stapel(*[S(f'FEETHmn_ShoeDirtRun_OS_0{(i+q)%5+1}',[-2,-1,0][q],at=[0,.085,.165][q],t=-4,duur=.2) for q in range(3)],*[S('foley-wood-touch',-7,at=[0,.085,.165][q],t=-6+q) for q in range(3)]),-19,mono=True)
E('hinnik',S('ANMLHors_HorseNeigh_OS_01')[0],-14)
# ---- knallen en ploffen
for i in range(3): E(f'plof:{i}',stapel(S(['magical-appearance-poof','appear-poof','champagne-cork-pop'][i],0),S('WHSH_WhooshSmall_OS_01',-7)),-14)
for i in range(3): E(f'knal:{i}',ruimte(stapel(S(['cannon_01','cannon_03','bang_04'][i],0),S(['fw_01','fw_03','fw_05'][i],-4),S('boom-hit-strong',-5)),.35,1.6),-9)
E('lont',S('2-117615-B-48',vanaf=1.2,duur=1.4,hi=1500)[0],-18)
for i,n in enumerate(['fw_01','fw_02','fw_04','fw_06','celebration-fireworks']): E(f'vuurwerk:{i}',ruimte(stapel(S(n,0,duur=3.2)),.4,1.8),-15)
for i in range(3): E(f'ballon:{i}',stapel(S('cartoon-balloon-pop',0,t=[0,2,-2][i]),S(['bang_01','bang_02','bang_07'][i],-9,duur=.2,hi=700)),-14,mono=True)
E('pijl',S('WHSH_WhooshSmall_OS_02',t=2)[0],-18)
for i in range(2): E(f'pijlaf:{i}',stapel(S(f'Fast_Rise{["","_Fall"][i]}',-8,duur=.8),S('2-117615-A-48',0,duur=1.1,hi=1100),S('WHSH_WhooshMedium_OS_01',-4)),-15)
E('boomrol',stapel(S('rolling',0,duur=2.2,t=-4,trim=False),S('VEGELeaf_MovementThroughBushes_OS_01',-2),S('VEGELeaf_MovementThroughBushes_OS_02',-3,at=.7)),-15); E('balrol',stapel(S('rolling',0,duur=1.9,t=1,trim=False),S('glass-ding',-14)),-18)
for i in range(3): E(f'schot:{i}',ruimte(stapel(S(['shot_01','shot_02','shot_03'][i],0),S(['bang_03','bang_05','bang_09'][i],-6)),.4,1.3),-11)
# ---- klappen
for i in range(3): E(f'bots:{i}',stapel(S(f'FGHTImpt_PunchHarder_OS_0{i+1}',0),S('wooden_01',-6),S('impact-heavy-soft',-6)),-12)
for i in range(3): E(f'beuk:{i}',stapel(S('FGHTImpt_PunchHardest_OS_01',0,t=i-1),S(f'FGHTImpt_PunchHarder_OS_0{i+2}',-3),S('Thunk_2',-5)),-11)
for i in range(3): E(f'trap:{i}',stapel(S(f'FGHTImpt_Kick_OS_0{i+1}',0),S('impact-medium-firm',-6)),-13,mono=True)
for i in range(3): E(f'kop:{i}',stapel(S(f'FGHTImpt_PunchRegular_OS_0{i+4}',0,t=3),S('foley-plastic-touch',-7)),-16,mono=True)
E('goal',ruimte(stapel(S('5-221567-A-22',0,duur=4),S('stadium-crowd-applause',-2,duur=4),S('5-221568-A-22',-3,at=.2,duur=3.6),S('2-125520-A-43',-10,duur=1.2)),.2),-11)
for i in range(4): E(f'ting:{i}',ruimte(stapel(S(f'METLImpt_MetalHitSurface_OS_0{i+1}',0,t=4),S('tone-ding-high',-7,t=i)),.25,.8),-15,mono=True)
for i,n in enumerate(['GLASBrk_GlassBottleBreak_OS_01','bfh1_glass_breaking_02','bfh1_glass_breaking_05']): E(f'glas:{i}',S(n)[0],-14,mono=True)
E('leeg',S('MECHSwtch_SwitchSmallOff_OS_01')[0],-19,mono=True); E('herlaad',stapel(S('mechanical-latch-light',0),S('mechanical-latch-heavy',-1,at=.17),S('BLLTShel_ShellCasingConcrete_OS_01',-9,at=.1,duur=.6)),-15,mono=True)
# ---- water
for i,n in enumerate(['splash_03','splash_07','splash_12']): E(f'plons:{i}',stapel(S(n,0),S('bubble_01',-12,at=.15)),-14)
for i in range(3): E(f'haspel:{i}',S('mechanical-ratchet-light',vanaf=.03*i,duur=.045,t=3+i)[0],-24,mono=True)
E('beet',stapel(S('splash_05',-3,duur=.5),S('props-shop-bell',0,duur=.9)),-14)
# ---- skeeball
E('rolbal',stapel(S('rolling',0,duur=.95,trim=False),S('FEETHmn_ShoeWoodLand_OS_01',-7)),-17,mono=True)
for i in range(4): E(f'gat:{i}',stapel(S('impact-light-firm',-3),S('chipLay2',-4,at=.03),(O([(0.05+q*.08,.4,0,9,[84,88,91,96][q],105) for q in range(i+1)]+[(0.05+q*.08,.3,1,11,[72,76,79,84][q],90) for q in range(i+1)],'ga',staart=1),0,0)),-14,mono=True)
# ---- spullen
E('toeter',S('2-54086-A-43',duur=1.1)[0],-13); E('fietsbel',stapel(S('props-shop-bell',0,duur=.4,t=5),S('props-shop-bell',0,at=.17,duur=.7,t=5)),-16)
for i in range(3): E(f'whoosh:{i}',S(f'WHSH_WhooshMedium_OS_0{i+1}')[0],-17)
for i in range(4): E(f'zwiep:{i}',S(f'Classic_Swish_{i+1}' if i<3 else 'Slash')[0],-18,mono=True)
for i,n in enumerate(['4-188191-A-29','5-243036-A-29']): E(f'slurp:{i}',S(n,duur=1.1)[0],-17,mono=True)
for i in range(3): E(f'boer:{i}',S(f'HMNBurp_Burp_OS_0{i+1}')[0],-15,mono=True)
E('camera',S('camera-flash-clicks',duur=1)[0],-15,mono=True); E('verf',stapel(S('Scratchy_Fabric_1',0,duur=.45),S('slime_03',-10,duur=.3)),-18,mono=True)
for i in range(3): E(f'sneeuwbal:{i}',stapel(S(f'FEETHmn_ShoeSnowLand_OS_0{i%2+1}',0,t=2+i),S(f'FGHTImpt_PunchRegular_OS_0{i+1}',-6,lo=1800)),-15,mono=True)
for i,n in enumerate(['ANMLDog_DogBark_OS_01','ANMLDog_DogBark_OS_02','3-170015-A-0']): E(f'hond:{i}',S(n,duur=1.4)[0],-14,mono=True)
for i,n in enumerate(['Cat_Meows_-_Food_Time_1','Cat_Meows_-_Food_Time_3','Cat_Meows_-_Trevor']): E(f'kat:{i}',S(n,duur=1.5)[0],-15,mono=True)
for i in range(3): E(f'brul:{i}',ruimte(stapel(S(['roar_01','roar_02','roar_05'][i],0,t=-2)),.2),-12)
for i,n in enumerate(['alien_02','alien_05','alien_09']): E(f'alien:{i}',S(n,duur=1.6)[0],-16)
for i in range(2): E(f'mekker:{i}',S(f'ANMLFarm_Sheep_OS_0{i+1}')[0],-15,mono=True)
E('koe',S('3-163727-A-3',duur=2.4)[0],-16,mono=True); E('deur',S('props-doorbell')[0],-15); E('gordijn',stapel(S('CLOTHMvmt_ClothingMovement_OS_02',0,t=-5),S('whoosh-slow-soft',-3),S('Scratchy_Fabric_2',-9,duur=.8)),-17)
E('net',S('money-card-tap',t=3)[0],-22,mono=True); E('klok',ruimte(S('5-219044-A-46',duur=3.5)[0],.2),-15); E('trein',S('1-88409-A-45',duur=3)[0],-18)
# tromgeroffel: echte snaredrum die steeds harder gaat, met klap op het eind
for i,d in enumerate([1.1,1.4,2.2]):
    ev=[(q,.05,9,0,38 if (k%2) else 40,34+70*(q/d)**1.4+rng.integers(-5,6)) for k,q in enumerate(np.arange(0,d,.043))]+[(d,1.5,9,0,49,122),(d,.5,9,0,36,122),(d,.5,0,47,40,122),(d,.5,9,0,38,118)]; E(f'trommel:{i}',O(ev,'tr',staart=2),-11)
# ---- achtergrond (naadloze lussen): laatste stuk vloeit over in het begin
def lus(a,naam,doel,over=1.2):
    n=int(over*SR); f=np.linspace(0,1,n)[:,None]; k=a[:len(a)-n].copy(); k[:n]=k[:n]*np.sqrt(f)+a[-n:]*np.sqrt(1-f); r=np.concatenate([k,k[:int(.4*SR)]]); r=r-r.mean(0); r*=db(doel)/np.sqrt((r**2).mean()); r=np.clip(r,-.97,.97)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-q:a','6',f'uit/lus_{naam}.mp3'],input=r.astype(np.float32).tobytes(),check=True); info['~'+naam]={'lus':round(len(k)/SR,5)}; print('lus',naam,round(len(k)/SR,2))
def herhaal(a,s,over=.8):
    n=int(over*SR); u=a.copy()
    while len(u)<s*SR: f=np.linspace(0,1,n)[:,None]; u=np.concatenate([u[:-n],u[-n:]*np.sqrt(1-f)+a[:n]*np.sqrt(f),a[n:]])
    return u[:int(s*SR)]
R=laad('CRWDConv_Restaurant_LOOP_01',False); C=herhaal(R,24); slot=stapel(*[S(n,g,at=at,p=p,duur=1.6) for n,at,p,g in [('money-coins-pour',2,-.7,-13),('notification-success-sparkle',5,.6,-15),('mechanical-ratchet-light',7.5,.8,-15),('money-coin-spin',10,-.5,-14),('bell_02',12.5,.7,-20),('chipsHandle3',14.5,-.8,-13),('success-beep',17,.4,-21),('money-coins-pour',19.5,.8,-15),('chipsStack2',21.5,-.3,-14)]]); m=max(len(C),len(slot)); K=np.zeros((m,2)); K[:len(C)]+=C*db(-3); K[:len(slot)]+=slot; lus(K[:24*SR],'casino',-25)
RR=herhaal(laad('RAIN_CityRain_LOOP_01',False),20); W=herhaal(laad('5-117773-A-16',False),20); lus(RR*db(-2)+W*db(-3),'storm',-22)
CR=herhaal(np.concatenate([laad('5-221568-A-22'),laad('5-221567-A-22')]),18); lus(filt(CR,lo=5200)*db(-3)+herhaal(R,18)*db(-6),'stadion',-25)
lus(herhaal(laad('3-117504-A-16',False),16)+herhaal(laad('1-29532-A-16',False),16)*db(-5),'wind',-26); lus(herhaal(laad('WATRLap_WaterLapping_LOOP_01',False),18)+herhaal(laad('AMBLake_LakeShore_LOOP_01',False),18)*db(-6),'water',-26)
lus(herhaal(R,22)*db(-5)+herhaal(laad('MUSCChim_WindChimes_LOOP_01',False),22)*db(-17)+herhaal(laad('3-117504-B-16',False),22)*db(-9),'dorp',-28)
M1=herhaal(laad('VEHCar_CarEngineHigh_LOOP_01',False),16,.4); lus(M1*db(-4)+toon(herhaal(laad('VEHCar_CarEngineHigh_LOOP_01',False),20,.4),3)[:16*SR]*db(-8)+herhaal(CR,16)*db(-9),'race',-27)
json.dump(info,open('uit/info.json','w')); json.dump(sorted(GEBRUIKT),open('gebruikt.json','w'),indent=0)
