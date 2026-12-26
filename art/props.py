from env1 import *
from boss import *
for a in [('tile','#101a28','#22364a','#3c5a6c','#6c8e98','#a0bcb8'),('plas','#4a4450','#8c8078','#c8b898','#f0e4c0'),('tuna','#0c1830','#1c3454','#3c6484','#80a8b8','#c8e0e0'),('ice','#4a7ca0','#88bcd0','#c4e8ec','#ffffff'),('panel','#2a4a64','#4a7890','#84b0bc','#c4e0e0'),('kelp','#0c2c30','#1c5448','#3c8858','#88c070'),('cor1','#5a1c48','#a03464','#e86480','#ffb0a0'),('cor2','#6a3010','#b85c20','#f0a040','#ffe090'),('cor3','#1c3c6c','#2c74a0','#58b8c0','#b8f0dc'),('salt','#8088a8','#b8c0d0','#ecece4','#ffffff'),('vel','#1c0410','#3c0a1c','#6c1828','#a03838'),('gold','#4a2808','#905818','#d8a038','#ffe898'),('neonp','#ff3c78','#ff80a8','#ffc8d8','#ffffff'),('awr','#4a1024','#94283c','#d84c48','#ff9870'),('awb','#101c48','#203c80','#3c70b8','#80b4e0'),('card','#2c1c1c','#5c4030','#94704c','#c8a478'),('blk','#04060c','#0a0e18','#141a28','#242e40')]: mat(*a,shiny={'tuna':1.2,'ice':.9,'gold':1.2,'salt':.3}.get(a[0],0),emi=1 if a[0]=='neonp' else 0)
def R_(s,W,H,ox,oy,yaw=0,pitch=5,out=True,sc=1,**k):
    rgb,nm=prop(s,W,H,ox,oy,sc,yaw,pitch,out,**k);c,n,x,y=crop(rgb,nm);return c,n,ox+x,oy+y
def house(w=58,h=30,lit=1):
    s=Sc();s.grp();s.box('conc',(0,4,0),(w+5,5,26),1,pat=5,m2=-60,pp=(11,6,.12));s.grp();s.box('plas',(0,9+h/2,0),(w,h/2,20),.5)
    for x in np.linspace(-w,w,5): s.grp();s.cyl('wood',(x,9+h/2,20.5),2.2,h/2,.4)
    for i,x in enumerate(np.linspace(-w,w,5)[:-1]+w/4): s.grp();s.box('glow' if (lit and i%2) else 'ink',(x,8+h/2,20.6),(w/4-4,h/2-5,.8),.3,pat=5,m2='wood',pp=(5,6,.22))
    y=9+h;p=[(-w-20,3),(-w-12,1.5),(-w*.5,2.4),(w*.5,2.4),(w+12,1.5),(w+20,3),(w+4,20),(w-6,25),(-w+6,25),(-w-4,20)];s.grp();s.push(T(0,y,12)@Rx(-42));s.ply('tile',p,2.6,r=.6,pat=2,m2=-60,pp=(5.4,0,.15));
    for i in range(int((2*w+34)/5.4)): x=-w-16+i*5.4;s.cap('tile',(x,3+max(0,abs(x)-w)*.10,2.4),(x*.93,24,2.4),1.25)
    s.pop();s.grp();s.cap('tile',(-w-3,y+21,-2),(w+3,y+21,-2),3.2);s.cap('tile',(-w-3,y+21,-2),(-w-9,y+26,-2),3,1.8);s.cap('tile',(w+3,y+21,-2),(w+9,y+26,-2),3,1.8);return s
def tuna(L=34,ice=1):
    s=Sc();s.grp();s.cap('iron',(0,0,0),(0,-10,0),.9);s.grp();s.ell('tuna',(0,-10-L,0),(10.5,L,8.5),pat=7,m2='mcl',pp=(3.4,));s.ply('tuna',[(-1.6,-6),(1.6,-6),(3,-14),(-3,-14)],2);s.ply('tuna',[(0,-12),(-13,-1),(-9,-9),(0,-15),(9,-9),(13,-1)],1.2,r=.4);s.grp();s.ply('tuna',[(-8,-L*.9),(-19,-L*.7),(-12,-L*1.12)],1.2,r=.4);s.ply('eely',[(8,-L*.8),(16,-L*.66),(10,-L*1.0)],1,r=.4)
    if ice: s.grp();s.ell('ice',(1,-10-L*1.86,2),(8.6,6,7.4),no=1.6,nf=.3);[s.cap('ice',(x,-8-L*1.9,3),(x,-18-L*1.9-abs(x)*-.6,3),1.6,.1) for x in(-5,-1,3,6)]
    return s
def stall(kind=0,sd=0):
    """시장 좌판"""
    r=RS(sd);s=Sc();c=['awr','awb','green','orange'][kind%4]
    for x in(-34,34): s.grp();s.cyl('conc',(x,28,-12),1.3,28,.3);s.cyl('conc',(x,24,16),1.3,24,.3)
    s.grp();s.push(T(0,54,2)@Rx(20));s.ply(c,[(-42,3),(42,3),(44,-3)]+[(44-i*8,-3-(3 if i%2 else 0)) for i in range(1,11)]+[(-44,-3)],22,r=.6,pat=2,m2='muf',pp=(14,0,.0));s.pop()
    s.grp();s.box('card',(0,10,2),(36,10,14),.8,pat=2,m2=-60,pp=(9,0,.7));s.grp();s.box('ice',(0,21,3),(35,2.6,14),1.2,no=1.4,nf=.4)
    for i in range(10): x=-30+i*6.6;s.grp();s.ell(['tuna','silv','crab','cor2'][r.randint(4)],(x,24.5,4+r.rand()*6),(4.8,1.9,2.2),M=Rz(r.uniform(-20,20))@Ry(r.uniform(-30,30)))
    for i in range(4): x=-27+i*18;s.grp();s.cap('ink',(x,52,14),(x,46,14),.5);s.grp();s.sph('glow',(x,43.6,14),2.8)
    return s
def pojang(gr=1):
    """포장마차: 쉬는 곳"""
    s=Sc()
    for x in(-40,40): s.grp();s.cyl('wood',(x,30,-14),1.5,30,.3);s.cyl('wood',(x,27,16),1.5,27,.3)
    s.grp();s.box('wood',(0,16,14),(38,2.2,7),.8,pat=12,pp=(3,.9,.1));s.box('card',(0,7,14),(35,8,5),.8,pat=2,m2=-60,pp=(8,0,.7));s.grp();s.box('awr',(0,32,-16),(40,30,1.2),.5,pat=2,m2='verm',pp=(20,0,.0))
    s.grp();s.push(T(0,60,1)@Rx(14));s.ply('verm',[(-48,4),(48,4),(50,-3)]+[(50-i*5.2,-3-(3.4 if i%2 else 0)) for i in range(1,19)]+[(-50,-3)],22,r=.6,pat=2,m2='awr',pp=(20,0,.0));s.pop()
    for i,(x,h) in enumerate(((-26,6),(-12,4.6),(6,6.4),(24,5))): s.grp();s.cyl('steel' if i%2 else 'gold',(x,18+h,14),6-(i%2),h,.8);s.grp();s.ell('muf',(x,18+h*2,14),(4.6,1.2,4.6))
    for x in(-30,0,30): s.grp();s.cap('ink',(x,58,18),(x,50,18),.5);s.grp();s.sph('glow',(x,47,18),3.4)
    if not gr: return s
    # 할머니: 머릿수건 그늘에 얼굴을 숨긴다
    s.grp();s.cap('awb',(-2,20,0),(-2,33,0),8,6.4);s.grp();s.sph('void',(0,40,1),5.2);s.grp();s.ell('mcl',(-1.6,41.4,0),(6,6.2,6.4),pat=3,m2='cor1',pp=(2.4,.42));s.cap('mcl',(-3,36,2),(-8,33,3),2,.8);s.grp();s.cap('awb',(3,31,6),(8,24,12),2.4,2);s.cap('skin2',(8,24,12),(10,23,14),1.7);return s
def cat(t=0,sl=0):
    s=Sc();s.grp();s.ell('blk',(0,6,0),(6,6.4,4.6));s.cap('blk',(3,3,2),(4.4,.8,2.4),1.8,1.4,k=1);s.grp();s.ell('blk',(5,13,0),(4.6,3.9,4.2))
    for z in(-2.4,2.4): s.grp();s.cone('blk',(4.6,17.2,z),1.7,.1,1.8)
    s.grp();s.ell('mcl',(3.4,6.4,1),(3,3.6,3));q=np.array([-4,2,2.]);s.grp()
    for k in range(6): n=q+np.array([-2.2,.4+k*.7+sn(t-.1*k)*.8,0]);s.cap('blk',q,n,1.3,1.2);q=n
    if not sl:
        for z in(1.7,-1.4): s.grp();s.ell('eye',(8.6,13.4,z),(.9,1.3,.9))
    return s
def lampost(c='glow'): s=Sc();s.grp();s.cyl('blk',(0,34,0),1.8,34,.4);s.cyl('blk',(0,3,0),4,3,.8);s.cap('blk',(0,66,0),(14,72,0),1.5,1.2);s.cap('blk',(14,72,0),(18,68,0),1.2);s.grp();s.cone('blk',(18,65,0),6,2,2.4);s.grp();s.sph(c,(18,61.6,0),3.4);return s
def buoy(c='orange'): s=Sc();s.grp();s.push(Rz(12));s.cone(c,(0,14,0),13,8,12,pat=1,m2='mcl',pp=(24,2,.5));s.grp();s.cap('iron',(0,26,0),(0,46,0),1.4);[s.cap('iron',(x,26,0),(0,40,0),1) for x in(-6,6)];s.grp();s.sph('redl',(0,48,0),3);s.grp();s.cyl('blk',(0,2,0),14.4,2.6,.8);s.pop();return s
def crates(sd=0):
    r=RS(sd);s=Sc();y=0
    for i in range(r.randint(2,4)): w=r.uniform(9,13);h=r.uniform(6,8);s.grp();s.push(T(r.uniform(-4,4),y+h,0)@Ry(r.uniform(-14,14)));s.box(['wood','awb','card','green'][r.randint(4)],(0,0,0),(w,h,9),.7,pat=1,m2=-60,pp=(5,0,.4));s.pop();y+=2*h
    s.grp();s.tor('rope',(-16,3,8),7,2,M=Rx(80));s.tor('rope',(-16,5.6,8),6,1.8,M=Rx(80));return s
def coral(c,sd): 
    r=RS(sd);s=Sc()
    def br(p,a,l,w,d):
        q=p+np.array([math.sin(a)*l,math.cos(a)*l,r.uniform(-.3,.3)*l]);s.cap(c,p,q,w,w*.8,k=.8)
        if d<3:
            for j in range(r.randint(2,4)): br(q,a+r.uniform(-.8,.8),l*r.uniform(.6,.85),w*.76,d+1)
        else: s.sph(c,q,w*1.3,k=.8)
    s.grp()
    for i in range(4): br(np.array([i*5-8.,0,0]),r.uniform(-.5,.5),r.uniform(8,12),2.6,0)
    return s
def fan(c,sd): r=RS(sd);s=Sc();s.grp();[s.cone(c,(x,r.uniform(5,12),r.uniform(-4,4)),r.uniform(2,3),r.uniform(5,8),r.uniform(5,11),M=Rz(r.uniform(-24,24))) for x in np.linspace(-14,14,6)];return s
def lure(k=0): s=Sc();s.grp();s.ell(['verm','eely','cyan'][k%3],(0,0,0),(26,9,8),pat=3,m2='mcl',pp=(5,.1),k=0);s.grp();s.ply('steel',[(24,2),(38,10),(40,2),(26,-4)],1.5,r=.5);s.grp();s.sph('mcl',(14,3,6),3.6);s.sph('void',(14.6,3.2,8.6),2.2);[(s.grp(),s.cap('iron',(x,-8,0),(x,-14,0),1),s.arc('steel',(x+4,-15,0),4.4,1.2,1.6,M=Rz(180)),s.arc('steel',(x-4,-15,0),4.4,1.2,1.6,M=Rz(180))) for x in(-12,10)];s.grp();s.tor('steel',(-28,0,0),2.6,.9);return s
def spool(c='cyan',h=26): s=Sc();s.grp();s.cyl('wood',(0,3,0),30,3,1);s.cyl('wood',(0,h*2+6,0),30,3,1);s.grp();s.cyl({'cyan':'cor3','verm':'awr','yel':'cor2'}[c],(0,h+4,0),23,h,.8,pat=1,m2=-60,pp=(3.4,0,.0));return s
def hookb(R=20): s=Sc();s.grp();s.cap('iron',(0,0,0),(0,-R*3,0),3.2,3.2);s.arc('iron',(R,-R*3,0),R,3.2,1.571,2.2,M=Rz(180));s.cone('steel',(R*2,-R*2.7,0),4,.2,9);s.ply('steel',[(R*2-2,-R*2.6),(R*2-10,-R*3.0),(R*2-1,-R*3.0)],1.6);s.tor('iron',(0,4,0),5,1.9);return s
def whale():
    s=Sc();s.grp();s.cap('bone',(-150,40,0),(90,58,0),5,8,no=.8,nf=.1)
    for i in range(16): x=-120+i*13;h=20+34*math.sin((i+1)/17*3.14);s.grp();s.arc('bone',(x,44+i*.9-h*.55,0),h*.62,2.6,1.9,1.3,M=Ry(62)@Rz(90));s.grp();s.box('bone',(x,48+i*.9,0),(3.4,5.4,4),1.4)
    s.grp();s.ell('bone',(118,56,0),(38,20,18),no=1,nf=.08);s.ell('void',(120,60,16),(7,6,6),sub=True);s.cap('bone',(130,50,8),(196,34,4),9,3,k=4);s.cap('bone',(120,38,10),(186,20,4),5,2.4);return s
def laundry():
    s=Sc()
    for x in(-44,44): s.grp();s.cyl('wood',(x,26,0),1.6,26,.3);s.cap('wood',(x-6,50,0),(x+6,50,0),1)
    s.grp();s.cap('muf',(-44,49,0),(44,49,0),.45);
    for x,w,h,m in((-32,7,17,'mcl'),(-13,8.4,24,'muf'),(8,5.4,12,'awb'),(27,8,20,'mcl')): s.grp();s.ply(m,[(x-w,49),(x+w,49),(x+w*.92,49-h),(x+w*.3,49-h+1.6),(x-w*.4,49-h-1),(x-w*.96,49-h+1)],.8,r=.3,no=.5,nf=.2);[s.box('wood',(x+a,50,.8),(.6,1.6,.6),.2) for a in(-w*.6,w*.6)]
    return s
