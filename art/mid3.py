"""3.6 새 보스 셋: m6 그물 어멈 · m7 검표원 · m8 달방아지기"""
from boss import *
import time
for a in [('kpap','#8c5a48','#c89878','#f0d4a8','#fff8e0'),('spc','#1c1420','#4a2c38','#8a5058','#c88878','#f0c8a4'),('spcd','#120c18','#321e2c','#5c3644','#8c5c60'),('sack','#0e0a1a','#241c38','#443660','#74608c'),('netl','#5c4c50','#a08c78','#dcc8a0','#fff4d4'),('hanb','#0a0a1c','#181a3a','#2c3264','#525ca0'),('fur','#2e3058','#5c6690','#a0b4cc','#e4f4f4'),('furp','#3c2848','#744c74','#b88ca4','#e8ccd4'),('cond','#0a0c18','#161c30','#2a3654','#4a5c84'),('hfe','#4c5470','#8c98ac','#ccd4d8','#f8f8f0'),('hfed','#1c2438','#343f5a','#586884','#8c9cb0'),('blood','#4a0c1c','#8c1c2c','#d03c38','#ff8060')]: mat(*a,shiny={'spc':.8,'spcd':.5,'cond':.6}.get(a[0],0),rim=1.7 if a[0] in('cond','hanb') else 1)
Z=np.array([0,0,1.])
# ── m6 그물 어멈: 거미게의 몸에 얹힌 늙은 어망장이. 얼굴은 그물 두건 속 어둠이고, 바늘 하나를 창처럼 쓴다 ──
NL=[(33,1.0),(15,1.12),(-13,1.12),(-31,1.0)]
def netm(t=0,lean=6,ra=(13,-8),wa=-64,la=(12,-10),dn=0,mv=0,sp=1,ht=0,curl=0,yk=0,eye=1,tl=0):
    s=Sc();b=(cs(2*(t-.2))*1.3*abs(mv) if mv else .9*sn(t))-dn;y=33+b
    def leg(i,z):
        X,k=NL[i];ph=t*(1 if mv>=0 else -1)+i*.27+(z>0)*.5;gx,gy,_=gait(ph,9,7,.62) if mv else(0,0,0)
        hip=np.array([X*.42,y-1,z*9.]);foot=np.array([X*sp*k+gx+yk*(6 if X>0 else 2),gy+(1.2*max(0,sn(3*t+i*.25)) if yk else 0),z*(23-abs(X)*.16)*(.7+.3*sp)])
        if curl: c=hip+np.array([X*.34,-7-3*sn(t+i*.2),z*7]);foot=foot*(1-curl)+c*curl
        kn,ft=ik(hip,foot,31,43,(X*.010,1.5-curl*.5,z*.30));m='spc' if z>0 else 'spcd'
        s.grp();s.cap(m,hip,kn,3.4,2.3,no=.3,nf=.2,pat=3,m2=-60,pp=(3.6,.3));s.grp();s.sph(m,kn,2.7);s.cap(m,kn,ft+np.array([0,1.4,0]),2.1,.8,pat=1,m2='bone',pp=(9,0,.16));s.cone('bone',tuple(kn+np.array([0,2.6,0])),1.0,.1,1.6)
    for i in range(4): leg(i,-1)
    # 등딱지: 마른 따개비와 삭은 그물이 붙어 있다
    s.push(T(0,y,0)@Rz(-lean*.35));s.grp();s.ell('spcd',(-2,-2,0),(19,6.4,14),no=.4,nf=.16);s.ell('spc',(-4,3,0),(21,9.4,15.4),k=2,pat=3,m2=-60,pp=(5,.3),no=.6,nf=.14)
    r=RS(5)
    for i in range(9): a=r.rand()*6.28;d=.45+r.rand()*.45;s.grp();s.cone('bone',(-4+math.cos(a)*18*d,10.4-d*5.4,math.sin(a)*13*d),1.9,.9,1.4)
    for i,(x,m) in enumerate(((-20,'orange'),(-14,'glass'),(-23,'verm'))): s.grp();s.sph(m,(x,1-i*2.4,8+i*2),3.5-i*.4,pat=2,m2=-60,pp=(3,0,.4));s.tor('rope',(x,1-i*2.4,8+i*2),3.7-i*.4,.45)
    s.grp();s.cap('rope',(-19,4,8),(-27,-9+2*sn(t-.2)-tl*4,9),2.6,3.8,pat=5,m2='ink',pp=(2.6,2.6,.5));s.cap('rope',(-27,-9+2*sn(t-.2)-tl*4,9),(-31,-19+3*sn(t-.3)-tl*6,8),3.8,1.0,k=1,pat=5,m2='ink',pp=(2.6,2.6,.5));s.pop()
    # 상반신
    u=rz2(np.array([0,1.,0]),-lean);f=np.array([u[1],-u[0],0]);w=np.array([5.,y+7,0]);nk=w+u*20;sR=nk-u*3+Z*5.4;sL=nk-u*3-Z*5.4;hR=sR+np.array([*ra,4.]);hL=sL+np.array([*la,-3.]);eR,hR=ik(sR,hR,13,13,(-1,-.6,.7));eL,hL=ik(sL,hL,13,13,(-1,-.6,-.7))
    s.grp();s.cap('spcd',sL,eL,2.6,2.0);s.cap('spcd',eL,hL,2.0,1.7);s.grp();s.sph('bone',hL,2.2)
    for k in(-1,0,1): s.cap('bone',hL,hL+np.array([3.4,-1.2+k*1.3,k*1.0]),.8,.35)
    s.grp();s.cone('sack',tuple(w+u*3),11.5,6,8,M=Rz(-lean),no=.6,nf=.16);s.cap('sack',w+u*6,nk-u*2,6.6,5.4,k=2);s.ell('sack',tuple(nk-u*4-f*3.6),(6.4,6.0,6.6),k=3)
    # 어깨를 덮은 그물 숄과 납추
    s.grp();s.cap('netl',nk-u*.5,nk-u*10+f*1,6.8,9.9,pat=5,m2='sack',pp=(3.6,3.6,.70),k=1)
    for i in range(6): a=i*1.05+.3;p=nk-u*13+f*math.cos(a)*9.6+Z*math.sin(a)*9;s.grp();s.cyl('iron',tuple(p),1.2,1.9,.4)
    h=nk+rz2(u*7,-ht*.5);s.push(T(*h)@Rz(-lean*.35-ht));s.grp();s.ell('void',(2.4,-.6,0),(4.6,5.0,4.8));s.grp();s.ell('sack',(-1.6,.8,0),(6.2,6.8,6.2));s.cap('sack',(-4,-2,0),(-9,-8,0),4,2.4,k=1.6)
    s.grp();s.ell('netl',(-1.0,1.6,0),(7.0,7.6,7.0),pat=5,m2='sack',pp=(3.0,3.0,.68));s.ell('netl',(6.2,-1.8,0),(5.4,7.4,7.4),sub=True);[(s.grp(),s.sph('orange' if k%2 else 'verm',(3.4*math.cos(k*.75-1.1)+.6,5.6+.3*k%2,5.6*math.sin(k*.75-1.1)),1.7,pat=2,m2='bone',pp=(2,0,.4))) for k in range(4)];s.grp();s.sph('sack',(-6.4,4.6,0),3.6);s.cap('bone',(-9,8.6,-2),(-3.4,1.4,2),.6)
    if eye:
        for z in(1.9,-1.7): s.grp();s.sph('glow',(6.4,-.4,z),1.35)
    s.pop()
    s.grp();s.cap('spc',sR,eR,2.9,2.2);s.cap('spc',eR,hR,2.2,1.9);s.grp();s.sph('bone',hR,2.5)
    # 그물바늘: 속이 파인 긴 나무 바늘
    s.push(T(*hR)@Rz(wa));s.grp();s.ply('wood',[(-2.2,-16),(2.2,-16),(2.7,18),(2.0,32),(0,41),(-2.0,32),(-2.7,18)],1.1,r=.4,pat=9,m2='bone',pp=(9,0,.12));s.grp();s.cap('rope',(0,-10,0),(0,10,0),2.5,2.5,pat=1,m2='sack',pp=(2,0,.4));s.grp();s.cap('void',(0,19,1),(0,28,1),.7);s.cap('steel',(0,33,0),(0,42,0),1.1,.2);s.pop();return s
# ── m7 검표원: 등불을 얼굴로 단 왜가리. 다리가 전봇대만 하고, 개표 가위로 표를 끊는다 ──
SH=dict(leg=44,tor=20,sh=5.2,hip=2.6,arm=13.5,nk=6,ank=3)
def cond(q):
    J=body(q,SH);s=Sc();u=J['up'];f=np.array([u[1],-u[0],0]);nk=J['neck'];pel=J['pel'];jaw=q.get('jaw',.18);cb=q.get('cb',10);nb=q.get('nb',0)
    for hp,kn,an,fa,m in((J['pL'],J['kL'],J['aL'],J['fa'][1],'hfed'),(J['pR'],J['kR'],J['aR'],J['fa'][0],'ink')):
        s.grp();s.cap('cond',hp,hp+(kn-hp)*.42,4.6,2.2);s.cap(m,hp+(kn-hp)*.4,kn,1.6,1.3);s.grp();s.sph(m,kn,2.1);s.cap(m,kn,an,1.3,1.1,pat=1,m2=-60,pp=(3,0,.2));s.push(T(*an)@Rz(fa))
        for a,l in((0,9),(16,7.4),(-14,7.4),(180,5)): s.grp();s.cap(m,(0,-1.6,0),(l*math.cos(math.radians(a)),-2.7,l*math.sin(math.radians(a))),1.0,.4)
        s.pop()
    s.grp();s.cap('hfed',J['sL'],J['eL'],3.0,2.2);s.cap('hfed',J['eL'],J['hL'],2.2,1.8)
    for k in range(4): d=(J['hL']-J['eL']);p=J['eL']+d*(.2+.24*k);s.cap('hfed',p,p-u*(8-k)+f*(-2+k),1.7,.5,k=.6)
    # 긴 제복 외투. 꼬리깃이 자락이 된다
    s.grp();s.ell('cond',tuple(pel+u*6),(7.4,10,7),M=Rz(-q['lean']),no=.4,nf=.14);s.cap('cond',nk-u*4,pel+u*6,5.6,7,k=2)
    for a,z,l,m in((-cb-20,-3,30,'hfed'),(-cb-6,0,36,'cond'),(-cb-14,3.4,32,'cond'),(-cb*.3+8,3,20,'cond'),(-cb*.3+10,-3,19,'hfed')): p=pel+u*3+f*(-3 if a<0 else 2)+Z*z;d=-u*math.cos(math.radians(a))+f*math.sin(math.radians(a));s.grp();s.cap(m,p,p+d*l*.55+Z*z*.4,3.6,2.6,no=.3,nf=.2);s.cap(m,p+d*l*.55+Z*z*.4,p+d*l+Z*z*.6,2.6,.5,k=1.2)
    s.grp();s.push(along(pel+u*2,pel+u*4.4,Z));s.cyl('btl',(0,0,0),7.3,1.2,.3);s.pop();s.grp();s.box('brass',tuple(pel+u*3+f*7.2),(.8,1.8,2),.3)
    for k in range(4): s.grp();s.sph('brass',tuple(pel+u*(6.6+k*3.4)+f*(7.2-abs(k-1)*.7)+Z*2.4),.95)
    s.grp();s.cap('btl',nk-u*2-f*2+Z*5,pel+u*4+f*6+Z*4,.7);s.grp();s.box('btl',tuple(pel+u*1-f*5+Z*7),(4.4,4.6,1.8),.7);s.box('brass',tuple(pel+u*2-f*5+Z*9),(1.2,.8,.3),.1)
    # 목: S자로 접혔다가 찌를 때 펴진다
    p0=nk;b1=nk+rz2(u*11,26*(1-nb)+4);b2=b1+rz2(u*11,-46*(1-nb)-16*nb);h=b2+rz2(u*5,-30-20*nb)
    s.grp();s.cap('hfe',p0-u*2,b1,4.4,3.0,k=1,no=.4,nf=.2);s.cap('hfe',b1,b2,3.0,2.4,k=1.6);s.cap('hfe',b2,h,2.4,2.6,k=1)
    for k in range(3): s.grp();s.cap('hfed',p0+f*(2+k)-u*1,p0+f*(4+k*1.6)-u*(9-k),1.4,.4)
    # 머리 = 철도 신호등
    s.push(T(*h)@Rz(J['ha']*.6-q['ht']*.4));s.grp();s.cyl('ink',(1,7.4,0),6.4,.9,.4);s.grp();s.cyl(q.get('lit','glow'),(1,2.0,0),5.2,4.9,.9);s.grp();s.ell('mcl',(1,1.6,0),(2.2,3.0,2.2)) if 0 else None
    for k in range(5): a=k*1.257+.5;s.grp();s.cap('ink',(1+math.cos(a)*5.6,-3,math.sin(a)*5.6),(1+math.cos(a)*5.6,7.4,math.sin(a)*5.6),.42)
    s.grp();s.cyl('ink',(1,-3.6,0),6.4,.8,.3);s.grp();s.cone('hfed',(6,-.6,0),2.6,.3,11.5,M=Rz(-96));s.push(T(5,-2,0)@Rz(-q.get('bk',0)*24));s.cone('hfe',(4.6,-.6,0),1.9,.3,9.4,M=Rz(-94));s.pop()
    s.grp();s.cyl('cond',(.4,9.6,0),7.0,2.6,.7);s.ell('cond',(-.4,12,0),(7.6,2.4,7.4),k=1);s.grp();s.cyl('verm',(.4,8.2,0),7.2,.8,.2);s.grp();s.ply('ink',[(5,8.4),(12.4,6.2),(12.4,5.2),(5,7)],5,r=.4);s.grp();s.sph('brass',(7,10.6,0),1.5)
    s.grp();s.cap('hfed',(-6,6,0),(-15,2-cb*.05,2),1.2,.3);s.cap('hfed',(-6,6,1),(-13,-1,4),1.1,.3);s.pop()
    s.grp();s.cap('cond',J['sR'],J['eR'],3.6,2.8);s.cap('cond',J['eR'],J['hR'],2.8,2.2);s.grp();s.tor('brass',tuple(J['eR']+(J['hR']-J['eR'])*.8),2.7,.6,M=Rx(90));s.grp();s.sph('mcl',J['hR'],2.8)
    # 개표 가위
    s.push(T(*J['hR'])@Rz(J['wa']));s.grp();s.sph('brass',(0,14,0),2.6)
    for k,sg in((0,1),(1,-1)):
        s.push(T(0,14,sg*.9)@Rz(sg*jaw*46));s.grp();s.cap('steel',(0,0,0),(sg*-3.4,-9,0),1.4,1.2);s.arc('steel',(sg*-4.4,-13,0),3.6,1.1,3.1);s.grp();s.ply('steel',[(-1.8*sg,-1),(3.0*sg,1),(5.4*sg,13),(4.4*sg,23),(.4*sg,30),(-.4*sg,22),(.6*sg,12)],1.3,r=.5,pat=7,m2=-1,pp=(.3,));s.pop()
    s.pop();return s
# ── m8 달방아지기: 반달 탈을 쓴 달토끼. 떡메로 달을 찧는다 ──
SR=dict(leg=17,tor=19,sh=8.4,hip=4.4,arm=11.6,nk=8,ank=3)
def rab(q):
    J=body(q,SR);s=Sc();u=J['up'];f=np.array([u[1],-u[0],0]);nk=J['neck'];pel=J['pel'];cb=q.get('cb',10);er_=q.get('ear',0)
    for hp,kn,an,fa,m in((J['pL'],J['kL'],J['aL'],J['fa'][1],'fur'),(J['pR'],J['kR'],J['aR'],J['fa'][0],'fur')): s.grp();s.cap('hanb',hp,kn,5.8,5.0,no=.3,nf=.2);s.cap(m,kn,an,4.0,2.8,k=1);s.push(T(*an)@Rz(fa));s.grp();s.cap(m,(-2.6,-.8,0),(10.5,-1.2,0),2.8,2.4,k=1);s.grp();s.cap('furp',(7,-2.8,0),(11,-2.4,0),1.0);s.pop()
    s.grp();s.sph('fur',tuple(pel-f*10+u*2),4.6,no=.7,nf=.3)
    s.grp();s.cap('hanb',J['sL'],J['eL'],4.6,5.0);s.grp();s.cap('fur',J['eL'],J['hL'],3.0,2.8);s.sph('fur',J['hL'],3.8)
    s.grp();s.ell('fur',tuple(pel+u*6+f*1.6),(11.4,12.4,11),M=Rz(-q['lean']),no=.5,nf=.18);s.cap('fur',nk-u*4,pel+u*6,8,10,k=3)
    # 쪽빛 조끼와 붉은 허리띠
    s.grp();s.cap('hanb',nk-u*3-f*.8,pel+u*7-f*1.4,8.8,11.2,no=.3,nf=.14);s.ell('fur',tuple(pel+u*9+f*9),(5.4,13,5.4),M=Rz(-q['lean']),sub=True);s.grp();s.push(along(pel+u*2,pel+u*5,Z));s.cyl('blood',(0,0,0),11.6,1.8,.5);s.pop()
    for a,z,l in((-cb-8,8,17),(-cb-22,7,14)): p=pel+u*3.4+Z*z-f*2;d=-u*math.cos(math.radians(a))+f*math.sin(math.radians(a));s.grp();s.cap('blood',p,p+d*l*.5,1.7,1.9);s.cap('blood',p+d*l*.5,p+d*l,1.9,.8,k=.6)
    s.grp();s.sph('moon',tuple(pel+u*3.4+f*11.6+Z*3),2.0);s.tor('brass',tuple(pel+u*3.4+f*11.6+Z*3),2.5,.5)
    s.push(T(*J['head'])@Rz(J['ha']));s.grp();s.ell('fur',(0,1.6,0),(8.4,8.0,8.2),no=.4,nf=.25);s.ell('fur',(3,-2.4,0),(6.2,4.8,6.6),k=2)
    # 반달 탈: 눈구멍 하나로만 내다본다
    s.grp();s.ell('kpap',(5.6,.6,0),(4.0,8.0,7.2),pat=9,m2='bone',pp=(6,0,.1));s.grp();s.ell('mcl',(6.8,3.0,0),(3.4,5.0,5.6));s.grp();s.ell('void',(9.2,1.4,2.6),(1.2,1.5,2.4));s.sph('cyan',(9.9,1.4,2.6),.9);s.grp();s.cap('blood',(9.4,-4.2,-2),(9.6,-4.0,2.4),.6);s.grp();s.tor('blood',(0,1.4,0),8.6,.6,M=Rx(90)@Rx(5))
    for z,a,br in((-3.6,-16,0),(3.8,-30,1)):
        a=a-er_-cb*.35;d=np.array([math.sin(math.radians(a)),math.cos(math.radians(a)),z*.06]);p=np.array([-1.5,7.4,z]);e=p+d*15;s.grp();s.cap('fur',p,e,2.7,3.4,no=.3,nf=.3);a2=a-(64 if br else 10)-er_*.6;d2=np.array([math.sin(math.radians(a2)),math.cos(math.radians(a2)),z*.05]);s.cap('fur',e,e+d2*12,3.4,1.5,k=1.4);s.grp();s.cap('furp',p+d*4+np.array([1.8,0,1]),e+np.array([1.8,0,1]),1.0,1.7)
    s.pop()
    s.grp();s.cap('hanb',J['sR'],J['eR'],5.0,5.4);s.grp();s.cap('fur',J['eR'],J['hR'],3.3,3.0);s.sph('fur',J['hR'],4.2)
    # 떡메: 통나무 머리에 달가루가 묻었다
    s.push(T(*J['hR'])@Rz(J['wa']));s.grp();s.cyl('wood',(0,14,0),1.8,30,.5,pat=1,m2='btl',pp=(7,0,.18));s.push(T(0,42,0)@Rz(90));s.grp();s.cyl('wood',(0,0,0),9.4,15,1.2,pat=9,m2=-60,pp=(5,0,.24),no=.5,nf=.1);s.grp();s.cyl('iron',(0,9.4,0),9.9,1.4,.3);s.cyl('iron',(0,-9.4,0),9.9,1.4,.3);s.grp();s.cyl('moon',(0,-15.4,0),8.4,1.0,.6);s.cyl('moon',(0,15.4,0),8.4,1.0,.6);s.pop();s.pop();return s
def mk3():
    R=range;M={}
    I6=(0,6,(13,-8),-64,(12,-10),0,0,1,0,0,0,1,0);K6=lambda *k:[netm(*p) for p in keys6(*k)]
    def n6(**k): d=dict(t=0,lean=6,ra=(13,-8),wa=-64,la=(12,-10),dn=0,mv=0,sp=1,ht=0,curl=0,yk=0,tl=0);d.update(k);return d
    def mixd(a,b,t): return {k:(tuple(p+(q-p)*t for p,q in zip(a[k],b[k])) if isinstance(a[k],tuple) else a[k]+(b[k]-a[k])*t) for k in a}
    def sq(first,*ks):
        o=[first];c=first
        for k in ks:
            e=EZ[k[2] if len(k)>2 else 's']
            for i in range(1,k[0]+1): o.append(mixd(c,k[1],e(i/k[0])))
            c=k[1]
        return [netm(**q) for q in o]
    i0=n6();t1=n6(lean=-14,ra=(-9,12),wa=-78,la=(14,4),dn=7,sp=1.08,ht=-6,tl=1);a1=n6(lean=30,ra=(24,-3),wa=-92,la=(-8,-4),dn=3,sp=1.14,ht=8);a2=n6(lean=26,ra=(20,-8),wa=-100,la=(-6,-6),dn=5,sp=1.12,ht=6)
    t2=n6(lean=-10,ra=(-10,16),wa=42,la=(-8,16),dn=4,sp=1.1,ht=-10,tl=1);s2=n6(lean=22,ra=(20,-12),wa=-142,la=(20,-8),dn=8,sp=1.16,ht=8);up=n6(lean=-16,ra=(4,24),wa=6,la=(8,24),dn=-3,sp=.9,ht=-18)
    M['m6']=dict(yaw=26,W=230,H=170,ox=110,oy=140,sc=.92,a=dict(
        idle=[netm(i/14,6+1.6*sn(i/14-.1),(13+.4*sn(i/14),-8+1.2*sn(i/14-.2)),-64+3*sn(i/14-.25),(12,-10+1.4*sn(i/14-.3)),ht=3*sn(i/14-.3)) for i in R(14)],
        walk=[netm(i/18,11+1.4*cs(2*i/18),(13,-8),-70+3*cs(2*i/18),(13,-9+1.4*cs(2*i/18-.2)),mv=1) for i in R(18)],
        tell=sq(i0,(5,t1,'o'),(2,n6(**{**t1,'wa':-76})),(2,t1)),stab=sq(mixd(t1,a1,.5),(1,a1,'l'),(2,a2,'o'),(3,n6(**{**a2,'dn':6})),(7,i0)),
        tell2=sq(i0,(5,t2,'o'),(2,n6(**{**t2,'wa':48})),(2,t2)),sweep=sq(mixd(t2,s2,.45),(1,s2,'l'),(2,n6(**{**s2,'dn':10,'wa':-150}),'o'),(3,s2),(7,i0)),
        knit=[netm(i/14,12+1.2*sn(2*i/14),(12+3*sn(2*i/14),-3+3*cs(2*i/14)),-40+20*sn(2*i/14),(14-3*sn(2*i/14),-2-3*cs(2*i/14)),dn=4,ht=12) for i in R(14)],
        up=sq(i0,(2,n6(dn=10,lean=16,sp=1.1)),(3,up,'o'),(3,n6(**{**up,'curl':.8,'sp':.8}))),
        hang=[netm(i/14,-10+3*sn(i/14),(6,22),4+3*sn(i/14),(14,-4+3*sn(i/14-.1)),sp=.8,curl=1,ht=14+3*sn(i/14-.2)) for i in R(14)],
        drop=sq(n6(curl=1,lean=14,ra=(12,-12),wa=-172,la=(12,8),sp=.8),(2,n6(curl=.5,lean=20,ra=(12,-14),wa=-176,la=(-8,14),sp=1.1))),
        land=sq(n6(dn=15,lean=26,ra=(14,-12),wa=-174,la=(-6,10),sp=1.24),(2,n6(dn=17,lean=28,ra=(14,-13),wa=-174,la=(-6,8),sp=1.26),'o'),(8,i0)),
        spin=[netm(i/12,4,(18,2),-88,(-16,4),dn=6,sp=1.1,ht=0) for i in R(12)],
        roar=sq(i0,(3,n6(dn=8,lean=22,ht=16)),(4,n6(lean=-18,ra=(-6,18),wa=30,la=(-4,18),dn=-4,sp=1.16,ht=-22),'o'),(1,n6(lean=-16,ra=(-6,18),wa=33,la=(-4,18),dn=-3,sp=1.16,ht=-21)),(1,n6(lean=-18,ra=(-6,18),wa=30,la=(-4,18),dn=-4,sp=1.16,ht=-22))),
        stun=[netm(i/12,30+2*sn(i/12),(8,-13),-150,(6,-14),dn=15+.8*sn(i/12),sp=1.25,ht=22+4*sn(i/12-.2),eye=i%4<2) for i in R(12)],
        tug=[netm(i/12,-10-3*sn(i/12)-sn(3*i/12),(16,2+sn(3*i/12)),-40,(18,3+sn(3*i/12)),dn=5+.8*sn(3*i/12),sp=1.12,yk=1,ht=-6+4*sn(i/12-.2)) for i in R(12)],
        tugh=[netm(i/14,-22-4*cs(2*i/14),(10,8),-20,(12,8),dn=3,mv=-1,sp=1.1,ht=-14) for i in R(14)],
        tugd=[netm(i/12,28+3*sn(2*i/12),(18,3+1.6*sn(3*i/12)),-70,(19,3+1.6*sn(3*i/12)),dn=9+sn(3*i/12),sp=1.2,yk=1,ht=-10+4*sn(2*i/12)) for i in R(12)],
        tugw=sq(n6(dn=8,lean=26),(3,n6(lean=-20,ra=(8,22),wa=0,la=(8,22),curl=.4,dn=-6),'o'),(4,n6(lean=-34,ra=(-6,24),wa=40,la=(-8,22),curl=1,dn=-8)),(3,n6(lean=-26,ra=(-8,22),wa=60,la=(-10,20),curl=1,dn=-5)))))
    F=dict(fr=(9,0,0),fl=(-8,0,0));C=lambda **k:P(**{**F,**k});V=lambda v:[cond(q) for q in lag(v)]
    def ci(t): c=sn(t-.14);return C(py=-2+.8*sn(t),px=.3*sn(t+.1),lean=9-1.4*c,tw=2*c,hr=(9,-17+.9*c,4),wa=-128+3*sn(t-.2),hl=(-4,-19+.7*c,-3),ht=3*sn(t-.25),cb=9+3*sn(t-.3),nb=.1+.06*sn(t-.2),jaw=.12+.05*sn(t))
    def cw(t): return P(py=-3+2.2*cs(2*(t-.3)),lean=13+2*cs(2*t),tw=9*cs(t),fr=gait(t,20,15,.56,34),fl=gait(t+.5,20,15,.56,34),hr=(9-3*cs(t),-16,4),wa=-126+5*cs(2*t),hl=(-4+7*cs(t),-18,-3),cb=22+5*cs(2*(t-.4)),ht=-3*cs(2*(t-.1)),nb=.16+.12*cs(2*(t-.2)))
    I=ci(0);c1=C(py=-11,px=-4,lean=-5,tw=-34,hr=(-9,2,4),wa=-84,hl=(14,3,-3),nb=0,jaw=1.0,cb=4);c1o={**c1,'px':-6,'jaw':1.1,'lean':-9};c2=C(fr=(19,0,0),fl=(-14,0,-34),py=-12,px=9,lean=30,tw=26,hr=(24,-1,4),wa=-92,hl=(-14,-2,-3),nb=.5,jaw=.9,cb=40);c3={**c2,'jaw':0,'py':-13,'lean':33}
    k0=C(py=-4,lean=-16,hr=(6,-14,4),wa=-130,hl=(-10,2,-4),nb=0,ht=-16,cb=2);k1=C(py=-6,px=5,lean=30,hr=(-6,-14,4),wa=-150,hl=(-12,4,-4),nb=1,ht=10,bk=.5,cb=34)
    l0=C(py=-14,lean=22,hr=(8,-18,4),wa=-140,hl=(-9,-12,-3),cb=6);l1=P(py=0,lean=6,fr=(6,16,-20),fl=(-4,8,-40),hr=(8,-8,4),wa=-110,hl=(-15,7,-4),cb=58,nb=.4);l2=P(py=0,lean=-4,fr=(7,20,-10),fl=(3,17,-20),hr=(7,14,4),wa=-14,hl=(-14,10,-4),cb=30,nb=.2,jaw=.9);l3=P(lean=14,fr=(4,6,-20),fl=(-3,8,-40),hr=(8,-15,4),wa=-176,hl=(-13,12,-4),cb=70,nb=.6,jaw=.2);ld=C(py=-19,lean=27,hr=(9,-14,4),wa=178,hl=(-10,-4,-3),cb=46,nb=.4,jaw=0)
    w0=C(py=-1,lean=-8,hr=(8,-16,4),wa=-130,hl=(9,8,-1),nb=.1,ht=-10,cb=8,lit='redl');sg=C(py=0,lean=-4,hr=(5,17,4),wa=6,hl=(-6,-18,-3),nb=.6,ht=-8,cb=10,lit='redl');fk=C(py=-3,px=-2,lean=-16,tw=-20,fr=(22,30,40),hr=(-8,-12,4),wa=-160,hl=(10,-6,-3),cb=24,nb=.2);fk0=C(py=-5,px=-3,lean=-4,tw=16,fr=(2,20,-20),hr=(-6,-14,4),wa=-150,hl=(8,-8,-3),cb=8)
    M['m7']=dict(yaw=28,W=230,H=190,ox=98,oy=158,sc=.84,a=dict(idle=[cond(ci(i/16)) for i in R(16)],walk=[cond(cw(i/18)) for i in R(18)],tell=V(keys(mix(I,c1,.3),(4,c1o,'o'),(2,c1),(2,c1o))),snip=V(keys(mix(c1,c2,.6),(1,c2,'l'),(1,c3,'l'),(3,{**c3,'jaw':.12}),(8,I))),tellp=V(keys(mix(I,k0,.3),(4,k0,'o'),(3,{**k0,'lean':-18}))),peck=V(keys(mix(k0,k1,.6),(1,k1,'l'),(2,{**k1,'py':-7}),(6,I))),
        leap=V(keys(l0,(3,l1,'o'),(4,l2))),hover=[cond({**l2,'hl':(-14,10+5*sn(2*i/10),-4),'cb':30+8*sn(2*i/10-.2),'fl':(3+2*sn(i/10),17,-20)}) for i in R(10)],dive=V(keys(mix(l2,l3,.5),(2,l3),(2,{**l3,'cb':84}))),land=V(keys(ld,(2,{**ld,'py':-20}),(9,I))),whis=V(keys(mix(I,w0,.4),(4,w0,'o'),(6,{**w0,'lean':-12,'ht':-14}),(4,w0))),sign=V(keys(mix(I,sg,.35),(4,sg,'o'),(7,{**sg,'hr':(4,17.4,4)}),(6,I))),tellk=V(keys(mix(I,fk0,.4),(4,fk0,'o'))),kick=V(keys(mix(fk0,fk,.6),(1,fk,'l'),(3,{**fk,'lean':-18}),(7,I))),
        thr=V(keys(C(py=-5,lean=-12,tw=-36,hr=(-13,8,4),wa=70,hl=(12,2,-2),nb=.1,cb=4),(1,C(py=-7,px=5,lean=24,tw=28,hr=(20,4,4),wa=-70,hl=(-10,-4,-3),nb=.5,cb=40),'l'),(3,C(py=-8,px=5,lean=28,tw=34,hr=(17,-6,4),wa=-110,hl=(-11,-4,-3),nb=.5,cb=34),'o'),(7,I))),
        spin=[cond(P(rot=-30*i,lean=20,cb=60,fr=(7,16,-30),fl=(1,18,-50),hr=(16,2,4),wa=-90,hl=(-12,6,-3),nb=.4,jaw=.8)) for i in R(12)],roar=V(keys(I,(3,C(py=-9,lean=28,nb=.8,ht=18,hr=(6,-18,4),wa=-150,hl=(4,-18,-3))),(4,C(py=1,lean=-20,nb=1,ht=-26,hr=(-6,14,4),wa=36,hl=(-14,12,-4),bk=1.3,jaw=1,cb=20,lit='redl'),'o'),(2,C(py=1,lean=-18,nb=1,ht=-24,hr=(-6,14,4),wa=40,hl=(-14,12,-4),bk=1.1,jaw=.9,cb=22,lit='redl')))),
        stun=[cond(C(py=-23+.7*sn(i/12),lean=30+2*sn(i/12),ht=24+4*sn(i/12-.2),hr=(8,-18,4),wa=-140,hl=(4,-18,-3),fr=(12,0,0),fl=(-12,0,-40),nb=.7,cb=8,lit='ink' if i%5==0 else 'glow')) for i in R(12)],
        tug=V([C(py=-10+.7*sn(3*i/12),lean=-15-2.4*sn(i/12)-.8*sn(3*i/12),tw=-14,fr=(18,0,12),fl=(-8,0,0),hr=(14,2+.7*sn(3*i/12),4),wa=-160,hl=(15,-2+.7*sn(3*i/12),-2),nb=.7,ht=-8+4*sn(i/12),cb=6) for i in R(12)]),tugh=V([P(py=-8+2*cs(2*i/14),lean=-28-5*cs(2*i/14),fr=(gait(-i/14,11,8,.6,8)[0]+5,gait(-i/14,11,8,.6,8)[1],8),fl=(gait(-i/14+.5,11,8,.6,8)[0]-2,gait(-i/14+.5,11,8,.6,8)[1],2),hr=(11,6,4),wa=-170,hl=(11,3,-2),nb=.3,ht=-16,cb=-2) for i in R(14)]),tugd=V([C(py=-14+.8*sn(3*i/12),lean=30+3*sn(2*i/12),fr=(8,0,0),fl=(-17,0,-40),hr=(17,5+1.6*sn(3*i/12),4),wa=-140,hl=(17,2+1.6*sn(3*i/12),-2),nb=1,ht=-6+4*sn(2*i/12),cb=46) for i in R(12)]),
        tugw=V(keys(C(py=-12,lean=30,nb=1),(3,P(rot=-12,lean=4,fr=(4,8,-30),fl=(-8,6,-50),hr=(12,14,4),wa=-60,hl=(-12,12,-3),nb=.6,cb=30),'o'),(4,P(rot=36,lean=-20,fr=(14,14,0),fl=(4,9,-30),hr=(4,18,4),wa=0,hl=(-14,14,-3),nb=.8,cb=80,bk=1)),(3,P(rot=58,lean=-24,fr=(15,12,0),fl=(6,14,-20),hr=(-6,18,4),wa=30,hl=(-15,10,-3),nb=.9,cb=96,bk=1))))))
    G_=dict(fr=(10,0,0),fl=(-9,0,0));B=lambda **k:P(**{**G_,**k});U=lambda v:[rab(q) for q in lag(v)]
    def ri_(t): c=sn(t-.13);return B(py=-2.6+1.0*sn(t),lean=6-1.6*c,tw=2*c,hr=(7,-3+1.1*c,5),wa=52+3*sn(t-.2),hl=(9,-12+.9*c,-2),ht=2.4*sn(t-.24),cb=8+3*sn(t-.3),ear=4*sn(t-.35))
    def rh(t): # 깡충 걸음: 두 발로 뛴다
        k=t%1;a=max(0,math.sin(k*math.pi*1.25-.4)) if k<.92 else 0;return P(py=-6+9*a,lean=20-10*a,fr=(9*cs(k-.55)+2,9*a,-26*a),fl=(9*cs(k-.6)-6,8*a,-34*a),hr=(6,-3+3*a,5),wa=54+10*a,hl=(8,-10+5*a,-2),cb=16+30*a,ear=26*a-6,ht=-4*a)
    J0=ri_(0);h1=B(py=-4,lean=-18,tw=-22,hr=(-5,15,5),wa=36,hl=(2,14,1),cb=-2,ear=-14,ht=-8);h1o={**h1,'lean':-22,'wa':46};h2=B(py=-9,px=4,lean=34,tw=14,hr=(17,-7,5),wa=-112,hl=(14,-7,1),cb=34,ear=30,ht=10);h3={**h2,'py':-10.4,'lean':37,'wa':-118}
    v1=B(py=-7,lean=10,tw=-54,hr=(-13,-4,5),wa=98,hl=(-2,-7,3),cb=6,ear=-10);v1o={**v1,'tw':-64,'wa':106};v2=B(py=-8,px=4,lean=16,tw=34,hr=(17,-2,5),wa=-92,hl=(12,-3,1),cb=34,ear=24);v3=B(py=-6,px=3,lean=2,tw=56,hr=(4,3,5),wa=-20,hl=(3,2,1),cb=22,ear=10)
    j0=B(py=-9,lean=26,hr=(2,-2,5),wa=84,hl=(2,-12,1),cb=8,ear=-12);j1=P(py=2,lean=0,fr=(5,-1,-40),fl=(-7,-2,-56),hr=(-2,16,5),wa=30,hl=(4,15,1),cb=44,ear=34);j2=P(py=1,lean=-14,fr=(9,8,-10),fl=(-2,8,-40),hr=(-4,16,5),wa=48,hl=(2,15,1),cb=18,ear=10);j3=P(lean=36,fr=(6,9,-20),fl=(-6,10,-50),hr=(14,-6,5),wa=-124,hl=(11,-7,1),cb=62,ear=56);jl=B(py=-12,lean=36,hr=(15,-9,5),wa=-128,hl=(12,-9,1),cb=40,ear=40,ht=8)
    M['m8']=dict(yaw=28,W=220,H=180,ox=100,oy=146,sc=.86,a=dict(idle=[rab(ri_(i/16)) for i in R(16)],walk=[rab(rh(i/16)) for i in R(16)],tell=U(keys(mix(J0,h1,.3),(5,h1o,'o'),(2,h1),(2,h1o))),pound=U(keys(mix(h1,h2,.55),(1,h2,'l'),(1,h3,'o'),(3,h2),(7,J0))),tellw=U(keys(mix(J0,v1,.3),(5,v1o,'o'),(2,v1),(2,v1o))),swing=U(keys(mix(v1,v2,.5),(1,v2,'l'),(2,v3,'o'),(3,{**v3,'cb':8}),(7,J0))),
        crouch=U(keys(mix(J0,j0,.4),(3,j0,'o'),(2,{**j0,'py':-10}))),leap=U(keys(j1,(4,j2,'o'),(3,{**j2,'ear':0}))),fall=U(keys(mix(j2,j3,.5),(2,j3),(2,{**j3,'cb':74,'ear':66}))),land=U(keys(jl,(2,{**jl,'py':-13}),(9,J0))),
        spin=[rab(P(rot=0,py=-6,lean=8,hr=(15,1,5),wa=-90,hl=(12,0,1),fr=(9,0,0),fl=(-9,0,0),cb=40,ear=30)) for i in R(12)],roll=[rab(P(rot=-30*i,lean=34,cb=30,ear=60,fr=(7,10,-30),fl=(3,11,-50),hr=(9,-6,5),wa=-60,hl=(9,-7,-1))) for i in R(12)],
        chant=[rab(B(py=-4+1.4*abs(sn(i/16)),lean=4+6*sn(2*i/16),hr=(9,2+9*cs(2*i/16),5),wa=-60+50*cs(2*i/16),hl=(8,1+9*cs(2*i/16),0),cb=10+6*sn(2*i/16),ear=12*sn(2*i/16-.2),ht=4*sn(2*i/16))) for i in R(16)],
        thr=U(keys(B(py=-5,lean=-14,tw=-34,hr=(5,-3,5),wa=48,hl=(-9,9,-3),cb=0,ear=-14),(1,B(py=-7,px=4,lean=24,tw=26,hr=(2,-3,5),wa=66,hl=(17,2,-2),cb=36,ear=30),'l'),(8,J0))),
        roar=U(keys(J0,(3,B(py=-9,lean=24,hr=(5,-3,5),wa=66,hl=(6,-12,-1),ht=16,ear=-16)),(4,B(py=1,lean=-18,hr=(-2,17,5),wa=20,hl=(-10,13,-4),ht=-20,ear=-30,cb=12),'o'),(2,B(py=1,lean=-16,hr=(-2,17,5),wa=24,hl=(-10,13,-4),ht=-18,ear=-26,cb=14)))),
        stun=[rab(B(py=-13+.8*sn(i/12),lean=26+2*sn(i/12),ht=20+4*sn(i/12-.2),hr=(8,-12,5),wa=-150,hl=(5,-13,-1),fr=(13,0,10),fl=(-9,0,-20),ear=60+5*sn(i/12-.3),cb=6)) for i in R(12)],
        tug=U([B(py=-6+.7*sn(3*i/12),lean=-14-2*sn(i/12)-.8*sn(3*i/12),tw=-12,fr=(14,0,12),fl=(-8,0,0),hr=(13,1+.8*sn(3*i/12),5),wa=-160,hl=(14,-1+.8*sn(3*i/12),-1),ht=-6,ear=10+8*sn(2*i/12),cb=4) for i in R(12)]),tugh=U([P(py=-4+1.6*cs(2*i/14),lean=-25-4*cs(2*i/14),fr=(gait(-i/14,8,5,.6,8)[0]+4,gait(-i/14,8,5,.6,8)[1],8),fl=(gait(-i/14+.5,8,5,.6,8)[0]-2,gait(-i/14+.5,8,5,.6,8)[1],2),hr=(10,6,5),wa=-170,hl=(10,4,-1),ht=-14,ear=-20+6*sn(2*i/14),cb=-4) for i in R(14)]),tugd=U([B(py=-8+.8*sn(3*i/12),lean=28+3*sn(2*i/12),fr=(8,0,0),fl=(-13,0,-40),hr=(15,4+1.5*sn(3*i/12),5),wa=-150,hl=(15,2+1.5*sn(3*i/12),-1),ht=-8,ear=50+8*sn(3*i/12),cb=44) for i in R(12)]),
        tugw=U(keys(B(py=-8,lean=28,ear=40),(3,P(rot=-12,lean=4,fr=(3,7,-30),fl=(-7,5,-50),hr=(12,14,5),wa=-60,hl=(8,14,-1),ear=20,cb=30),'o'),(4,P(rot=34,lean=-20,fr=(13,10,0),fl=(4,7,-30),hr=(4,17,5),wa=0,hl=(-10,13,-3),ear=70,cb=80)),(3,P(rot=56,lean=-24,fr=(14,9,0),fl=(6,11,-20),hr=(-5,17,5),wa=30,hl=(-14,9,-3),ear=80,cb=96))))))
    return M
def keys6(*k): return keys(*k)
def _jb(a): s,m,yw=a;return shade(raw(s,m[0],m[1],m[2],m[3],m[4],yw,7,2,far=360,ao=1.3,smax=64))
if __name__=='__main__':
    from multiprocessing import Pool;t0=time.time();only=[x for x in sys.argv[1:] if x[0]=='m'];pv='pv' in sys.argv;M=mk3()
    with Pool(2) as pool:
        for n,m in M.items():
            if only and n not in only: continue
            A=Atlas(2048);c=(m['W'],m['H'],m['ox'],m['oy'],m['sc']);L=[('turn',m['a']['idle'][0],y) for y in(56,80)]+[(an,s,m['yaw']+(i*30 if an=='spin' and n!='m7' else 0)) for an,fs in m['a'].items() for i,s in enumerate(fs) if not pv or i in(len(fs)//2,)]
            v=[]
            for (an,s,y),(rgb,nm) in zip(L,pool.map(_jb,[(s,c,y) for an,s,y in L],chunksize=2)): A.add(an,rgb,nm,m['ox'],m['oy']);v.append(rgb)
            if pv: sheet(v,1,7).save(f'out/pv_{n}.png');print(n,len(v),round(time.time()-t0),[a for a,_,_ in L]);continue
            print(n,A.save('out/'+n),len(A.fr),round(time.time()-t0),flush=True)
