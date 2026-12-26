from syn import *
# 주제 '비 오면': 모든 곡이 이 여덟 마디를 나눠 쓴다
TH=[('D5',1.5),('F5',.5),('A5',1),('G5',1),('E5',1.5),('G5',.5),('C5',2),('C5',1),('E5',1),('G5',1),('E5',1),('F5',3),(0,1),('D5',1.5),('F5',.5),('A5',1),('C6',1),('Bb5',1),('A5',1),('G5',1),('E5',1),('A5',2),('F5',1),('C5',1),('E5',3),(0,1)]
CH=[('Bb2','D4 F4 A4'),('C3','E4 G4 C5'),('A2','C4 E4 G4'),('D3','F4 A4 D5'),('Bb2','D4 F4 A4'),('C3','E4 G4 Bb4'),('F2','C4 F4 A4'),('A2','D4 E4 A4')]
MN=[('D3','F4 A4 D5'),('Bb2','F4 Bb4 D5'),('G2','G4 Bb4 D5'),('A2','E4 A4 C#5')]
cc=lambda s:[n(x) for x in s.split()]
def arp(s,f,t,ch,pat,step,v=.6,o=0,**k):
    for i,p in enumerate(pat):
        if p is not None: c=ch+[x+12 for x in ch];s.note(f,c[p]+o,t+i*step,step*1.6,v*(1 if i%4==0 else .8),**k)
def sea(k=.012):
    def f(N):
        t=np.arange(N)/SR;x=np.stack([svf(RS(c).randn(N),500+380*np.sin(2*np.pi*t*8/(N/SR)*.5)**2,.9,0) for c in(1,2)],1);return x*(.35+.65*np.sin(2*np.pi*t*4/(N/SR))**2)[:,None]*k
    return f
def title():
    s=Song(72,64)
    for r in range(2):
        for i,(b,c) in enumerate(CH):
            t=r*32+i*4;s.note(sub,n(b),t,3.8,.5);[s.note(pad,m,t,4,.8,pan=p) for m,p in zip(cc(c),(-.5,0,.5))];arp(s,piano,t,cc(c),[0,1,2,3,2,1,2,1],.5,.34,-12,pan=-.2,rv=.35)
            if r: [s.note(strs,m-(12 if k else 0),t,4,.5,pan=.4-k*.4,a=.6) for k,m in enumerate(cc(c)[1:])]
        s.mel(piano,r*32,TH,0,.62,pan=.12,rv=.45)
        if r: s.mel(flute,32,TH,0,.4,pan=-.25,rv=.6)
    s.out('title',.88,1.2,.12,sea())
def ch1():
    s=Song(98,128)
    for r in range(4):
        for i,(b,c) in enumerate(CH):
            t=r*32+i*4;C=cc(c);arp(s,gaya,t,C,[0,2,1,3,2,4,3,1],.5,.62,-12,pan=-.3,rv=.25);arp(s,pluck,t+.25,C,[None,1,None,2,None,3,None,2],.5,.34,0,pan=.4);s.note(sub,n(b),t,1.4,.75);s.note(sub,n(b)+(7 if i%2 else 0),t+2.5,1.2,.6)
            if r>0:
                for q in(0,1.5,2.5): s.dr(jang,t+q,.6)
                for q in(1,2,3,3.5): s.dr(jang,t+q,.36,pan=.25,h=1)
                for q in range(8): s.dr(shk,t+q*.5,.45+.3*(q%2),pan=.5)
            if r>1: s.dr(kick,t,.42);s.dr(kick,t+2,.36);s.dr(clap,t+3,.14)
            if r in(1,3): [s.note(strs,m,t,3.9,.42,pan=p,a=.4) for m,p in zip(C,(-.6,0,.6))]
        if r==1: s.mel(flute,32,TH,0,.62,pan=.15,rv=.45)
        if r==2: s.mel(gaya,64,[(m if m else 0,d) for m,d in TH],0,.6,pan=.1);s.mel(ep,64,TH,-12,.3,pan=-.2)
        if r==3: s.mel(flute,96,TH,0,.62,pan=.15,rv=.45);s.mel(strs,96,TH,-12,.5,pan=-.3)
    s.out('ch1',.8,.9,.13)
def ch2():
    s=Song(116,128);G=[('D3','C4 F4 A4 E4'),('G2','B3 F4 A4 E4'),('Bb2','A3 D4 F4 C5'),('A2','G3 C#4 F4 Bb4')]
    rf=[('D5',.5),('F5',.25),('G5',.75),('A5',.5),(0,.5),('C6',.5),('A5',.5),('G5',.5),('F5',.75),('D5',.25),(0,.5),('C5',.5),('D5',1),(0,1)];r2=[('A5',.5),('Bb5',.25),('A5',.75),('G5',.5),('F5',1),(0,.5),('D5',.5),('E5',.75),('F5',.25),('E5',.5),('C#5',.5),('A4',1.5),(0,.5)]
    for b in range(32):
        t=b*4;R,c=G[b%4];C=cc(c);sec=b//8;bn=n(R)
        for q,d,o in((0,.4,0),(.75,.2,0),(1.5,.4,12),(2,.3,0),(2.75,.2,7),(3.25,.4,10)): s.note(bass,bn+o-(12 if bn>45 else 0),t+q,d,.8,rv=.04)
        for q in(.5,1.5,2.25,3.5): [s.note(ep,m,t+q,.3,.42,pan=(-.4,.1,.4,.2)[k],rv=.16) for k,m in enumerate(C)]
        for q in(0,1.75,2.5): s.dr(kick,t+q,.8)
        for q in(1,3): s.dr(snare,t+q,.62);s.dr(clap,t+q,.3)
        for q in range(8): s.dr(hat,t+q*.5+(.04 if q%2 else 0),.8 if q%2 else .5,pan=.3)
        s.dr(hat,t+3.5,.6,pan=.3,o=1)
        if sec in(1,3) and b%2==0: s.mel(lead if sec==1 else flute,t,rf if b%4==0 else r2,0,.55,pan=.1,rv=.3)
        if sec==2: arp(s,bell,t,C,[0,None,2,3,None,1,3,None],.5,.3,12,pan=-.3,rv=.5);[s.note(brass,m,t+q,.25,.5,pan=.3) for m in C[1:3] for q in(0,.75)]
        if sec==3: [s.note(strs,m+12,t,3.9,.35,pan=-.4,a=.2) for m in C[:2]]
        if b%8==7: [s.dr(tom,t+3+k*.25,.5,pan=k*.2-.3,m=55-k*3) for k in range(4)]
    s.out('ch2',.72,.7,.15)
def ch3():
    s=Song(142,128)
    P=[('D3','D4 F4 A4'),('D3','D4 F4 A4'),('Bb2','D4 F4 Bb4'),('C3','E4 G4 C5'),('G2','D4 G4 Bb4'),('Bb2','D4 F4 Bb4'),('A2','E4 A4 C5'),('A2','E4 A4 C#5')];m1=[('D5',1.5),('E5',.5),('F5',1),('A5',1),('G5',1.5),('F5',.5),('E5',2),('F5',1.5),('G5',.5),('A5',1),('Bb5',1),('A5',1.5),('G5',.5),('E5',2)];m2=[('Bb5',1.5),('A5',.5),('G5',1),('D5',1),('F5',1.5),('G5',.5),('F5',2),('E5',1.5),('A5',.5),('C6',1),('B5',1),('A5',4)]
    for b in range(32):
        t=b*4;R,c=P[b%8];C=cc(c);sec=b//8;bn=n(R)
        for q in range(16):
            v=1 if q%4==0 else .55 if q%2==0 else .4;s.note(strs,C[[0,2,1,2][q%4]]+(12 if sec%2 else 0),t+q*.25,.2,v*.75,pan=-.3,rv=.12,a=.012);s.dr(shk,t+q*.25,.3+.3*(q%4==0),pan=.4)
        for q in(0,.5,1.5,2,2.5,3.5): s.note(bass,bn-(12 if bn>45 else 0),t+q,.35,.85,rv=.03)
        for q in(0,.75,2,2.75): s.dr(kick,t+q,.85)
        for q in(1,3): s.dr(snare,t+q,.7)
        for q in range(8): s.dr(hat,t+q*.5,.6,pan=.25)
        s.dr(taiko,t,.35)
        if sec>0: [s.note(brass,m-12,t,1.4,.55,pan=.35) for m in C[:2]];[s.note(brass,m-12,t+2.5,.8,.45,pan=.35) for m in C[:2]]
        if b%8==0 and sec in(1,3): s.mel(lead,t,m1,0,.62,pan=.05,rv=.3);s.mel(lead,t+16,m2,0,.62,pan=.05,rv=.3)
        if b%8==0 and sec==2: s.mel(flute,t,[(m,d) for m,d in TH],0,.6,pan=.1,rv=.4);s.mel(strs,t,TH,-12,.5,pan=-.2)
        if b%8==0: s.dr(crash,t,.8)
        if b%8==7: [s.dr(snare,t+2+k*.25,.3+k*.06) for k in range(8)]
    s.out('ch3',.76,.7,.16)
def ch4():
    s=Song(78,96)
    for r in range(3):
        for i,(b,c) in enumerate(CH):
            t=r*32+i*4;C=cc(c);[s.note(pad,m,t,4,1,pan=p) for m,p in zip(C,(-.6,0,.6))];s.note(sub,n(b)-(12 if n(b)>45 else 0),t,3.6,.7);arp(s,bell,t,C,[0,None,2,None,4,None,3,None,1,None,3,None,5,None,2,None],.25,.42,12,pan=.35,rv=.8)
            if r: s.dr(taiko,t,.3);s.dr(kick,t+2.5,.3);s.dr(clap,t+2,.12,rv=.5);[s.dr(shk,t+q*.5,.25,pan=-.4) for q in range(8)]
            if r==2: [s.note(choir,m,t,4,.6,pan=p,rv=.6) for m,p in zip(C,(-.4,.1,.5))]
        if r==1: s.mel(piano,32,TH,0,.5,pan=-.1,rv=.7)
        if r==2: s.mel(flute,64,TH,-12,.5,pan=.1,rv=.7);s.mel(bell,64,TH,12,.18,pan=-.3,rv=.8)
    s.out('ch4',.9,1.5,.12)
def ch5():
    s=Song(100,128);P=[('D3','D4 A4 E5'),('Bb2','D4 A4 F5'),('G2','D4 Bb4 F5'),('A2','E4 A4 D5')]
    for b in range(32):
        t=b*4;R,c=P[b%4];C=cc(c);sec=b//8;arp(s,piano,t,C,[0,1,2,None,1,2,None,1],.5,.42,0,pan=-.2,rv=.5);s.note(sub,n(R)-(12 if n(R)>45 else 0),t,3.4,.7)
        if sec>0: [s.note(choir,m-12,t,4,.55,pan=p,rv=.6) for m,p in zip(C,(-.5,0,.5))];s.dr(taiko,t,.5);s.dr(taiko,t+2.75,.3)
        if sec>1: [s.dr(jang,t+q,.4) for q in(0,1.5,3)];[s.dr(shk,t+q*.25,.24,pan=.4) for q in range(16)];s.dr(kick,t,.5);s.dr(kick,t+2,.45);s.dr(snare,t+3,.26)
        if sec==1 and b%8==0: s.mel(bell,t,[(m,d) for m,d in TH],0,.4,pan=.3,rv=.8)
        if sec==3 and b%8==0: s.mel(strs,t,TH,0,.62,pan=.1,rv=.5);s.mel(piano,t,TH,12,.35,pan=-.3,rv=.6)
        if sec==2: s.note(bell,n('D6') if b%2 else n('A5'),t+1.5,2,.22,pan=.5,rv=1)
    s.out('ch5',.9,1.2,.13)
def boss(name,bpm,mel,extra=0,ldr=lead):
    s=Song(bpm,128);P=MN
    for b in range(32):
        t=b*4;R,c=P[(b//2)%4] if not extra else P[b%4];C=cc(c);sec=b//8;bn=n(R)-(12 if n(R)>45 else 0)
        for q in range(8): s.note(bass,bn+(12 if q in(3,6) else 0),t+q*.5,.4,.95,rv=.02,dr=2.4);(s.note(gtr,bn+12,t+q*.5,.38 if q%4 else .7,.8 if q%4==0 else .5,pan=.45 if q%2 else -.45,rv=.05) if sec!=0 or b>=4 else None)
        for q in range(16): s.note(strs,C[[0,1,2,1,0,2,1,2][q%8]]+12,t+q*.25,.18,.55 if q%4 else .8,pan=-.35,rv=.15,a=.01)
        for q in(0,.5,1.75,2.5,3.25) if sec%2 else(0,1.5,2,2.75): s.dr(kick,t+q,.95)
        for q in(1,3): s.dr(snare,t+q,.85)
        for q in range(8): s.dr(hat,t+q*.5,.75,pan=.3,o=q%4==3)
        s.dr(taiko,t,.6);s.dr(taiko,t+1.5,.35)
        [s.note(brass,m-12,t,.9,.7,pan=.3) for m in C[:2]];[s.note(brass,m-12,t+1.5,.4,.6,pan=.3) for m in C[:2]]
        if extra or sec>1: [s.note(choir,m,t,4,.62,pan=p,rv=.4) for m,p in zip(C,(-.5,0,.5))]
        if b%8==0: s.dr(crash,t,1)
        if b%4==3: [s.dr(tom,t+2.5+k*.25,.7,pan=k*.15-.4,m=57-k*3) for k in range(6)]
    for sec in(1,3): s.mel(ldr,sec*32,mel,0,.72,pan=.06,rv=.28);(s.mel(strs,sec*32,mel,0,.5,pan=-.25,rv=.3) if sec==3 else None)
    if extra: s.mel(brass,64,mel,-12,.7,pan=.1,rv=.4)
    s.out(name,.78,.75,.19)
MB=[('D5',.75),('F5',.75),('E5',.5),('D5',1),('A4',1),('D5',.75),('F5',.75),('G5',.5),('A5',2),('Bb5',.75),('A5',.75),('G5',.5),('F5',1),('D5',1),('F5',.75),('G5',.75),('F5',.5),('D5',2),('G5',.75),('Bb5',.75),('A5',.5),('G5',1),('D5',1),('Bb5',1),('A5',1),('G5',2),('E5',.75),('A5',.75),('C#6',.5),('E6',1),('C#6',1),('D6',1),('C#6',1),('A5',2)]
MD=[('A5',2),('G5',1),('F5',1),('D5',3),('E5',1),('F5',2),('E5',1),('C5',1),('D5',4),('Bb5',2),('A5',1),('G5',1),('D5',2),('G5',2),('F5',1.5),('E5',.5),('F5',1),('G5',1),('A5',4)]
def b4():
    s=Song(134,128);P=[('D3','F4 A4 D5'),('C3','E4 G4 C5'),('Bb2','D4 F4 Bb4'),('A2','E4 A4 C#5')]
    for b in range(32):
        t=b*4;R,c=P[b%4];C=cc(c);sec=b//8;bn=n(R)-(12 if n(R)>45 else 0)
        for q in range(16): s.note(piano,(C+[x+12 for x in C])[[0,2,4,2,3,1,4,5][q%8]],t+q*.25,.3,.5 if q%4 else .75,pan=-.25+.5*(q%2),rv=.25)
        for q in(0,1.5,3): s.note(bass,bn,t+q,1.1 if q<3 else .8,.75,rv=.05);s.dr(taiko,t+q,.75 if q==0 else .5)
        for q in(1,2.5): s.dr(jang,t+q,.8);s.dr(jang,t+q+.5,.5,pan=.3,h=1)
        if sec: 
            for q in range(8): s.dr(shk,t+q*.5,.5,pan=.4)
            s.dr(kick,t,.8);s.dr(kick,t+2,.7);s.dr(snare,t+1,.5);s.dr(snare,t+3,.6);[s.note(strs,m,t,3.9,.7,pan=p,a=.08) for m,p in zip(C,(-.6,0,.6))]
        if sec>1: [s.note(choir,m,t,4,.6,pan=p,rv=.5) for m,p in zip(C,(-.4,0,.4))]
        if b%8==0: s.dr(crash,t,.8)
    s.mel(flute,32,MD,0,.8,pan=.1,rv=.4);s.mel(strs,64,MD,0,.85,pan=-.1,rv=.35);s.mel(gaya,64,MD,0,.7,pan=.3);s.mel(strs,96,TH,0,.95,pan=0,rv=.4);s.mel(flute,96,TH,12,.45,pan=.3,rv=.4);s.out('boss4',.84,.9,.17)
def end():
    s=Song(74,128)
    for r in range(4):
        for i,(b,c) in enumerate(CH):
            t=r*32+i*4;C=cc(c);arp(s,piano,t,C,[0,1,2,3,4,3,2,1],.5,.46,-12,pan=-.2,rv=.4);s.note(sub,n(b)-(12 if n(b)>45 else 0),t,3.7,.7)
            if r: [s.note(strs,m,t,4,.6+.12*r,pan=p,a=.35) for m,p in zip(C,(-.6,0,.6))]
            if r>1: s.dr(taiko,t,.35);s.dr(kick,t+2,.32);s.dr(snare,t+2,.16);[s.dr(shk,t+q*.5,.3,pan=.4) for q in range(8)];arp(s,gaya,t,C,[0,2,1,3,2,4,3,1],.5,.4,0,pan=.4)
            if r==3: [s.note(choir,m,t,4,.6,pan=p,rv=.6) for m,p in zip(C,(-.4,0,.4))]
    s.mel(piano,0,TH,0,.66,pan=.1,rv=.5);s.mel(flute,32,TH,0,.62,pan=.1,rv=.5);s.mel(piano,32,TH,0,.4,pan=-.2);s.mel(strs,64,TH,0,.95,rv=.45);s.mel(piano,64,TH,12,.34,pan=.3);s.mel(strs,96,TH,0,1.0,rv=.45);s.mel(flute,96,TH,12,.5,pan=.25,rv=.5);s.mel(brass,96,TH,-12,.5,pan=-.2,rv=.4);s.out('end',.88,1.1,.14)
def mid():
    """중간 보스: 자진모리 장단 위에 가야금이 앞장서고 관악이 받는다"""
    s=Song(144,128);P=[('D3','F4 A4 D5'),('F2','F4 A4 C5'),('G2','G4 Bb4 D5'),('A2','E4 A4 C#5')]
    m1=[('D5',.5),('D5',.25),('F5',.25),('A5',.75),('G5',.25),('F5',.5),('G5',.5),('E5',1),('F5',.5),('F5',.25),('G5',.25),('C6',.75),('A5',.25),('G5',.5),('A5',.5),('F5',1),('G5',.5),('Bb5',.5),('A5',.5),('G5',.5),('F5',.75),('G5',.25),('D5',1),('E5',.5),('F5',.5),('G5',.5),('A5',.5),('C#6',.5),('A5',.5),('A5',1)]
    for b in range(32):
        t=b*4;R,c=P[b%4];C=cc(c);sec=b//8;bn=n(R)-(12 if n(R)>45 else 0)
        for q in(0,.75,1.5,2,2.75,3.5): s.note(bass,bn+(12 if q in(1.5,3.5) else 0),t+q,.4,.9,rv=.03)
        for q in(0,.75,1.5,2,3): s.dr(jang,t+q,.85 if q in(0,2) else .55,pan=-.1)
        for q in(.5,1.25,2.5,3.25,3.75): s.dr(jang,t+q,.42,pan=.3,h=1)
        s.dr(kick,t,.9);s.dr(kick,t+2,.8);s.dr(snare,t+1,.45);s.dr(snare,t+3,.7);[s.dr(shk,t+q*.25,.3+.25*(q%4==2),pan=.45) for q in range(16)]
        if sec!=0: [s.note(strs,m,t+q,.22,.5,pan=-.35,rv=.15,a=.01) for m in C[:2] for q in(0,.5,1,1.5,2,2.5,3,3.5)]
        if sec in(1,3): [s.note(brass,m-12,t+q,d,.6,pan=.3) for m in C[:2] for q,d in((0,.5),(1.5,.4),(2.75,.5))]
        if sec==2: arp(s,gaya,t,C,[0,2,3,4,3,2,1,2]*2,.25,.5,0,pan=.3)
        if b%8==0: s.dr(crash,t,.8)
        if b%4==3: [s.dr(taiko,t+2+k*.5,.5+.08*k) for k in range(4)]
    for sec,ins,o,v in((0,gaya,0,.8),(1,gaya,0,.8),(1,flute,0,.45),(3,flute,12,.5),(3,lead,0,.55),(3,gaya,0,.6)): s.mel(ins,sec*32,m1*2,o,v,pan=.1 if ins is gaya else -.15,rv=.25)
    s.mel(strs,64,TH,0,.75,pan=-.1,rv=.4);s.out('mid',.70,.75,.14)
def doll():
    """작년의 이레: 오르골이 '비 오면'을 틀리게 기억한다. 틀린 음이 그대로 싸움이 된다"""
    W_=[('D5',1.5),('F5',.5),('Ab5',1),('G5',1),('E5',1.5),('G5',.5),('C#5',2),('C5',1),('E5',1),('G5',1),('Eb5',1),('F5',3),(0,1),('D5',1.5),('F5',.5),('A5',1),('C6',1),('Bb5',1),('Ab5',1),('G5',1),('E5',1),('A5',2),('F5',1),('C#5',1),('D5',3),(0,1)]
    s=Song(126,160);P=[('D3','F4 A4 D5'),('Bb2','F4 Bb4 D5'),('E3','E4 G4 Bb4'),('A2','E4 A4 C#5')]
    s.mel(bell,0,W_,12,.55,pan=.2,rv=.8)
    for b in range(40):
        t=b*4;R,c=P[b%4];C=cc(c);sec=b//8;bn=n(R)-(12 if n(R)>45 else 0)
        s.note(sub,bn+12 if bn<26 else bn,t,3.6,.5)
        if sec==0: [s.note(bell,m+12,t+q,1,.13,pan=-.4,rv=.9) for m,q in zip(C,(0,1.5,3))];continue
        for q in range(16): s.note(piano,(C+[x+12 for x in C])[[0,3,1,4,2,4,1,3][q%8]],t+q*.25,.28,.42 if q%4 else .66,pan=-.3+.6*(q%2),rv=.25)
        for q in(0,1.5,3): s.note(bass,bn,t+q,.9,.75,rv=.04)
        s.dr(taiko,t,.6);s.dr(taiko,t+1.5,.4);s.dr(taiko,t+3,.45);[s.dr(shk,t+q*.5,.4,pan=.4) for q in range(8)]
        if sec>1: s.dr(kick,t,.85);s.dr(kick,t+2.5,.7);s.dr(snare,t+1,.6);s.dr(snare,t+3,.7);[s.note(strs,m,t,3.9,.6,pan=p,a=.06) for m,p in zip(C,(-.5,0,.5))]
        if sec>2: [s.note(choir,m,t,4,.5,pan=p,rv=.5) for m,p in zip(C,(-.4,0,.4))]
        if b%8==0: s.dr(crash,t,.7)
    s.mel(bell,32,W_,12,.4,pan=.3,rv=.7);s.mel(strs,64,W_,0,.85,pan=-.1,rv=.35);s.mel(gaya,64,W_,0,.6,pan=.3);s.mel(flute,96,TH,0,.8,pan=.1,rv=.4);s.mel(strs,96,TH,-12,.6,pan=-.2);s.mel(strs,128,TH,0,.95,rv=.4);s.mel(bell,128,W_,12,.35,pan=.35,rv=.7);s.out('doll',.74,.95,.14)
def night():
    """밤길: 발소리만 한 피아노와 먼 해금"""
    s=Song(84,96)
    for r in range(3):
        for i,(b,c) in enumerate(CH):
            t=r*32+i*4;C=cc(c);arp(s,piano,t,C,[0,None,2,1,None,3,2,None],.5,.42,-12,pan=-.2,rv=.45);s.note(sub,n(b)-(12 if n(b)>45 else 0),t,3.4,.65);s.note(pluck,C[1]+12,t+1.5,.5,.3,pan=.4,rv=.5);s.note(pluck,C[2]+12,t+3.25,.5,.24,pan=.5,rv=.5)
            if r: s.dr(kick,t,.4);s.dr(clap,t+2,.12,rv=.4);[s.dr(shk,t+q*.5,.26+.12*(q%2),pan=.45) for q in range(8)];[s.note(pad,m,t,4,.7,pan=p) for m,p in zip(C,(-.5,0,.5))]
            if r==2: s.dr(jang,t+1,.35);s.dr(jang,t+2.5,.4);s.dr(jang,t+3.25,.25,h=1,pan=.3)
    s.mel(flute,32,TH,-12,.62,pan=.15,rv=.6);s.mel(strs,64,TH,0,.55,pan=.2,rv=.55);s.mel(piano,64,TH,12,.28,pan=-.3,rv=.6);s.out('night',.86,1.2,.13,sea(.008))
def fair():
    """운동회: 풍금과 북이 세 박자로 돈다. 물속이라 모든 것이 반 박자 늦게 울린다"""
    s=Song(132,144);P=[('F2','A4 C5 F5'),('C3','G4 C5 E5'),('D3','A4 D5 F5'),('Bb2','F4 Bb4 D5'),('F2','A4 C5 F5'),('G2','G4 Bb4 D5'),('C3','G4 Bb4 E5'),('F2','A4 C5 F5')]
    m=[('C5',1),('F5',1),('A5',1),('G5',2),('E5',1),('F5',1),('D5',1),('F5',1),('D5',3),('C5',1),('F5',1),('A5',1),('Bb5',2),('G5',1),('A5',1),('G5',1),('E5',1),('F5',3)]
    for b in range(48):
        t=b*3;R,c=P[b%8];C=cc(c);sec=b//8;s.note(bass,n(R)-(12 if n(R)>45 else 0),t,1.2,.55,rv=.1)
        for q in(1,2): [s.note(ep,x-12,t+q,.6,.34,pan=.25,rv=.4) for x in C]
        s.dr(taiko,t,.3);[s.dr(shk,t+q,.25,pan=.4) for q in(1,1.5,2,2.5)]
        if sec>0: [s.note(pad,x,t,3,.6,pan=p) for x,p in zip(C,(-.5,0,.5))]
        if sec in(2,3,5): s.dr(jang,t,.4);s.dr(jang,t+1.5,.3);s.dr(jang,t+2,.3,h=1,pan=.3)
    for sec,ins,o,v in((0,bell,0,.3),(1,flute,0,.6),(2,flute,0,.6),(2,bell,12,.2),(3,piano,0,.5),(4,strs,0,.6),(5,strs,0,.7),(5,flute,12,.35)): s.mel(ins,sec*24,m,o,v,pan=.12,rv=.65)
    s.out('fair',.86,1.4,.13,sea(.006))
def lull():
    """불가: 엄마가 흥얼거리던 여섯 박. 마지막 바퀴에서야 '비 오면'이 겨우 들린다"""
    s=Song(108,144);P=[('F2','A3 C4 F4'),('D3','A3 D4 F4'),('Bb2','Bb3 D4 F4'),('C3','G3 C4 E4'),('A2','A3 C4 E4'),('D3','A3 D4 F4'),('G2','Bb3 D4 G4'),('C3','Bb3 C4 E4')]
    m=[('A4',2),('C5',1),('F5',3),('E5',2),('D5',1),('A4',3),('Bb4',2),('D5',1),('F5',2),('D5',1),('C5',6),('E5',2),('C5',1),('A4',3),('D5',2),('F5',1),('E5',2),('D5',1),('Bb4',2),('D5',1),('G5',2),('F5',1),('E5',3),(0,3)]
    for r in range(3):
        for i,(b,c) in enumerate(P):
            t=r*48+i*6;C=cc(c);s.note(sub,n(b)-(12 if n(b)>45 else 0),t,5.4,.5)
            for q,k in enumerate((0,1,2,1,2,1)): s.note(pluck,C[k]+(12 if q>2 else 0),t+q,1.6,.42 if q%3==0 else .28,pan=-.35+.1*q,rv=.45)
            if r: [s.note(pad,x,t,6,.7,pan=p) for x,p in zip(C,(-.5,0,.5))];s.note(bell,C[2]+24,t+4.5,1,.08,pan=.5,rv=.9)
            if r==2: [s.note(strs,x+12,t,6,.4,pan=p,a=.8) for x,p in zip(C[1:],(-.4,.4))]
    s.mel(piano,0,m,0,.5,pan=.12,rv=.55);s.mel(flute,48,m,0,.5,pan=.1,rv=.65);s.mel(piano,48,m,-12,.24,pan=-.3,rv=.5);s.mel(flute,96,m,0,.42,pan=.2,rv=.65)
    s.mel(bell,96,[(a,d*1.5) for a,d in TH[:12]],0,.2,pan=-.35,rv=.85);s.out('lull',.9,1.3,.12,sea(.007))
def boat():
    """뱃노래: 메기고 받는다. 가야금이 메기면 여럿이 받고, 북은 노 젓는 자리에만 떨어진다"""
    s=Song(112,128);P=[('D3','F4 A4 D5'),('D3','F4 A4 C5'),('G2','G4 Bb4 D5'),('A2','E4 A4 C5'),('Bb2','F4 Bb4 D5'),('C3','E4 G4 C5'),('G2','G4 Bb4 D5'),('D3','F4 A4 D5')]
    call=[('D5',.75),('F5',.25),('G5',1),('A5',1.5),('G5',.5),('F5',.5),('G5',.5),('D5',1),(0,2)];ans=[('A4',.5),('C5',.5),('D5',1),('F5',.5),('D5',.5),('C5',1),('D5',2),(0,2)]
    c2=[('A5',.75),('C6',.25),('D6',1),('C6',1),('A5',1),('G5',.5),('A5',.5),('G5',.5),('F5',.5),(0,2)];a2=[('F5',.5),('G5',.5),('A5',1),('G5',.5),('F5',.5),('E5',1),('D5',2),(0,2)]
    for b in range(32):
        t=b*4;R,c=P[b%8];C=cc(c);sec=b//8;bn=n(R)-(12 if n(R)>45 else 0)
        s.dr(taiko,t,.8);s.dr(taiko,t+2.5,.5);s.dr(jang,t+1,.5);s.dr(jang,t+1.75,.35,h=1,pan=.3);s.dr(jang,t+3,.55);s.dr(jang,t+3.5,.35,h=1,pan=.3)
        for q,d in((0,1.3),(1.5,.8),(2.5,1.2)): s.note(bass,bn+(7 if q==1.5 else 0),t+q,d,.6,rv=.06)
        arp(s,gaya,t,C,[0,2,None,1,3,None,2,4],.5,.4,-12,pan=-.35)
        if sec: s.dr(kick,t,.5);s.dr(kick,t+2.5,.4);s.dr(snare,t+3,.3);[s.dr(shk,t+q*.5,.3+.2*(q%2),pan=.45) for q in range(8)]
        if sec>1: [s.note(strs,x,t,3.9,.45,pan=p,a=.2) for x,p in zip(C,(-.6,0,.6))]
        if sec==3: [s.note(brass,x-12,t+q,.5,.4,pan=.35) for x in C[:2] for q in(0,2.5)]
    for sec in range(4):
        for k,(x,y) in enumerate(((call,ans),(c2,a2))):
            t=sec*32+k*16;s.mel(gaya if sec!=2 else flute,t,x,0,.75,pan=.1,rv=.3);s.mel(choir,t+8,y,0,.7,pan=-.2,rv=.5);s.mel(strs,t+8,y,-12 if sec<2 else 0,.45,pan=.2,rv=.35)
            if sec==3: s.mel(flute,t,x,12,.35,pan=-.3,rv=.5)
    s.out('boat',.8,.9,.13,sea(.006))
def wind():
    """연: 두 악기가 줄 하나를 주고받는다. 후렴은 '비 오면'을 장조로 띄운 것"""
    s=Song(120,128);P=[('F2','A4 C5 E5'),('G2','Bb4 D5 F5'),('A2','C5 E5 G5'),('Bb2','D5 F5 A5'),('F2','A4 C5 F5'),('D3','A4 D5 F5'),('G2','Bb4 D5 G5'),('C3','Bb4 E5 G5')]
    m=[('C5',.5),('F5',.5),('A5',1.5),('G5',.5),('F5',1),('G5',1),('Bb5',1.5),('A5',.5),('G5',1),('E5',1),('A5',1.5),('C6',.5),('G5',1),('F5',1),('A5',3),(0,1),('C5',.5),('F5',.5),('A5',1),('C6',1),('A5',1),('D6',2),('C6',1),('A5',1),('Bb5',1),('A5',.5),('G5',.5),('F5',1),('D5',1),('E5',1),('G5',3)]
    for b in range(32):
        t=b*4;R,c=P[b%8];C=[x-12 for x in cc(c)];sec=b//8;bn=n(R)-(12 if n(R)>45 else 0)
        for q in range(16):
            k=[0,1,2,3,4,3,2,1][q%8];s.note(pluck if q%2 else ep,(C+[x+12 for x in C])[k],t+q*.25,.5,.36 if q%4==0 else .22,pan=.5 if q%2 else -.5,rv=.4)
        s.note(sub,bn,t,3.6,.6)
        if sec: [s.note(pad,x,t,4,.7,pan=p) for x,p in zip(C,(-.5,0,.5))];s.dr(kick,t,.55);s.dr(kick,t+1.5,.35);s.dr(clap,t+2,.2,rv=.3);[s.dr(shk,t+q*.25,.22+.2*(q%4==2),pan=.4) for q in range(16)]
        if sec>1: s.dr(jang,t+.75,.3);s.dr(jang,t+2.75,.35);s.dr(jang,t+3.25,.3,h=1,pan=.3);[s.note(strs,x+12,t,4,.42,pan=p,a=.3) for x,p in zip(C[1:],(-.5,.5))]
        if b%8==0 and sec: s.dr(crash,t,.4)
    s.mel(flute,32,m,0,.55,pan=.15,rv=.5);s.mel(gaya,64,m,0,.55,pan=-.2,rv=.3);s.mel(flute,96,m,0,.6,pan=.15,rv=.5);s.mel(strs,96,m,-12,.6,pan=-.2,rv=.4);s.mel(bell,96,m,12,.14,pan=.4,rv=.8);s.out('wind',.84,1.1,.13)
def hide():
    """불빛 밑: 걷다 멈추다. 쉼표가 반이다"""
    s=Song(92,96);P=[('D3','A4 D5 F5'),('Bb2','F4 Bb4 D5'),('E3','G4 Bb4 E5'),('A2','G4 C#5 E5')]
    for b in range(24):
        t=b*4;R,c=P[(b//2)%4];C=cc(c);sec=b//8;bn=n(R)-(12 if n(R)>45 else 0)
        for q in(0,.75,2.25): s.note(bass,bn+(12 if q==.75 else 0),t+q,.22,.7,rv=.1)
        s.dr(kick,t,.4);s.dr(shk,t+1,.3,pan=.4);s.dr(shk,t+3,.4,pan=-.4);s.dr(jang,t+3.5,.25,h=1,pan=.3)
        for q,k in((.5,0),(1.25,1),(2.75,2)) if b%2 else ((.5,2),(1.75,1)): s.note(pluck,C[k],t+q,.3,.5,pan=.3-.3*k,rv=.35)
        if sec: [s.note(strs,x-12,t,3.9,.34,pan=p,a=1.2) for x,p in zip(C,(-.5,0,.5))]
        if sec and b%4==3: s.note(bell,C[1]+12,t+2,1.5,.16,pan=-.4,rv=.9)
        if sec==2: s.dr(taiko,t+2.25,.35);[s.dr(shk,t+q*.25,.16,pan=.5) for q in range(16)];s.note(ep,C[2],t,3,.3,pan=.2,rv=.5)
    s.mel(flute,32,[(a,d) for a,d in TH],-12,.4,pan=.2,rv=.7);s.mel(piano,64,TH,0,.36,pan=-.2,rv=.6);s.out('hide',.84,1.1,.14)
if __name__=='__main__':
    J=dict(title=title,ch1=ch1,ch2=ch2,ch3=ch3,ch4=ch4,ch5=ch5,boss1=lambda:boss('boss1',150,MB),boss3=lambda:boss('boss3',164,MB,0,brass),boss4=b4,boss5=lambda:boss('boss5',156,TH,1),end=end,mid=mid,doll=doll,night=night,fair=fair,lull=lull,boat=boat,wind=wind,hide=hide)
    for k in(sys.argv[1:] or J): J[k]()
