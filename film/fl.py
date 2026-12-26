import numpy as np,ctypes,math,cv2,os
L=ctypes.CDLL(os.path.dirname(os.path.abspath(__file__))+'/film.so');W,H=1280,592
F=['ro','ta','fov','roll','t','sun','sunc','zen','hor','haze','sea','seaA','ceil','ceilK','ground','gK','deep','shal','fogd','under','mist','nc','foam','puddle','star','moonA','ex'];N=dict(ro=3,ta=3,sun=3,sunc=3,zen=3,hor=3,haze=3,deep=3,shal=3,ex=16)
def h(c,k=1.): v=np.array([int(c[i:i+2],16) for i in(1,3,5)],float)/255;return v**2.2*k
DAY=dict(ro=(0,2,0),ta=(0,3,10),fov=1.0,roll=0,t=0,sun=(.35,.55,1),sunc=h('#ffe2b0',2.2),zen=h('#2f7fc4',1.0),hor=h('#a9dcec',1.05),haze=h('#f3e6c8',1.0),sea=-999,seaA=1,ceil=150,ceilK=0,ground=0,gK=1,deep=h('#063a58'),shal=h('#22b4ae'),fogd=.0019,under=0,mist=0,nc=0,foam=1,puddle=-.35,star=0,moonA=0,ex=[1,60,1,.0]+[0]*12)
def frame(p,cols=(),w=W,hh=H,aa=1,gain=1.0):
    q={**DAY,**p};a=[]
    for k in F: v=np.ravel(q[k]).astype(float);n=N.get(k,1);a+=list(v)+[0]*(n-len(v))
    a=np.array(a,np.float32);c=np.array(cols if len(cols) else [[0]*8],np.float32).ravel();o=np.zeros((hh,w,3),np.float32);L.frame(a.ctypes.data_as(ctypes.c_void_p),c.ctypes.data_as(ctypes.c_void_p),len(cols),w,hh,aa,ctypes.c_float(gain),o.ctypes.data_as(ctypes.c_void_p),None);return o
def col(x,z,r,top,base=-2,ph=0,lean=0,k=1): return [x,z,r,top,base,ph,lean,k]
def tone(o,g=1.0):
    x=o*g*.82;x=np.clip(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0,1);l=x.mean(2,keepdims=True);x=np.clip(l+(x-l)*1.16,0,1)**(1/2.2);return np.clip(x+.09*(x-.5)*(1-np.abs(2*x-1)),0,1)
def bloom(o,k=.5,th=.95):
    s=cv2.resize(o,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA);b=np.maximum(0,s-th);b=cv2.GaussianBlur(b,(0,0),5)*.6+cv2.GaussianBlur(b,(0,0),18)*.6;return o+cv2.resize(b,(o.shape[1],o.shape[0]))*k
def save(f,o,g=1.0): cv2.imwrite(f,(tone(bloom(o),g)[...,::-1]*255).astype(np.uint8))

L.init()
import cl
def setcl(seed,sun,**k):
    global _ct;_ct=np.ascontiguousarray(cl.pano(seed,sun,**k));L.clouds(_ct.ctypes.data_as(ctypes.c_void_p),_ct.shape[1],_ct.shape[0])
