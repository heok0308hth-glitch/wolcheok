"""장치 전용 도트. 드럼통은 뒷판(입구 안쪽)과 앞판(몸통)으로 나눠 그려, 사람이 그 사이에 정말로 들어간다.
cnb 뒷판  cnf 앞판  cnm 매단 틀과 찌  cnp 발사 연기   0 쉼 · 1-5 눌림 · 6-15 튕겨 되돌아옴"""
import sys;sys.argv=['x']
from terrain import *
import cv2
A=Atlas(1024);V={}
def add(n,o,nm,ax,ay): A.add(n,o,nm,ax,ay);V.setdefault(n,[]).append(o)
W,H,ox,oy=84,92,42,46;PT=24
def barrel(r,h,cap=1):
    """r 반지름 h 반높이. 반환: 색, 법선, 입구 타원(중심 y, 반지름들)"""
    s=Sc();s.grp();s.cyl('drum',(0,0,0),r,h,1.4,pat=1,m2='rust',pp=(24,8,.8),no=.3,nf=.16)
    for y in(-.52,-.02,.5): s.grp();s.tor('drum',(0,h*y,0),r+.3,1.2,M=Rx(90))
    s.grp();s.tor('brass',(0,h,0),r-.4,1.9,M=Rx(90));s.grp();s.cyl('void',(0,h+.5,0),r-2,.6,.1)
    s.grp();s.push(Ry(0)@T(0,-h*.24,r));s.box('yel',(0,0,.2),(6,5,.8),.3);s.ply('ink',[(0,3.6),(3.6,-1.6),(-3.6,-1.6)],.5,p=(0,0,1.1));s.pop()
    s.grp();[s.sph('rust',(math.sin(a)*r,-h*.76,math.cos(a)*r),1.1) for a in(-.9,-.3,.3,.9)]
    g=raw(s,W,H,ox,oy,1,14,PT);c,n=shade(g);t=cam(None,np.array([0,h,0]),ox,oy,1,14,PT);return c,n,float(t[0]),float(t[1]),r-1.4,(r-1.4)*math.sin(math.radians(PT))
K=[(0,0)]+[(x,0) for x in(-.05,-.11,-.16,-.19,-.2)]+[(x,0) for x in(.02,.17,.2,.14,.04,-.06,-.07,-.02,.02,.01)]
for k,_ in K:
    c,n,mx,my,a,b=barrel(18*(1-k*.55),22*(1+k));y,x=np.mgrid[0:H,0:W];e=((x-mx)/(a+2.6))**2+((y-my)/(b+2.4))**2;back=(e<=1.0)&~((y>my)&(((x-mx)/(a-.8))**2+((y-my)/(b-.8))**2>1))
    # 앞쪽 테두리는 앞판, 입구 안쪽과 먼 테두리는 뒷판
    B=c.copy();B[~back]=0;F=c.copy();F[back]=0;add('cnb',B,n,ox,oy);add('cnf',F,n,ox,oy)
# 매단 틀: 두 갈래 쇠팔이 통 허리를 잡고, 위의 찌가 줄에 매달려 있다
for i in range(8):
    j=math.sin(i/8*2*math.pi);s=Sc();s.grp()
    for x in(-1,1): s.cap('iron',(x*23,-46,2),(x*21,-20,2),1.7,1.5);s.cap('iron',(x*21,-20,2),(x*3,-6,0),1.5,1.7);s.grp();s.cyl('brass',(x*21.6,-46,2),3.4,2.2,.4,M=Rz(90));s.grp()
    s.tor('steel',(0,-3,0),3.4,1.1);s.grp();s.push(T(0,0,0)@Rz(j*3));s.ell('mcl',(0,8,0),(9.6,9.6,9.6));s.ell('verm',(0,12.4,0),(10,7.4,10));s.grp();s.tor('ink',(0,8.6,0),9.7,.7,M=Rx(90));s.grp();s.cap('btl',(0,18,0),(0,27,0),1.2,.7);s.pop()
    g=raw(s,74,104,37,34,1,16,10);c,n=shade(g);add('cnm',c,n,37,34+int(round(46*math.cos(math.radians(10)))))
# 발사 연기: 한 방향으로 뿜고 말려 흩어진다 (오른쪽이 앞)
G=[np.array([int(h[i:i+2],16) for i in(1,3,5)],np.uint8) for h in('#3c3450','#6c6484','#a8a0b8','#dcd6e0','#fff4dc','#ffd070')]
rr=np.random.RandomState(6);Q=[(rr.uniform(0,.12),rr.uniform(-.5,.5),rr.uniform(.35,1),rr.uniform(4,9),rr.uniform(-1,1)) for _ in range(46)]
for i in range(18):
    t=i/17;w,h=150,90;f=np.full((h,w),-1.);y,x=np.mgrid[0:h,0:w].astype(np.float32)
    for d,a,v,r,z in Q:
        q=t-d
        if q<0: continue
        D_=92*v*(1-(1-min(1,q*1.15))**2.6);X=22+math.cos(a)*D_;Y=h/2+math.sin(a)*D_*(.8+.5*q)-q*q*16;R=r*(.55+1.5*q**.6)*(1-max(0,q-.45)/.55)**.7
        if R<1: continue
        dd=np.hypot(x-X,y-Y)/R;m=dd<1;val=3.6-dd*1.3+(-(y-Y)/R)*.9-q*2.6+z*.4;f=np.where(m&(val>f),val,f)
    if t<.16: c_=np.hypot((x-26)/(30*(1-t*3)),(y-h/2)/(13*(1-t*3)));f=np.where(c_<1,np.where(c_<.6,4.4,5),f)
    o=np.zeros((h,w,4),np.uint8);on=f>=0;P_=np.array(G);o[on,:3]=P_[np.clip(f,0,5).astype(int)[on]];o[on,3]=255;nn=np.zeros_like(o);nn[...,:2]=128;nn[...,2]=60;nn[...,3]=255;add('cnp',o,nn,22,h//2)
print(A.save('../web/assets/dev'),{k:len(v) for k,v in V.items()})
im=V['cnf'][::2]+V['cnb'][:2]+V['cnm'][:2]+V['cnp'][::3];sheet(im,2,6).save('out/dv.png')
