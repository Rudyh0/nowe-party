from muziek import *
uit={}
def bouw(naam): 
    def d(f): F[naam]=f
    return d
F={}
SW={'r':'X.xXX.xX','p':'..X...X.','k':'x...o...','z':'..,...,.'}
@bouw('titel')
def titel():
    s=Lied('titel',swing=.62); K=s.o.k; bas=K(CBAS,60,112,25); pno=K(PIANO,44,84,35); git=K(JAZZ,84,70,30); tpt=K(TPT,74,96,50); tpt2=K(BRASS,54,88,50); tbn=K(TBN,40,86,50); sax=K(ALT,50,92,45); ten=K(TEN,78,84,45); vib=K(VIB,90,80,55); glk=K(GLOCK,100,70,60); st=K(STR,64,62,70); hrp=K(HARP,30,76,65); bel=K(BUIS,64,60,80); pau=K(PAUK,64,92,60); klar=K(KLAR,46,80,50); hrn=K(HRN,34,74,60); N=16
    RIFF=['. . . . . G4 A4 B4','. . . . E5 - D5 .','. . . . . . . .','. . E5 G5 A5 - G5 .']*4
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.loop(i,bas,94); s.pad(i,st,62,46 if c%2==0 else 54)
        s.ritme(i,'x.x.x.x.',git,57,50,.4); s.ritme(i,['..x...x.','.x..x...','..x..x..','x..x..x.'][i%4],pno,62,66,.45)
        s.drums(i,{**SW,'j':'x.X.x.X.' if c!=1 else 'xxXxxxXx'}); 
        if c==0: s.melodie(i,m,[(tpt,1,88,.86)]); s.melodie(i,m,[(vib,1,64,1)]); s.lijn(i,hrn,55,56)
        elif c==1: s.melodie(i,m,[(sax,1,86,.92)],3); s.melodie(i,m,[(klar,2,58,.95)]); s.ritme(i,['......xX','X.......','...x..X.','X.....xX'][k%4],tpt2,67,84,.6); s.ritme(i,['......xX','X.......','...x..X.','X.....xX'][k%4],tbn,55,84,.6)
        elif c==2: s.arp(i,'0.2.1.2.4.2.1.2.',hrp,60,54,2); s.melodie(i,m,[(vib,1,80,1),(glk,2,58,1)]); s.lijn(i,ten,52,66); 
        else: s.melodie(i,m,[(tpt,1,98,.88),(sax,0,84,.9)],2); s.melodie(i,m,[(tpt2,1,86,.88)],3); s.melodie(i,RIFF[k],[(tbn,-1,76,.7)]) if k%4<3 else None; s.lijn(i,hrn,55,70); s.noot(bel,i*4,3.5,s.op(i,0)[0]+72,62)
        if k%4==3: s.vul(i,k//4%4 if k<15 else 2,.85)
        if k==0: s.crash(i); s.noot(pau,i*4,1,36,88)
        if k==15: s.gliss(i,hrp,2,True,60)
    P=s.ak*4; return s.maak(P,f)
@bouw('lobby')
def lobby():
    s=Lied('lobby'); K=s.o.k; bas=K(CBAS,60,112,22); pno=K(PIANO,42,86,35); git=K(JAZZ,86,72,28); vib=K(VIB,84,92,55); glk=K(GLOCK,100,70,60); tpt=K(MTPT,72,92,45); tr2=K(TPT,76,90,50); sax=K(ALT,48,92,42); tb=K(TBN,38,84,48); bari=K(BARI,52,76,40); st=K(STR,64,58,70); org=K(ORG,30,62,45); fl=K(FLU,96,72,60); xyl=K(XYL,92,64,45); kl=K(KLAR,40,78,50); N=16; riff=s.stemmen[1]['m']
    CNT=['. . . . . . G5 E5','. . . . . . A5 G5','. . . . . . . .','. E5 G5 A5 G5 E5 D5 C5','. . . . . . C6 A5','. . . . G5 E5 . .','. . . . . F#5 A5 C6','B5 G5 F5 D5 B4 - . .']*2
    BR=[['......xX','........','X..x....','......x.'],['..X...X.','.x.X....','X.....xX','X..x..X.']]
    def f(s,i):
        c,k=divmod(i,N); s.loop(i,bas,96); s.ritme(i,'xxxx',git,57,52,.42); s.ritme(i,['..x..x..','.x..x...','..x...xx','x..x..x.'][i%4],pno,62,68,.4); m=s.mel[k]
        d=dict(SW); d['j']='.X.X' if c!=2 else 'xXxX'; d['b' if 0 else 'z']='..x...x.' if c<2 else '........'; d['s']='........' if c<2 else ['..X...X.','..X..,X.','..X...X,','..X.,.Xo'][k%4]; s.drums(i,d); s.pad(i,st,62,44)
        if c==0: s.melodie(i,m,[(vib,1,86,1),(glk,1,56,1)]); s.melodie(i,CNT[k],[(tpt,0,66,.7)]); s.ritme(i,BR[0][k%4],sax,62,70,.6)
        elif c==1: s.melodie(i,riff[k],[(tpt,1,88,.85)]); s.arp(i,'..2..4..2..4..2.',xyl,60,46); s.lijn(i,kl,57,64); s.ritme(i,'..x...x.',org,60,54,.6)
        elif c==2: s.melodie(i,m,[(sax,1,90,.9)],3); s.melodie(i,m,[(tr2,1,80,.88)],2); s.ritme(i,BR[1][k%4],tb,55,86,.6); s.melodie(i,m,[(bari,0,70,.85)])
        else: s.melodie(i,riff[k],[(tr2,1,94,.85),(sax,0,88,.85)],2); s.melodie(i,m,[(fl,2,62,.95),(vib,1,62,1)]); s.ritme(i,BR[1][(k+1)%4],tb,55,82,.55); s.lijn(i,bari,45,68)
        if k%4==3: s.vul(i,[1,3,0,2][k//4],.8)
        if k==0: s.crash(i,'c' if c else 'S',84)
    return s.maak(s.ak*4,f)
@bouw('bord')
def bord():
    s=Lied('bord',swing=.55); K=s.o.k; bas=K(CBAS,60,112,22); pno=K(PIANO,42,84,34); git=K(JAZZ,86,70,28); vib=K(VIB,82,92,52); mar=K(MAR,98,80,40); fl=K(FLU,92,82,55); wh=K(WHIS,70,64,60); kl=K(KLAR,38,84,48); tpt=K(TPT,74,88,48); mt=K(MTPT,76,84,45); sax=K(ALT,48,90,42); ten=K(TEN,82,84,42); tb=K(TBN,36,82,48); st=K(STR,64,60,70); piz=K(PIZZ,28,84,50); glk=K(GLOCK,104,64,60); fag=K(70,54,82,40); hrn=K(HRN,32,72,60); N=16
    B=['Bbmaj7','Bdim','F6','D7','Gm7','C7','F6','Cm7 F7','Bb6','Bdim','Am7','D7','G7','G7','Gm7','C7']
    MB=['D5 - - - F5 - A5 -','G#5 - - F5 D5 - B4 -','C5 - - - A5 - G5 F5','F#5 - - - - - D5 C5','Bb4 - D5 F5 A5 - G5 -','E5 - - - C5 D5 E5 G5','F5 - - - C5 - A4 -','Eb5 - D5 C5 A4 - Eb5 -','D5 - - - F5 - Bb5 -','B5 - - G#5 F5 - D5 -','C5 E5 G5 B5 A5 - G5 -','F#5 - A5 - C6 - A5 -','B5 - - - A5 G5 F5 D5','B4 D5 F5 A5 G5 - F5 -','Bb5 - A5 G5 F5 - D5 -','E5 - G5 - C6 - - -']
    AW=['. . . . . . . .','. . . . . . F5 E5','D5 . . . . . . .','. . G5 E5 . Bb4 . .','. . . . . . C6 A5','. . . . . . . .','. . . . . . . .','. C5 F5 A5 C6 - A5 -','. . . . . . F5 D5','. . . . . . G#5 F5','. . . . . . . .','. . . F#5 A5 - C6 -','. . . . . . . .','. . . . G5 E5 C5 Bb4','. . . . . . . .','. . D5 E5 F5 G5 A5 Bb5']
    prog=s.ak+s.ak+B+s.ak
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.loop(i,bas,94); s.ritme(i,'xxxx',git,57,48,.42); s.ritme(i,['x..x..x.','..x..x..','.x..x...','..x...x.'][i%4],pno,62,64,.4)
        d={'r':'X.xXX.xX','p':'..X...X.','k':'x...o...','j':'xxxx'}
        if c==0: d={'h':'x.xxx.xx','p':'..X...X.','k':'X...x...','z':['..x...x.','..x..,x.'],'j':'.X.X','w':['...x....','.....x..']}
        if c==3: d['s']=['..X...X.','..X.,.X.','..X..,X.','..X...Xo']
        s.drums(i,d)
        if c==0: s.melodie(i,m,[(vib,0,88,1)]); s.arp(i,'0.2.1.2.',mar,60,56,1); s.melodie(i,AW[k],[(kl,0,70,.8)]); s.pad(i,st,62,40)
        elif c==1: s.melodie(i,m,[(fl,1,84,.9),(wh,1,46,.9)]); s.melodie(i,m,[(vib,0,60,1)]); s.ritme(i,['..x...x.','.x..x.x.'][k%2],piz,64,72,.4); s.lijn(i,hrn,55,62); s.ritme(i,['........','......xX','........','X.......'][k%4],mt,67,78,.6); s.ritme(i,['........','......xX','........','X.......'][k%4],tb,55,78,.6); s.melodie(i,AW[k],[(fag,-1,70,.75)])
        elif c==2: s.melodie(i,MB[k],[(sax,0,92,.95)],2); s.melodie(i,MB[k],[(st,1,60,1),(glk,1,46,1)]); s.pad(i,st,60,56); s.ritme(i,['...x..x.','x.......','...x..xX','X.......'][k%4],tpt,69,80,.5); s.lijn(i,tb,50,66); s.arp(i,'..2.4...2.4.....',mar,60,48)
        else: s.melodie(i,m,[(tpt,0,96,.85)],3); s.melodie(i,m,[(fl,1,72,.9),(glk,1,50,1)]); s.melodie(i,AW[k],[(ten,0,82,.8),(sax,0,76,.8)]); s.ritme(i,['X.......','......xX','..x..X..','X.....xX'][k%4],tb,55,84,.55); s.pad(i,st,64,50)
        if k%4==3: s.vul(i,[1,0,3,2][k//4],.8)
        if k==0: s.crash(i,'c',86)
    return s.maak(prog,f)
@bouw('show')
def show():
    s=Lied('show'); K=s.o.k; bas=K(VBAS,62,110,16); pno=K(PIANO,42,84,30); tpt=K(TPT,76,94,42); tp2=K(BRASS,54,90,42); sax=K(ALT,48,88,38); tb=K(TBN,38,86,42); git=K(MUTE,92,66,24); st=K(STR,64,62,60); org=K(ORG,30,66,36); xyl=K(XYL,96,72,40); pau=K(PAUK,64,84,50); fl=K(PICC,92,64,50); N=8
    CN=['. . . . . . . D5','. . . . . Bb4 D5 F5','. . . . . . . C5','. . . . . C5 F5 A5','. . . . . . . D5','. . . . . Bb5 G5 D5','. . . . . . . .','. . . F5 Bb5 - - .']
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'1.8.1.85' if k%2 else '1.8.5.8.',bas,98,.75); s.ritme(i,'.x.x.x.x',pno,62,72,.45); s.ritme(i,'x.xxx.xx',git,60,50,.3,n=3)
        s.drums(i,{'k':['X..xX...','X...X.x.'],'s':'..X...X.','l':'..x...x.','h':'x,x,x,x,x,x,x,x,','w':'...x..x.','j':'xXxX' if c%2 else '.X.X','n':'........' if c<1 else '..x.....x.x.....','g':'........' if c<1 else '......x.....x..x'})
        s.pad(i,st,64,50)
        if c==0: s.melodie(i,m,[(tpt,0,94,.8)],2); s.melodie(i,CN[k],[(xyl,1,76,.8)])
        elif c==1: s.melodie(i,m,[(sax,0,92,.85)],3); s.melodie(i,m,[(fl,1,56,.8)]); s.ritme(i,['X.......','...x..X.','X.......','..x.X...'][k%4],tb,55,84,.6); s.ritme(i,'x..x..x.',org,62,58,.6)
        elif c==2: s.arp(i,'0.1.2.3.4.3.2.1.',xyl,60,66); s.melodie(i,CN[k],[(tpt,0,82,.8),(sax,-1,78,.8)]); s.ritme(i,'X--.X-X.',org,62,66,.9); s.lijn(i,tb,50,74)
        else: s.melodie(i,m,[(tpt,0,100,.8)],3); s.melodie(i,m,[(tp2,0,84,.8),(fl,1,66,.8),(xyl,1,60,.8)]); s.melodie(i,CN[k],[(sax,0,84,.8)]); s.ritme(i,['X..x..X.','..X...X.'][k%2],tb,55,84,.55)
        if k%4==3: s.vul(i,2 if k==7 else 0,.85)
        if k==0: s.crash(i); s.noot(pau,i*4,1,46,84)
    return s.maak(s.ak*4,f)
@bouw('quiz')
def quiz():
    s=Lied('quiz'); K=s.o.k; bas=K(VBAS,62,112,14); sb=K(CBAS,64,86,30); piz=K(PIZZ,34,90,48); mar=K(MAR,92,82,42); vib=K(VIB,80,84,60); trem=K(TREM,64,62,60); cel=K(CEL,100,74,60); pau=K(PAUK,64,92,50); clo=K(CELLO,42,76,55); ep=K(EP,46,76,45); hb=K(HOBO,76,74,55); koor=K(OOH,64,48,75); N=8
    KL=['A3 - - - B3 - - -','C4 - - - B3 - A3 -','A3 - - - G3 - F3 -','G#3 - - - B3 - - -','C4 - - - B3 - - -','A3 - - - E3 - - -','F3 - - - A3 - - -','G#3 - B3 - D4 - - -']
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'1.1.1.51',bas,96,.55); s.bas(i,'1---5---',sb,70)
        s.arp(i,'0212021202120212' if c!=2 else '02.2.21202.2.312',piz,60,74,.5)
        s.drums(i,{'k':'X.......X.......','y':'x.x.x.x.x.x.x.X.','h':'x,x,X,x,x,x,X,x,','l':'........X.......','z':'....x.......x..,','n':'........' if c==0 else '...x..x.....x...','w':'x...............' if c<2 else 'x.....x.....x...'},.85)
        if c==0: s.melodie(i,m,[(cel,0,70,1)]); s.pad(i,trem,57,36)
        elif c==1: s.melodie(i,m,[(vib,0,84,1)]); s.melodie(i,KL[k],[(clo,0,74,1)]); s.arp(i,'..1...2...1...2.',mar,72,56)
        elif c==2: s.pad(i,trem,64,50); s.pad(i,koor,60,48); s.arp(i,'0.1.2.3.2.1.0.1.',mar,60,66); s.melodie(i,KL[k],[(clo,0,80,1),(hb,1,60,.95)]); s.ritme(i,'..x..x..',ep,62,62,.6)
        else: s.melodie(i,m,[(vib,0,86,1),(hb,0,70,.9)]); s.melodie(i,KL[k],[(clo,0,76,1)]); s.pad(i,trem,62,46); s.ritme(i,'..x..x..',ep,62,60,.6); s.arp(i,'..1...2...1...2.',mar,72,54)
        if k in (0,4): s.noot(pau,i*4,1.5,45 if k==0 else 41,80)
        if k==7: 
            for j,b in enumerate([2,2.5,3,3.25,3.5,3.75]): s.noot(pau,i*4+b,.3,40,56+j*8)
    return s.maak(s.ak*4,f)
@bouw('douwe')
def douwe():
    s=Lied('douwe'); K=s.o.k; tub=K(TUBA,58,112,45); acc=K(ACC,86,84,45); org=K(KERK,64,74,85); fag=K(70,40,96,55); clo=K(CELLO,46,86,60); trem=K(TREM,64,70,65); piz=K(PIZZ,30,86,45); tb=K(TBN,40,88,55); hrn=K(HRN,34,84,65); klr=K(KLAR,80,92,50); xyl=K(XYL,98,72,50); koor=K(KOOR,64,62,80); pau=K(PAUK,64,108,60); bel=K(BUIS,64,72,90); vi=K(STR,70,76,65); N=16
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.oempa(i,tub,98); s.ritme(i,'..x...x.',acc,60,78,.7); s.ritme(i,'..x...x.' if c!=1 else '.xx..xx.',piz,64,74,.5)
        s.drums(i,{'k':'X...X...','s':['..x...x.','..x...xo'],'p':'..x...x.','c':'........','W':'...x....' if c==1 else '........','e':'..x...x.' if c==2 else '........'},.9)
        if k%2==0: s.noot(pau,i*4,1.4,38+(s.op(i,0)[0]-2)%12-(12 if (s.op(i,0)[0]-2)%12>7 else 0),88)
        if c==0: s.melodie(i,m,[(org,0,84,.95),(fag,-1,88,.8)]); s.pad(i,trem,57,48)
        elif c==1: s.melodie(i,m,[(klr,1,84,.8),(xyl,1,70,.8)]); s.melodie(i,m,[(fag,-1,72,.7)]); s.lijn(i,hrn,52,68); s.ritme(i,['........','......xX','........','X.......'][k%4],tb,53,86,.6)
        else: s.melodie(i,m,[(org,0,88,.95),(vi,1,86,.95),(tb,-1,84,.85)]); s.pad(i,koor,60,72); s.pad(i,trem,64,62); s.lijn(i,hrn,52,78)
        if k%8==0: s.noot(bel,i*4,4,62 if k==0 else 57,74); s.crash(i,'C',72)
        if k%8==7:
            for j in range(12): s.noot(pau,i*4+2.5+j*.125,.2,38,52+j*5)
            s.vul(i,2,.75)
    return s.maak(s.ak*3,f,-17)
@bouw('gok')
def gok():
    s=Lied('gok',swing=.35); K=s.o.k; bas=K(CBAS,62,114,20); org=K(16,34,84,40); git=K(CLEAN,90,76,30); sax=K(TEN,74,92,45); mt=K(MTPT,56,86,45); vib=K(VIB,92,78,55); pno=K(PIANO,46,78,34); tb=K(TBN,38,78,45); st=K(STR,64,52,65); N=8
    AW=['. . . . . . . .','. . . . . . A4 B4','. . . . . . . .','. . . . . C5 B4 G4','. . . . . . . .','. . . . . . . G5','. . D5 E5 . F5 . .','. . . . . . . .']
    prog=s.ak*4
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'1..1.571' if k%2==0 else '1.,1.567'.replace(',','.'),bas,98,.85); s.ritme(i,['..x..x.x','.x..x...'][k%2],pno,62,64,.4); s.ritme(i,'..,X.,.X'.replace(',','x'),git,62,56,.22,n=3)
        s.drums(i,{'k':['X..x..X.','X..x.xX.'],'s':['..X...X.','..X..,X,'],'h':'x,xxx,xx','n':'..x...x...x..x..','g':'x......x........','w':'.....x..','q':'........' if c<2 else 'x.x.xx.xx.x.xx.x','Q':'........' if c<2 else '.x.x..x..x.x..x.'},.85)
        if c==0: s.melodie(i,m,[(org,0,82,.9)]); s.pad(i,st,62,40)
        elif c==1: s.melodie(i,m,[(sax,0,92,.9)]); s.melodie(i,AW[k],[(mt,0,78,.8)]); s.pad(i,org,62,44); s.pad(i,st,62,44)
        elif c==2: s.ritme(i,'X--x--X-',org,64,66,.8); s.arp(i,'0.2.3.2.4.3.2.0.',vib,60,68,1.5); s.melodie(i,AW[k],[(sax,0,84,.85)]); s.lijn(i,tb,50,72)
        else: s.melodie(i,m,[(mt,0,90,.85),(sax,0,84,.85)],1); s.melodie(i,m,[(vib,1,58,1)]); s.ritme(i,['......xX','X.......'][k%2],tb,55,82,.6); s.pad(i,org,62,46)
        if k%4==3: s.vul(i,[0,3][k//4],.7)
        if k==0: s.crash(i,'c',74)
    return s.maak(prog,f)
@bouw('race')
def race():
    s=Lied('race'); K=s.o.k; bas=K(PBAS,62,112,12); gL=K(DRIVE,22,84,24); gR=K(DRIVE,106,84,24,'r'); lead=K(DIST,68,86,40); sax=K(TEN,80,86,38); br=K(BRASS,50,92,40); tp=K(TPT,76,86,40); org=K(18,40,78,34); pno=K(PIANO,88,80,28); N=8
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'11553355',bas,104,.85)
        for kk in (gL,gR):   # chuck-berry-riff: kwint en sext om en om
            for a in range(8): r,_=s.op(i,a/2); q=40+r-4 if r>=4 else 40+r+8; s.noot(kk,i*4+a/2,.42,q,86,.005); s.noot(kk,i*4+a/2,.42,q+(9 if a%4 in(2,3) else 7),80,.005)
        s.drums(i,{'k':['X.x.X.x.','X.xxX.x.'],'s':['..X...X.','..X...Xx'],'h':'xxxxxxxx' if c%2==0 else '........','R':'........' if c%2==0 else 'X.x.X.x.','j':'..X...X.','b':'x.x.x.x.' if c==2 else '........'})
        s.ritme(i,'xxxxxxxx',pno,69,66,.4,n=3) if c>=1 else None
        if c==0: s.melodie(i,m,[(lead,0,84,.85)]); s.ritme(i,['X.......','......xX','........','X..X....'][k%4],br,64,92,.5)
        elif c==1: s.melodie(i,m,[(sax,0,96,.85)],1); s.melodie(i,m,[(tp,0,78,.8)]); s.pad(i,org,64,62)
        elif c==2: s.ritme(i,['X.x..X..','..X.x.X.'][k%2],br,64,96,.4); s.ritme(i,['X.x..X..','..X.x.X.'][k%2],tp,72,88,.4); s.pad(i,org,66,72); s.melodie(i,m,[(lead,1,64,.8)]) if k>3 else None
        else: s.melodie(i,m,[(lead,0,88,.85),(tp,0,90,.8),(sax,0,88,.85)]); s.ritme(i,['X.......','......xX','...x..X.','X..X....'][k%4],br,64,92,.5); s.pad(i,org,64,60)
        if k%4==3: s.vul(i,[3,2][k//4],1)
        if k==0: s.crash(i,'c',104)
    return s.maak(s.ak*4,f,-17)
@bouw('western')
def western():
    s=Lied('western'); K=s.o.k; bas=K(CBAS,62,108,28); ban=K(BANJO,96,86,30); git=K(STAAL,30,84,34); git2=K(NYL,84,70,40); wh=K(WHIS,66,86,75); harm=K(HARM,44,88,55); vio=K(VIO2,88,84,48); tr=K(CLEAN,40,86,60); tpt=K(TPT,74,92,60); st=K(STR,64,72,75); koor=K(KOOR,64,70,80); bel=K(BUIS,64,76,90); pau=K(PAUK,64,92,60); xyl=K(MAR,98,60,40); N=16
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'1...5...' if k%2 else '1..1.5..',bas,96,.9); s.arp(i,'0.12.1230.12.123',ban,60,70 if c else 78,1.2); s.ritme(i,'x.xxx.xx',git,57,62,.7,rol=.012,n=3)
        s.drums(i,{'k':'X...X...','W':'X.xxX.xxX.xxX.xx','w':'..x...x...x...x.','z':'..x...x.','x':'xxxxxxxx','l':'......X.' if c else '........','e':'..x...x.' if c==2 else '........'},.8)
        if c==0: s.melodie(i,m,[(wh,1,92,.95)]); s.lijn(i,git2,55,58)
        elif c==1: s.melodie(i,m,[(harm,0,90,.95),(vio,1,70,.95)]); s.pad(i,st,62,56); s.melodie(i,m,[(tr,-1,70,1)]) 
        else: s.melodie(i,m,[(tpt,0,98,.92),(wh,1,70,.95)],1); s.pad(i,koor,62,82); s.pad(i,st,66,76); s.lijn(i,harm,57,60); s.arp(i,'0.12.1230.12.123',xyl,60,52)
        if k%8==0: s.noot(bel,i*4,4,69 if k==0 else 64,72); s.noot(pau,i*4,1.5,45,86)
        if k==0: s.crash(i,'C',76)
        if k%8==7: s.vul(i,2,.7)
    return s.maak(s.ak*3,f)
@bouw('vissen')
def vissen():
    s=Lied('vissen'); K=s.o.k; bas=K(CBAS,62,106,28); nyl=K(NYL,38,96,40); ny2=K(NYL,96,72,45,'b'); vib=K(VIB,82,88,60); fl=K(FLU,72,92,55); ep=K(EP,50,76,45); st=K(STR,64,58,70); sax=K(TEN,70,84,50); pf=K(PANF,94,70,60); mar=K(MAR,100,66,40); hrp=K(HARP,28,70,65); N=8
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'1..5.1.5' if k%2==0 else '1..5..5.',bas,90,1); s.ritme(i,['x..x..x...x..x..','..x..x..x..x..x.'][k%2],nyl,60,70,.9,rol=.006); s.arp(i,'0...2.1...3.2...',ny2,60,50,2)
        s.drums(i,{'x':'xoXoxoXoxoXoxoXo','z':['x..x..x...x..x..','..x..x..x..x..x.'],'k':'x..xx..x','p':'..x...x.','n':'......x.......xx','N':'..x.......x.....','D':'x...........','d':'......x.....'},.62)
        s.pad(i,st,64,46); s.pad(i,ep,60,46)
        if c==0: s.melodie(i,m,[(vib,0,82,1)])
        elif c==1: s.melodie(i,m,[(fl,0,88,.95)]); s.melodie(i,m,[(vib,-1,54,1)]); s.lijn(i,sax,52,54)
        elif c==2: s.arp(i,'0.1.2.3.4.3.2.1.',hrp,60,60,2); s.lijn(i,fl,72,74); s.arp(i,'..0..1..2..1....',mar,72,52)
        else: s.melodie(i,m,[(sax,0,86,.95),(pf,1,66,.95)]); s.lijn(i,fl,72,58); s.melodie(i,m,[(vib,0,56,1)])
        if k==7: s.gliss(i,hrp,2.5,True,50)
        if k%8==7: s.vul(i,1,.45)
    return s.maak(s.ak*4,f,-18)
@bouw('strijd')
def strijd():
    s=Lied('strijd'); K=s.o.k; bas=K(VBAS,62,108,14); clo=K(STR,44,88,45); hrn=K(HRN,40,96,60); tpt=K(TPT,76,98,52); tb=K(TBN,36,96,50); tub=K(TUBA,60,92,45); koor=K(KOOR,64,82,80); vi=K(STR,84,86,60,'v'); git=K(DIST,22,62,30); gt2=K(DIST,106,62,30,'r'); pau=K(PAUK,64,110,55); xyl=K(XYL,98,66,45); N=8
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'1.11.111',bas,104,.8); s.bas(i,'1111111111111111',clo,78,.55)
        for kk in (git,gt2):
            for a,x in enumerate('X..X..X.'):
                if x=='X': r,_=s.op(i,a/2); q=38+(r-2)%12; s.noot(kk,i*4+a/2,.9 if a<6 else .5,q,88); s.noot(kk,i*4+a/2,.9 if a<6 else .5,q+7,84)
        s.drums(i,{'k':['X..X..X.','X..X.XX.'],'s':'..X...X.','h':'xxxxxxxx','t':'x.xx..xx' if c%2==0 else 'x.xxx.xxx.xx..xx','f':'X......x','j':'..X...X.'},.95); s.noot(pau,i*4,.9,38+(s.op(i,0)[0]-2)%12-(12 if (s.op(i,0)[0]-2)%12>8 else 0),96)
        if c==0: s.melodie(i,m,[(tpt,0,98,.85),(hrn,-1,90,.9)]); s.ritme(i,'X..X..X.',tb,53,88,.6)
        elif c==1: s.melodie(i,m,[(vi,0,92,.9),(vi,1,80,.9)]); s.pad(i,koor,62,84); s.melodie(i,m,[(tb,-1,88,.85)]); s.arp(i,'0121012101210121',xyl,72,56)
        elif c==2: s.arp(i,'0123012301230123',vi,60,82,.8); s.lijn(i,hrn,52,92); s.lijn(i,tpt,64,84,4); s.pad(i,koor,60,78); s.bas(i,'1---5---',tub,88)
        else: s.melodie(i,m,[(tpt,0,102,.85),(tb,-1,94,.85),(hrn,-1,94,.9)],1); s.melodie(i,m,[(vi,1,84,.9)]); s.pad(i,koor,62,88); s.bas(i,'1---1---',tub,90)
        if k%4==3: s.vul(i,2,1)
        if k==0: s.crash(i,'c',108)
        if k==4: s.crash(i,'C',92)
    return s.maak(s.ak*4,f,-17)
@bouw('kermis')
def kermis():
    s=Lied('kermis'); K=s.o.k; tub=K(TUBA,58,108,30); acc=K(ACC,88,82,36); or1=K(ORG,46,84,40); pic=K(PICC,84,80,48); org=K(20,60,82,45); xyl=K(XYL,98,80,40); glk=K(GLOCK,30,74,55); kl=K(KLAR,40,86,42); box=K(BOX,96,72,60); tpt=K(TPT,74,84,45); tb=K(TBN,36,80,42); piz=K(PIZZ,34,80,45); fl=K(FLU,80,80,50); N=16
    TEG=['. . C5 E5 . .','. . E5 G5 E5 .','. . B4 D5 . .','. . D5 F5 D5 .','. . B4 D5 . .','. . D5 F5 D5 .','. . C5 E5 . .','. C5 E5 G5 C6 .','. . C5 E5 . .','. . E5 G5 E5 .','. . C5 F5 . .','. . F5 A5 F5 .','. . D5 F5 A5 .','. . E5 G5 E5 .','. . F5 D5 B4 .','C6 G5 E5 C5 - .']
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.oempa(i,tub,98); s.ritme(i,'.xx',acc,62,74,.45); s.ritme(i,'.xx',or1,62,60,.4)
        s.drums(i,{'k':'X..','s':'.xo','j':'x.x','S':'........' if k%4 else 'x..','l':'.xx' if c==1 else '...','d':'x.x' if c==2 else '...'},.75)
        if c==0: s.melodie(i,m,[(org,1,84,.85),(pic,1,64,.85)]); s.melodie(i,TEG[k],[(kl,0,70,.6)])
        elif c==1: s.melodie(i,m,[(tpt,1,78,.8),(kl,0,84,.85)],1); s.melodie(i,TEG[k],[(xyl,1,74,.7)]); s.lijn(i,tb,50,70,3)
        elif c==2: s.melodie(i,m,[(box,1,90,1),(glk,1,70,1),(fl,1,64,.9)]); s.arp(i,'012321',piz,60,68)
        else: s.melodie(i,m,[(org,1,90,.85),(tpt,1,72,.8),(pic,1,70,.85)],1); s.melodie(i,TEG[k],[(xyl,1,72,.7),(kl,0,76,.6)]); s.lijn(i,tb,50,74,3)
        if k==0: s.crash(i,'c',84)
        if k%8==7: 
            for j in range(6): s.noot(9,i*3+1.5+j*.25,.1,38,46+j*8)
    return s.maak(s.ak*4,f)
@bouw('voetbal')
def voetbal():
    s=Lied('voetbal'); K=s.o.k; bas=K(VBAS,62,110,14); br=K(BRASS,50,94,40); tpt=K(TPT,78,92,42); tb=K(TBN,34,88,42); sax=K(ALT,46,86,38); pno=K(PIANO,86,82,28); pic=K(PICC,92,70,48); wh=K(WHIS,40,66,60); org=K(16,44,70,36); st=K(STR,64,62,60); koor=K(KOOR,64,56,75); N=8
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'1..1.15.' if k%2==0 else '1..5.18.',bas,102,.85); s.ritme(i,'x.xx.xx.',pno,64,74,.5)
        s.drums(i,{'k':'X...X...','T':'..x..x..x..x..x.','f':'X.......x..x....','s':'..,,x.,x..x,x.xX','h':'xXxxxXxxxXxxxXxx','l':'..X...X.','b':'x.xx.x.x.x.xx.x.' if c else 'x..x..x.x.x..x..','x':'xxxxxxxxxxxxxxxx','n':'...x..x....x.x..'},.8); s.pad(i,st,64,48)
        if c==0: s.melodie(i,m,[(br,0,92,.8)],1); s.melodie(i,m,[(wh,1,58,.9)])
        elif c==1: s.melodie(i,m,[(sax,0,92,.85),(pic,1,70,.85)],1); s.ritme(i,['X.......','..x..X..','X.......','x.x.X...'][k%4],tb,55,86,.5); s.ritme(i,'x..x..x.',org,64,60,.5)
        elif c==2: s.pad(i,koor,64,80); s.ritme(i,['X..x..x.','x..X....'][k%2],br,64,90,.5); s.ritme(i,['X..x..x.','x..X....'][k%2],tpt,71,86,.5); s.lijn(i,sax,62,80)
        else: s.melodie(i,m,[(tpt,0,98,.8)],2); s.melodie(i,m,[(pic,1,72,.85),(sax,0,84,.85)]); s.ritme(i,['X.......','..x..X..','X..x....','x.x.X...'][k%4],tb,55,88,.5); s.pad(i,koor,64,64)
        if k%4==3: s.vul(i,[3,2][k//4],.95)
        if k==0: s.crash(i,'c',96)
    return s.maak(s.ak*4,f)
@bouw('spanning')
def spanning():
    s=Lied('spanning'); K=s.o.k; trem=K(TREM,64,98,70); lo=K(STR,50,92,70); clo=K(CELLO,44,92,60); bs=K(43,62,104,45); piz=K(PIZZ,34,86,55); cel=K(CEL,98,74,70); hrp=K(HARP,28,72,70); koor=K(KOOR,64,80,85); pau=K(PAUK,64,112,60); hrn=K(HRN,38,82,70); bel=K(BUIS,64,72,90); N=4
    MM=['D4 - - - F4 - E4 -','D4 - - - B3 - D4 -','F4 - - - D4 - Bb3 -','A3 - - - C#4 - E4 -','A4 - - - G#4 - A4 -','F4 - - - D4 - B3 -','Bb3 - D4 - F4 - Bb4 -','A4 - G4 - E4 - C#4 -']
    def f(s,i):
        c,k=divmod(i,N); s.pad(i,trem,62,56+c*8); s.bas(i,'1...1...',bs,96,1); s.arp(i,'0.1.2.1.' if c<2 else '0212021202120212',piz,60,68,.7)
        s.drums(i,{'k':'x..x....','y':'x.......x.......' if c<2 else 'x...x...x...x...'},.8); s.noot(pau,i*4,1.6,38,92); s.noot(pau,i*4+.75,1,38,64)
        s.melodie(i,MM[(i)%8],[(clo,0,84,1)]); 
        if c>=1: s.melodie(i,MM[i%8],[(cel,2,58,1)])
        if c>=2: s.pad(i,koor,60,70+c*4); s.lijn(i,hrn,50,74); s.arp(i,'0.1.2.3.4.3.2.1.',hrp,60,54,2)
        if k==0: s.noot(bel,i*4,4,62,70); s.crash(i,'C',58)
        if i==len(s.prog)-1:
            for j in range(16): s.noot(pau,i*4+2+j*.125,.2,33,44+j*4)
    return s.maak(s.ak*4,f,-18.5)
@bouw('finale')
def finale():
    s=Lied('finale',swing=.3); K=s.o.k; tub=K(TUBA,58,104,40); bas=K(CBAS,62,96,25); pno=K(PIANO,42,86,35); tpt=K(TPT,76,98,52); tp2=K(BRASS,52,90,50); tb=K(TBN,36,90,50); hrn=K(HRN,32,86,65); sax=K(ALT,48,88,42); fl=K(FLU,92,78,58); glk=K(GLOCK,102,76,62); bel=K(BUIS,64,78,85); st=K(STR,64,80,72); koor=K(KOOR,64,66,82); hrp=K(HARP,26,78,65); pau=K(PAUK,64,100,60); vib=K(VIB,86,74,55); N=16
    TG=['. . B4 D5 . .','. . C5 E5 G5 .','. . C#5 E5 . .','. . A4 C5 F#5 .','. . D#5 F#5 . .','. . G4 B4 E5 .','. . G4 A4 C5 .','. B4 D5 G5 - .','. . D5 B4 . .','. . C5 A4 . .','. . C#5 E5 G5 .','. . F#5 D5 A4 .','. . B4 D5 . .','. . D5 G5 B5 .','. . E5 F#5 A5 .','G5 D5 B4 G4 - .']
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.oempa(i,tub,92); s.bas(i,'1-5-3-' if k%2 else '1---5-',bas,82); s.ritme(i,'.xx',pno,62,72,.5)
        s.drums(i,{'k':'X..','s':'.xx','j':'xxXxxx','r':'X.xX.x','p':'.x.'},.8); s.pad(i,st,64,62)
        if c==0: s.melodie(i,m,[(tpt,1,92,.88)],2); s.arp(i,'012345',glk,60,58); s.lijn(i,hrn,52,68,3)
        elif c==1: s.melodie(i,m,[(fl,2,72,.92),(vib,1,82,1)]); s.melodie(i,m,[(sax,1,76,.9)],2); s.arp(i,'012345432101',hrp,60,60,2); s.melodie(i,TG[k],[(tb,-1,72,.7)])
        else: s.melodie(i,m,[(tpt,1,102,.88),(tp2,1,90,.88)],3); s.melodie(i,m,[(fl,2,76,.92),(glk,1,66,1)]); s.pad(i,koor,64,86); s.melodie(i,TG[k],[(hrn,0,82,.8),(tb,-1,82,.7)]); s.noot(bel,i*3,3,67+[0,5,2,7][k%4],66)
        if k in (0,8): s.crash(i,'c' if k==0 else 'C',94); s.noot(pau,i*3,1,43,92)
        if k==15:
            for j in range(12): s.noot(pau,i*3+1.5+j*.125,.2,38,50+j*5); s.noot(9,i*3+1.5+j*.125,.1,38,46+j*5)
        if k==7: s.gliss(i,hrp,1,True,62)
    return s.maak(s.ak*3,f,-17)
@bouw('spring')
def spring():
    s=Lied('spring'); K=s.o.k; bas=K(PBAS,62,112,14); git=K(CLEAN,94,82,26); org=K(16,36,78,34); tpt=K(TPT,76,94,40); sax=K(TEN,48,92,38); tb=K(TBN,34,90,40); pno=K(PIANO,84,78,28); xyl=K(XYL,100,78,40); fl=K(PICC,90,66,48); br=K(BRASS,56,84,40); wh=K(WHIS,40,64,55); N=16
    TG=['. . . . . . . G4','. . . . . . . A4','. . . . . . . .','. . . . . B4 D5 F5','. . . . . . . G4','. . . . . . C5 E5','. . . . . . . .','. C5 E5 G5 . . . .','. . A4 C5 . . A4 .','. . G4 C5 . . G4 .','. . F#4 A4 . . D5 .','. . . . . . D5 F5','. . . . A4 . . .','. . . . A4 . . .','. . . . . . . .','. . . . . . . .']
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'1.3.5.6.' if k%2==0 else '8.5.3.5.',bas,102,.9); s.ritme(i,'.x.x.x.x',git,66,80,.3); s.ritme(i,'.x.x.x.x',pno,62,66,.35); s.ritme(i,'.xxx.xxx.xxx.xxx' if c==1 else '.x.x.x.x',org,64,54,.35)
        s.drums(i,{'k':['X...X...','X...X..x'],'z':'..X...X.','s':'..o...o.' if c<2 else '..X...X.','h':'x,x,x,x,x,x,x,x,','o':'........' if c<2 else '.x.x.x.x','w':'x..x..x.x..x.x..' if c%2==0 else '........','b':'X...x...' if c==1 else '........','x':'xxxxxxxx'},.9)
        if c==0: s.melodie(i,m,[(tpt,0,92,.75),(sax,-1,86,.75)]); s.melodie(i,TG[k],[(xyl,1,76,.7)])
        elif c==1: s.melodie(i,m,[(sax,0,94,.8)],1); s.melodie(i,m,[(wh,1,56,.85),(xyl,1,64,.7)]); s.ritme(i,['X.......','......xX','X.......','..x.X...'][k%4],tb,55,88,.5); s.melodie(i,TG[k],[(tpt,0,82,.7)])
        else: s.melodie(i,m,[(tpt,0,98,.75),(tb,-1,90,.75)],2); s.melodie(i,m,[(fl,1,68,.8),(sax,0,88,.78)]); s.ritme(i,['X.......','...x..X.'][k%2],br,60,84,.5)
        if k%4==3: s.vul(i,[1,3,0,2][k//4],.95)
        if k in (0,8): s.crash(i,'c' if k==0 else 'S',96)
    return s.maak(s.ak*3,f,-17)
@bouw('bowl')
def bowl():   # skeeball: rock-'n-roll uit een snackbar met jukebox
    s=Lied('bowl',swing=.5); K=s.o.k; bas=K(CBAS,62,114,18); pno=K(PIANO,40,92,28); gt=K(CLEAN,92,84,30); lead=K(DRIVE,74,78,34); ten=K(TEN,52,98,38); alt=K(ALT,60,86,38); bar=K(BARI,46,92,34); tpt=K(TPT,78,86,40); org=K(18,84,62,34); koor=K(OOH,64,62,60); xyl=K(XYL,100,62,40); N=12
    AW=['. . . . . . . .','. . . . . . . G4','. . . . . . . .','. . . . Bb4 C5 E5 -','. . . . . . . .','. . . . F5 D5 C5 -','. . . . . . . .','. . . . E5 C#5 A4 -','. . . . . . . .','. . . . . . . .','. . . . . . . .','. . . . . . . .']
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'1.3.5.6.' if k%2==0 else '8.6.5.3.',bas,104,.92); s.bas(i,'1.3.5.6.' if k%2==0 else '8.6.5.3.',bar,78,.5) if c==2 else None
        s.ritme(i,'xxxxxxxx',pno,68,70,.4,n=3); s.ritme(i,'..X...X.',gt,64,82,.35)
        s.drums(i,{'k':['X..xX...','X...X.x.'],'s':['..X...X.','..X...Xo'],'r':'X.xXX.xX' if c!=1 else '........','h':'xxxxxxxx' if c==1 else '........','l':'..X...X.','j':'..x...x.'},.95)
        if c==0: s.melodie(i,m,[(ten,0,96,.82)]); s.melodie(i,AW[k],[(lead,0,78,.8)]); s.pad(i,koor,62,52)
        elif c==1: s.melodie(i,m,[(lead,0,90,.85)]); s.melodie(i,m,[(xyl,1,56,.7)]); s.ritme(i,['X.......','...x..X.','X.......','..x.X...'][k%4],alt,62,82,.5); s.ritme(i,['X.......','...x..X.','X.......','..x.X...'][k%4],tpt,70,80,.5); s.pad(i,org,62,56)
        else: s.melodie(i,m,[(ten,0,100,.82),(alt,0,84,.82)],2); s.melodie(i,m,[(tpt,0,88,.75)]); s.melodie(i,AW[k],[(lead,1,80,.8)]); s.pad(i,koor,62,60)
        if k in (3,11): s.vul(i,[1,3,2][c],1)
        if k==0: s.crash(i,'c',100)
        if k==11: s.gliss(i,pno,3,True,76,72,8)
    return s.maak(s.ak*3,f,-17)
@bouw('teken')
def teken():   # teken en raad: zwierige zigeunerjazz van een straatschilder
    s=Lied('teken',swing=.5); K=s.o.k; bas=K(CBAS,62,112,22); g1=K(STAAL,30,86,28); g2=K(NYL,96,80,28,'2'); acc=K(ACC,78,88,42); vio=K(VIO2,48,92,48); vl2=K(VIOOL,48,70,55); kl=K(KLAR,84,90,45); solo=K(NYL,60,104,38); piz=K(PIZZ,36,84,46); mar=K(MAR,100,66,42); fl=K(FLU,90,72,55); box=K(CEL,100,62,60); N=16
    AW=['. . . . . . . .','. . . . . G4 A4 Bb4','. . . . . . . .','. . . . . D5 E5 F#5','. . . . . . . .','. . . . . . . .','. . . . . . . .','. . . . . . G5 F5','. . . . . . . .','. . . . . Eb5 D5 C5','. . . . . . . .','. . G5 F#5 G5 - - -','. . . . . . . .','. . . . . . . .','. . . . . . . .','. . . . . . . .']
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.loop(i,bas,94) if c==2 else s.bas(i,'1...5...',bas,98,.8); s.ritme(i,'x.X.x.X.',g1,60,78,.28,rol=.008); s.ritme(i,'x.X.x.Xx',g2,64,62,.25,rol=.01)
        s.drums(i,{'z':'..x...x.','p':'..X...X.','x':'x.xxx.xx','l':'........' if c<2 else '..x...x.','w':['........','.....x.x'] if c==1 else '........'},.7)
        if c==0: s.melodie(i,m,[(acc,0,88,.9)]); s.melodie(i,AW[k],[(kl,0,78,.85)]); s.arp(i,'..1...2.',piz,60,58,.7)
        elif c==1: s.melodie(i,m,[(kl,0,92,.9)]); s.melodie(i,AW[k],[(solo,1,92,1)]); s.arp(i,'0.2.1.2.',piz,60,70,.6); s.melodie(i,m,[(box,1,44,1)]); s.lijn(i,acc,55,58)
        elif c==2: s.melodie(i,m,[(solo,0,104,1),(solo,1,80,1)]); s.arp(i,'..1.2.1...1.2.3.',mar,60,56); s.lijn(i,vl2,60,62)
        else: s.melodie(i,m,[(vio,0,96,.95),(acc,0,80,.9)],1); s.melodie(i,m,[(fl,1,68,.9)]); s.melodie(i,AW[k],[(kl,0,84,.85)]); s.lijn(i,vl2,60,58)
        if k==0: s.crash(i,'S',60)
        if k%8==7: s.vul(i,1,.6)
    return s.maak(s.ak*4,f,-18)
@bouw('sneeuw')
def sneeuw():   # sneeuwballengevecht: jagende galop met arrenbellen
    s=Lied('sneeuw'); K=s.o.k; bas=K(TUBA,60,106,30); cb=K(PIZZ,66,98,30,'b'); ban=K(BANJO,96,88,28); bal=K(NYL,30,86,34); tpt=K(TPT,76,94,40); br=K(BRASS,52,92,42); hrn=K(HRN,36,88,55); tb=K(TBN,42,88,40); pic=K(PICC,90,72,48); xyl=K(XYL,100,84,38); glk=K(GLOCK,30,72,58); st=K(STR,64,74,60); vio=K(VIOOL,50,86,50); kl=K(KLAR,80,86,40); koor=K(KOOR,64,72,75); pau=K(PAUK,64,102,50); N=16
    AW=['. . . . . . . .','. . . . . . C6 B5','. . . . . . . .','. . . . . C5 D5 E5','. . . . . . . .','. . . . . . . .','. . . . . . . .','. . . . A5 - . .','. . . . . . . .','. . . . . . . .','. . . . . . . .','. . . . . G4 A4 B4','. . . . . . . .','. . . . . . . .','. . . . . . . .','. . . . E4 F#4 G#4 B4']
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'1...5...',bas,102,.6); s.bas(i,'1.5.1.5.',cb,86,.5); s.ritme(i,'.x.x.x.x',ban,64,82,.35); s.ritme(i,'.x.x.x.x',bal,60,70,.4)
        s.drums(i,{'k':'X...X...','s':['..X...X.','..X...Xx'] if c else '..x...x.','j':'XxXxXxXx','e':'x.x.x.x.','p':'.x.x.x.x','w':'x..x..x.x..x..x.' if c==2 else '........'},.85)
        if k%4==0: s.noot(pau,i*4,1.2,45 if k<8 else 41,90)
        if c==0: s.melodie(i,m,[(xyl,0,92,.7),(kl,0,80,.75)]); s.melodie(i,AW[k],[(pic,0,74,.7)]); s.pad(i,st,62,44)
        elif c==1: s.melodie(i,m,[(tpt,0,96,.75)],1); s.melodie(i,m,[(glk,1,58,1)]); s.lijn(i,hrn,53,70); s.ritme(i,['X.......','......xX','X..x....','X...X...'][k%4],tb,55,86,.5); s.melodie(i,AW[k],[(vio,0,86,.8)])
        elif c==2: s.melodie(i,m,[(vio,0,96,.85),(st,1,70,.9)]); s.melodie(i,m,[(hrn,-1,86,.9)]); s.arp(i,'0123210123212321',xyl,60,64,.8); s.pad(i,koor,62,70)
        else: s.melodie(i,m,[(tpt,0,100,.75),(br,0,90,.75)],2); s.melodie(i,m,[(pic,1,74,.8),(xyl,1,76,.7)]); s.ritme(i,['X..x..X.','X.....xX'][k%2],tb,55,88,.5); s.melodie(i,AW[k],[(hrn,0,88,.8)]); s.pad(i,koor,62,62)
        if k%8==7: s.vul(i,[3,2][k//8],1)
        if k in (0,8): s.crash(i,'c' if k==0 else 'S',98)
        if k==15:
            for j in range(12): s.noot(pau,i*4+2.5+j*.125,.2,40,52+j*5)
    return s.maak(s.ak*4,f,-17)
@bouw('bowlen')
def bowlen():   # bowlen: vette disco uit een bowlingbaan in 1977
    s=Lied('bowlen',swing=.12); K=s.o.k; bas=K(PBAS,62,116,12); g1=K(MUTE,30,84,24); g2=K(CLEAN,98,82,30); ep=K(EP,78,82,40); st=K(STR,64,78,55); st2=K(VIOOL,44,72,50); tpt=K(TPT,74,94,36); sax=K(TEN,52,92,36); tb=K(TBN,40,86,38); fl=K(FLU,88,78,50); koor=K(OOH,64,62,60); org=K(17,36,66,36); N=8
    ST=['E5 - - - - - - -','C#5 - - - - - E5 -','G5 - - - - - - -','A5 - - - G5 - E5 -','E5 - - - - - G5 -','D5 - - - - - F#5 -','C5 - - - E5 - A5 -','B5 - - - A5 - F#5 -']
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,['1..1.8751..8.571','1..1.8.51.8.7.51'][k%2],bas,104,.75); s.ritme(i,'x.xx.xx.x.xx.xxx',g1,60,60,.25,n=3); s.ritme(i,'..x..x.x',g2,66,76,.35,rol=.008); s.pad(i,ep,64,50)
        s.drums(i,{'k':'X...X...X...X...'[::2],'s':'..X...X.','l':'..X...X.','h':'x,X,x,X,x,X,x,X,','o':'.x.x.x.x' if c else '........','n':'..x..x....x..xx.','j':'xXxX' if c>1 else '....'},.92)
        if c==0: s.melodie(i,m,[(sax,0,92,.75)]); s.lijn(i,org,60,56)
        elif c==1: s.melodie(i,m,[(tpt,0,94,.7),(tb,-1,84,.7)],1); s.melodie(i,ST[k],[(st,0,70,1),(st2,0,60,1)])
        elif c==2: s.arp(i,'0.2.3.2.4.3.2.3.',fl,72,72,.8); s.melodie(i,ST[k],[(st,0,82,1),(st2,1,66,1)]); s.pad(i,koor,64,60); s.ritme(i,['X.......','...X..X.'][k%2],tpt,68,88,.4)
        else: s.melodie(i,m,[(tpt,0,98,.7),(sax,0,92,.7)],2); s.melodie(i,m,[(fl,1,68,.7)]); s.melodie(i,ST[k],[(st,1,72,1)]); s.ritme(i,['X..X....','..X..X.X'][k%2],tb,55,88,.4); s.pad(i,koor,64,54)
        if k%4==3: s.vul(i,[3,0][k//4],.85)
        if k==0: s.crash(i,'c',92)
    return s.maak(s.ak*4,f,-17)
@bouw('spleef')
def spleef():   # spleef: blokkerige spelcomputermuziek met een spannend randje
    s=Lied('spleef'); K=s.o.k; bas=K(38,64,104,10); sq=K(80,52,72,24); sw=K(81,78,60,30); kal=K(KAL,40,96,36); mar=K(MAR,90,90,34); box=K(BOX,64,84,60); st=K(TREM,64,70,55); vib=K(VIB,84,78,48); pz=K(PIZZ,34,92,34); koor=K(OOH,64,64,70); glk=K(GLOCK,100,64,55); N=8
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'11811181' if c else '1.8.1.81',bas,96,.6); s.arp(i,'0123210101232101' if c!=2 else '0.2.1.3.2.4.3.1.',mar if c%2==0 else kal,60,74,.6)
        s.drums(i,{'k':['X...X..x','X..xX...'],'z' if c==0 else 's':'..X...X.','h':'x,x,x,x,x,x,x,x,','w':'x..x..x...x.x...' if c==0 else '........','b':'....X...' if c==3 else '........','x':'xxxxxxxx'},.85)
        if c==0: s.melodie(i,m,[(sq,0,74,.6)]); s.pad(i,koor,62,40)
        elif c==1: s.melodie(i,m,[(sq,0,82,.65),(vib,1,62,.9)]); s.lijn(i,st,57,56); s.ritme(i,'..x...x.',pz,64,78,.4)
        elif c==2: s.melodie(i,m,[(box,1,90,1),(glk,1,48,1)]); s.pad(i,st,60,60); s.pad(i,koor,64,62)
        else: s.melodie(i,m,[(sq,0,88,.65),(sw,-1,70,.65)],1); s.melodie(i,m,[(glk,1,56,.9)]); s.pad(i,st,62,60); s.ritme(i,'x.x.x.x.',pz,64,84,.35)
        if k%4==3: s.vul(i,[3,2][k//4],.8)
        if k==0: s.crash(i,'c' if c else 'S',86)
    return s.maak(s.ak*4,f,-17.5)
@bouw('zombie')
def zombie():   # zombies: vieze surfgitaar en een spookorgel op volle snelheid
    s=Lied('zombie'); K=s.o.k; bas=K(PBAS,64,116,10); gt=K(30,46,58,36); gt2=K(30,82,56,30); surf=K(27,72,96,34); org=K(18,40,72,44); org2=K(19,90,60,62); st=K(TREM,64,76,58); koor=K(52,64,70,72); tb=K(TBN,40,90,40); tpt=K(TPT,84,86,40); glk=K(GLOCK,100,58,58); N=8
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,['1.1.8.1.1.8.7.8.','1.1.8.1.5.7.8.7.'][k%2],bas,106,.7); s.arp(i,'0121012101210121',surf,60,70,.5)
        s.drums(i,{'k':['X..XX...','X..XX..X'][k%2],'s':'..X...X.','h':'x,x,x,x,x,x,x,x,','f':'x...x...' if c==0 else '........','o':'.......x' if k%2 else '........','r':'xxxxxxxx' if c==2 else '........'},.92)
        s.ritme(i,['x.xx.xx.','x.xx.x.x'][k%2],gt,52,72,.35,n=3)
        if c==0: s.melodie(i,m,[(org,0,84,.8)]); s.pad(i,koor,62,40)
        elif c==1: s.melodie(i,m,[(surf,0,98,.7),(org,0,62,.8)]); s.lijn(i,st,57,58); s.ritme(i,['X.......','X..X....'][k%2],tb,50,88,.4)
        elif c==2: s.melodie(i,m,[(org2,0,78,.9),(glk,1,54,1)]); s.pad(i,koor,64,66); s.pad(i,st,60,58)
        else: s.melodie(i,m,[(tpt,0,92,.7),(gt2,0,70,.7)],1); s.melodie(i,m,[(org,1,60,.8)]); s.pad(i,koor,64,58); s.ritme(i,['X..X..X.','X.....XX'][k%2],tb,52,90,.4)
        if k%4==3: s.vul(i,[3,0][k//4],.9)
        if k==0: s.crash(i,'c',94)
    return s.maak(s.ak*4,f,-17)
@bouw('cherso')
def cherso():   # Chersonissos: vier tellen in de maat, bouzouki-tremolo en een zaal vol meezingers
    s=Lied('cherso'); K=s.o.k; bas=K(38,64,112,8); syb=K(39,64,84,10); bz=K(STAAL,48,100,34); bz2=K(NYL,86,84,40,'b'); acc=K(ACC,76,86,44); saw=K(81,58,72,40); saw2=K(81,74,62,46,'c'); str_=K(STR,64,62,60); pia=K(PIANO,40,84,26); koor=K(OOH,64,74,70); brs=K(BRASS,82,88,40); kla=K(KLAR,36,88,48); N=8
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'.1.1.1.8' if c!=2 else '1..1..5.',bas,104,.55); s.bas(i,'1.1.1.1.',syb,70,.4) if c in (1,3) else None
        s.drums(i,{'k':'X.X.X.X.' if c!=2 else 'X...X...','l':'..X...X.' if c else '........','s':'..X...X.' if c in (1,3) else '........','o':'.x.x.x.x','h':'x.x,x.x,x.x,x.x,','j':'..x...x.','n':'x..x..x.' if c==2 else '........','x':'xxxxxxxx'},.9)
        s.ritme(i,'.x.x.x.x',pia if c!=2 else bz2,64,78,.4,n=3)
        def trem(k_,v):   # bouzouki: elke noot snel herhaald
            q=m.split(' ')
            for a,x in enumerate(q):
                if x in '.-': continue
                n=1
                while a+n<len(q) and q[a+n]=='-': n+=1
                for z in range(n*2): s.noot(k_,i*4+a*.5+z*.25,.24,mid(x),v-(8 if z%2 else 0),.004)
        if c==0: trem(bz,98); s.pad(i,str_,60,46)
        elif c==1: trem(bz,96); s.melodie(i,m,[(saw,0,78,.8),(saw2,0,66,.8)]); s.ritme(i,['X.......','......xX'][k%2],brs,64,88,.4)
        elif c==2: s.melodie(i,m,[(kla,0,96,.95)]); s.melodie(i,m,[(acc,0,70,.9)],1); s.pad(i,koor,62,72); s.arp(i,'0.1.2.3.2.1.2.1.',bz,60,72,.8)
        else: trem(bz,100); s.melodie(i,m,[(saw,0,84,.8),(saw2,1,60,.7),(acc,0,76,.9)],1); s.pad(i,koor,64,76); s.ritme(i,['X..X..X.','......XX'][k%2],brs,64,94,.4)
        if k%4==3: s.vul(i,[3,2][k//4],.9)
        if k==0: s.crash(i,'c',92)
    return s.maak(s.ak*4,f,-17)
@bouw('villa')
def villa():   # villa: Spaanse gitaren, handklapjes en een trage dembow aan het zwembad
    s=Lied('villa'); K=s.o.k; bas=K(VBAS,64,108,18); nyl=K(NYL,40,104,42); ny2=K(NYL,88,88,46,'b'); vib=K(VIB,78,80,56); tp=K(MTPT,58,84,60); fl=K(FLU,72,82,56); ep=K(EP,50,74,44); st=K(STR,64,58,70); mar=K(MAR,96,76,38); kas=K(PIANO,36,58,34); koor=K(OOH,64,58,72); N=8
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,['1..1..5.','1..1.15.'][k%2],bas,98,.85)
        s.drums(i,{'k':'X...X...','z':'...x..x....x..x.','l':'......x.....x.x.' if k%2 else '......x.......x.','x':'x,x,x,x,x,x,x,x,','n':'..x...x...x..x..' if c else '........','N':'x.....x.' if c else '........','h':'........' if c==0 else '..x...x.','r':'x.x.x.x.' if c==2 else '........'},.78)
        s.ritme(i,['x..x..x.','x.xx..x.'][k%2],nyl,58,78,.6,rol=.014); s.pad(i,ep,62,44) if c else None
        if c==0: s.melodie(i,m,[(ny2,0,96,1.1)]); s.arp(i,'0.1.2.1.3.1.2.1.',mar,60,50)
        elif c==1: s.melodie(i,m,[(fl,0,90,.95),(ny2,-1,68,1)]); s.pad(i,st,62,50); s.arp(i,'0.1.2.1.3.1.2.1.',mar,60,56)
        elif c==2: s.melodie(i,m,[(tp,0,88,.9)],1); s.lijn(i,st,57,58); s.ritme(i,'..x...x.',kas,67,60,.4)
        else: s.melodie(i,m,[(ny2,0,92,1),(vib,1,62,1),(fl,0,70,.9)]); s.pad(i,koor,62,60); s.pad(i,st,62,52); s.arp(i,'0.1.2.1.3.1.2.1.',mar,60,56)
        if k==7: s.vul(i,2,.6)
        if k==0: s.crash(i,'C',70)
    return s.maak(s.ak*4,f,-17.5)
@bouw('slinger')
def slinger():   # slingeraap: oerwoudswing met diepe trommels, dwarsfluiten en grommend koper
    s=Lied('slinger'); K=s.o.k; bas=K(CBAS,64,116,12); mar=K(MAR,92,86,40); fl=K(FLU,76,84,50); pf=K(PANF,50,74,62); tpm=K(MTPT,60,88,38); tb=K(TBN,40,92,36); tb2=K(TBN,86,84,36); sax=K(ALT,54,90,40); sx2=K(TEN,72,84,40); pia=K(PIANO,34,78,28); koor=K(OOH,64,70,66); xyl=K(XYL,100,56,40); st=K(PIZZ,64,66,50); N=8
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,['1.5.1.5.','1.5.8.5.'][k%2],bas,106,.6)
        s.drums(i,{'k':'X..xX..x','t':['x.xx..xx','x.xx.xx.'][k%2],'f':['X...X.x.','X..xX...'][k%2],'T':'....x..x' if c else '........','r':'X.xXX.xX' if c in (1,3) else '........','s':'..x...X.' if c in (1,3) else '........','n':'.x.x..xx' if c==2 else '........','x':'xxxxxxxx'},.92)
        s.ritme(i,'.x..x.x.',pia,60,74,.3,n=3)
        if c==0: s.melodie(i,m,[(tpm,0,92,.75)]); s.arp(i,'0.2.1.3.0.2.1.3.',mar,60,60,.6)
        elif c==1: s.melodie(i,m,[(sax,0,92,.8),(sx2,-1,74,.8)]); s.ritme(i,['x..x....','....x.xx'][k%2],tb,50,92,.35)
        elif c==2: s.melodie(i,m,[(fl,1,88,.8),(pf,0,64,.9),(xyl,1,46,.6)]); s.pad(i,koor,62,62); s.arp(i,'0.2.1.3.0.2.1.3.',mar,60,70,.6); s.ritme(i,'..x...x.',st,67,72,.3)
        else: s.melodie(i,m,[(tpm,0,88,.75),(sax,0,84,.8),(tb2,-1,78,.75),(fl,1,60,.8)]); s.ritme(i,['X..X..X.','X.....XX'][k%2],tb,50,96,.35); s.pad(i,koor,62,54)
        if k%4==3: s.vul(i,[2,0][k//4],.95)
        if k==0: s.crash(i,'c' if c else 'S',86)
    return s.maak(s.ak*4,f,-17.2)
@bouw('schans')
def schans():   # skischans: apres-ski-polka met tuba, trekzak, klarinet en koebellen
    s=Lied('schans'); K=s.o.k; tub=K(TUBA,64,112,16); acc=K(ACC,44,92,36); ac2=K(ACC,88,80,36,'b'); kl=K(KLAR,34,88,44); kl2=K(KLAR,92,78,44,'c'); tpt=K(TPT,74,88,40); tp2=K(TPT,90,78,40,'d'); tb=K(TBN,46,84,34); hrn=K(HRN,58,72,54); glk=K(GLOCK,98,56,54); wh=K(WHIS,70,64,60); koor=K(KOOR,64,66,66); pic=K(PICC,40,60,44); N=16
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,['1...5...','1...5.7.'][k%4==3],tub,110,.55)
        s.drums(i,{'k':'X...X...','s':'..X...X.','p':'..x...x.','b':'x.......' if k%2 else 'x...x...','j':'x.x.x.x.' if c else '........','l':'..X...X.' if c==2 else '........','g':'x.xxx.xx' if c==1 else '........','x':'xxxxxxxx'},.86)
        s.ritme(i,'..x...x.',ac2,62,78,.32,n=3); s.ritme(i,'..x...x.',tb,55,66,.28)
        if c==0: s.melodie(i,m,[(acc,0,96,.8),(kl,0,64,.8)]); 
        elif c==1: s.melodie(i,m,[(kl,0,92,.85),(pic,1,50,.6)]); s.melodie(i,m,[(kl2,0,76,.85)],1); s.pad(i,hrn,55,56); s.arp(i,'0.1.2.3.2.1.0.1.',glk,72,42,.6)
        else: s.melodie(i,m,[(tpt,0,90,.75),(acc,0,82,.8),(wh,1,50,.8)]); s.melodie(i,m,[(tp2,0,74,.75)],1); s.pad(i,koor,60,62); s.pad(i,hrn,55,54)
        if k%8==7: s.vul(i,[1,3][k//8],.9)
        if k==0: s.crash(i,'c' if c else 'S',88)
    return s.maak(s.ak*3,f,-17.2)
@bouw('moi')
def moi():   # MOI!: Cubaanse kroegmambo met een doordraaiende piano, conga's en brutale trompetten
    s=Lied('moi'); K=s.o.k; bas=K(CBAS,64,114,12); pia=K(PIANO,46,92,26); pi2=K(PIANO,84,80,30,'b'); tpt=K(TPT,70,90,38); tp2=K(TPT,88,82,38,'b'); mtp=K(MTPT,56,86,46); tb=K(TBN,40,90,36); fl=K(FLU,78,84,48); vio=K(STR,60,60,60); koor=K(OOH,64,72,62); mar=K(MAR,94,70,38); ga=K(NYL,30,78,34); N=8
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,['1..5..8.','1..5..5.'][k%2],bas,108,.8)
        s.drums(i,{'k':'X..xX..x' if c else 'X...X...','z':'..x.x...' if k%2 else 'x..x..x.','n':'..x...x...x..x..','g':'x.......x.....xx','N':'....x.......x...','b':'x.x.x.x.' if c in (1,3) else '........','x':'x,x,x,x,x,x,x,x,','q':'........' if c else '..x..x..','s':'......x.' if c==3 else '........'},.84)
        s.arp(i,'01320132013.1320',pia,60,74,.55); s.arp(i,'01320132013.1320',pi2,72,56,.5)
        if c==0: s.melodie(i,m,[(mtp,0,92,.8)]); s.ritme(i,'..x...x.',ga,55,70,.3)
        elif c==1: s.melodie(i,m,[(tpt,0,92,.75)]); s.melodie(i,m,[(tp2,0,80,.75)],1); s.ritme(i,['X..X....','......XX'][k%2],tb,52,92,.35)
        elif c==2: s.melodie(i,m,[(fl,1,92,.85),(mar,0,64,.7)]); s.pad(i,koor,62,64); s.pad(i,vio,60,54)
        else: s.melodie(i,m,[(tpt,0,94,.75),(fl,1,66,.8)]); s.melodie(i,m,[(tp2,0,84,.75)],1); s.ritme(i,['X..X..X.','X.....XX'][k%2],tb,52,96,.35); s.pad(i,koor,62,62)
        if k%4==3: s.vul(i,[3,2][k//4],.75)
        if k==0: s.crash(i,'c',84)
    return s.maak(s.ak*4,f,-17.2)
@bouw('oliebol')
def oliebol():   # oliebollen: jagende ska met koper, gitaar op de tegentel en het carillon van de toren
    s=Lied('oliebol'); K=s.o.k; bas=K(PBAS,64,114,10); gt=K(CLEAN,40,84,26); gt2=K(27,88,66,30); org=K(17,96,60,40); tpt=K(TPT,58,92,38); sax=K(TEN,74,88,36); tb=K(TBN,48,90,34); cel=K(CEL,30,84,66); bui=K(BUIS,92,74,72); glk=K(GLOCK,102,66,64); st=K(STR,64,62,58); pic=K(PICC,36,64,46); koor=K(KOOR,64,66,66); N=16
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,['1.351.35','1.351.57'][k%4==3],bas,110,.6)
        s.drums(i,{'k':['X...X...','X...X.x.'][k%2],'s':'..X...X.','h':'.x.x.x.x','o':'.......x' if k%4==3 else '........','r':'x.x.x.x.' if c==2 else '........','j':'.x.x.x.x' if c else '........','b':'x...x...' if c==1 else '........','x':'xxxxxxxx'},.9)
        s.ritme(i,'.x.x.x.x',gt,60,84,.22,n=3); s.ritme(i,'.x.x.x.x',org,60,60,.22) if c else None
        if c==0: s.melodie(i,m,[(tpt,0,92,.7),(sax,-1,74,.7)]); s.ritme(i,['X..X....','......X.'][k%2],tb,50,86,.3)
        elif c==1: s.melodie(i,m,[(cel,1,96,1.1),(glk,1,62,1),(bui,0,50,1.2)]); s.pad(i,st,60,58); s.ritme(i,['x..x..x.','....x.xx'][k%2],gt2,62,60,.3)
        else: s.melodie(i,m,[(tpt,0,94,.7),(sax,0,84,.7),(pic,1,54,.7),(glk,1,48,.9)]); s.melodie(i,m,[(tb,-1,76,.7)]); s.pad(i,koor,62,58); s.pad(i,st,60,54); s.ritme(i,['X..X..X.','X.....XX'][k%2],tb,50,90,.3)
        if k%4==3: s.vul(i,[2,3,1,0][k//4],.95)
        if k==0: s.crash(i,'c' if c else 'S',90)
        if k==8: s.crash(i,'C',66)
    return s.maak(s.ak*3,f,-17)
@bouw('golf')
def golf():   # neongolf: synthwave met een pompende bas, brede akkoorden en een glazen melodie
    s=Lied('golf'); K=s.o.k; bas=K(38,64,108,8); ba2=K(39,64,76,12); arp=K(90,38,66,40); ar2=K(84,92,54,46); pad=K(89,64,78,66); ss=K(50,48,70,62); lead=K(81,64,78,52); kri=K(98,84,72,66); sb=K(62,46,86,40); sb2=K(63,84,80,40); koor=K(OOH,64,70,72); glk=K(GLOCK,100,54,62); vib=K(VIB,34,74,60); N=8
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'11111111' if c else '1.111.11',bas,100,.62); s.bas(i,'.8.8.8.8',ba2,58,.4); s.arp(i,'0123432101234321',arp,56,72,.55)
        s.drums(i,{'k':'X...X...' if c!=1 else 'X...X..x','s':'..X...X.','l':'..x...x.' if c>1 else '........','h':'x,x,x,x,x,x,x,x,','o':'.x.x.x.x' if c==3 else '........','t':'....x...' if k%2 else '........','x':'xxxxxxxx' if c else '........'},.86)
        s.pad(i,pad,56,58)
        if c==0: s.melodie(i,m,[(kri,0,90,.95),(vib,0,62,.8)])
        elif c==1: s.melodie(i,m,[(lead,0,80,.85)]); s.pad(i,ss,60,54); s.ritme(i,['X.......','X..X....'][k%2],sb,54,84,.5)
        elif c==2: s.melodie(i,m,[(vib,0,92,.9),(glk,1,50,1)]); s.pad(i,koor,62,66); s.arp(i,'0.2.4.2.0.2.4.2.',ar2,72,60,.6)
        else: s.melodie(i,m,[(lead,0,86,.85),(kri,1,60,.9)]); s.melodie(i,m,[(sb2,0,64,.8)],1); s.pad(i,ss,60,58); s.pad(i,koor,64,56); s.ritme(i,['X..X....','X..X..X.'][k%2],sb,54,88,.45)
        if k%4==3: s.vul(i,[1,3][k//4],.8)
        if k==0: s.crash(i,'c' if c else 'S',84)
    return s.maak(s.ak*4,f,-17.2)
@bouw('pool')
def pool():   # pool: rokerige bluesshuffle met hammond, slidegitaar, mondharmonica en een lopende bas
    s=Lied('pool'); K=s.o.k; bas=K(VBAS,64,112,12); org=K(16,42,72,38); or2=K(ORG,84,62,44); gt=K(CLEAN,88,80,30); lead=K(29,58,70,42); harm=K(HARM,36,92,46); pia=K(1,94,76,30); sax=K(TEN,74,90,40); tpt=K(MTPT,46,72,44); bar=K(BARI,52,74,34); N=12
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,['1.3.5.6.','8.7.5.3.'][k%2] if c else '1.3.5.6.',bas,106,.85)
        s.drums(i,{'k':'X...x..x' if k%2 else 'X...x...','s':'..X...X.','r':'X.xXX.xX' if c else '........','h':'........' if c else 'X.xXX.xX','p':'..x...x.','j':'..x...x.' if c==2 else '........'},.82)
        s.ritme(i,['..x..x..','..x...x.'][k%2],org,58,66,.4); s.ritme(i,'..x...x.',gt,57,60,.22,n=3)
        if c==0: s.melodie(i,m,[(harm,0,94,.9)]); s.arp(i,'........0.2.3.2.' if k%4==3 else '................',pia,72,64,.6)
        elif c==1: s.melodie(i,m,[(lead,0,88,.88)]); s.pad(i,or2,57,50); s.ritme(i,['X.......','...X..X.'][k%2],bar,46,78,.4)
        else: s.melodie(i,m,[(sax,0,92,.85),(or2,0,60,.9)]); s.melodie(i,m,[(tpt,0,70,.8)],1); s.arp(i,'0.1.2.3.2.1.0.1.',pia,69,54,.5); s.ritme(i,['X..X....','......XX'][k%2],bar,46,82,.35)
        if k in (3,7,11): s.vul(i,[1,3,2][k//4],.75)
        if k==0: s.crash(i,'c' if c else 'S',78)
    return s.maak(s.ak*3,f,-17.2)
# ------------------------------------------------------------ de speelhal in Groningen
@bouw('hockey')
def hockey():   # airhockey: snelle elektro met een stadionorgel en een springende synthbas
    s=Lied('hockey'); K=s.o.k; bas=K(38,64,110,8); ba2=K(39,64,72,12); arp=K(81,36,58,40); ar2=K(90,92,54,44); org=K(16,64,84,36); lead=K(80,62,72,48); le2=K(87,70,74,44); sb=K(62,44,90,38); sb2=K(63,86,82,40); ss=K(50,64,64,60); glk=K(GLOCK,102,50,60); koor=K(OOH,64,66,70); hit=K(HIT,64,72,50); N=8
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'1.111.11' if c%2 else '11.11.11',bas,102,.55); s.bas(i,'.8.8.8.8',ba2,64,.35)
        s.drums(i,{'k':'X.X.X.X.','s':'..X...X.','l':'..x...x.','h':'x,x,x,x,x,x,x,x,','o':'.x.x.x.x','j':'.x.x.x.x' if c>1 else '........','x':'xxxxxxxx' if c else '........'},.86); s.arp(i,'0120120120120120' if c<2 else '0213021302130213',arp,72,54,.5)
        if c==0: s.melodie(i,m,[(lead,0,84,.8),(org,0,60,.8)]); s.ritme(i,'..x...x.',org,60,58,.3)
        elif c==1: s.melodie(i,m,[(org,0,92,.85),(glk,1,46,.9)]); s.melodie(i,m,[(org,0,62,.8)],1); s.pad(i,ss,60,56); s.ritme(i,['X..X..X.','X.....XX'][k%2],sb,54,84,.35)
        elif c==2: s.melodie(i,m,[(le2,0,86,.8)]); s.pad(i,koor,62,62); s.arp(i,'0.1.2.3.4.3.2.1.',ar2,72,60,.6); s.ritme(i,['X.......','......X.'][k%2],hit,60,78,.6)
        else: s.melodie(i,m,[(lead,0,90,.8),(le2,1,58,.8),(org,0,70,.8)]); s.melodie(i,m,[(sb2,0,70,.75)],1); s.pad(i,ss,60,58); s.ritme(i,['X..X..X.','X..X..XX'][k%2],sb,54,90,.35)
        if k%4==3: s.vul(i,[1,3][k//4],.9)
        if k==0: s.crash(i,'c' if c else 'S',88)
    return s.maak(s.ak*4,f,-17)
@bouw('flipper')
def flipper():   # flipperkast: rock 'n roll met surfgitaar, een draaiend orgel en rinkelende belletjes
    s=Lied('flipper'); K=s.o.k; bas=K(PBAS,64,114,12); gt=K(CLEAN,42,92,42); gt2=K(DRIVE,88,70,36); org=K(16,90,64,40); pia=K(PIANO,38,88,30); sax=K(TEN,74,92,38); ts=K(BARI,52,80,34); glk=K(GLOCK,100,64,62); bel=K(CEL,28,66,60); tr=K(TPT,80,80,40); N=12
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'1.3.5.6.' if k%2==0 else '8.6.5.3.',bas,106,.8)
        s.drums(i,{'k':'X...X.x.','s':'..X...X.','h':'xxxxxxxx' if c!=1 else '........','r':'xxxxxxxx' if c==1 else '........','j':'..x...x.' if c else '........','l':'..x...x.' if c==2 else '........'},.86); s.ritme(i,'xxxxxxxx',pia,62,56,.4); s.ritme(i,'..x...x.',org,60,60,.35)
        if c==0: s.melodie(i,m,[(gt,0,96,.85)]); s.ritme(i,'x.......' if k%2 else '........',gt2,50,62,.8)
        elif c==1: s.melodie(i,m,[(sax,0,94,.8),(glk,1,48,.8)]); s.ritme(i,['X..X....','......XX'][k%2],ts,48,86,.35); s.arp(i,'0.2.4.2.0.2.4.2.',bel,72,54,.5)
        else: s.melodie(i,m,[(gt,0,96,.85),(sax,0,72,.8)]); s.melodie(i,m,[(tr,0,74,.7)],1); s.ritme(i,['X..X..X.','X.....XX'][k%2],ts,48,90,.35); s.pad(i,org,60,48)
        if k in (3,7,11): s.vul(i,[1,3,2][k//4],.9)
        if k==0: s.crash(i,'c' if c else 'S',86)
    return s.maak(s.ak*3,f,-17)
@bouw('pushen')
def pushen():   # muntenschuiver: discofunk met slapbas, wahwah, strijkers en koperstoten
    s=Lied('pushen'); K=s.o.k; bas=K(36,64,114,8); clv=K(7,86,82,24); gt=K(MUTE,40,84,22); st=K(STR,64,66,62); tpt=K(TPT,72,92,38); tb=K(TBN,48,88,34); sax=K(ALT,56,88,40); ep=K(EP,44,78,44); vib=K(VIB,96,72,60); glk=K(GLOCK,104,56,64); koor=K(OOH,64,66,68); fl=K(FLU,84,74,50); N=8
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,['1.8.1.8.','1.8.5.8.'][k%2] if c%2 else ['1..81.8.','1.8..58.'][k%2],bas,108,.5)
        s.drums(i,{'k':'X.X.X.X.','s':'..X...X.','l':'..x...x.' if c else '........','h':'x,x,x,x,x,x,x,x,','o':'.x.x.x.x','j':'.x.x.x.x' if c>1 else '........','N':'....x..x' if k%2 else '..x....x','g':'x.....x.'},.84); s.ritme(i,'x.xxx.xxx.xxx.xx',gt,62,52,.35,n=2); s.ritme(i,['..x..x..','.x..x.x.'][k%2],clv,60,68,.3)
        if c==0: s.melodie(i,m,[(sax,0,90,.8),(vib,0,56,.8)]); s.pad(i,ep,60,50)
        elif c==1: s.melodie(i,m,[(tpt,0,90,.75)]); s.melodie(i,m,[(tpt,0,74,.75)],1); s.pad(i,st,64,56); s.ritme(i,['X..X....','......XX'][k%2],tb,50,88,.35)
        elif c==2: s.melodie(i,m,[(fl,0,88,.85),(glk,1,48,.9)]); s.pad(i,koor,62,62); s.pad(i,st,66,50); s.arp(i,'0.2.3.2.0.2.3.2.',vib,72,56,.6)
        else: s.melodie(i,m,[(tpt,0,94,.75),(sax,0,78,.8)]); s.melodie(i,m,[(tpt,0,78,.75)],1); s.pad(i,st,66,58); s.ritme(i,['X..X..X.','X.....XX'][k%2],tb,50,92,.35)
        if k%4==3: s.vul(i,[3,1][k//4],.85)
        if k==0: s.crash(i,'c' if c else 'S',84)
    return s.maak(s.ak*4,f,-17.2)
@bouw('mep')
def mep():   # Mep Douwe: een ondeugende polka met xylofoon, tuba, klarinetten en houtblokken
    s=Lied('mep'); K=s.o.k; tub=K(TUBA,60,112,24); cb=K(CBAS,68,96,14); xyl=K(XYL,78,94,40); mar=K(MAR,50,86,44); kl=K(KLAR,44,88,42); kl2=K(KLAR,86,76,42,'b'); acc=K(ACC,38,78,40); pic=K(PICC,96,62,46); tb=K(TBN,52,86,34); piz=K(PIZZ,72,84,46); pia=K(3,90,74,30); hob=K(69,34,72,40); N=8
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,'1...5...',tub,104,.5); s.bas(i,'1...5...',cb,78,.6)
        s.drums(i,{'k':'X...X...','s':'..X...X.','h':'..x...x.','w':'x..x..x.' if k%2 else 'x...x.x.','W':'...x....' if c else '........','j':'..x...x.' if c>1 else '........','n':'....x..x' if c==2 else '........'},.8); s.ritme(i,'..x...x.',acc if c!=1 else pia,60,72,.25); s.ritme(i,'..x...x.',piz,62,70,.25)
        if c==0: s.melodie(i,m,[(xyl,0,94,.6),(mar,-1,66,.6)])
        elif c==1: s.melodie(i,m,[(kl,0,90,.7),(pic,1,46,.6)]); s.melodie(i,m,[(kl2,0,70,.7)],1); s.arp(i,'0.1.2.1.0.1.2.1.',mar,60,54,.4)
        elif c==2: s.melodie(i,m,[(tb,-1,90,.6),(hob,0,70,.7)]); s.ritme(i,['......xx','.x...x..'][k%2],xyl,76,66,.3)
        else: s.melodie(i,m,[(xyl,0,96,.6),(kl,0,80,.7),(pic,1,52,.6)]); s.melodie(i,m,[(acc,0,74,.7)],1); s.ritme(i,['X.......','X...X.X.'][k%2],tb,50,84,.3)
        if k%4==3: s.vul(i,[2,0][k//4],.8)
        if k==0: s.crash(i,'c' if c else 'S',80)
    return s.maak(s.ak*4,f,-17.2)
@bouw('basket')
def basket():   # basketbal: vette straatfunk met klappen, een brommende bas, orgel en koperstoten
    s=Lied('basket'); K=s.o.k; bas=K(39,64,114,8); ba2=K(33,64,84,10); org=K(17,42,76,40); ep=K(5,88,76,44); tpt=K(TPT,74,92,36); tb=K(TBN,50,90,34); sax=K(TEN,58,92,38); fl=K(FLU,92,78,50); gt=K(MUTE,34,80,24); clv=K(7,94,74,24); koor=K(KOOR,64,60,66); wh=K(80,70,60,46); hit=K(HIT,64,70,48); N=8
    def f(s,i):
        c,k=divmod(i,N); m=s.mel[k]; s.bas(i,['1..1..5.','1..18.5.'][k%2],bas,108,.8); s.bas(i,['1..1..5.','1..18.5.'][k%2],ba2,74,.6)
        s.drums(i,{'k':['X..x..X.','X..x.xX.'][k%2],'s':'..X...X.','l':'..X...X.','h':'xxxxxxxx','x':'x,x,x,x,x,x,x,x,','o':'.......x' if k%2 else '........','b':'x...x...' if c==2 else '........'},.94); s.ritme(i,['.x...x..','.x..x.x.'][k%2],org,60,66,.35); s.ritme(i,'x.xx..x.x.xx.xx.',gt,64,46,.3,n=2)
        if c==0: s.melodie(i,m,[(sax,-1,92,.8)]); s.pad(i,ep,60,50)
        elif c==1: s.melodie(i,m,[(tpt,-1,92,.7)]); s.melodie(i,m,[(tpt,-1,76,.7)],1); s.ritme(i,['X.....X.','...X..XX'][k%2],tb,50,90,.35); s.ritme(i,'..x..x..',clv,62,62,.3)
        elif c==2: s.melodie(i,m,[(fl,0,90,.85),(wh,0,44,.8)]); s.pad(i,koor,60,58); s.pad(i,ep,62,48); s.ritme(i,['X.......','........'][k%2],hit,58,76,.5)
        else: s.melodie(i,m,[(tpt,-1,94,.7),(sax,-1,80,.8),(fl,0,52,.8)]); s.melodie(i,m,[(tpt,-1,78,.7)],1); s.ritme(i,['X..X..X.','X.....XX'][k%2],tb,50,94,.35); s.pad(i,koor,60,54)
        if k%4==3: s.vul(i,[1,2][k//4],.9)
        if k==0: s.crash(i,'c' if c else 'S',84)
    return s.maak(s.ak*4,f,-17.2)
if __name__=='__main__':
    kies=sys.argv[1:] or list(F); p='uit/muziek.json'; info=json.load(open(p)) if os.path.exists(p) else {}
    for n in kies: info[n]=F[n](); json.dump(info,open(p,'w'))
