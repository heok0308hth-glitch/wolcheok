from hi import *;import hero,subprocess;from fl import *
BW,BH=1024,474;FPS=24;_C={}
def lerp(a,b,t): return a+(b-a)*t
def sm(a,b,t): x=min(1,max(0,(t-a)/(b-a)));return x*x*(3-2*x)
def L3(a,b,t): return tuple(lerp(x,y,t) for x,y in zip(a,b))
class Cam:
    def __init__(s,ro,ta,fov,roll=0): s.ro=np.array(ro,float);f=np.array(ta,float)-s.ro;s.f=f/np.linalg.norm(f);u=np.array([math.sin(roll),math.cos(roll),0]);s.r=np.cross(u,s.f);s.r/=np.linalg.norm(s.r);s.u=np.cross(s.f,s.r);s.k=math.tan(fov/2)
    def p(s,x):
        """3차원 점 → 화면(1280×592) 좌표와 1단위의 픽셀 크기"""
        d=np.asarray(x,float)-s.ro;z=d@s.f
        if z<.05: return None
        q=H/2/(s.k*z);return W/2+(d@s.r)*q,H/2-(d@s.u)*q,q,z
def bg(p,cols=(),aa=2):
    o=frame(p,cols,BW,BH,aa);return cv2.resize(o,(W,H),interpolation=cv2.INTER_CUBIC)
def cache(k,f):
    if k not in _C: _C[k]=f()
    return _C[k]
def glow(o,x,y,r,c,k=1.):
    x0,x1=int(max(0,x-r)),int(min(W,x+r+1));y0,y1=int(max(0,y-r)),int(min(H,y+r+1))
    if x1<=x0 or y1<=y0: return o
    yy,xx=np.mgrid[y0:y1,x0:x1].astype(np.float32);d=((xx-x)**2+(yy-y)**2)/(r*r);o[y0:y1,x0:x1]+=(np.exp(-d*4.5)*np.clip(1-d,0,1))[...,None]*np.array(c,np.float32)*k;return o
def streaks(o,pts,col,blur=0):
    """떠 있는 물방울: 작은 것은 반짝이는 점, 가까운 것은 속이 비치는 구슬"""
    m=np.zeros((H,W),np.uint8);big=[]
    for x0,y0,x1,y1,w,a in pts:
        if w>3.2: big.append((x0,y0,x1,y1,w,a));continue
        cv2.line(m,(int(x0*16),int(y0*16)),(int(x1*16),int(y1*16)),int(210*min(1,a)*min(1,.35+w*.3)),1,cv2.LINE_AA,4)
        if w>1.8: cv2.circle(m,(int(x0*16),int(y0*16)),int(w*7),int(150*min(1,a)),-1,cv2.LINE_AA,4)
    f=cv2.GaussianBlur(m,(0,0),.7).astype(np.float32)/255;o=o*(1-f[...,None]*.5)+f[...,None]*np.array(col,np.float32)*1.15
    for x0,y0,x1,y1,w,a in big:
        r=w*.62;ry=max(r*1.12,(y1-y0)*.42);x,y=x0,(y0+y1)/2;R=int(ry+4);X0,X1,Y0,Y1=int(max(0,x-R)),int(min(W,x+R+1)),int(max(0,y-R)),int(min(H,y+R+1))
        if X1<=X0 or Y1<=Y0: continue
        gy,gx=np.mgrid[Y0:Y1,X0:X1].astype(np.float32);u=(gx-x)/r;v=(gy-y)/ry;d=np.sqrt(u*u+v*v);al=np.clip((1-d)*r*.55,0,1)*a*.92
        # 속에는 뒤집힌 풍경이 맺힌다
        sy=np.clip(y-(gy-y)*7,0,H-1).astype(int);sx=np.clip(x-(gx-x)*7,0,W-1).astype(int);c=o[sy,sx]*.92;rim=np.clip((d-.62)/.38,0,1)**2;c=c*(1-.55*rim[...,None])+np.exp(-((u+.32)**2+(v+.42)**2)*16)[...,None]*2.6+np.exp(-((u-.25)**2+(v-.55)**2)*9)[...,None]*np.array(col,np.float32)*.55
        o[Y0:Y1,X0:X1]=o[Y0:Y1,X0:X1]*(1-al[...,None])+c*al[...,None]
    return o
class Drops:
    """떠오르는(혹은 떨어지는) 물방울. 3차원 자리에서 원근으로 그린다"""
    def __init__(s,n,box,v,seed=1,size=.035): s.r=np.random.RandomState(seed);s.b=box;s.p=np.stack([s.r.uniform(a,b,n) for a,b in box],1);s.v=v*s.r.uniform(.6,1.5,n);s.s=size*s.r.uniform(.5,1.7,n)
    def draw(s,o,c,t,k=1.,col=(1.,1.25,1.2),st=.04):
        y0,y1=s.b[1];P_=s.p.copy();P_[:,1]=(P_[:,1]-y0+s.v*t)%(y1-y0)+y0;d=P_-c.ro;z=d@c.f;ok_=z>.35;d=d[ok_];z=z[ok_];q=H/2/(c.k*z);x=W/2+(d@c.r)*q;y=H/2-(d@c.u)*q;sz=s.s[ok_]*q;v=s.v[ok_];L_=[]
        for i in np.where((x>-30)&(x<W+30)&(y>-60)&(y<H+60)&(sz>.22))[0]: l=max(sz[i]*.6,abs(v[i])*st*q[i]);L_.append((x[i],y[i]-l/2,x[i],y[i]+l/2,min(26,sz[i]),k*min(1,.35+sz[i]*.4)))
        return streaks(o,L_,col)
def rays(o,x,y,k=.35,n=26,col=(1.,.95,.8)):
    """빛내림: 밝은 데를 광원에서 바깥으로 늘인다"""
    s=cv2.resize(o,(W//4,H//4),interpolation=cv2.INTER_AREA);b=np.maximum(0,s.mean(2)-.62).astype(np.float32);a=np.zeros_like(b);cx,cy=x/4,y/4
    for i in range(n): z=1-.030*i;M=np.array([[z,0,cx*(1-z)],[0,z,cy*(1-z)]],np.float32);a+=cv2.warpAffine(b,M,(W//4,H//4),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP)*(1-i/n)
    return o+cv2.resize(cv2.GaussianBlur(a/n*2,(0,0),1.6),(W,H))[...,None]*np.array(col,np.float32)*k
_g=np.random.RandomState(9);GR=[_g.normal(0,1,(H,W,1)).astype(np.float32) for _ in range(5)];yy,xx=np.mgrid[0:H,0:W].astype(np.float32);VG=(1-.34*np.clip((((xx-W/2)/(W/2))**2*.75+((yy-H/2)/(H/2))**2*.55)-.25,0,1))[...,None]
def finish(o,i=0,g=1.,fade=1.,bl=.45):
    x=tone(bloom(o,bl),g)*VG;x=x+GR[i%5]*.010;return (np.clip(x*fade,0,1)*255).astype(np.uint8)
class Film:
    def __init__(s,name): s.name=name;s.sh=[]
    def shot(s,d): 
        def w(f): s.sh.append((d,f));return f
        return w
    def at(s,i):
        t=i/FPS
        for k,(d,f) in enumerate(s.sh):
            if t<d or k==len(s.sh)-1: return f(t,t/d)
            t-=d
    @property
    def n(s): return int(round(sum(d for d,_ in s.sh)*FPS))
    def still(s,ts,out,cols=3):
        im=[]
        for t in ts: r=s.at(int(t*FPS));im.append(finish(r[0],0,*r[1:]) if isinstance(r,tuple) else finish(r))
        n=len(im);R=(n+cols-1)//cols;S_=np.zeros((H*R,W*cols,3),np.uint8)
        for i,q in enumerate(im): S_[i//cols*H:(i//cols+1)*H,i%cols*W:(i%cols+1)*W]=q
        cv2.imwrite(out,cv2.resize(S_[...,::-1],None,fx=2400/(W*cols),fy=2400/(W*cols),interpolation=cv2.INTER_AREA))
    def render(s,a=0,b=None):
        b=b or s.n;p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-crf','12','-preset','veryfast','-pix_fmt','yuv444p',f'/tmp/{s.name}_{a}.mkv'],stdin=subprocess.PIPE)
        for i in range(a,b): r=s.at(i);p.stdin.write((finish(r[0],i,*r[1:]) if isinstance(r,tuple) else finish(r,i)).tobytes());print(s.name,i,b,flush=True) if i%24==0 else 0
        p.stdin.close();p.wait()
# ── 배우 ──
def actor(who,q,yaw=30,s=8.2,W_=460,H_=560,**k): return hi(person(q,{**WHO[who],**k.pop('o',{})}),W_,H_,W_//2,H_-30,s,yaw,4,**k)
