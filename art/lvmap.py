from levels import *
import numpy as np
from PIL import Image
ls=all();ims=[]
C={'an':(255,220,90),'stall':(255,60,60),'trig':(120,120,255),'arena':(255,0,255),'fish':(255,255,0),'exit':(0,255,0),'start':(0,255,0)}
for l in ls:
    d,g=l.done();a=np.zeros((*g.shape,3),np.uint8);a[g==1]=(110,110,130);a[g==2]=(200,160,90);a[g==3]=(230,60,60)
    for e in l.E:
        y,x=min(g.shape[0]-1,max(0,e['y']//16-1)),min(l.x-1,e['x']//16);a[y,x]=(255,140,40) if e.get('mob') else C.get(e['t'],(90,255,255))
    ims.append(np.kron(a,np.ones((3,3,1),np.uint8)))
W=max(i.shape[1] for i in ims);o=np.zeros((sum(i.shape[0]+6 for i in ims[:10]),W,3),np.uint8);y=0
for i in ims[:10]: o[y:y+i.shape[0],:i.shape[1]]=i;y+=i.shape[0]+6
Image.fromarray(o).save('out/lv.png');print(o.shape)
