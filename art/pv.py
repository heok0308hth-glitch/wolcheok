import sys;sys.argv=['x']
from props import *
t=[R_(house(),240,120,120,100,18),R_(tuna(),80,130,40,20,20),R_(stall(0),140,90,70,80,16),R_(pojang(),160,100,80,88,16),R_(cat(),50,40,25,32,30),R_(lampost(),60,100,20,90,0),R_(buoy(),60,80,30,70,10),R_(crates(1),90,90,50,80,20),R_(coral('cor1',3),120,80,60,72,0),R_(fan('cor2',4),70,50,35,40,0),R_(lure(0),110,60,55,30,10),R_(spool(),100,90,50,80,0,14),R_(hookb(),80,110,20,20,0),R_(whale(),420,150,190,130,10)]
W=Image.new('RGB',(760,430),(90,110,140));x=y=h=0
for c,n,a,b in t:
    if x+c.shape[1]>760: x=0;y+=h+4;h=0
    i=Image.fromarray(c);W.paste(i,(x,y),i);x+=c.shape[1]+6;h=max(h,c.shape[0])
W.resize((1520,860),0).save('out/z.png')
