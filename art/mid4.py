"""3.7 새 보스 열둘. n1 닻 끄는 개 · n2 소금 허수아비 · n3 수조 잠수부 · n4 무대 인형 · n5 우산 손님 · n6 별지기 ·
n7 종 선생 · n8 광어 장사 · n9 물레 해파리 · na 달그림자 · nb 빨간 우체통 · nc 박제된 월척"""
from boss import *
import time
Z=np.array([0,0,1.]);R=range;ar=lambda *a:np.array(a,float)
for a in [('dgf','#1a1a2a','#3a3848','#6c6470','#a89a94','#e0d0b8'),('dgd','#0e0e1a','#201e2e','#3c3646','#645a64'),('strw','#5c3c18','#a07428','#dcb04c','#fff0a4'),('sltw','#7c88a4','#b8c8d8','#e8f4f8','#ffffff'),('jean','#141c34','#28386080'[:7],'#4c6490','#88a4c0'),('patc','#5c2430','#a04448','#d88058','#f8c888'),
 ('cprd','#0c2c30','#1c5450','#3c8c78','#90d0a4'),('divs','#3c2c20','#74583c','#b08c5c','#e4cc98'),('pupw','#5a3428','#a06844','#d8a470','#fce0b0'),('puph','#3c0c20','#8c1c34','#d84048','#ff9478'),('vlv','#1c0818','#481030','#841c40','#c84858'),('umb','#0a1430','#182c60','#2c549c','#6c9cd8'),('rnc','#1c2840','#38506c','#6888a0','#b0ccd4'),
 ('stgd','#1c1838','#3a3468','#6860a0','#a8a4d4'),('star','#b87418','#f0b838','#fff08c','#ffffff'),('tchr','#1c1c20','#38343c','#5c5458','#90847c'),('blb','#3c2408','#84581c','#c89438','#ffe088'),('flt','#3c2c1c','#6c5434','#a08850','#d4c080'),('fltw','#8c8078','#c8bcac','#f0e8d4','#ffffff'),('satr','#5c0c20','#ac1c34','#e84c48','#ffa080'),('satb','#10205c','#2040a4','#4878e0','#a0c4ff'),
 ('jlyb','#4c2c6c','#8850a8','#c88cd4','#f4ccf0'),('jlyd','#241444','#482c78','#7c50a8','#b488d0'),('wdd','#241420','#46283440'[:7],'#704838','#a87850'),('shd','#04040c','#0a0a1c','#141432','#28285c'),('shdl','#0c0c24','#1a1a48','#343480','#7070d0'),('pbx','#4c0818','#981428','#d83838','#ff8c68'),('pbd','#28040c','#580c1c','#8c1c28','#c44438'),('env','#8c7c70','#ccc0ac','#f4ecd8','#ffffff'),('bon2','#5c5464','#a09c9c','#dcd8c8','#fffef0'),('plq','#2c1410','#5c2c1c','#94502c','#d08c50')]: mat(*a)
# ── 두 발로 선 것들의 움직임 ── 몸집, 걸음, 무기 각도를 보스마다 준다
def hum(dr,S,ln=6,py=-3,hr=(6,-13),hl=(3,-13),wa=-60,st=12,lf=7,w=1,sp=(9,-8),up=40,dn=-112,thr=0,wk=None,fl=0,cb=8,s1=None,tw0=0):
    k=S['arm']/12;H=lambda v,z:(v[0]*k,v[1]*k,z);FR=dict(fr=(sp[0],0,0),fl=(sp[1],0,0));Q=lambda **a:P(**{**FR,'cb':cb,'tw':tw0,**a});V=lambda v:[dr(q) for q in lag(v)]
    def idl(t):
        c=sn(t-.14);return Q(py=py+(1.0*sn(t) if not fl else 0),cy=2.4*sn(t) if fl else 0,lean=ln-1.5*c,hr=H((hr[0],hr[1]+c),4),wa=wa+3*sn(t-.2),hl=H((hl[0],hl[1]+.9*c),-3),ht=2.6*sn(t-.25),cb=cb+3*sn(t-.3),t=t)
    def wlk(t):
        if wk: return wk(t,Q,H)
        return P(py=py-1+1.8*cs(2*(t-.3)),lean=ln+7+2*cs(2*t),tw=9*cs(t),fr=gait(t,st,lf,.58,30),fl=gait(t+.5,st,lf,.58,30),hr=H((hr[0]-3*cs(t),hr[1]+1),4),wa=wa+6*cs(2*t),hl=H((hl[0]+7*cs(t),hl[1]),-3),cb=cb+14+4*cs(2*(t-.4)),ht=-3*cs(2*(t-.1)),t=t)
    I=idl(0);f1=(sp[0]+5*w,0,0);b1=(sp[1]-5,0,-26)
    a0=Q(py=py-2,lean=ln-22*w,tw=-22,hr=H((-7,15),5),wa=up,hl=H((3,13),1),cb=-2,ht=-8);a1=Q(fr=f1,fl=b1,py=py-7*w,px=4*w,lean=ln+27*w,tw=16,hr=H((19,-6),5),wa=dn,hl=H((13,-7),1),cb=36,ht=10)
    b0=Q(py=py-4,lean=ln+4,tw=-56,hr=H((-14,-3),5),wa=100,hl=H((0,-6),3),cb=2);b1_=Q(fr=f1,fl=b1,py=py-6*w,px=4*w,lean=ln+11,tw=36,hr=H((19,-1),5),wa=-92,hl=H((-8,-4),-2),cb=36);b2=Q(fr=f1,fl=b1,py=py-5,px=3,lean=ln-3,tw=60,hr=H((2,6),5),wa=-10,hl=H((-9,2),-2),cb=20)
    t0=Q(py=py-5,px=-5,lean=ln-10,tw=-40,hr=H((-13,-1),5),wa=-86,hl=H((14,2),-2),cb=0);t1=Q(fr=(sp[0]+9*w,0,0),fl=(sp[1]-7,0,-34),py=py-8*w,px=9*w,lean=ln+22*w,tw=30,hr=H((23,0),5),wa=-90,hl=H((-13,0),-3),cb=44)
    l0=Q(py=py-9,lean=ln+22,hr=H((4,-10),5),wa=wa+20,hl=H((-7,-10),-2),cb=4);l1=P(py=2,lean=ln-4,fr=(6,1,-40),fl=(-7,-2,-56),hr=H((2,17),5),wa=20,hl=H((-4,15),-2),cb=50,tw=0);l2=P(py=1,lean=ln-14,fr=(9,9,-10),fl=(-2,8,-40),hr=H((-5,16),5),wa=up,hl=H((3,14),-1),cb=22);l3=P(lean=ln+28,fr=(6,8,-20),fl=(-6,9,-50),hr=H((15,-7),5),wa=dn-10,hl=H((8,-8),1),cb=64);ld=Q(py=py-10,lean=ln+30,hr=H((16,-9),5),wa=dn-14,hl=H((10,-10),1),cb=40,ht=8)
    r0=Q(py=py-7,lean=ln+20,ht=16,hr=H((4,-12),5),hl=H((3,-12),-2));r1=Q(py=py+3,lean=ln-24,ht=-24,hr=H((-8,14),6),wa=up-10,hl=H((-9,14),-5),cb=16)
    th0=Q(py=py-3,lean=ln-16,tw=34,hl=H((-13,9),-4),hr=H((8,-8),5),cb=0);th1=Q(fr=f1,fl=b1,py=py-6,px=4,lean=ln+20,tw=-24,hl=H((21,4),-2),hr=H((-5,-10),5),cb=38)
    o=dict(idle=[dr(idl(i/14)) for i in R(14)],walk=[dr(wlk(i/16)) for i in R(16)],
     tell=V(keys(mix(I,a0,.3),(4,{**a0,'lean':a0['lean']-4,'wa':a0['wa']+8},'o'),(3,a0))),atk=V(keys(mix(a0,a1,.55),(1,a1,'l'),(2,{**a1,'lean':a1['lean']+3}),(6,I))),
     tell2=V(keys(mix(I,b0,.3),(4,{**b0,'tw':-66},'o'),(3,b0))),atk2=V(keys(mix(b0,b1_,.5),(1,b1_,'l'),(2,b2,'o'),(6,I))),
     tell3=V(keys(mix(I,t0,.3),(4,{**t0,'px':-7},'o'),(3,t0))),atk3=V(keys(mix(t0,t1,.6),(1,t1,'l'),(3,{**t1,'px':t1['px']-1}),(6,I))),
     crouch=V(keys(mix(I,l0,.4),(4,l0,'o'))),leap=V(keys(l1,(5,l2,'o'))),fall=V(keys(mix(l2,l3,.5),(3,l3),(2,{**l3,'cb':76}))),land=V(keys(ld,(2,{**ld,'py':ld['py']-1}),(7,I))),
     spin=[dr(Q(py=py-3,lean=ln+3,hr=H((18,1),5),wa=-90,hl=H((-14,3),-3),cb=46,t=i/12)) for i in R(12)],roll=[dr(P(rot=-30*i,lean=34,cb=30,fr=(6,9,-30),fl=(2,10,-50),hr=H((9,-6),5),wa=-60,hl=H((9,-7),-1))) for i in R(12)],
     thr=V(keys(th0,(1,th1,'l'),(2,th1),(6,I))),cast=[dr(Q(py=py+1+sn(2*i/14),cy=2*sn(i/14) if fl else 0,lean=ln-10+2*sn(i/14),hr=H((6+2*sn(2*i/14),16),6),wa=up-30+8*sn(2*i/14),hl=H((3-2*sn(2*i/14),16),-5),ht=-14,cb=14+5*sn(2*i/14),t=i/14)) for i in R(14)],
     roar=V(keys(I,(3,r0),(4,r1,'o'),(2,{**r1,'lean':r1['lean']+2}))),
     stun=[dr(Q(py=py-11+.7*sn(i/12),lean=ln+24+2*sn(i/12),ht=22+4*sn(i/12-.2),hr=H((7,-14),5),wa=wa-70,hl=H((4,-15),-2),fr=(sp[0]+3,0,10),fl=(sp[1]-2,0,-24),cb=4,off=1,t=i/12)) for i in R(12)],
     tug=V([Q(py=py-4+.7*sn(3*i/12),lean=ln-20-2*sn(i/12)-.8*sn(3*i/12),tw=-12,fr=(sp[0]+5,0,12),hr=H((13,1+.8*sn(3*i/12)),5),wa=-160,hl=H((14,-1+.8*sn(3*i/12)),-1),ht=-6,cb=4) for i in R(12)]),
     tugh=V([P(py=py-2+1.6*cs(2*i/12),lean=ln-31-4*cs(2*i/12),fr=(gait(-i/12,8,5,.6,8)[0]+4,gait(-i/12,8,5,.6,8)[1],8),fl=(gait(-i/12+.5,8,5,.6,8)[0]-2,gait(-i/12+.5,8,5,.6,8)[1],2),hr=H((10,6),5),wa=-170,hl=H((10,4),-1),ht=-14,cb=-4) for i in R(12)]),
     tugd=V([Q(py=py-6+.8*sn(3*i/12),lean=ln+23+3*sn(2*i/12),fr=(8,0,0),fl=(-13,0,-40),hr=H((15,4+1.5*sn(3*i/12)),5),wa=-150,hl=H((15,2+1.5*sn(3*i/12)),-1),ht=-8,cb=44) for i in R(12)]),
     tugw=V(keys(Q(py=py-5,lean=ln+22),(3,P(rot=-12,lean=4,fr=(3,7,-30),fl=(-7,5,-50),hr=H((12,14),5),wa=-60,hl=H((8,14),-1),cb=30),'o'),(4,P(rot=34,lean=-20,fr=(13,10,0),fl=(4,7,-30),hr=H((4,17),5),wa=0,hl=H((-10,13),-3),cb=80)),(3,P(rot=56,lean=-24,fr=(14,9,0),fl=(6,11,-20),hr=H((-5,17),5),wa=30,hl=H((-14,9),-3),cb=96)))))
    if s1: o.update(s1(Q,H,I,V,dr))
    return o
def limb(s,J,m,a,b,m2=None,z=1):
    for hp,kn,an,fa in((J['pL'],J['kL'],J['aL'],J['fa'][1]),(J['pR'],J['kR'],J['aR'],J['fa'][0])): s.grp();s.cap(m,hp,kn,a,b,no=.3,nf=.2);s.cap(m,kn,an,b,b*.8,k=1);yield an,fa
def arms(s,J,m,a,b,hand,h,back=False):
    for S_,E,Hh in((J['sL'],J['eL'],J['hL']),) if back else ((J['sR'],J['eR'],J['hR']),): s.grp();s.cap(m,S_,E,a,(a+b)/2,no=.3,nf=.2);s.cap(m,E,Hh,(a+b)/2,b,k=1);s.grp();s.sph(hand,Hh,h)
def ax(J): u=J['up'];return u,ar(u[1],-u[0],0),J['neck'],J['pel']
def tail(s,m,p,d,a,l,r0,r1,z=0,g=.6): # 늘어진 자락
    a=math.radians(a);v=ar(-math.sin(a),-math.cos(a),z);s.grp();s.cap(m,p,p+v*l*.5,r0,(r0+r1)/2,no=.3,nf=.2);a+=g*.3;v2=ar(-math.sin(a),-math.cos(a),z);s.cap(m,p+v*l*.5,p+v*l*.5+v2*l*.5,(r0+r1)/2,r1,k=1.4)
# ── n1 닻 끄는 개 ── 부표를 목에 건 젖은 큰 개. 끊어진 닻줄을 십이 년째 끌고 다닌다
def dog(t=0,bx=0,by=0,rot=0,run=0,cr=0,hd=0,jaw=.1,legs=None,tl=0,anc=(-46,4,0),stand=0,off=0):
    s=Sc();hY=30+by-cr*9;c=ar(bx,hY,0);s.push(T(*c)@Rz(rot)@T(*-c));sh=ar(bx+17,hY+2-cr*2,0);hp=ar(bx-17,hY+1,0)
    def leg(o,z,i):
        if legs: fx,fy=legs[i]
        elif run: g=gait(t*1+[0,.12,.5,.62][i],17,13,.42);fx,fy=g[0],g[1]
        else: fx,fy=(2,0) if i<2 else (-2,0)
        a=o+ar(0,-4,z*7);f=ar(o[0]+fx,3+fy-(0),z*8);k,f=ik(a,f,15,15,(1 if i>=2 else -1,.1,.2) if i>=2 else (-1,.1,.2));m='dgf' if z>0 else 'dgd'
        s.grp();s.cap(m,a,k,5.6 if i>=2 else 4.8,3,no=.7,nf=.3);s.cap(m,k,f,3,2.4,k=1);s.grp();s.ell(m,tuple(f+ar(2.4,-.6,0)),(4.6,2.4,3))
    leg(sh,-1,1);leg(hp,-1,3)
    # 꼬리
    a=2.5+.35*sn(t*2-.2)+tl;q=hp+ar(-8,5,0)
    for i in R(4): e=q+ar(math.cos(a),math.sin(a),.1)*7;s.cap('dgf',q,e,3.6-i*.6,3-i*.6,k=1,no=1,nf=.4);q=e;a-=.28
    s.grp();s.cap('dgf',hp,sh,10.4,12,no=.9,nf=.26);s.ell('dgf',tuple(sh+ar(2,2,0)),(12,13.4,11),k=3,no=1,nf=.3);r=RS(4)
    for i in R(11): x=-22+i*4.4;s.grp();s.cone('dgd',(bx+x,hY+12.4+(x>4)*2.6-cr,r.uniform(-3,3)),3.4,.4,5,M=Rz(38+r.uniform(-14,14)))
    # 목의 부표와 닻줄
    nk=sh+rz2(ar(9,9,0),hd*.4);s.grp();s.cap('dgf',sh+ar(2,3,0),nk,9.6,8,no=1,nf=.3);s.grp();s.push(T(*(sh+ar(5,4,0)))@Rz(-38+hd*.4));s.tor('orange',(0,0,0),11.4,3.6);s.pop()
    # 머리: 눈은 젖은 털에 가려 있고 안쪽에서 빛난다
    h=nk+rz2(ar(8,5,0),hd);s.push(T(*h)@Rz(hd));s.grp();s.ell('dgf',(0,1,0),(10,9,9),no=1,nf=.32);s.grp();s.cap('dgf',(5,-1,0),(17,-3,0),5.4,3.8,no=.4,nf=.3);s.sph('ink',(20.4,-1.6,0),2.3)
    s.push(T(5,-4,0)@Rz(-jaw*44));s.grp();s.cap('dgd',(0,-1.4,0),(12,-2,0),3,2.2)
    for x in(6,9.5,12.5): s.grp();s.cone('tooth',(x,.8,2),1.0,.1,1.8);s.cone('tooth',(x,.8,-2),1.0,.1,1.8)
    s.pop();[(s.grp(),s.cone('tooth',(x,-5.6,z),1.1,.1,2,M=Rx(180))) for x in(12,15) for z in(-2.4,2.4)]
    for z in(-5,5): s.grp();s.sph('ink' if off else 'cyan',(6.6,2.6,z),1.7);s.grp();s.cap('dgd',(-2,8,z*1.3),(-10,-1+2*sn(t*2),z*2.0),4,2.6,no=.8,nf=.3)
    for i in R(4): s.grp();s.cone('dgf',(3+i*1.6,7-i*.9,-4+i*2.6),2.6,.4,4.4,M=Rz(-120))
    s.pop();leg(sh,1,0);leg(hp,1,2);s.pop()
    if anc is not None:
        A_=ar(*anc);p0=sh+ar(-2,-4,10)
        for i in R(9): u=i/8;p=p0+(A_+ar(0,6,0)-p0)*u-ar(0,math.sin(u*3.14)*5,0);p[1]=max(p[1],1.6);s.grp();s.tor('iron',tuple(p),2.5,.9,M=Rx(90 if i%2 else 0)@Ry(20))
        s.push(T(*A_)@Rz(78));s.grp();s.cap('rust',(0,0,0),(0,22,0),2.2,2);s.tor('rust',(0,25,0),3,1);s.cap('rust',(-8,18,0),(8,18,0),1.5,1.5);s.arc('rust',(0,8,0),14,2.6,2.6)if 0 else None
        for g in(-1,1): s.cap('rust',(0,-1,0),(g*9,3,0),2.8,2.4,k=1);s.cap('rust',(g*9,3,0),(g*13.5,10,0),2.4,1.2,k=1);s.cone('rust',(g*12,9,0),4,.3,4,M=Rz(-g*24))
        s.pop()
    return s
def dogs():
    D_=lambda **k:dict(dict(t=0,bx=0,by=0,rot=0,run=0,cr=0,hd=0,jaw=.1,legs=((2,0),(2,0),(-2,0),(-2,0)),tl=0,anc=(-46,4,0)),**k)
    def mx(a,b,t):
        o={}
        for k in a:
            x,y=a[k],b.get(k,a[k])
            o[k]=tuple(tuple(p+(q-p)*t for p,q in zip(i,j)) for i,j in zip(x,y)) if k=='legs' and x and y else tuple(p+(q-p)*t for p,q in zip(x,y)) if isinstance(x,tuple) and y is not None else x+(y-x)*t if isinstance(x,(int,float)) and isinstance(y,(int,float)) else y
        return o
    def sq(f,*ks):
        o=[f];c=f
        for k in ks:
            e=EZ[k[2] if len(k)>2 else 's']
            for i in R(1,k[0]+1): o.append(mx(c,k[1],e(i/k[0])))
            c=k[1]
        return [dog(**q) for q in o]
    I=D_();c0=D_(cr=1,by=-2,hd=-14,jaw=.2,tl=-.7,legs=((8,0),(9,0),(-3,0),(-4,0)));b1=D_(bx=9,by=1,rot=-4,hd=8,jaw=1,legs=((16,3),(13,1),(-15,0),(-17,0)),tl=.3);b2={**b1,'jaw':0,'hd':-6}
    s0=D_(cr=.6,rot=0,hd=26,bx=-4,anc=(-52,6,0),legs=((5,0),(6,0),(-6,0),(-7,0)));s1=D_(rot=-6,hd=-18,bx=3,anc=(52,16,8),legs=((9,0),(8,0),(-9,0),(-10,0)));up=D_(rot=30,by=6,hd=-10,jaw=.5,legs=((14,16),(11,14),(-14,-4),(-17,-6)),anc=(-48,-8,0));ap=D_(rot=2,by=10,hd=0,jaw=.6,legs=((18,18),(15,16),(-16,16),(-19,14)),anc=(-46,20,0));fl=D_(rot=-30,by=8,hd=14,jaw=1,legs=((18,8),(15,6),(-14,22),(-17,20)),anc=(-34,40,0));ld=D_(cr=1.2,by=-4,hd=8,legs=((10,0),(12,0),(-6,0),(-8,0)))
    ho=D_(rot=8,hd=48,jaw=.8,legs=((4,0),(5,0),(-2,0),(-4,0)),tl=.5);dg=D_(rot=-22,cr=.6,hd=-20,by=2);st=D_(cr=1.5,by=-7,hd=-30,jaw=.3,tl=-1.4,legs=((12,0),(14,0),(-14,0),(-12,0)))
    a=dict(idle=[dog(**D_(t=i/14,by=.8*sn(i/14),hd=3*sn(i/14-.2),jaw=.14+.1*sn(2*i/14))) for i in R(14)],walk=[dog(**D_(t=i/14,run=1,legs=None,by=2.4*sn(2*i/14),rot=5*sn(i/14*2+.2),hd=-4*sn(2*i/14),tl=.5,jaw=.3,anc=(-52,5+2*abs(sn(3*i/14)),0))) for i in R(14)],
     tell=sq(mx(I,c0,.3),(5,c0,'o'),(2,D_(**{**c0,'cr':1.15}))),atk=sq(mx(c0,b1,.6),(1,b1,'l'),(1,b2,'l'),(3,b2),(6,I)),tell2=sq(mx(I,s0,.3),(5,s0,'o'),(2,{**s0,'bx':-6})),atk2=sq(mx(s0,s1,.45),(1,s1,'l'),(3,{**s1,'anc':(48,6,14)}),(6,I)),
     tell3=sq(mx(I,ho,.4),(5,ho,'o')),atk3=sq(ho,(2,{**ho,'hd':56,'jaw':1}),(5,ho)),crouch=sq(mx(I,c0,.5),(4,{**c0,'cr':1.4})),leap=sq(up,(5,ap,'o')),fall=sq(mx(ap,fl,.5),(3,fl)),land=sq(ld,(2,{**ld,'cr':1.4}),(7,I)),
     spin=[dog(**D_(t=i/12,cr=.5,hd=20,anc=(56*cs(i/12),14+6*sn(i/12),30*sn(i/12)))) for i in R(12)],roll=[dog(**{**ap,'rot':-30*i,'anc':None}) for i in R(12)],thr=sq(s0,(1,D_(rot=10,hd=30,bx=4,anc=None),'l'),(7,{**I,'anc':None}),),cast=[dog(**{**ho,'hd':50+4*sn(2*i/14),'jaw':.8+.2*sn(3*i/14),'t':i/14}) for i in R(14)],
     dig=[dog(**{**dg,'t':i/8,'legs':((12-10*cs(i/8),6+6*sn(i/8)),(12+10*cs(i/8),6-6*sn(i/8)),(-6,0),(-8,0)),'by':1+sn(2*i/8)}) for i in R(8)],shake=[dog(**D_(t=i/8,cr=.5,rot=5*sn(2*i/8),hd=20*sn(2*i/8),tl=sn(2*i/8))) for i in R(8)],
     roar=sq(I,(3,c0),(4,{**ho,'jaw':1},'o'),(2,{**ho,'hd':52})),stun=[dog(**{**st,'t':i/12,'hd':-30+4*sn(i/12),'off':1}) for i in R(12)],tug=[dog(**D_(t=i/12,bx=-5,rot=6,cr=.7,hd=14+4*sn(2*i/12),jaw=.4,legs=((12,0),(14,0),(4,0),(2,0)),by=sn(3*i/12))) for i in R(12)],
     tugh=[dog(**D_(t=-i/12,run=1,legs=None,bx=-6,rot=8,hd=20,jaw=.5,by=1.6*sn(2*i/12))) for i in R(12)],tugd=[dog(**D_(t=i/12,bx=6,rot=-8,cr=.9,hd=-14+3*sn(2*i/12),legs=((16,0),(18,0),(-10,0),(-14,0)),by=.8*sn(3*i/12))) for i in R(12)],tugw=sq({**c0},(3,{**up,'rot':60},'o'),(4,{**ap,'rot':120}),(3,{**ap,'rot':150})))
    return dict(yaw=22,W=250,H=170,ox=120,oy=136,sc=.86,a=a)
# ── n2 소금 허수아비 ── 외다리 장대로 콩콩 뛴다. 얼굴 자루는 꿰맨 채, 밀짚모자 밑은 어둡다
S2=dict(leg=34,tor=20,sh=9,hip=.4,arm=14,nk=7,ank=2)
def scare(q):
    J=body(q,S2);s=Sc();u,f,nk,pel=ax(J);cb=q.get('cb',8);ft=(J['aL']+J['aR'])/2;s.grp();s.cap('wood',pel,ft,2.8,2.4,pat=1,m2='wdd',pp=(6,0,.3));s.grp();s.ell('sltw',tuple(ft+ar(0,1,0)),(6.4,3.6,6),no=1,nf=.3)
    arms(s,J,'patc',3.6,4.2,'strw',2.2,True)
    for k in R(5): d=J['hL']-J['eL'];d/=np.linalg.norm(d)+.01;s.grp();s.cap('strw',J['hL'],J['hL']+d*8+ar((k-2)*1.6,-(k%2)*2,(k-2)*1.2),1.0,.3)
    s.grp();s.cap('patc',nk-u*3,pel+u*3,8.4,8.8,no=.5,nf=.2,pat=2,m2='jean',pp=(6,0,.4));s.grp();s.box('jean',tuple(pel+u*9+f*8),(1.2,4,4),.6);s.grp();s.push(along(pel+u*3,pel+u*5.4,Z));s.cyl('rope',(0,0,0),9.4,1.4,.5);s.pop()
    for a,z,l,m in((cb-14,-5,18,'patc'),(cb-4,0,21,'jean'),(cb-10,5,19,'patc'),(cb*.3-14,3,15,'jean')): tail(s,m,pel+u*3+Z*z,0,a,l,4.4,1.8,z*.03)
    for k in R(7): a=k*.9;p=pel+u*2+f*math.cos(a)*7+Z*math.sin(a)*7;tail(s,'strw',p,0,cb*.6+8*math.sin(k*2),12+k%3*3,1.0,.3)
    s.grp();s.push(along(nk-u*1,nk+u*1.4,Z));s.cyl('rope',(0,0,0),6.4,1.6,.6);s.pop();[(s.grp(),s.cap('strw',nk+f*math.cos(k)*5+Z*math.sin(k)*5,nk+f*math.cos(k)*11+Z*math.sin(k)*10-u*4,1.1,.3)) for k in R(6)]
    s.push(T(*J['head'])@Rz(J['ha']));s.grp();s.ell('sack' if 0 else 'cream',(0,1,0),(7.4,8.2,7.2),no=.6,nf=.3);s.grp();s.ell('void',(4.6,2.6,0),(4.2,4.4,5.6))
    for z in(-2.4,2.6): s.grp();s.sph('ink' if q.get('off') else 'glow',(8.2,2.6,z),1.3)
    for k in R(5): s.grp();s.cap('ink',(7.0,-3.6+(k%2)*1.4,-3.6+k*1.8),(7.2,-5.4+(k%2)*1.4,-3.0+k*1.8),.45)
    s.grp();s.cone('strw',(-.6,8,0),17,9.4,2.6,M=Rz(-5),pat=5,m2='wood',pp=(4,4,.6));s.cone('strw',(-1.4,12,0),9.6,4.6,7,k=1,pat=5,m2='wood',pp=(4,4,.6));s.grp();s.cyl('verm',(-1,9.6,0),9.8,1.6,.4)
    s.grp();s.ell('gul',(-3,20,0),(5.4,3.6,3.4));s.sph('gul',(2,23.4,0),2.7);s.cone('yel',(4.8,23,0),1.1,.2,3,M=Rz(-95));s.pop()
    arms(s,J,'patc',3.8,4.4,'strw',2.4)
    # 소금 고무래
    s.push(T(*J['hR'])@Rz(J['wa']));s.grp();s.cyl('wood',(0,12,0),1.6,30,.4,pat=1,m2='wdd',pp=(7,0,.2));s.grp();s.box('wood',(0,43,0),(13,3.6,1.6),.6,pat=1,m2='wdd',pp=(5,0,.3));s.grp();s.box('sltw',(0,47,0),(13.4,1.4,2),.6,no=.6,nf=.4);s.pop();return s
def pogo(t,Q,H): a=max(0,math.sin((t%1)*math.pi*1.25-.4)) if t%1<.92 else 0;return P(py=-4+8*a,cy=9*a,lean=14-8*a,fr=(0,0,0),fl=(0,0,0),hr=H((8,-2+5*a),4),wa=-30+14*a,hl=H((-10,2+7*a),-3),cb=12+34*a,ht=-5*a)
# ── n3 수조 잠수부 ── 구리 투구. 물이 빠진 수조에서 아직도 물속인 줄 안다
S3=dict(leg=18,tor=22,sh=10.4,hip=5.6,arm=13,nk=9,ank=4)
def diver(q):
    J=body(q,S3);s=Sc();u,f,nk,pel=ax(J);t=q.get('t',0)
    p=nk-f*10+u*4;e=p+ar(-14,10+2*sn(t),-4);g=e+ar(-10,-16,-2);[(s.grp(),s.cap('rust',*x,2.6,2.6,pat=5,m2='ink',pp=(2.4,2.4,.5))) for x in((p,e),(e,g))]
    for an,fa in limb(s,J,'divs',6.4,5.6): s.push(T(*an)@Rz(fa));s.grp();s.box('iron',(3,-1.4,0),(8.4,3.0,5),1.4);s.grp();s.box('brass',(9,-1,0),(2.6,2.4,5),1);s.pop()
    arms(s,J,'divs',5.4,5.0,'brass',5.2,True)
    s.grp();s.ell('divs',tuple(pel+u*8),(12.6,14,12),M=Rz(-q['lean']),no=.6,nf=.15);s.cap('divs',nk-u*4,pel+u*7,10.4,12,k=2);s.grp();s.push(along(pel+u*2,pel+u*5,Z));s.cyl('btl',(0,0,0),12.8,2,.5);s.pop();[(s.grp(),s.box('iron',tuple(pel+u*3+f*12*math.cos(a)+Z*12*math.sin(a)),(2.6,3.4,2.6),.6)) for a in(-.6,.2,1.0)]
    s.grp();s.push(along(nk-u*3,nk+u*1,Z));s.cone('brass',(0,0,0),14,9.6,4);s.pop();[(s.grp(),s.sph('brass',tuple(nk-u*3.4+f*13*math.cos(a)+Z*13*math.sin(a)),1.5)) for a in(-1,-.2,.6,1.4)]
    s.grp();s.push(T(*(pel+u*13-f*13))@Rz(-q['lean']));s.cyl('cprd',(0,0,5),4.6,9,1.6);s.cyl('cprd',(0,0,-5),4.6,9,1.6);s.pop()
    s.push(T(*J['head'])@Rz(J['ha']));s.grp();s.sph('brass',(0,3,0),11.6,no=.3,nf=.2,pat=3,m2='cprd',pp=(7,.3));s.grp();s.cyl('iron',(10.4,3,0),7,1.8,.5,M=Rz(90));s.grp();s.cyl('void',(11.6,3,0),5.6,1.6,.4,M=Rz(90))
    for k in R(3): s.grp();s.cap('iron',(13,-2.4,-3+k*3),(13,8.4,-3+k*3),.55)
    if not q.get('off'): s.grp();s.sph('cyan',(11.8,4,-1.8),1.4);s.sph('cyan',(11.8,4,2.2),1.4)
    s.grp();s.cyl('iron',(2,3,10.8),4.6,1.6,.4,M=Rx(90));s.cyl('glass',(2,3,12),3.4,1,.3,M=Rx(90));s.grp();s.cyl('cprd',(-2,15,0),3,2,.4);s.tor('brass',(-2,18,0),3,.8);s.pop()
    arms(s,J,'divs',5.8,5.4,'brass',5.8);s.push(T(*J['hR'])@Rz(J['wa']));s.grp();s.ell('iron',(0,4,0),(6.4,7.4,6.4),pat=3,m2=-1,pp=(5,.3));s.grp();s.tor('iron',(0,-3,0),5,1.2,M=Rx(90))
    [(s.grp(),s.cone('steel',(4.6*math.cos(a),11,4.6*math.sin(a)),1.6,.3,3)) for a in(0,1.57,3.14,4.71)];s.pop();return s
# ── n4 무대 인형 ── 나무 관절. 실은 화면 위로 이어진다
S4=dict(leg=25,tor=17,sh=7,hip=3.4,arm=14,nk=7.6,ank=2.6)
def pup(q):
    J=body(q,S4);s=Sc();u,f,nk,pel=ax(J);cb=q.get('cb',8)
    for i,(an,fa) in enumerate(limb(s,J,'pupw',2.8,2.2)): s.grp();s.sph('brass',J['kL' if i==0 else 'kR'],2.6);s.push(T(*an)@Rz(fa));s.grp();s.cap('puph',(-1,-.6,0),(7,-1,0),2.8,2,k=1);s.sph('glow',(10,1,0),1.5);s.pop()
    arms(s,J,'pupw',2.4,2.0,'cream',2.6,True);s.grp();s.sph('brass',J['eL'],2.4)
    s.grp();s.ell('puph',tuple(pel+u*2),(8.4,6,8),no=.3,nf=.2,pat=1,m2='stgd',pp=(5,0,.5));s.grp();s.cap('vlv',nk-u*3,pel+u*5,6.8,5.4);s.grp();s.ply('cream',[(-3,7),(3,7),(1,-7),(-1,-7)],1.2,p=tuple(pel+u*10+f*6),M=Ry(60))
    [(s.grp(),s.sph('brass',tuple(pel+u*(6+k*4)+f*6.8+Z*2),1.0)) for k in R(3)]
    for a,z,l in((cb+4,-4,20),(cb-4,0,24),(cb+2,4,21)): tail(s,'vlv',nk-u*5-f*3+Z*z,0,a+8,l,3.6,1.4,z*.05)
    s.grp();s.push(along(nk-u*2,nk+u*.6,Z));s.cone('cream',(0,0,0),11,5,2.4,pat=1,m2='puph',pp=(3,0,.4));s.pop()
    s.push(T(*J['head'])@Rz(J['ha']));s.grp();s.ell('pupw',(0,2,0),(7.6,8.4,7.4),pat=9,m2='wood',pp=(7,0,.1));s.grp();s.cap('puph',(7,1,0),(11.4,1.6,0),1.8,1.4)
    for z in(-3,3.2): s.grp();s.cyl('ink',(6.4,4.4,z),1.9,.8,.2,M=Rz(90));s.cap('ink',(7.2,1.6,z),(7.0,-3,z),.35) if not q.get('off') else s.cap('ink',(7.2,6,z-1),(7.2,2.4,z+1),.4)
    s.grp();s.box('puph',(6,-4.4-q.get('jw',0)*2,0),(2,1.8,2.8),.4);s.grp();s.cone('stgd',(-1,11,-1),8,3.4,6,M=Rz(8),pat=2,m2='puph',pp=(5,0,.5));s.cap('stgd',(-2,16,-2),(-12,18-cb*.1,-5),3.4,1.4,k=2);s.sph('glow',(-14,18-cb*.1,-5),2.4);s.grp();s.cone('puph',(0,12,3),6,3,5,M=Rx(-22));s.cap('puph',(1,17,5),(-4,23,8),2.8,1.2,k=2);s.sph('glow',(-5,24.4,8.6),2.2);s.grp();s.cyl('brass',(-.6,8.6,0),8.4,1.2,.4);s.pop()
    arms(s,J,'pupw',2.6,2.1,'cream',2.8);s.grp();s.sph('brass',J['eR'],2.5)
    s.push(T(*J['hR'])@Rz(J['wa']));s.grp();s.ply('wood',[(-1.6,-6),(1.6,-6),(1.8,4),(-1.8,4)],1.5,r=.4);s.grp();s.box('brass',(0,5,0),(5,1.2,1.6),.4);s.grp();s.ply('steel',[(-2.4,6),(2.4,6),(2.8,30),(0,38),(-2.8,30)],.9,r=.3,pat=7,m2=-1,pp=(.3,));s.pop();return s
# ── n5 우산 손님 ── 다리가 없는 우비. 펼친 우산이 방패이자 날개다
S5=dict(leg=26,tor=22,sh=7.4,hip=2,arm=14,nk=6.6,ank=2)
def umbr(q):
    J=body(q,S5);s=Sc();u,f,nk,pel=ax(J);cb=q.get('cb',8);t=q.get('t',0)
    arms(s,J,'rnc',4,4.6,'void',2.2,True)
    s.grp();s.cap('rnc',nk-u*3,pel+u*2,7.4,9.6,no=.3,nf=.12)
    for i,(z,l) in enumerate(((-6,28),(-2,32),(3,33),(7,28),(0,24))): tail(s,'rnc',pel+u*3+Z*z+f*(3 if i==4 else -1),0,cb+6*sn(t-.1*i)+(i-2)*7,l,6.4,.8,z*.03,1.4)
    [(s.grp(),s.sph('yel',tuple(pel+u*(4+k*5)+f*(8.8-k*.4)+Z*2),1.2)) for k in R(4)]
    s.push(T(*J['head'])@Rz(J['ha']));s.grp();s.ell('void',(2.6,0,0),(5.6,6.4,5.6));s.grp();s.ell('rnc',(-.8,1.4,0),(8,8.6,7.8));s.ell('rnc',(6.2,-1.2,0),(6.6,7.4,6.6),sub=True);s.cap('rnc',(-3,8,0),(-7,13,0),3,.8,k=2)
    for z in(-2.2,2.4): s.grp();s.sph('ink' if q.get('off') else 'cyan',(6.6,.6,z),1.5)
    s.pop();arms(s,J,'rnc',4.2,4.8,'void',2.4)
    # 우산
    o=q.get('op',0);s.push(T(*J['hR'])@Rz(J['wa']));s.grp();s.cyl('btl',(0,14,0),1.1,26,.3);s.grp();s.arc('wood',(3.4,-12,0),3.4,1.3,3.1,M=Rz(0)) if 0 else (s.cap('wood',(0,-12,0),(2.4,-16,0),1.4,1.4),s.cap('wood',(2.4,-16,0),(6,-14,0),1.4,1.4,k=1))
    if o>.5:
        s.grp();s.cone('umb',(0,37,0),32*o,2,8,no=.2,nf=.1,pat=3,m2=-60,pp=(12,.2));s.cone('umb',(0,33.4,0),30*o,2,8,sub=True)
        for k in R(8): a=k*.785+t*6.28*q.get('sw',0);s.grp();s.cap('steel',(0,43,0),(32*o*math.cos(a),29,32*o*math.sin(a)),.6);s.cap('umb',(32*o*math.cos(a),29,32*o*math.sin(a)),(33*o*math.cos(a),25,33*o*math.sin(a)),1.6,.5)
        s.grp();s.cap('steel',(0,43,0),(0,50,0),1.2,.3)
    else:
        s.grp();s.cone('umb',(0,24,0),5.4,1.2,19,no=.4,nf=.3,pat=1,m2=-60,pp=(5,0,.4));s.grp();s.cap('steel',(0,42,0),(0,52,0),1.2,.3)
    s.pop();return s
def u_wk(t,Q,H): return Q(py=0,cy=3+3*sn(t),lean=18,hr=H((4,14),4),wa=-6+4*sn(t),op=1,hl=H((-6,-10+2*sn(t)),-3),cb=34+8*sn(t-.2),t=t)
def u_s1(Q,H,I,V,dr): return dict(shield=V(keys(mix(I,Q(py=-4,lean=10,hr=H((15,-2),5),wa=-90,op=1),.4),(3,Q(py=-5,lean=8,hr=H((14,-1),5),wa=-90,op=1,cb=2),'o'),(3,Q(py=-5,lean=7,hr=H((14,-1),5),wa=-88,op=1,cb=4)))),drill=[dr(Q(py=-3,lean=16,hr=H((18,-1),5),wa=-90,op=1,sw=1/8,t=i,cb=40,hl=H((-10,0),-3))) for i in R(8)],glide=[dr(Q(py=2,cy=3*sn(i/10),lean=4,hr=H((3,17),4),wa=-2+5*sn(i/10),op=1,hl=H((-7,-9),-3),fr=(3,3,0),fl=(-3,3,0),cb=20+12*sn(i/10-.2),t=i/10)) for i in R(10)])
# ── n6 별지기 ── 장대발. 덜 마른 별을 광주리에 담고 다닌다
S6=dict(leg=52,tor=17,sh=8,hip=4,arm=13,nk=7,ank=2)
def starm(q):
    J=body(q,S6);s=Sc();u,f,nk,pel=ax(J);cb=q.get('cb',8);t=q.get('t',0)
    for i,(hp,kn,an) in enumerate(((J['pL'],J['kL'],J['aL']),(J['pR'],J['kR'],J['aR']))): s.grp();s.cap('stgd',hp,hp+(kn-hp)*.7,4.8,3.8);s.grp();s.cap('wood',hp+(kn-hp)*.6,kn,2.2,2,pat=1,m2='wdd',pp=(6,0,.3));s.sph('rope',kn,2.8);s.cap('wood',kn,an+ar(0,-2,0),2,1.7,pat=1,m2='wdd',pp=(6,0,.3));s.grp();s.sph('rope',an+ar(0,-1,0),2.4)
    arms(s,J,'stgd',3.6,3.4,'skin2',2.2,True)
    # 등 광주리와 별
    b=nk-f*11-u*3;s.push(T(*b)@Rz(-q['lean']*.7));s.grp();s.cone('rope',(0,-5,0),7.4,11,10,pat=5,m2='wood',pp=(3.4,3.4,.55))
    for k in R(6): a=k*1.05+t*.4;s.push(T(6*math.cos(a),6+2*math.sin(k*2),6*math.sin(a))@Rz(k*31));s.grp();s.ply('star',[(5.4*math.cos(j*.628+1.57)*(1 if j%2==0 else .45),5.4*math.sin(j*.628+1.57)*(1 if j%2==0 else .45)) for j in R(10)],1.6,r=.5);s.pop()
    s.pop()
    s.grp();s.cap('stgd',nk-u*3,pel+u*3,8.4,8.4,no=.3,nf=.14);s.grp();s.push(along(pel+u*3,pel+u*5.4,Z));s.cyl('verm',(0,0,0),9,1.5,.4);s.pop()
    for a,z,l in((cb,-5,22),(cb-6,0,26),(cb+3,5,22),(cb*.3-10,3,17)): tail(s,'stgd',pel+u*4+Z*z,0,a,l,5,1.6,z*.03)
    s.push(T(*J['head'])@Rz(J['ha']));s.grp();s.ell('void',(1.4,0,0),(6,6.6,6));s.grp();s.cone('strw',(0,5.6,0),20,3,6,pat=5,m2='wood',pp=(4,4,.6));s.grp();s.cap('fltw',(4,-4,0),(3+cb*.0,-20,0),4.2,1,no=.8,nf=.3)
    for z in(-2.4,2.6): s.grp();s.sph('ink' if q.get('off') else 'glow',(6.8,1.4,z),1.2)
    s.pop();arms(s,J,'stgd',3.8,3.6,'skin2',2.4)
    # 갈퀴
    s.push(T(*J['hR'])@Rz(J['wa']));s.grp();s.cyl('wood',(0,10,0),1.5,34,.4,pat=1,m2='wdd',pp=(7,0,.2));s.grp();s.box('wood',(0,45,0),(11,1.6,1.6),.5);[(s.grp(),s.cap('steel',(x,46,0),(x+1,53,2),1.1,.3)) for x in(-10,-5,0,5,10)];s.pop();return s
# ── n7 종 선생 ── 학교 종을 머리로 쓴 선생. 지휘봉으로 칠판을 두드린다
S7=dict(leg=27,tor=22,sh=8.6,hip=3.6,arm=14,nk=9,ank=3)
def bell(q):
    J=body(q,S7);s=Sc();u,f,nk,pel=ax(J);cb=q.get('cb',8);t=q.get('t',0)
    for an,fa in limb(s,J,'tchr',4.2,3.2): s.push(T(*an)@Rz(fa));s.grp();s.cap('ink',(-1,-.8,0),(8,-1.2,0),3,2.2,k=1);s.pop()
    arms(s,J,'tchr',3.8,3.2,'cream',2.6,True);s.push(T(*J['hL']));s.grp();s.box('indg' if 0 else 'vest',(3,1,0),(6,8,1.6),.5,M=Rz(12));s.grp();s.box('cream',(3.4,1,.9),(5,7,1.2),.3,M=Rz(12));s.pop()
    s.grp();s.cap('tchr',nk-u*3,pel+u*4,8.8,7.4,no=.3,nf=.12);s.grp();s.ply('cream',[(-3.4,9),(3.4,9),(0,-8)],1.2,p=tuple(pel+u*14+f*7.2),M=Ry(56));s.grp();s.ply('verm',[(-1.4,6),(1.4,6),(2,-9),(0,-12),(-2,-9)],1,p=tuple(pel+u*13+f*8.6),M=Ry(56))
    for a,z,l in((cb+2,-4,22),(cb-6,0,25),(cb+1,4,22)): tail(s,'tchr',pel+u*5+Z*z-f*2,0,a,l,4.4,1.8,z*.03)
    s.grp();s.box('verm',tuple(J['eL']+(J['sL']-J['eL'])*.4),(4.6,3,4.6),1)
    s.push(T(*J['head'])@Rz(J['ha']+4*sn(t)));s.grp();s.cone('blb',(0,0,0),14.4,10,2.4,no=.2,nf=.2);s.cone('blb',(0,7,0),10.6,8.4,6,k=2,no=.3,nf=.2,pat=1,m2=-1,pp=(5,0,.2));s.ell('blb',(0,13,0),(8.6,5,8.6),k=2);s.grp();s.cyl('blb',(0,-2,0),15,1.2,.6);s.grp();s.ell('void',(6,3.6,0),(7.4,3.4,6.4));s.grp();s.tor('iron',(0,20,0),3.6,1.4)
    for z in(-3,3.2): s.grp();s.sph('ink' if q.get('off') else 'redl',(12.4,4,z),1.5)
    s.grp();s.cap('iron',(0,-1,0),(3*sn(t*2),-7,0),1.2,1.2);s.sph('iron',(3*sn(t*2),-8.6,0),3);s.pop()
    arms(s,J,'tchr',4,3.4,'cream',2.8);s.push(T(*J['hR'])@Rz(J['wa']));s.grp();s.cap('wood',(0,-6,0),(0,26,0),1.5,1.1);s.cap('verm',(0,26,0),(0,44,0),1.1,.7);s.grp();s.sph('verm',(0,45,0),1.8);s.pop();return s
def b_s1(Q,H,I,V,dr): return dict(point=V(keys(mix(I,Q(lean=4,hr=H((18,8),5),wa=-70),.4),(3,Q(lean=6,hr=H((18,8),5),wa=-74,hl=H((-4,-10),-3)),'o'),(3,Q(lean=5,hr=H((18,9),5),wa=-70,hl=H((-4,-10),-3))))),turned=V(keys(mix(I,Q(tw=170),.5),(3,Q(tw=180,hr=H((4,14),5),wa=10,hl=H((-4,-10),-3)),'o'))))
# ── n8 광어 장사 ── 납작한 몸, 샅바. 두 눈은 한쪽에 몰려 있다
S8=dict(leg=15,tor=25,sh=14,hip=7,arm=15,nk=6,ank=4)
def flat_(q):
    J=body(q,S8);s=Sc();u,f,nk,pel=ax(J);cb=q.get('cb',8);t=q.get('t',0)
    tail(s,'flt',pel-f*8,0,60+cb*.6,26,7,3);p=pel-f*8+ar(-math.sin(math.radians(60+cb*.6)),-math.cos(math.radians(60+cb*.6)),0)*26;s.grp();s.ply('flt',[(0,4),(-12,10),(-9,0),(-12,-10),(0,-4)],1.6,p=tuple(p),r=.6)
    for an,fa in limb(s,J,'flt',7.4,6.4): s.push(T(*an)@Rz(fa));s.grp();s.ell('flt',(4,-1.4,0),(8.6,3.4,6));[(s.grp(),s.cap('flt',(8,-2,z),(13,-2.6,z*1.4),1.8,.8)) for z in(-3,0,3)];s.pop()
    arms(s,J,'flt',7,6.4,'flt',6.4,True)
    s.push(T(*(pel+u*13))@Rz(-q['lean']));s.grp();s.ell('flt',(-2,2,0),(13,21,19),no=.6,nf=.14,pat=3,m2=-60,pp=(5,.3));s.ell('fltw',(5,-1,0),(10.4,17,15),k=3)
    for z in(-1,1): [(s.grp(),s.cap('flt',(-2,-14+k*5.4,z*(13+4*math.sin((k+1)*.52))),(-6,-14+k*5.4+2*sn(t+k*.1),z*(19+4*math.sin((k+1)*.52))),2.2,.7)) for k in R(6)]
    r=RS(3);[(s.grp(),s.ell('wdd',(-9-r.rand()*3,-8+r.rand()*24,-10+r.rand()*20),(3,2.6,2.6))) for _ in R(9)];s.pop()
    # 샅바
    s.push(along(pel+u*1,pel+u*5,Z));s.grp();s.cyl('satr',(0,0,0),14.6,3,.8);s.pop();s.grp();s.cap('satr',pel+f*4+Z*7,pel-u*9+f*4+Z*8,3.6,4);tail(s,'satr',pel+u*3+Z*13,0,cb-6,15,2.6,1.6)
    s.push(T(*J['head'])@Rz(J['ha']));s.grp();s.ell('flt',(1,-1,0),(12,8.4,13),no=.5,nf=.2);s.grp();s.cap('fltw',(9,-5,-5),(10,-5,6),2.6,2.6);s.grp();s.box('void',(12,-3.4-q.get('jw',0),1),(1.6,.8+q.get('jw',0)*2,6),.4)
    for x,z,rr in((5,5.4,4.6),(6.4,-2.6,3.8)): s.grp();s.sph('flt',(x,7,z),rr);s.grp();s.ell('ink' if q.get('off') else 'eely',(x+2.8,8,z+.6),(2.2,2.8,2.8));s.grp();s.sph('void',(x+4.6,8,z+.8),1.3)
    s.grp();s.cyl('satr',(0,4.4,0),12.6,1.3,.5);s.pop();arms(s,J,'flt',7.6,7,'flt',7.2)
    d=J['hR']-J['eR'];d/=np.linalg.norm(d)+.01;[(s.grp(),s.cap('fltw',J['hR']+d*2+Z*z,J['hR']+d*9+Z*z*1.3+ar(0,1,0),2.4,1.8)) for z in(-3.4,0,3.4)];return s
def f_s1(Q,H,I,V,dr): return dict(lie=V(keys(mix(I,Q(py=-9,lean=70),.5),(3,P(py=-11,lean=84,fr=(-14,1,0),fl=(-18,1,0),hr=H((14,-2),5),hl=H((12,-2),-4),cb=30),'o'))),grab=V(keys(mix(I,Q(py=-6,lean=24,hr=H((17,3),6),hl=H((17,2),-6)),.6),(2,Q(fr=(18,0,0),fl=(-12,0,-26),py=-7,px=8,lean=28,hr=H((20,1),3),hl=H((20,0),-3),cb=40),'o'),(4,Q(py=-6,px=5,lean=18,hr=H((13,-1),2),hl=H((13,-2),-2))))),heave=V(keys(Q(py=-6,lean=16,hr=H((13,-1),2),hl=H((13,-2),-2)),(3,Q(py=-2,lean=-26,hr=H((5,17),4),hl=H((3,17),-4),cb=0),'o'),(2,Q(py=-7,px=4,lean=32,hr=H((18,-6),4),hl=H((18,-7),-4),cb=40),'l'),(5,I))))
# ── n9 물레 해파리 ── 물레를 품은 해파리. 촉수가 실이다
def jel(t=0,pu=0,tl=0,wd=1,lean=0,sp=0,off=0,rc=0,dn=0):
    s=Sc();y=64+dn+3*sn(t);k=1+.1*pu;s.push(T(0,y,0)@Rz(-lean))
    # 촉수
    for i in R(11):
        a=i*.571+.3;x,z=13*wd*math.cos(a),13*wd*math.sin(a);p=ar(x,-4,z);A=-1.571+tl*.9+.10*math.cos(a);n=8;L=(46+9*math.sin(i*2.4))*(1-.4*rc)
        for j in R(n): A+=(tl*.06-.02*x*.1)+.26*math.sin(t*6.283+j*.9+i*1.3)*(.5 if not rc else .2);e=p+ar(math.cos(A),math.sin(A),0)*L/n;s.grp() if j==0 else None;s.cap(['jlyb','verm','cyan' if not off else 'jlyd'][i%3],p,e,1.9*(1-j/n*.8),1.9*(1-(j+1)/n*.8),k=.6);p=e
        if i%2==0: s.grp();s.cap('wood',p+ar(0,2,0),p+ar(0,-4,0),1.7,1.7);s.cap('verm',p+ar(0,1,0),p+ar(0,-3,0),2.3,2.3)
    for i in R(4): a=i*1.571+.6;tail(s,'jlyb',ar(6*math.cos(a),-6,6*math.sin(a)),0,-tl*40+8*sn(t+i*.2),26,4.4,1.4,0,1.5)
    # 물레 바퀴
    s.push(T(0,1,0)@Rz(sp));s.grp();s.tor('wood',(0,0,0),15,2.2,pat=1,m2='wdd',pp=(5,0,.3));[(s.grp(),s.cap('wood',(0,0,0),(15*math.cos(a),15*math.sin(a),0),1.1,1.1)) for a in np.arange(8)*.785];s.grp();s.sph('ink' if off else 'glow',(0,0,0),4.6);s.pop()
    # 갓
    s.grp();s.ell('jlyb',(0,12,0),(27*wd*k,21/k,24*wd),no=.3,nf=.12,pat=3,m2='jlyd',pp=(9,.28));s.ell('jlyb',(0,0,0),(31*wd,15,28*wd),sub=True)
    for i in R(14): a=i*.449;s.grp();s.sph('jlyd' if i%2 else 'jlyb',(26*wd*k*math.cos(a),8+1.4*math.sin(i*2+t*6.28),23*wd*math.sin(a)),3.4)
    for x,z in((8,20),(-8,21),(18,11),(2,22)): s.grp();s.sph('cyan' if not off else 'jlyd',(x,21-abs(x)*.3,z*.8),2.2)
    s.pop();return s
def jels():
    J=lambda **k:jel(**k);n=lambda F,fn:[J(**fn(i/F)) for i in R(F)];mv=lambda a,b,F,e='s':[J(**{k:a.get(k,0)+(b.get(k,0)-a.get(k,0))*EZ[e](i/(F-1)) if k!='wd' else a.get(k,1)+(b.get(k,1)-a.get(k,1))*EZ[e](i/(F-1)) for k in {**a,**b}}) for i in R(F)]
    a=dict(idle=n(16,lambda t:dict(t=t,pu=sn(t),sp=-t*45)),walk=n(14,lambda t:dict(t=t,pu=1.4*sn(t),tl=-.5,lean=14,sp=-t*90)),tell=mv({},dict(rc=.9,wd=.84,lean=-18,pu=1,sp=60),8,'o'),atk=mv(dict(tl=1.5,lean=26,wd=1.05),{},9),tell2=mv({},dict(tl=-1.4,lean=20,rc=.3),8,'o'),atk2=mv(dict(tl=1.8,lean=-16),{},9),tell3=mv({},dict(wd=1.16,pu=-1.4,rc=1),8,'o'),atk3=mv(dict(wd=.8,pu=2,rc=-.3),{},9),
     crouch=mv({},dict(wd=1.2,pu=-1.5,dn=-8,rc=.8),5),leap=mv(dict(wd=.8,pu=2,rc=-.2),dict(wd=.95,pu=1),6),fall=mv(dict(wd=1.1,rc=.9),dict(wd=1.24,pu=-1,rc=1),6),land=mv(dict(wd=1.25,pu=-1.8,dn=-26,rc=1),{},9),spin=n(12,lambda t:dict(t=t,tl=0,wd=1.08,rc=-.3,sp=-t*360,pu=.6)),roll=n(12,lambda t:dict(t=t,rc=1,wd=.9,sp=-t*360,lean=30)),thr=mv(dict(tl=1.2,lean=16,pu=1.4),{},9),cast=n(14,lambda t:dict(t=t,rc=.4+.3*sn(t),pu=1.4*sn(2*t),sp=-t*360,wd=1.05)),
     roar=mv(dict(wd=.85,rc=1,pu=1),dict(wd=1.24,pu=-1.2,rc=-.4),10,'o'),stun=n(12,lambda t:dict(t=t*.0+.1*sn(t),dn=-30+sn(t),wd=1.12,pu=-1.4,rc=.9,lean=14+3*sn(t),off=1)),tug=n(12,lambda t:dict(t=t,tl=1.0,lean=-14+3*sn(2*t),pu=sn(3*t),rc=-.2)),tugh=n(12,lambda t:dict(t=t,tl=1.3,lean=-26,pu=1.6*sn(2*t))),tugd=n(12,lambda t:dict(t=t,tl=1.6,lean=22+3*sn(2*t),pu=-1+.4*sn(3*t),rc=-.4)),tugw=mv(dict(lean=20,tl=1.4),dict(lean=-70,tl=-1,wd=.84,dn=10),10))
    return dict(yaw=16,W=230,H=190,ox=112,oy=158,sc=.86,a=a)
# ── na 달그림자 ── 이레의 그림자가 일어섰다. 납작하고 푸르스름한 테만 있다
Sa=dict(leg=24,tor=17,sh=6,hip=2.8,arm=12.4,nk=6,ank=2.4)
def shade_(q):
    J=body(q,Sa);s=Sc();u,f,nk,pel=ax(J);cb=q.get('cb',8);t=q.get('t',0)
    for an,fa in limb(s,J,'shd',3.6,2.8): s.push(T(*an)@Rz(fa));s.grp();s.cap('shd',(-1,-.6,0),(7,-1,0),2.6,1.8,k=1);s.pop()
    arms(s,J,'shd',2.9,2.6,'shdl',2.2,True)
    s.grp();s.cap('shd',nk-u*2,pel+u*3,6.2,6.4)
    for i,(a,z,l) in enumerate(((cb+10,-4,27),(cb,-1,32),(cb+6,3,29),(cb-10,4,22))): tail(s,'shd' if i%2 else 'shdl',nk-u*4+Z*z-f*2,0,a+4*sn(t+i*.2),l,5,.6,z*.03,1.6)
    s.push(T(*J['head'])@Rz(J['ha']));s.grp();s.ell('shd',(0,0,0),(5.6,6.2,5.6));s.grp();s.cone('shdl',(0,5,0),15,1.4,6.4,M=Rz(-4));s.cap('shdl',(0,11,0),(-4,16,0),1.8,.4,k=1.6)
    if not q.get('off'): s.grp();s.cap('cyan',(5.4,.4,-1.4),(5.6,.8,3),.9,.7)
    s.pop();arms(s,J,'shd',3.1,2.8,'shdl',2.4)
    # 낫처럼 휜 그믐달 낚시
    s.push(T(*J['hR'])@Rz(J['wa']));s.grp();s.cap('shdl',(0,-6,0),(0,30,0),1.3,1.0);n=9;pts=[(16*math.sin(a),30-6+16*math.cos(a)) for a in np.linspace(-.1,2.5,n)];pin=[(1+12*math.sin(a),28-6+13*math.cos(a)) for a in np.linspace(2.4,.1,n)];s.grp();s.ply('moon',pts+pin,1.0,r=.3);s.pop();return s
# ── nb 빨간 우체통 ── 답장이 오지 않는 우체통. 편지 넣는 곳이 입이다
Sb=dict(leg=16,tor=30,sh=11,hip=6,arm=14,nk=3,ank=3)
def post_(q):
    J=body(q,Sb);s=Sc();u,f,nk,pel=ax(J);t=q.get('t',0);jw=q.get('jw',0)
    for an,fa in limb(s,J,'ink',3.4,2.8): s.push(T(*an)@Rz(fa));s.grp();s.cap('btl',(-1,-.6,0),(8,-1,0),3.4,2.6,k=1);s.pop()
    arms(s,J,'ink',2.8,2.6,'cream',3.4,True)
    s.push(T(*(pel+u*14))@Rz(-q['lean']));s.grp();s.box('pbx',(0,2,0),(13,19,12.4),2.4,no=.5,nf=.12,pat=3,m2=-60,pp=(6,.2));s.grp();s.cyl('pbx',(0,21,0),13.2,12.2,2,M=Rx(90),no=.3,nf=.1);s.grp();s.box('pbd',(0,-16,0),(14.4,2.4,13.8),.8);s.box('pbd',(0,21,0),(14.4,1.8,13.8),.8)
    s.grp();s.box('void',(12.4,13-jw*2,0),(2,2+jw*5,9),.6);s.grp();s.box('pbd',(13.6,17+jw*2,0),(2.4,1.4,10.4),.5,M=Rz(-18-jw*20));[(s.grp(),s.cone('env',(13.2,15.2,z),1.8,.2,2.2,M=Rx(180))) for z in(-6,-2,2,6)] if jw>.3 else None
    s.grp();s.box('env',(13.6,-1,0),(.8,5,7),.3);s.box('ink',(14.3,1,0),(.4,.5,5),.1);s.box('ink',(14.3,-1.4,0),(.4,.5,5),.1);s.grp();s.sph('brass',(13.6,-10,0),1.8)
    for z in(-5.4,5.4): s.grp();s.cyl('hullw',(11.6,25,z),3.8,1.4,.3,M=Rz(90));s.grp();s.sph('ink' if q.get('off') else 'glow',(13.2,25,z),2.4)
    s.grp();s.cone('indg' if 0 else 'navy',(0,37,0),15,12,2.4);s.ell('navy',(-1,40,0),(12,5,12),k=1.6);s.grp();s.ply('ink',[(8,37),(21,34),(21,33),(8,35)],10,r=.6);s.grp();s.sph('brass',(11.6,40,0),2.2)
    s.grp();s.cap('wood',(-6,20,12.6),(8,-10,14),1.6,1.6);s.grp();s.box('wood',(-9,-10,14),(8.4,7,4),1.4);[(s.grp(),s.box('env',(-13+k*4,-2+k%2*2,14),(3,3.4,.8),.2,M=Rz(k*12-14))) for k in R(3)];s.pop()
    arms(s,J,'ink',3,2.8,'cream',3.8);s.push(T(*J['hR'])@Rz(J['wa']));s.grp();s.cyl('wood',(0,6,0),2.2,12,.6);s.grp();s.cyl('wood',(0,20,0),8,4,1);s.grp();s.cyl('verm',(0,24.6,0),8.4,1.4,.4);s.pop();return s
def p_s1(Q,H,I,V,dr): return dict(open=V(keys(mix(I,Q(lean=-10,jw=.8),.4),(3,Q(lean=-14,jw=1,hr=H((-10,2),5),hl=H((-10,2),-4)),'o'),(3,Q(lean=-12,jw=1,hr=H((-10,3),5),hl=H((-10,3),-4))))),spit=V(keys(Q(lean=-14,jw=1),(1,Q(lean=22,px=4,jw=1.2,hr=H((-12,4),5),hl=H((-12,4),-4)),'l'),(3,Q(lean=20,px=3,jw=.9,hr=H((-10,2),5),hl=H((-10,2),-4))),(5,I))),inh=[dr(Q(lean=12+2*sn(i/8),jw=1.1+.15*sn(2*i/8),py=-4,hr=H((-11,4),5),hl=H((-11,4),-4),t=i/8)) for i in R(8)])
# ── nc 박제된 월척 ── 뼈만 남은 큰 물고기. 이름표가 아직 박혀 있다
def trop(t=0,bend=0,jaw=.2,rot=0,fin=0,off=0,sw=1,by=0,ln=1):
    s=Sc();y=36+by;s.push(T(0,y,0)@Rz(rot));N=11;p=ar(24,0,0);A=math.pi;pts=[p]
    for i in R(N): A+=bend*.09+sw*.10*math.sin(t*6.283-i*.55)*(i/N+.2);p=p+ar(math.cos(A),math.sin(A),0)*6.6*ln;pts.append(p)
    for i in R(N): s.grp() if i%2==0 else None;s.cap('bon2',pts[i],pts[i+1],3.2-i*.18,3.0-i*.18,k=.4,pat=1,m2=-60,pp=(3,0,.4))
    for i in R(1,N-1):
        d=pts[i+1]-pts[i-1];d/=np.linalg.norm(d);v=ar(-d[1],d[0],0);l=(17-abs(i-3)*1.7)
        for g in(1,-1):
            for z in(-1,1): e=pts[i]+v*g*l*.6+Z*z*l*.42+d*2;s.grp();s.cap('bon2',pts[i],e,1.5,1.2);s.cap('bon2',e,pts[i]+v*g*l+Z*z*l*.2+d*5,1.2,.4,k=.6)
        if i%2==1: s.grp();s.ply('plq',[(0,0),(3,11-i*.4),(7,9-i*.4),(6,0)],.7,p=tuple(pts[i]+v*-l*.9),M=Rz(math.degrees(math.atan2(d[1],d[0]))+180-fin*12))
    e=pts[-1];a=math.degrees(math.atan2(pts[-1][1]-pts[-2][1],pts[-1][0]-pts[-2][0]))-180;s.push(T(*e)@Rz(a));s.grp();s.ply('bon2',[(3,2),(-10,17),(-15,16),(-8,2),(-8,-2),(-15,-16),(-10,-17),(3,-2)],1.2,r=.5);[(s.grp(),s.cap('bon2',(0,0,0),(-12,g*k,0),.9,.5)) for g in(-1,1) for k in(5,11)];s.pop()
    # 머리뼈
    s.grp();s.ell('bon2',(35,2,0),(16,13,11),no=.4,nf=.2,pat=3,m2=-60,pp=(5,.2));s.ell('bon2',(48,-1,0),(10,7,8),k=4);s.grp();s.ell('void',(39,5,7.6),(4.8,5,4));s.ell('void',(39,5,-7.6),(4.8,5,4));s.grp();s.sph('ink' if off else 'glow',(40,5,9),2.6);s.sph('ink' if off else 'glow',(40,5,-9),2.6)
    s.grp();s.cap('bon2',(26,-4,9),(20,-13,12),3,1);s.push(T(33,-7,0)@Rz(-jaw*40));s.grp();s.cap('bon2',(0,-2,0),(22,-1,0),4.4,2.6,k=1);[(s.grp(),s.cone('tooth',(6+k*4,2.4,z),1.5,.1,3.4)) for k in R(4) for z in(-3.4,3.4)];s.pop();[(s.grp(),s.cone('tooth',(41+k*4.4,-6.4,z),1.5,.1,3.4,M=Rx(180))) for k in R(4) for z in(-4,4)]
    # 콧등의 바늘과 이름표
    s.grp();s.tor('steel',(55,-3,0),4,1);s.grp();s.cap('rope',(55,-7,0),(54+2*sn(t),-16,0),.7);s.grp();s.box('plq',(54+2*sn(t),-20,0),(7,4,1),.6);s.box('brass',(54+2*sn(t),-20,1),(5,2.4,.6),.3);s.pop();return s
def trops():
    n=lambda F,fn:[trop(**fn(i/F)) for i in R(F)];df=dict(bend=0,jaw=.2,rot=0,fin=0,sw=1,by=0,ln=1,t=0);mv=lambda a,b,F,e='s':[trop(**{k:({**df,**a}[k]+({**df,**b}[k]-{**df,**a}[k])*EZ[e](i/(F-1))) for k in df}) for i in R(F)]
    a=dict(idle=n(16,lambda t:dict(t=t,by=2*sn(t),jaw=.2+.08*sn(t))),walk=n(14,lambda t:dict(t=t,sw=1.7,rot=3*sn(t),jaw=.3)),tell=mv({},dict(bend=1.4,rot=14,jaw=1,by=4),8,'o'),atk=mv(dict(bend=-.4,rot=-8,jaw=0,sw=.4),{},9),tell2=mv({},dict(bend=-2.4,rot=-10,jaw=.4),8,'o'),atk2=mv(dict(bend=2.8,rot=20,sw=.4),{},9),tell3=mv({},dict(rot=34,jaw=.7,by=6),8,'o'),atk3=mv(dict(rot=30,jaw=1.3),{},9),crouch=mv({},dict(bend=2,rot=20,by=-6),5),leap=n(8,lambda t:dict(t=t,rot=50,sw=1.4,jaw=.5,bend=-.6)),fall=n(8,lambda t:dict(t=t,rot=-56,sw=1.2,jaw=1,bend=.6)),
     land=mv(dict(rot=-10,by=-16,bend=1.6,sw=.3),{},9),spin=n(12,lambda t:dict(t=t,rot=-360*t,bend=2.2,sw=.3,jaw=.6)),roll=n(12,lambda t:dict(t=t,rot=-360*t,bend=5.4,sw=.1,jaw=.1)),thr=mv(dict(rot=24,jaw=1.2),dict(rot=-6,jaw=.3),9),cast=n(14,lambda t:dict(t=2*t,rot=30+4*sn(2*t),jaw=.9+.3*sn(3*t),sw=1.4)),roar=mv({},dict(rot=26,jaw=1.4,bend=-.8,fin=1),10,'o'),stun=n(12,lambda t:dict(t=t,by=-22,rot=6,sw=.25,jaw=.5,bend=.5,off=1)),tug=n(12,lambda t:dict(t=2*t,rot=10+4*sn(2*t),jaw=.5,sw=2)),tugh=n(12,lambda t:dict(t=3*t,rot=18+8*sn(2*t),sw=3,jaw=.8)),tugd=n(12,lambda t:dict(t=2*t,rot=-6+3*sn(3*t),sw=1.4,jaw=.3,bend=-.4)),tugw=mv(dict(rot=0),dict(rot=150,bend=2.4,jaw=1.2),10),flop=n(8,lambda t:dict(t=t,by=-18+8*abs(sn(t)),bend=3*sn(2*t),rot=10*sn(2*t),sw=.2,jaw=.7)),curl=n(6,lambda t:dict(t=t,bend=5.2,jaw=.1,sw=.1)))
    return dict(yaw=14,W=250,H=190,ox=120,oy=140,sc=.82,a=a)
def mk4():
    M={'n1':dogs(),'n9':jels(),'nc':trops()}
    def H_(n,dr,S,yaw,W,H,ox,oy,sc,**k): M[n]=dict(yaw=yaw,W=W,H=H,ox=ox,oy=oy,sc=sc,a=hum(dr,S,**k))
    H_('n2',scare,S2,28,230,190,104,160,.84,ln=4,py=0,hr=(9,-4),hl=(-10,4),wa=-24,sp=(0,0),wk=pogo,up=44,dn=-108,cb=8,w=.8)
    H_('n3',diver,S3,28,210,170,96,140,.90,ln=8,py=-4,hr=(7,-12),hl=(5,-12),wa=-150,st=9,lf=5,w=.9,sp=(9,-9),up=10,dn=-120)
    H_('n4',pup,S4,28,210,190,96,160,.90,ln=0,py=2,hr=(8,-9),hl=(-7,-7),wa=-50,st=13,lf=13,w=1.1,sp=(4,-5),tw0=0)
    H_('n5',umbr,S5,26,240,200,106,166,.84,ln=4,py=2,hr=(7,-12),hl=(-3,-12),wa=-150,wk=u_wk,fl=1,sp=(3,-3),s1=u_s1,dn=-116)
    H_('n6',starm,S6,28,240,220,104,190,.78,ln=6,py=0,hr=(8,-10),hl=(4,-11),wa=-30,st=20,lf=16,w=.8,sp=(9,-9))
    H_('n7',bell,S7,28,220,190,98,160,.88,ln=2,py=0,hr=(7,-13),hl=(5,-8),wa=-120,st=14,lf=6,sp=(5,-5),s1=b_s1)
    H_('n8',flat_,S8,30,220,170,102,140,.88,ln=10,py=-3,hr=(11,-9),hl=(9,-10),wa=-60,st=10,lf=6,w=1,sp=(12,-12),s1=f_s1)
    H_('na',shade_,Sa,26,210,180,94,150,.92,ln=8,py=-2,hr=(7,-11),hl=(3,-12),wa=-60,st=17,lf=9,w=1.1,sp=(8,-8))
    H_('nb',post_,Sb,30,210,180,98,150,.86,ln=2,py=-1,hr=(9,-12),hl=(6,-13),wa=-140,st=9,lf=7,w=.9,sp=(7,-7),up=30,dn=-130,s1=p_s1)
    for n,k in dict(n1=1.12,n2=1.04,n3=1.12,n4=1.06,n8=1.14,na=1.06,n9=1.14,nb=1.1,nc=1.12).items():
        m=M[n];[m.__setitem__(a,int(round(m[a]*k))) for a in('W','H','ox','oy')];m['sc']*=k
    return M
def _jb(a): s,m,yw=a;return shade(raw(s,m[0],m[1],m[2],m[3],m[4],yw,7,2,far=360,ao=1.3,smax=64))
if __name__=='__main__':
    from multiprocessing import Pool;t0=time.time();only=[x for x in sys.argv[1:] if x[0]=='n'];pv='pv' in sys.argv;M=mk4()
    with Pool(2) as pool:
        for n,m in M.items():
            if only and n not in only: continue
            A=Atlas(2048);c=(m['W'],m['H'],m['ox'],m['oy'],m['sc']);L=[('turn',m['a']['idle'][0],y) for y in(56,80)]+[(an,s,m['yaw']+(i*30 if an=='spin' and n not in('n9','nc','n1') else 0)) for an,fs in m['a'].items() for i,s in enumerate(fs) if not pv or i in(len(fs)//2,)]
            v=[]
            for (an,s,y),(rgb,nm) in zip(L,pool.map(_jb,[(s,c,y) for an,s,y in L],chunksize=2)): A.add(an,rgb,nm,m['ox'],m['oy']);v.append(rgb)
            if pv: sheet(v,1,7).save(f'out/pv_{n}.png');print(n,len(v),round(time.time()-t0),flush=True);continue
            print(n,A.save('out/'+n),len(A.fr),round(time.time()-t0),flush=True)
