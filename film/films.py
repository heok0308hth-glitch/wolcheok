from kit import *;from env1 import boat,lighthouse;import mobs3 as M3,boss,props
rr=np.random.RandomState(4)
DAWN=dict(sun=(.30,.20,1),sunc=h('#ffc08a',2.5),zen=h('#0f5c93',.85),hor=h('#ffb48c',.95),haze=h('#f6b08c',.62),deep=h('#011f36'),shal=h('#17958f',.85))
DUSK=dict(sun=(.2,.9,.5),sunc=h('#ffdca8',1.5),zen=h('#12304f',.8),hor=h('#3d6f84',.6),haze=h('#3f6a80',.40),deep=h('#031c36',.9),shal=h('#3a94a0',.62))
NIGHT=dict(sun=(0,.55,1),sunc=h('#fff0c4',1.1),zen=h('#040a22',.9),hor=h('#1b2a5a',.8),haze=h('#2b3566',.40),deep=h('#010714',1.),shal=h('#1c4f78',.6))
CLEAR=dict(sun=(-.35,.42,1),sunc=h('#fff0cf',2.0),zen=h('#2d86c8',1.),hor=h('#bfe6ee',1.),haze=h('#fbeed2',.85),deep=h('#04415c'),shal=h('#2cb8ac',1.))
KD=dict(key=(-.5,.45,-.5),lit=(1.5,1.05,.7),rimk=2.4,rim=(2.4,1.5,.8),amb=(.28,.38,.55));KN=dict(key=(-.2,.8,-.3),lit=(.7,.95,1.05),rimk=1.6,rim=(.9,1.5,1.5),amb=(.16,.30,.40));KW=dict(key=(-.5,.6,.45),lit=(1.25,1.1,.9),rimk=.7,amb=(.55,.66,.76))
def kid(t,k=KD,yaw=150,up=0,s=5.,q=None): i=int(t*10)%16;return cache(('k',i,up,yaw,s,id(k),q),lambda:actor('kid',{**still(i/16,ht=-8-14*up,lean=1-4*up,hl=(2.2+.6*sn(i/16),-9.6,-2.6),hr=(1.8+.4*sn(i/16+.2),-9.8,3.4))},yaw,s,300,340,**k))
def boat_(k=KD,s=3.2,yaw=24): return cache(('b',id(k),yaw),lambda:hi(boat(0),640,520,300,430,s,yaw,6,**k))
def house_(k=KD,lit=1,yaw=22): return cache(('h',id(k),lit,yaw),lambda:hi(props.house(58,30,lit),620,420,310,380,3.2,yaw,6,**k))
def light_(k=KD): return cache(('l',id(k)),lambda:hi(lighthouse(),330,700,165,680,4.2,10,4,**k))
def swim(kd,k=KD,n=12):
    f=dict(mack=M3.mack,whale=M3.wha,marlin=M3.mrl,jel=M3.jel)[kd];s=dict(mack=2.2,whale=9.,marlin=6.,jel=5.)[kd];w=dict(mack=(150,100),whale=(520,340),marlin=(320,200),jel=(200,220))[kd];return cache(('f',kd,id(k)),lambda:[hi(f(i/n),w[0],w[1],w[0]//2,w[1]//2,s,18,4,**k) for i in range(n)])
def thing(o,c,im,p,m,rot=0,fog=(.62,.42,.30),fd=.0042,al=1.,flip=0,anchor=0):
    """3차원 자리에 그림을 놓는다. m: 그림 1픽셀의 실제 크기"""
    q=c.p(p)
    if not q: return o
    s=q[2]*m
    if s<.02: return o
    if flip: im=im[:,::-1]
    return over(o,im,q[0],q[1]+anchor*im.shape[0]*s,al,s,rot,fog=fog,fk=1-math.exp(-q[3]*fd))
def school(o,c,t,ctr,R,n,sp,seed,kd='mack',m=.07,hh=30,rise=6.,k=KD,**a):
    r=np.random.RandomState(seed);fr=swim(kd,k);L=[]
    for i in range(n):
        a_=r.uniform(0,6.283)+t*sp*r.uniform(.8,1.2);y=(r.uniform(0,hh)+t*rise*r.uniform(.8,1.2))%hh;rad=R*r.uniform(.8,1.35);p=(ctr[0]+math.cos(a_)*rad,ctr[1]+y,ctr[2]+math.sin(a_)*rad);L.append((-((np.array(p)-c.ro)@c.f),p,a_,i,r.uniform(.8,1.25)))
    for z,p,a_,i,g in sorted(L,key=lambda x:x[0]): fl=math.sin(a_)*sp>0;o=thing(o,c,fr[int(t*10+i*3)%len(fr)],p,m*g,24*(1 if fl else -1)*(1 if rise>0 else -1),flip=fl,**a)
    return o
def mirror(o,im,x,y,s,t,k=.55,tint=(.95,.8,.75)):
    """젖은 바닥에 비친 그림자"""
    f=im[::-1].copy();n=f.shape[0];r=np.arange(n);dx=(np.sin(r*.16+t*3)+np.sin(r*.31-t*4.1)*.6)*(1.2+r*.02)
    mp=np.repeat(np.arange(f.shape[1],dtype=np.float32)[None],n,0)+dx[:,None].astype(np.float32);f=cv2.remap(f,mp,np.repeat(r[:,None].astype(np.float32),f.shape[1],1),cv2.INTER_LINEAR);f=f*np.linspace(k,.05,n,dtype=np.float32)[:,None,None];f[...,:3]*=np.array(tint,np.float32);return over(o,f,x,y+f.shape[0]*s-2*s*30*0,1,s,0)
def line(o,a,b,w,col,k=1.,sag=0):
    n=24;P_=[(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n+sag*math.sin(math.pi*i/n)) for i in range(n+1)];m=np.zeros((H,W),np.uint8);cv2.polylines(m,[np.int32([(x*16,y*16) for x,y in P_])],False,255,max(1,int(w)),cv2.LINE_AA,4);f=m.astype(np.float32)[...,None]/255*k;return o*(1-f)+f*np.array(col,np.float32)
def rain(o,t,n,seed,v=1500,L_=46,k=.5,slant=.06,col=(.9,1.,1.)):
    r=np.random.RandomState(seed);x=r.uniform(-60,W+60,n);y=(r.uniform(0,H+200,n)+v*r.uniform(.7,1.3,n)*t)%(H+200)-100;z=r.uniform(.4,1.,n);m=np.zeros((H,W),np.uint8)
    for a,b,q in zip(x,y,z): cv2.line(m,(int(a*8),int(b*8)),(int((a-L_*q*slant)*8),int((b-L_*q)*8)),int(255*k*q),1,cv2.LINE_AA,3)
    f=m.astype(np.float32)[...,None]/255;return o+f*np.array(col,np.float32)*.6

# ── 1. 바다가 오르던 날 ──
F1=Film('rise');F1.cl=(3,DAWN['sun'])
C1=[(rr.uniform(-1,1)*(70+z*.75),z,rr.uniform(5,9.5)*(1+z/240),rr.uniform(-1.6,1.6),rr.uniform(0,.30)) for z in np.linspace(105,420,15)];C1[1]=(-26,124,9,1.,0.);C1[3]=(48,170,12,-1.2,.05)
def cols1(k,H_=175,base=-2): return [col(x,z,r,base+max(0,k-d)*H_*1.25,base,i*1.7+.4,l) for i,(x,z,r,l,d) in enumerate(C1)]
@F1.shot(8.0)
def _(t,u):
    e=sm(0,1,u);ro=(lerp(1.6,.4,e),lerp(1.7,2.3,e),lerp(-3.2,1.5,e));ta=(lerp(1.4,-3,e),lerp(5.4,11,sm(.25,1,u)),40);c=Cam(ro,ta,1.02);k=sm(2.4,9.2,t)*.56
    o=bg(dict(DAWN,ro=ro,ta=ta,fov=1.02,t=t,sea=.1,ex=[.42,92,1,0,0,.42],puddle=.62,ground=0,fogd=.0012),cols1(k));o=rays(o,W*.68,H*.36,.45)
    im=kid(t,up=sm(3,6,t)>.5);q=c.p((-2.6,.05,11.5));s=q[2]*.0062;o=mirror(o,im,q[0],q[1]-26*s,s,t);o=over(o,im,q[0],q[1]+30*s,1,s)
    kk=sm(1.4,4.4,t);T=t*(.2+.8*sm(1.6,6,t));o=Drops(420,((-12,12),(-.4,9),(2.5,26)),2.1,3,.03).draw(o,c,T,kk);return Drops(46,((-1.6,1.6),(-.6,3.6),(.7,2.6)),1.3,8,.013).draw(o,c,T,kk),1.,sm(0,1.1,t)
@F1.shot(7.4)
def _(t,u):
    T=t+7;e=sm(0,1,u);ro=(lerp(-34,-8,e),lerp(13,24,e),lerp(-10,6,e));ta=(lerp(-6,14,e),lerp(16,46,e),110);c=Cam(ro,ta,.98);k=.34+.72*sm(0,7.6,t)
    o=bg(dict(DAWN,ro=ro,ta=ta,fov=.98,t=T,sea=.1,gK=0,ex=[.6,92,1,0,0,.42],ceilK=.36*sm(3,7.6,t),ceil=170,fogd=.0012),cols1(k));o=rays(o,W*.66,H*.3,.45);o=school(o,c,T,(-26,6,124),15,52,-.8,3,m=.05,hh=95,rise=13)
    for i,(x,z,d,s) in enumerate(((18,210,1.6,1.1),(-96,190,0.,1.),(62,150,.2,1.),(-30,78,.9,1.1))): a=max(0,t-d);o=thing(o,c,boat_(),(x+a*1.6*(1 if i%2 else -1),.4+a*a*1.45,z),s*.075,(1 if i%2 else -1)*a*5+math.sin(T+i)*2)
    return Drops(520,((-45,55),(-1,70),(12,120)),9,5,.13).draw(o,c,t,.8,st=.05)
@F1.shot(7.6)
def _(t,u):
    # 올려다본다. 물이 하늘에서 이어 붙고, 집들이 빙글 돌며 오른다
    e=sm(0,1,u);ro=(0,2,0);ta=(lerp(2,-3,e),30,lerp(34,20,e));c=Cam(ro,ta,1.2,lerp(-.10,.14,e));T=t+14;ck=lerp(.30,1.0,sm(0,6.4,t))
    r2=np.random.RandomState(12);cs_=[col(math.sin(a)*d,math.cos(a)*d,rd,900,-2,a*3,0) for a,d,rd in((-.62,70,6),(.55,86,7),(-.12,150,9),(1.05,130,8),(-1.2,120,8),(.22,230,12))]
    p={**DAWN};m=sm(2,7.4,t)
    for n_ in('sunc','zen','hor','haze','deep','shal'): p[n_]=lerp(np.array(DAWN[n_]),np.array(DUSK[n_]),m)
    p['sun']=(lerp(.30,.15,m),lerp(.45,1.,m),lerp(1,.6,m));o=bg({**p,**dict(ro=ro,ta=ta,fov=1.2,roll=lerp(-.10,.14,e),t=T,ceilK=ck,ceil=130,fogd=.0016,gK=0,ex=[1,60,1,0,0,.42])},cs_);fg=tuple(lerp(np.array([.55,.40,.32]),np.array([.14,.28,.34]),m))
    for i,(im,x,z,y0,v,m_,sp) in enumerate(((house_(),-16,62,14,5.2,.075,9),(house_(lit=0),26,84,30,4.4,.075,-7),(boat_(),6,60,34,5.6,.06,12),(house_(),44,120,10,7.,.08,-5),(light_(),-46,120,18,5.4,.08,4))): o=thing(o,c,im,(x+math.sin(T*.4+i)*2,y0+v*t,z),m_,sp*t*.55+i*11-20,fog=fg,fd=.005)
    o=school(o,c,T,(8,0,54),17,46,.7,9,m=.045,hh=110,rise=11,fog=fg,fd=.005);o=rays(o,W*.5,H*.1,.35,col=(1.,.92,.7))
    return Drops(560,((-34,34),(2,90),(8,70)),13,6,.12).draw(o,c,t,.8,(.8,1.1,1.1),.05),1.,1-sm(6.7,7.6,t)

# ── 2. 줄이 끊어진 뒤 ──
F2=Film('gone');F2.cl=(3,DAWN['sun'])
@F2.shot(6.6)
def _(t,u):
    e=sm(0,1,u);ro=(0,2,0);ta=(lerp(-1,1.5,e),32,lerp(24,15,e));rl=lerp(.05,-.06,e);c=Cam(ro,ta,1.05,rl);T=t+22;cs_=[col(math.sin(a)*d,math.cos(a)*d,rd,900,-2,a*3,0) for a,d,rd in((-.75,80,7),(.72,90,8),(-1.3,120,8),(1.3,140,9),(.1,240,11))]
    o=bg(dict(DUSK,ro=ro,ta=ta,fov=1.05,roll=rl,t=T,ceilK=1,ceil=130,fogd=.0016,gK=0),cs_);o=rays(o,W*.5,H*.2,.5,col=(1.,.92,.7));fg=(.14,.28,.34)
    i=int(t*8)%16;im=cache(('mom',i),lambda:actor('mom',still(i/16,lean=-14,ht=16,hr=(9,7+1.2*sn(i/16),3),hl=(-8,6+1.2*sn(i/16+.3),-3),fr=(5,2+sn(i/16),18),fl=(-5,1-sn(i/16),-14)),60,7.,520,620,**KN))
    y=lerp(9.5,70,sm(0,1,u*.98)**2.3);x=math.sin(t*.7)*1.2-.6;z=lerp(8.5,30,sm(0,1,u)**1.3);q=c.p((x,y,z));pts=[]
    for j in range(40): v=j/39;w=c.p((x+math.sin(v*5+t*1.7)*(1.4*v)+v*1.2,y-.9-v*11,z-v*1.0));pts.append(w[:2] if w else pts[-1])
    m=np.zeros((H,W),np.uint8);cv2.polylines(m,[np.int32(np.array(pts)*16)],False,255,2 if u<.4 else 1,cv2.LINE_AA,4);f=(m.astype(np.float32)/255)[...,None];o=o*(1-f*.9)+f*np.array((.95,.45,.25),np.float32)
    o=thing(o,c,im,(x,y,z),.0052*2.1,math.sin(t*.8)*9+4,fog=fg,fd=.012,anchor=.5);o=school(o,c,T,(0,0,60),24,34,.5,5,m=.045,hh=120,rise=9,k=KN,fog=fg,fd=.007)
    return Drops(420,((-30,30),(2,100),(6,60)),12,7,.11).draw(o,c,t,.7,(.7,1.1,1.1),.05),1.,sm(0,.5,t)
@F2.shot(8.4)
def _(t,u):
    # 텅 빈 바닥. 물천장 아래 아이 하나와 할매
    e=sm(0,1,u);ro=(lerp(0,0,e),lerp(2.2,7.5,e),lerp(-2,-9,e));ta=(0,lerp(6,9,e),40);c=Cam(ro,ta,1.0);T=t+30
    o=bg(dict(DUSK,ro=ro,ta=ta,fov=1.0,t=T,ceilK=1,ceil=120,fogd=.0030,ex=[.5,60,0],puddle=.35),());o=rays(o,W*.5,H*.1,.4,col=(1.,.92,.7));im=kid(t,KN,up=1);fg=(.14,.24,.30)
    for x,z,k_,sc,fl in((17,34,'b',.062,0),(-24,58,'b',.062,1)): 
        q=c.p((x,.4,z));s=q[2]*sc;o=mirror(o,boat_(KN),q[0],q[1]-104*s,s,t,.35,(.7,.85,.95));o=over(o,boat_(KN)[:,::-1] if fl else boat_(KN),q[0],q[1]+78*s,1,s,0,fog=fg,fk=1-math.exp(-q[3]*.012))
    q=c.p((-1.6,.1,8));s=q[2]*.0062;o=mirror(o,im,q[0],q[1]-26*s,s,t,.5,(.6,.9,.9));o=over(o,im,q[0],q[1]+30*s,1,s,fog=fg,fk=.12);return Drops(90,((-10,10),(0,14),(4,30)),1.0,17,.022).draw(o,c,t,.8,(.7,1.1,1.1)),1.,sm(0,.8,t)*(1-sm(7.4,8.4,t))

# ── 3. 막차가 하늘바다로 ──
F3=Film('train');F3.cl=(5,(.35,.55,1))
def cars(k=KN): return cache('cars',lambda:[hi(boss.b3h(0,1),620,420,310,300,3.4,20,4,**k),hi(boss.b3b(0),520,420,260,300,3.4,20,4,**k),hi(boss.b3b(1),520,420,260,300,3.4,20,4,**k),hi(boss.b3t(),520,420,260,300,3.4,20,4,**k)])
@F3.shot(8.2)
def _(t,u):
    e=sm(0,1,u);ro=(-30,lerp(18,40,e),0);ta=(lerp(10,30,e),lerp(34,84,e**1.4),92);c=Cam(ro,ta,1.0,.06);T=t+3;ev=dict(DUSK,sunc=h('#ffe0b0',1.8),zen=h('#1b3f7a',.9),hor=h('#f0a27e',.8),haze=h('#c98f88',.55),sun=(.35,.55,1));o=bg(dict(ev,ro=ro,ta=ta,fov=1.0,roll=.06,t=T,sea=-60,gK=0,ceilK=1,ceil=150,fogd=.0015,ex=[1,60,1,0,0,.42]),());o=rays(o,W*.62,H*.22,.45);fg=(.42,.34,.34);C_=cars()
    pos=lambda s:np.array([-70+s*17+0*s,16+1.9*max(0,s-1)**2.35,100+math.sin(s*.5)*6])
    for j in range(8,-1,-1):
        s=t*1.02+.6-j*.66;p=pos(s);p2=pos(s+.05);a,b=c.p(p),c.p(p2)
        if not a or not b or p[1]>158: continue
        ang=-math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]));o=thing(o,c,C_[0 if j==0 else 3 if j==8 else 1+j%2],p,.072,ang,fog=fg,fd=.0035)
        if j<8: o=glow(o,a[0],a[1],60,(1.,.7,.3),.10)
    for s in np.arange(0,9,.12):
        if s<t*1.02+.6-5.4:
            p=pos(s);q=c.p(p+np.array([0,-4,0]))
            if q: o=glow(o,q[0],q[1],7+3*math.sin(s*9),(1.,.8,.45),.5*math.exp(-(t*1.02-5-s)*.5))
    hit=t-6.1
    if hit>0: q=c.p(pos(6.75));o=glow(o,q[0],q[1],420*min(1,hit*1.6),(.9,1.1,1.),1.6*min(1,hit*1.4));o=Drops(260,((15,75),(80,150),(70,130)),-34,4,.30).draw(o,c,hit,.9,(.9,1.1,1.1),.05)
    return Drops(160,((-60,60),(10,120),(20,120)),-3,5,.14).draw(o,c,t,.5),1.+max(0,hit)*.8,sm(0,.6,t)

# ── 4. 달은 찌다 ──
F4=Film('moon');F4.cl=None
def mo(el,r,az=0.): return [1,60,0,0,0,.5,az,el,r,0,1]
@F4.shot(8.0)
def _(t,u):
    e=sm(0,1,u);ro=(0,lerp(1.6,9,e),0);ta=(lerp(-7,0,e),lerp(5,24,e),60);c=Cam(ro,ta,.92);o=bg(dict(NIGHT,ro=ro,ta=ta,fov=.92,t=t*.45+3,sea=0,seaA=.34,foam=0,gK=0,star=.9,fogd=.0016,sun=(0,.10,1),ex=mo(.115,.27)),())
    f=np.array([0,math.sin(.115),math.cos(.115)]);top=c.p(np.array(ro)+np.array([0,math.sin(.115+.275),math.cos(.115+.275)])*300);y0=top[1]
    o=line(o,(top[0],y0+3),(top[0]+lerp(6,14,e),-40),lerp(2,4,e),(1.1,1.0,.8),.85*sm(2.8,5,t))
    r=np.random.RandomState(3);im=cache('bk',lambda:actor('hero' if 'hero' in WHO else 'kid',still(0),150,4.,300,330,**KN))
    if t>4.4: a=t-4.4;o=glow(o,top[0]+lerp(6,14,e)*.5,y0-(a*230),46,(1.2,1.1,.8),.9*max(0,1-a*.35))
    return Drops(120,((-20,20),(0,16),(6,50)),.5,6,.02).draw(o,c,t,.7,(1.,1.,.8)),1.,sm(0,1.2,t)
def city(w=1500,hh=560,seed=5):
    """미끼로 매달린 도시: 거꾸로 걸린 불빛"""
    r=np.random.RandomState(seed);im=np.zeros((hh,w,4),np.float32);cx=w/2
    for k in range(3):
        for x in np.arange(60,w-60,18):
            d=abs(x-cx)/(w/2);H_=(1-d**2)*hh*(.30+.18*k)*r.uniform(.45,1.)+16;ww=r.randint(12,30);x0,x1=int(x),int(min(w,x+ww));y0=0;y1=int(min(hh,H_*(1.25-.25*k)));z=.35+.25*k
            col_=np.array([.030,.055,.085])*z*2;im[y0:y1,x0:x1,:3]=col_;im[y0:y1,x0:x1,3]=1;im[y0:y1,x0:x0+1,:3]=col_*2.2
            for yy in range(6,y1-5,9):
                for xx in range(x0+3,x1-3,6):
                    if r.rand()<.26: im[yy:yy+4,xx:xx+3,:3]=np.array([(1.5,1.05,.5),(1.4,1.2,.8),(.7,1.1,1.2)][r.choice(3,p=[.70,.26,.04])])*r.uniform(.5,1.2)
    return im[::-1].copy()
@F4.shot(8.6)
def _(t,u):
    # 수면 밑: 달에서 내려온 줄 끝에 우리가 사는 땅이 걸려 있다
    e=sm(0,1,u);ro=(0,lerp(-6,-58,e),0);ta=(0,lerp(20,-78,sm(.12,1,u)),110);c=Cam(ro,ta,.98);T=t+40;o=bg(dict(DUSK,ro=ro,ta=ta,fov=.98,t=T,ceil=26,ceilK=1,gK=0,fogd=.0042,sunc=h('#ffeab0',1.2),haze=h('#0a2f4a',.30),hor=h('#0a2f4a',.30),zen=h('#0c3a58',.5),deep=h('#021a30'),shal=h('#1f7f96',.7),ex=[1,60,0]),())
    dn=sm(-10,-60,ta[1]*1.);o=o*lerp(1,.8,dn);C_=cache('city',city);q=c.p((0,-78,150));tp=c.p((0,26,150));s=q[2]*.105
    if q: o=glow(o,q[0],q[1]-120*s,620*s,(.9,.6,.28),.34);o=line(o,(tp[0],tp[1]),(q[0],q[1]-90*s),2.6,(1.2,1.1,.8),.9);o=over(o,C_,q[0],q[1],1,s,math.sin(t*.7)*1.1,fog=(.02,.08,.13),fk=.18)
    if q: # 땅을 꿴 바늘
        S=s*1.0;hk=[(0,-10),(0,150)]+[(130-130*math.cos(a),150+130*math.sin(a)) for a in np.linspace(0,math.pi*.96,20)]+[(262,40)];hk=[(q[0]+x*S*1.5,q[1]+y*S*1.5) for x,y in hk];m=np.zeros((H,W),np.uint8);w_=max(2,int(26*S*1.5));cv2.polylines(m,[np.int32(np.array(hk)*16)],False,255,w_,cv2.LINE_AA,4);e_=hk[-1];cv2.fillPoly(m,[np.int32(np.array([(e_[0]-w_*.5,e_[1]),(e_[0]+w_*.3,e_[1]-w_*2.6),(e_[0]+w_*.5,e_[1]),(e_[0]-w_*1.6,e_[1]+w_*1.3)])*16)],255,cv2.LINE_AA,4)
        a_=m.astype(np.float32)/255;g_=cv2.GaussianBlur(a_,(0,0),max(1,w_*.28));lx=np.clip((np.roll(g_,2,1)-np.roll(g_,-2,1))*3.2,-1,1);cc=np.array((.07,.12,.17),np.float32)+np.clip(-lx,0,1)[...,None]*np.array((.55,.62,.62),np.float32)+np.clip(lx,0,1)[...,None]*np.array((.30,.20,.10),np.float32);fk=np.clip((yy-q[1])/(420*S),0,1)*.45;o=o*(1-a_[...,None]*(1-fk[...,None]))+cc*(a_*(1-fk))[...,None];o=over(o,C_,q[0],q[1],1,s,math.sin(t*.7)*1.1,fog=(.02,.08,.13),fk=.18)
    o=school(o,c,T,(0,-90,150),58,40,.32,6,m=.06,hh=70,rise=1.5,k=KN,fog=(.03,.10,.15),fd=.006);w=swim('whale',KN);p=(lerp(-95,80,u),-46+math.sin(t)*2,118);o=thing(o,c,w[int(t*5)%12],p,.085,4,fog=(.03,.10,.15),fd=.007)
    return Drops(200,((-60,60),(-130,20),(30,160)),2,8,.20).draw(o,c,t,.45,(.6,.9,1.)),1.,sm(0,.7,t)*(1-sm(7.7,8.6,t))

# ── 5. 비 ──
F5=Film('rain');F5.cl=(8,CLEAR['sun'])
@F5.shot(7.4)
def _(t,u):
    e=sm(0,1,u);ro=(0,3,0);ta=(lerp(-6,4,e),lerp(40,30,e),40);c=Cam(ro,ta,1.1,.04);T=t+60;m=sm(1.4,7.2,t);p={}
    for n_ in('sunc','zen','hor','haze','deep','shal'): p[n_]=lerp(np.array(DUSK[n_]),np.array(CLEAR[n_]),m*.8)
    o=bg({**p,**dict(sun=(-.2,.8,1),ro=ro,ta=ta,fov=1.1,roll=.04,t=T*1.4,ceil=120,ceilK=lerp(1,.26,m),gK=0,fogd=.0016,ex=[1,60,1,0,0,.5])},());o=rays(o,W*.42,H*.12,.35+.4*m)
    n=int(1500*sm(.6,4,t));o=Drops(1500,((-26,26),(-6,70),(4,60)),-26,3,.045).draw(o,c,t,.75*sm(.6,3.4,t),st=.035);fg=(.35,.5,.5)
    for i,(im,x,z,y0,v) in enumerate(((boat_(KW),-20,70,86,-5.5),(house_(KW),24,92,92,-6),(house_(KW,0),-50,130,104,-7))): o=thing(o,c,im,(x,y0+v*t,z),.075,math.sin(T*.5+i*2)*5,fog=fg,fd=.004)
    return o,1.,sm(0,.8,t)
@F5.shot(9.6)
def _(t,u):
    # 돌아온 바다. 빗속의 마당에서 내려다본 항구
    e=sm(0,1,u);ro=(lerp(-10,6,e),lerp(24,17,e),0);ta=(lerp(-2,12,e),lerp(13,16,e),90);c=Cam(ro,ta,.94);T=t+10;br=sm(3,9,t);o=bg(dict(CLEAR,ro=ro,ta=ta,fov=.94,t=T,sea=0,gK=0,seaA=.7,foam=.9,fogd=.0014,ex=[1,60,1,0,0,.5]),());o=rays(o,W*.28,H*.2,.5*br+.1);fg=(.75,.82,.80)
    for im,x,z,m_,fl in((light_(KW),88,230,.085,0),(boat_(KW),-52,150,.075,0),(boat_(KW),34,108,.075,1),(boat_(KW,yaw=40),-8,190,.075,1)): b=math.sin(T*.9+x)*1.0;o=thing(o,c,im,(x,-1.4+b*.35-(5.6 if m_<.08 else 0),z),m_,b*1.6 if m_<.08 else 0,fog=fg,fd=.0022,flip=fl)
    o=rain(o,t,int(lerp(520,130,br)),4,k=lerp(.55,.30,br));return o,lerp(.84,.90,br),sm(0,.7,t)*(1-sm(8.4,9.6,t))
FS=dict(F1=F1,F2=F2,F3=F3,F4=F4,F5=F5)
if __name__=='__main__':
    import time;a=sys.argv[1];F=FS[a]
    if F.cl: setcl(*F.cl)
    if sys.argv[2]=='go': F.render();sys.exit()
    ts=[float(x) for x in sys.argv[2].split(',')];t0=time.time();F.still(ts,sys.argv[3] if len(sys.argv)>3 else 'm.png');print(round((time.time()-t0)/len(ts),2),'초/장',F.n)
