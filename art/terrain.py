"""격자 → 지형 그림. 테마마다 재질, 윗면, 소품이 다르다."""
from env import *
from scipy.spatial import cKDTree
TS=16
def hexs(*c): return [h2r(x)*255 for x in c]
SK={
'1a':dict(k='soil',pal=['#141420','#24222e','#40383c','#685444','#98805c'],top='grass',tp=['#1c3c4c','#2c6c70','#5ca488','#b4d88c','#f8f4b4'],edge=2.4),
'1b':dict(k='plate',pal=['#120a18','#26162a','#46263a','#74383e','#b05e46'],top='rust',tp=['#3a1624','#7a3230','#c06038','#f0a058','#ffd890'],edge=0,pw=40,ph=24),
'2a':dict(k='brick',pal=['#0c0a1c','#171432','#28224c','#403868','#645c8c'],top='tile',tp=['#1a2850','#2c5080','#5494b4','#a0dce0','#e8fffa'],edge=0,pw=18,ph=9),
'2b':dict(k='ice',pal=['#1c4468','#2c6088','#4c8cac','#84bccc','#c8ecec'],top='snow',tp=['#74a8c0','#a8d0dc','#d4eef0','#f4fffc','#ffffff'],edge=1.6,pw=34,ph=26),
'3a':dict(k='girder',pal=['#0c1020','#182036','#2c3854','#4c5c78','#8494a4'],top='rail',tp=['#20283c','#4a566c','#8494a4','#d0d8d4','#ffffff'],edge=0,pw=48,ph=48),
'3b':dict(k='cloud',pal=['#c87c8c','#e8a090','#fcc8a0','#fff0cc','#ffffff'],top='deck',tp=['#4c2438','#7c4048','#b87058','#e8a878','#ffe0a8'],edge=3.0),
'4a':dict(k='rock',pal=['#0a2c3c','#124454','#22646c','#448c84','#88bca0'],top='moss',tp=['#0c4c50','#1c7c64','#48b074','#94dc84','#e0f8a8'],edge=2.2,cs=17),
'4b':dict(k='rock',pal=['#04060e','#0a1020','#142038','#243858','#3c5c7c'],top='glow',tp=['#0c2c48','#145c78','#30b4b4','#90ffe4','#f0fff8'],edge=2.4,cs=21),
'5a':dict(k='salt',pal=['#332c50','#5c5478','#8c84a4','#b8b0c0','#e4dcdc'],top='foam',tp=['#544a74','#d8ccd0','#f4ece0','#ffffff','#ffffff'],edge=1.4,pw=44,ph=22),
'5b':dict(k='plank',pal=['#1c0c0c','#38201a','#643c28','#985f3a','#cc945c'],top='brass',tp=['#4a2808','#905818','#d8a038','#ffe898','#fffbe0'],edge=0,pw=74,ph=13)}
def cell(X,Y,cs,sd):
    r=RS(sd);h,w=X.shape;ny,nx=h//cs+3,w//cs+3;gy,gx=np.mgrid[-1:ny-1,-1:nx-1];p=np.stack([(gx+r.uniform(.05,.95,(ny,nx)))*cs,(gy+r.uniform(.1,.9,(ny,nx)))*cs*.8],-1).reshape(-1,2);d,i=cKDTree(p).query(np.stack([X.ravel(),Y.ravel()],1),k=2);return (d[:,1]-d[:,0]).reshape(h,w),i[:,0].reshape(h,w),p
def terrain(G,th,sd=1):
    """G: 0 빈칸 1 벽 → RGBA"""
    S=SK[th];gh,gw=G.shape;W_,H_=gw*TS,gh*TS;sol=np.kron(G==1,np.ones((TS,TS),bool));r=RS(sd);Y,X=np.mgrid[0:H_,0:W_].astype(np.float32);pad=np.pad(sol,24,mode='edge')
    din=nd.distance_transform_edt(pad)[24:-24,24:-24];dout=nd.distance_transform_edt(~pad)[24:-24,24:-24];n1=noise(W_,H_,22,sd+1,3,False)-.5
    sdv=np.where(sol,din,-dout);flat=np.zeros_like(sol)
    # 윗면은 판정과 똑같이 평평하게, 옆/아래만 거칠게
    air_up=np.zeros_like(sol);k=5
    for i in range(1,k+1): air_up[i:]|=~sol[:-i]&sol[i:]
    M=np.where(S['edge']>0,sdv+n1*S['edge']*2.6>0.5,sol);M=(M&sol)|(sol&air_up)
    p=np.array(hexs(*S['pal']));K=S['k'];depth=np.clip(din/46,0,1);t=np.zeros((H_,W_),np.float32)
    gy,gx=np.gradient(nd.gaussian_filter(np.minimum(din,14).astype(np.float32),2));li=np.clip(-(-gx*.45-gy*.9),-1,1)  # 위·왼쪽 밝음
    nn=noise(W_,H_,9,sd+3,2,False)-.5;nb=noise(W_,H_,60,sd+4,3,False)-.5
    if K in('rock','soil'):
        e,ci,_=cell(X,Y,S.get('cs',11),sd);tj=r.rand(ci.max()+1)[ci];gx2=np.gradient(nd.gaussian_filter(np.minimum(e,5),1),axis=0);
        if K=='rock': t=1.9+tj*.9+gx2*2.2-(e<1.4)*1.7+nn*.8
        else: t=1.6+(tj>.72)*1.0+(tj>.9)*.8+nn*2.6+nb*1.5
    elif K in('plate','brick','ice','salt','plank','girder'):
        pw,ph=S['pw'],S['ph'];row=np.floor(Y/ph).astype(int);off=((row%2)*pw/2 if K!='plank' else (row*29)%pw) if K!='girder' else 0;fx=(X+off)%pw;fy=Y%ph;ci=(np.floor((X+off)/pw).astype(int)*7+row*13)%97;tj=r.rand(97)[ci]
        edge=(fx<1)|(fy<1);hi=(fy>=1)&(fy<2)|(fx>=1)&(fx<2);t=1.9+tj*.6+nn*(.5 if K!='plank' else .2)-edge*1.5+hi*.8*(K!='brick')+nb*1.0
        if K=='plate': rv=((fx-4)**2+(fy-4)**2<2.4)|((fx-pw+4)**2+(fy-4)**2<2.4);t+=rv*1.2;rs=noise(W_,H_,34,sd+9,3,False);t+=(rs>.6)*(.9)
        if K=='ice': t+=np.where((fx-fy*.7)%23<3,1.0,0)*(tj>.35)+.3
        if K=='salt': cr=abs(noise(W_,H_,40,sd+8,3,False)-.5)<.012;t+=.9
        if K=='plank': g=noise(W_,H_,90,sd+8,3,False,sy=3);t+=(g-.5)*3.0
        if K=='girder':
            t=.7+nn*.3;d1=abs((fx-fy))<3;d2=abs((fx+fy-pw))<3;fr=(fx<5)|(fy<5);t=np.where(d1|d2,1.8,t);t=np.where(fr,2.5+tj*.3,t);t=np.where((fx==0)|(fy==0),3.6,t);t=np.where((abs(fx-24)<7)&(abs(fy-24)<7),2.4,t);t=np.where((abs(fx-2)<1.2)&((fy%8)<2),3.8,t)
    elif K=='cloud':
        hh=np.minimum(din,26).astype(np.float32)+n1*16;t=np.zeros_like(hh)
    if K!='cloud':
        t+=li*1.5*np.clip(1-din/9,0,1);t-=depth*2.6;t=np.where(din<1.8,np.maximum(t,2.2)+li*.8,t);q=np.clip(np.round(t+((X+Y)%2)*.0),0,4).astype(int);C=p[q]
        dk=np.clip((din-22)/60,0,1);dk=np.round(dk*7+((X.astype(int)+Y.astype(int))%2)*.5)/7*.60;C=C*(1-dk[...,None])+p[0]*.85*dk[...,None]
        if K=='salt': C[cr&(din<60)]=h2r('#d8a038')*255
        if th=='4b': vn_=abs(noise(W_,H_,46,sd+8,3,False)-.5)<.010;C[vn_&(din>4)&(din<40)]=h2r('#30b4b4')*255
        out=np.zeros((H_,W_,4),np.uint8);out[...,:3]=np.clip(C,0,255);out[...,3]=M*255
        ed=M&~nd.binary_erosion(M,border_value=1);out[ed&~air_up,:3]=p[0]*.7
    else:
        l=Ly(W_,H_);l.mass(np.where(M,1,0),hh*1.1,rampn(6,*S['pal']),2,1.0,sd,jit=.4,wrap=False,amb=.15);l.mass(np.where(M&(din<14),1,0),hh*1.1,rampn(6,*S['pal']),1,1.0,sd+1,jit=.4,wrap=False,amb=.22);o=l.a>0;out=np.dstack([l.c,l.a]);w_=np.clip((din-4)/40,0,1);w_=np.round(w_*6+((X.astype(int)+Y.astype(int))%2)*.5)/6*.52;out[...,:3]=(out[...,:3]*(1-w_[...,None])+np.array([112,72,116])*w_[...,None]).astype(np.uint8)
    top(out,G,S,sd);return out
def runs(G):
    gh,gw=G.shape;o=[]
    for y in range(1,gh):
        x=0
        while x<gw:
            if G[y,x]==1 and G[y-1,x]!=1:
                x0=x
                while x<gw and G[y,x]==1 and G[y-1,x]!=1: x+=1
                o.append((x0,x,y))
            else: x+=1
    return o
def top(o,G,S,sd):
    r=RS(sd+77);c=np.array(hexs(*S['tp']));H_,W_=o.shape[:2]
    def px(x,y,q):
        if 0<=x<W_ and 0<=y<H_: o[y,x,:3]=c[q];o[y,x,3]=255
    for x0,x1,y in runs(G):
        X0,X1,Y=x0*TS,x1*TS,y*TS;
        for i in range(4,17): q_=.40+.60*((i-4)/12)**.8;o[Y+i:Y+i+1,X0:X1,:3]=(o[Y+i:Y+i+1,X0:X1,:3]*q_).astype(np.uint8)
        L_=x0>0 and G[y,x0-1]!=1;R=x1<G.shape[1] and G[y,x1]!=1;k=S['top'];n=noise(max(64,X1-X0+8),8,9,sd+x0*3+y,2,False)[0]
        if k in('grass','moss','glow'):
            for x in range(X0,X1):
                d=int(3+n[x-X0]*7);[px(x,Y+i,4 if i==0 else 3 if i==1 else 2 if i<d*.5 else 1 if i<d-1 else 0) for i in range(d)]
            x=X0
            while x<X1: # 풀포기
                if r.rand()<(.46 if k=='grass' else .40):
                    h_=r.randint(2,7 if k=='grass' else 5);b=r.randint(-1,2);q=r.randint(0,3)
                    for i in range(h_): xx=x+int(b*(i/h_)**2*3);px(xx,Y-1-i,min(3,q+(i>h_*.6)));(px(xx+1,Y-1-i,max(0,q-1)) if i<h_*.6 else 0)
                x+=r.randint(1,4)
            if k=='glow':
                for _ in range((X1-X0)//22): xx=r.randint(X0,X1);h_=r.randint(4,10);[px(xx,Y-i,1) for i in range(1,h_)];[px(xx+a,Y-h_-b,4 if a==0 and b==0 else 3) for a,b in((0,0),(1,0),(-1,0),(0,1),(0,-1))]
        elif k=='snow':
            for x in range(X0,X1): u=int(n[x-X0]*4);d=int(4+n[(x-X0)//2]*8);[px(x,Y+i,4 if i<1 else 3 if i<d*.5 else 2 if i<d-1 else 1) for i in range(-min(u,2),d)]
        elif k=='foam':
            for x in range(X0,X1): d=int(4+n[x-X0]*7);[px(x,Y+i,4 if i<2 else 2 if i<d-1 else 0) for i in range(-1 if (x//5)%3 else 0,d)]
        elif k=='rust':
            for x in range(X0,X1): [px(x,Y+i,(4 if i==0 else 3 if i==1 else 2 if i<5 else 0)) for i in range(6)];(px(x,Y+3,4) if x%16==8 else 0);d=int(n[x-X0]*14-4);[px(x,Y+6+i,1) for i in range(d)]
        elif k=='tile':
            for x in range(X0,X1):
                f=(x-X0)%16
                for i in range(7): px(x,Y+i,4 if i==0 and n[x-X0]>.45 else 3 if i==0 else 0 if i==6 or f==0 else 2 if i<3 else 1)
        elif k=='rail':
            for x in range(X0,X1): 
                for i in range(9): px(x,Y+i,4 if i==0 else 3 if i==1 else 1 if i<3 else 0 if i==3 else (2 if i<5 else 1) if (x%14)<9 else 0)
        elif k=='deck':
            for x in range(X0,X1): f=(x-X0)%22;[px(x,Y+i,4 if i==0 else 0 if i==7 or f==0 else 3 if i<2 else 2 if i<5 else 1) for i in range(8)];(px(x,Y+4,0) if f in(3,18) else 0)
        elif k=='brass':
            for x in range(X0,X1): [px(x,Y+i,4 if i==0 and (x//3)%7<3 else 3 if i==0 else 2 if i<3 else 1 if i<5 else 0) for i in range(6)];(px(x,Y+2,4) if x%20==10 else 0)
        for s,x in((L_,X0),(R,X1-1)):
            if s: [px(x,Y+i,0) for i in range(1,6)]
def oneway(th,w=16):
    """한 방향 발판 조각 3개(왼,중,오)"""
    S=SK[th];c=np.array(hexs(*S['tp']));o=np.zeros((14,w*3,4),np.uint8)
    for x in range(w*3):
        e=x<2 or x>=w*3-2
        for i in range(6): q=4 if i==0 else 3 if i==1 else 0 if i==5 else 2 if i<3 else 1;o[i,x]=[*c[0 if e and i else q],255]
        if (x%16) in(0,15): o[1:6,x,:3]=c[0]
        if x in(6,7,w*3-7,w*3-8): o[6:12,x]=[*c[1 if x in(6,w*3-7) else 0],255]
    return o
def spikes(th): # 밟으면 아픈 바닥: 물이 있던 곳은 성게밭, 냉동창고는 떨어져 박힌 고드름, 달 위는 버려진 낚싯바늘 더미
    o=np.zeros((14,16,4),np.uint8);ty={'2':'ice','5':'hook'}.get(th[0],'urch')
    def px(x,y,c):
        if 0<=x<16 and 0<=y<14: o[y,x]=[*c,255]
    if ty=='urch':
        c=hexs('#120a1c','#2c1840','#5a347c','#9464b4','#e8c8f8')
        for (cx,cy,R,L_,sd) in((11,8,3,4,3),(4,9,3,5,1)):
            r=np.random.RandomState(sd)
            for i in range(15):
                a=math.pi*(-.08+1.16*i/14);l=R+L_*(.72+.28*((i*7)%3)/2)
                for d in np.arange(R-1,l,.5):
                    k=(d-R)/(l-R);x=int(round(cx+math.cos(a)*d));y=int(round(cy-math.sin(a)*d));px(x,y,c[4 if k>.8 else 3 if k>.4 else 2])
            for y in range(-R,R+3):
                for x in range(-R-1,R+2):
                    q=(x/(R+1))**2+(y/(R+1.4))**2
                    if q<=1: px(cx+x,cy+y,c[0 if q>.72 else 2 if(x+y<-2) else 1])
            px(cx-1,cy-1,c[3]);px(cx+1,cy+1,c[2])
    elif ty=='ice':
        c=hexs('#2c5c78','#5ca0b8','#a4dce4','#ffffff')
        for x,h_,ln in((2,10,-1),(6,13,1),(10,8,0),(13,11,2)):
            for i in range(h_):
                w=max(0,(1-i/h_)*2.3);xx=x+ln*i/h_*1.6
                for a in range(-int(w),int(w)+1): px(int(round(xx+a)),13-i,c[3] if a==-int(w) and i>2 else c[2] if a<=0 else c[1])
    else:
        c=hexs('#1c1a28','#4c5468','#9ca8b8','#f0f4f0');d=hexs('#d84c30')[0]
        for x,h_,f in((3,12,1),(8,9,-1),(12,13,-1)):
            for i in range(h_): px(x,13-i,c[2 if i%4 else 3]);px(x+1,13-i,c[1])
            for a in np.linspace(0,math.pi,14): px(int(round(x+f*(2.2-2.2*math.cos(a)))),int(round(14-h_-2*math.sin(a))),c[3 if a<1.6 else 2])
            for k in range(3): px(x+f*4,14-h_+k,c[2]);px(x+f*3,15-h_+k-(k>0),c[3] if k==2 else c[1])
            px(x,13,d);px(x+1,12,d)
    return o
SCAT={'1a':[lambda:R_(crates(2),90,90,50,80,20,8),lambda:R_(buoy(),60,80,30,70,10,8),lambda:R_(coral('cor1',3),120,80,60,72,0),lambda:R_(lampost(),60,100,20,90,0),lambda:R_(crates(5),90,90,50,80,-14,8)],'1b':[lambda:R_(crates(3),90,90,50,80,20,8),lambda:R_(lampost('redl'),60,100,20,90,0),lambda:R_(fan('cor2',4),70,50,35,40,0),lambda:R_(spool('verm',10),90,60,45,50,0,14)],
'2a':[lambda:R_(crates(1),90,90,50,80,20,8),lambda:R_(stall(1,3),140,90,70,80,16),lambda:R_(lampost(),60,100,20,90,0),lambda:R_(crates(7),90,90,50,80,-20,8)],'2b':[lambda:R_(crates(8),90,90,50,80,20,8),lambda:R_(crates(9),90,90,50,80,-16,8)],
'3a':[lambda:R_(lampost('redl'),60,100,20,90,0),lambda:R_(crates(6),90,90,50,80,20,8)],'3b':[lambda:R_(buoy(),60,80,30,70,10,8),lambda:R_(crates(4),90,90,50,80,20,8),lambda:R_(lampost(),60,100,20,90,0)],
'4a':[lambda:R_(coral('cor1',3),120,80,60,72,0),lambda:R_(coral('cor2',5),120,80,60,72,0),lambda:R_(fan('cor2',4),70,50,35,40,0),lambda:R_(coral('cor3',7),120,80,60,72,0)],'4b':[lambda:R_(fan('cor3',6),70,50,35,40,0),lambda:R_(coral('cor3',9),120,80,60,72,0),lambda:R_(fan('kelp',8),70,50,35,40,0)],
'5a':[lambda:R_(buoy('awr'),60,80,30,70,14,8),lambda:R_(lure(0),110,60,55,46,10)],'5b':[lambda:R_(lure(1),110,60,55,46,10),lambda:R_(spool('cyan',14),90,70,45,60,0,14),lambda:R_(lure(2),110,60,55,46,-14),lambda:R_(spool('yel',9),90,60,45,50,0,14)]}
def bake(G,th,avoid,sd):
    """소품까지 얹어 한 장으로"""
    t=terrain(G,th,sd);H_,W_=t.shape[:2];l=Ly(W_,H_);r=RS(sd+5);pv=[f() for f in SCAT[th]];last=-999
    for x0,x1,y in sorted(runs(G)):
        x=x0*TS+20
        while x<x1*TS-20:
            x+=r.randint(50,190);c,n,ax,ay=pv[r.randint(len(pv))]
            if x-ax<x0*TS or x-ax+c.shape[1]>x1*TS or y<3 or abs(x-last)<60: continue
            if any(abs(x-a)<c.shape[1]*.5+22 and abs(y*TS-b)<90 for a,b in avoid): continue
            yy=y*TS-ay+1
            if yy<0 or (G[max(0,yy//TS):y,max(0,(x-ax)//TS):(x-ax+c.shape[1])//TS+1]==1).any(): continue
            l.put(c,x-ax,yy);last=x
    o=l.rgba();m=t[...,3]>0
    # 소품이 땅에 닿는 자리의 그늘
    for x0,x1,y in runs(G):
        Y=y*TS
        if Y<3: continue
        b=(o[Y-3:Y,:,3]>0).any(0);b[:x0*TS]=0;b[x1*TS:]=0
        for i in range(7):
            w=nd.binary_dilation(b,iterations=max(1,4-i)) if b.any() else b;t[Y+i,w,:3]=(t[Y+i,w,:3]*(.42+.07*i)).astype(np.uint8)
    o[m]=t[m];return o
if __name__=='__main__':
    G=np.zeros((17,34),int);G[13:,:]=1;G[10:,22:]=1;G[13:15,8:12]=0;G[0:3,14:24]=1;G[12,5:8]=1;ims=[]
    for k in SK:
        im=Image.fromarray(comp([Ly(1,1)] and [],1,1)) if 0 else None;ls=[]
        for i in range(3): a=np.array(Image.open(f'out/bg_{k}{i}.png'));l=Ly(W,H);l.c=a[...,:3];l.a=a[...,3];ls.append(l)
        b=Image.fromarray(comp(ls,544,272,sky(SKY[k],544,272),400,[.1,.4,.8]) if 1 else 0);t=Image.fromarray(bake(G,k,[(100,208)],3));b.paste(t,(0,0),t);sp=Image.fromarray(spikes(k));ow=Image.fromarray(oneway(k));[b.paste(sp,(128+i*16,15*16-14),sp) for i in range(4)];b.paste(ow,(180,140),ow);f=Image.fromarray(frame(run(.05),None,'anchor')[0]);b.paste(f,(90-66+20,192-96),f);ims.append(b)
    S=Image.new('RGB',(1088,272*5));[S.paste(o,(i%2*544,i//2*272)) for i,o in enumerate(ims)];S.save('out/ter.png')
