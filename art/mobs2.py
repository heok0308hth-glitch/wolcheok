# 두 번째 어획: 새 적 7종과 중간 보스 4종 (작년의 이레는 주인공 시트를 그대로 쓴다)
from boss import *
import sys
for a in [('ur','#120a20','#2a1840','#4c2c64','#8858a0'),('urt','#3a1c50','#7444a0','#b88cd8','#f0d8ff'),('ff','#12243c','#24507c','#4c90b8','#a4dcec'),('ffb','#5c7488','#a4bcc4','#e4f0ec','#ffffff'),('wing','#1c3c5c','#3c80a0','#84c8d0','#dcfff4'),('ong','#1a0c0c','#3a1e18','#6c3c28','#a86c44','#d8a878'),('octr','#4c1024','#98304c','#d86868','#ffb09c'),('con','#5c3c34','#a07860','#dcb890','#fff0d0'),('conp','#7c3048','#c86478','#f4a8a0','#ffe0d0'),('cu','#1c2014','#3c4828','#68783c','#a4b060','#e0e090'),('cur','#5c1c2c','#a83c44','#e8785c','#ffc090'),('shl','#1c2820','#3c5038','#6c8450','#a8b878','#e0e4a8'),('trt','#24382c','#486848','#7ca068','#c0d098'),('gel','#2c2030','#645068','#a898a0','#e8dcd0'),('ice','#3c6c8c','#78b4c8','#c0e8ec','#ffffff'),('tunh','#101c34','#24406c','#5080a8','#a0c8d8'),('rag','#4c4454','#8c8088','#c8beb8','#f4ecdc'),('kpap','#8c5a48','#c89878','#f0d4a8','#fff8e0')]: mat(*a,shiny={'ur':.8,'ff':1,'con':.6,'octr':.8,'cu':.8,'ong':.9,'ice':1.1,'tunh':1}.get(a[0],0))
def urch(t=0,rot=0,sp=1,dz=0):
    s=Sc();R=8.5;s.push(T(0,R+5*sp*.72+.6*sn(t),0)@Rz(rot));s.grp();s.sph('ur',(0,0,0),R)
    for i in range(46):
        y=1-2*(i+.5)/46;a=i*2.39996;q=math.sqrt(1-y*y);n=np.array([q*math.cos(a),y,q*math.sin(a)]);
        if n[2]>.72 and abs(n[1])<.55: continue
        l=(6.6+2.2*math.sin(i*1.7+t*12.566))*sp;s.grp();s.cap('ur',n*R*.9,n*(R+l*.7),1.15,.75);s.cap('urt',n*(R+l*.7),n*(R+l),.7,.1)
    s.pop();s.push(T(0,R+5*sp*.72+.6*sn(t),0)@Rz(rot if not dz else 12*sn(t)))
    for z in(-1,1): eyeb(s,(3.2*z+1.2,1.4,R*.94),1.9,(z*.2,(.5 if dz else 0),1),'jeli' if dz else 'redl')
    s.pop();return s
def flyf(t=0,w=0):
    s=Sc();s.push(T(0,8,0));s.grp();s.ell('ff',(0,0,0),(13,4,3.6));s.ell('ffb',(1,-1.4,0),(11.6,2.8,3.2),k=1);s.grp();s.ply('ff',[(-10,1),(-19,6),(-16,0),(-21,-7),(-10,-1.4)],.7,r=.3)
    for z in(-1,1): s.grp();s.push(T(3,1,z*2.6)@Rx(-z*w));s.push(Rx(z*90));s.ply('wing',[(3,0),(2,-z*8),(-5,-z*17),(-10,-z*16),(-8,-z*7),(-5,0)],.5,r=.2,pat=9,m2='ff',pp=(3.4,0,.24));s.pop();s.pop()
    eyeb(s,(9.6,1,2.6),1.7,(.3,0,1));s.pop();return s
def pot(t=0,out=0,puff=0,lid=0):
    s=Sc();s.grp();s.cone('ong',(0,6,0),9,14,7);s.ell('ong',(0,14,0),(14.4,9,14.4),k=3);s.cone('ong',(0,22,0),12.8,9.6,3.4,k=2);s.tor('ong',(0,25.4,0),9.4,1.3,M=Rx(90),k=.6);s.grp();s.tor('gel',(0,15.4,0),14.6,.7,M=Rx(90));s.grp();s.box('mcl',(3,12.6,13.6),(4,4.6,.5),.3,M=Rz(4));s.box('verm',(3,12.8,14.1),(2.2,2.8,.4),.2,M=Rz(4))
    h=out*17
    if out>.06:
        s.grp();s.ell('octr',(1,24+h,0),(8.6+puff*2,8.4+puff*1.4,8.2+puff*2));s.cap('octr',(0,20,0),(1,24+h,0),7,7.4,k=2);eyeb(s,(6.4,25+h,4.6),2.1,(1,.1,.6),'eye');eyeb(s,(6.4,25+h,-4.2),2.1,(1,.1,-.2),'eye');s.grp();s.cap('octr',(8,20.6+h,0),(12.6+puff*2,19.8+h,0),2.2,1.7+puff);s.cyl('void',(13.8+puff*2,19.6+h,0),1.1,.5,.1,M=Rz(85))
        for z,k in((9,1),(-9,.8)): s.grp();q=np.array([0,26.,z*.9]);[(s.cap('octr',q,q+[1.4*k,-(2.8),z*.10+math.sin(t*6.28+j)*.5],2.3-.35*j,2.0-.35*j),None) for j in range(1)];s.cap('octr',q,q+[2,-6,z*.32],2.2,1.0)
    s.push(T(0,26.6+h*1.0+(8.4 if out>.06 else 0)+lid,0)@Rz(3*sn(t*2)+lid*2+out*9));s.grp();s.cone('ong',(0,.6,0),11.4,9.4,1.3);s.sph('ong',(0,3,0),2.1,k=.6);s.pop();return s
def snip(t=0,rec=0,an=0,chg=0):
    s=Sc();b=.5*sn(t);s.push(T(-rec*3,b,0))
    s.push(T(-4,14,0)@Rz(24-rec*6));s.grp()
    for i in range(6): s.ell('con',(-3-i*4.6,i*1.5,0),(9.4-i*1.35,9.4-i*1.35,9.4-i*1.35),k=1.2,pat=1,m2='conp',pp=(3.4,0,.24))
    for i in range(5): a=i*1.256;s.grp();s.cone('con',(-2+math.cos(a)*0,math.sin(a)*8.6,math.cos(a)*8.6),1.5,.2,3.2,M=Rx(90-math.degrees(a)))
    s.grp();s.ell('conp',(6,-3,0),(5.4,6.6,6));s.pop()
    s.grp();s.ell('crab',(5,7,0),(6.4,4,6));s.push(T(8,13,3)@Rz(an));s.grp();s.cyl('iron',(0,0,0),3.4,4.4,.6,M=Rz(90));s.cyl('steel',(11,0,0),2.0,9,.4,M=Rz(90));s.tor('brass',(4.6,0,0),3.0,.7,M=Ry(90));s.tor('brass',(19,0,0),2.3,.7,M=Ry(90));s.grp();s.sph('redl',(2,3.8,0),1.3)
    if chg: s.grp();s.sph('glow',(22.5,0,0),1+chg*2.2)
    s.pop()
    for z in(-3.2,3.2): s.grp();s.cap('crab',(7,9,z),(10,16+z*.3,z*1.6),1.0,.8);eyeb(s,(10.2,17+z*.3,z*1.6),1.7,(1,0,.4))
    for z in(-1,1):
        for i in range(3): x=8-i*5;s.grp();s.cap('crab',(x,6,z*5),(x+1,9.5,z*9.5),1.5,1.2);s.cap('crabd',(x+1,9.5,z*9.5),(x+3-i*2,-b,z*12),1.2,.5)
    s.pop();return s
def cuc(t=0,mv=0,up=0,sq=0):
    s=Sc();s.grp();n=7;pr=None
    for i in range(n):
        k=i/(n-1);w=(sn(t-k*.55) if mv else .25*sn(t-k*.4));x=(k-.5)*(33-sq*9+(2.6*cs(t) if mv else 0));y=6.6+max(0,w)*(3.4 if mv else .8)+up*max(0,k-.35)**1.3*30;r=6.6-abs(k-.5)*4.2+sq*1.2;p=np.array([x-up*max(0,k-.4)*12,y-sq*1.2,0])
        if pr is not None: s.cap('cu',pr[0],p,pr[1],r,k=1.6,no=.6,nf=.2,pat=3,m2=-60,pp=(4,.25))
        pr=(p,r)
        for z in(-1,1): s.grp();s.cone('cur',tuple(p+[0,r*.62,z*r*.62]),1.5,.2,2.4,M=Rx(z*42));s.grp()
    h=pr[0];s.grp();s.sph('cur',h+[3.4,.2,0],3.0)
    for i in range(6): a=i*1.047;s.grp();s.cap('cur',h+[5,.2+math.sin(a)*2,math.cos(a)*2],h+[9+.8*sn(t+i*.2),.2+math.sin(a)*5,math.cos(a)*5],.9,.4)
    return s
def turt(t=0,mv=0,hd=0,tuck=0,jaw=0):
    s=Sc();b=(cs(2*t)*.7 if mv else .5*sn(t))-tuck*5;s.push(T(0,b,0));s.grp();s.ell('shl',(-3,17,0),(22,12.5,17),pat=3,m2=-60,pp=(7.4,.3),no=.4,nf=.14);s.ell('shl',(-3,8,0),(23,14,18),sub=True);s.grp();s.tor('trt',(-3,12.4,0),19.6,2.0,M=Rx(90)@Rx(0));s.grp();s.ell('rag',(-3,10.6,0),(19,3.4,15))
    for x,z,r in((-12,7,2.6),(-7,11,1.9),(4,10,2.2)): s.grp();s.cone('bone',(x,17+7*(1-(x/22)**2)-abs(z)*.32,z),r,r*.5,2,M=Rx(28))
    if tuck<.6:
        q=np.array([15,12,0.]);h=q+np.array([8+hd*9,4-hd*3+.6*sn(t),0]);s.grp();s.cap('trt',q,h,3.8,3.4);s.grp();s.ell('trt',h+[3,1,0],(6,4.4,4.2),pat=3,m2=-60,pp=(2.6,.3));s.grp();s.push(T(*(h+[4,-1.6,0]))@Rz(-jaw*30));s.ell('rag',(1.6,-.6,0),(4.4,1.6,3.4));s.pop();eyeb(s,h+[5.6,2.4,3.0],1.6,(.4,0,1))
        for x,z,p in((9,1,0),(9,-1,.5),(-14,1,.5),(-14,-1,0)): gx,gy,_=gait(t+p,6,3.4,.64) if mv else(0,0,0);s.grp();s.cap('trt',(x,11,z*13),(x+3+gx*.6,6+gy*.6,z*17),3.4,3.0);s.cap('trt',(x+3+gx*.6,6+gy*.6,z*17),(x+4+gx,1.6+gy-b,z*17.6),3.0,2.6)
    s.pop();return s
def eelg(up=1,t=0,lean=0,jaw=0):
    s=Sc();q=np.array([0,-6.,0]);A=90.;n=11;L=58*up;s.grp()
    for i in range(n):
        k=i/n;A=90+math.sin(t*6.283-k*4)*11*(k+.2)-lean*k*k*92;u=np.array([math.cos(math.radians(A)),math.sin(math.radians(A)),0]);e=q+u*L/n;s.cap('eel' if 0 else 'gel',q,e,4.6-k*.7,4.5-k*.7,k=.8,pat=1,m2='urt',pp=(5,0,.24));q=e
    s.push(T(*q)@Rz(A-lean*18));s.grp();s.ell('gel',(3,0,0),(7,4.6,4.4));s.grp();s.push(T(2,-1.6,0)@Rz(-jaw*36));s.ell('gel',(3.4,-1,0),(6,2.0,3.6));s.pop()
    if jaw>.2:
        for z in(-2,0,2): s.grp();s.cone('tooth',(8.6-abs(z)*.4,-1.2,z),.8,.1,1.6,M=Rx(180))
    eyeb(s,(4.6,2.4,2.8),2.0,(.4,.1,1),'jeli');s.pop();return s
# ── 중간 보스 ──
def bro(p,hat):
    s=goby(*p);b=sn(p[0])*.7*(1-(p[6] if len(p)>6 else 0))-p[1]*3;s.push(T(0,13+b,0)@Rz(p[3]))
    if hat==0: s.push(T(6,14.6,0)@Rz(-9));s.grp();s.cyl('mcl',(0,1.4,0),5.6,1.8,.6);s.ell('mcl',(-.4,3.6,0),(6.6,2.8,6.6),k=1);s.grp();s.ply('ink',[(3,1.2),(10,-.6),(10,-1.5),(3,-.2)],4,r=.4);s.grp();s.sph('brass',(5.6,3,0),1.2);s.pop()
    else: s.push(T(6,14.4,0)@Rz(-7));s.grp();s.tor('verm',(0,1,0),5.0,1.5,M=Rx(90));s.ell('verm',(-.4,2.4,0),(5.2,3.0,5.2),k=.6);s.grp();s.sph('mcl',(-1,6,0),1.7);s.pop()
    s.pop();return s
SB=dict(leg=23,tor=21,sh=9.4,hip=4.6,arm=11.5,nk=7,ank=3)
def bigman(q,w='cleav'):
    """냉동 장정 만복: 얼어붙은 참치 머리, 고무 앞치마, 문짝만 한 칼"""
    J=body(q,SB);s=Sc();u=J['up'];f=np.array([u[1],-u[0],0]);nk=J['neck'];pel=J['pel'];Z=np.array([0,0,1.])
    for hp,kn,an,fa in((J['pL'],J['kL'],J['aL'],J['fa'][1]),(J['pR'],J['kR'],J['aR'],J['fa'][0])): s.grp();s.cap('nvy_' if 0 else 'trs',hp,kn,5.6,4.6);s.cap('trs',kn,an+[0,4,0],4.6,4.2,k=1);s.grp();s.push(T(*an)@Rz(fa));s.cone('orange',(0,5,0),4.2,5,5.4);s.cap('orange',(0,-.6,0),(6,-1.4,0),3.8,2.8,k=1);s.box('ink',(2.6,-3.4,0),(6.6,.8,3.6),.4);s.pop()
    s.grp();s.cap('rag',J['sL'],J['eL'],5.2,4.2);s.cap('tunh',J['eL'],J['hL'],4.2,4.4);s.grp();s.sph('tunh',J['hL'],4.6)
    s.grp();s.cap('rag',nk-u*5,pel+u*3,11,11.4,no=.5,nf=.12);s.ell('rag',pel+u*7+f*2.4,(13,12,12.4),k=5);s.grp();s.push(along(pel-u*9+f*10.6,nk-u*5+f*9.6,f));s.box('ice',(0,12,0),(8.4,14,1),.8,no=.5,nf=.2);s.box('mcl',(0,20,1),(8.4,1,.6),.3);s.pop();s.grp();s.push(along(pel+u*3,pel+u*5,Z));s.cyl('btl',(0,0,0),13.4,1.5,.3);s.pop()
    s.push(T(*J['head'])@Rz(J['ha']));s.grp();j=q.get('jaw',.2);s.ell('tunh',(4,3,0),(15,9.6,8.4),no=.3,nf=.14);s.ell('silv',(5,-1,0),(13.6,6.2,7.4),k=2);s.grp();s.push(T(8,-3,0)@Rz(-j*28));s.ell('silv',(4,-1,0),(7.6,2.6,5));s.pop();s.grp();s.ply('tunh',[(-8,9),(-15,19),(-13,8),(-17,2),(-9,3)],1.4,r=.4);eyeb(s,(10,5,6.6),2.8,(.3,.1,1),'jeli')
    for x,z,l in((-4,3,6),(1,-3,7.6),(5,4,5),(9,0,4)): s.grp();s.cone('ice',(x,11.6+l*.4,z),1.7,.1,l*.7,M=Rz(6-x))
    s.pop();s.grp();s.cap('rag',J['sR'],J['eR'],5.8,4.6);s.cap('tunh',J['eR'],J['hR'],4.6,4.8);s.grp();s.sph('tunh',J['hR'],5.0)
    s.push(T(*J['hR'])@Rz(J['wa']));s.grp();s.cyl('btl',(0,-1,0),1.8,8,.5,pat=9,m2='mcl',pp=(3,0,.5));s.cyl('brass',(0,7.6,0),2.4,.9,.3);s.grp();s.ply('steel',[(-3,9),(3,9),(13,12),(14,37),(-3,40)],1.3,r=.6,pat=7,m2=-1,pp=(11,));s.grp();s.cyl('ink',(1.6,35,0),1.9,1.6,.2,M=Rx(90));s.pop();return s
def kite(t=0,ch=0,rot=0,st=0):
    s=ray(t,ch,rot);s.push(T(0,20,0)@Rz(rot)@Rx(18));w=sn(t);s.grp();s.box('kpap',(0,4.4,0),(9,.4,9),.2,pat=9,m2='verm',pp=(9,0,.3));s.grp();s.tor('verm',(0,5.0,0),4.2,1.2,M=Rx(90));s.grp();s.cap('wood',(-9,4.8,-9),(9,4.8,9),.5);s.cap('wood',(-9,4.8,9),(9,4.8,-9),.5)
    for z in(-20,20):
        q=np.array([-6,2+w*4+3*0,z*.98]);s.grp()
        for k in range(8): n=q+np.array([-4.2,sn(t-.11*k)*1.8-st*2.4,0]);s.cap(['verm','yel','cyan'][k%3],q,n,1.3,1.3);q=n
    s.pop();return s
def many(q):
    """바늘 묶음 '하나만더': 한 사람 몫이 아닌 팔"""
    s=hooker(q);J=body(q,SW);sh=J['chest'];q2=q.get('ex',(0,0))
    for i,(z,a0) in enumerate(((3,q2[0]),(-3,q2[1]))):
        a=math.radians(150+i*26+a0);e=sh+np.array([math.cos(a)*10,math.sin(a)*10+3,z]);h=e+np.array([math.cos(a-1.1)*11,math.sin(a-1.1)*11,z*.6]);s.grp();s.rope('wire',sh,e,1.3,1.1,amp=.25,tw=1.5);s.rope('wire',e,h,1.1,1.0,amp=.25,tw=1.5);s.sph('brass',e,1.4);s.grp();s.push(T(*h)@Rz(math.degrees(a)-150));s.cap('steel',(0,-1,0),(0,13,0),1,1);s.arc('steel',(4.5,13,0),4.5,1.05,1.571,.7);s.cone('steel',(9,10.5,0),1.3,.1,3.2,M=Rz(6));s.pop()
    p=J['neck'];
    for i in range(5): s.grp();a=.9+i*.42;s.cap(['verm','yel','cyan','orange','mcl'][i],p+np.array([-math.cos(a)*4,1+math.sin(a)*3,(i-2)*1.6]),p+np.array([-math.cos(a)*10-3,4+math.sin(a)*8,(i-2)*3]),1.7,.5)
    return s
def mk2():
    M={};R=range
    M['urch']=dict(yaw=20,W=70,H=64,ox=35,oy=54,a=dict(idle=[urch(i/10) for i in R(10)],walk=[urch(0,-i*30) for i in R(12)],tell=[urch(i/6,0,(1,.7,.45,.5,.4,.45)[i]) for i in R(6)],roll=[urch(0,-i*30,1.15) for i in R(12)],dizzy=[urch(i/8,0,.55,1) for i in R(8)],hurt=[urch(.2,28,.8,1),urch(.4,-14,.9,1),urch(.6,6,1),urch(.8,0,1)]))
    M['flyf']=dict(yaw=26,W=70,H=60,ox=35,oy=40,a=dict(fly=[flyf(0,18+34*sn(i/6)) for i in R(6)],hurt=[flyf(0,60),flyf(0,40)]))
    M['pot']=dict(yaw=24,W=70,H=84,ox=33,oy=74,a=dict(idle=[pot(i/10,0,0,1.4*max(0,sn(2*i/10))) for i in R(10)],tell=[pot(*p) for p in keys((0,.0,0,1),(3,(0,1.12,0,0),'o'),(1,(0,1,.2,0)),(2,(0,1.02,1,0)))],spit=[pot(*p) for p in keys((0,.9,1.1,0),(1,(0,1.06,-.2,3),'o'),(4,(0,1,0,0)))],sit=[pot(i/10,1+.03*sn(i/10)) for i in R(10)],duck=[pot(*p) for p in keys((0,1,0,0),(3,(0,0,0,0),'i'),(1,(0,0,0,2.4)),(1,(0,0,0,0)))],hurt=[pot(.1,.5,0,5),pot(.3,.3,0,3),pot(.5,.1,0,1),pot(.7,0,0,0)]))
    M['snip']=dict(yaw=30,W=100,H=72,ox=52,oy=58,a=dict(idle=[snip(i/12) for i in R(12)],tell=[snip(i/8,-.3*(i>1),0,i/7) for i in R(8)],shoot=[snip(*p) for p in keys((0,2.4,14,0),(1,(0,1.8,10,0)),(5,(0,0,0,0)))],hurt=[snip(.1,1.6,20),snip(.3,.8,-8),snip(.6,.2,3),snip(.9,0,0)]))
    M['cuc']=dict(yaw=24,W=76,H=64,ox=38,oy=54,a=dict(idle=[cuc(i/12) for i in R(12)],walk=[cuc(i/14,1) for i in R(14)],tell=[cuc(*p) for p in keys((0,0,0,.3),(3,(0,0,1.1,0),'o'),(3,(.2,0,1,.3)))],spit=[cuc(*p) for p in keys((0,0,.7,-.4),(1,(0,0,.2,-.6),'o'),(2,(0,0,0,.8)),(3,(0,0,0,0)))],hurt=[cuc(*p) for p in keys((.1,0,.1,1.3),(2,(.3,0,0,-.4)),(3,(.6,0,0,0)))]))
    M['cucs']={**M['cuc'],'sc':1.55}
    M['turt']=dict(yaw=30,W=100,H=66,ox=50,oy=54,a=dict(idle=[turt(i/12) for i in R(12)],walk=[turt(i/16,1) for i in R(16)],tell=[turt(*p) for p in keys((0,0,0,0,0),(4,(0,0,-.55,0,.9),'o'),(2,(.1,0,-.5,0,1)))],bite=[turt(*p) for p in keys((0,0,.7,0,1),(1,(0,0,1.15,0,0),'o'),(2,(0,0,1,0,0)),(4,(0,0,0,0,0)))],hurt=[turt(*p) for p in keys((0,0,0,.7,0),(3,(0,0,0,1,0)),(4,(0,0,0,.65,0)))]))
    M['eelg']=dict(yaw=24,W=90,H=90,ox=36,oy=78,a=dict(up=[eelg(v,.1*i) for i,v in enumerate((.12,.45,.95,1.12,.98,1))],idle=[eelg(1,i/12) for i in R(12)],tell=[eelg(*p) for p in keys((1,0,0,0),(3,(1,0,-.5,.7),'o'),(2,(1.02,.05,-.44,.9)))],bite=[eelg(*p) for p in keys((1.05,0,.6,1),(1,(1.1,0,1.25,.1),'o'),(2,(1.05,0,1.1,0)),(4,(1,0,0,0)))],hurt=[eelg(*p) for p in keys((.9,.2,-.6,.8),(2,(.8,.5,.3,.2)),(3,(1,.9,0,0)))]))
    g0=(0,0,0,0,0,0);T_=(0,1.35,.35,9,0,0)
    for h,nm in((0,'m1a'),(1,'m1b')):
        B=lambda *k:[bro(p,h) for p in keys(*k)]
        M[nm]=dict(yaw=34,W=150,H=130,ox=72,oy=108,sc=.52,bs=nm,a=dict(idle=[bro((i/12,0,0,0,0,0),h) for i in R(12)],walk=[bro((i/12,0,.05,1.5*cs(2*i/12),0,0,1),h) for i in R(12)],tell=B((0,.4,.1,2,0,0),(3,(0,1.7,.45,13,0,0),'o'),(1,T_),(1,(0,1.35,.4,10.4,0,0)),(1,T_)),leap=B((.2,-.6,.7,24,1,30),(2,(.3,-.2,1,12,1,44)),(3,(.45,0,1,-6,1,34)),(4,(.6,.2,.85,-20,1,16))),land=B((0,2.0,.2,-6,0,0),(1,(0,1.8,.05,-3,0,0)),(4,(0,-.35,0,2,0,0)),(2,g0)),
          bite=B((0,.6,1,2,0,30),(1,(0,-.3,1.05,0,0,40),'o'),(1,(0,.5,0,-7,0,34)),(2,(0,.7,.02,-6,0,26)),(5,(0,-.2,.05,3,0,4)),(2,g0)),spit=B((0,.8,.0,14,0,0),(1,(0,-.2,1.1,-2,0,10),'o'),(3,(0,0,.9,0,0,4)),(3,g0)),roar=B(g0,(2,(0,1.2,0,-6,0,0)),(2,(0,-.4,1.15,18,0,16),'o'),(1,(0,-.4,1.05,17,0,16)),(1,(0,-.4,1.15,18,0,16))),tug=[bro((i/12,.9+.2*sn(3*i/12),.55+.2*sn(2*i/12),-5+3*sn(i/12),0,14+6*sn(2*i/12)),h) for i in R(12)],tugh=[bro((2*i/12,.2+.3*sn(2*i/12),.9+.15*sn(3*i/12),17+5*cs(2*i/12),0,-10+8*sn(2*i/12),1),h) for i in R(12)],tugd=[bro((i/12,1.5+.2*sn(3*i/12),.3+.25*sn(3*i/12),-16+3*sn(2*i/12),0,34+6*sn(3*i/12)),h) for i in R(12)],tugw=B((0,1.6,.4,-16,0,34),(3,(.2,-.4,1.2,10,1,40),'o'),(3,(.4,-.5,1.1,42,1,24)),(4,(.7,-.3,1,66,1,30))),stun=[bro((i/10,1.7+.12*sn(i/10),.5+.1*sn(i/10),-6+2*sn(i/10),0,0),h) for i in R(10)]))
    F=dict(fr=(11,0,0),fl=(-10,0,0));Q=lambda **k:P(**{**F,'jaw':.2,**k});V=lambda v:[bigman(q) for q in lag(v)]
    def mi(t): c=sn(t-.13);return Q(py=-3+1.0*sn(t),lean=8-1.6*c,tw=2*c,hr=(9,-15+1.0*c,5),wa=-140+3*sn(t-.2),hl=(8,-15+.8*c,-2),ht=2*sn(t-.24),jaw=.2+.15*max(0,sn(t)))
    def mw(t): return P(py=-3.4+1.5*cs(2*(t-.3)),lean=11+2*cs(2*t),tw=9*cs(t),fr=gait(t,13,5,.6,24),fl=gait(t+.5,13,5,.6,24),hr=(8-3*cs(t),-15,5),wa=-140+6*cs(2*t),hl=(7+6*cs(t),-14,-2),jaw=.25)
    I=mi(0);u1=Q(py=-3,lean=-14,tw=-24,hr=(-6,17,5),wa=24,hl=(4,15,2),jaw=.9);u2=Q(py=-10,px=4,lean=36,tw=18,hr=(19,-10,5),wa=-108,hl=(15,-9,2),jaw=.6);u3={**u2,'py':-11.4,'lean':39,'wa':-114}
    w1=Q(py=-7,lean=6,tw=-58,hr=(-17,-2,5),wa=96,hl=(15,-3,-2),jaw=.8);w2=Q(py=-7,px=5,lean=18,tw=30,hr=(20,-3,5),wa=-92,hl=(-10,-4,-4),jaw=1);w3=Q(py=-6,px=5,lean=12,tw=58,hr=(8,-4,-6),wa=-150,hl=(-14,-5,-4),jaw=.6)
    k1=Q(py=-2,lean=-10,fr=(9,16,16),hr=(6,-8,5),wa=-140,hl=(-6,-4,-4),jaw=.5);k2=Q(py=-8,lean=20,fr=(14,0,0),hr=(9,-13,5),wa=-140,hl=(8,-12,-2),jaw=1)
    sd=lambda t:Q(py=-13+.8*sn(t),lean=30+2*sn(t),ht=16+3*sn(t-.2),hr=(12,-16,5),wa=-150,hl=(8,-17,-2),fl=(-12,0,-40),jaw=.6+.15*sn(t))
    M['m2']=dict(yaw=30,W=210,H=170,ox=92,oy=130,bs='m2',a=dict(idle=[bigman(mi(i/14)) for i in R(14)],walk=[bigman(mw(i/16)) for i in R(16)],tell=V(keys(mix(I,u1,.3),(4,{**u1,'lean':-18,'wa':34},'o'),(1,u1),(1,{**u1,'wa':27}),(1,u1))),chop=V(keys(mix(u1,u2,.55),(1,u2,'l'),(1,u3,'o'),(1,u2),(3,u3),(6,I))),tellw=V(keys(mix(I,w1,.3),(4,{**w1,'tw':-66},'o'),(1,w1),(1,{**w1,'wa':99}),(1,w1))),sweep=V(keys(mix(w1,w2,.5),(1,w2,'l'),(1,w3,'o'),(3,{**w3,'tw':62}),(6,I))),stomp=V(keys(mix(I,k1,.4),(4,k1,'o'),(1,k2,'i'),(2,{**k2,'py':-9.5}),(5,I))),roar=V(keys(I,(3,Q(py=-6,lean=22,hr=(6,-16,5),hl=(6,-16,-3),wa=-140)),(2,Q(py=0,lean=-18,hr=(-4,-10,6),hl=(-6,-8,-5),wa=-170,jaw=1.3,ht=-14),'o'),(1,Q(py=0,lean=-16,hr=(-4,-10,6),hl=(-6,-8,-5),wa=-170,jaw=1.2,ht=-13)),(1,Q(py=0,lean=-18,hr=(-4,-10,6),hl=(-6,-8,-5),wa=-170,jaw=1.3,ht=-14)))),stun=[bigman(sd(i/10)) for i in R(10)],tug=V([Q(py=-7+.6*sn(3*i/12),lean=-13-2*sn(i/12)-.7*sn(3*i/12),tw=-12,fr=(15,0,10),fl=(-10,0,0),hr=(15,-3+.8*sn(3*i/12),5),wa=-150+3*sn(3*i/12),hl=(16,1+.8*sn(3*i/12),-1),ht=-6,jaw=.7+.25*sn(3*i/12)) for i in R(12)]),tugh=V([Q(py=-5+1.6*cs(2*i/14),lean=-25-4*cs(2*i/14),tw=-22,fr=(gait(-i/14,8,5,.6,8)[0]+5,gait(-i/14,8,5,.6,8)[1],8),fl=(gait(-i/14+.5,8,5,.6,8)[0]-4,gait(-i/14+.5,8,5,.6,8)[1],0),hr=(10,2,5),wa=-160,hl=(11,6,-1),ht=-12,jaw=1.1+.2*sn(3*i/14)) for i in R(14)]),tugd=V([Q(py=-10+.8*sn(3*i/12),px=3,lean=33+3*sn(2*i/12),tw=12,fr=(13,0,0),fl=(-16,0,-44),hr=(18,2+1.4*sn(3*i/12),5),wa=-120,hl=(18,-1+1.4*sn(3*i/12),-2),ht=-10,jaw=.9+.3*sn(3*i/12)) for i in R(12)]),tugw=V(keys(Q(py=-9,lean=32,fl=(-15,0,-44),hr=(18,4,5),wa=-120,hl=(18,2,-2),jaw=1),(3,Q(rot=-10,py=2,lean=4,fr=(8,8,-20),fl=(-10,6,-50),hr=(12,16,5),wa=-60,hl=(10,16,-3),jaw=1.4),'o'),(4,Q(rot=36,py=2,lean=-20,fr=(16,10,0),fl=(2,8,-30),hr=(-4,18,6),wa=20,hl=(-10,14,-5),jaw=1.4)),(3,Q(rot=54,py=0,lean=-22,fr=(17,9,8),fl=(6,12,-20),hr=(-10,14,6),wa=40,hl=(-14,8,-5),jaw=1.2))))))
    M['m3']=dict(yaw=38,W=250,H=190,ox=124,oy=112,sc=.44,bs='m3',a=dict(idle=[kite(i/16,0,3*cs(i/16)) for i in R(16)],tell=[kite(*p) for p in keys((0,.1,0,0),(4,(.14,.9,15,0),'o'),(1,(.12,.8,13,0)),(1,(.13,1.1,15,0)))],shoot=[kite(*p) for p in keys((.3,.2,-15,0),(1,(.34,0,-19,0),'o'),(5,(.72,0,2,0)))],dive=[kite(*p) for p in keys((.2,0,10,0),(3,(.55,0,-36,1),'o'))]+[kite(.55+.02*(i%2),0,-36+i%2,1) for i in R(3)],stun=[kite(.5+.1*sn(i/8),0,16+3*sn(i/8),1.4) for i in R(8)],tug=[kite(3*i/12,.2+.15*sn(2*i/12),12+7*sn(i/12)+2*sn(4*i/12),.6+.4*sn(2*i/12)) for i in R(12)],tugh=[kite(2*i/12,.9+.2*sn(2*i/12),34+8*sn(2*i/12),-.4) for i in R(12)],tugd=[kite(4*i/12,0,-22+7*sn(2*i/12)+3*sn(5*i/12),1.6) for i in R(12)],tugw=[kite(*p) for p in keys((.2,0,-22,1.6),(3,(.5,.6,10,0),'o'),(4,(.9,.2,70,1.4)),(4,(1.3,0,120,2)))]))
    Fh=dict(fr=(7,0,0),fl=(-7,0,0));H_=lambda **k:P(**{**Fh,'wl':-60,'ex':(0,0),**k})
    def exm(v):
        o=[]
        for i,q in enumerate(v): o.append({**q,'ex':q.get('ex',(0,0))})
        return [many(q) for q in lag(o)]
    def h5(t): c=sn(t-.14);return H_(py=-3+.8*sn(t),lean=14-1.4*c,hr=(7,-9+.8*c,3),wa=-70+3*sn(t-.2),hl=(8,-8+.7*c,-2),wl=-60+4*sn(t-.27),ht=4*sn(t-.25),ex=(8*sn(t-.1),8*sn(t-.35)))
    J0=h5(0);w0=H_(py=-8,lean=24,hr=(-12,5,4),wa=60,hl=(-10,7,-3),wl=70,ex=(-46,-52));a1=H_(py=-5,px=4,lean=26,hr=(15,2,4),wa=-80,hl=(-4,2,-3),wl=20,tw=20,ex=(-90,-60));a2=H_(py=-6,px=6,lean=34,hr=(9,-12,4),wa=-150,hl=(14,4,-2),wl=-70,tw=-10,ex=(-150,-120));a3=H_(py=-6.4,px=6,lean=33,hr=(3,-13,4),wa=-172,hl=(9,-12,-2),wl=-156,ex=(-176,-170))
    p0=H_(lean=30,hr=(9,8,4),wa=-20,hl=(8,9,-3),wl=-14,fr=(3,8,-30),fl=(-8,9,-60),ex=(-40,-40));p1=H_(lean=40,hr=(13,-4,4),wa=-110,hl=(12,-3,-3),wl=-104,fr=(2,8,-30),fl=(-9,9,-60),ex=(-140,-140));ld=H_(py=-11,lean=34,hr=(12,-9,4),wa=-140,hl=(10,-9,-3),wl=-134,fr=(8,0,0),fl=(-8,0,-20),ex=(-150,-150));op=H_(py=-1,lean=-10,hr=(-4,10,5),wa=40,hl=(-6,9,-4),wl=60,ht=-16,ex=(-20,10))
    M['m5']=dict(yaw=30,W=210,H=170,ox=96,oy=134,sc=.68,bs='m5',a=dict(idle=[many(h5(i/14)) for i in R(14)],run=[many({**hw(i/16),'ex':(10*sn(2*i/16),10*cs(2*i/16))}) for i in R(16)],tell=exm(keys(mix(J0,w0,.3),(3,{**w0,'lean':28,'wa':72,'wl':82},'o'),(1,w0),(1,{**w0,'wa':64}),(1,w0))),slash=exm(keys(mix(w0,a1,.55),(1,a1,'l'),(1,a2,'o'),(2,a3,'o'),(2,{**a3,'py':-5.6}),(6,J0))),leap=exm(keys(mix(w0,p0,.6),(4,p0),(2,p1,'i'),(1,p1))),land=exm(keys(ld,(1,{**ld,'py':-12}),(6,J0))),spin=[many(P(rot=-30*i,cb=40,lean=20,py=0,hr=(13,3,4),wa=-85,hl=(-9,6,-3),wl=60,fr=(5,9,-30),fl=(-3,10,-50),ex=(-90,20))) for i in R(12)],roar=exm(keys(J0,(3,op,'o'),(1,{**op,'lean':-12}),(1,op))),tug=exm([H_(py=-6+.6*sn(3*i/12),lean=-10-2*sn(i/12)-.8*sn(3*i/12),fr=(11,0,10),fl=(-7,0,0),hr=(11,1+.8*sn(3*i/12),4),wa=-90,hl=(10,-1+.8*sn(3*i/12),-2),wl=-96,ht=-4,ex=(-150+12*sn(2*i/12),-128+12*sn(2*i/12+.3))) for i in R(12)]),tugh=exm([H_(py=-4+1.4*cs(2*i/14),lean=-24-4*cs(2*i/14),fr=(gait(-i/14,7,4,.6,8)[0]+4,gait(-i/14,7,4,.6,8)[1],6),fl=(gait(-i/14+.5,7,4,.6,8)[0]-2,gait(-i/14+.5,7,4,.6,8)[1],0),hr=(7,5,4),wa=-50,hl=(6,7,-3),wl=-30,ht=-12,ex=(20+40*sn(2*i/14),-30+40*sn(2*i/14+.4))) for i in R(14)]),tugd=exm([H_(py=-9+.7*sn(3*i/12),lean=32+3*sn(2*i/12),fr=(8,0,0),fl=(-13,0,-46),hr=(14,3+sn(3*i/12),4),wa=-100,hl=(13,1+sn(3*i/12),-3),wl=-110,ht=-8,ex=(-170+16*sn(3*i/12),-160+16*sn(3*i/12+.4))) for i in R(12)]),tugw=exm(keys(H_(py=-9,lean=30,fl=(-12,0,-46),hr=(14,4,4),hl=(13,2,-3),ex=(-170,-160)),(3,H_(rot=-12,py=1,lean=4,fr=(3,6,-30),fl=(-7,5,-60),hr=(9,12,4),hl=(6,12,-3),ex=(-60,-20)),'o'),(4,H_(rot=40,py=1,lean=-22,fr=(12,9,-10),fl=(4,7,-40),hr=(-4,12,4),hl=(-10,9,-3),wa=40,wl=60,ex=(40,80))),(3,H_(rot=66,py=0,lean=-26,fr=(13,8,0),fl=(6,10,-30),hr=(-9,8,4),hl=(-12,4,-3),wa=60,wl=80,ex=(70,120))))),stun=[many(H_(py=-13+.6*sn(i/10),lean=30+2*sn(i/10),hr=(6,-13,4),wa=-110,hl=(5,-13,-3),wl=-110,ht=22+3*sn(i/10-.2),fl=(-9,0,-50),ex=(-120+5*sn(i/10),-100))) for i in R(10)]))
    return M
if __name__=='__main__':
    import time;t0=time.time();only=sys.argv[1:];AT={};pv=[]
    for n,m in mk2().items():
        k=m.get('bs','mob2')
        if only and k not in only: continue
        A=AT.setdefault(k,Atlas(2048));W,H,ox,oy=m['W'],m['H'],m['ox'],m['oy'];pre='' if k!='mob2' else n+'_'
        th=m['a'].get('idle',m['a'].get('fly'))[0]
        if n not in('flyf','pot','eelg','m3','urch'):
            for yw in(56,80): rgb,nm=shade(raw(th,W,H,ox,oy,m.get('sc',1),yw,7));A.add(pre+'turn',rgb,nm,ox,oy)
        for an,fs in m['a'].items():
            for i,s in enumerate(fs):
                rgb,nm=shade(raw(s,W,H,ox,oy,m.get('sc',1),m['yaw'],7,2 if k!='mob2' else 3,far=300,smax=60));A.add(pre+an,rgb,nm,ox,oy)
                if i==min(2,len(fs)-1): pv.append(rgb)
    for k,A in AT.items(): print(k,A.save('out/'+k),len(A.fr),round(time.time()-t0),flush=True)
    H=max(x.shape[0] for x in pv);W=max(x.shape[1] for x in pv);sheet([np.pad(x,((H-x.shape[0],0),(0,W-x.shape[1]),(0,0))) for x in pv],1,9).save('out/mobs2.png')
