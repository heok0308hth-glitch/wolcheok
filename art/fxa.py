"""이펙트 새 판. 물과 먹으로 그린 붓질: 앞날은 희고 두껍게, 꼬리는 결대로 갈라져 흩어진다"""
import sys;sys.argv=['x']
import numpy as np,math,cv2
from px import Atlas
A=Atlas(2048)
def hexc(*c): return np.array([[int(x[i:i+2],16) for i in(1,3,5)] for x in c],np.uint8)
def nm(o,e=255):
    n=np.zeros_like(o);n[...,:2]=128;n[...,2]=e;n[...,3]=255;return n
def noise(sd,gx,gy):
    r=np.random.RandomState(sd).rand(gy,gx).astype(np.float32)
    def f(u,v):
        u=np.mod(u,1)*gx;v=np.mod(v,1)*gy;x0=np.floor(u).astype(int);y0=np.floor(v).astype(int);a=u-x0;b=v-y0;a=a*a*(3-2*a);b=b*b*(3-2*b)
        g=lambda x,y:r[y%gy,x%gx];return (g(x0,y0)*(1-a)+g(x0+1,y0)*a)*(1-b)+(g(x0,y0+1)*(1-a)+g(x0+1,y0+1)*a)*b
    return f
def fbm(sd,x,y,o=4):
    s=0;a=.5;t=0
    for i in range(o): s=s+a*noise(sd+i,32,32)(x*2**i/32,y*2**i/32);t+=a;a*=.5
    return s/t
def grid(S,H=None):
    H=H or S;y,x=np.mgrid[0:H,0:S].astype(np.float32);return x-S/2+.5,y-H/2+.5
def pix(o,x,y,c,r=1):
    h,w=o.shape[:2]
    for j in range(-r+1,r):
        for i in range(-r+1,r):
            X=int(round(x))+i;Y=int(round(y))+j
            if 0<=X<w and 0<=Y<h and (abs(i)+abs(j)<r): o[Y,X]=[*c,255]
def clean(o):
    """혼자 떨어진 점은 지운다"""
    a=(o[...,3]>0).astype(np.uint8);k=cv2.filter2D(a,-1,np.ones((3,3),np.uint8),borderType=cv2.BORDER_CONSTANT);o[(a>0)&(k<=1)]=0;return o
CL={'k':hexc('#0a3848','#12687c','#22a8b0','#6cecd8','#d4fff4','#ffffff'),'a':hexc('#481408','#983c14','#e07824','#ffb84c','#ffeaa8','#ffffff'),'h':hexc('#20284c','#44588c','#7c94cc','#b4ccf4','#e8f2ff','#ffffff'),'r':hexc('#480818','#98142c','#e03048','#ff7860','#ffd0b0','#ffffff'),'g':hexc('#5c2c04','#b06410','#f0a428','#ffd860','#fff4b8','#ffffff')}
N=8
def arc(R,th,a0,a1,col,sq,sd):
    """a0→a1로 쓸고 지나가는 붓. 각도 진행 u, 두께 방향 q(안 0 → 날 1)"""
    S=int(R*2+30);x,y=grid(S);y=y/sq;r=np.hypot(x,y);a=np.degrees(np.arctan2(-y,x));sp=a1-a0;u=((a-a0)/sp)
    per=360/abs(sp);u=np.mod(u+ (per-1)/2,per)-(per-1)/2
    br=noise(sd,3,26);br2=noise(sd+9,9,60);wob=noise(sd+5,14,3);c=CL[col];out=[]
    for i in range(N):
        t=i/(N-1);head=min(1.0,.30+t*3.1);tail=np.clip((t-.10)*1.28,0,1.05)
        w=th*np.clip(np.sin(np.clip(u,0,1)**.72*np.pi),0,1)**.75*(1-.55*t)*(.86+.28*wob(u,.3))
        out_r=R+2.2*np.sin(u*5+sd)-t*2+t*7*(u-.4);q=(r-(out_r-w))/np.maximum(w,.6)
        g=br(u*.9,q*.96)*.62+br2(u*.8+.2,q*.97)*.38
        er=np.clip((t-.16)*1.5,0,1)+np.clip((tail-u)*3.2,0,1)*.9
        on=(q>0)&(q<=1)&(u>=0)&(u<head)&(u>tail-.24-.2*g)&(g>er*.86-.18+(1-q)*.18*t)
        v=q*2.9+(u-.35)*1.7+(g-.5)*2.0-t*2.9+1.35
        lead=(u>head-.05)&(t<.35);v=np.where(lead,5,v);v=np.where((q>.84)&(t<.5),np.maximum(v,4.3),v)
        o=np.zeros((S,S,4),np.uint8);k=np.clip(v,0,5).astype(int);o[on,:3]=c[k[on]];o[on,3]=255;clean(o)
        # 날 끝에서 튀는 물방울
        rr=np.random.RandomState(sd+3)
        for j in range(16):
            uu=rr.uniform(.35,1.02);b=np.radians(a0+sp*uu);t0=uu*.32
            if t<t0 or t>t0+.62: continue
            z=(t-t0)/.62;d=R-2+z*rr.uniform(8,24);tg=np.sign(sp)*z*rr.uniform(4,16);px=np.cos(b)*d-np.sin(b)*tg;py=-(np.sin(b)*d+np.cos(b)*tg)*sq+z*z*7
            pix(o,S/2+px,S/2+py,c[5 if z<.4 else 4 if z<.7 else 3],2 if z<.45 and j%3==0 else 1)
        out.append((o,S//2))
    return out
for c,R,th in(('k',48,25),('a',64,36),('r',54,27),('h',46,20)):
    for n,a0,a1,sq in(('d',122,-72,.84),('u',-82,112,.84),('o',176,-196,.46),('f',168,2,1.0),('v',-52,150,1.0),('c',-6,366,.46)):
        for o,k in arc(R,th,a0,a1,c,sq,sum(map(ord,n+c))): A.add(f'sl_{n}{c}',o,nm(o),k,k)
def lance(L,W,col,sd):
    H=W*2+13;w=L+34;y,x=np.mgrid[0:H,0:w].astype(np.float32);y=y-H//2;u=(x-6)/L;br=noise(sd,5,22);c=CL[col];out=[]
    for i in range(7):
        t=i/6;h=W*np.clip(1-np.abs(u*2-1.36)/1.36,0,1)**.62*(1-t)**.8+.01;q=np.abs(y)/h;g=br(u*.5+t*.3,y/H+.5);on=(q<1)&(u>t*.95-.1*g)&(u<1.0+.18*(t>0))&(g>t*.8-.1)
        v=5.2-q*3.4-t*1.8+(g-.5)*1.6;o=np.zeros((H,w,4),np.uint8);k=np.clip(v,0,5).astype(int);o[on,:3]=c[k[on]];o[on,3]=255
        if 0<t<.8:
            for s in(-1,1):
                for j in range(5):
                    X=6+L*(.5+.13*j)+t*16;Y=H//2+s*(3+W*.6*t+j%2*2);pix(o,X,Y,c[4],1);pix(o,X-1,Y,c[3],1);pix(o,X-2,Y,c[2],1)
        out.append(o)
    return out,H//2
for c in'khr':
    L,k=lance(104,10,c,sum(map(ord,c)));[A.add('th_'+c,o,nm(o),8,k) for o in L]
def spark(R,col,sd,arms,F=7,ring=0):
    """타격: 첫 장은 하얗게 터지고, 길고 짧은 날이 뻗은 뒤 조각으로 흩어진다"""
    S=R*2+9;x,y=grid(S);r=np.hypot(x,y);a=np.arctan2(y,x);rr=np.random.RandomState(sd);c=CL[col];an=[(i/arms*2*np.pi+rr.uniform(-.28,.28),(rr.uniform(.34,.62) if i%2 else rr.uniform(.8,1.0)),rr.uniform(.8,1.3)*(1.0 if i%2 else 1.5)) for i in range(arms)];sh=[(rr.uniform(0,6.28),rr.uniform(.5,1.05),rr.randint(1,3)) for _ in range(arms*2+8)];out=[]
    for i in range(F):
        t=i/(F-1);o=np.zeros((S,S,4),np.uint8);v=np.full((S,S),-1.0)
        if t<.75:
            for b,l,w in an:
                L=R*l*min(1,.55+t*2.4);d=np.abs(np.sin(a-b))*r;f=np.cos(a-b)>0;s=np.clip(r/L,0,1);h=(R*.24*w)*(1-s)**1.05*(1-t*1.2)*np.clip(s*7,.4,1)*np.clip((r/R-t*.95)*6,0,1);m=f&(d<h)&(r<L);v=np.where(m,np.maximum(v,5.3-d/np.maximum(h,.1)*1.7-s*1.4-t*2.2),v)
        core=R*(.40-.62*t);v=np.where(r<core,5,v);v=np.where((r<core+2)&(r>=core)&(core>0),np.maximum(v,3),v)
        if ring and .12<t<.9:
            q=R*(.42+.6*t**.6);w=max(.7,2.6*(1-t));g=noise(sd+2,12,2)(a/6.283+.5,.2);m=(np.abs(r-q)<w)&(g>t*.8);v=np.where(m,np.maximum(v,4.2-t*2.4),v)
        on=v>=0;k=np.clip(v,0,5).astype(int);o[on,:3]=c[k[on]];o[on,3]=255
        if t>.1:
            for b,l,z in sh:
                d=R*l*(1-(1-t)**2.2);X=S/2+math.cos(b)*d;Y=S/2+math.sin(b)*d+t*t*R*.18
                if t<.95: pix(o,X,Y,c[4 if t<.5 else 3 if t<.8 else 2],z if t<.55 else 1)
        out.append(o)
    return out,S//2
for n,R,c,ar in(('hit',30,'k',8),('hitb',48,'a',12),('hitr',31,'r',8)):
    L,k=spark(R,c,sum(map(ord,n))+4,ar);[A.add(n,o,nm(o),k,k) for o in L]
L,k=spark(66,'g',31,14,9,1);[A.add('parry',o,nm(o),k,k) for o in L]
def cross(R,col,sd):
    S=R*2+9;x,y=grid(S);r=np.hypot(x,y);c=CL[col];out=[];br=noise(sd,18,3)
    for i in range(8):
        t=i/7;v=np.full((S,S),-1.0)
        for j,(b,dl) in enumerate(((.62,0),(-.5,.14))):
            z=np.clip((t-dl)/(1-dl),0,1)
            if t<dl: continue
            U=x*math.cos(b)+y*math.sin(b);V=-x*math.sin(b)+y*math.cos(b)+np.sin(U/R*2.2)*3;u=U/(R*(.5+min(.5,z*2.2)));h=R*.2*np.clip(1-u*u,0,1)*(1-z)**1.1;g=br(U/R*.5+.5,.4*j);m=(np.abs(V)<h)&(np.abs(u)<1)&(g>z*.9-.2);v=np.where(m,np.maximum(v,5.6-np.abs(V)/np.maximum(h,.1)*2.4-z*2.2),v)
        o=np.zeros((S,S,4),np.uint8);on=v>=0;k=np.clip(v,0,5).astype(int);o[on,:3]=c[k[on]];o[on,3]=255;rr=np.random.RandomState(sd)
        for j in range(18):
            b=rr.uniform(0,6.28);d=R*(.15+rr.uniform(.4,.95)*(1-(1-t)**2))
            if .1<t<.95: pix(o,S/2+math.cos(b)*d,S/2+math.sin(b)*d+t*t*8,c[4 if t<.55 else 3],2 if j%4==0 and t<.5 else 1)
        out.append(clean(o) if t<.9 else o)
    return out,S//2
L,k=cross(40,'k',5);[A.add('cross',o,nm(o),k,k) for o in L]
def stitch():
    S=57;x,y=grid(S);c=CL['k'];out=[]
    for i in range(6):
        t=i/5;o=np.zeros((S,S,4),np.uint8);L=26*(.5+.5*min(1,t*3));h=2.6*np.clip(1-np.abs(x)/L,0,1)*(1-t)+.4*(t<.8);m=(np.abs(y)<h)&(np.abs(x)<L)&(np.abs(x)>t*24);o[m]=[*c[5],255];r=np.hypot(x*.8,y);q=5+t*13;m=np.abs(r-q)<max(.6,1.8*(1-t));m&=(np.arctan2(y,x)*3+t*5)%2.1<1.6-t;o[m]=[*c[3 if t<.5 else 2],255];out.append(o)
    return out
for o in stitch(): A.add('stitch',o,nm(o),28,28)
def dashb():
    """박차고 나간 자리: 뒤로 눕는 물 왕관"""
    W,H=96,64;y,x=np.mgrid[0:H,0:W].astype(np.float32);y-=H/2-.5;c=CL['k'];rr=np.random.RandomState(12);B=[(s*rr.uniform(.05,1.05),rr.uniform(.55,1),rr.uniform(.8,1.5)) for s in(-1,1) for _ in range(7)]
    for i in range(8):
        t=i/7;e=1-(1-t)**2.2;v=np.full((H,W),-1.0)
        for a,l,w in B:
            L=(26+46*e)*l;x0=W-14-e*20*l;y0=a*e*9;ux=-math.cos(a*.62);uy=math.sin(a*.62);U=(x-x0)*ux+(y-y0)*uy;V=-(x-x0)*uy+(y-y0)*ux+np.sin(U*.09)*a*3;s=U/L;h=3.6*w*np.clip(s*6,0,1)*np.clip(1-s,0,1)**.8*(1-t)**.8;m=(s>t*.55)&(s<1)&(np.abs(V)<h);v=np.where(m,np.maximum(v,5.2-s*2.2-np.abs(V)/np.maximum(h,.1)*1.3-t*1.6),v)
        o=np.zeros((H,W,4),np.uint8);on=v>=0;k=np.clip(v,0,5).astype(int);o[on,:3]=c[k[on]];o[on,3]=255
        for a,l,w in B:
            d=(14+62*e)*l*1.15
            if .15<t<.95: pix(o,W-16-math.cos(a*.7)*d,H/2+math.sin(a*.7)*d+t*t*5,c[4 if t<.6 else 3],2 if w>1.2 and t<.55 else 1)
        yield o
for o in dashb(): A.add('dashb',o,nm(o),82,32)
def puff(R,F,sd,pals,rise,em):
    """연기·불·물보라: 뭉게구름을 구 여러 개로 쌓고, 잡음으로 갉아 내며 식힌다"""
    S=R*2+16;X,Y=np.meshgrid(np.arange(S,dtype=np.float32),np.arange(S,dtype=np.float32));rr=np.random.RandomState(sd);B=[(rr.uniform(0,6.283),rr.uniform(.05,1)**.55,rr.uniform(.30,.58)) for _ in range(20)];out=[]
    for i in range(F):
        t=i/(F-1);H=np.zeros((S,S),np.float32);NX=np.zeros_like(H);NY=np.zeros_like(H);e=1-(1-t)**2.4
        for a,d,z in B:
            cx=S/2+math.cos(a)*d*R*(.34+.52*e);cy=S/2+math.sin(a)*d*R*(.30+.46*e)-rise*e*R*(.5+.5*d);q=R*z*(.62+.62*e-.55*t*t);dx=X-cx;dy=Y-cy;s=q*q-dx*dx-dy*dy;h=np.sqrt(np.maximum(0,s));m=h>H;H=np.where(m,h,H);NX=np.where(m,dx/q,NX);NY=np.where(m,dy/q,NY)
        n=fbm(sd+7,X/R*5+t*2,(Y+t*R*.9)/R*5,4);on=(H>.8)&(n>np.clip((t-.30)*1.12,-1,1)*1.02+.0);l=np.clip(-NY*.62-NX*.38+.42+H/R*.45,0,1.3);p=pals[min(len(pals)-1,int(t*len(pals)))];v=l*(len(p)-1.2)+(n-.5)*2.1;k=np.clip(v,0,len(p)-1).astype(int);o=np.zeros((S,S,4),np.uint8);o[on,:3]=p[k[on]];o[on,3]=255;out.append((clean(o),em[min(len(em)-1,int(t*len(em)))]))
    return out,S//2
FI=[hexc('#ffb038','#ffdc70','#fff6c8','#ffffff','#ffffff'),hexc('#d84c1c','#ff8c2c','#ffc858','#fff0a8','#ffffff'),hexc('#7c1c20','#c83c20','#f47828','#ffbc50','#ffeaa0'),hexc('#3c1c2c','#6c2c30','#b04c30','#e08848','#f4c078'),hexc('#282434','#443c4c','#645868','#8c7c88','#b4a4a8'),hexc('#2c2a3a','#4a4656','#6c6674','#948c98','#bcb4b8')]
L,k=puff(40,11,5,FI,.35,(255,255,235,150,20,0));[A.add('boom',o,nm(o,e),k,k) for o,e in L]
DU=[hexc('#8c7c84','#b4a4a4','#d8ccc4','#f0e8dc','#fffaf0')]
for v in range(1): L,k=puff(13,8,31,DU,.55,(0,));[A.add('dust',o,nm(o,0),k,k) for o,e in L]
def crown(R,F,sd):
    """물보라: 왕관처럼 솟았다가 방울로 떨어진다"""
    S=R*2+22;out=[];c=hexc('#0c4c60','#1c8090','#48c0c0','#a0f0e0','#e8fff8','#ffffff');rr=np.random.RandomState(sd);D=[(rr.uniform(-1,1),rr.uniform(.55,1.1),rr.uniform(.7,1.3)) for _ in range(34)]
    for i in range(F):
        t=i/(F-1);o=np.zeros((S,S,4),np.uint8);b=S*.66
        for dx,vy,z in D:
            x=S/2+dx*R*(.32+.95*t);h=vy*R*1.75*(t*1.9)-R*2.35*(t*1.25)**2*z;y=b-h*.86
            if y>b+4: continue
            L=int(max(2,(1-t)*R*.85*vy))
            for j in range(L):
                w=max(1,round((1-j/L)*(2.6 if t<.5 else 1.6)));yy=int(y+j*1.0);xx=x-dx*j*.45
                if yy>b+3: break
                for q in range(-w//2,w//2+1): pix(o,xx+q,yy,c[5 if j<2 else 4 if q<0 and j<L*.5 else 3 if j<L*.7 else 2],1)
        w=R*(.5+.75*t);m=np.zeros((S,S),bool);X,Y=np.meshgrid(np.arange(S),np.arange(S));e=((X-S/2)/w)**2+((Y-b-1)/(2.6+1.6*t))**2;m=(e<1)&(e>.35+t*.5);o[m&(o[...,3]==0)]=[*c[3 if t<.6 else 2],255];out.append(o)
    return out,S//2,int(S*.66)
L,k,kb=crown(26,10,4);[A.add('splash',o,nm(o,110),k,kb-7) for o in L]
for i in range(8):
    t=i/7;R=7+30*(1-(1-t)**2.2);w=max(.75,5.2*(1-t)**1.4);S=81;x,y=grid(S);r=np.hypot(x,y);a=np.arctan2(y,x);g=noise(3,16,2)(a/6.283+.5,.3);m=(np.abs(r-R)<w*(.6+.8*g))&(g>t*1.02-.35);o=np.zeros((S,S,4),np.uint8);v=np.clip(5-t*2.7-(np.abs(r-R)/w)*1.2,1,5).astype(int);o[m,:3]=CL['k'][v[m]];o[m,3]=255;A.add('ring',o,nm(o),40,40)
print(A.save('../web/assets/fxa'))
