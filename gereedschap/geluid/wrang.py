# zoekt noten op de tel die een halve toon boven of onder een akkoordtoon hangen en lang klinken (dan klinkt het vals)
import arrangementen as A, muziek as M
fouten=[]
oud=M.Lied.melodie
def melodie(s,i,maat,lagen,soli=0):
    q=maat.split(' '); st=s.T/len(q); 
    if len(q) not in (3,4,6,8): fouten.append((s.naam,i,'aantal',maat))
    for a,x in enumerate(q):
        if x in '.-': continue
        n=1
        while a+n<len(q) and q[a+n]=='-': n+=1
        b=a*st
        if b%1==0 and n*st>=1:
            r,sr=s.op(i,b); pc=(M.mid(x)-r)%12; ok={z%12 for z in sr}
            if pc not in ok and any((pc-z)%12==1 for z in ok): fouten.append((s.naam,i%len(s.prog),s.prog[i],x,maat))
M.Lied.melodie=melodie
def maak(s,prog,speel,*a,**k):
    s.prog=prog; s.dst=1; s._l=66
    for i in range(len(prog)): speel(s,i)
    return {}
M.Lied.maak=maak
for n,f in A.F.items(): f()
for x in sorted(set(fouten),key=str): print(x)
