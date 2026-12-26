from mobs import *
import sys
for a in [('oct','#2a0c24','#64203c','#a83c4c','#e07060','#ffb498'),('octd','#18081c','#401630','#742a42','#a84c54'),('suck','#8c5a70','#cc9c98','#f4d8c4','#fffaf0'),('vest','#0a1420','#14283a','#244a5e','#4c8090'),('eel','#0a1020','#16283c','#28485c','#4c7c88','#90bcb4'),('eely','#6a4a10','#b88820','#f0c840','#fff098'),('train','#3a4454','#6c7c8c','#a8b8bc','#e0e8dc','#ffffff'),('suit','#05060c','#0c101a','#182030','#2c3c50','#5c7884'),('mcl','#5c6484','#9ca8b8','#dce4e0','#ffffff'),('taew','#7a2a10','#c85420','#f88c30','#ffd078'),('bone','#4a4454','#8c8488','#ccc4b4','#f8f2de'),('giant','#0a0812','#171322','#2a2438','#443c54','#6c647c'),('gsk','#4a5468','#8492a0','#bcc8c8','#f0f4e4')]: mat(*a,shiny={'oct':.9,'eel':1.1,'suit':.9,'taew':.8,'train':.7}.get(a[0],0),rim=1.6 if a[0] in('suit','giant') else 1)
def b1(t=0,L=0,R=0,ext=0,lean=0,spin=0,lamp=1,dn=0,op=.4,mv=0):
    """등대지기: 등대를 껍데기로 멘 거대 집게. L/R 집게 들기"""
    s=Sc();b=(cs(2*(t-.28))*1.5 if mv else 1.1*sn(t))-dn;s.push(T(0,b,0));s.push(T(-22,34,-6)@Rz(13+lean)@Ry(spin))
    s.grp();s.cone('hullw',(0,40,0),25,15,52,pat=1,m2='hullr',pp=(34,4,.0),no=.5,nf=.09);s.grp();s.cyl('conc',(0,94,0),21,2.4,.8);s.tor('conc',(0,103,0),19.6,.9,M=Rx(90))
    for i in range(10): a=i*.628;s.cap('conc',(math.cos(a)*19.6,95,math.sin(a)*19.6),(math.cos(a)*19.6,103,math.sin(a)*19.6),.7)
    s.grp();s.cyl('ink',(0,106,0),11,10,.6);s.grp();s.cyl('moon' if lamp else 'glass',(0,106,0),9.6,9,.6)
    for i in range(6): a=i*1.047;s.grp();s.cap('conc',(math.cos(a)*11,95,math.sin(a)*11),(math.cos(a)*11,117,math.sin(a)*11),1.0)
    s.grp();s.cone('hullr',(0,123,0),14.5,2,7);s.cap('conc',(0,129,0),(0,144,0),1.1)
    s.grp();s.box('ink',(0,22,24),(5,10,3),1.5);s.box('glow',(0,24,26),(3,4,1.4),.4);s.box('ink',(14,58,15),(3,5,3),1,M=Ry(40));s.grp();s.tor('rope',(0,-6,0),26.4,1.8,M=Rx(90)@Rx(5));s.tor('rope',(0,-10,0),27,1.8,M=Rx(90)@Rx(-4))
    r=RS(8)
    for i in range(16): a=r.rand()*6.28;y=-10+r.rand()*26;s.grp();s.cone('bone',(math.cos(a)*(24.6-y*.1),y,math.sin(a)*(24.6-y*.1)),2.2,1.0,1.8,M=Rz(-90*math.cos(a))@Rx(90*math.sin(a)))
    s.pop()
    s.grp();s.ell('crab',(16,24,0),(21,14,20),pat=3,m2=-60,pp=(5,.25),no=.5,nf=.16);s.ell('crabd',(24,16,0),(16,9,16),k=3)
    for i in range(5): a=(i-2)*.5;s.grp();s.cone('crab',(16+20*math.cos(a),33,18*math.sin(a)),2.6,.3,3.6,M=Rz(-30))
    s.grp();s.ell('void',(34,17,2),(5,4,6))
    for z in(-1,1): s.grp();s.cap('crabd',(34,18,z*5),(38,11+sn(t*2)*1.2,z*2),2.4,1.0);s.cap('bone',(38,11,z*2),(37,6,z*1.4),1.2,.4)
    for z in(-7,7): s.grp();s.cap('crab',(28,32,z),(36,46+sn(t+z)*1.0,z*1.5),2.6,2.0);eyeb(s,(36.6,49+sn(t+z),z*1.5),4.4,(1,0,.4),'redl')
    for z in(-1,1):
        for i in range(4): gx,gy,_=gait(t+i*.5+(z>0)*.5+i*.05,14,11,.58) if mv else(0,0,0);x=22-i*13;s.grp();s.cap('crab',(x*.6+4,22,z*14),(x+3+gx*.45,38+gy*.5,z*27),4.4,3.4,no=.3,nf=.2);s.grp();s.cap('crabd',(x+3+gx*.45,38+gy*.5,z*27),(x+9+gx-i*4,gy-b,z*36),3.5,1.0)
    for z,up,m in((-1,L,'crabd'),(1,R,'crab')):
        px,py=40+ext*22*(1 if up<.5 else .3),24+up*46;s.grp();s.cap(m,(26,24,z*14),(px-6,py-2,z*22),6.2,5.4,k=0);s.push(T(px,py,z*22)@Rz(4+up*56-ext*8));k=1.0 if z>0 else .82
        s.grp();s.ell(m,(11*k,2,0),(20*k,15*k,9.5*k),pat=3,m2=-1,pp=(6,.3),no=.5,nf=.15);s.push(T(22*k,6*k,0)@Rz(op*36));s.ply(m,[(-5*k,9*k),(14*k,13*k),(33*k,5*k),(20*k,1.4*k),(-2*k,-2*k)],6*k,r=2,bul=2);
        for i in range(4): s.cone('bone',(3*k+i*6*k,.6*k,0),1.9*k,.3,1.8*k,M=Rx(180))
        s.pop();s.grp();s.push(T(22*k,0,0)@Rz(-op*20));s.ply('crabd',[(-5*k,2*k),(18*k,-1.4*k),(29*k,2*k),(20*k,-11*k),(-4*k,-12*k)],5.4*k,r=2,bul=2)
        for i in range(3): s.cone('bone',(4*k+i*6*k,.8*k,0),1.7*k,.3,1.6*k)
        s.pop();s.pop()
    s.pop();return s
def tent(s,a,ang,L,w,curl=0,m='oct',z=0,k=0,sk=1,n=9,ph=0):
    """문어 다리: 각도가 점점 말리는 사슬"""
    q=np.array(a,float);A=math.radians(ang);s.grp()
    for i in range(n):
        A+=math.radians(curl)/n*(1+i*.16);u=np.array([math.cos(A),math.sin(A),0]);e=q+u*L/n+np.array([0,0,z/n]);r1=w*(1-i/n*.86);r2=w*(1-(i+1)/n*.86);s.cap(m,q,e,r1,r2,k=1)
        if sk and i<n-1 and i>0: v=np.array([-u[1],u[0],0])*(-1 if curl>0 else 1)*-1;s.sph('suck',e+v*r2*.72+np.array([0,0,r2*.35]),r2*.42)
        q=e
    return q
def b2(t=0,sig=0,lean=0,slam=0,gav=0,puff=0,st=0,look=0):
    """경매사: 들어 올린 다리 수가 곧 다음 공격 횟수"""
    s=Sc();b=sn(t)*1.6;s.push(T(0,b*.5,0)@Rz(-lean))
    for i,(x,an,cu,z) in enumerate(((-20,205,-120,-16),(-10,235,-150,-18),(14,-55,150,-18),(22,-25,120,-16),(-24,200,-140,12),(-8,240,-120,20),(10,-60,130,20),(24,-20,150,12))): tent(s,(x*.75,15,z*.75),an+sn(t+i*.13)*5,60,7.4,cu+sn(t+i*.2)*16,'octd' if z<0 else 'oct',z*.8)
    s.grp();s.cap('oct',(0,24,0),(0,44,0),17,14.5);s.grp();s.cone('vest',(0,36,0),17.8,15.6,11,no=.3,nf=.15);s.grp();s.ply('suck',[(-4,8),(5,8),(1.4,-9)],1,p=(6,38,14.8),M=Ry(22));s.ply('verm',[(-1.6,5),(1.6,5),(2.2,-6),(0,-10),(-2.2,-6)],1.2,p=(6.6,39,16),M=Ry(22));s.grp();s.box('yel',(-7,37,16),(4.6,3.2,.8),.5,M=Ry(-16));s.box('ink',(-7,37,16.8),(2.8,.7,.5),.1,M=Ry(-16))
    P0=puff*5;s.grp();s.ell('oct',(3,62,0),(17+P0,15+P0*.6,16.5+P0),pat=3,m2=-1,pp=(6,.42));s.ell('oct',(-10,84,0),(23+P0,23+P0*.6,20+P0),k=8,pat=3,m2=-60,pp=(7,.25),no=.7,nf=.12)
    for z in(-8.6,8.6): s.grp();s.ell('octd',(14,64.5,z),(6.4,5.6,5));s.grp();s.ell('eely',(16.6,64.6,z*1.12),(4.2,4.4,3.8));s.grp();s.box('void',(20.4,64.6+look,z*1.2),(1.2,1.2,3.4),.4)
    s.grp();s.cap('octd',(19,54,0),(27,51,0),5,4.2);s.cyl('void',(30.6,50,0),3,.9,.2,M=Rz(80))
    s.grp();s.push(T(-7,104+P0,0)@Rz(9));s.cone('vest',(0,0,0),15,12,4.6);s.ell('vest',(0,4,0),(12.4,4.4,12.4),k=2);s.grp();s.ply('ink',[(6,-1),(22,-3.4),(23,-5.4),(8,-5)],11,r=1);s.grp();s.sph('brass',(13,1.6,4),2.6);s.pop()
    sigs=[(-34,118,40),(-14,102,-26),(12,78,26),(34,60,-40)]
    for i in range(4):
        x,an,cu=sigs[i];u=max(0,min(1,sig-i));u=u*u*(3-2*u);lo=(214 if i<2 else -34)+sn(t+i*.2)*6;hi_=an+sn(t*2+i*.2)*4;f_=lambda a,b:a+(b-a)*u;zz=10 if i%2 else -10
        e=tent(s,(x*f_(.6,.5),f_(40,46),f_(11,13) if i%2 else -12),f_(lo,hi_),f_(50,76),f_(6.6,7.4),f_(-70 if i<2 else 80,cu),'oct',zz)
        if u>.6: s.grp();s.sph('glow',e,3.4*(u-.6)/.4+.1)
    e=tent(s,(14,48,14),70-gav*96 if not slam else 96-slam*120,64,8.4,-30 if not slam else -10,'oct',12);s.push(T(*e)@Rz(-20-gav*90-(slam*110)));s.grp();s.cyl('btl',(0,-4,0),1.8,13,.5);s.grp();s.cyl('wood',(0,10,0),7,10,1.4,M=Rz(90),pat=1,m2='brass',pp=(20,5,.8));s.pop();s.pop();return s
def tentup(h,b=0):
    s=Sc();tent(s,(0,-14,0),90+b,h,9.5,sn(b*.02)*30+24,'oct',0,n=11);return s
def b3h(j=0,gl=1):
    """막차: 전동차 얼굴을 뒤집어쓴 전기뱀장어 머리 (길이방향 +x)"""
    s=Sc();s.grp();s.cap('eel',(-46,0,0),(6,0,0),20,21,no=.4,nf=.12,pat=3,m2=-60,pp=(6,.25));s.grp();s.push(T(4,3,0)@Rz(j*18));s.ell('eel',(17,4,0),(28,14,20),no=.4,nf=.12);s.grp();s.box('train',(16,13,0),(21,8,17),5);s.box('glass',(26,14,0),(12.4,4.4,17.4),2);s.grp();s.box('ink',(14,22.4,0),(13,2.6,8),1);s.box('glow',(27.6,20,0),(.8,2.6,7.4),.3)
    for z in(-11,11): s.grp();s.cyl('iron',(36,3,z),5.4,3,.8,M=Rz(90));s.grp();s.sph('moon' if gl else 'glass',(38.4,3,z),4.4)
    for i in range(9): a=(i-4)*.33;s.grp();s.cone('tooth',(14+28*math.cos(a),-8.6,17*math.sin(a)),2.0,.1,5+(i%2)*1.6,M=Rx(180))
    s.pop();s.grp();s.push(T(0,-6,0)@Rz(-j*30));s.ell('eely',(15,-6,0),(27,8,18));s.ell('eel',(6,-5,0),(24,8,19),k=3)
    for i in range(9): a=(i-4)*.33;s.grp();s.cone('tooth',(12+27*math.cos(a),1.4,15.6*math.sin(a)),1.8,.1,4.6+(i%2)*1.4)
    s.pop();s.grp();s.ell('void',(14,-3,0),(22,6,14))
    s.grp();s.ply('eely',[(-44,16),(-36,31),(-20,27),(-6,33),(2,20)],1.2,r=.4,pat=9,m2=-60,pp=(6,0,.3))
    for x in(-40,-28,-16): s.grp();s.sph('jeli',(x,2,19.4),2.3)
    return s
def b3b(k=0):
    s=Sc();s.grp();s.cap('eel',(-22,0,0),(22,0,0),17.6,17.6,no=.4,nf=.12,pat=3,m2=-60,pp=(6,.25));s.cap('eely',(-20,-9,0),(20,-9,0),12,12,k=2);s.grp();s.box('train',(0,8,0),(17,11,18),3,pat=14,m2='verm',pp=(0,40,-3,1.8));s.grp();s.box('glass',(-8,12,0),(5.4,4.6,18.6),.8);s.box('glass',(8,12,0),(5.4,4.6,18.6),.8);s.grp();s.box('iron',(0,20,0),(13,2,9),1);s.grp();s.ply('eely',[(-18,18),(-10,29),(4,25),(16,28),(20,17)],1.1,r=.4,pat=9,m2=-60,pp=(6,0,.3));s.grp();s.sph('jeli',(0,-5,17),2.6);s.sph('jeli',(-12,-5,17),1.8);s.sph('jeli',(12,-5,17),1.8);return s
def b3t():
    s=Sc();s.grp();s.cap('eel',(-46,0,0),(20,0,0),3,16,no=.4,nf=.12,pat=3,m2=-60,pp=(6,.25));s.grp();s.ply('eely',[(18,12),(0,24),(-30,18),(-62,0),(-34,-15),(0,-20),(16,-12)],1.3,r=.4,pat=9,m2=-60,pp=(6,0,.3));s.grp();s.sph('jeli',(-8,0,12),2.4);return s
SM=dict(leg=26,tor=16,sh=5.0,hip=2.6,arm=9.4,nk=7,ank=2.6)
def b4(q,weap=1):
    """물숨: 상군 해녀. 수경 유리만 빛나고, 등에 하늘로 이어지는 줄"""
    J=body(q,SM);s=Sc();u=J['up'];f=np.array([u[1],-u[0],0]);nk=J['neck'];pel=J['pel'];Z=np.array([0,0,1.])
    for hp,kn,an,fa,m in((J['pL'],J['kL'],J['aL'],J['fa'][1],'suit'),(J['pR'],J['kR'],J['aR'],J['fa'][0],'suit')): s.grp();s.cap(m,hp,kn,4.2,2.9);s.cap(m,kn,an,3.1,1.9,k=1);s.grp();s.tor('mcl',tuple(kn+(hp-kn)*.35),3.6,.8,M=Rx(90));s.push(T(*an)@Rz(fa));s.grp();s.ply('ink',[(-3,2),(3,2.4),(15,-1.4),(16,-2.6),(-3,-2.6)],2.4,r=.7,pat=1,m2=-1,pp=(2,0,.3));s.pop()
    s.grp();s.cap('suit',J['sL'],J['eL'],2.6,2.1);s.cap('suit',J['eL'],J['hL'],2.1,2.0);s.grp();s.sph('mcl',J['hL'],2.4)
    s.grp();s.cap('suit',nk-u*3,pel+u*4,5.2,4.4);s.cap('suit',pel+u*4,pel-u*1,4.4,5.4,k=2)
    # 흰 물소중이 겹옷과 납벨트
    sw=q.get('cb',14);s.grp();s.cap('mcl',nk-u*3.4,pel+u*6,5.7,5.2,no=.3,nf=.2);s.grp();s.push(along(pel+u*2.4,pel+u*5,Z));s.cyl('btl',(0,0,0),5.5,1.2,.3);s.pop()
    for a in(-60,-10,30,75): d=f*math.cos(math.radians(a))+Z*math.sin(math.radians(a));s.grp();s.box('iron',tuple(pel+u*2.6+d*5.6),(1.5,1.7,1.3),.4)
    for a,z,l,m in((-sw-16,-3,24,'mcl'),(-sw*.8-4,3.4,27,'mcl'),(-sw*.4,0,21,'mufd'),(8+sw*.2,3,17,'mcl')): p=pel+u*1.5+f*(-2.5 if a<0 else 2)+Z*z;d=-u*math.cos(math.radians(a))+f*math.sin(math.radians(a));s.grp();s.cap(m,p,p+d*l*.5+Z*z*.4,3.0,2.7,no=.3,nf=.2);s.cap(m,p+d*l*.5+Z*z*.4,p+d*l+Z*z*.7,2.7,.7,k=1.4)
    # 테왁(주황 부표)과 망사리
    s.grp();tp=nk-u*4-f*9.5;s.sph('taew',tuple(tp),6.6,pat=2,m2=-60,pp=(5,0,.5));s.grp();s.tor('rope',tuple(tp),6.9,.55,M=Rx(90));s.tor('rope',tuple(tp),6.9,.55);s.cap('rope',tuple(tp-u*6),tuple(tp-u*15-f*2),4.4,2.2,pat=5,m2='ink',pp=(2.4,2.4,.5))
    s.push(T(*J['head'])@Rz(J['ha']));s.grp();s.ell('mcl',(-.4,.8,0),(5.8,6.4,5.7));s.cap('mcl',(-5,-1,0),(-11-sw*.05,-5+sw*.12,1.4),2.3,.7,k=1);s.cap('mcl',(-5,-1,1),(-9-sw*.05,-8+sw*.1,2.4),2.0,.6,k=1);s.grp();s.ell('void',(2.6,-1.4,0),(3.8,4.0,4.4))
    s.grp();s.tor('brass',(4.6,.6,0),4.0,1.1,M=Ry(90));s.grp();s.ell('cyan',(4.7,.6,0),(1.3,3.7,3.7));s.grp();s.tor('ink',(0,.6,0),6.0,.75,M=Rx(90));s.pop()
    s.grp();s.cap('suit',J['sR'],J['eR'],2.9,2.3);s.cap('suit',J['eR'],J['hR'],2.3,2.1);s.grp();s.sph('mcl',J['hR'],2.6)
    if weap: s.push(T(*J['hR'])@Rz(J['wa']));s.grp();s.cyl('btl',(0,4,0),1.2,20,.4,pat=9,m2='verm',pp=(3,0,.8));s.grp();s.ply('steel',[(-1.8,24),(1.8,24),(3.2,34),(2.6,46),(0,54),(-2.2,44),(-2.6,33)],.9,r=.3,pat=7,m2=-1,pp=(.2,));s.tor('brass',(0,23,0),2.2,.8,M=Rx(90));s.grp();s.arc('iron',(0,-19,0),4,1.1,2.0,M=Rz(200));s.pop()
    return s
def b5torso(t=0,rise=0,moon=1,look=0,ln=0,pull=0):
    """낚시꾼: 산만 한 우비, 모자 아래는 빈 하늘"""
    s=Sc();b=sn(t)*2-pull*9;s.push(T(0,b,0)@T(0,-60,0)@Rz(-ln)@Rx(pull*7)@T(0,60,0));s.grp();s.cone('giant',(0,-30,0),108,34,78,no=1.0,nf=.05)
    for i in range(15): # 자락 주름
        a=(i-7)*.205;x0,z0=math.sin(a),math.cos(a);s.cap('giant',(x0*32,44,z0*26),(x0*112,-108,z0*70),6.5,13+(i%3)*2.2,k=5,no=.8,nf=.07)
    s.grp();s.ply('void',[(-5,50),(5,50),(17,-110),(-9,-110)],6,p=(0,0,44),M=Rx(-15));s.grp();s.cap('lin',(6,50,38),(19,-108,84),2.8,4.2);s.cap('lin',(-6,50,38),(-11,-108,86),2.4,3.2)
    for x in(-1,1): s.grp();s.ell('giant',(x*48,36,4),(33,19,25),M=Rz(-x*24),no=1.0,nf=.07);s.grp();s.ell('gsk',(x*50,44,6),(29,11,21),M=Rz(-x*26),no=.8,nf=.12,pat=9,m2=-60,pp=(9,0,.3))
    for i in range(9): a=(i-4)*.34;s.grp();s.cap('giant',(math.sin(a)*24,46,math.cos(a)*20+4),(math.sin(a)*37,68+abs(i-4)*1.6,math.cos(a)*30+4),9,3.4,no=.5,nf=.1)
    s.grp()
    for i in range(3): s.grp();s.tor('brass',(-9-i*1.5,30-i*24,48+i*11),3.6,1.4)
    s.grp()
    s.ell('void',(0,78,4),(24,25,20));s.grp();s.cone('giant',(0,98,0),82,26,12,th=2.4,no=.9,nf=.06);s.cone('giant',(0,116,0),28,19,14,no=.6,nf=.08);s.ell('giant',(0,129,0),(20,8,20),k=6);s.grp();s.cyl('lin',(0,107,0),28.6,3.6,1)
    if moon: s.grp();s.sph('moon',(look*7,79,25),8.6*moon)
    for i,(x,l) in enumerate(((-60,34),(-42,22),(44,28),(62,40))): s.grp();s.cap('rope',(x,88,14),(x,88-l,14),.7);s.arc('steel',(x+4,88-l,14),4,1.3,1.6,M=Rz(180));s.grp();s.ell(['verm','yel','cyan','verm'][i],(x,88-l+7,14),(2.8,4.6,2.8))
    s.pop();return s
def b5hand(cu=0,sp=.3,th=.4,rp=0):
    """왼쪽을 향한 거대한 손. cu 손가락 말기 0~1"""
    s=Sc();s.grp();s.cap('giant',(60,4,0),(28,2,0),24,18,no=1.4,nf=.08);s.cap('lin',(33,2,0),(28,2,0),18.6,18.2);s.grp();s.cap('gsk',(24,1,0),(6,0,0),12,14,no=.5,nf=.12);s.ell('gsk',(0,0,0),(15,15,10),k=5,no=.5,nf=.12)
    for i in range(4):
        y=10.5-i*7;p=np.array([-9,y,2.0]);a=180-(1.5-i)*sp*16;L=[13,15.5,14.5,11][i];s.grp()
        for k in range(3): a+=(cu+rp*sn(rp*3+i*.14))*(72 if k else 50);q=p+np.array([math.cos(math.radians(a)),math.sin(math.radians(a))*(1 if 1 else 1),.18*cu*k])*L*(1-.17*k);s.cap('gsk',p,q,5.0-.75*k,4.4-.75*k,k=1);p=q
        s.sph('bone',p+[0,0,2.6],2.2)
    s.grp();p=np.array([2,12,6]);a=118+th*40
    for k in range(2): q=p+np.array([math.cos(math.radians(a)),math.sin(math.radians(a)),.2])*14;s.cap('gsk',p,q,5.6-k,4.9-k,k=1);p=q;a+=34*th+cu*30
    s.sph('bone',p+[0,0,2.4],2.3);return s
STR_B={'b1_walk':stride(14,.58,34),'b4_run':stride(15,.36,30)}
def build():
    F=dict(fr=(9,0,0),fl=(-8,0,0));o={};R=range
    # b1(t,L,R,ext,lean,spin,lamp,dn,op,mv)
    b=lambda *p:b1(*p[:9]);i0=(0,.05,.05,0,0,0,1,0,.4);K1=lambda *k:[b(*p) for p in keys(*k)]
    def sh(p,n,a=.02,l=.7): return [b(*(p[0],p[1]+a*(-1)**k,p[2]-a*(-1)**k,p[3],p[4]+l*(-1)**k,*p[5:])) for k in R(n)]
    rT=(0,.05,1.0,0,-6,0,1,0,1.0);bT=(0,1.05,1.05,0,-10,0,1,0,1.2);roarT=(.0,.9,.9,.3,-11,0,1,0,1.4)
    o['b1']=dict(W=240,H=260,ox=112,oy=232,yaw=34,a=dict(turn=[],idle=[b1(i/10,.05+.05*sn(i/10-.12),.05+.05*sn(i/10-.3),0,1.1*sn(i/10-.15),op=.35+.14*max(0,sn(i/10))) for i in R(10)],
      walk=[b1(i/12,.10+.05*sn(i/12),.10-.05*sn(i/12),0,2.4*cs(2*(i/12-.2)),mv=1) for i in R(12)],
      tellR=K1(i0,(2,(0,0,.62,-.1,2,0,1,2,.7)),(3,(0,.03,1.1,0,-8.5,0,1,-1,1.15),'o'))+sh(rT,3),
      slamR=K1((0,.1,.7,.7,2,0,1,0,.6),(1,(0,.2,-.32,1,11,0,1,4,.1),'l'),(1,(0,.18,-.27,1,9,0,1,1.5,.1),'o'),(1,(0,.16,-.31,.97,10,0,1,3,.1)),(6,i0)),
      tellB=K1(i0,(2,(0,-.05,-.05,.1,4,0,1,4,.4)),(4,(0,1.16,1.16,0,-13,0,1,-2,1.35),'o'))+sh(bT,3),
      slamB=K1((0,.6,.6,.8,2,0,1,0,.7),(1,(0,-.32,-.34,1,14,0,1,6,.1),'l'),(1,(0,-.24,-.26,1,10,0,1,2,.1),'o'),(2,(0,-.3,-.32,.95,12,0,1,5,.1)),(7,i0)),
      spin=[b1(0,.3,.3,0,-4,i*30,op=.5,dn=4+.6*sn(i/6)) for i in R(12)],
      stun=K1((0,-.1,-.1,.4,6,0,0,3,1.2),(2,(0,-.3,-.34,.45,23,0,0,12,.9),'o'))+[b1(0,-.26-.03*sn(i/7),-.3+.03*sn(i/7),.4,20+1.4*sn(i/7),0,0,9.5+1.2*sn(i/7-.1),.85+.1*sn(i/7)) for i in R(7)],
      roar=K1(i0,(2,(0,-.05,-.05,0,6,0,1,5,.2)),(2,(0,1.0,1.0,.3,-14,0,1,-2,1.5),'o'))+sh(roarT,4,.04,1.3),
      # 힘겨루기: 버티기 / 뒷걸음으로 끌고 가기 / 집게로 바닥을 긁으며 끌려오기 / 들려 나가기
      tug=[b1(i/12,-.06+.10*sn(2*i/12),.34+.12*sn(2*i/12+.2),.75+.12*sn(2*i/12),5+2.6*sn(i/12)+.7*sn(3*i/12),op=.9+.35*sn(3*i/12),dn=5+1.2*sn(3*i/12)) for i in R(12)],
      tugh=[b1(i/12,.62+.22*sn(2*i/12),.2+.2*sn(2*i/12+.4),.35,-13+3*cs(2*i/12),op=1.2+.3*sn(3*i/12),dn=-1,mv=1) for i in R(12)],
      tugd=[b1(i/12,-.30+.05*sn(3*i/12),-.26+.06*sn(3*i/12+.3),1.15+.06*sn(2*i/12),19+2.6*sn(2*i/12),op=.35+.25*sn(3*i/12),dn=9+1.4*sn(3*i/12)) for i in R(12)],
      tugw=K1((0,-.3,-.3,1.1,21,0,1,10,.3),(3,(0,.4,.5,.9,2,0,1,-6,1.2),'o'),(3,(0,1.1,1.2,.2,-26,24,0,-16,1.5)),(3,(.2,1.2,1.0,.0,-34,60,0,-14,1.5)),(3,(.3,.9,1.2,.2,-22,80,0,-8,1.4))),
      dash=[b1(i/8,.0+.04*sn(i/8),.0-.04*sn(i/8),.9,14+1.4*cs(2*i/8),op=.3,mv=1) for i in R(8)]))
    o['b1']['a']['turn']=[b1(0,.08,.08,0,0)]*2
    # b2(t,sig,lean,slam,gav,puff,st,look)
    K2=lambda *k:[b2(*p) for p in keys(*k)];z0=(0,0,0,0,0,0,0,0)
    A2=dict(idle=[b2(i/12,0,1.5*sn(i/12-.2),0,.03*sn(i/12)) for i in R(12)])
    for k in(1,2,3,4): A2[f'sig{k}']=K2(z0,(1,(.02,k*.2,-3,0,0,0,0,0)),(4,(.1,k,4,0,-.1,0,0,1),'o'))+[b2(.1+i/8,k,2+1.2*sn(i/8),0,-.1,look=1) for i in R(8)]
    A2.update(gavel=K2((0,.5,-7,0,-.32,0,0,0),(1,(0,0,4,0,.7,0,0,0),'i'),(1,(0,0,10,0,1.14,0,0,0),'l'),(1,(0,0,7,0,.98,0,0,0),'o'),(2,(0,0,8,0,1.06,0,0,0)),(5,z0)),
      spit=K2(z0,(3,(0,0,-10,0,0,1.15,0,1),'o'),(1,(.05,0,-9,0,0,1.0,0,1)),(1,(.1,0,14,0,0,-.1,0,0),'l'),(2,(.1,0,8,0,0,.15,0,0)),(4,z0)),
      stun=[b2(.3+i/8,0,-14+1.4*sn(i/8),0,.9+.03*sn(i/8),.35+.1*sn(i/8),look=-2) for i in R(8)],tug=[b2(i/12,.5+.4*sn(2*i/12),8+3*sn(i/12)+sn(3*i/12),0,.35+.12*sn(2*i/12),.22+.14*sn(3*i/12),look=-1) for i in R(12)],
      tugh=[b2(2*i/12,2.6+.9*sn(2*i/12),-17+4*cs(2*i/12),0,-.45+.15*sn(2*i/12),.05+.1*sn(3*i/12),look=1) for i in R(12)],
      tugd=[b2(2*i/12,.15+.15*sn(2*i/12),22+3*sn(2*i/12),0,.95+.1*sn(3*i/12),.55+.2*sn(3*i/12),look=-2) for i in R(12)],
      tugw=K2((0,0,22,0,.9,.4,0,-2),(3,(0,2,-6,0,-.2,1.3,0,1),'o'),(4,(.2,4,-34,0,-.6,1.0,0,1),'o'),(3,(.4,3.4,-26,0,-.4,.6,0,1))),
      laugh=[b2(i/10,1+.5*sn(i/10),-5+3*cs(2*i/10),0,-.2+.08*sn(2*i/10),.15*max(0,cs(2*i/10))) for i in R(10)])
    o['b2']=dict(W=250,H=216,ox=122,oy=198,yaw=26,a=A2)
    o['tent']=dict(W=110,H=130,ox=54,oy=116,yaw=0,a=dict(up=[tentup(h) for h in(20,44,72,98,118,112)],hold=[tentup(112+2*sn(i/6),5*sn(i/6)) for i in R(6)]))
    G=lambda **k:P(**{**F,**k});V=lambda v:[b4(q) for q in lag(v)]
    hold=lambda q,n=3,a=1.2:[{**q,'lean':q['lean']+(a if i%2 else -a)*.45,'wa':q['wa']+(a if i%2 else -a)} for i in R(n)]
    def bi(t): c=sn(t-.13);d=sn(t-.24);return G(py=-3+.9*sn(t),px=.3*sn(t+.1),lean=6-1.5*c,tw=2*c,hr=(6,-11+.9*c,4),wa=-62+3*d,hl=(5,-12+.8*c,-1),ht=1.6*d,cb=14+4*sn(t-.3))
    def br(t): return P(py=-3.2+2.1*cs(2*(t-.43)),lean=22+2*cs(2*t),tw=11*cs(t),fr=gait(t,15,10,.36,46),fl=gait(t+.5,15,10,.36,46),hr=(-3+2.4*cs(t+.5),-10+cs(2*t),4),wa=-250+5*cs(2*(t-.1)),hl=(6.5*cs(t)+4,-10+.8*abs(cs(t)),-2),cb=46+7*cs(2*(t-.6)),ht=-2*cs(2*(t-.12)))
    I=bi(0);t1=G(py=-8,lean=-8,tw=-46,hr=(-14,7,4),wa=66,hl=(13,2,-1),cb=2);t1o={**t1,'py':-9,'lean':-11,'wa':78};s1=G(py=-8,px=5,lean=26,tw=20,hr=(17,3,4),wa=-70,hl=(-8,0,-3),cb=52);s2=G(py=-9.4,px=7,lean=35,tw=36,hr=(11,-13,4),wa=-142,hl=(-11,1,-3),cb=62);s3=G(py=-8.6,px=6.6,lean=31,tw=32,hr=(6,-14,4),wa=-162,hl=(-9,-2,-3),cb=40)
    u0=G(py=-9,px=2,lean=24,tw=48,hr=(-4,-13,4),wa=-202,hl=(7,-6,-2),cb=12);u1=G(py=-6,px=5,lean=10,tw=-6,hr=(17,-3,4),wa=-84,hl=(-6,-6,-3),cb=48);u2=G(py=-3,px=4,lean=-8,tw=-30,hr=(9,14,4),wa=2,hl=(-9,-7,-3),cb=30);u3=G(py=-3,px=3,lean=-12,tw=-36,hr=(1,16,4),wa=40,hl=(-8,-8,-3),cb=14)
    h0=G(py=-11,px=-7,lean=12,tw=-56,hr=(-15,0,4),wa=-89,hl=(15,-2,-1),cb=6);h0o={**h0,'py':-12,'px':-9};B_=dict(fr=(17,0,0),fl=(-14,0,-40));h1=P(**{**F,'py':-9,'px':8,'lean':40,'tw':40,'hr':(18,2,4),'wa':-94,'hl':(-13,3,-3),'cb':74,**B_});h2={**h1,'lean':36,'px':7,'hr':(17,1,4),'cb':52}
    lp0=P(cb=30,lean=4,hr=(-6,12,4),wa=60,hl=(9,9,-2),fr=(5,2,-30),fl=(-6,0,-50));lp1=P(cb=50,lean=10,hr=(4,15,4),wa=26,hl=(8,10,-2),fr=(6,12,-30),fl=(-8,9,-60));lp2=P(cb=70,lean=34,hr=(9,-9,4),wa=-176,hl=(8,-6,-2),fr=(4,14,-30),fl=(-8,13,-60));ld=G(py=-15,lean=33,hr=(10,-7,4),wa=182,hl=(9,-6,1),cb=70)
    w0=G(py=-5,lean=-14,tw=-42,hr=(-13,10,4),wa=88,hl=(13,3,-2),cb=4);w1=G(py=-7,px=5,lean=27,tw=36,hr=(17,0,4),wa=-92,hl=(-11,-2,-3),cb=54)
    gd=G(py=-6,lean=-4,hr=(10,5,5),wa=24,hl=(9,-1,3),cb=8)
    st=lambda t:G(py=-15.3+.7*sn(t),lean=27+1.6*sn(t-.1),ht=17+3*sn(t-.2),hr=(8,-12,4),wa=-30,hl=(4,-13,-2),fr=(9,0,0),fl=(-10,0,-60),cb=10+2*sn(t-.3));kn=lambda t:G(py=-16+.4*sn(t),lean=10-1.4*sn(t),ht=5+3*sn(t-.15),hr=(6,-14,4),wa=0,hl=(3,-14,-2),fr=(10,0,0),fl=(-10,0,-60),cb=8+2*sn(t-.2))
    # 물숨: 등에 매인 줄과 앞의 낚싯줄 사이에서 버틴다
    tg=lambda t:G(py=-8.4+.6*sn(3*t),px=-1,lean=-17-2.4*sn(t)-.8*sn(3*t),tw=-14,fr=(13,0,12),fl=(-7,0,0),hr=(12,2.6+.6*sn(3*t),4),hl=(11,-.6+.6*sn(3*t),-1),wa=-196+3*sn(3*t),ht=-6+3*sn(t-.2),cb=6+5*sn(t-.2))
    th=lambda t:P(py=-7+1.6*cs(2*(t-.1)),lean=-30-5*cs(2*t),tw=-24+5*sn(t),fr=(gait(-t,8,4,.6,8)[0]+4,gait(-t,8,4,.6,8)[1],8),fl=(gait(-t+.5,8,4,.6,8)[0]-2,gait(-t+.5,8,4,.6,8)[1],2),hr=(9-2*cs(2*t),6,4),hl=(8-2*cs(2*t),3,-1),wa=-210,ht=-14,cb=-4+6*sn(2*t-.3))
    td=lambda t:P(py=-9+.7*sn(3*t),px=2,lean=31+3*sn(2*t),tw=16+5*sn(t),fr=(8,0,0),fl=(-13,0,-46),hr=(15,5+1.4*sn(3*t),4),hl=(14,2+1.4*sn(3*t),-2),wa=-150+6*sn(3*t),ht=-12+4*sn(2*t),cb=54+9*sn(2*t-.3))
    fl_=[P(py=-8,lean=30,fr=(8,0,0),fl=(-12,0,-46),hr=(15,6,4),hl=(14,4,-2),wa=-150,cb=54),P(rot=-14,py=1,lean=4,fr=(3,6,-30),fl=(-7,4,-60),hr=(12,14,4),hl=(8,14,-2),wa=-100,ht=-18,cb=26),P(rot=34,py=1,lean=-22,fr=(12,9,-10),fl=(4,6,-40),hr=(6,16,4),hl=(-10,12,-3),wa=-30,ht=-24,cb=80),P(rot=58,py=0,lean=-26,fr=(13,8,0),fl=(6,10,-30),hr=(-4,16,4),hl=(-14,8,-3),wa=20,ht=-20,cb=100)]
    o['b4']=dict(W=240,H=176,ox=108,oy=136,yaw=30,a=dict(idle=[b4(bi(i/16)) for i in R(16)],run=[b4(br(i/16)) for i in R(16)],tell1=V(keys(mix(I,t1,.25),(3,t1o,'o'),(1,t1))+hold(t1)),tell1c=V(keys(mix(u3,t1,.4),(2,t1o,'o'),(1,t1))+hold(t1,2)),tellU=V(keys(mix(s3,u0,.35),(3,u0,'o'))+hold(u0,2)),tell2=V(keys(mix(I,h0,.25),(3,h0o,'o'),(1,h0))+hold(h0)),
      sl1=V(keys(mix(t1,s1,.55),(1,s1,'l'),(1,s2,'o'),(2,s3,'o'),(2,{**s3,'cb':22}),(7,I))),sl2=V(keys(mix(u0,u1,.55),(1,u1,'l'),(1,u2,'o'),(2,u3,'o'),(2,{**u3,'cb':8}),(7,I))),thr=V(keys(mix(h0,h1,.7),(1,h1,'l'),(2,{**h1,'px':9,'hr':(19,2,4)}),(3,h2),(7,I))),
      leap=V(keys(lp0,(2,lp1,'o'),(4,{**lp1,'cb':36,'lean':16}),(3,lp2,'i'),(2,{**lp2,'cb':84}))),land=V(keys(ld,(1,{**ld,'py':-16}),(3,{**ld,'py':-12,'lean':26}),(6,I))),throw=V(keys(mix(I,w0,.3),(4,w0,'o'),(3,{**w0,'lean':-17,'wa':96}),(1,w1,'l'),(2,{**w1,'lean':31}),(5,I))),
      spin=[b4(P(rot=-30*i,cb=46+5*sn(i/6),lean=24,py=0,hr=(12,3,4),wa=-80,hl=(9,-5,-2),fr=(7,10,-30),fl=(1,12,-50))) for i in R(12)],guard=V(keys(mix(I,gd,.5),(1,{**gd,'wa':30,'py':-7},'o'),(1,gd))+[{**gd,'lean':-4+1.2*sn(i/8),'cb':8+3*sn(i/8-.2)} for i in R(8)]),stun=V(keys(mix(I,st(0),.4),(2,{**st(0),'py':-17,'ht':26},'i'))+[st(i/10) for i in R(10)]),kneel=V(keys(mix(I,kn(0),.4),(2,kn(0)))+[kn(i/10) for i in R(10)]),turn=[b4(bi(0))]*2,tug=V([tg(i/12) for i in R(12)]),tugh=V([th(i/14) for i in R(14)]),tugd=V([td(i/12) for i in R(12)]),tugw=V(keys(fl_[0],(3,fl_[1],'o'),(4,fl_[2]),(4,fl_[3])))))
    o['b5']=dict(W=290,H=290,ox=145,oy=200,yaw=0,sc=.86,a=dict(idle=[b5torso(i/14) for i in R(14)],wide=[b5torso(.02*i,0,(1.2,1.6,1.95,1.75)[i]) for i in R(4)]+[b5torso(.06+.03*sn(i/4),0,1.8+.12*sn(i/4)) for i in R(4)],hurt=[b5torso(.4,0,.6)],tug=[b5torso(i/14,0,.62+.12*sn(3*i/14),0,2.4*sn(2*i/14)+.6*sn(5*i/14),.55+.12*sn(3*i/14)) for i in R(14)],tugh=[b5torso(i/14,0,1.5+.25*sn(3*i/14),0,5*sn(2*i/14),-.6+.2*sn(3*i/14)) for i in R(14)],tugd=[b5torso(i/14,0,.34+.08*sn(4*i/14),0,1.6*sn(4*i/14),1.35+.15*sn(3*i/14)) for i in R(14)],stun=[b5torso(.5+i/8,0,.28+.05*sn(i/8)) for i in R(8)]))
    hp=dict(open=(.14,1.0,.2),fist=(1.15,.05,1),point=(0,.05,.9),flat=(.02,.35,.1));bl=lambda a,c,n:[b5hand(*mixT(hp[a],hp[c],i/(n-1))) for i in R(n)]
    o['hand']=dict(W=170,H=110,ox=66,oy=54,yaw=-14,a=dict(open=[b5hand(.14+.05*sn(i/12),1.0+.12*cs(i/12),.2+.06*sn(i/12-.2)) for i in R(12)],fist=bl('open','fist',8),point=bl('open','point',6),flat=bl('open','flat',6),claw=[b5hand(.42+.16*sn(i/10),.75+.1*sn(i/10+.3),.25+.1*sn(i/10)) for i in R(10)]))
    return o
if __name__=='__main__':
    json.dump({k:round(v,1) for k,v in STR_B.items()},open('out/stride_boss.json','w'));import time;t0=time.time();v=[];only=sys.argv[1:];B=build()
    for n,m in B.items():
        if only and n not in only: continue
        A=Atlas(2048)
        for an,fs in m['a'].items():
            for i,s in enumerate(fs):
                g=raw(s,m['W'],m['H'],m['ox'],m['oy'],m.get('sc',1),m['yaw'] if an!='turn' else(57,80)[i],7 if n not in('b5','hand') else 4,2 if m['W']*m['H']>50000 else 3,far=400,ao=1.4,smax=70);rgb,nm=shade(g);A.add(an,rgb,nm,m['ox'],m['oy'])
                if i==len(fs)//2: v.append(rgb)
        print(n,A.save('out/'+n),len(A.fr),round(time.time()-t0),flush=True)
    # 뱀장어: 16방향 회전
    if not only or 'b3' in only:
        A=Atlas(2048)
        for n,mk_ in(('head',lambda:b3h(0)),('mid',lambda:b3h(.5)),('bite',lambda:b3h(1)),('body',lambda:b3b()),('tail',lambda:b3t())):
            for i in range(24):
                s=mk_();M=np.linalg.inv(Rz(i*15));
                for f in s.p: I=np.eye(4);I[:3]=f[15:27].reshape(3,4);f[15:27]=(I@M)[:3].ravel();f[27:30]=(Rz(i*15)@np.append(f[27:30],1))[:3]
                g=raw(s,150,150,75,75,1,14 if 1 else 0,0,2,far=400,ao=1.4,smax=60);rgb,nm=shade(g);A.add(n,rgb,nm,75,75)
                if i in(0,2): v.append(rgb)
        print('b3',A.save('out/b3'),len(A.fr),round(time.time()-t0))
    H=max(x.shape[0] for x in v);W=max(x.shape[1] for x in v);sheet([np.pad(x,((H-x.shape[0],0),(0,W-x.shape[1]),(0,0))) for x in v],1,7).save('out/boss_'+('_'.join(only) or 'all')+'.png')
