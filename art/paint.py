"""배경 붓: 큰 색 덩어리를 먼저 놓고, 불규칙한 붓자국 한 점이 한 색을 갖게 해서 손으로 찍은 군집을 만든다."""
from px import *
import numba as nb
from scipy import ndimage as nd
RS=np.random.RandomState
def _brushes(seed=1,n=16):
    r=RS(seed);o=np.zeros((n,3,11,11),np.uint8)
    for i in range(n):
        for z,(rx,ry) in enumerate(((1.7,1.1),(2.9,1.9),(4.4,2.9))):
            a=r.uniform(-.7,.7);y,x=np.mgrid[-5:6,-5:6];u=x*math.cos(a)+y*math.sin(a);v=-x*math.sin(a)+y*math.cos(a);th=np.arctan2(v,u)
            k=1+.28*np.sin(th*3+r.uniform(0,6))+.18*np.sin(th*5+r.uniform(0,6));o[i,z]=((u/rx)**2+(v/ry)**2)<k*k*.95
    return o
BR=_brushes()
@nb.njit(cache=True)
def _dab(img,alpha,xs,ys,cs,bi,sz,pal,br,wrap,onlyin):
    H,W=alpha.shape
    for i in range(len(xs)):
        b=br[bi[i],sz[i]]
        for v in range(11):
            Y=ys[i]+v-5
            if Y<0 or Y>=H: continue
            for u in range(11):
                if b[v,u]:
                    X=xs[i]+u-5
                    if wrap: X%=W
                    elif X<0 or X>=W: continue
                    if onlyin and alpha[Y,X]==0: continue
                    img[Y,X,0]=pal[cs[i],0];img[Y,X,1]=pal[cs[i],1];img[Y,X,2]=pal[cs[i],2];alpha[Y,X]=255
def noise(W,H,sc,seed=0,oct=4,wrap=True,sy=None,gain=.5):
    r=RS(seed);o=np.zeros((H,W));a=1;t=0;sy=sy or sc
    for k in range(oct):
        nx=max(1,round(W/sc*2**k));ny=max(2,int(H/sy*2**k)+3);g=r.rand(ny,nx);g=np.concatenate([g,g[:,:2]] if wrap else [g,r.rand(ny,2)],1)
        X=np.arange(W)*nx/W;Y=np.arange(H)*2**k/sy;x0=X.astype(int);y0=Y.astype(int);fx=X-x0;fy=(Y-y0)[:,None];fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy)
        o+=a*((g[y0][:,x0]*(1-fx)+g[y0][:,x0+1]*fx)*(1-fy)+(g[y0+1][:,x0]*(1-fx)+g[y0+1][:,x0+1]*fx)*fy);t+=a;a*=gain
    return o/t
def cols(*c): return np.array([np.round(h2r(x)*255) for x in c],np.uint8)
def rampn(n,*c):
    k=[ok(h2r(x)) for x in c];p=np.linspace(0,n-1,len(k));return np.array([np.round(unok(np.array([np.interp(i,p,[q[j] for q in k]) for j in range(3)]))*255) for i in range(n)],np.uint8)
class Ly:
    def __init__(s,W,H): s.W=W;s.H=H;s.c=np.zeros((H,W,3),np.uint8);s.a=np.zeros((H,W),np.uint8)
    def rgba(s): return np.dstack([s.c,s.a])
    def img(s): return Image.fromarray(s.rgba())
    def mass(s,M,hgt,pal,size=1,dens=1.0,seed=0,key=(-.45,-.8,.45),amb=.35,jit=.55,wrap=True,only=False,gy=0,tone=None):
        """M>0 인 곳을 붓자국으로 채운다. hgt: 부피. pal: 어두운→밝은"""
        r=RS(seed);H,W=M.shape;st=(1.6,2.6,4.0)[size]/dens;ny,nx=int(H/st),int(W/st);yy,xx=np.mgrid[0:ny,0:nx];ys=((yy+r.rand(ny,nx))*st).astype(int).ravel();xs=((xx+r.rand(ny,nx))*st).astype(int).ravel()
        ok_=(xs<W)&(ys<H);xs,ys=xs[ok_],ys[ok_];on=M[ys,xs]>0;xs,ys=xs[on],ys[on]
        gy_,gx=np.gradient(nd.gaussian_filter(hgt.astype(float),1.6,mode=('nearest','wrap')));k=np.array(key)/np.linalg.norm(key);l=(-gx*k[0]-gy_*k[1]+k[2])/np.sqrt(gx**2+gy_**2+1)
        L_=amb+(1-amb)*np.clip(l,0,1)+gy*np.linspace(1,-1,H)[:,None]
        if tone is not None: L_=L_+tone
        v=L_[ys,xs]*(len(pal)-1)+r.randn(len(xs))*jit;ci=np.clip(np.round(v),0,len(pal)-1).astype(np.int64);o=r.permutation(len(xs));o=o[np.argsort(ci[o]+r.randn(len(o))*1.4,kind='stable')]
        _dab(s.c,s.a,xs[o].astype(np.int64),ys[o].astype(np.int64),ci[o],r.randint(0,len(BR),len(o)),np.full(len(o),size),pal,BR,wrap,only);return s
    def fill(s,M,c): s.c[M]=c;s.a[M]=255;return s
    def put(s,im,x,y,wrap=False):
        x,y=int(round(x)),int(round(y));h,w=im.shape[:2];ys,xs=np.nonzero(im[...,3]);Y=ys+y;X=xs+x
        if wrap: X=X%s.W
        o=(Y>=0)&(Y<s.H)&(X>=0)&(X<s.W);s.c[Y[o],X[o]]=im[ys[o],xs[o],:3];s.a[Y[o],X[o]]=255;return s
    def haze(s,col,k,y0=None,k1=None):
        """공기 원근: 색을 안개색 쪽으로. 아래로 갈수록 k1"""
        c=h2r(col)*255;K=np.full((s.H,1,1),k,float)
        if k1 is not None: K=np.interp(np.arange(s.H),[y0 or 0,s.H-1],[k,k1])[:,None,None];K=np.round(K*14)/14
        s.c=np.clip(s.c*(1-K)+c*K,0,255).astype(np.uint8);return s
    def line(s,x0,y0,x1,y1,c,w=1):
        n=int(max(abs(x1-x0),abs(y1-y0)))+1
        for i in range(n+1):
            t=i/max(n,1);x=int(round(x0+(x1-x0)*t));y=int(round(y0+(y1-y0)*t));X0=max(0,x-(w-1)//2);Y0=max(0,y-(w-1)//2)
            if y+w//2+1>0: s.c[Y0:y+w//2+1,X0:x+w//2+1]=c;s.a[Y0:y+w//2+1,X0:x+w//2+1]=255
        return s
    def rect(s,x,y,w,h,c): x,y=int(x),int(y);s.c[max(0,y):max(0,y+h),max(0,x):max(0,x+w)]=c;s.a[max(0,y):max(0,y+h),max(0,x):max(0,x+w)]=255;return s
def blobs(W,H,cs,wrap=True):
    """(x,y,r,flat) 원들의 부피 → (mask,height)"""
    y,x=np.mgrid[0:H,0:W].astype(np.float32);h=np.zeros((H,W),np.float32)
    for c in cs:
        cx,cy,r=c[:3];f=c[3] if len(c)>3 else 1;dx=x-cx
        if wrap: dx=(dx+W/2)%W-W/2
        q=r*r-dx*dx-((y-cy)*f)**2;h=np.maximum(h,np.sqrt(np.maximum(q,0)))
    return h
def rough(h,amp,sc,seed,W,H,oct=3): return h+(noise(W,H,sc,seed,oct)-.5)*amp*(h>0)
def cloud(ly,x,y,w,h,pal,seed,size=1,flat=1.5,jit=.45,n=None,base=.6):
    r=RS(seed);cs=[]
    for i in range(n or int(w/9)):
        t=r.uniform(-1,1);env=(1-t*t)**.7;R=h*(.25+.5*r.rand())*max(.25,env);cs.append((x+t*w/2,y-r.rand()**.8*env*h*.75,R,1.25))
    H0=blobs(ly.W,ly.H,cs);yy=np.arange(ly.H)[:,None];n_=(noise(ly.W,ly.H,16,seed+5,3)-.5)*h*.35;M=(H0+n_*(H0>0)>2.2)&(yy<y+4+n_);ly.mass(np.where(M,1,0),H0+n_*.6,pal,size,1.15,seed,jit=jit,amb=.18,gy=.12);return ly
def prop(sc,W,H,ox,oy,scale=1,yaw=0,pitch=0,outline=True,tones=None,**k):
    g=raw(sc,W,H,ox,oy,scale,yaw,pitch,2 if W*H>90000 else 3,far=600,smax=80);return shade(g,outline,**k)
def crop(rgb,nm=None):
    ys,xs=np.nonzero(rgb[...,3]);a=(slice(ys.min(),ys.max()+1),slice(xs.min(),xs.max()+1));return rgb[a] if nm is None else (rgb[a],nm[a],-xs.min(),-ys.min())
def comp(layers,W=560,H=270,sky=None,cx=0,par=None):
    o=np.zeros((H,W,3),np.uint8)
    if sky is not None: o[:]=sky[:H,:W]
    for i,l in enumerate(layers):
        X=(np.arange(W)+int(cx*(par[i] if par else 0)))%l.W;c=l.c[-H:][:,X];a=l.a[-H:][:,X];o[a>0]=c[a>0]
    return o
def text(ly,s,x,y,c,font='g11',sz=12,vert=False,dc=None):
    from PIL import ImageFont,ImageDraw
    f=ImageFont.truetype(FONTS[font],sz);chars=list(s) if vert else [s];yy=y
    for ch in chars:
        im=Image.new('L',(sz*len(ch)+8,sz+8));ImageDraw.Draw(im).text((2,2),ch,font=f,fill=255);m=np.array(im)>110;ys,xs=np.nonzero(m)
        if dc is not None: _p(ly,xs+x+1,ys+yy+1,dc)
        _p(ly,xs+x,ys+yy,c);yy+=sz+1
def _p(ly,X,Y,c): o=(X>=0)&(X<ly.W)&(Y>=0)&(Y<ly.H);ly.c[Y[o],X[o]]=c;ly.a[Y[o],X[o]]=255
FONTS={'g11':'../fonts/Galmuri11.ttf','g9':'../fonts/Galmuri9.ttf','g7':'../fonts/Galmuri7.ttf','bh':'../fonts/bh.ttf','dk':'../fonts/dk.ttf'}
