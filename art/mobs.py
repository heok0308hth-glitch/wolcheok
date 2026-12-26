from hero import *
import json
RS=np.random.RandomState
for a in [('mud','#1c1420','#3c2a34','#6e5148','#a58462','#d9bf8c'),('mudb','#4a3a40','#8a7468','#c8b292','#f0e2bc'),('fin','#4a1428','#8c2c38','#d0563e','#ffa05c'),('gul','#4a4c68','#8f96aa','#d4d8d6','#fdfdf2'),('guld','#14172a','#2a3148','#4a566c','#7c8a98'),('crab','#3c0c1c','#841e28','#ce4430','#ff8c50','#ffd098'),('crabd','#280818','#5c1424','#983028','#c85c3c'),('drum','#1a2838','#2e4e5e','#4c8080','#8cb8a4'),('puf','#2a2240','#5a4470','#a07888','#e8b89c'),('pufb','#7a7088','#b8b0b4','#ece4d4','#fffdf0'),('silv','#1a2440','#48608a','#98b4cc','#e4f4f4','#ffffff'),('cage','#1a1418','#3a2c2c','#6a5442','#a08860'),('cape','#0c0a18','#1c1830','#342c4c','#5c4c70'),('jel','#3a2a7a','#7a58c0','#c89cf0','#fbe4ff'),('jeli','#20b0c0','#70f0e0','#d8fff0','#ffffff'),('rayb','#101a34','#1e3458','#34608a','#6ca4bc'),('rayw','#6a7894','#a8b8c4','#e0ecea','#ffffff'),('ang','#0c0a1a','#221a34','#443450','#745a70','#a88c8c'),('angb','#3a2440','#6c4458','#a8706c','#dca88c'),('sea','#4a1c0c','#96481c','#e08c34','#ffd070'),('seab','#6a4420','#b08040','#ecd088','#fff8cc'),('wire','#05050a','#101018','#20202c','#3c3c4c','#7c7c8c'),('tooth','#8a8078','#d0c8b4','#fbf6e2','#ffffff'),('eye','#7a3c08','#d8881c','#ffc840','#ffe88a')]: mat(*a,shiny={'silv':1.8,'wire':1.4,'crab':.9,'crabd':.5,'mud':.6,'drum':.7,'jel':1.0,'puf':.5,'ang':.8,'sea':.6,'rayb':.7}.get(a[0],0),emi=1 if a[0] in('jeli','eye') else 0)
def eyeb(s,p,r,d=(1,0,.4),glow='eye'): d=np.array(d)/np.linalg.norm(d);s.grp();s.sph('ink',p,r);s.grp();s.sph(glow,np.array(p)+d*r*.6,r*.5)
def goby(t=0,crouch=0,jaw=0,rot=0,air=0,arm=0,mv=0):
    s=Sc();b=(sn(t)*.7*(1-mv)+cs(2*(t-.3))*1.1*mv)-crouch*3;s.push(T(0,13+b,0)@Rz(rot));s.grp();s.ell('mud',(0,2,0),(15,8.6,7.6),k=0,pat=3,m2=-60,pp=(3.6,.25));s.ell('mud',(9,5,0),(9,8.2,8),k=4);s.ell('mudb',(4,-3.4,0),(13,4.5,6.4),k=1.5)
    s.grp();s.push(T(15,1,0)@Rz(-jaw*26));s.ell('mud',(1,-1.5,0),(6.4,2.6,6.2));s.pop();s.grp();s.ell('mud',(14,4+jaw*2,0),(7.2,3.6,6.8),pat=3,m2=-60,pp=(3,.25))
    if jaw>.08: 
        for z in(-4,-1.5,1.5,4): s.grp();s.cone('tooth',(19.4-abs(z)*.35,1.0+jaw*1.4,z),.9,.1,1.6,M=Rx(180));s.cone('tooth',(18.6-abs(z)*.35-jaw*2,-1.0-jaw*4.5,z),.8,.1,1.4)
    eyeb(s,(11,12.6,3.6),2.9,(1,.1,.6));eyeb(s,(11,12.6,-3.6),2.9,(1,.1,-.3))
    s.grp();w=sn(t+.2)*2;s.ply('fin',[(-9,7),(-5,18+w),(-1,15+w),(2,19+w),(6,11)],.5,r=.2,pat=9,m2=-1,pp=(3.4,0,.3));s.ply('fin',[(-12,4),(-22,12+w),(-25,3),(-21,-6-w),(-12,-1)],.6,r=.3,pat=9,m2=-60,pp=(4,0,.4));s.grp();s.tor('rope',(5,2,0),8.0,1.25,M=Ry(84)@Rx(6));s.cyl('orange',(6.5,-6.5,3.2),2.0,2.4,.8);s.pop()
    for z,p in((-6,.5),(6,0)):
        q=np.array([4,9+b,z]);s.grp()
        if air>.5: a=arm;e=q+rz2(np.array([3,-6.5+crouch*2,0]),a);h=e+rz2(np.array([2.5,-2,z*.2]),a*.4)
        else:
            gx,gy,_=gait(t+p,7,4.2,.6) if mv else ((1.5 if z>0 else -2),0,0);h=np.array([9+gx+arm*.12,1.9+gy,z*1.2]);e,h=ik(q,h,7.2,6.2,(-.5,.4,z*.12))
        s.cap('mud',q,e,3.3,2.5);s.cap('mud',e,h,2.4,1.9,k=1);s.grp();s.push(T(*h));s.ply('fin',[(-1.5,1.5),(6.5,1.2),(8,-1),(5,-1.6),(-1.5,-1.6)],1.8,r=.6,pat=2,m2=-1,pp=(2.2,0,.2));s.pop()
    return s
def gull(w=0,tuck=0,rot=0,beak=0,dy=0):
    s=Sc();s.push(T(0,16+dy,0)@Rz(rot));s.grp();s.ell('gul',(0,0,0),(11,5.4,5));s.ell('gul',(9,3.4,0),(5.2,4.4,4.2),k=3);s.grp();s.ply('guld',[(-9,2),(-20,3.5),(-21,0),(-19,-2),(-8,-2)],2.4,r=.5)
    s.grp();s.ply('yel',[(12,5),(18,4),(20.5,1),(20,-1.8),(18,1),(12,1.6)],1.3,r=.5);s.cap('verm',(18.6,3,0),(19.6,-1,0),.9,.5)
    if beak>.4: s.grp();s.ply('yel',[(12,1.8),(18,-1.5),(17,-3),(12,-.4)],1.1,r=.4)
    s.grp();s.sph('ink',(11.4,4.8,3.1),1.25);s.sph('redl',(12.0,4.9,3.9),.55)
    for z in(-1,1):
        a=w*(1 if z>0 else .94);s.grp();s.push(T(1,2.5,z*3.5)@Rx(-z*(a*(1-tuck)-62*tuck)));L=1-.2*tuck
        s.push(Rx(z*90));pts=[(4,0),(6,9*L),(1,17*L),(-6,25*L),(-9,26*L),(-7,18*L),(-8,9*L),(-6,0)];s.ply('gul',[(x,-y*z) for x,y in pts],.9,r=.4,pat=6 if z<0 else 6,m2='guld' if z<0 else 'gul',pp=(15,) if z<0 else (-15,));
        if z>0: s.ply('guld',[(x,-y*z) for x,y in [(0,17*L),(-6,25.4*L),(-9.4,26.4*L),(-7.4,17*L)]],1.1,r=.4)
        s.pop();s.pop()
    s.grp();s.cap('yel',(-3,-4,1.6),(-8,-7+4*tuck,2),.8,.6);s.cap('rope',(-8,-7,2),(-11,-12,2),.4);s.pop();return s
def crab(t=0,sn_=0,up=0,shell=1,hit=0,open_=.4,mv=0):
    s=Sc();b=(cs(2*t)*.7 if mv else .5*sn(t))-hit*2
    if shell:
        s.grp();s.push(T(-6,17+b,-1)@Rz(24+hit*8)@Rx(4));s.cyl('drum',(0,0,0),11.5,14,1.2,pat=1,m2='rust',pp=(28,9,.76),no=.35,nf=.16);s.grp();s.tor('drum',(0,5,0),11.6,.9,M=Rx(90));s.tor('drum',(0,-5,0),11.6,.9,M=Rx(90));s.tor('rust',(0,14,0),11.0,1.1,M=Rx(90));s.grp();s.cyl('ink',(0,14.3,0),10,.4,.1);s.cyl('drum',(4,14.8,3),2.2,.7,.2);s.grp();s.box('yel',(0,0,11.2),(4.6,3.6,.8),.3,M=Ry(8));s.box('ink',(0,0,11.9),(.7,2,.4),.1);s.pop()
    s.push(T(0,b,0));s.grp();s.ell('crab',(7,10,0),(8,5.4,8.4));s.ell('crabd',(10,7,0),(6,3.2,6.6),k=1.4)
    if not shell: s.grp();s.ell('skin2',(-5,9,0),(8,5,5),pat=2,m2=-60,pp=(3.4,0,.3));s.ell('skin2',(-13,12,0),(4.5,3.4,3.4),k=2)
    for z in(-3,3): s.grp();s.cap('crab',(12,13,z),(15,20+sn(t+z)*.6,z*1.3),1.1,.9);eyeb(s,(15.2,21+sn(t+z)*.6,z*1.3),1.9,(1,0,.3))
    for z in(-1,1):
        for i in range(3): gx,gy,_=gait(t+i*.5+(z>0)*.5+i*.06,5.2,4.6,.56) if mv else(0,0,0);p=gx/5.2*.7;x=9-i*6.5;s.grp();s.cap('crab',(x,9,z*6),(x+1+gx*.45,13.5+gy*.55,z*11.5),1.8,1.4);s.cap('crabd',(x+1+gx*.45,13.5+gy*.55,z*11.5),(x+3+gx-i*2,gy-b,z*14),1.4,.6)
    s.grp();s.cap('crabd',(12,9,-6),(18,12,-8),2.2,2.0);s.grp();s.ell('crab',(21,14,-8),(4.6,3.4,2.6),M=Rz(30))
    px,py=15+sn_*13,12+up*14;s.grp();s.cap('crab',(11,10,6),(px,py,9),2.6,2.4);s.push(T(px+3,py+1,9)@Rz(8+up*52-sn_*6));s.grp();s.ell('crab',(5,1,0),(8.8,7,4.2),pat=3,m2=-1,pp=(3,.35));s.push(T(10,2,0)@Rz(open_*34));s.ply('crab',[(-2,4),(7,6),(14,2.4),(8,.8),(-1,-1)],2.4,r=.9,bul=1);s.pop();s.grp();s.push(T(10,0,0)@Rz(-open_*20));s.ply('crabd',[(-2,1),(8,-.6),(12.6,1),(8,-5),(-2,-5)],2.2,r=.9,bul=1);s.pop();s.pop();s.pop();return s
def puffer(t=0,inf=0,rot=0):
    R=9+inf*8;s=Sc();s.push(T(0,24+sn(t)*1.2,0)@Rz(rot));s.grp();s.ell('puf',(0,0,0),(R*1.08,R*.95,R),pat=3,m2=-60,pp=(3.4,.3));s.ell('pufb',(1,-R*.34,0),(R*.98,R*.68,R*.94),k=1)
    r=RS(3)
    for i in range(44):
        y=1-2*(i+.5)/44;a=i*2.39996;q=math.sqrt(1-y*y);n=np.array([q*math.cos(a)*1.05,y*.94,q*math.sin(a)])
        if n[0]>.78 and abs(n[1])<.5: continue
        s.grp();s.cap('pufb' if y<0 else 'puf',n*R*.96,n*(R+1.4+inf*5.6),.9+inf*.7,.12)
    s.grp();s.ell('skin2',(R*1.0,-1.5,0),(1.8,1.9,2.8));s.sph('void',(R*1.08+.9,-1.5,0),1.2);eyeb(s,(R*.74,R*.34,R*.62),2.5+inf*.6,(1,.0,.8));eyeb(s,(R*.74,R*.34,-R*.62),2.5+inf*.6,(1,0,-.4))
    f=sn(t*2)*22;s.grp();s.push(T(-1,-1,R*.97)@Ry(-20+f));s.ply('fin',[(0,2.4),(-7,4.4),(-8,0),(-7,-4),(0,-2.4)],.6,r=.3,pat=1,m2=-1,pp=(2.4,0,.2));s.pop();s.grp();s.push(T(-R,0,0)@Ry(f));s.ply('fin',[(1,2),(-7,6),(-6,0),(-7,-5),(1,-2)],.7,r=.3,pat=1,m2=-1,pp=(2.6,0,.2));s.pop();s.pop();return s
SG=dict(leg=23,tor=16,sh=4.2,hip=2,arm=8.6,nk=6,ank=2.4)
def gal(q,sword=1):
    """갈치 무사: 바닥까지 끌리는 도롱이 속에서 은빛 주둥이와 긴 칼만 나온다"""
    J=body(q,SG);s=Sc();u=J['up'];f=np.array([u[1],-u[0],0]);nk=J['neck'];pel=J['pel'];Z=np.array([0,0,1.]);r=RS(5);sw=q.get('cb',14)
    s.grp();s.cap('silv',J['sL'],J['eL'],1.8,1.5);s.cap('silv',J['eL'],J['hL'],1.5,2.0)
    s.grp();s.cap('cape',nk-u*3,pel-u*2,6.0,5.2,no=.4,nf=.25);s.cap('cape',pel-u*1,pel-u*10-f*(sw*.12),5.6,7.4,k=2,no=.5,nf=.25)
    for i in range(13): # 찢긴 자락
        a=i/13*6.283;d=np.array([math.cos(a),0,math.sin(a)]);p=pel-u*8+d*5.6-f*sw*.1;e=pel-u*(20+3*r.rand())+d*(7.6+2*r.rand())-f*sw*(.30+.12*r.rand());s.grp();s.cap('cape' if i%3 else 'cage',p,e,2.8,.7)
    for lv,R in((nk-u*3.2,7.6),(nk-u*8,8.0)): # 도롱이 층
        for i in range(12): a=i/12*6.283+lv[1];d=np.array([math.cos(a),0,math.sin(a)]);s.grp();s.cap('cage',lv+d*R*.45,lv+d*R*(.98+.15*r.rand())-u*(5.4+2.4*r.rand())-f*sw*.05,2.1,.5)
    s.grp();s.tor('rope',tuple(pel+u*2),5.9,.9,M=Rx(90));s.grp();s.tor('verm',tuple(nk-u*.4),3.4,1.3,M=Rx(90))
    s.push(T(*J['head'])@Rz(J['ha']));s.grp();s.ell('silv',(0,1,0),(5.4,4.4,3.7));s.ply('silv',[(-3,5),(4,4.4),(12,1.4),(17,-.6),(16.4,-2),(8,-2.0),(0,-2.6)],2.7,r=1,bul=1.0,k=1.4);s.grp();j=q.get('jaw',.3);s.push(T(1,-2.6,0)@Rz(-j*24));s.ply('silv',[(-3,1),(13,.8),(15.5,-.2),(8,-2.4),(-2,-2.4)],2.0,r=.7);s.pop()
    for x in(6,8.6,11.2,13.6): s.grp();s.cone('tooth',(x,-2.6,1.2),.6,.05,1.4,M=Rx(180))
    s.grp();s.cone('cage',(-1.4,5.4,0),10.5,1.2,2.9,th=.6);s.cap('cage',(-1.4,8,0),(-1.6,9.6,0),1.2,.5,k=1);eyeb(s,(3.4,1.9,3.1),1.7,(.7,0,1),'redl');s.pop()
    s.grp();s.cap('silv',J['sR'],J['eR'],2.0,1.7);s.cap('silv',J['eR'],J['hR'],1.7,2.1);s.grp();s.sph('ink',J['hR'],2.2)
    if sword: s.push(T(*J['hR'])@Rz(J['wa']));s.grp();s.cyl('ink',(0,-3,0),1.0,5,.4,pat=9,m2='verm',pp=(2,0,.4));s.tor('brass',(0,2.6,0),2.1,.7,M=Rx(90));s.grp();s.ply('silv',[(-1.3,3),(1.4,3),(2.4,14),(3.6,26),(5.2,37),(6.4,44),(2.4,37),(.4,26),(-.9,14)],.7,r=.25,pat=7,m2=-1,pp=(1.0,));s.pop()
    return s
def jelly(t=0,zap=0):
    p=.5+.5*sn(t);s=Sc();s.push(T(0,34+p*2,0));w=12-2.2*p+zap*2;h=8.5+2.4*p;s.grp();s.ell('jel',(0,0,0),(w,h,w));s.ell('jel',(0,-h*.75,0),(w*1.25,h*.62,w*1.25),sub=True)
    s.grp();s.tor('jeli' if zap else 'jel',(0,-h*.18,0),w*.96,1.0,M=Rx(90))
    for i in range(6): a=i*1.047+.3;s.grp();s.sph('jeli',(math.cos(a)*w*.52,h*.42,math.sin(a)*w*.52+w*.42),1.0+zap*.7)
    for i in range(7):
        a=i*.9;x=math.cos(a)*w*.72;z=math.sin(a)*w*.72;q=np.array([x,-h*.2,z]);s.grp()
        for k in range(5): n=np.array([x*(1-.06*k)+sn(t-.13*k+i*.21)*(1.3+k*.5),-h*.2-4.2*(k+1)*(1.05-.12*p),z*.9]);s.cap('jeli' if (zap and k%2) else 'jel',q,n,1.05-.16*k,.9-.16*k);q=n
    for i in range(3): a=i*2.1;s.grp();s.rope('pufb',(math.cos(a)*3,-1,math.sin(a)*3),(math.cos(a)*3.6+sn(t)*1.5,-15,math.sin(a)*3),2.0,.7,amp=.8,tw=1.3)
    s.pop();return s
def ray(t=0,ch=0,rot=0):
    s=Sc();s.push(T(0,20,0)@Rz(rot)@Rx(18));w=sn(t);s.grp();s.ell('rayb',(0,0,0),(13,3.6,7));s.ell('rayw',(0,-1.8,0),(11.6,2.6,6),k=1)
    for z in(-1,1):
        pr=(np.array([2,0,z*4]),6.5)
        for k in range(1,6): q=k/5;n=(np.array([2-q*q*9,math.sin(q*2.2+w*1.3)*q*6*(1 if 1 else 1)+w*q*4,z*(4+q*19)]),6.5*(1-q)+.7);s.cap('rayb',pr[0],n[0],pr[1]*.42,n[1]*.42,k=1.6);s.cap('rayb',pr[0]+[3,0,0],n[0]+[3*(1-q),0,0],pr[1]*.34,n[1]*.34,k=2);pr=n
    q=np.array([-11,0,0]);s.grp()
    for k in range(7): n=q+np.array([-4.6,sn(t-.1*k)*1.2,sn(t-.12*k)*1.0]);s.cap('rayb',q,n,1.5-.18*k,1.3-.18*k);q=n
    s.grp();s.ply('steel',[(0,1.4),(-6,0),(0,-1.4)],.7,p=tuple(q));s.grp();s.cap('rayb',(11,1,2.6),(16,.4,3.4),1.4,.8);s.cap('rayb',(11,1,-2.6),(16,.4,-3.4),1.4,.8)
    if ch: s.grp();s.sph('jeli',(18,0,0),1.5+ch*2.2)
    eyeb(s,(8,3.2,3.6),1.7,(.6,.4,1));eyeb(s,(8,3.2,-3.6),1.7,(.6,.4,-1));s.box('iron',(-2,4,0),(4,1.4,3),.6);s.sph('redl',(-2,5.6,0),1.1);s.pop();return s
def angler(t=0,jaw=.15,lean=0,lure=0,mv=0):
    s=Sc();b=sn(t)*.8*(1-mv)+cs(2*(t-.3))*1.3*mv;s.push(T(0,21+b,0)@Rz(-lean));s.grp();s.ell('ang',(-3,1,0),(19,15,14),no=.5,nf=.2,pat=3,m2=-60,pp=(5,.2));s.ell('ang',(8,7,0),(13,9,12.5),k=4,no=.4,nf=.2);s.grp();s.push(T(4,-4,0)@Rz(-jaw*44));s.ell('ang',(8,-3,0),(16,6.6,13.4),no=.4,nf=.2);s.ell('angb',(9,-6,0),(14,4,11),k=1.4);s.grp();s.ell('void',(10,1.6,0),(12,2.4,10))
    for i in range(9): a=(i-4)*.33;x=10+13.2*math.cos(a);z=11.6*math.sin(a);s.grp();s.cone('tooth',(x-1.2,4.4+(i%2)*1.2,z),1.35,.05,3.6+(i%2)*1.4)
    s.pop();s.grp();s.ell('void',(12,-1,0),(9.5,4.4,10.4))
    for i in range(8): a=(i-3.5)*.36;s.grp();s.cone('tooth',(8+12.6*math.cos(a),1.0-(i%2)*1.2,11.2*math.sin(a)),1.2,.05,3.2+(i%2)*1.2,M=Rx(180))
    eyeb(s,(12,13,7.4),2.6,(1,.1,.7));eyeb(s,(12,13,-7.4),2.6,(1,.1,-.4))
    q=np.array([4,15,0]);s.grp()
    for k in range(7): n=np.array([4+(k+1)*(3.6+lure*.7),15+math.sin((k+1)/7*2.7)*(15-lure*5)+sn(t-.05*k)*.8,0]);s.cap('ang',q,n,1.3-.1*k,1.2-.1*k);q=n
    s.grp();s.sph('glow',q+[0,-2,0],2.5+lure*1.4);s.grp();s.tor('brass',q,1.0,.5)
    w=sn(t+.2)*2;s.grp();s.ply('angb',[(-14,10),(-20,22+w),(-13,19),(-10,25+w),(-5,18),(-2,15),(-6,11)],.7,r=.3,pat=2,m2=-60,pp=(3,0,.2));s.ply('ang',[(-19,4),(-31,12+w),(-33,1),(-30,-9-w),(-19,-3)],1.0,r=.4,pat=9,m2=-60,pp=(4,0,.3));s.pop()
    for z,p in((-9,.5),(9,0)):
        gx,gy,_=gait(t+p,8,4,.62) if mv else((2 if z>0 else -3),0,0);s.grp();q=np.array([-1,10+b,z]);h=np.array([1+gx,gy+1.5,z*1.2]);s.cap('ang',q,h,5,3.2);s.grp();s.push(T(*h));s.ply('angb',[(-3,2),(4,3),(9,-.4),(6,-1.5),(-4,-1.5)],3.2,r=.9);s.pop()
    return s
def seahorse(t=0,lean=0,thr=0,lance=0):
    s=Sc();b=sn(t)*1.4;s.push(T(0,12+b,0)@Rz(-lean));q=np.array([-3,4,0]);s.grp()
    for k in range(9): a=k/8*5.4;R=7.5-k*.62;n=np.array([-3+math.sin(a)*R*.9+(-1.5),0-math.cos(a)*R*.0+4-6*math.sin(a*.5)-0,0]);s.cap('sea',q,n,3.2-.26*k,2.95-.26*k,pat=1,m2=-1,pp=(2.6,0,.4));q=n
    s.grp();s.cap('sea',(-3,4,0),(1,16,0),3.6,6.2,pat=1,m2=-1,pp=(4,0,.5));s.cap('sea',(1,16,0),(-1,28,0),6.2,4.0,k=1.4,pat=1,m2=-1,pp=(4,0,.5));s.cap('seab',(5,12,0),(3,25,0),3.6,2.8,k=1)
    s.grp();s.ell('sea',(3,34,0),(6,4.8,4.4));s.cap('sea',(-1,28,0),(2,34,0),4,4,k=2);s.cap('sea',(7,33,0),(15,31,0),2.3,1.7,k=1.6);s.sph('sea',(15.4,31,0),2.1,k=.6);s.grp()
    for i,(x,y) in enumerate(((-3,37),(-1,41),(3,42),(6,39))): s.cone('seab',(x,y,0),1.5,.1,2.6,M=Rz(30-i*22))
    eyeb(s,(5.6,35.4,3.4),1.9,(.5,0,1));s.grp();s.ell('iron',(2,18,0),(7.4,3.6,6.8));s.tor('brass',(2,18,0),7,.7,M=Rx(90));f=sn(t*3)*3;s.grp();s.ply('fin',[(-5,24),(-14,28+f),(-15,20),(-13,13-f),(-5,14)],.5,r=.2,pat=1,m2=-1,pp=(2.6,0,.2))
    s.grp();h=np.array([10+thr*9,20,6]);s.cap('sea',(2,23,5),h,1.7,1.5);s.push(T(*h)@Rz(-90+lance));s.grp();s.cyl('btl',(0,-2,0),1.1,12,.3);s.cone('steel',(0,20,0),2.9,.2,11,pat=9,m2='brass',pp=(5,0,.6));s.grp();s.cone('iron',(0,8,0),4.4,1.4,2.2,M=Rx(180));s.pop();s.pop();return s
SW=dict(leg=24,tor=14,sh=3.6,hip=1.7,arm=9,nk=7.5,ank=1.6)
def hooker(q):
    """바늘꾼: 철사 몸에 찌 머리, 팔은 큰 낚싯바늘"""
    J=body(q,SW);s=Sc();u=J['up'];f=np.array([u[1],-u[0],0])
    for hp,kn,an in((J['pL'],J['kL'],J['aL']),(J['pR'],J['kR'],J['aR'])): s.grp();s.rope('wire',hp,kn,1.25,1.1,amp=.25,tw=1.5);s.rope('wire',kn,an,1.1,.7,amp=.25,tw=1.5);s.sph('brass',kn,1.5);s.grp();s.cap('wire',an,an+[4.5,-1.4,0],.9,.35)
    s.grp();s.rope('wire',J['pel'],J['neck'],1.7,2.3,amp=.6,tw=1.0,nn=3)
    for i in range(4): p=J['pel']+(J['neck']-J['pel'])*(.35+.18*i);s.grp();s.arc('wire',p+f*.4,3.1+i*.35,.62,2.0,M=Rz(-90)@Rx(90))
    s.grp();s.sph('redl',J['chest']+f*1.0,1.7);h=J['head'];s.grp();s.cap('wire',J['neck'],h,.8,.8);s.push(T(*h)@Rz(J['ha']));s.grp();s.ell('verm',(0,2,0),(5.0,6,5.0));s.ell('muf',(0,-1.6,0),(4.8,5,4.8),k=.3);s.grp();s.cap('btl',(0,7,0),(0,15,0),.9,.4);s.grp();s.ell('void',(3.7,1.2,1.4),(1.9,2.7,2.8));s.sph('redl',(5.0,1.6,2.2),.9);s.pop()
    for sh,e,hd,w,m in((J['sL'],J['eL'],J['hL'],q.get('wl',-40),1),(J['sR'],J['eR'],J['hR'],q['wa'],0)):
        s.grp();s.rope('wire',sh,e,1.3,1.1,amp=.25,tw=1.5);s.rope('wire',e,hd,1.1,1.0,amp=.25,tw=1.5);s.sph('brass',e,1.4);s.grp();s.push(T(*hd)@Rz(w));s.cap('steel',(0,-1,0),(0,13,0),1.0,1.0);s.arc('steel',(4.5,13,0),4.5,1.05,1.571,.7);s.cone('steel',(9,10.5,0),1.3,.1,3.2,M=Rz(6));s.pop()
    return s
def hw(t): return P(py=-2.2+1.9*cs(2*(t-.43)),lean=20+2*cs(2*t),tw=10*cs(t),fr=gait(t,14,9,.36,44),fl=gait(t+.5,14,9,.36,44),hr=(-6*cs(t)+4,-9,3),hl=(6*cs(t)+4,-9,-3),wa=-120-20*cs(t),wl=-120+20*cs(t),cb=36+7*cs(2*(t-.6)))
# 앞걸음 한 바퀴에 실제로 나아가는 거리(px). 엔진이 이 값으로 걸음을 재생해 발이 미끄러지지 않는다
STRIDE={'goby_walk':stride(7,.6,34),'crab_walk':stride(5.2,.56,36),'crabn_walk':stride(5.2,.56,36),'gal_walk':stride(10,.6,30),'angler_walk':stride(8,.62,36),'hooker_run':stride(14,.36,30)}
def tremble(p,n,ix,a):
    """힘을 모으는 동안 버티는 떨림"""
    return [tuple(v+(a if (i+k)%2 else -a)*(k==ix) for k,v in enumerate(p)) for i in range(n)]
def mk():
    M={};R=range
    g0=(0,0,0,0,0,0)
    T_=(0,1.35,.35,9,0,0);gt=[goby(*p) for p in keys((0,.4,.1,2,0,0),(2,(0,1.6,.45,12,0,0),'o'),(1,T_))+tremble(T_,4,3,1.1)]
    M['goby']=dict(yaw=34,W=100,H=80,ox=46,oy=62,a=dict(idle=[goby(i/12) for i in R(12)],walk=[goby(i/12,0,.05,1.5*cs(2*i/12),0,0,1) for i in R(12)],tell=gt,
      leap=[goby(*p) for p in keys((.2,-.6,.7,24,1,30),(2,(.3,-.2,1,12,1,44)),(3,(.45,0,1,-6,1,34)),(3,(.6,.2,.85,-18,1,16)))],land=[goby(*p) for p in keys((0,1.9,.2,-6,0,0),(1,(0,1.7,.05,-3,0,0)),(3,(0,-.35,0,2,0,0)),(2,g0))],
      bite=[goby(*p) for p in keys((0,.6,1,2,0,30),(1,(0,-.3,1.05,0,0,40),'o'),(1,(0,.5,0,-7,0,34)),(2,(0,.7,.02,-6,0,26)),(4,(0,-.2,.05,3,0,4)),(3,g0))],
      hurt=[goby(*p) for p in keys((.1,.2,.75,26,0,-24),(1,(.15,.7,.6,18,0,-10),'o'),(2,(.2,1.1,.3,-7,0,4)),(2,(.3,.6,.25,5,0,0)),(3,g0))]))
    def fl(t): u=t+.09*sn(t);return gull(10+46*cs(u),0,-2*sn(u),0,-2.4*cs(u))
    M['gull']=dict(yaw=30,W=110,H=100,ox=50,oy=64,a=dict(fly=[fl(i/12) for i in R(12)],tell=[gull(*p) for p in keys((40,0,8,0,0),(3,(66,0,34,1,3),'o'),(2,(40,0,30,1,1)),(2,(64,0,32,1,3)))],
      dive=[gull(*p) for p in keys((40,.35,-8,1,2),(2,(0,1,-42,1,0),'o'))]+[gull(0,1-.06*(i%2),-40+1.5*(i%2),1) for i in R(3)],hurt=[gull(*p) for p in keys((64,0,64,1,0),(2,(20,.4,40,1,-2)),(2,(50,.2,14,1,0)),(3,(56,0,0,0,-2)))]))
    for nm,sh in(('crab',1),('crabn',0)):
        c0=(0,0,.1,sh,0,.35);ct=(0,-.42,.95,sh,0,1.25);cq=(0,-.42,.95,sh,0,1.1,0)
        M[nm]=dict(yaw=36,W=120,H=90,ox=54,oy=68,a=dict(idle=[crab(i/12,.03*sn(i/12-.1),.10+.05*sn(i/12-.15),sh,0,.32+.22*max(0,sn(2*i/12))) for i in R(12)],walk=[crab(i/12,.05*sn(i/12),.12+.05*cs(2*i/12),sh,0,.4,1) for i in R(12)],
          tell=[crab(*p) for p in keys(c0,(3,(0,-.55,1.12,sh,0,1.4),'o'),(1,ct))+tremble(ct,4,2,.035)],snap=[crab(*p) for p in keys((0,.7,.4,sh,0,1.3),(1,(0,1.25,.08,sh,0,.6),'o'),(1,(0,1.18,.05,sh,.3,0)),(3,(0,1.0,.06,sh,.2,0)),(7,c0))],
          hurt=[crab(*p) for p in keys((0,-.3,.5,sh,1.1,1.1),(2,(0,-.15,.3,sh,1.3,.8)),(2,(0,.1,.2,sh,.4,.5)),(3,c0))]))
    M['puffer']=dict(yaw=32,W=90,H=90,ox=43,oy=67,a=dict(fly=[puffer(i/10,.03*sn(i/10),3*sn(i/10+.2)) for i in R(10)],tell=[puffer(.0,v,3*(-1)**i*v) for i,v in enumerate((.1,.34,.24,.26,.55,.44,.48,.8,.72,.95))],big=[puffer(i/4,1+.07*sn(i/4),2*cs(i/4)) for i in R(4)],hurt=[puffer(0,*p) for p in keys((.35,34),(2,(.05,16)),(3,(0,-6)),(2,(0,0)))]))
    F=dict(fr=(7,0,0),fl=(-7,0,0));Q=lambda **k:P(**{**F,'jaw':.3,**k});G_=lambda v:[gal(q) for q in lag(v)]
    def gi(t): b=sn(t);c=sn(t-.14);return Q(py=-2+.6*b,lean=8-1.2*c,hr=(6,-7+.6*c,3),wa=-24+3*sn(t-.2),hl=(5,-8+.5*c,0),cb=12+3*sn(t-.25),ht=1.2*sn(t-.2),jaw=.3+.12*max(0,sn(t)))
    I0=gi(0);W0=Q(py=-6,lean=-6,tw=-44,hr=(-12,3,4),wa=74,hl=(10,1,0),jaw=1,cb=4);W1_={**W0,'py':-6.6,'lean':-9,'wa':84,'jaw':1.1};A1=Q(py=-6,px=4,lean=26,tw=20,hr=(14,2,4),wa=-70,hl=(-6,0,-3),jaw=1,cb=48);A2=Q(py=-7.4,px=5,lean=33,tw=36,hr=(10,-11,4),wa=-140,hl=(-9,0,-3),jaw=.8,cb=54);A3=Q(py=-6.8,px=4.6,lean=30,tw=33,hr=(6,-12,4),wa=-158,hl=(-8,-1,-3),jaw=.3,cb=36)
    L0=Q(py=-7,px=2,lean=20,tw=48,hr=(-4,-10,4),wa=-196,hl=(6,-3,-2),jaw=.9,cb=10);U1=Q(py=-5,px=4,lean=12,tw=-4,hr=(14,-3,4),wa=-84,hl=(-6,-4,-3),jaw=1,cb=46);U2=Q(py=-2.5,px=3,lean=-7,tw=-30,hr=(7,11,4),wa=2,hl=(-8,-6,-3),jaw=.8,cb=30);U3={**U2,'hr':(1,12,4),'wa':32,'lean':-10,'cb':16}
    hold=lambda q,n=3,a=1.2:[{**q,'lean':q['lean']+(a if i%2 else -a)*.5,'wa':q['wa']+(a if i%2 else -a)} for i in R(n)]
    def gw(t): fr=gait(t,10,3.4,.6,20);fl_=gait(t+.5,10,3.4,.6,20);return P(py=-2.4+.9*cs(2*(t-.3)),lean=12+1.2*cs(2*t),tw=4*cs(t),fr=fr,fl=fl_,hr=(6,-7+.6*cs(2*(t-.2)),3),hl=(5+1.4*cs(t),-8,0),wa=-24+2.5*cs(2*(t-.25)),cb=24+5*cs(2*(t-.2)),jaw=.3)
    gd=Q(py=-5,lean=-4,hr=(9,3,4),wa=22,hl=(9,-3,2),cb=8)
    M['gal']=dict(yaw=30,W=170,H=130,ox=74,oy=98,a=dict(idle=[gal(gi(i/12)) for i in R(12)],walk=[gal(gw(i/16)) for i in R(16)],tell=G_(keys(mix(I0,W0,.25),(3,W1_,'o'),(1,W0))+hold(W0)),slash=G_(keys(mix(W0,A1,.55),(1,A1,'l'),(1,A2,'o'),(2,A3,'o'),(2,{**A3,'cb':24}),(7,I0))),
      tell2=G_(keys(mix(A3,L0,.3),(3,L0,'o'))+hold(L0,2)),slash2=G_(keys(mix(L0,U1,.55),(1,U1,'l'),(1,U2,'o'),(2,U3,'o'),(2,{**U3,'cb':10}),(7,I0))),guard=G_(keys(mix(I0,gd,.6),(1,{**gd,'px':-2.5,'lean':-11,'wa':30},'o'),(2,{**gd,'px':-1}),(2,gd))),
      hurt=G_(keys(Q(py=-3,lean=-24,hr=(-4,-6,4),wa=60,hl=(4,4,-3),ht=-16,jaw=1,cb=-6),(1,Q(py=-4,px=-2,lean=-30,hr=(-6,-3,4),wa=74,hl=(6,5,-3),ht=-20,jaw=1.1,cb=-14),'o'),(3,Q(py=-6,lean=16,hr=(3,-10,4),wa=10,hl=(2,-9,-2),ht=12,jaw=.7,cb=20)),(4,I0)))))
    def jp(t): u=t+.10*sn(t);return jelly(u)
    M['jelly']=dict(yaw=20,W=80,H=90,ox=39,oy=67,a=dict(fly=[jp(i/14) for i in R(14)],zap=[jelly(.1+.04*(i%3),(1.1,.7,1.2,.8,1.0)[i]) for i in R(5)],hurt=[jelly(*p) for p in keys((.62,.35),(3,(.95,0)),(3,(1.2,0)))]))
    M['ray']=dict(yaw=38,W=150,H=110,ox=74,oy=72,sc=.72,a=dict(fly=[ray(i/14,0,2.5*cs(i/14)) for i in R(14)],tell=[ray(*p) for p in keys((0,.1,0),(4,(.14,.9,14),'o'),(1,(.12,.8,12)),(1,(.13,1.1,14)),(1,(.11,1.2,13)))],shoot=[ray(*p) for p in keys((.3,.2,-14),(1,(.34,0,-18),'o'),(5,(.72,0,2)))],hurt=[ray(*p) for p in keys((.6,0,36),(2,(.7,0,-14)),(4,(1,0,0)))]))
    an=(0,.15,0,0);at=(0,.98,-14,1.05);
    M['angler']=dict(yaw=36,W=130,H=110,ox=58,oy=88,a=dict(idle=[angler(i/14,.15+.07*sn(i/14-.1),.6*sn(i/14-.2)) for i in R(14)],walk=[angler(i/16,.2+.06*cs(2*i/16),1.4*cs(2*(i/16-.1)),0,1) for i in R(16)],tell=[angler(*p) for p in keys((0,.3,2,.2),(3,(0,1.1,-18,1.2),'o'),(1,at))+tremble(at,4,2,.7)],
      bite=[angler(*p) for p in keys((0,1.15,6,.5),(1,(0,1.0,17,.3),'o'),(1,(0,0,20,0)),(2,(0,.03,15,0)),(1,(0,0,17,0)),(7,an))],hurt=[angler(*p) for p in keys((.3,.8,-14,.2),(2,(.4,.5,-4,.1)),(2,(.5,.3,7,0)),(3,(1,.15,0,0)))]))
    sq=(0,-13,-1.0,0)
    M['seah']=dict(yaw=30,W=150,H=110,ox=52,oy=82,a=dict(fly=[seahorse(i/12,2*sn(i/12+.2),.06*sn(i/12),1.5*sn(i/12+.1)) for i in R(12)],tell=[seahorse(*p) for p in keys((0,-2,-.2,0),(3,(0,-17,-1.25,-3),'o'),(1,sq))+tremble(sq,3,1,.9)],charge=[seahorse(*p) for p in keys((0,8,.2,10),(2,(0,32,.95,24),'o'))]+[seahorse(i/4,30+1.2*(i%2),.85,24) for i in R(4)],hurt=[seahorse(*p) for p in keys((.2,-30,-.2,44),(2,(.3,-12,0,20)),(2,(.5,8,0,-6)),(3,(1,0,0,0)))]))
    H_=lambda **k:P(**{**F,'wl':-60,**k});K_=lambda v:[hooker(q) for q in lag(v)]
    def hi(t): c=sn(t-.14);return H_(py=-3+.8*sn(t),lean=14-1.4*c,hr=(7,-9+.8*c,3),wa=-70+3*sn(t-.2),hl=(8,-8+.7*sn(t-.22),-2),wl=-60+4*sn(t-.27),ht=4*sn(t-.25),tw=2*c)
    J0=hi(0);w0=H_(py=-8,lean=24,hr=(-12,5,4),wa=60,hl=(-10,7,-3),wl=70);w1={**w0,'py':-8.8,'lean':28,'wa':72,'wl':82};a1=H_(py=-5,px=4,lean=26,hr=(15,2,4),wa=-80,hl=(-4,2,-3),wl=20,tw=20);a2=H_(py=-6,px=6,lean=34,hr=(9,-12,4),wa=-150,hl=(14,4,-2),wl=-70,tw=-10);a3=H_(py=-6.4,px=6,lean=33,hr=(3,-13,4),wa=-172,hl=(9,-12,-2),wl=-156)
    l0=H_(py=-8,px=3,lean=28,tw=40,hr=(-5,-10,4),wa=-205,hl=(-3,-11,-3),wl=-190);b1_=H_(py=-5,px=5,lean=18,tw=0,hr=(14,-3,4),wa=-95,hl=(6,-8,-3),wl=-140);b2_=H_(py=-2.5,px=5,lean=0,tw=-26,hr=(7,12,4),wa=0,hl=(15,0,-2),wl=-80);b3_=H_(py=-2.5,px=4,lean=-6,tw=-30,hr=(0,13,4),wa=34,hl=(9,11,-2),wl=4)
    p0=H_(py=0,lean=30,hr=(9,8,4),wa=-20,hl=(8,9,-3),wl=-14,fr=(3,8,-30),fl=(-8,9,-60));p1=H_(py=0,lean=40,hr=(13,-4,4),wa=-110,hl=(12,-3,-3),wl=-104,fr=(2,8,-30),fl=(-9,9,-60));ld=H_(py=-11,lean=34,hr=(12,-9,4),wa=-140,hl=(10,-9,-3),wl=-134,fr=(8,0,0),fl=(-8,0,-20))
    M['hooker']=dict(yaw=30,W=170,H=130,ox=76,oy=100,a=dict(idle=[hooker(hi(i/14)) for i in R(14)],run=[hooker(hw(i/16)) for i in R(16)],tell=K_(keys(mix(J0,w0,.3),(3,w1,'o'),(1,w0))+hold(w0,2)),slash=K_(keys(mix(w0,a1,.55),(1,a1,'l'),(1,a2,'o'),(2,a3,'o'),(2,{**a3,'py':-5.6}),(6,J0))),tell2=K_(keys(mix(a3,l0,.35),(3,l0,'o'))),slash2=K_(keys(mix(l0,b1_,.55),(1,b1_,'l'),(1,b2_,'o'),(2,b3_,'o'),(2,{**b3_,'py':-2}),(6,J0))),
      leap=K_(keys(mix(w0,p0,.6),(1,{**p0,'hr':(0,13,4),'wa':24,'hl':(-1,13,-3),'wl':28},'o'),(3,p0),(2,p1,'i'),(1,p1))),land=K_(keys(ld,(1,{**ld,'py':-12}),(5,J0))),hurt=K_(keys(H_(py=-4,lean=-28,hr=(-3,5,4),wa=70,hl=(2,8,-3),wl=40,ht=-20),(1,H_(py=-4,px=-2,lean=-34,hr=(-6,8,4),wa=90,hl=(-1,10,-3),wl=60,ht=-30),'o'),(3,H_(py=-6,lean=24,hr=(6,-12,4),wa=-90,hl=(6,-11,-3),wl=-90,ht=22)),(4,J0)))))
    return M
if __name__=='__main__':
    import time;t0=time.time();A=Atlas(2048);v=[]
    for n,m in mk().items():
        W,H,ox,oy=m['W'],m['H'],m['ox'],m['oy'];c=0
        th=m['a'].get('idle',m['a'].get('fly',m['a'].get('walk')))[0]
        for yw in(56,80): rgb,nm=shade(raw(th,W,H,ox,oy,m.get('sc',1),yw,7));A.add(n+'_turn',rgb,nm,ox,oy)
        for an,fs in m['a'].items():
            for s in fs: rgb,nm=shade(raw(s,W,H,ox,oy,m.get('sc',1),m['yaw'],7));A.add(n+'_'+an,rgb,nm,ox,oy);v.append((n,an,rgb)) if c==0 else None;c+=1
            c=0
    json.dump({k:round(v,1) for k,v in STRIDE.items()},open('out/stride_mob.json','w'))
    print(A.save('out/mob'),len(A.fr),time.time()-t0)
    r=[];names=[]
    for n,an,x in v:
        o=np.zeros((132,170,4),np.uint8);h_,w_=x.shape[:2];o[132-h_:,(170-w_)//2:(170-w_)//2+w_]=x;r.append(o)
    sheet(r,2,7).save('out/mobs.png');print([(n,a) for n,a,_ in v])
