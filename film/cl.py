import numpy as np,ctypes,math,cv2,time,os
C=ctypes.CDLL('/home/claude/w/film/cloud.so');fp=lambda a:a.ctypes.data_as(ctypes.c_void_p)
def puffs(seed,n=16,amin=-1.6,amax=1.6,tall=1.):
    r=np.random.RandomState(seed);P=[]
    for c in range(n):
        a=r.uniform(amin,amax);d=r.uniform(8,15);big=r.rand()<.42;hh=(r.uniform(2.2,4.2) if big else r.uniform(.6,1.4))*tall*d/12;w=hh*r.uniform(.8,1.5)+.8;cx,cz=math.sin(a)*d,math.cos(a)*d
        for i in range(int(14+hh*9)):
            t=r.rand()**.8;y=.15+hh*t;ww=w*(1.05-.7*t);x=cx+r.normal(0,.45)*ww;z=cz+r.normal(0,.4)*ww;P.append((x,y,z,(.42+.85*(1-t*.6)*r.rand())*(.55+.45*hh/3)))
    return np.array(P,np.float32)
def pano(seed,sun,a0=-1.35,a1=1.35,e1=.86,W=2700,H=860,**k):
    f=f'/tmp/pano_{seed}_{W}_{abs(hash((tuple(sun),a0,a1,e1,tuple(sorted(k.items())))))%10**8}.npy'
    f=f'/tmp/pano_{seed}_{W}_{int(abs(sum(sun))*1000)}_{int(sum(v*97 for v in k.values())*100)}.npy'
    if os.path.exists(f): return np.load(f)
    p=np.ascontiguousarray(puffs(seed,**k));o=np.zeros((H,W,2),np.float32);s=np.array(sun,np.float32);C.bake(fp(p),len(p),fp(s),ctypes.c_float(a0),ctypes.c_float(a1),ctypes.c_float(e1),W,H,fp(o));np.save(f,o);return o
if __name__=='__main__':
    t=time.time();o=pano(3,(.30,.20,1),W=900,H=290);print(time.time()-t,o[...,1].max(),o[...,1].mean());a,l=o[...,0:1],o[...,1:2]
    sky=np.array([.55,.35,.18])[None,None]*np.linspace(1,.0,290)[:,None,None]+np.array([.35,.5,.9])*np.linspace(0,1,290)[:,None,None]
    c=np.clip(l*1.1,0,1.4)*np.array([.55,.80,1.1])+np.array([.42,.27,.2])*.7;x=sky*(1-a)+c*a;cv2.imwrite('m.png',np.clip(x/(1+x*.35),0,1)**(1/2.2)*255)
