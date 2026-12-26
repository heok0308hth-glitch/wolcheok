from paint import *
from hero import frame,idle,run
W0,H0=1024,270
def tree(ly,x,y,h,seed,pal,trunk,spread=1.0,size=1,clump=1.0,droop=.0):
    """줄기를 가지치기로 뻗고 잎덩이를 얹는다"""
    r=RS(seed);seg=[];tips=[]
    def br(px,py,a,l,w,d):
        n=max(3,int(l/4));
        for i in range(n):
            a+=r.uniform(-.16,.16)+(.02 if a<-math.pi/2 else -.02)*(d>0);nx=px+math.cos(a)*l/n;ny=py+math.sin(a)*l/n+droop*d*.4;seg.append((px,py,nx,ny,w*(1-i/n*.35)));px,py=nx,ny
        if d>=3 or l<9: tips.append((px,py,d));return
        k=2 if d else 3
        for j in range(k): br(px,py,a+(j-(k-1)/2)*r.uniform(.6,.95)*spread+r.uniform(-.2,.2),l*r.uniform(.55,.78),w*.62,d+1)
        if d>=1: tips.append((px,py,d))
    br(x,y,-math.pi/2+r.uniform(-.25,.25),h*.42,h*.075,0)
    cs=[(tx,ty-2,h*r.uniform(.10,.19)*clump,1.25) for tx,ty,d in tips];Hh=blobs(ly.W,ly.H,cs);n_=(noise(ly.W,ly.H,11,seed+1,3)-.5)*h*.14;M=(Hh+n_*(Hh>0))>1.6
    back=Ly(ly.W,ly.H);back.mass(np.where(M,1,0),Hh+n_*1.6,pal,size,1.25,seed,jit=.5,amb=.12,gy=.10)
    # 뒤쪽 잎, 줄기, 앞쪽 잎 순서
    ly.put(back.rgba(),0,0)
    T=Ly(ly.W,ly.H)
    for a,b,c,d,w in seg:
        n=int(max(abs(c-a),abs(d-b)))+1
        for i in range(n+1):
            X=a+(c-a)*i/n;Y=b+(d-b)*i/n;ww=max(1,w)
            for u in range(int(round(ww))):
                q=u/max(1,ww-1) if ww>1.5 else .4;xx=int(X-ww/2+u)%ly.W;yy=int(Y)
                if 0<=yy<ly.H: T.c[yy,xx]=trunk[min(len(trunk)-1,int((1-q)*(len(trunk)-1)+r.uniform(-.3,.6)))];T.a[yy,xx]=255
    ly.put(T.rgba(),0,0)
    fr=(noise(ly.W,ly.H,26,seed+9,2)>.53)&M;F=back.rgba();F[~fr]=0;ly.put(F,0,0);return ly
def pxs(ly,x,y,c,w=1,h=1):
    x=int(round(x));y=int(round(y))
    for j in range(h):
        for i in range(w):
            if 0<=y+j<ly.H: ly.c[y+j,(x+i)%ly.W]=c;ly.a[y+j,(x+i)%ly.W]=255
def crin(ly,x,y,h,seed,pal,stk,arms=17,sp=1.0):
    """바다나리: 마디진 자루 위로 깃털 팔을 펼친다. 뒤 팔 → 자루 → 앞 팔"""
    r=RS(seed);ln_=r.uniform(-.13,.13);n=int(h*.60);px=x;S_=[]
    for i in range(n):
        t=i/n;px=x+math.sin(t*2.2+seed)*h*.05+ln_*h*t*.8;S_.append((px,y-i))
    cx,cy=S_[-1];R=h*.50*sp;L_=[]
    for k in range(arms): L_.append(((k+.5)/arms*math.pi*1.24-math.pi*.12+r.uniform(-.06,.06),r.uniform(.78,1.08),r.rand()))
    L_.sort(key=lambda a:a[2])
    def arm(a,l,dp):
        ang=-a;m=int(R*l);cv=(1 if math.cos(a)>0 else -1)*(.55+.5*abs(math.cos(a)));pt=[];X,Y=cx,cy
        for i in range(m): t=i/m;A=ang+cv*t*t*1.5;X+=math.cos(A);Y+=math.sin(A)*.95;pt.append((X,Y,A,math.sin(min(1,t*1.12)*math.pi)**.55*h*.074))
        def rib(i,sd,q,ex=0,st=1):
            X,Y,A,pl=pt[i];nx,ny=-math.sin(A)*sd,math.cos(A)*sd
            for j in range(int(pl+ex)): s=j/max(pl,1);pxs(ly,X+nx*j+math.cos(A)*j*.6,Y+ny*j+math.sin(A)*j*.6+s*s*2,pal[max(0,min(len(pal)-1,int(q)))],st,1)
        for i in range(m): # 깃의 면을 먼저 덩어리로
            for sd in(-1,1): rib(i,sd,dp-.2+(1.1 if math.cos(pt[i][2])*sd<0 else 0),0,2)
        for i in range(0,m,4): # 깃가지는 결로만
            for sd in(-1,1): up=math.cos(pt[i][2])*sd<0;rib(i,sd,dp+(2.1 if up else .9),1.6 if i%8==0 else .6)
        for i in range(2,m,4):
            for sd in(-1,1):
                X,Y,A,pl=pt[i];nx,ny=-math.sin(A)*sd,math.cos(A)*sd
                for j in range(int(pl*.6),int(pl)): pxs(ly,X+nx*j+math.cos(A)*j*.6,Y+ny*j+math.sin(A)*j*.6,pal[max(0,int(dp-1))])
        for i in range(m): X,Y,A,pl=pt[i];pxs(ly,X,Y,pal[min(len(pal)-1,int(dp+2.4))],2 if i<m*.7 else 1,1);pxs(ly,X,Y+1,pal[max(0,int(dp-.6))],2 if i<m*.6 else 1,1)
        X,Y=pt[-1][:2]
        pxs(ly,X-1,Y-1,pal[-1],2,2)
    k=len(L_)//2
    for a in L_[:k]: arm(a[0],a[1],1+a[2]*1.2)
    for i,(sx,sy) in enumerate(S_):
        w=max(2,int(h*.038*(1.25-.6*i/n)));b=i%7==0
        for u in range(w+(2 if b else 0)): pxs(ly,sx-w/2-(1 if b else 0)+u,sy,stk[min(len(stk)-1,max(0,int((1-u/max(1,w))*(len(stk)-1)+(.6 if b else 0))))])
        if i%22==12 and i<n*.8:
            for sd in(-1,1):
                for j in range(int(h*.07)): pxs(ly,sx+sd*j,sy+j*j*.05,stk[1+(sd<0)])
    for v in range(-6,7):
        hw=int(math.sqrt(max(0,49-v*v))*h/170);[pxs(ly,cx-hw+u,cy+v*h/170,stk[min(len(stk)-1,int((1-u/max(1,2*hw))*3+.4))]) for u in range(2*hw+1)]
    for a in L_[k:]: arm(a[0],a[1],2.2+a[2]*1.4)
    return ly
def gorg(ly,x,y,h,seed,pal,wd=.8):
    """부채산호: 한 평면으로 그물처럼 갈라진다"""
    r=RS(seed)
    def br(px,py,a,l,w,d):
        m=max(2,int(l))
        for i in range(m):
            a+=r.uniform(-.09,.09);px+=math.cos(a);py+=math.sin(a);e=math.hypot((px-x)/(h*wd*.62),(py-(y-h*.56))/(h*.52))
            if e>1: return
            t=len(pal)-1-min(len(pal)-1,int(d*.55+(1-(y-py)/h)*2.2));pxs(ly,px,py,pal[max(0,t)],max(1,int(w)),max(1,int(w)));(pxs(ly,px,py-1,pal[min(len(pal)-1,t+1)]) if w>1.6 or r.rand()<.3 else 0)
        if d<8:
            for sd in(-1,1): br(px,py,a+sd*r.uniform(.22,.55),l*r.uniform(.74,.95),w*.74,d+1)
    for q in(-.55,-.18,.18,.55): br(x,y,-math.pi/2+q,h*.17,h*.045,0)
    return ly
def tube(ly,x,y,h,seed,pal,n=5):
    """관해면"""
    r=RS(seed);T_=sorted([(x+(i-(n-1)/2)*h*.15+r.uniform(-3,3),h*r.uniform(.5,1),h*r.uniform(.055,.085)) for i in range(n)],key=lambda t:-t[1])
    for tx,th,tw_ in T_:
        for j in range(int(th)):
            t=j/th;w=tw_*(.75+.45*t+.06*math.sin(j*.5+seed));xx=tx+math.sin(t*2+tx)*h*.03
            for u in range(-int(w),int(w)+1): q=1-(u/w+1)/2;pxs(ly,xx+u,y-j,pal[int(min(len(pal)-2,q*(len(pal)-1)*.9+(j%9<2)*.6))])
        xx=tx+math.sin(2+tx)*h*.03;w=tw_*1.22
        for v in range(-3,4):
            hw=int(w*math.sqrt(max(0,1-(v/3.4)**2)));[pxs(ly,xx+u,y-th+v,pal[-1] if abs(v)>1 or abs(u)>hw-2 else pal[0]) for u in range(-hw,hw+1)]
    return ly
def hazepal(p,c,k): c=h2r(c)*255;return np.clip(p*(1-k)+c*k,0,255).astype(np.uint8)
def sky(stops,W=640,H=270,seed=3,band=22):
    k=[ok(h2r(c)) for _,c in stops];p=[a*H for a,_ in stops];B=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16-.47;y=np.arange(H)[:,None]+B[np.arange(H)[:,None]%4,np.arange(W)%4]*H/band*1.0+(noise(W,H,120,seed,2)-.5)*26;y=np.round(y*band/H)*H/band
    o=np.zeros((H,W,3));L_=[np.interp(y,p,[q[j] for q in k]) for j in range(3)];lab=np.stack(L_,0).reshape(3,-1);return np.round(unok(lab)*255).T.reshape(H,W,3).astype(np.uint8)
def boat(kind=0,seed=0):
    """갯벌에 얹힌 어선"""
    s=Sc();c=['hullr','hullb','green'][kind%3];s.grp()
    s.ply(c,[(-60,14),(-56,-2),(-44,-13),(34,-13),(56,2),(70,20),(40,14),(0,11)],17,r=5,bul=3);s.ply('hullw',[(-61,17),(-60,11),(0,9),(40,12),(69,19),(71,23),(40,17),(0,14)],18.5,r=1.5,bul=3)
    s.grp();s.box('hullw',(-26,27,0),(19,14,12),2);s.grp();s.box('glass',(-20,31,1),(14,4.5,12.2),.6);s.box('hullw',(-26,43,0),(22,2,14),1);s.grp()
    s.cap('conc',(-30,44,0),(-31,84,0),1.6,1.0);s.cap('conc',(-31,78,0),(26,58,0),1.1,.8);s.cap('conc',(30,14,0),(34,66,0),1.4,1.0);s.cap('rope',(-31,83,0),(66,24,0),.5);s.cap('rope',(-31,83,0),(-60,18,0),.5);s.cap('conc',(-36,66,0),(-25,66,0),.9)
    for i,x in enumerate((-50,-6,8,22)): s.grp();s.tor('ink' if i%2 else 'orange',(x,3,19),5,1.8)
    s.grp();s.rope('rope',(6,14,4),(6,24,4),7,5,amp=1,tw=1.1,nn=3);s.box('wood',(22,18,-4),(6,5,6),.8,pat=1,m2=-1,pp=(3,0,.2));return s
def lighthouse():
    s=Sc();s.grp();s.cone('hullw',(0,50,0),15,9.5,50,pat=1,m2='hullr',pp=(50,10,.0));s.grp();s.cyl('conc',(0,102,0),14,2,.6);s.tor('conc',(0,108,0),13,.8,M=Rx(90));s.grp();s.cyl('glass',(0,111,0),7.5,8,.6);s.grp();s.cone('hullr',(0,124,0),10,1.5,5);s.cap('conc',(0,128,0),(0,138,0),.8);s.box('ink',(9,16,8),(3,7,3),.5,M=Ry(45));return s
def crane():
    s=Sc();s.grp()
    for z in(-22,22):
        for x in(-34,34): s.box('orange',(x,60,z),(4,60,3),.6)
        s.box('orange',(0,70,z),(34,3,2.4),.5);s.cap('orange',(-34,20,z),(34,70,z),2);s.cap('orange',(34,20,z),(-34,70,z),2);s.box('orange',(0,16,z),(38,4,3),.5)
    s.box('orange',(20,124,0),(120,5,7),.8);s.box('orange',(20,124,24),(120,1.6,1.6),.4);s.cap('orange',(0,176,0),(130,130,0),1.6);s.cap('orange',(0,176,0),(-96,130,0),1.6);s.cap('orange',(-12,126,0),(0,178,0),3);s.cap('orange',(14,126,0),(0,178,0),3);s.grp();s.box('hullw',(30,111,0),(13,9,10),1.2);s.box('glass',(35,109,3),(9,4.6,8),.5);s.cap('ink',(90,120,0),(90,62,0),.7);s.grp();s.arc('iron',(90,56,0),6,2,2.3,M=Rz(200));return s
def ship():
    """누워 버린 화물선"""
    s=Sc();s.grp();s.ply('hullr',[(-190,26),(-184,-8),(-168,-30),(150,-30),(176,-6),(206,44),(150,30)],40,r=6,bul=6);s.ply('hullb',[(-192,34),(-186,-6),(-160,2),(164,2),(181,2),(209,50),(150,36)],41.5,r=3,bul=6);s.grp()
    s.box('hullw',(-140,64,0),(30,34,30),2,pat=5,m2='hullb',pp=(9,14,.35));s.box('hullw',(-140,100,0),(34,4,33),1.5);s.box('glass',(-134,92,4),(26,4,27),.6);s.cyl('orange',(-158,116,0),9,16,1,pat=1,m2='hullw',pp=(30,4,.4));s.cap('conc',(-130,100,0),(-130,148,0),2,1)
    r=RS(4);cc=['hullr','tarp','green','orange','hullw','hullb']
    for i in range(8):
        for j in range(r.randint(1,4)): s.grp();s.box(cc[r.randint(6)],(-84+i*29,46+j*19,6),(13.6,9,26),.8,pat=2,m2=-1,pp=(4,0,.1))
    return s
def ch1():
    r=RS(1);S=sky([(0,'#2f8f9c'),(.10,'#57b6b0'),(.22,'#9ed6c0'),(.42,'#f3ddbe'),(.62,'#fbc7ac'),(.85,'#f2a79c'),(1,'#d98a92')])
    A=Ly(W0,H0);cp=rampn(6,'#e8a9a0','#f7c9b0','#fde3c4','#fff6e0')
    for x,y,w,h,sd in((140,170,300,70,1),(520,150,360,95,2),(880,178,300,66,3)): cloud(A,x,y,w,h,cp,sd,2,jit=.5)
    hp=rampn(5,'#c98693','#dc9d9c','#eab6a8');n=noise(W0,H0,300,7,4)[0]*70;yy=np.arange(H0)[:,None];M=yy>205-n;A.mass(np.where(M,1,0),np.where(M,yy-205+n,0)*.6+noise(W0,H0,40,8)*18,hp,2,1,3,jit=.6)
    B=Ly(W0,H0);hz='#dba0a0'
    n=noise(W0,H0,240,17,4)[0]*52;M=yy>226-n;bp=rampn(5,'#8f5d78','#a97284','#c58c92');B.mass(np.where(M,1,0),np.where(M,yy-226+n,0)*.6+noise(W0,H0,34,18)*16,bp,2,1,4,jit=.6)
    im,_=prop(ship(),440,240,210,180,1,16,6,False,contrast=.85);L_=Ly(440,240);L_.put(im,0,0);L_.haze('#d8a0a4',.50,60,.72);B.put(np.rot90(L_.rgba(),0),90,58)
    im,_=prop(lighthouse(),60,160,30,150,1,10,4,False);L_=Ly(60,160);L_.put(im,0,0);L_.haze(hz,.5,40,.7);B.put(L_.rgba(),760,54)
    im,_=prop(crane(),330,220,150,205,1,28,5,False);L_=Ly(330,220);L_.put(im,0,0);L_.haze(hz,.45,40,.72);B.put(L_.rgba(),560,40)
    M=yy>240-noise(W0,H0,160,27,4)[0]*34;B.mass(np.where(M,1,0),noise(W0,H0,30,28)*18,rampn(4,'#a5727f','#c08a8c','#d6a196'),2,1,5,jit=.6)
    C=Ly(W0,H0);tp=rampn(6,'#8c2f5c','#c2487a','#e96f93','#ff9fb0','#ffd0cc');tk=rampn(4,'#3a1a34','#5a2a42','#84465a','#a9666c')
    for x,h,sd in((120,150,11),(300,120,23),(610,168,31),(900,140,47)): tree(C,x,262,h,sd,hazepal(tp,'#f2b6a8',.12),hazepal(tk,'#c88a90',.18),size=1)
    im,_=prop(boat(1),160,120,75,96,1,20,6,False);L_=Ly(160,120);L_.put(im,0,0);L_.haze('#c98f96',.22);C.put(L_.rgba(),700,152)
    im,_=prop(boat(0),160,120,75,96,1,-24,6,False);L_=Ly(160,120);L_.put(im,0,0);L_.haze('#c98f96',.22);C.put(np.rot90(L_.rgba(),0),420,154)
    M=yy>246-noise(W0,H0,120,37,4)[0]*22;C.mass(np.where(M,1,0),noise(W0,H0,20,38)*14,rampn(5,'#6d4059','#8a5468','#a86f76','#c79082'),1,1,6,jit=.7)
    return S,[A,B,C]
if 0: pass
if __name__=='__main__':
    import time;t=time.time();S,L_=ch1();print(time.time()-t);o=comp(L_,560,270,S,0,[.1,.3,.6]);o2=comp(L_,560,270,S,700,[.2,.5,.8])
    for k,q in((0,o),(1,o2)):
        f,_,_=frame([idle(0),run(.1)][k],None,'knife');im=Image.fromarray(q);h=Image.fromarray(f);im.paste(h,(150,250-84),h);im.resize((1120,540),0).save(f'out/env1_{k}.png')
