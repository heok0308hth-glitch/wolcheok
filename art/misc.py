import sys;sys.argv=['x']
from terrain import *
A=Atlas(1024)
def fl(rgb,e=0):
    n=np.zeros_like(rgb);n[...,:2]=128;n[...,2]=e;n[...,3]=255;return n
def put(n,t): c,nm,ax,ay=t;A.add(n,c,nm,ax,ay)
# ── 베기 궤적 ──
CL={'k':['#0c4a5c','#1c98a8','#7cf0e0','#ffffff'],'a':['#5c2414','#c8602c','#ffc46c','#ffffff'],'h':['#3c4470','#7c8cc0','#d0dcf4','#ffffff'],'r':['#5c0c24','#d02840','#ff8c70','#fff0e0']}
def arc_(R,th,a0,a1,p,f,sq=1.0,col='k'):
    S=R*2+12;y,x=np.mgrid[0:S,0:S]-S/2.;y=y/sq;r=np.hypot(x,y);a=np.degrees(np.arctan2(-y,x));u=((a-a0)/(a1-a0));w=np.clip(np.sin(np.clip(u,0,1)*3.1416)**.7,0,1)*th*(.45+.55*np.clip(u*1.3,0,1));inn=R-w*(1-f*.7)
    head=p;tail=max(0,f*1.05-.05);on=(u>tail)&(u<head)&(r<R)&(r>inn);q=np.clip((r-inn)/np.maximum(w,1e-3),0,1);v=np.clip((q*1.15+(u-tail)*.55-f*.35)*3.4,0,3).astype(int);dt=((x.astype(int)+y.astype(int))%2==0)|(f<.45)
    c=cols(*CL[col]);o=np.zeros((S,S,4),np.uint8);on&=dt|(q>.6);o[on,:3]=c[v[on]];o[on,3]=255;return o,S//2
for c,R,th in(('k',44,20),('a',60,30),('r',52,24)):
    for n,a0,a1,sq in(('d',115,-65,.86),('u',-75,105,.86),('o',170,-190,.5),('f',160,10,1.0)):
        for i,(p,f) in enumerate(((.55,0),(1,.08),(1,.4),(1,.68),(1,.88))): o,k=arc_(R,th,a0,a1,p,f,sq,c);A.add(f'sl_{n}{c}',o,fl(o,255),k,k)
def lance(L_,w,f,col):
    o=np.zeros((w*2+3,L_+4,4),np.uint8);c=cols(*CL[col])
    for x in range(L_):
        t=x/L_;h=w*(1-abs(t*2-1.25)/1.3)*(1-f);
        if t<f*.8: continue
        for y in range(-int(max(h,0)),int(max(h,0))+1): q=1-abs(y)/max(h,.1);o[w+1+y,x]=[*c[min(3,int(q*3.6+.4))],255]
    return o
for c in 'khr':
    for f in(0,.15,.45,.75): o=lance(92,9,f,c);A.add('th_'+c,o,fl(o,255),6,10)
# ── 타격 ──
def star(R,n,f,c,sd=1,thin=.34):
    S=R*2+5;y,x=np.mgrid[0:S,0:S]-S/2+.5;r=np.hypot(x,y);a=np.arctan2(y,x);rr=RS(sd);o=np.zeros((S,S,4),np.uint8);k=cols(*c)
    for i in range(n):
        b=i/n*6.283+rr.uniform(-.25,.25);L_=R*rr.uniform(.55,1);d=abs(((a-b+np.pi)%(2*np.pi))-np.pi)*r;m=(d<(1-r/L_)*R*thin*(1-f*.7))&(r<L_)&(r>R*f*.75);o[m,:3]=k[2 if i%2 else 3];o[m,3]=255
    m=r<R*.34*(1-f*1.3);o[m,:3]=k[3];o[m,3]=255;return o,S//2
for n,R,c in(('hit',22,CL['k']),('hitb',34,CL['a']),('hitr',24,CL['r'])):
    for f in(0,.3,.6,.85): o,k=star(R,9,f,c,sum(map(ord,n)));A.add(n,o,fl(o,255),k,k)
for f in(0,.12,.3,.5,.7,.9):
    o,k=star(52,12,f,['#7a4a08','#ffb83c','#fff0a0','#ffffff'],9,.16);A.add('parry',o,fl(o,255),k,k)
def boom(R,f,sd,c):
    r=RS(sd);S=R*2+8;h=np.zeros((S,S));Y,X=np.mgrid[0:S,0:S]
    for i in range(16): a=r.rand()*6.28;d=r.rand()**.6*R*(.35+.5*f);q=R*(.26+.3*r.rand())*(1-f*.75);h=np.maximum(h,np.sqrt(np.maximum(0,q*q-(X-S/2-math.cos(a)*d)**2-(Y-S/2-math.sin(a)*d+f*6)**2)))
    l=Ly(S,S);l.mass(np.where(h>1,1,0),h,c,1,1.2,sd,wrap=False,amb=.1,jit=.4);return l.rgba(),S//2
for i,f in enumerate((0,.15,.35,.6,.85)): o,k=boom(34,f,5,rampn(6,*(['#ffb040','#ffe48c','#ffffff'] if i<2 else ['#6c2434','#d8542c','#ffc05c'] if i<4 else ['#2c2438','#5c4c5c','#8c7c80'])));A.add('boom',o,fl(o,255 if i<4 else 0),k,k)
for i,f in enumerate((0,.25,.5,.75,.95)): o,k=boom(9,f,8+i,rampn(4,'#a89ca8','#d8ccc4','#fff8ec'));A.add('dust',o,fl(o),k,k)
for i,f in enumerate((0,.3,.6,.9)): o,k=boom(13,f,3,rampn(5,'#1c7484','#6cd8d0','#ffffff'));A.add('splash',o,fl(o,90),k,k)
def ringp(R,w,c):
    S=R*2+5;y,x=np.mgrid[0:S,0:S]-S/2+.5;r=np.hypot(x,y);o=np.zeros((S,S,4),np.uint8);m=(r<R)&(r>R-w);o[m]=[*cols(c)[0],255];return o,S//2
for i,(R,w) in enumerate(((8,6),(16,5),(24,3),(30,2),(34,1))): o,k=ringp(R,w,'#ffffff' if i<2 else '#9cf4e8');A.add('ring',o,fl(o,255),k,k)
# ── 사물 ──
def anch():
    s=Sc();s.grp();s.tor('brass',(0,0,0),7,1.7);s.grp();s.sph('awr',(0,11,0),4.6);s.ell('mcl',(0,9.4,0),(4.5,2.6,4.5),k=.2);s.grp();s.cap('iron',(0,15,0),(0,19,0),.7);return s
put('an',R_(anch(),30,40,15,26,18,0));
for i in range(6): s=Sc();s.grp();s.push(Ry(i*30));s.cyl('gold',(0,0,0),4.6,.9,.4,M=Rx(90));s.grp();s.cyl('gold',(0,0,0),2.6,1.2,.3,M=Rx(90));s.pop();put('coin',R_(s,14,14,7,7,0,0))
s=Sc();s.grp();s.sph('salt',(0,0,0),4);put('pearl',R_(s,12,12,6,6,0,0))
def gfish(t): 
    s=Sc();s.grp();s.ell('gold',(0,0,0),(9,5,3.4),pat=4,pp=(2.4,2.2,1.4));s.ply('gold',[(-7,0),(-15,6+sn(t)),(-12.5,0),(-15,-6+sn(t))],.8,r=.3);s.ply('gold',[(-4,4),(2,8.4),(4,4)],.6,r=.2);s.grp();s.sph('void',(6,1.2,2.8),1.1);return s
for i in range(4): put('fish',R_(gfish(i/4),40,24,20,12,22+sn(i/4)*14,0))
put('stall',R_(pojang(),160,100,80,88,14,5));put('stall0',R_(pojang(0),160,100,80,88,14,5))
for i in range(4): put('cat',R_(cat(i/4),50,40,25,32,30,5))
put('cats',R_(cat(0,1),50,40,25,32,30,5))
def laundry():
    s=Sc()
    for x in(-44,44): s.grp();s.cyl('wood',(x,26,0),1.6,26,.3);s.cap('wood',(x-6,50,0),(x+6,50,0),1)
    s.grp();s.cap('muf',(-44,49,0),(44,49,0),.45);
    for x,w,h,m in((-32,7,17,'mcl'),(-13,8.4,24,'muf'),(8,5.4,12,'awb'),(27,8,20,'mcl')): s.grp();s.ply(m,[(x-w,49),(x+w,49),(x+w*.92,49-h),(x+w*.3,49-h+1.6),(x-w*.4,49-h-1),(x-w*.96,49-h+1)],.8,r=.3,no=.5,nf=.2);[s.box('wood',(x+a,50,.8),(.6,1.6,.6),.2) for a in(-w*.6,w*.6)]
    return s
put('laundry',R_(laundry(),120,70,60,60,10,3));put('house',R_(house(64,32,1),260,140,130,116,14,5))
put('tuna',R_(tuna(30),80,130,40,14,14,3));s=Sc();s.grp();s.cone('ice',(0,-9,0),.3,4.4,9,no=.6,nf=.3);put('icicle',R_(s,16,26,8,3,0,0))
def bladew(a):
    s=Sc();s.push(Rz(a));s.grp();s.cyl('iron',(0,0,0),6,2.4,.6,M=Rx(90));
    for i in range(5): s.grp();s.push(Rz(i*72));s.ply('steel',[(4,-3),(15,-1),(19,6),(12,4.4),(5,3)],1,r=.3);s.pop()
    s.grp();s.sph('redl',(0,0,2),2);return s
for i in range(3): put('saw',R_(bladew(i*24),44,44,22,22,0,0))
b=Sc();b.grp();b.sph('verm',(0,0,0),32,no=.5,nf=.08);b.grp();b.ell('mcl',(0,-9,0),(31.4,24,31.4),k=.5,no=.5,nf=.08);b.grp();b.tor('ink',(0,2.6,0),32.2,1.2,M=Rx(90));b.grp();b.cap('btl',(0,32,0),(0,40,0),3,2);put('ball',R_(b,80,90,40,48,0,6))
def bottle(t):
    s=Sc();s.push(Rz(18+sn(t)*8));s.grp();s.cyl('glass',(0,-1,0),4.2,6,1.6);s.cone('glass',(0,6.4,0),3.6,1.6,1.8,k=1);s.cyl('glass',(0,9,0),1.7,1.8,.3);s.grp();s.cyl('mcl',(0,-1.6,3.0),1.8,4,.5);s.grp();s.cyl('wood',(0,11.6,0),1.5,1.3,.3);s.grp();s.tor('verm',(0,-1.6,3),2,.5,M=Rx(90));return s
for i in range(6): put('bottle',R_(bottle(i/6),30,36,15,18,10,4))
put('tank',R_((lambda s:(s.grp(),s.box('wood',(0,4,0),(30,4,14),1),s.grp(),s.box('cor3',(0,24,0),(27,15,12),1,pat=6,m2='glass',pp=(9,)),s.grp(),s.box('iron',(0,40,0),(30,2,14),.6),s.box('iron',(-29,24,0),(1.6,17,13.6),.4),s.box('iron',(29,24,0),(1.6,17,13.6),.4),s)[-1])(Sc()),90,70,45,60,12,6))
put('hookd',R_(hookb(11),50,70,14,8,0,0));put('barb',R_(hookb(5),30,34,8,6,0,0))
def trn():
    s=b3h(0,1) if 0 else Sc();s.grp();s.box('train',(0,27,0),(70,24,20),6,pat=14,m2='verm',pp=(0,90,-6,3));s.grp();s.box('glass',(58,34,0),(13,8,18),2);
    for x in(-50,-24,2,28): s.grp();s.box('glow',(x,34,20),(9,6.4,.8),.6)
    for z in(-10,10): s.grp();s.sph('moon',(70,18,z),4)
    for x in(-50,-20,20,50): s.grp();s.cyl('iron',(x,4,14),5,3,.6,M=Rx(90))
    s.grp();s.box('ink',(0,53,0),(60,3,12),1);return s
put('train',R_(trn(),190,80,95,66,8,4))
for i in range(4): # 벨트, 부서지는 판, 바운스
    o=np.zeros((9,16,4),np.uint8);c=cols('#10141f','#28303f','#4c5a6c','#f0b030')
    for x in range(16):
        for y in range(9): o[y,x]=[*c[2 if y==0 else 1 if y<7 else 0],255]
        if (x-i*4)%16<5 and 1<y: pass
        if (x+0-i*4)%16<4: o[1:4,x,:3]=c[3]
    A.add('belt',o,fl(o),0,0)
s=Sc();s.grp();s.box('wood',(0,-4,0),(7.6,4,6),.8,no=.6,nf=.2,pat=1,m2=-60,pp=(3,0,.5));s.grp();s.sph('iron',(-5,-2,6),.9);s.sph('iron',(5,-2,6),.9);put('crum',R_(s,18,14,8,2,0,0))
for h in(0,3,-2): s=Sc();s.grp();s.ell('verm',(0,-4+h*.4,0),(24,6+h*.7,10),pat=2,m2='mcl',pp=(12,0,.3));s.grp();s.tor('rope',(0,-7,0),22,1.4,M=Rx(90));put('pad',R_(s,60,34,30,14,0,14))
s=Sc();s.grp();s.box('wood',(0,-4,0),(32,4,9),1,pat=2,m2=-60,pp=(9,0,.7));s.grp();[s.sph('orange',(x,-10,4),5) for x in(-22,0,22)];put('raft',R_(s,80,34,40,12,0,8))
s=Sc();s.grp();s.cap('iron',(0,0,0),(0,90,0),4,4,pat=1,m2='yel',pp=(16,0,0));put('gate',R_(s,20,110,10,100,0,0))
# 발사체
for i in range(2): s=Sc();s.grp();s.ell('tuna',(0,0,0),(8,3,2.4));s.ell('silv',(1,-1.1,0),(7,1.8,2.2),k=.6);s.ply('tuna',[(-7,0),(-12,4-i*2),(-10.4,0),(-12,-4+i*2)],.7,r=.2);s.grp();s.sph('eye',(5.4,.6,1.8),.9);put('mack',R_(s,30,16,16,8,0,0))
s=Sc();s.grp();s.cap('iron',(-16,0,0),(10,0,0),.7);s.grp();s.ply('steel',[(19,0),(8,4),(10.6,0),(8,-4)],.9,r=.2);s.ply('verm',[(-17,0),(-21,3),(-14,3),(-11,0),(-14,-3),(-21,-3)],.5,r=.2);put('bolt',R_(s,50,14,24,7,0,0))
for i in range(2): s=Sc();s.grp();s.sph('jeli',(0,0,0),4+i);put('orb',R_(s,16,16,8,8,0,0))
s=Sc();s.grp();s.sph('ink',(0,0,0),6,no=1,nf=.4);put('ink',R_(s,20,20,10,10,0,0))
o,k=ringp(5,5,'#fff0c0')
for i in range(4):
    # 적의 탄: 먹색 테, 주홍 살, 왼쪽 위 흰 눈. 네 박자로 숨쉰다
    o=np.zeros((17,17,4),np.uint8);R=5.2+(.5,0,-.4,0)[i]
    for y in range(17):
        for x in range(17):
            d=math.hypot(x-8,y-8);h=math.hypot(x-6.4,y-6.2)
            if d<=R+1.1: o[y,x]=[58,10,26,255]
            if d<=R: o[y,x]=[176,28,40,255]
            if d<=R-.9 and h<=R-.4: o[y,x]=[255,74,52,255]
            if h<=2.6: o[y,x]=[255,184,112,255]
            if h<=1.3: o[y,x]=[255,255,240,255]
    A.add('redorb',o,fl(o,200),8,8)
def tail_(f):
    s=Sc();s.grp();s.cap('tuna',(0,-60,0),(0,-10,0),22,8,no=.6,nf=.1);s.ply('tuna',[(-2,-14),(-46,16),(-62,30),(-40,28),(-12,18),(0,10),(12,18),(40,28),(62,30),(46,16),(2,-14)],5,r=2,bul=2,M=Rx(f));return s
for f in(20,-10,-40): put('whale',R_(tail_(f),150,130,75,54,10,0))
# 찌(동행)
def zzi(e=0): s=Sc();s.grp();s.ell('verm',(0,2,0),(4.6,5,4.6));s.ell('mcl',(0,-1.8,0),(4.4,4.8,4.4),k=.3);s.grp();s.cap('btl',(0,6,0),(0,12,0),.7,.4);s.grp();s.sph('glow',(0,12.6,0),1.4);s.grp();s.cap('btl',(0,-6,0),(0,-9,0),.5);return s
c,n,ax,ay=R_(zzi(),16,30,8,16,0,0,True,1.28);k={'k':'#1a0c14','w':'#ffffff'}
for e in(['k.k','k.k'],['...','k.k'],['kkk','...']): cc=c.copy();nn=n.copy();stamp(cc,nn,ax-1,ay-1,e,k);A.add('zzi',cc,nn,ax,ay)
s=Sc();s.grp();s.sph('taew',(0,0,0),9,pat=2,m2=-60,pp=(5,0,.5));s.grp();s.tor('rope',(0,0,0),9.4,.8,M=Rx(90));s.tor('rope',(0,0,0),9.4,.8);s.cap('rope',(0,-9,0),(3,-22,0),6,3,pat=5,m2='ink',pp=(3,3,.45));put('taewak',R_(s,30,44,15,14,20,0))
# ── 아이콘(24px) ──
def ic(n,fn,oy=12,sc=1,yaw=16,W_=26):
    s=Sc();fn(s);rgb,nm=prop(s,W_,W_,W_//2,oy+1,sc,yaw,8);A.add('ic_'+n,rgb,fl(rgb,255),W_//2,W_//2)
def fishic(c,b): return lambda s:(s.grp(),s.ell(c,(1,0,0),(10,6,4)),s.ell(b,(2,-2,0),(8,3.4,3.6),k=1),s.ply(c,[(-7,0),(-12,6),(-10,0),(-12,-6)],1),s.grp(),s.sph('void',(6.4,1.6,3.4),1.5))
ic('puffer',lambda s:s.p.extend(puffer(0,.0).p),36,.98,30);ic('eel',lambda s:(s.grp(),[s.cap('eel',(-10+i*3,5*math.sin(i*.9),0),(-7+i*3,5*math.sin(i*.9+.9),0),3,k=1) for i in range(7)],s.grp(),s.sph('jeli',(9,-1,2.6),1.6)));ic('marlin',lambda s:(s.grp(),s.ell('awb',(-2,-2,0),(9,4.6,3.4),M=Rz(30)),s.cap('steel',(5,2,0),(12,9,0),1.2,.3),s.ply('awb',[(-6,0),(-6,8),(2,5),(3,1)],.8),s.ply('awb',[(-9,-5),(-12,1),(-12,-10)],.8)));ic('jelly',lambda s:s.p.extend(jelly(0,1).p),32,1.5,20);ic('mack',fishic('tuna','silv'));ic('whale',lambda s:(s.grp(),s.cap('tuna',(0,-14,0),(0,-3,0),6,3),s.ply('tuna',[(0,-5),(-12,5),(-10,9),(0,3),(10,9),(12,5)],2)))
ic('knife',lambda s:(s.push(Rz(-45)),s.grp(),s.cyl('btl',(0,-9,0),1.6,4,.4),s.cyl('brass',(0,-4.6,0),2,.6,.2),s.grp(),s.ply('steel',[(-1.8,-4),(2,-4),(2.6,8),(-1.6,13)],.8)));ic('anchor',lambda s:(s.grp(),s.cap('iron',(0,-6,0),(0,8,0),1.6),s.arc('iron',(0,2,0),9,1.9,1.2,M=Rz(180)),s.cap('iron',(-4,5,0),(4,5,0),1.3),s.grp(),s.tor('brass',(0,10,0),2.4,.9)));ic('harpoon',lambda s:(s.push(Rz(-45)),s.grp(),s.cyl('btl',(0,-3,0),1.4,9,.3),s.grp(),s.ply('steel',[(0,14),(-4,5),(0,7),(4,5)],1)))
IC={'worm':lambda s:(s.grp(),[s.cap('cor1',(-8+i*3,3*math.sin(i*1.2),0),(-5+i*3,3*math.sin(i*1.2+1.2),0),2.4,k=1) for i in range(6)]),'barb':lambda s:(s.grp(),s.cap('iron',(-3,10,0),(-3,-2,0),1.5),s.arc('iron',(1.5,-2,0),4.5,1.5,1.57,M=Rz(180)),s.cone('awr',(6,1,0),2.4,.2,4)),'oil':lambda s:(s.grp(),s.cyl('green',(0,-3,0),5.6,6,1),s.cyl('green',(0,5,0),2.2,3,.5),s.grp(),s.box('eely',(0,-3,5),(4,3,1.4),.3),s.grp(),s.cyl('wood',(0,9.4,0),2.4,1.4,.4)),'lead':lambda s:(s.grp(),s.cone('iron',(0,-2,0),7,3,7),s.grp(),s.tor('brass',(0,8,0),2.6,.9)),'glow':lambda s:(s.push(Rz(-24)),s.grp(),s.cap('jeli',(0,-3,0),(0,4,0),3.6),s.grp(),s.cap('btl',(0,8,0),(0,12,0),.8),s.cap('btl',(0,-7,0),(0,-10,0),.8)),'boot':lambda s:(s.grp(),s.cone('verm',(-2,3,0),4,4.6,6),s.cap('verm',(-2,-5,0),(5,-6,0),4,3,k=1),s.grp(),s.box('ink',(1,-9,0),(7.6,1.2,4),.5)),'line':lambda s:(s.grp(),s.cyl('wood',(0,8,0),7.6,1.4,.4),s.cyl('wood',(0,-8,0),7.6,1.4,.4),s.grp(),s.cyl('cor3',(0,0,0),5.8,7,.4,pat=1,m2=-60,pp=(2.6,0,.1))),'salt':lambda s:(s.grp(),s.ell('card',(0,-3,0),(8,7,6)),s.cone('card',(0,5,0),3,5,2.4,k=2),s.grp(),s.tor('rope',(0,3.4,0),3.4,1,M=Rx(90)),s.grp(),s.ell('salt',(0,8,0),(4,1.6,4))),'bone':lambda s:(s.grp(),s.cap('bone',(-10,0,0),(8,0,0),1),[s.cap('bone',(x,0,0),(x-3,6-abs(x)*.3,0),.8,.3) or s.cap('bone',(x,0,0),(x-3,-6+abs(x)*.3,0),.8,.3) for x in(-6,-2,2,6)],s.ell('bone',(9,0,0),(3.6,3,2)),s.sph('void',(10,.6,2),1)),'urchin':lambda s:(s.grp(),s.sph('cape',(0,0,0),5),[s.cap('cape',(0,0,0),(11*math.cos(i*.52),11*math.sin(i*.52),2),1.2,.2) for i in range(12)]),'lamp':lambda s:(s.grp(),s.cyl('gold',(0,-7,0),5,2,.5),s.cyl('gold',(0,7,0),4,1.4,.5),s.grp(),s.ell('glow',(0,0,0),(4.4,5.4,4.4)),s.grp(),s.tor('gold',(0,10,0),2.4,.6)),'thread':lambda s:(s.grp(),[s.cap('jel',(-7+i*3.4,8,0),(-7+i*3.4+math.sin(i)*2,-9+i%2*3,0),1.1,.6) for i in range(5)],s.ell('jel',(0,8,0),(9,3.6,5),k=1)),'tooth':lambda s:(s.grp(),s.ply('tooth',[(-7,7),(7,7),(3,-2),(0,-11),(-3,-2)],2,r=.6,bul=1),s.grp(),s.ply('card',[(-8,10),(8,10),(7,6),(-7,6)],2.6,r=.6)),'inkb':lambda s:(s.grp(),s.ell('cape',(0,-2,0),(7,8,6)),s.cap('cape',(0,5,0),(3,10,0),2,1,k=1),s.grp(),s.sph('mcl',(-2,1,6),1.4)),'barn':lambda s:(s.grp(),[s.cone('bone',(x,y,z),4,2,3,M=Rx(50)) for x,y,z in((-5,3,0),(4,4,0),(-1,-5,2),(7,-4,0))],[(s.grp(),s.sph('void',(x,y+2,z+3),1.6)) for x,y,z in((-5,3,0),(4,4,0),(-1,-5,2),(7,-4,0))]),'ringc':lambda s:(s.grp(),s.tor('cor1',(0,-2,0),7,2),s.grp(),s.sph('salt',(0,7,1),3.6)),'can':lambda s:(s.grp(),s.cyl('steel',(0,-1,0),7,6,.8,M=Ry(0)),s.grp(),s.cyl('cor2',(0,-1,0),7.2,3.4,.2),s.grp(),s.cyl('steel',(3,7.6,-1),6,.6,.2,M=Rz(38))),'photo':lambda s:(s.push(Rz(-8)),s.grp(),s.box('mcl',(0,0,0),(9.6,8,1),.4),s.grp(),s.box('tarp',(0,1.4,1),(7.6,5,.6),.2),s.grp(),s.ell('tuna',(0,1,2),(6,2.4,1)),s.ply('tuna',[(-5,1),(-8,4),(-8,-2)],.6,p=(0,0,2))),'dbl':lambda s:(s.grp(),[(s.cap('steel',(x,9,0),(x,-1,0),1.2),s.arc('steel',(x+3*k,-1,0),3,1.2,1.57,M=Rz(180))) for x,k in((-2,-1),(2,1))],s.grp(),s.tor('gold',(0,10,0),2.4,1)),'squid':lambda s:(s.grp(),s.ply('cor2',[(0,11),(-7,4),(-4,3),(-4.4,-4),(4.4,-4),(4,3),(7,4)],1.2,r=.4,pat=1,m2=-60,pp=(3,0,.5)),[s.cap('cor2',(x,-4,0),(x*1.5,-10,0),.8,.6) for x in(-3.4,-1.2,1.2,3.4)]),'goggle':lambda s:(s.grp(),[s.tor('ink',(x,0,0),4.6,1.4) for x in(-5,5)],[(s.grp(),s.ell('cyan',(x,0,0),(4,4,1.4))) for x in(-5,5)],s.grp(),s.cap('ink',(-10,1,-2),(-12,3,-4),1.4)),'reel':lambda s:(s.grp(),s.cyl('iron',(0,0,0),8,3,.8,M=Rx(90)),s.grp(),s.cyl('brass',(0,0,3),5.4,1,.4,M=Rx(90)),s.grp(),s.cap('iron',(0,0,4.4),(8,5,4.4),1.1),s.sph('wood',(8,5,6),2.2)),'heart':lambda s:(s.grp(),s.sph('verm',(-3.6,2.6,0),5),s.sph('verm',(3.6,2.6,0),5,k=1),s.cone('verm',(0,-4,0),.4,8,5.6,k=2)),'broth':lambda s:(s.grp(),s.cyl('gold',(0,-3,0),7,5,1.6),s.grp(),s.ell('cor2',(0,2,0),(6,1,6)),s.grp(),s.cap('muf',(-2,5,0),(-1,10,0),1.1,.4),s.cap('muf',(2,6,0),(3,11,0),1.1,.4)),'str':lambda s:(s.grp(),s.box('iron',(0,-5,0),(8,3,4),.8),s.cap('iron',(0,-3,0),(0,1,0),3),s.grp(),s.cap('wood',(-6,2,2),(5,9,2),1.2),s.box('steel',(5,8,2),(3.4,2.4,2.4),.6,M=Rz(35)))}
for k_,f in IC.items(): ic(k_,f)
# ── 제목 글씨: 획마다 낚싯줄·찌·바늘 ──
def logo():
    s=Sc();r=RS(2);w=5.2
    def st(a,b,r1=w,r2=None,m='mcl'): s.grp();s.cap(m,(*a,0),(*b,0),r1,r2 or r1,no=.7,nf=.16)
    s.grp();s.sph('moon',(-76,38,0),15);s.grp();s.ell('verm',(-76,45,0),(15.6,9.6,15.6));s.grp();s.cap('btl',(-76,53,0),(-76,64,0),1.6,1)
    st((-98,14),(-52,18));st((-76,14),(-77,2),4.4);st((-58,8),(-46,9),4);st((-40,58),(-41,1),w,4.4)
    st((-94,-10),(-52,-7),4.4);st((-52,-7),(-53,-19),4.4);st((-94,-21),(-53,-19),4.4);st((-94,-21),(-95,-33),4.4);st((-95,-33),(-46,-31),4.8,3.2)
    st((24,60),(38,56),4.6);st((6,43),(58,47),5);st((33,45),(8,12),4.8,3.4);st((34,34),(56,13),4.6,3.2);st((62,30),(82,31),4.4);st((84,62),(83,4),w,4.6)
    st((18,-6),(82,-3),5);s.grp();s.cap('steel',(82,-3,0),(80,-30,0),4.4,3.4);s.arc('steel',(68,-31,0),12,3.4,1.571,2.4,M=Rz(180));s.cone('steel',(55.6,-26,0),4.6,.3,9);s.ply('steel',[(55,-22),(64,-30),(58,-31)],2)
    return s
c,n,ax,ay=R_(logo(),230,130,112,76,0,0,True,1,contrast=.8);A.add('logo',c,fl(c,255),ax,ay)
# 장치: 밸브 손잡이, 화물 수레, 회전 대포통, 공기 방울
for i in range(8): s=Sc();s.grp();s.cyl('iron',(0,6,0),3,6,.5);s.cyl('hullr',(0,13,0),4.4,2,.6);s.grp();s.push(T(0,20,4)@Rx(0)@Rz(-i*45));s.tor('verm',(0,0,0),8,1.5,M=Rx(90)@Rx(90));[(s.cap('verm',(0,0,0),(math.cos(a)*8,math.sin(a)*8,0),1.0)) for a in(0,1.57,3.14,4.71)];s.sph('brass',(0,0,1),2.2);s.pop();put('valve',R_(s,40,46,20,42,14,4))
for i in range(4):
    s=Sc();s.grp();s.box('hullr',(0,-7,0),(26,4.6,10),1,pat=1,m2='rust',pp=(12,3,.3));s.grp();s.box('iron',(0,-2,0),(28,1.4,11),.5);s.grp();s.box('yel',(-22,-7,10.4),(2,3.4,.6),.2);s.box('yel',(22,-7,10.4),(2,3.4,.6),.2)
    for x in(-16,16): s.grp();s.push(T(x,-14,8)@Rz(-i*22.5));s.cyl('iron',(0,0,0),5,1.4,.3,M=Rx(90));s.cap('steel',(-3.4,0,1.6),(3.4,0,1.6),.7);s.cap('steel',(0,-3.4,1.6),(0,3.4,1.6),.7);s.pop()
    put('cart',R_(s,72,36,36,8,0,6))
s=Sc();s.grp();s.cyl('drum',(0,0,0),13,17,1.4,pat=1,m2='rust',pp=(24,8,.8),no=.3,nf=.16);[s.tor('drum',(0,y,0),13.2,1.1,M=Rx(90)) for y in(-9,8)];s.grp();s.tor('brass',(0,17,0),12.4,1.8,M=Rx(90));s.grp();s.cyl('void',(0,17.6,0),11,.6,.1);s.grp();s.box('yel',(0,0,13),(5,4,.8),.3);s.ply('ink',[(0,3),(3,-1),(-3,-1)],.5,p=(0,0,13.9));put('cannon',R_(s,60,60,30,30,18,16))
for i in range(4):
    R=21+(.6 if i%2 else 0);o=np.zeros((52,52,4),np.uint8);c=cols('#1c7484','#6cd8d0','#c8fff0','#ffffff')
    for y in range(52):
        for x in range(52):
            dx=(x-25.5)/(1+.03*math.sin(i*1.57));dy=(y-25.5)*(1+.03*math.sin(i*1.57));d=math.hypot(dx,dy);a=math.atan2(dy,dx)
            if abs(d-R)<.8: o[y,x]=[*c[2 if -2.6<a<-.6 else 1],255]
            elif abs(d-R+3)<.7 and -2.5<a<-1.5: o[y,x]=[*c[3],255]
            elif d<R and d>R-2 and (x+y)%2 and .4<a<2.4: o[y,x]=[*c[1],255]
    A.add('bubble',o,fl(o,150),26,26)
print(A.save('../web/assets/misc'))
for k in SK:
    o=oneway(k);p=spikes(k);T=np.zeros((14,64,4),np.uint8);T[:,:48]=o;T[:,48:]=p;Image.fromarray(T).save(f'../web/assets/t_{k}.png')
im=Image.open('../web/assets/misc.png');b=Image.new('RGB',im.size,(70,76,100));b.paste(im,(0,0),im);b.save('out/misc.png')
