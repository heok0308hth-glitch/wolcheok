from px import *
from props import R_
from PIL import Image
N=108;Y,X=np.mgrid[0:N,0:N].astype(float);D4=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16-.5
def ramp(st,t):
    t=np.clip(t,0,1);c=[np.interp(t,[a for a,_ in st],[int(h[i:i+2],16) for _,h in st]) for i in(1,3,5)];return np.stack(c,-1)
dz=np.tile(D4,(27,27));lv=np.floor(Y/N*16+dz+.5)/16;bg=ramp([(0,'#0e5c70'),(.22,'#2c9c9c'),(.42,'#8cd4b0'),(.60,'#f0ecb0'),(.80,'#ffc468'),(1,'#e88c48')],lv)
z=np.sin(X*.14+np.sin(Y*.22)*1.7)+np.sin(X*.09-Y*.26+np.sin(X*.05)*2.4);m=(abs(z)<.30*np.clip(1-Y/40,0,1)+.02)&(Y<34);bg[m]=bg[m]*.55+np.array([190,250,235])*.45
fg=np.zeros((N,N,4),np.uint8);cx,cy,R=54,56,24
for y in range(N):
    for x in range(N):
        dx,dy=x-cx+.5,y-cy+.5;d=math.hypot(dx,dy)
        if d<R:
            n=np.array([dx,dy,math.sqrt(R*R-d*d)])/R;l=max(0,n@np.array([-.42,-.55,.72]));q=int(np.clip(l*5+D4[y%4,x%4]*.9,0,4));top=['#5c9c98','#8cc4b4','#c4e4cc','#f0f4dc','#fffff0'];red=['#6c1020','#a01c28','#d43430','#f4583c','#ff9468'];c=(red if dy>3 else top)[q]
            if abs(dy-3)<1: c='#3c0c18'
            if d>R-1.2: c='#122430' if dy<=3 else '#380814'
            fg[y,x]=[*(int(c[i:i+2],16) for i in(1,3,5)),255]
for y in range(18,32):
    for x in range(52,57): fg[y,x]=[*((60,30,36) if x in(52,56) else (240,140,60) if (y//4)%2 else (250,240,214)),255]
for y in range(0,18): fg[y,54]=[250,246,224,255]
for x in range(24,85):
    w=round(math.sin(x*.35)*1.2);yy=84+w
    if (x*7)%11<8: fg[yy,x]=[220,255,244,255]
res='../android/app/src/main/res/';b=Image.fromarray(bg.astype(np.uint8)).convert('RGBA');f=Image.fromarray(fg);full=b.copy();full.alpha_composite(f);import os
for n,k in(('mdpi',1),('hdpi',1.5),('xhdpi',2),('xxhdpi',3),('xxxhdpi',4)):
    os.makedirs(res+'mipmap-'+n,exist_ok=True);z_=int(108*k);r=lambda q:q.resize((432,432),0).resize((z_,z_),Image.BOX if k%1==0 else Image.LANCZOS);r(b).convert('RGB').save(res+f'mipmap-{n}/ic_bg.png');r(f).save(res+f'mipmap-{n}/ic_fg.png');full.crop((14,14,94,94)).resize((480,480),0).resize((int(48*k),)*2,Image.LANCZOS).save(res+f'mipmap-{n}/ic_launcher.png')
full.crop((14,14,94,94)).resize((480,480),0).save('../out/icon.png')
