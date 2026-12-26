"""월척 이펙트. 물은 그리지 않고 떨어뜨린다: 물방울 천 개를 실제로 던져 올리고, 겹친 자리를 물덩이로 묶어 칠한다.
wc_crown 솟는 물왕관과 가운데 물기둥   wc_ring 바닥에 퍼지는 물결   wc_pull 끌려 나올 때 갈라지는 물   wc_glint 금빛 비늘   wc_word 월척"""
import numpy as np,math,cv2
from px import Atlas,sheet
from PIL import Image
A=Atlas(2048);V={}
def hx(*c): return np.array([[int(x[i:i+2],16) for i in(1,3,5)] for x in c],np.uint8)
WP=hx('#0b3f52','#136f86','#1fa3b0','#52d4cc','#a4f0e0','#e6fff6','#ffffff')
def nm(o):
    n=np.zeros_like(o);n[...,:2]=128;n[...,2]=255;n[...,3]=255;return n
def clean(o):
    a=(o[...,3]>0).astype(np.uint8);k=cv2.filter2D(a,-1,np.ones((3,3),np.uint8),borderType=cv2.BORDER_CONSTANT);o[(a>0)&(k<=1)]=0;return o
def put(n,o,ax,ay): A.add(n,o,nm(o),ax,ay);V.setdefault(n,[]).append(o)
def blobs(W,H,P,th=.55,sh=0,sd=0):
    """P: (x,y,r,앞뒤,거품) → 물덩이. 두께로 면을 세워 위에서 비춘다"""
    f=np.zeros((H,W),np.float32);z=np.zeros_like(f);fo=np.zeros_like(f)
    for x,y,r,d,w in P:
        R=int(r*2.2)+2;x0,y0=int(x)-R,int(y)-R;xa,xb,ya,yb=max(0,x0),min(W,x0+2*R+1),max(0,y0),min(H,y0+2*R+1)
        if xa>=xb or ya>=yb: continue
        Y,X=np.mgrid[ya:yb,xa:xb];g=np.exp(-((X-x)**2+(Y-y)**2)/(r*r*.9)).astype(np.float32);f[ya:yb,xa:xb]+=g;z[ya:yb,xa:xb]+=g*d;fo[ya:yb,xa:xb]+=g*w
    on=f>th;h=np.sqrt(np.clip(f,0,3.2));h=cv2.GaussianBlur(h,(0,0),.8);gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8;gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8
    L=(-gx*.45-gy*.9)*5.2+.1;dep=z/np.maximum(f,.01);v=2.5+L*2.0+dep*.9-np.clip(f-1.8,0,2)*.35+np.clip(fo/np.maximum(f,.01),0,1)*1.9
    ed=on&~(cv2.erode(on.astype(np.uint8),np.ones((3,3),np.uint8))>0);tx=np.random.RandomState(11+sd).rand(1,W).astype(np.float32);tx=cv2.GaussianBlur(np.repeat(tx,H,0),(0,0),1.1);v=v+(tx-.5)*3.4*(f>.9)+sh
    v=np.where(ed&(gy>-.02),np.minimum(v,1.4),v);v=np.where(ed&(gy<=-.02),np.maximum(v,4.6),v)
    o=np.zeros((H,W,4),np.uint8);k=np.clip(np.round(v),0,6).astype(int);o[on,:3]=WP[k[on]];o[on,3]=255;return o
# ── 물왕관 ──
def crown(F=34,T=1.25,S=1.0,seed=4,fing=15,jet=1):
    W,H=int(380*S),int(214*S);cx,gy=W/2,H-20;rr=np.random.RandomState(seed);Q=[];g=640*S
    for i in range(fing):
        th=(i+rr.uniform(-.25,.25))/fing*2*np.pi;c,s=math.cos(th),math.sin(th);vm=rr.uniform(.78,1.12)
        for j in range(30):
            u=(j+rr.rand())/30;Q.append((0+rr.uniform(0,.05),cx+c*24*S,gy+s*11*S,c*(58+118*u**1.3)*S*rr.uniform(.95,1.05),-(26+292*u*vm)*S,s,(5.0-2.5*u)*S*rr.uniform(.85,1.15),u))
        for j in range(16): # 손가락 사이의 낮은 물막
            t2=th+np.pi/fing;c2,s2=math.cos(t2),math.sin(t2);u=(j+rr.rand())/16;Q.append((rr.uniform(0,.05),cx+c2*24*S,gy+s2*11*S,c2*(56+74*u)*S,-(24+176*u)*S,s2,(5.2-1.9*u)*S,u*.7))
    if jet:
        for j in range(120): # 왕관이 무너질 때 가운데서 솟는 기둥
            u=(j+rr.rand())/120;Q.append((.30+.10*(1-u)+rr.uniform(0,.03),cx+rr.normal(0,3*S),gy,rr.normal(0,7*S)*(.4+u),-(70+320*u)*S,.4,(8.2-4.4*u)*S*rr.uniform(.85,1.1),u))
    for j in range(150): # 낱방울
        a=rr.uniform(0,2*np.pi);v=rr.uniform(.4,1.25);Q.append((rr.uniform(0,.10),cx+math.cos(a)*20*S,gy,math.cos(a)*rr.uniform(60,190)*S,-rr.uniform(120,380)*S*v,math.sin(a),rr.uniform(1.3,2.5)*S,1))
    out=[]
    for i in range(F):
        t=.012+T*(i/(F-1))**1.12;P=[]
        for t0,x,y,vx,vy,d,r,u in Q:
            q=t-t0
            if q<0: continue
            dr=1-.22*q;X=x+vx*q*dr;Y=y+vy*q+.5*g*q*q;gl=gy+d*13*S
            if Y>gl+1 and q>.04: continue
            sh=1-.42*max(0,(t-.45)/(T-.45));P.append((X,Y,max(.9,r*sh),d,(u>.82)*.9*(q<.5)+max(0,.5-q*3)*.5))
        o=np.zeros((H,W,4),np.uint8)
        for L_,sh_ in(([p for p in P if p[3]<-.05],-1.1),([p for p in P if -.05<=p[3]<=.42],.1),([p for p in P if p[3]>.42],.5)): # 뒷벽 → 가운데 → 앞벽
            if L_: q_=blobs(W,H,L_,.55,sh_,int(sh_*10)+20);m_=q_[...,3]>0;o[m_]=q_[m_]
        if t<.09: # 닿는 순간 두 장만 희게
            cv2.ellipse(o,(int(cx),int(gy-4)),(int((30+t*300)*S),int((9+t*40)*S)),0,0,360,(255,255,255,255),-1)
        out.append((clean(o),int(cx),int(gy)))
    return out
for o,x,y in crown(): put('wc_crown',o,x,y)
for o,x,y in crown(22,.85,.62,9,9,0): put('wc_pull',o,x,y)
# ── 바닥 물결 ── 세 겹이 서로 다른 빠르기로
def ring(F=22):
    W,H=300,52;y,x=np.mgrid[0:H,0:W].astype(np.float32);x=x-W/2+.5;y=(y-H/2+.5)/.17;r=np.hypot(x,y);a=np.arctan2(y,x);rr=np.random.RandomState(3);ph=rr.uniform(0,6.28,(3,4))
    for i in range(F):
        t=i/(F-1);o=np.zeros((H,W,4),np.uint8);v=np.full((H,W),-1.)
        for k,(d,R,w0) in enumerate(((0,146,9),(.12,112,6),(.26,76,4))):
            z=np.clip((t-d)/(1-d),0,1)
            if t<d: continue
            wob=sum(math.sin(1)*0+np.sin(a*(3+2*m)+ph[k,m]+z*2)*(2.2-.4*m) for m in range(4));q=R*(1-(1-z)**2.2)+wob*z;w=w0*(1-z)**.8+.8;br=.5+.5*np.sin(a*7+ph[k,0])*np.sin(a*13+ph[k,1]);m=(np.abs(r-q)<w)&(br>z*1.15-.32);v=np.where(m,np.maximum(v,5.4-z*3.2-(r-q)/w*1.1),v)
        on=v>=0;c=np.clip(v,0,6).astype(int);o[on,:3]=WP[c[on]];o[on,3]=255;put('wc_ring',clean(o),W//2,H//2)
ring()
# ── 금빛 비늘 ── 돌면서 얇아졌다 두꺼워진다
G_=hx('#7c3c0c','#d08420','#ffc850','#fff0b0','#ffffff')
for i in range(14):
    o=np.zeros((13,13,4),np.uint8);w=abs(math.cos(i/14*np.pi*2))*4+.6;y,x=np.mgrid[0:13,0:13]-6.;m=(x/w)**2+(y/4.6)**2<=1;v=2+(-y/4.6)*1.2+(w>3.6)*1.2;o[m,:3]=G_[np.clip(v,0,4).astype(int)[m]];o[m,3]=255
    if i in(0,1,13,7): cv2.line(o,(6,1),(6,11),(255,255,255,255),1);cv2.line(o,(2,6),(10,6),(255,255,255,255),1)
    put('wc_glint',o,6,6)
# ── 월척 ── 두 글자가 하나씩 떨어져 눌렸다 펴지고, 빛이 훑고, 물이 되어 흘러내린다
import json
q=json.load(open('../web/assets/misc.json'))['logo'][0];L=np.array(Image.open('../web/assets/misc.png').convert('RGBA'))[q[1]:q[1]+q[3],q[0]:q[0]+q[2]]
def half(I):
    h,w=I.shape[:2];h-=h%2;w-=w%2;I=I[:h,:w].astype(np.float32);a=I[...,3:]/255;p=(I[...,:3]*a).reshape(h//2,2,w//2,2,3).sum((1,3));s=a.reshape(h//2,2,w//2,2,1).sum((1,3));c=p/np.maximum(s,.01);o=np.zeros((h//2,w//2,4),np.uint8);on=s[...,0]>=2;c=np.round(c/17)*17;o[on,:3]=np.clip(c,0,255)[on];o[on,3]=255;return o
col=(L[...,3]>0).any(0);mid=min(range(80,116),key=lambda x:(L[:,x,3]>0).sum());LT=[L[:,:mid],L[:,mid:]]
def paste(o,I,x,y):
    H,W=o.shape[:2];h,w=I.shape[:2];x=int(round(x));y=int(round(y));xa,ya=max(0,x),max(0,y);xb,yb=min(W,x+w),min(H,y+h)
    if xa>=xb or ya>=yb:return
    s=I[ya-y:yb-y,xa-x:xb-x];m=s[...,3]>0;o[ya:yb,xa:xb][m]=s[m]
HL=[half(I) for I in LT];WW,HH=HL[0].shape[1]+HL[1].shape[1]+24,HL[0].shape[0]+62;by=HL[0].shape[0]+34
def letter(k,f):
    """f: 이 글자가 떨어지기 시작한 뒤 지난 장 수"""
    I=HL[k];h,w=I.shape[:2]
    if f<0:return None
    if f<5: u=f/5;y=-(1-u*u)*62;sx,sy=.86,1.2
    else: s=f-5;b=math.exp(-s*.34)*math.cos(s*1.05);y=-abs(math.sin(min(s,6)/6*np.pi))*4*(s<6);sx,sy=1+.2*b,1-.24*b
    J=cv2.resize(I,(max(1,int(w*sx)),max(1,int(h*sy))),interpolation=cv2.INTER_NEAREST);return J,y
rr=np.random.RandomState(8);NF=52
for f in range(NF):
    o=np.zeros((HH,WW,4),np.uint8);x=12
    for k in(0,1):
        r=letter(k,f-k*5);w=HL[k].shape[1]
        if r: J,y=r;paste(o,J,x+w/2-J.shape[1]/2,by-J.shape[0]+y)
        x+=w
    m=o[...,3]>0;Y,X=np.mgrid[0:HH,0:WW]
    s=(f-17)/12
    if 0<=s<=1: b=np.abs(X+Y*.5-(-20+s*(WW+60)));o[m&(b<5),:3]=255;q2=m&(b>=5)&(b<9);o[q2,:3]=np.minimum(255,o[q2,:3].astype(int)+60)
    d=(f-38)/13
    if d>0: # 아래부터 물방울로 풀려 흘러내린다
        n=cv2.GaussianBlur(np.random.RandomState(2).rand(HH,WW).astype(np.float32),(0,0),2.2);n=(n-n.min())/(n.max()-n.min());keep=n>d*1.25-.18*(1-Y/HH);src=o.copy();o[~keep]=0
        ys,xs=np.where(m&~keep);R2=np.random.RandomState(5)
        for i in R2.permutation(len(ys))[:int(150*(1-d))]:
            fall=int((d*1.0-n[ys[i],xs[i]]*.55)**2*90+1);yy=ys[i]+fall
            if 0<=yy<HH-1: c=WP[5 if fall<14 else 4 if fall<28 else 3];o[yy,xs[i]]=(*c,255);o[yy-1,xs[i]]=(*c,255)
    put('wc_word',o,WW//2,by)
print(A.save('../web/assets/wfx'),{k:len(v) for k,v in V.items()})
sheet(V['wc_crown'][::3],1,4).save('out/w1.png');sheet(V['wc_word'][::3],2,6).save('out/w2.png');sheet(V['wc_pull'][::3]+V['wc_ring'][::4]+V['wc_glint'][:4],1,5).save('out/w3.png')
