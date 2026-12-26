"""영상 컷신의 소리. 화면의 사건에 맞춰 한 곡으로 짠다"""
from syn import *
import music as M_
TH=M_.TH;cc=M_.cc
def nz(N,s): return RS(s).randn(N)
def swell(d,f0,f1,pts,s=1,q=.7,mode=1):
    N=int(d*SR);t=np.arange(N)/SR;return svf(nz(N,s),f0*(f1/f0)**(t/d),q,mode)*np.interp(t,*zip(*pts))
class F:
    def __init__(s,d): s.N=int(d*SR);s.d=np.zeros((s.N,2));s.w=np.zeros(s.N)
    def put(s,x,t,g=1,pan=0,rv=.35):
        i=int(t*SR);x=x[:max(0,s.N-i)]*g;L=len(x);s.d[i:i+L,0]+=x*np.cos((pan+1)*np.pi/4)*1.2;s.d[i:i+L,1]+=x*np.sin((pan+1)*np.pi/4)*1.2;s.w[i:i+L]+=x*rv;return s
    def ch(s,f,ms,t,d,v=1,rv=.4,**k):
        for i,m in enumerate(ms): s.put(f(n(m) if isinstance(m,str) else m,d,v,**k),t,1,(-.5,0,.5,.25)[i%4],rv)
        return s
    def mel(s,f,t,b,seq,o=0,v=1,pan=0,rv=.5):
        for m,d in seq:
            if m: s.put(f(n(m)+o,d*b*.95,v),t,1,pan,rv)
            t+=d*b
        return s
    def out(s,name,loud=.15,fo=.6):
        m=s.d+verb(s.w,.88,.3)*1.1;m=np.stack([svf(m[:,c].copy(),np.full(s.N,28.),1.2,2) for c in(0,1)],1);r=np.sqrt((m**2).mean());m*=loud/r;m=np.tanh(m*1.1);t=np.arange(s.N)/SR;m*=np.clip((s.N/SR-t)/fo,0,1)[:,None]*np.clip(t/.05,0,1)[:,None];enc('film_'+name,m,4);print(name,round(s.N/SR,1),round(abs(m).max(),2),flush=True)
def rise():
    s=F(23.4);s.put(swell(23,300,900,[(0,.0),(1,.10),(8,.16),(15,.3),(20,.5),(23,.2)],1),0);s.put(swell(23,60,130,[(0,.1),(2.4,.3),(8,1.1),(15,1.5),(19,1.9),(23,.4)],2,.9,0),0,.9)
    for i in range(70): t=1.6+(i/70)**.7*19;m=[74,77,81,84,86,89][i*7%6]+(12 if i%5==0 else 0);s.put(bell(m,.3,.16+.1*(i/70)),t,1,np.sin(i*2.1)*.8,.6)
    s.ch(pad,['D3','A3','E4'],.6,7.2,.9).ch(pad,['Bb2','F3','D4'],7.8,3.9,1.1).ch(pad,['G2','D3','Bb3','F4'],11.5,3.9,1.2).ch(strs,['C3','G3','E4'],7.9,3.4,.5,a=1.2).ch(strs,['G3','D4','Bb4'],11.4,3.8,.8,a=1.)
    s.ch(choir,['D3','A3','F4','A4'],15.2,3.9,1.2).ch(strs,['D3','A3','D4','F4'],15.2,3.9,1.1,a=.5).ch(choir,['Bb2','F3','D4','F4'],19,3.6,1.3).ch(strs,['Bb2','F3','D4','A4'],19,3.6,1.2,a=.4)
    for t,v in((8.,1.),(15.35,1.3),(19.1,1.)): s.put(taiko(v),t,1.1,0,.8);s.put(sub(26,2.2,1.2),t)
    s.mel(flute,1.2,.62,[('A4',2),('D5',2),('E5',1),('F5',3)],0,.55,-.2).mel(flute,8.6,.62,[('F5',2),('E5',1),('D5',2),('A4',4)],0,.6,.2).out('rise',.15,1.)
def gone():
    s=F(15.4);s.put(swell(15,900,300,[(0,.4),(2,.25),(6.5,.12),(15,.05)],3),0);s.put(swell(15,90,60,[(0,1.2),(3,.7),(8,.3),(15,.15)],4,.9,0),0,.7)
    s.ch(pad,['D3','A3','F4'],.2,5.8,.9).ch(pad,['Bb2','F3','D4'],6.2,4,.9).ch(pad,['F2','C3','A3'],10.4,4,.8);b=.60;s.mel(gaya,.8,b,[('A4',2),('C5',1),('F5',4),('E5',2),('D5',1),('A4',5)],0,.8,-.1,.7).mel(flute,7.2,b,[('Bb4',2),('D5',1),('F5',2),('D5',1),('C5',6)],0,.5,.2,.8)
    s.put(sub(26,3,1),6.6);s.out('gone',.10,1.6)
def train():
    s=F(8.6);
    for i,t in enumerate(np.arange(0,6,.29)): s.put(jang(.5+.1*(i%2==0),i%4==3),t,.8,-.2+.3*(i%2),.2);s.put(tom(41 if i%2 else 45,.4+t*.06),t,.7,.1,.25)
    for f in(62,65,69): s.put(brass(f,1.5,.6),.5,.9,.2,.7)
    s.ch(strs,['D3','A3','D4','F4'],.3,2.6,.9,a=.5).ch(strs,['Bb2','F3','Bb3','D4'],2.9,1.7,1.1,a=.2).ch(strs,['C3','G3','C4','E4'],4.5,1.7,1.3,a=.2).ch(choir,['D3','A3','D4','F4','A4'],6.15,2.2,1.4)
    s.mel(lead,1.2,.29,[('A4',2),('D5',2),('E5',1),('F5',3),('E5',1),('F5',1),('G5',2),('A5',5)],0,.35,.1,.4)
    s.put(crash(1.4),6.15);s.put(taiko(1.4),6.15,1.2,0,.8);s.put(swell(2.4,3800,600,[(0,0),(.05,1.6),(.8,.7),(2.4,0)],7),6.12);s.put(sub(26,2,1.3),6.15);s.out('train',.17,.8)
def moon():
    s=F(17);s.put(swell(17,240,240,[(0,.04),(8,.08),(9,.02),(17,.02)],1),0);s.ch(pad,['A2','E3','B3'],.4,7.2,.8)
    for t,m in((1.2,81),(2.4,88),(3.6,83),(5.4,90)): s.put(bell(m,1,.4),t,1,.4 if t>3 else -.4,.9)
    s.put(sub(21,3,1.3),2.9);s.put(taiko(.6),2.9,1,0,.9);s.ch(strs,['A2','E3','A3'],3.0,4.8,.6,a=1.6)
    s.put(swell(9,70,50,[(0,.2),(.2,1.),(9,.3)],5,.9,0),8,.9);s.ch(pad,['F2','C3','Ab3'],8,4.2,1).ch(choir,['F3','Ab3','C4','Eb4'],11.0,3,.9).ch(choir,['Db3','Ab3','C4','F4'],13.6,3,1.3).ch(strs,['Db2','Ab2','F3','C4'],13.4,3.2,1.1,a=.5);s.put(sub(25,3,1.4),13.6);s.put(taiko(1.1),13.6,1,0,.9)
    for i in range(9): s.put(piano([65,68,72,75,72,68,73,77,80][i],1,.35),8.6+i*.75,1,-.2,.7)
    s.out('moon',.13,1.2)
def rain():
    s=F(17.4);s.put(swell(17,2600,4200,[(0,0),(1.2,.05),(4,.34),(9,.30),(13,.18),(17,.10)],6,.8),0);s.put(swell(17,1400,1400,[(0,0),(3,.1),(17,.08)],8),0);b=60/76
    CH=M_.CH
    for i in range(5):
        t=.6+i*4*b;B,c=CH[i%len(CH)];C=cc(c);s.put(sub(n(B)-(12 if n(B)>45 else 0),3.6*b,.8),t)
        for q,k in enumerate((0,1,2,3,4,3,2,1)): s.put(piano(C[k%len(C)]+(12 if k>=len(C) else 0)-12,.5*b,.5),t+q*.5*b,1,-.25,.5)
        s.ch(strs,C,t,4*b,.5+.14*i,a=.4)
        if i>1: s.ch(choir,C,t,4*b,.5+.1*i);s.put(taiko(.4+.1*i),t,.8,0,.7)
    s.mel(strs,.6,b,TH[:16],0,.95,.1).mel(flute,.6+8*b,b,[],0,.4);s.out('rain',.16,1.4)
if __name__=='__main__': rise();gone();train();moon();rain()
