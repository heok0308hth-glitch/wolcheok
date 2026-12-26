from rig import *
S=dict(leg=20.5,tor=12.5,sh=3.7,hip=1.9,arm=7.0,nk=5.4,ank=2.4);YAW=30
KEYE={'k':'#04050a','g':'#ffcf6a!','v':'#ff6a3c!'}
for a in [('coat','#08201f','#12423c','#22705e','#4aa07c','#a4dcae'),('coatd','#051614','#0b2c2a','#174a42','#2c6e5c'),('lin','#4a0c1e','#8a1826','#c93a2c','#f27a48'),('muf','#6a6680','#b0abb2','#e8e2d4','#fffdf2'),('mufd','#4a4660','#77748a','#aca8ac','#d8d3c8'),('trs','#141220','#262234','#3e384a','#645c68'),('btl','#0c090d','#1e161a','#3a2a2a','#6b4f42','#a88462'),('hatm','#071c1c','#10393a','#1d5e56','#3c8c74','#94ccaa'),('void','#020308','#03040a','#05060d','#070912'),('glv','#0f0b10','#251a1c','#453030','#75543f')]: mat(a[0],*a[1:],shiny={'btl':.7,'hatm':.5,'coat':.25}.get(a[0],0),rim=1.9 if a[0] in('coat','hatm','trs') else 1,lift=.6 if a[0]=='muf' else 0)
def hand(s,p,big=1.7): s.sph('glv',p,big)
def rod(s,bend=0):
    s.cyl('btl',(0,-2,0),.85,5,.3);s.cyl('brass',(0,-6.5,0),1.0,.7,.3);s.cyl('iron',(-1.5,2.4,0),1.8,1.0,.4,M=Rx(90));s.cyl('brass',(-1.5,2.4,1.0),.9,.6,.2,M=Rx(90));pr=np.array([0,3.,0])
    for i in range(1,10):
        t=i/9;p=np.array([bend*t*t*9,3+t*33,0]);s.cap('brass' if i in(3,6) else 'pole',pr,p,.85-.45*(i-1)/9,.85-.45*t);pr=p
def weapon(s,w,J,q):
    s.push(T(*J['hR'])@Ry(q['wz'])@Rz(J['wa']));s.grp()
    if w=='knife': # 참치 해체용 장도
        s.cyl('btl',(0,-2,0),.95,4.6,.4,pat=9,m2='muf',pp=(2.4,0,.62));s.cyl('brass',(0,2.9,0),1.3,.5,.2);s.grp()
        s.ply('steel',[(-1.1,3.2),(1.2,3.2),(1.7,12),(1.8,22),(1.0,29),(-1.0,34),(-1.0,24),(-1.3,12)],.6,r=.2,pat=7,m2=-1,pp=(.4,))
    elif w=='anchor':
        s.rope('btl',(0,-9,0),(0,17,0),1.0,1.0,amp=.35,tw=1.3);s.cyl('iron',(0,17,0),1.6,3,.5);s.grp();s.box('iron',(0,23,0),(1.5,6,1.5),.5);s.arc('iron',(0,16.5,0),12,2.4,1.15,1.2,k=1.5);s.arc('iron',(0,16.5,0),12,1.2,1.15,2.4,k=1.5)
        for x in(-1,1): s.ply('steel',[(x*13.4,24.5),(x*6.4,23.6),(x*10.8,16)],1.0,r=.3)
        s.grp();s.tor('brass',(0,13.6,0),2.6,.7,M=Ry(70));s.rope('muf',(0,8,0),(0,12,0),1.4,1.4,amp=.3,tw=3)
    elif w=='harpoon':
        s.box('btl',(0,2,0),(1.1,7,1.1),.4);s.box('btl',(-1.6,-4,0),(1.3,3,.9),.5,M=Rz(28));s.cyl('steel',(.4,12,0),.85,9,.3);s.tor('brass',(-1.7,4.4,0),2.0,.8);s.box('brass',(.2,9.4,0),(1.4,.5,1.4),.2);s.grp()
        if q.get('arrow',1): s.cyl('iron',(.4,23,0),.5,5,.1);s.ply('steel',[(.4,33),(-1.8,26.5),(.4,28),(2.6,26.5)],.6,r=.2)
    elif w=='rod': rod(s,q.get('bend',0))
    s.pop()
def carry(s,rig,nk,u,f):
    a=math.degrees(math.atan2(-u[0],u[1]));s.grp();s.push(T(*(nk-u*5-f*4.6+np.array([0,0,2])))@Rz(a+31)@T(0,-12,0));rod(s);s.pop()
    if rig=='knife':
        s.grp();s.push(T(*(nk-u*12.4-f*1.6+np.array([0,0,4.6])))@Rz(a+116));s.box('btl',(0,9,0),(1.15,11,.8),.4);s.box('brass',(0,18.6,0),(1.3,1.0,.95),.3);s.box('brass',(0,-1.6,0),(1.4,.6,1.0),.3);s.cyl('btl',(0,-5,0),.85,3.2,.4,pat=9,m2='muf',pp=(2.4,0,.62));s.pop()
    elif rig=='anchor':
        s.grp();s.push(T(*(nk-u*8-f*6.4+np.array([0,0,.6])))@Rz(a+21)@T(0,-5,0)@Ry(-20));s.cap('iron',(0,-8,0),(0,13,0),1.0,1.3);s.arc('iron',(0,3,0),10,1.1,1.1,2.1,k=1.4);s.arc('iron',(0,3,0),10,2.1,1.1,1.1,k=1.4);s.tor('brass',(0,-9.6,0),2,.6);s.pop()
    elif rig=='harpoon':
        s.grp();s.push(T(*(nk-u*8-f*5.4+np.array([0,0,3.0])))@Rz(a-34));s.box('btl',(0,-6,0),(1.3,5,1.0),.5);s.cyl('steel',(0,4,0),.9,8,.3);s.tor('brass',(-1.5,-1,0),1.9,.7);s.ply('steel',[(0,18),(-1.7,11.5),(0,13),(1.7,11.5)],.6,r=.2);s.pop()
def draw(q,w=None,back=None):
    J=body(q,S);s=Sc();u=J['up'];f=np.array([u[1],-u[0],0]);nk=J['neck'];pel=J['pel'];Z=np.array([0,0,1.])
    for k,(hp,kn,an) in enumerate(((J['pL'],J['kL'],J['aL']),(J['pR'],J['kR'],J['aR']))):
        s.grp();s.cap('trs',hp,kn,2.5,1.9);s.cap('trs',kn,an+np.array([0,2,0]),1.95,1.6,k=.8);s.grp();s.push(T(*an)@Rz(J['fa'][1-k]))
        s.cone('btl',(0,3.6,0),1.75,2.15,3.2);s.cap('btl',(0,-.4,0),(3.3,-1.1,0),1.75,1.25,k=1);s.box('ink',(1.3,-2.1,0),(3.3,.5,1.6),.3);s.grp();s.tor('brass',(0,5.2,0),2.2,.4,M=Rx(90));s.pop()
    # 먼 쪽 팔
    s.grp();s.cap('coatd',J['sL'],J['eL'],2.0,1.75);s.cap('coatd',J['eL'],J['hL'],1.75,2.3,k=.8);s.grp();hand(s,J['hL']+(J['hL']-J['eL'])*.2,1.5)
    # 우의 자락: 뒤 갈라진 두 폭 + 앞섶. cb=뒤로 날림, cf=앞으로
    cb,cf=q.get('cb',9),q.get('cf',4);ln_=q.get('cl',15.5);wst=pel+u*2.2
    def tail(a,z,l,m,w1,w2,bn=0):
        p=wst+f*(-1.2 if a<0 else 1.0)+Z*z*.55;ang=math.radians(a);d=-u*math.cos(ang)+f*math.sin(ang);d2=-u*math.cos(ang*1.35+bn)+f*math.sin(ang*1.35+bn);mid=p+d*l*.5+Z*z*.35;e=mid+d2*l*.5+Z*z*.2;s.cap(m,p,mid,2.6,w1,k=1.6);s.cap(m,mid,e,w1,w2,k=1.6)
    s.grp();tail(-cb*1.25-8,-2.6,ln_,'coatd',2.6,2.9);tail(cf+5,-2.4,ln_*.86,'coatd',2.3,2.2)
    s.grp();tail(-cb*.55-1,-.6,ln_*.92,'lin',2.6,2.6)
    s.grp();tail(-cb-6,2.5,ln_*1.06,'coat',2.7,3.0);tail(-cb*.4+2,3.3,ln_*.98,'coat',2.4,2.4);tail(cf+1,2.3,ln_*.90,'coat',2.2,1.9)
    # 몸통
    s.grp();s.cap('coat',nk-u*2.6,pel+u*2.4,3.7,3.3,no=.25,nf=.22);s.cap('coat',pel+u*2.4,pel-u*1,3.3,3.9,k=1);s.grp();s.cap('muf',nk-u*3.4+Z*3.6-f*.6,pel+u*4+Z*3.5-f*.4,.34);s.grp();s.cap('lin',nk-u*2.4+f*3.1+Z*1.2,pel+u*3.6+f*3.3+Z*1.0,.95);s.cap('muf',nk-u*2.8+f*3.5+Z*.2,pel+u*5+f*3.6+Z*.2,.5)
    s.grp();s.push(along(pel+u*2.2,pel+u*4.2,Z));s.cyl('btl',(0,0,0),3.75,.95,.2);s.pop();s.grp();s.push(along(pel+u*2.4+f*3.0+Z*2.0,pel+u*4+f*3.0+Z*2.0,f+Z*.8));s.box('brass',(0,0,.8),(1.1,1.0,.5),.2);s.pop()
    s.grp();s.push(along(pel+u*1.2-f*.2+Z*4.0,pel+u*3-f*.2+Z*3.8,Z));s.box('btl',(0,-1.2,0),(1.9,1.9,1.0),.5);s.box('brass',(0,-.6,1),(.5,.5,.2),.1);s.pop()
    s.grp();s.cap('btl',nk-u*1.5-f*2.6+Z*2.6,pel+u*4+f*3.4+Z*1.2,.7);# 멜빵
    if back and w!='rod': carry(s,None if w else back,nk,u,f)
    # 목도리(코까지) — 뒤 꼬리는 엔진이 천으로 계산
    s.grp();s.push(along(nk-u*.6,nk+u*2));s.tor('muf',(0,.3,0),3.1,1.6,M=Rx(90)@Rx(5));s.tor('muf',(.5,2.2,0),2.7,1.45,M=Rx(90)@Ry(8),k=.4);s.sph('mufd',(-3.6,.2,1.4),1.7,k=.6);s.pop()
    # 머리: 얼굴은 챙 그늘 속 어둠뿐
    s.push(T(*J['head'])@Rz(J['ha']));s.grp();s.ell('void',(.3,-.2,0),(4.0,4.3,3.8));s.grp();s.ell('coatd',(-1.3,-.6,0),(3.7,4.4,4.1))
    # 어부 방수모: 앞챙은 짧게 눌러 얼굴을 덮고, 뒤챙은 목덜미까지 길게 흘러내린다
    s.push(T(-.2,1.6,0)@Rz(-10));s.grp();s.ell('hatm',(-.3,2.2,0),(5.0,4.3,5.0));s.cap('hatm',(-.3,5.2,0),(-2.6,7.0,0),2.0,1.0,k=1.6)
    s.grp();s.cone('hatm',(.6,.1,0),6.9,4.7,1.5,th=.55);s.ply('hatm',[(4.4,1.4),(8.6,-1.3),(8.4,-2.4),(3.8,-.4)],3.9,r=.5);s.grp()
    for z,l in((-3.4,9.6),(0,12.4),(3.4,10.4)): s.cap('hatm',(-3.6,.6,z),(-7.2,-l*.52,z*1.15),2.3,2.4,fl=1.0,k=1.4);s.cap('hatm',(-7.2,-l*.52,z*1.15),(-9.2-q.get('cb',9)*.03,-l+q.get('cb',9)*.06,z*1.2),2.4,1.0,k=1.4)
    s.grp();s.tor('muf',(.1,1.3,0),5.15,.42,M=Rx(90)@Ry(4));s.grp();s.cyl('brass',(2.6,2.6,4.0),1.0,.5,.2,M=Rx(80));s.pop();s.pop()
    # 가까운 팔
    s.grp();s.cap('coat',J['sR'],J['eR'],2.35,1.95);s.cap('coat',J['eR'],J['hR'],1.95,2.6,k=.8);s.ell('coat',J['sR']+u*.2,(2.9,2.3,2.4),k=1.2);d=J['hR']-J['eR'];d=d/max(np.linalg.norm(d),1e-6);s.grp();s.cap('lin',J['hR']-d*.1,J['hR']+d*.35,2.35,2.2);s.grp();J['hR']=J['hR']+d*1.7;hand(s,J['hR'],1.75)
    if w: weapon(s,w,J,q)
    return s,J
def frame(q,w=None,back=None,W=140,H=130,ox=66,oy=96,yaw=YAW,scale=1.0,face=True):
    if q.get('hr') and 'cb' not in q: # 자락은 몸이 기운 만큼 저절로 처진다
        q={**q,'cb':9+max(0,q['lean'])*.55,'cf':4+max(0,-q['lean'])*.5}
    s,J=draw(q,w,back);g=raw(s,W,H,ox,oy,scale,q.get('yaw',yaw),5);rgb,nm=shade(g);return rgb,nm,J

def cyc(fn,n): return [fn(i/n) for i in range(n)]
sn=lambda t:math.sin(2*math.pi*t);cs=lambda t:math.cos(2*math.pi*t)
def idle(t):
    b=sn(t);c=sn(t-.12);d=sn(t-.22) # 골반 → 가슴·어깨 → 머리·손 → 자락 순서로 늦게 따라온다
    return P(py=-.7+.55*b,px=.25*sn(t+.1),lean=2.2-1.1*c,tw=1.5*c,hr=(1.5+.2*d,-9.6+.75*c,2.2),hl=(3+.2*d,-9.4+.75*c,-1.2),fr=(3,0,0),fl=(-2.6,0,0),ht=1.4*d,cb=10+2.6*d,cf=4.5-1.4*d,er=-1,el=-1)
RD,RS_=.34,13.0
def run(t):
    a=cs(t-.03);up=cs(2*(t-.42));fr=gait(t,RS_,9.5,RD,52);fl=gait(t+.5,RS_,9.5,RD,52);k=math.cos(2*math.pi*t)
    return P(py=-2.7+1.7*up,px=0,lean=19+2*cs(2*t),cb=42+8*cs(2*(t-.62)),cf=9+11*cs(t-.08),cl=16.3,tw=13*a,fr=(fr[0]-1,fr[1],fr[2]),fl=(fl[0]-1,fl[1],fl[2]),hr=(-8.2*k+1,-6.4+1.9*abs(k)-1.0*(k>0)*k,2),hl=(8.2*k+1.5,-6.2+1.9*abs(k)+1.0*(k<0)*k,-1),ht=-3-1.5*cs(2*(t-.1)))
def walk(t):
    fr=gait(t,9.5,3.2,.62,26);fl=gait(t+.5,9.5,3.2,.62,26);return P(py=-1.5+.8*cs(2*(t-.31)),px=.2,lean=4+1*cs(2*t),tw=6*cs(t),fr=fr,fl=fl,hr=(-4.6*cs(t)+.6,-9.2+.5*abs(cs(t)),2),hl=(4.6*cs(t)+1,-9.2+.5*abs(cs(t)),-1),cb=16+4*cs(2*(t-.2)),cf=6+5*cs(t),ht=1*cs(2*(t-.15)))
def seq(*k):
    """(프레임수, 포즈, 이징) 목록을 잇는다"""
    o=[k[0][1]]
    for a,b in zip(k,k[1:]):
        for i in range(1,b[0]+1): o.append(mix(a[1],b[1],EZ[b[2] if len(b)>2 else 's'](i/b[0])))
    return o
J1=P(cb=6,cf=2,py=1,lean=6,fr=(4,3,-10),fl=(-3,-1,-40),hr=(4,3,3),hl=(-3,-5,-2),cy=0)
J2=P(cb=24,cf=16,py=0,lean=3,fr=(4.5,4,0),fl=(-1.5,1,-30),hr=(5,-2,3),hl=(-5,-3,-2))
J3=P(cb=58,cf=34,cl=14,py=0,lean=-2,fr=(4,2.5,8),fl=(-3.5,3,-20),hr=(4,6,4),hl=(-6,5,-3),eye=1)
LD=P(cb=40,cf=20,py=-6,lean=22,fr=(5,0,0),fl=(-5,0,0),hr=(6,-8,3),hl=(-5,-6,-2),ht=6)
DS=P(cb=34,cf=-18,cl=17,py=-4,lean=52,fr=(-8,5,-60),fl=(-13,7,-75),hr=(-9,-3,3),hl=(-8,-5,-2),ht=30,eye=1)
# ── 힘겨루기 ── 버티기 · 당기기 · 끌려가기 · 낚아채기. 낚싯대는 힘이 실린 만큼 휜다
def tug(t): # 버티기: 뒤꿈치를 박고 앉듯이 기대며, 잔떨림이 온몸에 온다
    j=sn(3*t);return P(px=-2+.5*sn(t),py=-5.4+.5*cs(t),lean=-21-1.6*sn(t)-.6*j,tw=-8,fr=(10,0,12),fl=(-5,0,0),hr=(6.6+.3*j,1.4+.5*sn(t),3),hl=(5.8+.3*j,-1.6+.5*sn(t),2),wa=-30+1.6*j+2*sn(t),bend=1.0+.12*j,ht=-3+2*sn(t),cb=4+4*sn(t-.2),cf=24+3*sn(t-.1))
def tugp(t): # 당기기: 한 발씩 물러나며 몸을 젖히고, 왼손은 쉬지 않고 감는다
    fr=gait(-t,6.5,3.4,.62,10);fl=gait(-t+.5,6.5,3.4,.62,10);h=cs(2*(t-.1));a=3*t
    return P(px=-3+.8*h,py=-4.6+1.0*h,lean=-31-6*h,tw=-14+4*sn(t),fr=(fr[0]+3,fr[1],8),fl=(fl[0]-1,fl[1],4),hr=(4.4-1.2*h,5.6+1.6*h,3),hl=(5.4+1.6*cs(a),.6+1.7*sn(a),3),wa=-4+10*h,bend=1.35+.15*h,ht=-12-3*h,cb=-6+6*h,cf=36+7*h)
def tugs(t): # 끌려가기: 두 발로 바닥을 긁으며 앞으로 쏠린다
    j=sn(3*t);return P(px=-3+.4*j,py=-7.4+.5*j,lean=-3+2.5*sn(t),tw=10,fr=(14+.5*j,0,20+2*j),fl=(9-.4*j,0,17-2*j),hr=(11.4,3.2+.6*j,3),hl=(10.6,1.0+.6*j,1.6),wa=-74+3*j,bend=.75+.1*j,ht=-10+2*j,cb=46+8*sn(2*t),cf=-6+6*sn(2*t-.2),eye=2)
def tugw(): # 낚아채기: 깊이 주저앉았다가 온몸을 튕겨 머리 뒤까지 휘두른다
    a=P(px=1,py=-9.5,lean=20,tw=26,fr=(9,0,0),fl=(-7,0,-30),hr=(9,-5,3),hl=(8,-7,1),wa=-96,bend=1.5,ht=2,cb=10,cf=16);b=P(px=2,py=-10.4,lean=24,tw=30,fr=(9,0,0),fl=(-7,0,-34),hr=(9,-6,3),hl=(8,-8,1),wa=-102,bend=1.6,ht=0,cb=8,cf=18)
    c=P(px=-1,py=-.4,lean=-18,tw=-6,fr=(8,0,6),fl=(-6,0,-6),hr=(5,10,3),hl=(4,8,1.6),wa=-14,bend=2.0,ht=-16,cb=-10,cf=44);d=P(px=-4,py=-3,lean=-38,tw=-26,fr=(10,0,14),fl=(-6,0,0),hr=(-3,11.6,3),hl=(-1,10,1.6),wa=58,bend=-1.2,ht=-20,cb=-14,cf=56);e_=P(px=-5,py=-5.4,lean=-33,tw=-32,fr=(11,0,12),fl=(-7,0,0),hr=(-6,9.6,3),hl=(-3,8.6,1.6),wa=84,bend=-.5,ht=-14,cb=4,cf=40)
    f=P(px=-1,py=-2.4,lean=-6,tw=-16,fr=(6,0,0),fl=(-5,0,0),hr=(-3,5,3),hl=(2,-6,0),wa=52,bend=0,ht=-6,cb=16,cf=14);return seq((1,mix(tug(0),a,.5)),(5,a),(4,b),(5,c,'o'),(5,d,'o'),(5,e_),(4,{**e_,'cb':10,'cf':32,'wa':90}),(9,f))
# ── 물속 ── 바닥을 차는 걸음은 길고 느리고, 뜨면 팔다리로 헤엄친다. 자락은 늘 떠 있다
def widle(t): return P(py=.2+.9*sn(t),px=.4*sn(t+.1),lean=4-2*sn(t-.1),tw=3*sn(t),hr=(4.6+1.4*sn(t-.1),-6.4+1.6*sn(t-.15),4),hl=(-3.4-1.4*sn(t-.1),-6.8+1.6*sn(t-.2),-4),fr=(3.4,max(0,.5*sn(t)),-3),fl=(-3,max(0,.8*sn(t)),-8),ht=2*sn(t-.25),cb=36+9*sn(t-.3),cf=22-7*sn(t-.35))
def wrun(t):
    fr=gait(t,RS_,12,RD,62);fl=gait(t+.5,RS_,12,RD,62);k=cs(t);return P(py=-1.6+2.6*cs(2*(t-.42)),lean=27+3*cs(2*t),tw=16*cs(t-.03),fr=(fr[0]-1,fr[1],fr[2]),fl=(fl[0]-1,fl[1],fl[2]),hr=(2-9*k,-1.5+4.5*sn(t),4),hl=(2+9*k,-1.5-4.5*sn(t),-3),ht=-10,cb=56+10*sn(2*t-.4),cf=16+10*sn(t-.2),cl=16)
WG=dict(fr=(-1,-1.5,-66),fl=(-3.4,-1,-72));W_G=P(rot=-30,lean=8,hr=(4.5,11.4,2),hl=(3,11.8,-1.4),ht=-14,cb=10,cf=4,cl=17,**WG);W_P=P(rot=-20,py=.6,lean=2,hr=(8,3.4,6),hl=(-6,3.6,-6),ht=-10,cb=18,cf=10,**WG);W_D=P(rot=-8,py=1,lean=-2,hr=(5,-7,5),hl=(-5,-7,-5),ht=-6,cb=30,cf=18,fr=(3,3,-24),fl=(-4,4,-60))
W_R=P(py=-.4,lean=16,hr=(6,-3,3),hl=(5,-4,-2),ht=0,cb=34,cf=26,fr=(5.4,8,-14),fl=(1,9.6,-50))
def wtread(t): # 제자리 헤엄: 손은 물을 누르고 다리는 번갈아 젓는다
    return P(py=.8+1.1*sn(2*t),lean=10+2*sn(t),tw=8*sn(t),hr=(7+1.8*cs(2*t),-2.6+1.7*sn(2*t),5),hl=(-5-1.8*cs(2*t),-2.4+1.7*sn(2*t+.1),-5),fr=(2.6+4*cs(t),2.6+2.4*sn(t),-34+18*sn(t)),fl=(-1.6-4*cs(t),2.8-2.4*sn(t),-40-18*sn(t)),ht=-4+2*sn(2*t-.2),cb=40+8*sn(2*t-.3),cf=26+7*sn(2*t-.4))
# 헤엄쳐 나아가기: 몸을 눕히고, 두 팔을 번갈아 앞으로 뻗어 물을 끌어당긴다. 다리는 허벅지부터 물결처럼 세 번 찬다
def wsw(t,r=-58):
    def arm(u,z): # 0 앞으로 쭉 → .45 가슴 밑으로 당김 → .7 허리 옆에서 빠짐 → 1 앞으로 되돌림
        u%=1
        if u<.12: k=u/.12;a,l=(math.radians(-8*k),12.6)
        elif u<.62: k=(u-.12)/.5;k=k*k*(3-2*k);a=math.radians(-8+158*k);l=12.6-4.4*math.sin(k*math.pi)
        else: k=(u-.62)/.38;k=k*k*(3-2*k);a=math.radians(150*(1-k));l=8.6+4*k-4.6*math.sin(k*math.pi)
        return(math.sin(a)*l*.95+1.2,math.cos(a)*l-.4,z)
    k1=sn(3*t);k2=sn(3*t+.5);roll=cs(t)
    return P(rot=r+2.2*sn(t+.1),py=1.6+.7*sn(2*t),px=0,lean=7+2.5*sn(3*t-.2),tw=20*roll,hr=arm(t,3.6),hl=arm(t+.5,-3),fr=(-1.4+3.6*k1,-1.6+.7*abs(k1),-62+13*cs(3*t)),fl=(-2.8+3.6*k2,-1.4+.7*abs(k2),-62+13*cs(3*t+.5)),ht=-24+2*sn(2*t),cb=8+7*sn(3*t-.35),cf=-2+6*sn(3*t-.55),cl=17)
def wcru(r): return P(rot=r*.3,py=-2.6,lean=24,tw=10,hr=(6.4,-3,4),hl=(5,-4.4,-2),fr=(5.2,7.6,-18),fl=(1.2,9.2,-44),ht=-4,cb=40,cf=28,cl=16)      # 무릎을 가슴까지 모은다
def wsho(r): return P(rot=r,py=1.8,lean=2,tw=-6,hr=(3.4,12.6,2),hl=(2.2,12.8,-1.6),fr=(-1.6,-2.2,-72),fl=(-3.0,-1.8,-76),ht=-20,cb=-2,cf=-6,cl=17.4)     # 온몸을 화살처럼 편다
def wspl(r): return P(rot=r*.8,py=1.2,lean=6,hr=(10.4,5.4,6),hl=(-8.6,5.6,-6),fr=(3.6,1.6,-34),fl=(-6.4,1.8,-58),ht=-14,cb=16,cf=12,cl=17)     # 팔은 양옆으로 물을 가르고 다리는 벌어진다
def wpre(r): return P(rot=r*.45,py=.6,lean=6,hr=(8.4,-4.8,5),hl=(-7,-4.6,-5),fr=(4.6,5.6,-26),fl=(-2.4,6.8,-52),ht=-6,cb=34,cf=26,cl=16)      # 물을 허리까지 누르며 무릎이 따라 올라온다
def wjmp(r): return seq((1,mix(wcru(r),wsho(r),.18)),(4,wsho(r),'o'),(5,{**wsho(r),'cb':3,'cf':0,'py':2.2}),(5,{**wsho(r),'rot':r*.94,'cb':8,'cf':4,'ht':-17}))
def wapx(r): return seq((1,{**wsho(r),'rot':r*.92,'cb':8,'cf':4,'ht':-17}),(5,wspl(r)),(6,wpre(r)),(4,mix(wpre(r),wtread(0),.75)))
def wdjp(r): return seq((1,wpre(r)),(3,{**wcru(r),'rot':r*.6},'o'),(4,wsho(r),'o'),(5,{**wsho(r),'cb':4}),(4,{**wsho(r),'cb':9,'ht':-16}))
def wsta(): # 바닥을 차고 눕는다
    c=P(rot=0,py=-5.2,px=-2,lean=34,tw=12,hr=(3,-6.4,4),hl=(1,-7,-3),fr=(4.6,0,0),fl=(-6,.4,-36),ht=2,cb=34,cf=20);k=P(rot=-34,py=-.4,px=1,lean=16,tw=4,hr=(9.6,6.4,3),hl=(7.4,7.4,-2),fr=(-6.8,-1.2,-52),fl=(-9.4,-.6,-66),ht=-16,cb=14,cf=6,cl=17);return seq((1,mix(widle(0),c,.6)),(2,c),(4,k,'o'),(4,wsw(0)))
def wsto(): # 몸을 세우며 두 손으로 물을 밀어 멈춘다
    a=P(rot=-22,py=1.6,lean=-6,tw=-6,hr=(10.6,2.4,5),hl=(9.4,3.4,-4),fr=(5.4,3.4,4),fl=(1.8,4.2,-16),ht=-8,cb=-6,cf=38,cl=17);b=P(rot=6,py=.8,lean=-9,hr=(9.4,-2.6,5),hl=(7.8,-1.4,-4),fr=(7,1.6,10),fl=(-1,2.4,-16),ht=-2,cb=-4,cf=46,cl=17);return seq((1,mix(wsw(.0),a,.4)),(4,a,'o'),(5,b),(8,widle(0)))
def tug_old(t): return P(px=-3+1.2*sn(t),py=-4+.5*cs(t),lean=-22-3*sn(t),fr=(8,0,8),fl=(-7,0,0),hr=(6,2+sn(t),3),hl=(5.5,-1+sn(t),2),wa=-28+7*sn(t),eye=1,mouth=2,ht=-6)
def swing(a,b): # a: 줄 기울기, b: 다리 뒤로 처짐
    return P(cb=12+b*30,cf=8-b*14,rot=a,cy=0,lean=-6,py=0,fr=(2-b*7,1+abs(b)*3,-22-b*18),fl=(-3-b*8,3+abs(b)*3,-38-b*18),hr=(2.6,11.6,2),hl=(1.2,9.6,1.5),wa=2,ht=-8)
def flip(t): return P(cb=40,cf=10,rot=-360*t,py=0,lean=30,fr=(5,8,-30),fl=(3,10,-40),hr=(7,-6,3),hl=(7,-7,-1),ht=14,eye=1)
W1=P(py=-4.2,px=-2.4,lean=-15,tw=-48,hr=(-8,7,4),wa=70,hl=(8,-1,0),fr=(6,0,0),fl=(-6,0,-6),cb=2,cf=20)
A={}
def dense(v,k=3):
    o=[]
    for a,b in zip(v,v[1:]):
        for i in range(k): o.append(mix(a,b,EZ['o'](i/k)))
    return lag(o+[v[-1]])
def flut(q,n=4,a=5): # 바람 받는 자락
    return [{**q,'cb':q.get('cb',9)+a*sn(i/n),'cf':q.get('cf',4)-a*.6*sn(i/n+.3),'hr':tuple(np.add(q['hr'],(0,.4*sn(i/n),0))),'fl':tuple(np.add(q['fl'],(.5*sn(i/n+.2),.4*cs(i/n),0)))} for i in range(n)]
def kick(): # 차고 튀어 오르기: 두 발을 모아 밟고 → 뻗고 → 몸을 말아 뒤로
    a=P(rot=-10,py=1,lean=10,cb=50,cf=20,fr=(9,8,30),fl=(7,9,20),hr=(8,3,3),hl=(6,2,-1),ht=6);b=P(rot=-30,py=1,lean=-6,cb=20,cf=10,cl=17,fr=(14,5,60),fl=(12,3,50),hr=(-6,5,4),hl=(-8,3,-3),ht=-4,eye=2);c=P(rot=-62,py=1,lean=-16,cb=6,cf=4,cl=17,fr=(12,3,50),fl=(8,1,20),hr=(-3,10,4),hl=(-6,8,-3),ht=-14);d=P(rot=-120,lean=20,cb=36,cf=14,fr=(6,7,-10),fl=(3,9,-30),hr=(6,-3,3),hl=(6,-5,-1),ht=10)
    return seq((1,a),(3,b,'o'),(3,{**b,'rot':-36,'cb':30}),(5,c),(5,d))
def yankset(): # 꿴 줄 당기기: 두 손으로 움켜쥐고 → 허리를 틀어 몸 뒤까지 → 대를 어깨에 걸친다
    a=P(px=2,py=-5.6,lean=22,tw=30,fr=(9,0,0),fl=(-7,0,-20),hr=(10,1,3),hl=(9,-1.4,1),wa=-84,bend=1.0,ht=6,cb=10,cf=20,eye=2);b=P(px=-1,py=-6.8,lean=-10,tw=-20,fr=(10,0,8),fl=(-7,0,0),hr=(3,3,3),hl=(3,.6,2),wa=-20,bend=1.9,ht=-6,cb=4,cf=40,eye=2);c=P(px=-4,py=-6,lean=-28,tw=-44,fr=(11,0,14),fl=(-6,0,0),hr=(-7,3,4),hl=(-3,2,3),wa=40,bend=1.3,ht=-14,cb=-8,cf=56,eye=2);d=P(px=-2,py=-3,lean=-10,tw=-24,fr=(7,0,4),fl=(-5,0,0),hr=(-4,6,3),hl=(2,-4,0),wa=58,bend=0,ht=-6,cb=14,cf=20)
    return seq((1,a),(3,b,'o'),(4,c,'o'),(4,{**c,'cb':0,'cf':48,'wa':46}),(7,d))
def catch(): # 월척: 대를 하늘로 치켜들고 → 한 바퀴 돌려 → 어깨에 걸치며 모자챙을 누른다
    a=P(px=-3,py=-5,lean=-26,tw=-30,fr=(10,0,12),fl=(-7,0,0),hr=(-6,9.6,3),hl=(-3,8.6,1.6),wa=84,ht=-14,cb=4,cf=40);b=P(px=0,py=-.6,lean=-10,tw=-14,fr=(6,0,4),fl=(-6,0,-6),hr=(4,12.4,3),hl=(-7,-2,-2),wa=2,ht=-20,cb=22,cf=34);c=P(px=0,py=.4,lean=-13,tw=-16,fr=(6,0,4),fl=(-6,0,-14),hr=(3,13,3),hl=(-8,1,-2),wa=-10,ht=-24,cb=34,cf=26)
    d=P(px=0,py=-1.4,lean=-2,tw=0,fr=(5,0,0),fl=(-5,0,0),hr=(7,6,4),hl=(-5,-4,-2),wa=-150,ht=-8,cb=26,cf=18);e_=P(px=0,py=-2.6,lean=6,tw=14,fr=(5,0,0),fl=(-5,0,0),hr=(1,3,4),hl=(3,-5,1),wa=-300,ht=4,cb=16,cf=24);f=P(px=-1,py=-1.6,lean=-4,tw=-6,fr=(5,0,0),fl=(-4,0,0),hr=(-1,2.4,3),hl=(6,8.6,2),wa=-310,ht=10,cb=14,cf=10)
    return seq((1,a),(5,b,'o'),(7,c),(4,b),(5,d),(5,e_,'o'),(5,f),(8,{**f,'ht':12,'cb':10,'py':-1.9}),(6,{**f,'hl':(3,-6,0),'ht':2}))
def base(back):
    B={}
    B['idle']=cyc(idle,16);B['run']=cyc(run,16);B['walk']=cyc(walk,16)
    B['widle']=cyc(widle,20);B['wrun']=cyc(wsw,30);B['wst']=wsta();B['wstop']=wsto();B['wwalk']=cyc(wrun,20);B['wfall']=cyc(wtread,20);B['wdown']=cyc(lambda t:wsw(t,-82),30)
    for n_,r_ in(('',-7),('f',-44)): B['wjump'+n_]=wjmp(r_);B['wapex'+n_]=wapx(r_);B['wdj'+n_]=wdjp(r_)
    CR=P(cb=20,cf=10,py=-5,lean=16,fr=(4,0,0),fl=(-4,0,-20),hr=(-3,-8,3),hl=(-4,-7,-2));B['jump']=[mix(CR,J1,.55),J1,mix(J1,J2,.4)];B['apex']=[J2,mix(J2,J3,.35),mix(J2,J3,.7)];B['fall']=flut(J3,5,7)
    B['land']=seq((1,LD),(1,{**LD,'py':-7.2,'lean':25}),(2,mix(LD,idle(0),.75)),(1,{**idle(0),'py':.3}));B['stop']=seq((1,mix(run(.92),idle(0),.35)),(1,P(py=-2.6,px=-1,lean=-7,tw=-6,cb=2,cf=26,fr=(7,0,10),fl=(-3.5,0,-8),hr=(4,-8,3),hl=(-2,-8.5,-2),ht=4)),(2,mix(P(py=-1.2,lean=3,cb=14,cf=2),idle(0),.6)),(1,idle(0)))
    SK_=P(py=-5,px=-3,lean=-20,tw=-20,cb=-8,cf=44,fr=(10,0,16),fl=(-2,0,-14),hr=(6,-4,4),hl=(-7,-4,-3),ht=-6);B['kick']=kick();B['skid']=[mix(run(.0),SK_,.6),SK_,{**SK_,'cf':52,'py':-5.6},mix(SK_,run(.9),.35)]
    B['dash']=[mix(J2,DS,.6),DS,{**DS,'fr':(-9,4,-60)},mix(DS,run(.2),.6)]
    B['wall']=lambda W0:0
    WL=[P(py=0,px=-1,lean=-8,fr=(6,5,60),fl=(4,-1,50),hr=(7,5,3),hl=(6.5,-1,-2),ht=-8),P(py=0,px=-1,lean=-6,fr=(6,4,60),fl=(4,-2,50),hr=(7,6,3),hl=(6.5,0,-2),ht=-8)];B['wall']=flut({**WL[0],'cb':22,'cf':14},9,6)
    # 찌를 밟고 한 번 더: 무릎을 당겨 웅크렸다가 → 한 발로 꾹 밟고 → 온몸을 펴며 솟는다
    DJ=[P(py=-2,lean=20,cb=30,cf=20,fr=(5,9,-10),fl=(-1,10,-40),hr=(6,-3,3),hl=(-6,-4,-2),ht=8),P(py=-5,lean=26,cb=52,cf=30,fr=(2,1,4),fl=(3,12,-50),hr=(-6,-3,4),hl=(8,-1,-2),ht=10),P(py=1,lean=-4,cb=6,cf=0,cl=17,fr=(-1,-3,-38),fl=(6,9,-20),hr=(4,10,4),hl=(-7,5,-3),ht=-14),P(py=2,lean=-8,cb=-4,cf=-6,cl=17,fr=(-3,-3,-50),fl=(5,8,-20),hr=(3,11,4),hl=(-8,6,-3),ht=-16),P(py=1,lean=0,cb=26,cf=18,fr=(1,2,-30),fl=(4,6,-20),hr=(5,3,4),hl=(-7,3,-3),ht=-4),mix(J2,J3,.35)];B['dj']=DJ
    B['flip']=cyc(flip,20);B['hurt']=[P(px=-3,py=-1,lean=-26,fr=(6,1,20),fl=(-3,0,0),hr=(6,2,4),hl=(6,0,-3),ht=-12,eye=3,mouth=2),P(px=-2,py=-2,lean=-14,fr=(5,0,0),fl=(-4,0,0),hr=(5,-3,4),hl=(5,-4,-3),ht=4,eye=3,mouth=2)];HU=B['hurt']
    dw=P(py=-12.5,px=-2,lean=60,rot=0,fr=(-8,0,-60),fl=(-11,0,-65),hr=(5,-9,3),hl=(6,-10,-1),ht=30,eye=1)
    B['die']=seq((1,B['hurt'][0]),(2,P(py=-8,lean=20,fr=(3,0,0),fl=(-8,0,-50),hr=(4,-8,3),hl=(3,-9,-1),ht=16,eye=1),'i'),(3,P(py=-17,px=-1,lean=80,cb=4,cf=0,fr=(-13,0,-75),fl=(-17,0,-75),hr=(5,-8,3),hl=(7,-6,-1),ht=20,eye=1),'i'))
    B['drink']=seq((1,idle(0)),(2,P(py=-1,lean=-3,hr=(6,1.5,2),hl=(6,.6,1),ht=-4,fr=(3,0,0),fl=(-3,0,0))),(2,P(py=-1,lean=-9,hr=(6.5,4,2),hl=(6,3,1),ht=-20,fr=(3,0,0),fl=(-3,0,0),eye=1)),(1,P(py=0,lean=0,hr=(5,-3,2),hl=(3,-8,-1),fr=(3,0,0),fl=(-3,0,0),mouth=1)))
    B['cast']=seq((1,P(py=-3,lean=-10,hr=(-4,4,4),hl=(5,1,0),fr=(5,0,0),fl=(-5,0,0),eye=2)),(1,P(py=-3,lean=14,hr=(11,1,3),hl=(-4,-5,-1),fr=(7,0,0),fl=(-6,0,-20),mouth=2,eye=2),'o'),(2,P(py=-2,lean=10,hr=(10,0,3),hl=(-3,-6,-1),fr=(6,0,0),fl=(-6,0,-10),eye=2)))
    UP=[P(py=-.5,lean=-6,ht=-24,hr=(1,-9.5,2),hl=(2.5,-9.5,-1),fr=(3,0,0),fl=(-3,0,0)),P(py=-.3,lean=-6,ht=-25,hr=(1,-9.2,2),hl=(2.5,-9.2,-1),fr=(3,0,0),fl=(-3,0,0))];B['up']=[{**mix(UP[0],UP[1],.5+.5*sn(i/8)),'cb':10+2*sn(i/8-.2)} for i in range(8)]
    B['bow']=[P(py=-5.5,lean=30,ht=18,hr=(6,-9,2),hl=(6,-9,-1),fr=(5,0,0),fl=(-6,0,-35),eye=1)];B['bow']=seq((1,idle(0)),(7,B['bow'][0]))
    N={'land':2,'stop':3,'die':4,'drink':4,'cast':4,'dash':4,'jump':3,'apex':3,'hurt':8,'skid':3,'dj':4}
    return {k:[(q,None,back) for q in (dense(v,N[k]) if k in N else v)] for k,v in B.items()}
def rodset():
    B={};B['throw']=seq((1,P(py=-2,lean=-8,hr=(-4,7,3),wa=60,hl=(5,0,0),fr=(5,0,0),fl=(-5,0,0),eye=2)),(1,P(py=-2,lean=12,hr=(9,6,3),wa=-48,hl=(4,-2,0),fr=(6,0,0),fl=(-6,0,-15),eye=2),'o'),(2,P(py=-2,lean=8,hr=(8,5,3),wa=-42,hl=(3,-3,0),fr=(5,0,0),fl=(-5,0,-10))))
    B['throwa']=[{**J2,'hr':(-3,7,3),'wa':60,'eye':2},{**J2,'hr':(8,7,3),'wa':-46,'eye':2},{**J2,'hr':(7,7,3),'wa':-40}]
    B['swing']=[swing(a,b) for a,b in[(x,-x/52) for x in np.linspace(-52,52,21)]]
    ZP=[P(cb=30,cf=-20,py=-1,lean=62,ht=34,fr=(-10,5,-60),fl=(-13,8,-70),hr=(11,6,3),hl=(9,4,1),wa=-78,eye=2)];B['zip']=flut(ZP[0],10,8);B['yank']=yankset();B['catch']=catch()
    B['tug']=cyc(tug,14);B['tugp']=cyc(tugp,16);B['tugs']=cyc(tugs,12);B['tugw']=tugw()
    # 받아쳤을 때: 낚싯대를 세워 튕겨 낸 뒤 한 바퀴 돌려 거둔다
    pa=P(py=-4.6,px=-2,lean=-14,tw=-20,fr=(9,0,8),fl=(-7,0,0),hr=(5,7,4),hl=(4,5,1),wa=8,bend=-.9,ht=-8,cb=-4,cf=34);pb=P(py=-3.4,px=1,lean=12,tw=22,fr=(8,0,0),fl=(-6,0,-16),hr=(10,4,4),hl=(-4,-3,-2),wa=-64,bend=.7,cb=30,cf=4);B['parry']=seq((1,pa),(2,{**pa,'lean':-19,'wa':20,'px':-3},'o'),(2,pb,'o'),(2,{**pb,'wa':-84,'lean':14}),(4,mix(pb,idle(0),.7)))
    # 물고기를 풀어 놓는 세 가지 몸짓: 위로 뿌리기 · 땅에 꽂기 · 팔 벌려 감싸기
    ua=P(py=-6,lean=22,tw=30,hr=(-4,-7,4),hl=(6,-3,-1),wa=-190,fr=(7,0,0),fl=(-6,0,-20),cb=20,cf=10);ub=P(py=-.6,px=1,lean=-12,tw=-24,hr=(6,11,3),hl=(-7,-2,-2),wa=-22,bend=-1.1,fr=(6,0,0),fl=(-6,0,-20),ht=-16,cb=26,cf=36);B['casu']=seq((1,ua),(2,ub,'o'),(3,{**ub,'wa':-4,'bend':.3}),(3,mix(ub,idle(0),.6)))
    da=P(py=.4,lean=-14,tw=-16,hr=(-2,11,3),hl=(0,9,1),wa=40,bend=-.8,fr=(5,1,0),fl=(-4,0,-20),ht=-8,cb=30,cf=30);db=P(py=-9,px=2,lean=36,tw=10,hr=(9,-6,3),hl=(8,-7,1),wa=-128,bend=.9,fr=(9,0,0),fl=(-8,0,-40),ht=12,cb=50,cf=6);B['casd']=seq((1,da),(2,db,'i'),(3,{**db,'py':-9.8}),(3,mix(db,idle(0),.55)))
    oa=P(py=-5,lean=14,hr=(5,-4,3),hl=(5,-5,-1),wa=-20,fr=(5,0,0),fl=(-5,0,0),ht=12,cb=8,cf=8);ob=P(py=-1,lean=-10,hr=(8,6,6),hl=(-8,6,-5),wa=20,bend=-.4,fr=(6,0,0),fl=(-6,0,0),ht=-18,cb=40,cf=44);B['caso']=seq((1,oa),(2,ob,'o'),(4,{**ob,'cb':48}),(3,mix(ob,idle(0),.6)))
    B['set']=seq((1,P(py=-4,lean=22,hr=(8,-1,3),wa=-84,hl=(7,-3,1),fr=(7,0,0),fl=(-6,0,0),eye=2)),(1,P(py=-3,lean=-24,hr=(3,9,3),wa=22,hl=(3,7,2),fr=(7,0,6),fl=(-5,0,0),eye=2,mouth=3),'o'),(2,P(py=-2.5,lean=-18,hr=(2,8,3),wa=30,hl=(2,6,2),fr=(6,0,0),fl=(-5,0,0),eye=2,mouth=2)),(1,P(py=-1,lean=-4,hr=(4,-2,3),wa=-10,hl=(3,-6,0),fr=(4,0,0),fl=(-4,0,0))))
    def sit(t): return P(py=-15.5,px=-3,cb=58,cf=60,lean=-4+sn(t)*1.2,fr=(12,0,0),fl=(9,0,0),hr=(6,-3+.4*sn(t),3),hl=(5,-4+.4*sn(t),1),wa=-52+2*sn(t),ht=-4)
    B['sit']=cyc(sit,14);return {k:[(q,'rod',None) for q in (dense(v,4 if k in('throw','throwa') else 3) if k in('throw','throwa','set','parry','casu','casd','caso') else v)] for k,v in B.items()}
def knife():
    F=dict(fr=(6,0,0),fl=(-6,0,-10));B={}
    B['a1']=[W1,P(py=-3,lean=12,tw=18,hr=(9,4,4),wa=-55,hl=(-3,-4,-2),eye=2,**F),P(py=-5.6,px=2,lean=27,tw=44,hr=(8,-7,4),wa=-130,hl=(-8,-2,-3),cb=44,cf=0,**F),P(py=-5.8,px=2,lean=28,tw=44,hr=(6,-8,4),wa=-142,hl=(-8,-2,-3),cb=36,cf=2,**F),P(py=-2,lean=8,hr=(4,-7,3),wa=-110,hl=(0,-7,-2),**F)]
    B['a2']=[P(py=-6.4,lean=28,tw=46,hr=(1,-10,4),wa=-172,hl=(4,-4,-3),cb=34,cf=4,**F),P(py=-3,lean=6,tw=-6,hr=(10,-2,4),wa=-80,hl=(-3,-5,-3),eye=2,**F),P(py=-.6,px=1,lean=-13,tw=-34,hr=(6,9,4),wa=-2,hl=(-7,-5,-2),cb=30,cf=30,**F),P(py=-.8,px=1,lean=-14,tw=-36,hr=(2,10,4),wa=30,hl=(-7,-5,-2),cb=20,cf=34,**F),P(py=-1,lean=0,hr=(4,-1,3),wa=-20,hl=(1,-7,-2),**F)]
    G=dict(cb=52,cf=0,cl=17,fr=(11,0,0),fl=(-9,0,-35))
    B['a3']=[P(py=-4,px=-3,lean=-4,tw=-44,hr=(-7,-1,4),wa=-84,hl=(8,0,-1),eye=2,**F),P(py=-6,px=-5,lean=-13,tw=-58,hr=(-10,0,4),wa=-88,hl=(9,1,-1),cb=0,cf=26,**F),P(py=-6.4,px=-5.4,lean=-14,tw=-60,hr=(-10.5,0,4),wa=-88,hl=(9,1,-1),cb=0,cf=28,**F),P(py=-6,px=5,lean=30,tw=40,hr=(12,0,3),wa=-92,hl=(-9,1,-3),eye=2,mouth=2,**G),P(py=-6,px=5,lean=30,tw=38,hr=(12,0,3),wa=-92,hl=(-9,1,-3),eye=2,mouth=2,**G),P(py=-5,px=3,lean=20,tw=24,hr=(9,-3,3),wa=-96,hl=(-6,-2,-3),**G),P(py=-2,px=1,lean=8,hr=(5,-6,3),wa=-100,hl=(0,-6,-2),**F)]
    air=dict(cb=46,cf=26,fr=(5,5,-10),fl=(-4,4,-45))
    B['aa']=[P(lean=0,tw=-30,hr=(-5,6,4),wa=50,hl=(6,-2,0),eye=2,**air),P(lean=14,tw=20,hr=(10,2,4),wa=-70,hl=(-5,0,-2),eye=2,**air),P(lean=20,tw=34,hr=(7,-7,4),wa=-140,hl=(-6,1,-3),eye=2,**air),P(lean=14,tw=20,hr=(5,-7,4),wa=-145,hl=(-5,0,-3),**air)]
    B['aa2']=[P(lean=22,tw=34,hr=(4,-9,4),wa=-160,hl=(4,-2,-2),**air),P(lean=4,tw=-6,hr=(11,0,4),wa=-78,hl=(-5,0,-2),**air),P(lean=-14,tw=-34,hr=(5,10,4),wa=2,hl=(-7,-1,-3),**{**air,'cb':20,'cf':40}),P(lean=-15,tw=-36,hr=(1,10,4),wa=34,hl=(-7,-1,-3),**{**air,'cb':14,'cf':44})]
    tk=dict(cb=60,cf=30,cl=14,fr=(5,9,-20),fl=(2,10,-40));B['aa3']=[P(rot=0,lean=-14,hr=(-4,9,4),wa=60,hl=(4,8,-1),**tk),P(rot=-90,lean=16,hr=(3,11,4),wa=0,hl=(3,8,-1),**tk),P(rot=-200,lean=22,hr=(8,8,4),wa=-36,hl=(5,6,-1),**tk),P(rot=-300,lean=26,hr=(10,3,4),wa=-66,hl=(5,1,-1),**tk),P(rot=-360,lean=30,hr=(9,-6,4),wa=-126,hl=(-6,1,-3),**{**tk,'cb':86}),P(rot=-360,lean=30,hr=(7,-8,4),wa=-140,hl=(-6,1,-3),**{**tk,'cb':90})]
    chp=P(py=-7,px=-3,lean=20,tw=-46,hr=(-7,-6,4),wa=112,hl=(1,-6,3),cb=10,cf=20,fr=(8,0,0),fl=(-7,0,-20),ht=-10);B['ch']=[{**chp,'hr':(-7+.6*sn(i/14),-6+.4*cs(i/14),4),'wa':112+2*sn(3*i/14),'cb':14+8*sn(i/14),'cf':20-6*sn(i/14+.2),'py':-7+.5*sn(i/14),'ht':-10+1.5*sn(i/14-.2)} for i in range(14)]
    gx=dict(cb=74,cf=-10,cl=18,fr=(12,0,0),fl=(-11,0,-48));B['iai']=[chp,P(py=-8,px=6,lean=46,tw=30,hr=(12,3,4),wa=-70,hl=(-10,3,-3),ht=22,**gx),P(py=-8.4,px=6,lean=48,tw=44,hr=(11,-1,4),wa=-104,hl=(-11,2,-3),ht=24,**gx),P(py=-7,px=4,lean=34,tw=44,hr=(9,-5,4),wa=-132,hl=(-8,0,-3),ht=14,**{**gx,'cb':50}),P(py=-6,px=3,lean=26,tw=40,hr=(7,-7,4),wa=-142,hl=(-6,-2,-3),ht=8,**{**gx,'cb':30}),P(py=-2.5,lean=8,hr=(2,-7,4),wa=120,hl=(4,-6,1),fr=(5,0,0),fl=(-4,0,0))]
    ck=dict(fr=(10,0,0),fl=(-9,0,-30),cl=17);B['ctr']=[{**P(py=-7,px=-2,lean=18,tw=-30,hr=(-6,-3,4),wa=96,hl=(5,-3,3),ht=-6,cb=20,cf=24,**ck),'yaw':30},{**P(py=-7.4,px=0,lean=14,hr=(8,0,4),wa=-86,hl=(-7,1,-2),cb=50,cf=30,**ck),'yaw':-60},{**P(py=-7.6,px=3,lean=14,hr=(10,1,4),wa=-90,hl=(-8,2,-3),cb=66,cf=40,eye=2,**ck),'yaw':-170},{**P(py=-7.8,px=5,lean=18,hr=(11,1,4),wa=-90,hl=(-9,2,-3),cb=74,cf=30,eye=2,**ck),'yaw':-270},{**P(py=-8.4,px=6,lean=40,tw=40,hr=(12,0,4),wa=-100,hl=(-11,3,-3),ht=20,cb=80,cf=-6,eye=2,**ck),'yaw':-330},{**P(py=-8,px=5,lean=36,tw=44,hr=(9,-5,4),wa=-132,hl=(-9,1,-3),ht=14,cb=48,cf=0,**ck),'yaw':-330},{**P(py=-3,lean=8,hr=(3,-7,4),wa=-150,hl=(3,-6,1),fr=(5,0,0),fl=(-4,0,0)),'yaw':-330}]
    B['au']=[P(py=-4,lean=14,hr=(5,-9,4),wa=-150,hl=(3,-4,-3),eye=2,**F),P(py=0,lean=-6,hr=(9,5,4),wa=-40,hl=(-4,-5,-3),eye=2,fr=(4,1,-10),fl=(-4,0,-30)),P(py=1,lean=-12,hr=(2,11,3),wa=8,hl=(-5,-5,-2),eye=2,fr=(4,2,-20),fl=(-4,0,-35)),P(py=0,lean=-8,hr=(-1,10,3),wa=28,hl=(-4,-6,-2),fr=(4,1,0),fl=(-4,0,-20))]
    dn=dict(cb=80,cf=52,cl=13,fr=(4,8,-20),fl=(-2,9,-50));B['ad']=[P(lean=-4,hr=(4,7,3),wa=150,hl=(3,7,1),eye=2,**dn),P(lean=12,hr=(6,-4,3),wa=178,hl=(5,-3,1),eye=2,**dn),P(lean=14,hr=(6,-6,3),wa=180,hl=(5,-5,1),eye=2,**dn)]
    B['adl']=[P(py=-9,lean=24,hr=(7,-7,3),wa=180,hl=(6,-6,1),fr=(5,0,0),fl=(-7,0,-50),eye=2),P(py=-7,lean=18,hr=(6,-7,3),wa=176,hl=(3,-6,1),fr=(5,0,0),fl=(-6,0,-40))]
    return {k+'k':[(q,'knife',None) for q in (v if k=='ch' else dense(v+([mix(v[-1],idle(0),.55)] if k in('a1','a2','a3','au') else []),4 if k in('aa3','iai','ad','adl','ctr') else 4 if k in('a3','au') else 3))] for k,v in B.items()}
def anchor():
    F=dict(fr=(7,0,0),fl=(-7,0,-5));B={}
    w=P(py=-4,lean=-16,tw=-40,hr=(-6,5,4),wa=62,hl=(-1,5,1),eye=2,**F)
    B['a1']=[mix(idle(0),w,.6),w,{**w,'lean':-19,'wa':70},P(py=-3,lean=6,tw=0,hr=(7,8,4),wa=-20,hl=(6,6,1),eye=2,mouth=3,**F),P(py=-7,lean=34,tw=30,hr=(9,-5,4),wa=-112,hl=(8,-4,1),eye=2,mouth=2,**F),P(py=-7,lean=35,tw=30,hr=(9,-6,4),wa=-116,hl=(8,-5,1),eye=2,**F),P(py=-6,lean=30,tw=26,hr=(8,-6,4),wa=-114,hl=(7,-5,1),**F),P(py=-3,lean=12,hr=(4,-5,3),wa=-70,hl=(5,-4,1),**F)]
    B['a2']=[P(py=-5,lean=20,tw=50,hr=(-2,-7,4),wa=130,hl=(3,-7,1),eye=2,**F),P(py=-5,lean=16,tw=54,hr=(-5,-5,4),wa=112,hl=(2,-6,1),eye=2,**F),P(py=-4,lean=4,tw=0,hr=(10,-2,4),wa=-88,hl=(8,-3,1),eye=2,mouth=3,**F),P(py=-3,lean=-10,tw=-40,hr=(3,7,4),wa=10,hl=(3,5,1),eye=2,mouth=2,**F),P(py=-3,lean=-14,tw=-50,hr=(-3,7,4),wa=48,hl=(1,5,1),**F),P(py=-2,lean=-4,hr=(1,0,3),wa=30,hl=(3,-3,1),**F)]
    air=dict(cb=46,cf=26,fr=(5,6,-10),fl=(-4,5,-45))
    B['aa']=[P(lean=-14,hr=(-5,6,4),wa=70,hl=(-1,6,1),eye=2,**air),P(lean=0,hr=(5,9,4),wa=0,hl=(4,7,1),eye=2,**air),P(lean=26,hr=(9,-3,4),wa=-105,hl=(8,-3,1),eye=2,mouth=2,**air),P(lean=30,hr=(7,-7,4),wa=-140,hl=(6,-6,1),eye=2,**air)]
    cp=P(py=-6.5,px=-3,lean=-14,tw=-56,hr=(-7,-3,4),wa=96,hl=(-2,-4,2),cb=8,cf=22,fr=(8,0,0),fl=(-7,0,-10));B['ch']=[{**cp,'cb':10+7*sn(i/14),'cf':22+5*sn(i/14+.2),'py':-6.5+.5*sn(i/14),'wa':96+2*sn(3*i/14)} for i in range(14)]
    B['iai']=[{**P(py=-5,lean=10,hr=(9,1,2),wa=-92,hl=(8,0,1),cb=56,cf=30,fr=(6,0,0),fl=(-6,0,-8)),'yaw':30-i*15,'cb':56+6*sn(i/12),'cf':30+6*sn(i/12+.3),'py':-5-.8*abs(sn(i/24))} for i in range(24)]
    B['au']=[P(py=-5,lean=18,hr=(0,-9,4),wa=160,hl=(3,-8,1),eye=2,**F),P(py=-1,lean=0,hr=(10,2,4),wa=-70,hl=(8,1,1),eye=2,mouth=3,**F),P(py=0,lean=-12,hr=(3,11,3),wa=6,hl=(2,9,1),eye=2,mouth=2,**F),P(py=0,lean=-14,hr=(-2,10,3),wa=36,hl=(0,8,1),**F)]
    dn=dict(cb=80,cf=52,cl=13,fr=(5,9,-20),fl=(-1,10,-50));B['ad']=[P(lean=-14,hr=(0,10,3),wa=30,hl=(0,8,1),eye=2,**dn),P(lean=20,hr=(6,-6,3),wa=182,hl=(5,-5,1),eye=2,**dn),P(lean=20,hr=(6,-7,3),wa=180,hl=(5,-6,1),eye=2,mouth=2,**dn)]
    B['adl']=[P(py=-9,lean=30,hr=(8,-2,3),wa=180,hl=(7,-1,1),fr=(6,0,0),fl=(-8,0,-50),eye=2),P(py=-7,lean=20,hr=(7,-1,3),wa=176,hl=(5,-1,1),fr=(6,0,0),fl=(-7,0,-40))]
    return {k+'a':[(q,'anchor',None) for q in (v if k in('ch','iai') else dense(v,4 if k in('ad','adl') else 3))] for k,v in B.items()}
def harpoon():
    F=dict(fr=(6,0,0),fl=(-6,0,-5));B={}
    aim=P(py=-2,lean=5,hr=(6,-1.5,2.5),wa=-90,hl=(10,-1.5,1.5),eye=2,**F);rec=P(py=-2.5,px=-2,lean=-7,hr=(3,-.5,2.5),wa=-82,hl=(8,0,1.5),eye=1,arrow=0,**F)
    B['a1']=[aim,rec,{**rec,'px':-1.5,'lean':-4},{**mix(rec,aim,.7),'arrow':0},P(py=-2,lean=8,hr=(4,-4,2.5),wa=-70,hl=(5,-4,3),arrow=0,**F),aim]
    ha=P(py=-6,px=-2,lean=12,hr=(4,-1.5,2.5),wa=-90,hl=(9,-1.5,1.5),cb=10,cf=16,fr=(9,0,0),fl=(-7,0,-40));B['ch']=[{**ha,'cb':12+6*sn(i/14),'cf':16+4*sn(i/14+.2),'py':-6+.4*sn(i/14),'wa':-90+1.2*sn(3*i/14)} for i in range(14)];hr_={**ha,'px':-5,'lean':-16,'hr':(1,2,2.5),'wa':-64,'hl':(6,2,1.5),'arrow':0,'cb':-6,'cf':50};B['iai']=[hr_,{**hr_,'px':-6,'lean':-20},{**hr_,'px':-4,'lean':-8,'cf':30},aim]
    au=P(py=-2,lean=-12,hr=(3,5,2.5),wa=-12,hl=(4,9,1.5),ht=-16,eye=2,**F);B['au']=[au,{**au,'py':-4,'hr':(3,2.5,2.5),'arrow':0},{**au,'py':-3,'arrow':0},au]
    air=dict(cb=46,cf=26,fr=(5,5,-10),fl=(-4,4,-45));B['aa']=[{**aim,**air},{**rec,**air},{**aim,**air,'arrow':0}]
    ad=P(lean=26,hr=(5,-7,3),wa=-172,hl=(6,-9,1.5),ht=16,eye=2,fr=(5,7,-10),fl=(-4,7,-45));B['ad']=[ad,{**ad,'hr':(5,-4,3),'arrow':0},{**ad,'arrow':0}]
    return {k+'h':[(q,'harpoon',None) for q in (v if k=='ch' else dense(v,7 if k=='iai' else 4 if k in('ad','au') else 3))] for k,v in B.items()}
def dev(back): # 장치마다 전용 동작
    B={}
    # 드럼통: 무릎을 말아 뛰어들고 → 안에 웅크려 테두리를 쥐고 내다보다 → 몸을 쭉 펴고 날아간다
    a=P(py=1,lean=16,cb=40,cf=24,fr=(6,9,-10),fl=(3,11,-30),hr=(7,6,4),hl=(6,8,-3),ht=6);b=P(py=2,lean=2,cb=54,cf=40,cl=13,fr=(3,8,-20),fl=(1,10,-36),hr=(5,11,4),hl=(-5,11,-4),ht=-4);c=P(py=-9,lean=8,cb=20,cf=30,cl=11,fr=(3,1,-10),fl=(-2,2,-20),hr=(6,5,5),hl=(-6,5,-4),ht=4)
    B['binn']=seq((1,a),(4,b),(5,c))
    B['bsit']=[P(py=-10+.6*sn(i/14),lean=7+1.2*sn(i/14-.1),cb=16,cf=16,cl=10,fr=(3,0,0),fl=(-3,0,-10),hr=(7,3.4+.3*sn(i/14),5),hl=(-6.4,3.4+.3*sn(i/14),-4),ht=-6+4*sn(i/14-.2),tw=5*sn(i/14)) for i in range(14)]
    B['bdck']=seq((1,B['bsit'][0]),(4,P(py=-15,lean=16,cb=10,cf=10,cl=9,fr=(3,0,0),fl=(-3,0,-10),hr=(5,7,4),hl=(1,8,-3),ht=22,eye=1)))
    B['bfly']=[P(rot=-6,lean=70,py=1,cy=0,cb=22+10*sn(2*i/14),cf=-22+7*sn(2*i/14-.3),cl=18,fr=(-13+.7*sn(i/14),5+.6*sn(i/14),-72),fl=(-15-.7*sn(i/14),8-.6*sn(i/14),-80),hr=(9,9.5+.4*sn(i/14),3),hl=(-9,-3+.5*cs(i/14),-3),ht=-34,tw=6*sn(i/14)) for i in range(14)]
    # 화물 수레: 낮게 앉아 앞턱을 잡고, 덜컹일 때마다 무릎으로 받는다
    B['cartr']=[P(py=-8.6+1.1*abs(sn(i/14)),px=-1,lean=26+2*sn(2*i/14-.1),tw=8,cb=62+9*sn(2*i/14-.3),cf=2+5*sn(2*i/14-.4),cl=16,fr=(9,0,0),fl=(-7,0,-24),hr=(11,-6.6+.6*sn(2*i/14),4),hl=(5,-7+.5*sn(2*i/14),-2),ht=-10+2*sn(2*i/14-.2),eye=1) for i in range(14)]
    # 숨방울: 무릎을 안고 둥둥 / 가고 싶은 쪽으로 손을 뻗어 민다
    B['buba']=[P(py=-1+1.2*sn(i/18),rot=5*sn(i/18-.1),lean=20+3*sn(i/18),cb=40+10*sn(i/18-.3),cf=34+8*sn(i/18-.4),cl=14,fr=(7,7+.6*sn(i/18),12),fl=(4,8+.6*sn(i/18-.1),0),hr=(8,-3.4+.6*sn(i/18),4),hl=(7,-4.4+.6*sn(i/18),-3),ht=4+4*sn(i/18-.25)) for i in range(18)]
    B['bubs']=[P(py=-1+sn(i/14),rot=10,lean=22+2*sn(i/14),cb=60+9*sn(i/14-.3),cf=8+7*sn(i/14-.4),cl=16,fr=(-1+2*cs(i/14),4+1.4*sn(i/14),-36),fl=(-5-2*cs(i/14),5-1.4*sn(i/14),-50),hr=(12,4+1.3*sn(i/14),4),hl=(10.4,1-1.3*sn(i/14),-3),ht=-14,eye=2) for i in range(14)]
    # 솟는 물살·바람: 외투를 낙하산처럼 벌린다
    B['glide']=[P(py=1+.9*sn(i/16),rot=3*sn(i/16-.1),lean=6+2*sn(i/16),cb=84+10*sn(2*i/16),cf=66+9*sn(2*i/16-.2),cl=17,fr=(4+.8*sn(i/16),3,-22),fl=(-4-.8*sn(i/16),4,-40),hr=(10,7.6+1.3*sn(i/16-.1),6),hl=(-10,7.6+1.3*sn(i/16-.15),-6),ht=-12+3*sn(i/16-.2),eye=1) for i in range(16)]
    # 튀는 부표: 깊이 눌렸다가 팔을 벌리고 솟는다
    k0=P(py=-9.5,lean=22,cb=48,cf=26,fr=(6,0,0),fl=(-6,0,-6),hr=(-6,-6,4),hl=(-8,-4,-3),ht=12);k1=P(py=2,lean=-8,cb=2,cf=0,cl=18,fr=(1,-2.6,-44),fl=(-3,-2,-56),hr=(5,12.6,4),hl=(-5,12,-4),ht=-22);k2=P(py=1,lean=2,cb=34,cf=20,fr=(5,5,-10),fl=(-1,7,-40),hr=(9,5,5),hl=(-9,5,-5),ht=-8)
    B['bnc']=seq((1,k0),(2,{**k0,'py':-10.6}),(3,k1,'o'),(4,{**k1,'cb':8}),(6,k2))
    # 밸브: 두 손으로 바퀴를 쥐고 온몸으로 돌린다
    B['valv']=[P(py=-3.4+1.6*cs(i/20),px=1+1.2*sn(i/20),lean=16-13*sn(i/20),tw=14*cs(i/20),fr=(7,0,0),fl=(-7,0,-14),hr=(9.4+2.6*cs(i/20),1.6+5*sn(i/20),4),hl=(9.4-2.6*cs(i/20),1.6-5*sn(i/20),1),ht=2-6*sn(i/20-.1),cb=18+12*sn(i/20-.2),cf=14-8*sn(i/20-.2),eye=2) for i in range(20)]
    # 국 한 그릇: 두 손으로 받쳐 들고 → 후 불고 → 기울여 마시고 → 김을 내쉰다
    s0=P(py=-.8,lean=6,hr=(7,-2,3),hl=(7,-2.4,0),fr=(3,0,0),fl=(-3,0,0),ht=12,cb=9,cf=6);s1=P(py=-.8,lean=11,hr=(7,1.4,3),hl=(7,1,0),fr=(3,0,0),fl=(-3,0,0),ht=10,cb=10,cf=6);s2=P(py=-.8,lean=-9,hr=(6,5,3),hl=(6,4.6,0),fr=(3,0,0),fl=(-3,0,0),ht=-20,eye=1,cb=5,cf=12);s3=P(py=-.4,lean=0,hr=(7,-3,3),hl=(7,-3.4,0),fr=(3,0,0),fl=(-3,0,0),ht=-10,eye=1,cb=9,cf=6)
    B['soup']=seq((1,s0),(4,s1),(5,{**s1,'lean':13}),(5,s2),(7,{**s2,'lean':-12,'ht':-24}),(5,s3),(6,s0))
    return {k:[(q,None,back) for q in v] for k,v in B.items()}
def links(w,s):
    """이어 치기 전용 동작: 솟구치기 · 도마치기 · 물레 베기 · 메치기 · 잔물결 · 되베기 · 송곳"""
    B={};F=dict(fr=(7,0,0),fl=(-7,0,-14));hv=w=='anchor';L=dict(hl=None)
    def two(q): # 닻은 두 손으로 든다
        if hv or w=='harpoon': h=q['hr'];return {**q,'hl':(h[0]-1.4,h[1]+.4 if w=='anchor' else h[1]+1.2,1)}
        return q
    # 솟구치기: 낮게 파고들어 → 칼끝을 하늘까지 긋고 → 그 힘으로 몸이 한 바퀴 돈다
    a=P(py=-8.6,px=2,lean=38,tw=40,hr=(1,-10,4),wa=-196,hl=(-7,-1,-3),cb=52,cf=-4,ht=12,eye=2,**F);b=P(py=-1,px=2,lean=2,tw=-4,hr=(11,3,4),wa=-66,hl=(-6,-4,-3),cb=22,cf=10,cl=17,eye=2,fr=(5,1,-20),fl=(-5,-1,-50));c=P(py=2,rot=-8,lean=-14,tw=-30,hr=(4,12.4,4),wa=8,hl=(-8,-4,-3),cb=0,cf=6,cl=18,ht=-18,eye=2,fr=(5,8,-14),fl=(-2.6,-2,-60))
    sp=[{**c,'yaw':yw,'hr':(3,12.4,3),'wa':4,'cb':36,'cf':30,'rot':-4} for yw in(-10,-60,-110,-160,-210,-260,-310)];e=P(py=1,lean=4,hr=(5,2,4),wa=-30,hl=(-6,1,-3),cb=40,cf=24,fr=(5,5,-8),fl=(-2,7,-40))
    B['rise']=[two(q) for q in seq((1,a),(1,{**a,'py':-9}),(3,b,'o'),(3,c,'o'))]+[two(q) for q in sp]+[two(q) for q in seq((1,{**e,'cb':46}),(3,e))]
    # 도마치기: 두 손으로 머리 위까지 치켜들었다가 통째로 내려찍는다
    a=P(py=1,px=-1,lean=-20,tw=-8,hr=(-3,12,3),hl=(-2,11,1),wa=58,ht=-12,cb=0,cf=34,eye=2,fr=(7,2,6),fl=(-5,0,-10));b=P(py=-3,px=2,lean=12,hr=(10,6,3),hl=(9,5,1),wa=-58,cb=40,cf=0,eye=2,mouth=2,fr=(10,0,0),fl=(-8,0,-30));c=P(py=-10,px=4,lean=44,hr=(11,-6,3),hl=(10,-6,1),wa=-116,ht=16,cb=64,cf=-10,eye=2,mouth=2,fr=(11,0,0),fl=(-10,0,-46));d=P(py=-4,lean=16,hr=(6,-6,3),hl=(5,-6,1),wa=-110,cb=22,cf=6,fr=(7,0,0),fl=(-6,0,-14))
    B['chop']=seq((1,mix(idle(0),a,.6)),(3,a,'o'),(2,{**a,'lean':-23,'wa':64}),(2,b,'i'),(2,c,'o'),(5,{**c,'py':-10.6}),(5,d))
    # 물레 베기: 한 다리를 길게 뻗고 바닥에 붙어 두 바퀴
    q=P(py=-10,lean=22,hr=(11,-1,4),wa=-92,hl=(-9,1,-3),cb=60,cf=44,cl=15,fr=(4,0,0),fl=(-13,0,-58),ht=6,eye=2);B['whl']=[two({**q,'yaw':30-i*48,'py':-10+.8*abs(sn(i/15)),'cb':60+8*sn(i/7.5)}) for i in range(16)]+[two(x) for x in seq((1,{**q,'cb':30}),(4,P(py=-3,lean=10,hr=(5,-6,4),wa=-110,hl=(-2,-6,-2),cb=22,cf=8,fr=(6,0,0),fl=(-6,0,-10))))]
    # 메치기: 허공에서 부둥켜안고 → 뒤로 한 바퀴 넘겨 → 머리부터 꽂는다
    g=P(lean=26,hr=(10,1,3),hl=(9.6,-1,-1),wa=60,cb=44,cf=30,cl=15,fr=(6,7,0),fl=(3,9,-24),ht=4,eye=2,mouth=2);B['grb']=[{**g,'rot':r} for r in(0,40,90,150,210,265,310,340)]+flut({**g,'rot':352,'lean':34,'hr':(9,-5,3),'hl':(8.6,-6,-1),'cb':82,'cf':50,'cl':13},8,6)
    k=P(py=-11.5,px=1,lean=40,hr=(10,-9,3),hl=(9.4,-9.6,0),wa=-100,ht=14,cb=58,cf=10,fr=(9,0,0),fl=(-9,0,-62),eye=2);B['grl']=seq((1,k),(4,{**k,'py':-12.4}),(5,{**k,'py':-9,'lean':28,'cb':30}),(5,P(py=-3,lean=8,hr=(4,-7,3),wa=-90,hl=(1,-7,-2),fr=(6,0,0),fl=(-6,0,-10))))
    # 잔물결: 제자리에서 짧게 다섯 번, 마지막은 온몸으로
    fl=[]
    for i,(y,z) in enumerate(((3,-70),(-3,-96),(6,-58),(-1,-88),(4,-72))):
        w0=P(py=-3.6,px=0,lean=6,tw=-22,hr=(0,y*.6,4),wa=z+34,hl=(7,-1,-2),cb=16+5*sn(i/3),cf=16,eye=2,**F);w1=P(py=-4.4,px=2.4,lean=20,tw=30,hr=(12.4,y,3),wa=z,hl=(-7,-1,-3),cb=38+5*sn(i/3),cf=4,eye=2,**F);fl+=[two(w0),two(mix(w0,w1,.7)),two(w1),two(mix(w1,w0,.3))]
    G=dict(cb=60,cf=-2,cl=17,fr=(12,0,0),fl=(-10,0,-40));f0=P(py=-6.4,px=-5,lean=-14,tw=-56,hr=(-10,0,4),wa=-86,hl=(9,1,-1),cb=0,cf=28,eye=2,**F);f1=P(py=-7,px=6,lean=34,tw=42,hr=(12.6,1,3),wa=-92,hl=(-10,1,-3),eye=2,mouth=2,**G)
    B['flur']=fl+[two(x) for x in seq((1,mix(fl[-1],f0,.6)),(3,f0),(2,f1,'o'),(4,{**f1,'cb':50}),(5,P(py=-2,lean=8,hr=(5,-6,3),wa=-100,hl=(0,-6,-2),cb=18,cf=6,**F)))]
    # 되베기: 칼을 거꾸로 쥐고 등 뒤를 가르며 지나가, 한 무릎으로 멈춘다
    r0=P(py=-6,px=-3,lean=16,tw=40,hr=(3,-5,4),wa=132,hl=(8,-1,-2),cb=20,cf=20,eye=2,**F);r1=P(py=-8,px=5,lean=50,tw=-20,hr=(-9,-2,4),wa=104,hl=(8,4,-3),ht=26,cb=70,cf=-14,cl=18,eye=2,fr=(12,0,0),fl=(-12,0,-52));r2=P(py=-10.5,px=3,lean=20,tw=-44,hr=(-10,3,4),wa=78,hl=(5,-6,1),ht=-4,cb=46,cf=14,fr=(9,0,0),fl=(-8,0,-62));B['back']=seq((1,r0),(3,r1,'o'),(4,{**r1,'cb':60}),(4,r2,'o'),(6,{**r2,'cb':22}),(4,P(py=-2.4,lean=8,hr=(2,-7,4),wa=120,hl=(3,-6,1),fr=(5,0,0),fl=(-4,0,0))))
    # 송곳: 벽을 차고 온몸을 눕혀 돌며 꿰뚫는다
    B['drl']=[{**P(rot=0,py=0,lean=66,hr=(12.4,5.4,2),wa=-90,hl=(10,4,-1),cb=-2+5*sn(i/5),cf=-30+5*sn(i/5+.3),cl=18,ht=-40,eye=2,fr=(-13,4+1.4*sn(i/10),-74),fl=(-15,6-1.4*sn(i/10),-80)),'tw':46*sn(i/10)} for i in range(10)]
    return {k+s:[({kk:vv for kk,vv in q.items() if vv is not None},w,None) for q in v] for k,v in B.items()}
ALL={}
def job(a): return frame(*a)
if __name__=='__main__':
    import sys,time;t=time.time();A=Atlas(2048);META={}
    from multiprocessing import Pool;pool=Pool(2);sets=[(r,{**base(r),**dev(r)}) for r in('knife','anchor','harpoon')]+[('',rodset()),('',knife()),('',anchor()),('',harpoon()),('',links('knife','k')),('',links('anchor','a')),('',links('harpoon','h'))];view={}
    for tag,st in sets:
        for k,v in st.items():
            n=k+({'knife':'_k','anchor':'_a','harpoon':'_h'}[tag] if tag else '')
            for (q,w,b),(rgb,nm,J) in zip(v,pool.map(job,v,chunksize=2)):
                A.add(n,rgb,nm,66,96);view.setdefault(n,[]).append(rgb)
                # 손/목 위치(줄, 수건을 붙일 자리)
                M=T(*J['hR'])@Rz(J['wa']);bd=q.get('bend',0);tip=cam(None,(M@np.array([bd*9,36,0,1] if w=='rod' and 'bend' in q else [0,27.5,0,1]))[:3],0,0,1,YAW,6);hd=cam(None,J['hR'],0,0,1,YAW,6);nk=cam(None,J['neck']-np.array([3.4,0,0]),0,0,1,YAW,6);META.setdefault(n,[]).append([round(float(z),1) for z in(*hd,*tip,*nk)])
    for rg in('knife','anchor','harpoon'):
        for yw in(56,80):
            rgb,nm,J=frame({**idle(0),'py':-1.4,'cb':20,'cf':14},None,rg,yaw=yw);A.add('turn_'+rg[0],rgb,nm,66,96);META.setdefault('turn_'+rg[0],[]).append(META['idle_'+rg[0]][0])
    pool.close();print(A.save('out/hero'),len(A.fr),time.time()-t);json.dump(META,open('out/hero_pt.json','w'),separators=(',',':'))
    def show(names,f,z=2):
        r=[];
        for n in names: r+=view[n]
        c=[x[6:126,8:136] for x in r];sheet(c,z,8).save(f)
    show(['idle_k','run_a','jump_k','apex_k','fall_k','land_h','dash_h','wall_a','flip_k','hurt_k','die_k','drink_k'],'out/h1.png');show(['kick_k','yank','catch','ctrk'],'out/h4.png');show(['binn_k','bsit_k','bdck_k','bfly_k','cartr_k','buba_k','bubs_k','glide_k','bnc_k','valv_k','soup_k'],'out/h5.png');show(['throw','swing','zip','tug','set','sit','a1k','a2k','a3k','auk','adk'],'out/h2.png');show(['a1a','a2a','aaa','aua','ada','adla','a1h','auh','adh','aak','cast_k','up_k','bow_k'],'out/h3.png')
