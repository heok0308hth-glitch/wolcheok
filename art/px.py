"""도트 공방 파이썬 쪽: 재질 램프, 장면, 음영→도트, 군집 정리, 도장(눈/버튼), 아틀라스"""
import numpy as np, ctypes, os, math, json
from PIL import Image
H_=os.path.dirname(os.path.abspath(__file__)); L=ctypes.CDLL(H_+'/libr.so'); NF=96
def h2r(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)],float)/255
def lin(c): return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def srgb(c): c=np.clip(c,0,1);return np.where(c<=.0031308,c*12.92,1.055*c**(1/2.4)-.055)
A1=np.array([[.4122214708,.5363325363,.0514459929],[.2119034982,.6806995451,.1073969566],[.0883024619,.2817188376,.6299787005]])
A2=np.array([[.2104542553,.793617785,-.0040720468],[1.9779984951,-2.428592205,.4505937099],[.0259040371,.7827717662,-.808675766]])
I1=np.linalg.inv(A1);I2=np.linalg.inv(A2)
def ok(c): return A2@np.cbrt(A1@lin(c))
def unok(c): return srgb(I1@((I2@c)**3))
LIFT=[];MAT={};RAMP=[];SHINY=[];EMI=[];RIMK=[]
NT=8 # 0 외곽선, 1~6 톤, 7 번쩍
def mat(name,*cols,shiny=0,emi=0,rim=1,lift=0):
    """cols: 어두운→밝은 3~5색. 8단으로 늘린다."""
    k=[ok(h2r(c)) for c in cols]; pos=np.linspace(1,6.4,len(k)); r=[]
    for t in range(8):
        if t==0: o=k[0].copy();o[0]*=.55;r.append(o)
        elif t==7: o=k[-1].copy();o[0]=min(1,o[0]+.09);o[1:]*=.7;r.append(o)
        else: r.append(np.array([np.interp(t,pos,[q[c] for q in k]) for c in range(3)]))
    MAT[name]=len(RAMP);LIFT.append(lift);RAMP.append(np.array([np.round(unok(c)*255) for c in r],np.uint8));SHINY.append(shiny);EMI.append(emi);RIMK.append(rim);return MAT[name]
for a in [
 ('ink','#07080f','#0e111d','#1a2032','#2c3850'),('skin2','#5e2b38','#9a5048','#cd8360','#f2b98c'),
 ('hair','#0c0d1c','#171a30','#2b3252','#4d5b80'),('verm','#5c1026','#a3202b','#dd4632','#ff8050'),('vermd','#430c20','#7d1828','#ad2f2e','#d95a40'),
 ('cream','#6f6070','#a89a92','#d9ccb0','#fff6da'),('navy','#0c1230','#18234c','#2a3d70','#4a6a9a'),('navyd','#090d22','#111a38','#1e2c52','#36507c'),
 ('yel','#7a3d14','#b9761c','#eeb22e','#ffe27a'),('boot','#1a1626','#302a3c','#544a58','#887c80'),('pole','#160f1c','#33222c','#5e4038','#96705a')]: mat(a[0],*a[1:],lift=.75 if a[0]=='skin2' else .35 if a[0]=='cream' else 0)
mat('skin','#8a4348','#cc7c68','#f2b68e','#ffe2c0',lift=.85)
mat('steel','#1b2a44','#4a6684','#93b2c2','#e8f7f4','#ffffff',shiny=1.6);mat('brass','#4a2414','#8c5a22','#d9a03c','#ffe690',shiny=1.1)
mat('iron','#141826','#303a4c','#5d6b7c','#a3b2b6',shiny=1.0);mat('rust','#2a1218','#5a2820','#9a4c2c','#d4824a',shiny=.2)
mat('glow','#d98a2a','#ffc65a','#ffeaa0','#fffbe0',emi=1);mat('cyan','#1290a0','#3fd0d0','#a5fbe8','#f2fffb',emi=1);mat('redl','#a01830','#f03a3c','#ff8a60','#ffe0b0',emi=1);mat('moon','#7fb6b4','#c4e8d8','#f4fbe2','#fffff4',emi=1)
for a in [('hullr','#3d1a2c','#7a2f38','#b45746','#e0906a'),('hullw','#5a4a5e','#96838a','#cdbcae','#f6ead2'),('hullb','#1b2440','#30466a','#54789a','#8fb4c0'),('wood','#33202c','#5f3d3a','#94684c','#c99a68'),('conc','#3a3346','#665c6c','#978b90','#c8bcb0'),('rope','#4a3238','#7e5f50','#b69570','#e4cda0'),('orange','#6a2420','#b8492a','#ef8438','#ffc070'),('green','#1a3038','#2c5a54','#4c8c70','#8cc090'),('glass','#1c3448','#3a6c80','#7cb8bc','#d8f4e8'),('tarp','#1c3048','#2c5878','#4c8cb0','#94c8d8')]: mat(*a)
class Sc:
    def __init__(s): s.p=[];s.g=0;s.T=np.eye(4);s.st=[]
    def grp(s): s.g+=1;return s
    def push(s,M): s.st.append(s.T);s.T=s.T@M;return s
    def pop(s): s.T=s.st.pop();return s
    def pt(s,p): return (s.T@np.append(np.asarray(p,float),1))[:3]
    def add(s,t,m,par,M=None,bound=1,c=(0,0,0),k=0,sub=False,no=0,nf=.3,pat=0,m2=None,pp=(),seed=0,pts=None):
        f=np.zeros(NF,np.float32);f[0]=t;f[1]=MAT[m];f[2]=s.g;f[3]=sub;f[4]=k;f[5]=no;f[6]=nf;f[7:7+len(par)]=par
        W=s.T if M is None else s.T@M;I=np.linalg.inv(W);f[15:27]=I[:3].ravel();f[27:30]=(W@np.append(np.asarray(c,float),1))[:3];f[30]=bound+no*2+k*.5
        f[31]=pat;f[32]=(MAT[m2] if isinstance(m2,str) else (-1 if m2 is None else m2));f[33:33+len(pp)]=pp;f[37]=seed*7.31
        if pts is not None: f[38]=len(pts);f[40:40+2*len(pts)]=np.ravel(pts)
        s.p.append(f);return s
    def sph(s,m,p,r,**k): return s.add(0,m,[r],T(*p),bound=r,**k)
    def cap(s,m,a,b,r1,r2=None,fl=1,n=(0,0,1),**k):
        a=np.asarray(a,float);b=np.asarray(b,float);r2=r1 if r2 is None else r2;l=np.linalg.norm(b-a);return s.add(1,m,[r1,r2,l,fl],along(a,b,n),bound=l/2+max(r1,r2),c=(0,l/2,0),**k)
    def rope(s,m,a,b,r1,r2=None,amp=.5,tw=.9,nn=2,**k):
        a=np.asarray(a,float);b=np.asarray(b,float);r2=r1 if r2 is None else r2;l=np.linalg.norm(b-a);return s.add(7,m,[r1,r2,l,amp,tw,nn],along(a,b),bound=l/2+max(r1,r2)+amp,c=(0,l/2,0),**k)
    def ell(s,m,p,r,M=None,**k): return s.add(2,m,r,T(*p) if M is None else T(*p)@M,bound=max(r),**k)
    def box(s,m,p,h,r=.5,M=None,**k): return s.add(3,m,[*h,r],T(*p) if M is None else T(*p)@M,bound=float(np.linalg.norm(h)),**k)
    def cyl(s,m,p,R,h,r=.3,M=None,**k): return s.add(4,m,[R,h,r],T(*p) if M is None else T(*p)@M,bound=math.hypot(R,h),**k)
    def cone(s,m,p,r1,r2,h,th=0,M=None,**k): return s.add(5,m,[r1,r2,h,th],T(*p) if M is None else T(*p)@M,bound=math.hypot(max(r1,r2),h)+th,**k)
    def tor(s,m,p,R,r,M=None,**k): return s.add(6,m,[R,r],T(*p) if M is None else T(*p)@M,bound=R+r,**k)
    def arc(s,m,p,R,r,half,r2=None,M=None,**k): return s.add(9,m,[R,r,half,r if r2 is None else r2],T(*p) if M is None else T(*p)@M,bound=R+r,**k)
    def ply(s,m,pts,th,p=(0,0,0),r=.3,bul=0,M=None,**k):
        q=np.asarray(pts,float);return s.add(8,m,[th,r,bul],T(*p) if M is None else T(*p)@M,bound=float(np.max(np.hypot(q[:,0],q[:,1])))+th+bul,pts=q,**k)
    def shell(s,m,p,R,h,turns=4,gr=.12,M=None,**k): return s.add(10,m,[R,h,turns,gr],T(*p) if M is None else T(*p)@M,bound=math.hypot(R,h)*1.1,**k)
def T(x=0,y=0,z=0): M=np.eye(4);M[:3,3]=(x,y,z);return M
def Rx(a): a=math.radians(a);M=np.eye(4);M[1:3,1:3]=[[math.cos(a),-math.sin(a)],[math.sin(a),math.cos(a)]];return M
def Ry(a): a=math.radians(a);M=np.eye(4);M[0,0]=M[2,2]=math.cos(a);M[0,2]=math.sin(a);M[2,0]=-math.sin(a);return M
def Rz(a): a=math.radians(a);M=np.eye(4);M[:2,:2]=[[math.cos(a),-math.sin(a)],[math.sin(a),math.cos(a)]];return M
def along(a,b,n=(0,0,1)):
    a=np.asarray(a,float);d=np.asarray(b,float)-a;l=np.linalg.norm(d);y=d/l if l>1e-6 else np.array([0,1.,0]);z=np.asarray(n,float);z=z-y*(z@y)
    if np.linalg.norm(z)<1e-3: z=np.array([1.,0,0]);z=z-y*(z@y)
    z/=np.linalg.norm(z);x=np.cross(y,z);M=np.eye(4);M[:3,0]=x;M[:3,1]=y;M[:3,2]=z;M[:3,3]=a;return M
KEY=np.array([.38,.74,.56]);KEY/=np.linalg.norm(KEY)
def raw(sc,W,H,ox,oy,scale=1,yaw=0,pitch=0,ss=3,far=220,ao=1.1,smax=40):
    P=np.array(sc.p,np.float32);c=np.array([-ox*scale,oy*scale,scale,math.radians(yaw),math.radians(pitch),far,ao*scale,smax],np.float32);l=KEY.astype(np.float32)
    m=np.zeros((H,W),np.int32);n=np.zeros((H,W,3),np.float32);d,a,s,t,cv=[np.zeros((H,W),np.float32) for _ in range(5)];q=lambda x:x.ctypes.data_as(ctypes.c_void_p)
    L.render(q(P),len(P),W,H,q(c),q(l),ss,q(m),q(n),q(d),q(a),q(s),q(t),q(cv));return m,n,d,a,s,t
def sh2(a,dx,dy,f=0): 
    r=np.full_like(a,f);H,W=a.shape[:2];r[max(0,dy):H+min(0,dy),max(0,dx):W+min(0,dx)]=a[max(0,-dy):H+min(0,-dy),max(0,-dx):W+min(0,-dx)];return r
def shade(g,outline=True,edge=2.4,contrast=1.0,bias=0.,clean=2,lineink=None):
    """깊이·노멀 → 톤 번호. 군집을 정리해 손으로 찍은 덩어리처럼 만든다."""
    m,n,d,ao,s,t=g;H,W=m.shape;on=m>=0;nl=n@KEY;half=KEY+np.array([0,0,1.]);half/=np.linalg.norm(half);sh=np.array(SHINY)[np.maximum(m,0)];em=np.array(EMI)[np.maximum(m,0)]
    lf=np.array(LIFT+[0]*(len(RAMP)-len(LIFT)))[np.maximum(m,0)] if len(LIFT)<=len(RAMP) else 0;s=np.maximum(s,lf);ao=np.maximum(ao,lf*.9);lum=.17+.62*np.clip(nl*.62+.38,0,1)*(.45+.55*s)*(.35+.65*ao)+.10*np.clip(n[...,1],0,1);lum=(lum-.42)*contrast*1.25+.46
    rim=np.clip(-n[...,0]*.8+n[...,1]*.25,0,1)**2*np.clip(1-n[...,2],0,1)*.30*np.array(RIMK)[np.maximum(m,0)];lum+=rim
    lum+=sh*np.clip(n@half,0,1)**18*.55
    tone=1+lum*6.2+t+bias;tone=np.where(em>0,np.maximum(tone+1.2,3.4),tone);T0=np.clip(np.floor(tone),1,6).astype(int);T0[(sh>0)&(tone>7.2)]=7
    big=1e6;dd=np.where(on,d,big)
    # 윗 모서리 밝힘 / 겹친 뒤쪽 어둡힘
    up=sh2(dd,0,1,big);T0=np.where(on&(up-dd>edge)&(n[...,1]>.15)&(em==0),np.minimum(T0+1,6),T0)
    dn=[sh2(dd,*o,big) for o in((1,0),(-1,0),(0,1),(0,-1))];occ=np.max([dd-x for x in dn],axis=0);T0=np.where(on&(occ>edge)&(occ<big/2)&(em==0),np.maximum(T0-2,1),T0)
    for _ in range(clean): # 외톨이 점 제거
        nb=[(sh2(m,*o,-9),sh2(T0,*o,-9)) for o in((1,0),(-1,0),(0,1),(0,-1))];same=sum(((a==m)&(b==T0)).astype(int) for a,b in nb);cnt=np.zeros((9,H,W),int)
        for a,b in nb:
            for v in range(8): cnt[v]+=((a==m)&(b==v))
        best=cnt.argmax(0);T0=np.where(on&(same==0)&(cnt.max(0)>=2)&(T0<7)&(em==0),best,T0)
        im=sum((a==m).astype(int) for a,b in nb);iso=on&(im==0)
        if iso.any():
            for a,b in nb: ok_=iso&(a>=0);m=np.where(ok_,a,m);T0=np.where(ok_,b,T0);iso=iso&~ok_
    rgb=np.zeros((H,W,4),np.uint8);R=np.array(RAMP);rgb[on,:3]=R[m[on],T0[on]];rgb[on,3]=255
    nm=np.zeros((H,W,4),np.uint8);nm[...,:2]=np.clip(n[...,:2]*127+128,0,255);nm[...,2]=np.where(on,em*255,0);nm[...,3]=255
    if outline:
        o=np.zeros((H,W),bool);src=np.full((H,W),-1)
        for q in((0,-1),(1,0),(-1,0),(0,1)): a=sh2(m,*q,-1);c=~on&(a>=0);src=np.where(c&(src<0),a,src);o|=c
        rgb[o,:3]=R[src[o],0] if lineink is None else lineink;rgb[o,3]=255;nm[o]=(128,128,0,255)
        e=np.array(EMI)[np.maximum(src,0)]>0;eo=o&e;rgb[eo,3]=0
    return rgb,nm
def cam(sc,p,ox,oy,scale=1,yaw=0,pitch=0):
    """월드 점 → 화면 픽셀"""
    x,y,z=p;a,b=math.radians(yaw),math.radians(pitch);u=x*math.cos(a)-z*math.sin(a);v=-x*math.sin(a)*math.sin(b)+y*math.cos(b)-z*math.cos(a)*math.sin(b);return ox+u/scale,oy-v/scale
def stamp(rgb,nm,x,y,rows,key):
    """손도장: 문자 격자를 그대로 찍는다. key: 문자→#색(뒤에 ! 붙이면 발광)"""
    x=int(round(x));y=int(round(y))
    for j,r in enumerate(rows):
        for i,c in enumerate(r):
            if c in ' .': continue
            X,Y=x+i,y+j
            if 0<=X<rgb.shape[1] and 0<=Y<rgb.shape[0] and rgb[Y,X,3]:
                k=key[c];rgb[Y,X,:3]=(h2r(k[:7])*255).astype(int)
                if k.endswith('!'): nm[Y,X,2]=255
class Atlas:
    """잘라서 채워 넣는 시트. meta[name]=[[x,y,w,h,ax,ay],...]"""
    def __init__(s,W=2048): s.W=W;s.fr=[];s.meta={}
    def add(s,name,rgb,nm,ox,oy):
        a=rgb[...,3]>0;ys,xs=np.where(a)
        if len(ys)==0: ys=xs=np.array([0])
        y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;s.fr.append((name,len(s.meta.setdefault(name,[])),rgb[y0:y1,x0:x1],nm[y0:y1,x0:x1],ox-x0,oy-y0));s.meta[name].append(None)
    def save(s,base):
        x=y=h=0;pl=[]
        for f in sorted(s.fr,key=lambda f:-f[2].shape[0]):
            fh,fw=f[2].shape[:2]
            if x+fw+1>s.W: x=0;y+=h+1;h=0
            pl.append((f,x,y));x+=fw+1;h=max(h,fh)
        A=np.zeros((y+h+1,s.W,4),np.uint8);N=np.zeros_like(A)
        for f,x,y in pl:
            fh,fw=f[2].shape[:2];A[y:y+fh,x:x+fw]=f[2];N[y:y+fh,x:x+fw]=f[3];N[y:y+fh,x:x+fw,3]=f[2][...,3];s.meta[f[0]][f[1]]=[int(v) for v in(x,y,fw,fh,round(f[4]),round(f[5]))]
        Image.fromarray(A).save(base+'.png');Image.fromarray(N).save(base+'_n.png');json.dump(s.meta,open(base+'.json','w'),separators=(',',':'));return A.shape
def sheet(fr,z=4,cols=8,bg=(58,62,84)):
    H=max(f.shape[0] for f in fr);W=max(f.shape[1] for f in fr);r=(len(fr)+cols-1)//cols;o=Image.new('RGB',(W*min(cols,len(fr)),H*r),bg)
    for i,f in enumerate(fr): im=Image.fromarray(f);o.paste(im,(i%cols*W,i//cols*H),im)
    return o.resize((o.width*z,o.height*z),0)
