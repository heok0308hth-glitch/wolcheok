from fl import *;import time
rr=np.random.RandomState(3)
def cs(k,t): 
    o=[]
    for i in range(16):
        z=rr0[i][1];o.append(col(rr0[i][0],z,rr0[i][2],-2+k*190*(1-.25*(i%4)/3),-2,i*1.7,rr0[i][3]))
    return o
rr0=[(rr.uniform(-1,1)*(60+z*.7),z,rr.uniform(4.5,9)*(1+z/260),rr.uniform(-1.5,1.5)) for z in np.linspace(46,330,16)]
setcl(3)
S=[('a',dict(ro=(0,2.2,0),ta=(0,9,40),fov=1.05,sea=0,ex=[1,70],t=3),cs(.55,0)),('b',dict(ro=(0,2.2,0),ta=(0,26,60),fov=1.15,t=5,sea=0,ex=[1,70],ceilK=.55,ceil=150),cs(1,0)),('c',dict(ro=(0,3,0),ta=(6,60,60),fov=1.25,t=8,ceilK=1,ceil=150,sea=0,ex=[1,70]),cs(1,0)),('d',dict(ro=(0,16,-20),ta=(0,15,60),fov=.95,t=2,sea=0,gK=0),[])]
for n,p,c in S: t=time.time();o=frame(p,c);print(n,round(time.time()-t,2));save(f't_{n}.png',o)
im=[cv2.imread(f't_{n}.png') for n in'abcd'];cv2.imwrite('m.png',np.vstack([np.hstack(im[:2]),np.hstack(im[2:])]))
