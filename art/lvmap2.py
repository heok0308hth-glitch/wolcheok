import sys;ids=sys.argv[1:]
import levels as L_
import numpy as np
from PIL import Image,ImageDraw
C={'an':(255,220,90),'stall':(255,60,60),'trig':(90,90,200),'arena':(255,0,255),'exit':(0,255,0),'start':(0,255,0),'way':(60,230,120),'pearl':(230,230,255),'crumble':(200,120,60)}
ims=[]
for l in L_.all():
    if l.id not in ids: continue
    d,g=l.done();a=np.zeros((*g.shape,3),np.uint8)+18;a[g==1]=(110,110,130);a[g==2]=(200,160,90)
    for e in l.E:
        y,x=min(g.shape[0]-1,max(0,e['y']//16-1)),min(l.x-1,e['x']//16);a[y,x]=(255,140,40) if e.get('mob') else C.get(e['t'],(90,255,255))
    im=Image.fromarray(np.kron(a,np.ones((4,4,1),np.uint8)));ImageDraw.Draw(im).text((4,2),l.id,fill=(255,255,255));ims.append(np.array(im))
W=max(i.shape[1] for i in ims);o=np.zeros((sum(i.shape[0]+6 for i in ims),W,3),np.uint8);y=0
for i in ims: o[y:y+i.shape[0],:i.shape[1]]=i;y+=i.shape[0]+6
Image.fromarray(o).save('out/lv.png');print(o.shape)
