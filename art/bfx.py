"""보스 전용 이펙트. 열 명이 모양을 하나도 나눠 쓰지 않는다.
b1 등대지기  부서진 등갓 유리와 빛줄기   b2 경매사  먹물과 동전, 낙찰 도장   b3 막차  전기 불꽃과 차표
b4 물숨  물결 칼날과 숨방울              b5 낚시꾼  검은 낚싯줄과 달무리      m1 형제  진흙과 비늘
m2 만복  얼음 결정                      m3 방패연  바람과 색종이            m4 작년의 이레  바늘땀과 천 조각   m5 하나만더  붉은 실과 바늘
m6 그물 어멈  그물코와 납추                m7 검표원  구멍 난 차표와 신호등 불빛        m8 달방아지기  달가루와 초승달"""
src=open('fxa.py').read();exec(src[:src.index("for c,R,th in(('k'")]);A=Atlas(2048);R_=np.random.RandomState
PAL={'b1':('#5a1a0c','#a8401c','#f08c30','#ffd070','#fff0b8','#ffffff'),'b2':('#160a24','#3a1c54','#6c3c8c','#e0a030','#ffd868','#fff6d0'),'b3':('#0c2438','#14587c','#1cb0c8','#7cf4ec','#f8f07c','#ffffff'),'b4':('#0a3c4c','#127c88','#38c0b8','#98ecd8','#dcfff4','#ffffff'),'b5':('#0a0812','#221a30','#5c1424','#c02c3c','#e8dcc8','#fffcf0'),
'm1':('#2c1a10','#58381e','#8c6032','#c09450','#e8cc84','#fff4cc'),'m2':('#1c4468','#3880ac','#74bcdc','#b4e4f4','#e4faff','#ffffff'),'m3':('#1c5870','#3ca0b0','#a0e0dc','#f0563c','#ffd048','#ffffff'),'m4':('#1c2848','#445c94','#88a4d4','#c8dcf4','#ff7464','#ffffff'),'m5':('#38060f','#7c1020','#c8283a','#ff6458','#c8d0dc','#ffffff'),'m6':('#1a1028','#463660','#8c7a64','#dcc8a0','#f08c38','#fffaf0'),'m7':('#141c34','#3c4c74','#c87420','#ffc048','#f0e4c0','#ffffff'),'m8':('#1c2450','#4460a8','#90b4e4','#d0ecfc','#f4e8b0','#ffffff')}
P={k:hexc(*v) for k,v in PAL.items()}
def new(w,h=None): return np.zeros((h or w,w,4),np.uint8)
def fill(o,m,c): o[m,:3]=c;o[m,3]=255
def ramp(o,v,p):
    on=v>=0;k=np.clip(v,0,5).astype(int);o[on,:3]=p[k[on]];o[on,3]=255
def poly(o,pts,x,y,r,s,c,hi=None,out=None):
    a=np.array(pts,float)*s;q=np.stack([a[:,0]*math.cos(r)-a[:,1]*math.sin(r)+x,a[:,0]*math.sin(r)+a[:,1]*math.cos(r)+y],1);q=np.round(q).astype(np.int32)
    b=o.copy()
    if out is not None: cv2.polylines(b,[q],True,[*map(int,out),255],2 if s>1.3 else 1)
    cv2.fillPoly(b,[q],[*map(int,c),255])
    if hi is not None: cv2.line(b,tuple(map(int,q[0])),tuple(map(int,q[1])),[*map(int,hi),255],1)
    o[:]=b
def ln(o,pts,c,w=1): cv2.polylines(o,[np.round(np.array(pts)).astype(np.int32)],False,[*map(int,c),255],w)
def disc(o,x,y,r,c,hi=None):
    cv2.circle(o,(int(round(x)),int(round(y))),max(0,int(round(r))),[*map(int,c),255],-1)
    if hi is not None and r>1.4: cv2.circle(o,(int(round(x-r*.35)),int(round(y-r*.35))),max(0,int(r*.3)),[*map(int,hi),255],-1)
def hoop(o,x,y,r,c,w=1,sq=1): cv2.ellipse(o,(int(round(x)),int(round(y))),(max(1,int(r)),max(1,int(r*sq))),0,0,360,[*map(int,c),255],w)
# ── 조각: 흩어지는 알갱이의 모양이 곧 그 보스다 ──
def piece(o,b,i,x,y,r,s,fade=0):
    p=P[b];d,m,l=p[1],p[3],p[5]
    if b in('m6','m7','m8'): return _pc3(o,b,i,x,y,r,s,p,l)
    if b=='b1': poly(o,[[(-3,-2),(4,-1),(1,4)],[(-2,-4),(2,-2),(3,3),(-1,2)],[(-4,0),(0,-3),(4,1)]][i%3],x,y,r,s,p[4 if i%2 else 3],l,p[1])
    elif b=='b2':
        if i%2: w=abs(math.cos(r*2))*3.4*s+.6;cv2.ellipse(o,(int(x),int(y)),(int(w)+1,int(3.6*s)+1),0,0,360,[*map(int,p[0]),255],-1);cv2.ellipse(o,(int(x),int(y)),(max(0,int(w)),int(3.4*s)),0,0,360,[*map(int,p[3]),255],-1);ln(o,[(x-w*.3,y-2*s),(x-w*.3,y+1.5*s)],p[5])
        else: disc(o,x,y,(2.6+i%3*.6)*s,p[0],p[2])
    elif b=='b3':
        if i%3==0: poly(o,[(-4,-2),(4,-2),(4,2),(-4,2)],x,y,r,s,p[4],l,p[0]);
        else: c,sn_=math.cos(r),math.sin(r);ln(o,[(x-4*c*s,y-4*sn_*s),(x-1*c*s-2*sn_*s,y-1*sn_*s+2*c*s),(x+1*c*s+2*sn_*s,y+1*sn_*s-2*c*s),(x+4*c*s,y+4*sn_*s)],p[5 if i%2 else 3],1)
    elif b=='b4': hoop(o,x,y,(1.6+i%3)*s,p[4],1);disc(o,x-1,y-1,0,l)
    elif b=='b5':
        if i%3==0: cv2.ellipse(o,(int(x),int(y)),(int(3*s),int(3*s)),math.degrees(r),0,220,[*map(int,p[4]),255],1);ln(o,[(x+3*s*math.cos(r),y+3*s*math.sin(r)),(x+3*s*math.cos(r)+4*s*math.sin(r),y+3*s*math.sin(r)-4*s*math.cos(r))],p[4])
        else: a=np.linspace(0,1,7);ln(o,[(x+(u-.5)*11*s*math.cos(r)+2*s*math.sin(u*7+i),y+(u-.5)*11*s*math.sin(r)+2*s*math.cos(u*6+i)) for u in a],p[[1,3,1][i%3]])
    elif b=='m1':
        if i%2: poly(o,[(0,-3),(3,0),(0,4),(-3,0)],x,y,r,s,p[4],l,p[0])
        else: poly(o,[(-2,-1),(1,-2.4),(3,0),(1,2),(-2,1.6)],x,y,r,s,p[1+i%4//2],p[3],p[0])
    elif b=='m2': poly(o,[[(0,-5),(1.6,-1),(0,4),(-1.6,-1)],[(0,-4),(3,0),(0,4),(-3,0)],[(-1,-3),(2,-2),(1,3)]][i%3],x,y,r,s,p[3 if i%2 else 4],l,p[1])
    elif b=='m3': c=[p[3],p[4],p[1]][i%3];w=1.2+abs(math.sin(r*2))*1.4;poly(o,[(-4,-w),(4,-w*.6),(4,w),(-4,w*.6)],x,y,r,s,c,l)
    elif b=='m4':
        if i%2: c,q=math.cos(r),math.sin(r);ln(o,[(x-3*c*s,y-3*q*s),(x+3*c*s,y+3*q*s)],p[4]);ln(o,[(x+2*q*s,y-2*c*s),(x-2*q*s,y+2*c*s)],p[5])
        else: poly(o,[(-3,-3),(3,-2),(2,3),(-2,2)],x,y,r,s,p[2],p[5],p[0])
    elif b=='m5':
        c,q=math.cos(r),math.sin(r)
        if i%2: ln(o,[(x-6*c*s,y-6*q*s),(x+5*c*s,y+5*q*s)],p[4]);ln(o,[(x+3*c*s,y+3*q*s),(x+5*c*s,y+5*q*s)],p[5])
        else: ln(o,[(x+(u-.5)*9*s*c+2.4*s*math.sin(u*9+i),y+(u-.5)*9*s*q+2.4*s*math.cos(u*8+i)) for u in np.linspace(0,1,8)],p[2 if i%4 else 3])
def _pc3(o,b,i,x,y,r,s,p,l):
    if b=='m6':
        if i%3==0: disc(o,x,y,2.8*s,p[4],l);ln(o,[(x-2.6*s,y+.4),(x+2.6*s,y+.4)],p[0])
        elif i%3==1: poly(o,[(-1.6,-3),(1.6,-3),(2.2,3),(-2.2,3)],x,y,r,s,p[1],p[2],p[0])
        else: c,q=math.cos(r)*4*s,math.sin(r)*4*s;ln(o,[(x-c,y-q),(x+q*.8,y-c*.8),(x+c,y+q),(x-q*.8,y+c*.8),(x-c,y-q)],p[3])
    elif b=='m7':
        if i%3: poly(o,[(-4.4,-2.4),(4.4,-2.4),(4.4,2.4),(-4.4,2.4)],x,y,r,s,p[4],l,p[0]);disc(o,x+math.cos(r)*2.2*s,y+math.sin(r)*2.2*s,.7*s,p[0])
        else: disc(o,x,y,1.5*s,p[4],l)
    elif b=='m8':
        if i%3==0: disc(o,x,y,3.2*s,p[5]);disc(o,x+1.7*s*math.cos(r),y+1.7*s*math.sin(r),2.7*s,p[1])
        elif i%3==1: disc(o,x,y,1.7*s,p[3],l)
        else: ln(o,[(x-3*s,y),(x+3*s,y)],p[4]);ln(o,[(x,y-3*s),(x,y+3*s)],p[4]);disc(o,x,y,.6,l)
def fly(o,b,t,n,sd,cx,cy,R,s=1,up=.6,g=.3,a0=0,a1=6.283):
    rr=R_(sd)
    for i in range(n):
        a=rr.uniform(a0,a1);l=rr.uniform(.35,1.05);sp=rr.uniform(-5,5);z=rr.uniform(.7,1.25)*s;d=R*l*(1-(1-t)**2)
        if t>.55+.45*rr.rand(): continue
        piece(o,b,i,cx+math.cos(a)*d,cy+math.sin(a)*d*up+t*t*R*g,a+sp*t,z*(1-.45*t))
def bolt(o,x0,y0,x1,y1,sd,j,p,w=1):
    rr=R_(sd);n=7;q=[(x0+(x1-x0)*k/n+(rr.uniform(-j,j) if 0<k<n else 0),y0+(y1-y0)*k/n+(rr.uniform(-j,j) if 0<k<n else 0)) for k in range(n+1)];ln(o,q,p[2],w+2);ln(o,q,p[3],w+1);ln(o,q,p[5],w)
    for k in(2,4): ln(o,[q[k],(q[k][0]+rr.uniform(-10,10),q[k][1]+rr.uniform(-10,10))],p[3],1)
# ── 바탕 모양 ── cx,cy 중심, R 크기, gnd: 땅에서 솟는 것
def core(o,b,t,cx,cy,R,sd,gnd=0):
    H,W=o.shape[:2];y,x=np.mgrid[0:H,0:W].astype(np.float32);x-=cx;y-=cy;r=np.hypot(x,y)+.01;a=np.arctan2(y,x);p=P[b];rr=R_(sd);e=1-(1-t)**2.4;f=1-t
    up=(y<=1) if gnd else np.ones_like(x,bool)
    if b in('m6','m7','m8'): return _core3(o,b,t,cx,cy,R,sd,gnd,e,rr,p)
    if b=='b1': # 등대 불빛: 곧은 빛살이 부챗살로 열린다
        v=np.full_like(x,-1.);n=9 if not gnd else 7
        for i in range(n):
            q=(-math.pi*(i+.5)/n if gnd else i/n*6.283)+rr.uniform(-.1,.1);L=R*(.7+.4*(i%2))*e*1.1;d=np.abs(((a-q+np.pi)%(2*np.pi))-np.pi);w=(.05+.12*f)*(1.2 if i%2 else .8);m=(d<w)&(r<L)&(r>L*t*.8)&up;v=np.where(m,np.maximum(v,4.9-d/w*1.5-r/R*1.6-t*2),v)
        c=R*.34*(1-t*1.3);v=np.where((r<c)&up,5,v);ramp(o,v,p)
    elif b=='b2': # 먹물이 튀고, 그 위에 낙찰 도장
        n1=noise(sd,11,3);g=n1(a/6.283+.5,.4);L=R*(.34+.5*g**1.4)*(.5+.6*e);m=(r<L)&up&(noise(sd+3,20,20)(x/60+.5,y/60+.5)>t*1.25-.35);fill(o,m,p[1]);m2=m&(r<L*.8)&(x*.6+y<-L*.12);fill(o,m2,p[2]);fill(o,m&(r>L-1.6),p[0])
        if t<.8: q=R*.5*(1.25-.25*min(1,t*5));cy2=cy-(R*.42 if gnd else 0);hoop(o,cx,cy2,q,p[3 if t<.55 else 2],2);hoop(o,cx,cy2,q-4,p[3 if t<.55 else 2],1);[ln(o,[(cx-q*.5,cy2+k*q*.3),(cx+q*.5,cy2+k*q*.3)],p[4 if t<.3 else 3],2 if k==0 else 1) for k in(-1,0,1)];ln(o,[(cx,cy2-q*.5),(cx,cy2+q*.5)],p[4 if t<.3 else 3],2)
    elif b=='b3': # 전기가 사방으로 튄다
        if t<.85:
            for i in range(6 if t<.5 else 3): q=(-math.pi*rr.uniform(.04,.96) if gnd else rr.uniform(0,6.283));L=R*(.6+.5*rr.rand())*(.6+.5*e);bolt(o,cx+math.cos(q)*R*t*.5,cy+math.sin(q)*R*t*.5,cx+math.cos(q)*L,cy+math.sin(q)*L,sd*7+int(t*20)*3+i,6,p,1 if t>.3 else 2)
        if t<.35: disc(o,cx,cy-(3 if gnd else 0),R*.3*(1-t*2),p[5])
    elif b=='b4': # 물결 칼날이 겹겹이 퍼진다
        for k in range(3):
            z=t*1.25-k*.13
            if 0<z<1:
                q=R*(.25+.85*z);w=max(1,3.4*(1-z));d=np.abs(np.hypot(x,y/(.55 if gnd else 1))-q-2.4*np.sin(a*5+k*2+t*4));m=(d<w)&up;ramp2=np.where(m,5-k-z*2.4-d/w,-1);on=ramp2>=0;o[on,:3]=p[np.clip(ramp2,0,5).astype(int)[on]];o[on,3]=255
        if gnd and t<.7:
            for s_ in(-1,1):
                for j in range(4): h=R*(.95-.2*j)*math.sin(min(1,t*2.2+.15)*2.2);X=cx+s_*(5+j*8+t*14);ln(o,[(X,cy),(X+s_*3,cy-h*.6),(X+s_*(7+4*t),cy-h)],p[4 if j%2 else 3],2 if t<.4 else 1)
    elif b=='b5': # 잔잔한 수면의 동그라미와 검은 줄, 달 조각
        for k in range(3):
            q=R*(.2+.95*min(1,e*1.05-k*.18))
            if q>2 and t<.95: hoop(o,cx,cy,q,p[4 if k==0 else 1],2 if k==0 and t<.4 else 1,.32 if gnd else 1)
        for i in range(7):
            q=(-math.pi*(i+.5)/7 if gnd else i/7*6.283)+rr.uniform(-.2,.2);L=R*(.5+.6*e)
            if t<.8: ln(o,[(cx+math.cos(q+.5*math.sin(u*5+i))*L*u,cy+math.sin(q+.5*math.sin(u*5+i))*L*u) for u in np.linspace(t*.7,1,10)],p[3 if i%3==0 else 0],2 if i%3 and t<.5 else 1)
        c=R*.3*(1-t*1.4)
        if c>1: disc(o,cx,cy-(c if gnd else 0),c,p[5]);disc(o,cx+c*.5,cy-(c if gnd else 0)-c*.2,c*.7,p[1])
    elif b=='m1': # 진흙 덩이가 뭉텅 튄다
        nz=noise(sd,15,4);g=nz(a/6.283+.5,.3)*.6+nz(a/6.283*2+.2,.7)*.4;L=R*(.25+1.0*np.clip(g*1.7-.42,0,1)**1.3)*(.45+.65*e);q_=r+t*t*R*.0;m=(q_<L)&up&(q_>L*np.clip(t*1.5-.45,0,1));fill(o,m,p[1]);fill(o,m&(r>L-2),p[0]);fill(o,m&(r<L-3)&(np.sin(a*7+sd)*.5+(y/R)<-.12),p[2]);fill(o,m&(r<L-4)&(np.sin(a*7+sd)*.5+(y/R)<-.55),p[3])
        for i in range(8 if gnd else 9):
            q=(-math.pi*(i+.5)/8 if gnd else i/9*6.283)+rr.uniform(-.2,.2);d=R*rr.uniform(.6,1.1)*e;z=(4.2-i%3)*(1-t*.6)*R/44;X=cx+math.cos(q)*d;Y=cy+math.sin(q)*d+t*t*R*.55
            if .08<t<.93: c_,s_=math.cos(q),math.sin(q)+t*1.2;k=math.hypot(c_,s_)+.01;c_/=k;s_/=k;poly(o,[(X-s_*z,Y+c_*z),(X+c_*z,Y+s_*z),(X+s_*z,Y-c_*z),(X-c_*z*3.2,Y-s_*z*3.2)],0,0,0,1,p[2 if i%2 else 1],p[3],p[0])
    elif b=='m2': # 결정이 돋았다가 깨진다
        n=8 if gnd else 10
        for i in range(n):
            q=(-math.pi*(i+.5)/n if gnd else i/n*6.283)+rr.uniform(-.12,.12);L=R*(.6+.45*(i%2))*min(1,t*4+.3);z=t*R*.5 if t>.45 else 0;w=R*.13*(1-t*.6)
            if t<.9: X=cx+math.cos(q)*z;Y=cy+math.sin(q)*z;nx,ny=-math.sin(q),math.cos(q);TX=cx+math.cos(q)*L;TY=cy+math.sin(q)*L;K=(1-t*.5);poly(o,[(X+nx*w,Y+ny*w),(TX,TY),(X-nx*w,Y-ny*w)],0,0,0,1,p[3],p[5],p[1]);poly(o,[(X,Y),(TX,TY),(X-nx*w,Y-ny*w)],0,0,0,1,p[2])
        if t<.3: disc(o,cx,cy-(3 if gnd else 0),R*.3*(1-t*2),p[5])
    elif b=='m3': # 바람이 감아 돈다
        for k in range(4):
            u=np.linspace(0,1,26);q0=k*1.57+t*4+sd;rad=R*(.2+.85*u)*(.45+.6*e);an_=q0+u*3.4;sel=(u>t*.9-.1)
            pt=[(cx+math.cos(z)*w,cy+math.sin(z)*w*(.42 if gnd else 1)-(w*.35 if gnd else 0)) for z,w,s_ in zip(an_,rad,sel) if s_]
            if len(pt)>1 and t<.95: ln(o,pt,p[1],3 if t<.5 else 2);ln(o,pt,p[2],2 if t<.5 else 1);ln(o,pt[len(pt)//2:],p[5],1)
    elif b=='m4': # 천이 뜯기고 바늘땀이 튄다
        for i in range(6):
            q=(-math.pi*(i+.5)/6 if gnd else i/6*6.283+.3);L=R*(.35+.75*e)
            for k in range(5):
                u=k/5
                if u<t*.8-.05 or t>.92: continue
                x0,y0=cx+math.cos(q)*L*u,cy+math.sin(q)*L*u;x1,y1=cx+math.cos(q)*L*(u+.12),cy+math.sin(q)*L*(u+.12);ln(o,[(x0,y0),(x1,y1)],p[4],2 if t<.4 else 1);nx,ny=-math.sin(q)*3,math.cos(q)*3;ln(o,[(x1+nx,y1+ny),(x1-nx,y1-ny)],p[3],1)
        if t<.4: c=R*.36*(1-t*1.8);poly(o,[(-1,-.8),(.9,-1),(1,.9),(-.8,1)],cx,cy-(c if gnd else 0),t*2,c,p[2],p[5],p[0]);poly(o,[(-.5,-.4),(.5,-.5),(.5,.4),(-.4,.5)],cx,cy-(c if gnd else 0),t*2,c,p[5])
    elif b=='m5': # 붉은 실타래가 터지고 바늘이 선다
        for i in range(5):
            u=np.linspace(0,1,34);ph=i*1.3+sd;q=[(cx+math.cos(ph+z*9)*R*(.15+.75*e)*(.4+.6*z),cy+(math.sin(ph*1.7+z*7)*R*(.15+.75*e)*(.4+.6*z))*(1 if not gnd else .5)-(R*.4*e if gnd else 0)) for z in u if z>t*.85-.05]
            if len(q)>1 and t<.95: ln(o,q,p[1],2 if t<.5 else 1);ln(o,q,p[2 if i%2 else 3],1)
        for i in range(8):
            q=(-math.pi*(i+.5)/8 if gnd else i/8*6.283);d=R*t*.7;L=R*(.6+.4*(i%2))
            if t<.8: ln(o,[(cx+math.cos(q)*(d+L*.1),cy+math.sin(q)*(d+L*.1)),(cx+math.cos(q)*(d+L*.75*(1-t*.5)),cy+math.sin(q)*(d+L*.75*(1-t*.5)))],p[4],1);
def _core3(o,b,t,cx,cy,R,sd,gnd,e,rr,p):
    if b=='m6': # 그물이 확 펼쳐졌다가 끊어진다
        n=9 if gnd else 12;A=[(-math.pi*(i+.5)/n if gnd else i/n*6.283) for i in range(n)]
        for k in range(1,5):
            q=R*(.2+.9*e)*k/4
            if k/4<t*1.3-.35: continue
            pt=[(cx+math.cos(a)*q*(1+.05*math.sin(i*3+k)),cy+math.sin(a)*q*(1+.05*math.sin(i*3+k))) for i,a in enumerate(A)]
            if not gnd: pt.append(pt[0])
            ln(o,pt,p[1],3 if t<.35 else 2);ln(o,pt,p[3],1)
        for i,a in enumerate(A):
            q=R*(.2+.9*e);u0=max(0,t*1.3-.35)
            if u0<1: ln(o,[(cx+math.cos(a)*q*u0,cy+math.sin(a)*q*u0),(cx+math.cos(a)*q,cy+math.sin(a)*q)],p[3],1);disc(o,cx+math.cos(a)*q,cy+math.sin(a)*q,2.6*(1-t*.6),p[4] if i%2 else p[1],p[5])
    elif b=='m7': # 신호등 불빛이 번쩍, 차표가 흩날린다
        for k,(a,w) in enumerate(((.0,.34),(3.1416,.34)) if not gnd else ((-.38,.2),(-2.76,.2),(-1.571,.16))):
            L=R*(1.15*e);w_=w*(1-t)
            if w_>.02: cv2.fillPoly(o,[np.round(np.array([(cx,cy),(cx+math.cos(a-w_)*L,cy+math.sin(a-w_)*L),(cx+math.cos(a+w_)*L,cy+math.sin(a+w_)*L)])).astype(np.int32)],[*map(int,p[2] if t>.4 else p[3]),255])
        q=R*(.3+.6*e)
        if t<.8: hoop(o,cx,cy-(0 if not gnd else 2),q,p[3],3 if t<.4 else 1,1 if not gnd else .4);hoop(o,cx,cy,q*.72,p[0],2,1 if not gnd else .4)
        if t<.4: disc(o,cx,cy-(R*.18 if gnd else 0),R*.34*(1-t*2),p[5])
        for i in range(9):
            a=(-math.pi*(i+.5)/9 if gnd else i/9*6.283)+rr.uniform(-.2,.2);d=R*rr.uniform(.5,1.05)*e
            if t<.92: piece(o,b,1+i%2,cx+math.cos(a)*d,cy+math.sin(a)*d+t*t*R*.25,a+t*6*(1 if i%2 else -1),1.5*(1-t*.4)*R/54+.4)
    else: # 달가루: 초승달 여럿이 돌며 부푼다
        for k in range(3):
            q=R*(.3+.75*e)*(1-k*.2);a=k*2.1+t*2.4+sd
            if t<.9:
                m=new(o.shape[1],o.shape[0]);disc(m,cx,cy-(q*.4 if gnd else 0),q,p[(5,3,2)[k]]);cv2.circle(m,(int(cx+math.cos(a)*q*.3*(1+t)),int(cy-(q*.4 if gnd else 0)+math.sin(a)*q*.3*(1+t))),max(1,int(q*(.86+.14*t))),(0,0,0,0),-1)
                if gnd: m[int(cy)+1:]=0
                on=m[...,3]>0;o[on]=m[on]
        for i in range(12):
            a=(-math.pi*(i+.5)/12 if gnd else i/12*6.283);d=R*(.4+.7*e)*(1 if i%2 else .75)
            if t<.75: ln(o,[(cx+math.cos(a)*d*.8,cy+math.sin(a)*d*.8),(cx+math.cos(a)*d,cy+math.sin(a)*d)],p[4 if i%2 else 3],1)
        if t<.35: disc(o,cx,cy-(3 if gnd else 0),R*.32*(1-t*2),p[5])
def _swing3(o,b,t,U,tl,hd,R,pol,W,A0,sp,p,rr):
    if b=='m6':
        for k in range(4): q=[pol(u,R-k*9+1.6*math.sin(u*22+k*3.14)) for u in U];ln(o,q,p[1],3 if t<.5 else 1);ln(o,q,p[3],1)
        for j in range(17):
            u=j/16
            if tl<u<hd: ln(o,[pol(u,R),pol(min(hd,u+.05),R-27)],p[3],1);ln(o,[pol(u,R-27),pol(min(hd,u+.05),R)],p[2],1)
            if tl<u<hd and j%3==0: x,y=pol(u,R+2);disc(o,x,y,2.8,p[4],p[5])
    elif b=='m7':
        q=[pol(u,R+W(u,3)) for u in U]+[pol(u,R-W(u,8)) for u in U[::-1]];cv2.fillPoly(o,[np.round(np.array(q)).astype(np.int32)],[*map(int,p[5] if t<.3 else p[4]),255]);q=[pol(u,R-9) for u in U]+[pol(u,R-9-W(u,6)) for u in U[::-1]];cv2.fillPoly(o,[np.round(np.array(q)).astype(np.int32)],[*map(int,p[3]),255]);ln(o,[pol(u,R+W(u,3)) for u in U],p[1],1)
        for j in range(9):
            u=(j+.5)/9
            if tl<u<hd: x,y=pol(u,R-3);disc(o,x,y,1.4,p[0])
        for j in range(5): u=rr.uniform(0,1);x,y=pol(u,R-rr.uniform(8,24)-t*8);piece(o,b,1,x,y+t*t*12,u*6+t*5,1.2) if tl-.1<u<hd else 0
    else:
        q=[pol(u,R+W(u,4)) for u in U]+[pol(u,R-W(u,22)) for u in U[::-1]];cv2.fillPoly(o,[np.round(np.array(q)).astype(np.int32)],[*map(int,p[2] if t>.3 else p[3]),255]);q=[pol(u,R+W(u,4)) for u in U]+[pol(u,R-W(u,9)) for u in U[::-1]];cv2.fillPoly(o,[np.round(np.array(q)).astype(np.int32)],[*map(int,p[5]),255]);ln(o,[pol(u,R-W(u,22)) for u in U],p[1],1)
        for j in range(12): u=rr.uniform(0,1);x,y=pol(u,R-rr.uniform(4,34)-t*6);piece(o,b,1+j%2,x,y+t*6,u*6,.9) if tl-.2<u<hd else 0
# ── 휘두르기: 호를 채우는 재료가 다르다 ──
def swing(b,R,a0,a1,sd):
    S=int(R*2+44);c=S/2;p=P[b];out=[];rr=R_(sd);sp=math.radians(a1-a0);A0=math.radians(a0);pol=lambda u,r:(c+math.cos(A0+sp*u)*r,c-math.sin(A0+sp*u)*r*.86)
    for i in range(8):
        t=i/7;o=new(S);hd=min(1,.32+t*3);tl=max(0,(t-.12)*1.2);U=np.linspace(tl,hd,30) if hd>tl else np.array([])
        if len(U)>2:
            W=lambda u,k=1:k*math.sin(max(0,min(1,(u-tl)/(hd-tl+.01)))*math.pi)**.7*(1-.6*t)
            if b in('m6','m7','m8'): _swing3(o,b,t,U,tl,hd,R,pol,W,A0,sp,p,rr)
            elif b=='b1':
                for u in np.linspace(tl,hd,13): x0,y0=pol(u,R*.42);x1,y1=pol(u,R*(1.02-.12*t));ln(o,[(x0,y0),(x1,y1)],p[2],3 if t<.4 else 1);ln(o,[pol(u,R*.7),(x1,y1)],p[4],2 if t<.4 else 1)
                ln(o,[pol(u,R) for u in U],p[5],3 if t<.4 else 1)
            elif b=='b2':
                q=[pol(u,R+W(u,7)) for u in U]+[pol(u,R-W(u,19)) for u in U[::-1]];cv2.fillPoly(o,[np.round(np.array(q)).astype(np.int32)],[*map(int,p[1]),255]);ln(o,[pol(u,R-W(u,4)) for u in U],p[2],3);ln(o,[pol(u,R+W(u,7)) for u in U],p[0],2)
                for j in range(9): u=rr.uniform(tl,hd);x,y=pol(u,R+rr.uniform(2,16)*(1+t));disc(o,x,y,rr.uniform(1,3.4)*(1-t*.7),p[0 if j%2 else 1])
                for j in range(4): u=.2+.2*j; x,y=pol(u,R-6+t*12);piece(o,b,1,x,y+t*t*10,u*8+t*5,1) if tl<u<hd else 0
            elif b=='b3':
                for k in range(3): r2=R_(sd+i*5+k);q=[pol(u,R-k*8+r2.uniform(-6,6)) for u in U[::3]];ln(o,q,p[1],5-k);ln(o,q,p[3 if k<2 else 4],2);ln(o,q,p[5],1)
            elif b=='b4':
                for k,(d,w) in enumerate(((0,6),(-11,4),(-20,2))): q=[pol(u,R+d+W(u,w*.4)) for u in U]+[pol(u,R+d-W(u,w)) for u in U[::-1]];cv2.fillPoly(o,[np.round(np.array(q)).astype(np.int32)],[*map(int,p[4-k]),255]);ln(o,[pol(u,R+d+W(u,w*.4)) for u in U],p[5],1)
                for j in range(8): u=rr.uniform(0,1);x,y=pol(u,R-rr.uniform(-10,18));piece(o,b,j,x,y-t*8,0,1) if tl-.15<u<hd else 0
            elif b=='b5':
                for k in range(6): q=[pol(u,R-k*6+3*math.sin(u*9+k*2+t*4)) for u in U];ln(o,q,p[0 if k%3 else 3],2 if k==0 else 1)
                x,y=pol(hd,R);piece(o,b,0,x,y,-A0-sp*hd,2);ln(o,[pol(u,R+1) for u in U[len(U)//2:]],p[4],1)
            elif b=='m1':
                for k in range(3): q=[pol(u,R-k*11+W(u,3.6)) for u in U]+[pol(u,R-k*11-W(u,5)) for u in U[::-1]];cv2.fillPoly(o,[np.round(np.array(q)).astype(np.int32)],[*map(int,p[2 if k else 3]),255]);ln(o,[pol(u,R-k*11+W(u,3.6)) for u in U],p[4],1);ln(o,[pol(u,R-k*11-W(u,5)) for u in U],p[0],1)
                for j in range(7): u=rr.uniform(0,1);x,y=pol(u,R+rr.uniform(-4,14)*(1+t));disc(o,x,y+t*t*9,2.4*(1-t*.6),p[1],p[3]) if u<hd else 0
            elif b=='m2':
                ln(o,[pol(u,R) for u in U],p[2],4 if t<.5 else 2);ln(o,[pol(u,R+1) for u in U],p[5],1)
                for j in range(13):
                    u=(j+.5)/13
                    if tl<u<hd: x,y=pol(u,R-3);an_=-(A0+sp*u);poly(o,[(-6,-2.6),(9+j%3*4,0),(-6,2.6)],x,y,an_,(1.15-.6*t),p[3 if j%2 else 4],p[5],p[1])
            elif b=='m3':
                for k,cc in enumerate((1,2,3,4)): q=[pol(u,R-k*7+5*math.sin(u*7+k*1.4+t*5)) for u in U];ln(o,q,p[cc],(4 if k<2 else 3) if t<.5 else 2);
                ln(o,[pol(u,R+4+3*math.sin(u*7)) for u in U],p[5],1)
            elif b=='m4':
                for j in range(12):
                    u=(j+.5)/12
                    if tl<u<hd: ln(o,[pol(u-.028,R),pol(u+.028,R)],p[4],3 if t<.5 else 1);ln(o,[pol(u+.04,R-5),pol(u+.04,R+5)],p[3],1)
                q=[pol(u,R-7) for u in U]+[pol(u,R-7-W(u,8)) for u in U[::-1]];cv2.fillPoly(o,[np.round(np.array(q)).astype(np.int32)],[*map(int,p[2]),255]);ln(o,[pol(u,R-7) for u in U],p[5],1)
            elif b=='m5':
                for k in range(5): q=[pol(u,R-k*6+(k%2)*2) for u in U[int(len(U)*.08*k):]];ln(o,q,p[4 if k%2==0 else 2],2 if k==0 and t<.4 else 1);x,y=pol(hd,R-k*6);piece(o,b,1,x,y,-(A0+sp*hd)-1.57,.8) if t<.6 else 0
        out.append(o)
    return out,S//2
def add(n,L,ax,ay): [A.add(n,o,nm(o),ax,ay) for o in L]
for q,b in enumerate(PAL):
    sd=q*31+7
    def seq_(F,W,H,cx,cy,R,n,s,gnd,up,g):
        L=[]
        for i in range(F):
            o=new(W,H);t=i/(F-1);core(o,b,t,cx,cy,R,sd+gnd*3,gnd);fly(o,b,t,n,sd+5,cx,cy,R*1.15,s,up,g,-math.pi if gnd else 0,0 if gnd else 6.283);L.append(o)
        return L
    add(b+'_hit',seq_(7,58,58,29,29,22,6,.8,0,1,.2),29,29)
    add(b+'_slam',seq_(9,150,96,75,88,54,14,1.2,1,1.1,.55),75,88)
    add(b+'_boom',seq_(10,170,170,85,85,70,26,1.35,0,1,.2),85,85)
    add(b+'_tr',seq_(7,36,36,18,24,11,3,.7,1,1.2,.3),18,24)
    for n,a0,a1 in(('d',122,-72),('u',-82,112),('o',176,-150)):
        L,k=swing(b,52,a0,a1,sd+len(n)+ord(n));add(f'{b}_sl{n}',L,k,k)
    L=[] # 달리는 충격파: 앞이 +x
    for i in range(6):
        t=i/6;o=new(48,52);p=P[b];bx,by=26,47;w=math.sin(t*6.283)
        if b=='b1': [poly(o,[(0,0),(-6,-34+j*8-w*3),(5,-30+j*8+w*2)],bx-j*7,by,0,1,p[4-j],p[5] if j==0 else None) for j in(2,1,0)];disc(o,bx,by-3,5,p[5])
        elif b=='b2': [piece(o,b,1,bx-j*8,by-6-abs(math.sin(t*6.283+j))*12,t*6.28+j,1.5) for j in range(3)];cv2.ellipse(o,(bx-6,by),(16,4),0,180,360,[*map(int,p[1]),255],-1)
        elif b=='b3': [bolt(o,bx-16+j*10,by,bx+4+j*5,by-34+j*9,i*9+j,5,p,1) for j in range(3)];ln(o,[(bx-22,by),(bx+16,by)],p[4],2)
        elif b=='b4': q=[(bx+14,by),(bx+13,by-20+w*2),(bx+4,by-36+w*3),(bx-3,by-34),(bx+2,by-20),(bx-8,by-7),(bx-22,by)];cv2.fillPoly(o,[np.round(np.array(q)).astype(np.int32)],[*map(int,p[2]),255]);ln(o,q[:4],p[5],2);ln(o,[(bx+8,by-2),(bx+6,by-18),(bx,by-28)],p[3],2);[piece(o,b,j,bx-10-j*5,by-10-j*7+w*2,0,1) for j in range(3)]
        elif b=='b5': [hoop(o,bx-4,by-2,8+((i+j*3)%6)*3,p[4 if j else 1],1,.34) for j in range(2)];[ln(o,[(bx-12+j*7+4*math.sin(z*5+t*6.28+j),by-z*36) for z in np.linspace(0,1,9)],p[0 if j%2 else 3],2 if j%2 else 1) for j in range(4)];piece(o,b,0,bx+6,by-36,t*2,1.3)
        elif b=='m1': [poly(o,[(-10,0),(-5,-14-w*3+j*3),(3,-27+j*8-w*4*(-1)**j),(9,-17+j*5),(5,-8),(10,0)],bx+6-j*11,by,0,1,p[2 if j%2 else 1],p[3],p[0]) for j in(2,1,0)];cv2.ellipse(o,(bx-4,by),(20,6),0,180,360,[*map(int,p[1]),255],-1)
        elif b=='m2': [poly(o,[(-5,0),(3,-34+j*9-w*2*(j%2)),(6,0)],bx+7-j*10,by,.05*j,1,p[4-j%2],p[5],p[1]) for j in(3,2,1,0)]
        elif b=='m3': [ln(o,[(bx+math.cos(z*7+t*6.28+j)*(5+z*13),by-z*38) for z in np.linspace(0,1,18)],p[(1,2,5)[j]],3-j) for j in range(3)];[piece(o,b,j,bx+math.cos(t*6.28+j*2)*14,by-12-j*9,t*6+j,.9) for j in range(3)]
        elif b=='m4': [ln(o,[(bx+10-j*8,by-2),(bx+15-j*8,by-30+j*6)],p[4],2) or ln(o,[(bx+7-j*8,by-15+j*2),(bx+18-j*8,by-19+j*2)],p[3],1) for j in range(4)];poly(o,[(-14,0),(8,-4-w),(14,0)],bx-2,by,0,1,p[2],p[5],p[0])
        elif b=='m6': [ln(o,[(bx+12-j*8,by),(bx+6-j*8+w*2,by-30+j*4),(bx-2-j*8,by)],p[3],1) for j in range(4)];[ln(o,[(bx+12-k*2,by-6-k*8),(bx-24+k*3,by-6-k*7)],p[2],1) for k in range(3)];[disc(o,bx+7-j*8+w*2,by-31+j*4,3,p[4] if j%2 else p[1],p[5]) for j in range(4)]
        elif b=='m7': [piece(o,b,1,bx+8-j*8,by-7-abs(math.sin(t*6.283+j*1.1))*18,t*6.28+j,1.7-j*.12) for j in range(5)];ln(o,[(bx-22,by),(bx+14,by)],p[3],2);ln(o,[(bx-18,by-3),(bx+10,by-3)],p[1],1)
        elif b=='m8':
            m=new(48,52);disc(m,bx-4,by-12,20,p[5]);cv2.circle(m,(int(bx-12+w),int(by-17)),19,(0,0,0,0),-1);m[by+1:]=0;on=m[...,3]>0;o[on]=m[on];m=new(48,52);disc(m,bx-12,by-8,13,p[3]);cv2.circle(m,(int(bx-18+w),int(by-12)),13,(0,0,0,0),-1);m[by+1:]=0;on=m[...,3]>0;o[on]=m[on];[piece(o,b,1+j%2,bx-14-j*4+w,by-8-j*8,0,.9) for j in range(4)]
        else: [piece(o,b,1,bx+10-j*7,by-12-(j%2)*4+w,-1.2+.12*j,1.5) for j in range(5)];ln(o,[(bx-22+z*36,by-5-4*math.sin(z*14+t*6.28)) for z in np.linspace(0,1,22)],p[2],2)
        L.append(o)
    add(b+'_wv',L,26,47);L=[] # 탄환
    for i in range(6):
        t=i/6;o=new(30);p=P[b];c=15;w=math.sin(t*6.283)
        if b=='b1': [poly(o,[(0,-1.6),(11+w*(-1)**j,0),(0,1.6)],c,c,j*1.571+t*.8,1,p[3]) for j in range(4)];disc(o,c,c,5.5,p[2]);disc(o,c,c,4,p[4]);disc(o,c,c,2,p[5])
        elif b=='b2': disc(o,c,c,7+w,p[0]);disc(o,c,c,5.6+w,p[1],p[2]);[disc(o,c-6-j*3,c+math.sin(t*6.28+j)*3,2.4-j*.7,p[0]) for j in range(3)]
        elif b=='b3': disc(o,c,c,5,p[2]);disc(o,c,c,3.4,p[5]);[bolt(o,c,c,c+math.cos(j*2.1+i)*12,c+math.sin(j*2.1+i)*12,i*5+j,3,p,0+1) for j in range(3)]
        elif b=='b4': hoop(o,c,c,8+w*.6,p[4],2);hoop(o,c,c,6,p[2],1);cv2.ellipse(o,(c,c),(5,5),200,0,70,[*map(int,p[5]),255],1);disc(o,c+3,c+3,1,p[3])
        elif b=='b5': hoop(o,c,c,8,p[3],1);disc(o,c,c,6,p[5]);disc(o,c+2.4+w,c-1,5,p[1]);hoop(o,c,c,11+(i%2),p[1],1)
        elif b=='m1': disc(o,c,c,7.4,p[0]);disc(o,c,c,6.2,p[2],p[4]);[disc(o,c+math.cos(t*6.28+j*2)*7,c+math.sin(t*6.28+j*2)*7,1.8,p[1]) for j in range(3)]
        elif b=='m2': [poly(o,[(-2.4,0),(0,-10),(2.4,0)],c,c,j*1.047+t*1.047,1,p[3+j%2],p[5],p[1]) for j in range(6)];disc(o,c,c,3,p[5])
        elif b=='m3': [ln(o,[(c+math.cos(z*5+t*6.28+j*2.1)*z*11,c+math.sin(z*5+t*6.28+j*2.1)*z*11) for z in np.linspace(.1,1,12)],p[(5,2,4)[j]],2) for j in range(3)];disc(o,c,c,2.4,p[3])
        elif b=='m4': poly(o,[(-5,-5),(5,-4),(4,5),(-4,4)],c,c,t*1.57,1.1,p[2],p[5],p[0]);[ln(o,[(c-4+j*4,c-6),(c-4+j*4,c-3)],p[4],1) for j in range(3)];ln(o,[(c-5,c),(c+5,c)],p[4],1)
        elif b=='m6': a=t*2.094;[ln(o,[(c+math.cos(a+j*1.047)*10,c+math.sin(a+j*1.047)*10),(c-math.cos(a+j*1.047)*10,c-math.sin(a+j*1.047)*10)],p[3],1) for j in range(3)];[ln(o,[(c+math.cos(a+j*1.047)*k,c+math.sin(a+j*1.047)*k) for j in range(7)],p[2 if k==5 else 3],1) for k in(5,9)];[disc(o,c+math.cos(a+j*1.047)*10,c+math.sin(a+j*1.047)*10,1.9,p[4] if j%2 else p[1]) for j in range(6)];disc(o,c,c,2,p[5])
        elif b=='m7': poly(o,[(-10,-5),(10,-5),(10,5),(-10,5)],c,c,t*3.1416,1,p[4],p[5],p[0]);q=t*3.1416;disc(o,c+math.cos(q)*6,c+math.sin(q)*6,1.6,p[0]);ln(o,[(c-math.cos(q)*6-math.sin(q)*3,c-math.sin(q)*6+math.cos(q)*3),(c-math.cos(q)*6+math.sin(q)*3,c-math.sin(q)*6-math.cos(q)*3)],p[2],2)
        elif b=='m8': disc(o,c,c,9+w*.6,p[1]);disc(o,c,c,7.4,p[3]);disc(o,c,c,5.4,p[5]);q=t*6.283;disc(o,c+math.cos(q)*3,c+math.sin(q)*3,1.6,p[2]);disc(o,c-math.cos(q)*3.4,c-math.sin(q)*2.4,1.1,p[2])
        else: [ln(o,[(c+math.cos(z*8+j+t*6.28)*(3+j*2.4),c+math.sin(z*7+j*2+t*6.28)*(3+j*2.4)) for z in np.linspace(0,1,18)],p[2+j%2],1) for j in range(4)];piece(o,b,1,c,c,.7+t*.6,1.3)
        L.append(o)
    add(b+'_shot',L,15,15);L=[]
    for i in range(6): o=new(20);piece(o,b,i,10,10,i*.9+.4,1.25);L.append(o)
    add(b+'_pc',L,10,10)
# 솟는 기둥: 증기 · 고드름 · 연줄 · 손가락 그림자
def pillar(b,i):
    o=new(44,150);p=P[b];t=i/6;rr=R_(i*3+5);c=22
    if b=='b3':
        for j in range(26): y=148-j*5.6;w=6+j*.35+3*math.sin(j*.7-t*12.56);disc(o,c+4*math.sin(j*.45-t*6.28),y,w,(200,214,222) if j%3 else (236,242,242));
        for j in range(3): bolt(o,c-6+j*6,148,c+rr.uniform(-10,10),40+j*26,i*7+j,6,p,1)
    elif b=='m2':
        for j,(x,h,w) in enumerate(((-9,78,6),(8,96,7),(0,142,10),(-14,48,4),(14,56,4))): poly(o,[(-w,0),(0,-h),(w,0)],c+x,149,0,1,p[3],p[5],p[1]);poly(o,[(0,0),(0,-h),(w,0)],c+x,149,0,1,p[2]);ln(o,[(c+x-w*.4,146),(c+x-1,149-h*.7)],p[5],1)
    elif b=='m3':
        for j in range(19): y=149-j*7.8;x=c+7*math.sin(j*.6+t*6.28);poly(o,[(-6,-3),(6,-4),(6,3),(-6,4)],x,y,.3*math.sin(j+t*6.28),1,[p[3],p[4],p[1]][j%3],p[5])
        ln(o,[(c+7*math.sin(j*.6+t*6.28),149-j*7.8) for j in range(20)],p[5],1)
    elif b=='m6':
        for j in range(13): y=149-j*11.4;w=13-j*.55;z=math.sin(t*6.28+j*.5)*1.6;ln(o,[(c-w+z,y),(c+z,y-6),(c+w+z,y)],p[3],1);ln(o,[(c-w+z,y),(c+z,y+6),(c+w+z,y)],p[2],1)
        for j in range(5): disc(o,c+(-1)**j*(12-j*1.4)+math.sin(t*6.28+j)*1.6,140-j*27,3.4,p[4] if j%2 else p[1],p[5])
    elif b=='m7':
        q=np.array([(c-15,149),(c-7,0),(c+7,0),(c+15,149)],np.int32);cv2.fillPoly(o,[q],[*map(int,p[2]),255]);q=np.array([(c-9,149),(c-4,0),(c+4,0),(c+9,149)],np.int32);cv2.fillPoly(o,[q],[*map(int,p[3]),255]);cv2.rectangle(o,(c-3,0),(c+3,149),[*map(int,p[5]),255],-1);[piece(o,b,1,c+(-1)**j*11,140-((j*30+i*24)%145),j+t*3,1.3) for j in range(5)]
    elif b=='m8':
        for j in range(24): y=148-j*6.2;w=11-j*.36+2*math.sin(j*.8-t*12.56);disc(o,c+3*math.sin(j*.5-t*6.28),y,w,p[3] if j%3 else p[2])
        for j in range(20): y=148-j*7;disc(o,c+3*math.sin(j*.56-t*6.28),y,5-j*.18,p[5])
        [piece(o,b,j,c+(-1)**j*(13-j),130-((j*26+i*22)%128),j+t*3,1.2) for j in range(5)]
    return clean(o)
for b in('b3','m2','m3','m6','m7','m8'): add(b+'_pl',[pillar(b,i) for i in range(6)],22,149)
print(A.save('../web/assets/bfx'),len(A.fr))
from px import sheet
M=json.load(open('../web/assets/bfx.json')) if 'json' in globals() else __import__('json').load(open('../web/assets/bfx.json'))
im=cv2.imread('../web/assets/bfx.png',-1);im=cv2.cvtColor(im,cv2.COLOR_BGRA2RGBA)
W_=[('slam',3,150),('slam',5,150),('sld',2,150),('hit',2,60),('boom',3,170),('wv',1,50),('shot',1,32),('tr',2,36)];o=np.full((len(PAL)*130,sum(w for _,_,w in W_),3),(52,60,84),np.uint8)
for r,b in enumerate(PAL):
    X=0
    for n,i,w in W_:
        f=M[b+'_'+n];f=f[min(i,len(f)-1)];x,y,ww,h=f[:4];g=im[y:y+h,x:x+ww];s=min(1,128/h);H=min(h,128);a=g[:H,:,3:]>0;ox=X+max(0,(w-ww)//2);k=min(ww,o.shape[1]-ox);o[r*130:r*130+H,ox:ox+k]=np.where(a[:,:k],g[:H,:k,:3],o[r*130:r*130+H,ox:ox+k]);X+=w
cv2.imwrite('out/bfx.png',cv2.cvtColor(cv2.resize(o,None,fx=1.7,fy=1.7,interpolation=0),cv2.COLOR_RGB2BGR))
