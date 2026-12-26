import sys;only=sys.argv[1:];sys.argv=['x']
from npc import *
import env
from env import *
CW,CH=720,290;Yc=np.arange(CH)[:,None];Xc=np.arange(CW)[None]
def Lc(): return Ly(CW,CH)
def skyl(st,seed=3): l=Lc();l.c=sky(st,CW,CH,seed,24)[:CH];l.a[:]=255;return l
def sprp(sc,W_,H_,ox,oy,yaw,scale=1,pitch=5): return R_(sc,W_,H_,ox,oy,yaw,pitch,True,scale)
def cityl(ly,y,pal,win,lit,sd,n=14,hmin=26,hmax=96,xs=None):
    r=RS(sd);xs=xs or [i*CW/n+r.randint(-8,8) for i in range(n)]
    for i,x in enumerate(xs): bld(ly,int(x),y,r.randint(34,62),r.randint(hmin,hmax),pal,win,lit,sd+i,4,5,8,10)
def rise():
    A=skyl([(0,'#1a3c58'),(.3,'#35506e'),(.55,'#8a6a80'),(.78,'#e08c7c'),(1,'#ffc890')]);cp=rampn(6,'#4c4a6c','#7c6680','#b8808a','#f0ac94','#ffe0b4')
    for x,y,w,h,s in((160,210,360,60,1),(560,190,420,80,2)): cloud(A,x,y,w,h,cp,s,2,jit=.45)
    B=Lc();r=RS(4);wp=rampn(7,'#0c3450','#14586c','#2c8890','#5cc0b8','#a8ecd8','#f4fff4')
    H0=np.zeros((CH,CW),np.float32)
    for cx,w0,sd in((120,46,1),(310,86,2),(520,60,3),(660,40,4)): # 거꾸로 선 폭포
        t=1-Yc/CH;w=w0*(.42+.9*np.abs(t-.35)**1.3+ (t>.8)*(t-.8)*5);n=(noise(CW,CH,40,sd*7,3,True,sy=120)-.5)*w0*.5;c=cx+np.sin(Yc*.012+sd)*18;H0=np.maximum(H0,np.sqrt(np.maximum(0,(w+n)**2-(Xc-c)**2)))
    ceil_=np.maximum(0,44+noise(CW,CH,90,33)[0][None]*30-Yc);H0=np.maximum(H0,ceil_*1.2);st=(noise(CW,CH,14,8,3,True,sy=110)-.5)*30;B.mass(np.where(H0>2,1,0),H0*.7+st,wp,1,1.2,5,jit=.5,amb=.16)
    for _ in range(420): x=r.randint(CW);y=r.randint(20,260);B.rect(x,y,1,r.randint(2,9),wp[r.randint(4,7)])
    s=Sc();q=P(rot=0,cb=30,cf=20,hr=(3,14,2),hl=(-5,-3,-2),fr=(2,2,-40),fl=(-4,5,-60),lean=-8,ht=-18,wa=0);m=sprp(b4(q,0),110,120,50,96,34);pr2(B,m,338,150);s=Sc();s.grp();s.sph('taew',(0,0,0),7,pat=2,m2=-60,pp=(4,0,.5));s.tor('rope',(0,0,0),7.4,.6);pr2(B,sprp(s,24,24,12,12,20),356,84);B.line(352,90,346,104,cols('#e4cda0')[0])
    C=Lc();cityl(C,CH,('#141226','#1f1a34','#3a2c46'),('#100e20','#ffb464','#ffd890','#ffe9b8'),.34,5,13,20,74);pr2(C,R_(boat(1),160,120,75,96,24,5,True),250,268);pr2(C,R_(boat(0),160,120,75,96,-20,5,True),470,276);ridge2(C,284,10,60,9,P_('#0c0a18','#181428','#2a2038'));gr=sprp(person(P(lean=-10,ht=-24,hr=(2,-9,2),hl=(8,8,-2),fr=(3,0,0),fl=(-3,0,0)),{**WHO['dongji'],'hat':'towel','hc':'blk','prop':None,'coat':'awr','leg':9}),70,80,30,60,30);pr2(C,gr,372,274);return A,B,C
def pr2(ly,t,x,y): c,n,ax,ay=t;ly.put(c,x-ax,y-ay)
def ridge2(ly,base,amp,sc,sd,pal,size=1): n=noise(CW,CH,sc,sd,4)[0]*amp;M=Yc>base-n;ly.mass(np.where(M,1,0),np.where(M,Yc-base+n,0)*.5+noise(CW,CH,26,sd+1)*14,pal,size,1,sd,jit=.6)
def moonf():
    A=skyl([(0,'#04050e'),(.35,'#0a0c1e'),(.56,'#1c1a38'),(.6,'#4c4060'),(1,'#f0e4dc')]);r=RS(1)
    for _ in range(150): A.rect(r.randint(CW),r.randint(150),1,1,cols(['#8c90b8','#d8d8f0','#ffffff'][r.randint(3)])[0])
    n=noise(CW,CH,260,111,3,sy=5);c=cols('#a89cb4','#c8b8c0','#e8dcd0','#fbf4e4','#ffffff');M=Yc>176;q=n+(Yc-176)/114*.22;M2=np.broadcast_to(M,(CH,CW));A.fill(M2,c[2]);A.fill(M2&(q>.62),c[3]);A.fill(M2&(q>.72),c[4]);A.fill(M2&(q<.42),c[1]);A.fill(M2&(q<.33),c[0])
    B=Lc();cx,cy,R=450,150,104;d=np.hypot(Xc-cx,Yc-cy);h=np.sqrt(np.maximum(0,R*R-d*d));vis=(Yc<206+ (noise(CW,CH,50,5)[0][None]*8-4));cr=(noise(CW,CH,46,6,3)-.5)*16
    B.fill((h>2)&vis&(Yc<=150),cols('#c0dcc8')[0]);B.fill((h>2)&vis&(Yc>150),cols('#8c1c24')[0])
    B.mass(np.where((h>2)&vis&(Yc<=150),1,0),h*.9+cr,rampn(7,'#5c7c84','#8cb0ac','#c0dcc8','#ecf8dc','#fffff4'),2,1.1,3,wrap=False,amb=.10,jit=.4);B.mass(np.where((h>2)&vis&(Yc>150),1,0),h*.9,rampn(6,'#4a0c1c','#8c1c24','#d04030','#ff7c50'),2,1.1,4,wrap=False,amb=.10,jit=.35)
    B.rect(cx-104,147,208,5,cols('#1c1424')[0]);m=(d>R)&(Yc>=147)&(Yc<152);B.a[m]=0
    for i in range(44): w=int(4-i*.05);B.rect(cx-w//2+2,46-i,max(2,w),1,cols('#6b4f42')[0]);B.rect(cx-w//2+2,46-i,1,1,cols('#a88462')[0])
    B.rect(cx+2,0,1,8,cols('#ffffff')[0])
    for i,(w,y) in enumerate(((150,205),(190,214),(236,226),(290,242))): [B.rect(cx+int(math.cos(a)*w)-3,y+int(math.sin(a)*w*.055),7,1,c[4 if i%2 else 0]) for a in np.linspace(0,3.14,int(w*.7))]
    rf=B.rgba()[60:206][::-1]; # 물에 비친 그림자
    for y in range(0,74):
        o=int(math.sin(y*.7)*2.4)
        if y%3==2: continue
        row=B.rgba()[205-y];xs=np.nonzero(row[:,3])[0];xs=xs[(xs+o>=0)&(xs+o<CW)]
        yy=208+y
        if yy<CH and len(xs): A.c[yy,xs+o]=(A.c[yy,xs+o]*.52+row[xs,:3]*.48).astype(np.uint8)
    C=Lc();s=Sc();s.grp();s.box('wood',(0,-3,0),(30,3,10),1,pat=2,m2=-60,pp=(8,0,.6));pr2(C,sprp(s,90,40,45,18,20,1,10),170,250);f,_,_=frame(up_()[0][0],None,'knife',yaw=30);C.put(f,170-66,248-96);return A,B,C
def up_(): return base('knife')['up']
def below():
    A=skyl([(0,'#02040a'),(.4,'#061026'),(.8,'#0c2440'),(1,'#123a58')]);env_sh(A,'#5cb0c8',.22,4)
    B=Lc();s=Sc();R=52;s.grp();s.cap('iron',(0,150,0),(0,0,0),8,8,no=.6,nf=.05);s.arc('iron',(R,0,0),R,8,1.571,6,M=Rz(180));s.cone('steel',(R*2,10,0),11,.4,26);s.ply('steel',[(R*2-6,14),(R*2-28,0),(R*2-4,0)],5);pr2(B,sprp(s,240,320,40,190,0,.9,0),300,128)
    C=Lc() # 바늘에 꿰인 도시
    y0=196;cs=[(330+k*17,y0+14+abs(k-5)*-2.4+RS(k).randint(0,10),24-abs(k-5)*2.4,.8) for k in range(11)];h=np.zeros((CH,CW),np.float32)
    for x,y,r_,f in cs: h=np.maximum(h,np.sqrt(np.maximum(0,r_*r_-(Xc-x)**2-((Yc-y)*f)**2)))
    h=h+(noise(CW,CH,14,7)-.5)*12*(h>0);C.mass(np.where((h>2)&(Yc>y0-4),1,0),h,P_('#08101e','#142034','#283a50','#48607a'),1,1.2,7,wrap=False)
    cityl(C,y0,('#0e1830','#1a2844','#34486a'),('#0a1224','#ffb464','#ffe0a0','#8cf0e0'),.5,9,9,16,56,[326+i*17 for i in range(10)]);B2=B.rgba();m=np.zeros((CH,CW),bool);m[150:240,395:425]=1;C.put(np.where(m[...,None],B2,0).astype(np.uint8)[:200],0,0) if 0 else 0
    r=RS(5)
    for i in range(90): x=r.randint(CW);y=r.randint(CH);C.rect(x,y,1,1,cols(['#5cb0c8','#a8f0dc'][r.randint(2)])[0])
    return A,B,C
def env_sh(ly,col,k,sd): 
    r=RS(sd);A=np.zeros((CH,CW))
    for i in range(8): x0=r.rand()*CW;w=r.uniform(16,60);A=np.maximum(A,(abs(Xc-x0-(Yc*.4))<w/2)*(1-Yc/CH)*r.uniform(.5,1))
    A=np.floor(A*5+((Yc+Xc)%2)*.4)/5*k;ly.c=np.clip(ly.c*(1-A[...,None])+h2r(col)*255*A[...,None],0,255).astype(np.uint8)
def fall():
    A=skyl([(0,'#5a8ca0'),(.3,'#8cb8b8'),(.6,'#dcdcc4'),(.85,'#ffe4b0'),(1,'#ffd09c')]);cp=rampn(6,'#6c8c9c','#90acb0','#bccac0','#e8e4cc','#fffbe8')
    for x,y,w,h,s in((140,120,420,90,1),(540,100,480,110,2),(350,60,600,70,3)): cloud(A,x,y,w,h,cp,s,2,jit=.45)
    env_sh(A,'#fff8dc',.45,8);d=np.hypot(Xc-540,Yc-214);A.fill(d<40,cols('#fff8dc')[0]);A.fill((d<40)&(Yc>214),cols('#e8604c')[0])
    B=Lc();B.fill(np.broadcast_to(Yc>214,(CH,CW)),cols('#6cb0b0')[0]);n=noise(CW,CH,160,9,3,sy=4);B.fill((Yc>214)&(n>.55),cols('#a4d8c8')[0]);B.fill((Yc>214)&(n>.66),cols('#fff0c8')[0]);B.fill((Yc>214)&(n<.4),cols('#488c98')[0]);pr2(B,R_(ship(),440,240,210,200,16,5,False),180,232);pr2(B,R_(lighthouse(),60,160,30,150,10,4,False),640,228)
    C=Lc();cityl(C,CH,('#2c4c60','#406478','#6c98a0'),('#243c50','#ffd078','#ffe8a8','#fff8d8'),.4,15,13,30,96);[pr2(C,R_(buoy(),60,80,30,70,10,5,True),x,262) for x in(330,)];ridge2(C,286,8,60,19,P_('#1c3444','#2c4c5c','#44707c'));return A,B,C
def home():
    A=skyl([(0,'#7ca0a8'),(.4,'#a4c0bc'),(.8,'#d4dcc8'),(1,'#e8e4cc')]);ridge2(A,190,80,200,31,P_('#7ca4a4','#94b8ac','#b0ccb8'),2);B=Lc();crin(B,612,272,214,31,rampn(6,'#8a3c24','#c4622c','#ee9a3c','#ffcc68','#fff2b4'),rampn(4,'#2c2c44','#4c4c5c','#847c74','#c4b48c'));gorg(B,560,268,96,6,rampn(6,'#0c3448','#185868','#2c8884','#5cb89c','#b4e8b8'));crin(B,520,270,110,23,rampn(6,'#5c6a7c','#8c98a0','#c4c8b8','#ecead0','#fffef0'),rampn(4,'#2c2c44','#4c4c5c','#847c74','#c4b48c'));ridge2(B,262,18,140,33,P_('#2c5c54','#448468','#6cac7c','#a4d094'))
    pr2(B,R_(laundry(),120,70,60,60,8,3),470,272);C=Lc();hs=Sc();hs=house(110,44,1);pr2(C,R_(hs,400,220,200,190,12,5),130,288)
    m=sprp(person(P(lean=2,ht=-6,hr=(1,-9.6,3),hl=(2,-9.6,-1),fr=(2,0,0),fl=(-2,0,0)),{**WHO['mom'],'prop':None}),110,110,46,84,205);f,_,_=frame(P(lean=2,ht=-6,hr=(2,-9.6,2),hl=(3,-9.6,-1),fr=(2.4,0,0),fl=(-2,0,0),cb=9),None,None,yaw=200);pr2(C,m,330,284);C.put(f,366-66,284-96);ridge2(C,290,6,50,35,P_('#1c3c3c','#2c5c50','#4c8464'));return A,B,C
def puddle():
    A=Lc();r=RS(3);A.a[:]=255;n=noise(CW,CH,20,3,4);g=rampn(6,'#4a3a40','#6c5450','#947464','#b89478');A.c=g[np.clip((n*7).astype(int),0,5)];A.mass(np.ones((CH,CW)),n*30,g,1,1,3,jit=.7)
    B=Lc();n=noise(CW,CH,120,5,3);d=np.hypot((Xc-370)/1.75,(Yc-160)*1.15)+(n-.5)*60;M=d<112;e=(d>=108)&(d<116);sk=sky([(0,'#3c9cc0'),(.5,'#8cd0d0'),(1,'#fff0cc')],CW,CH,4,20)[:CH][::-1];B.c[M]=sk[M];B.a[M]=255;cl=Lc();cloud(cl,300,190,230,44,rampn(5,'#a8d0d4','#dcecdc','#ffffff'),4,2,jit=.4);cloud(cl,500,150,160,30,rampn(5,'#a8d0d4','#dcecdc','#ffffff'),6,2,jit=.4);k=(cl.a>0)&M;B.c[k]=cl.c[k];B.fill(e,cols('#3a2c34')[0]);ln=R_(laundry(),120,70,60,60,0,3,False)[0][::-1];l2=Lc();l2.put(ln,330,96);k=(l2.a>0)&M;B.c[k]=(l2.c[k]*.75+B.c[k]*.25).astype(np.uint8);C=Lc()
    for i in range(60): x=r.randint(CW);y=r.randint(CH); 
    tree_=0
    for i in range(140):
        x=r.randint(CW);y=r.choice([r.randint(0,34),r.randint(262,290)]);h_=r.randint(6,20);b=r.randint(-3,4);[C.rect(x+int(b*(j/h_)**2*3),y+20-j,1,1,cols(['#187068','#34a884','#7cdc9c'][min(2,j*3//h_)])[0]) for j in range(h_)]
    return A,B,C
F_={'rise':rise,'moon':moonf,'below':below,'fall':fall,'home':home,'puddle':puddle};ims=[]
for n,f in F_.items():
    if only and n not in only: continue
    L3=f();o=Image.new('RGB',(CW,CH))
    for i,l in enumerate(L3): Image.fromarray(l.rgba()).quantize(255,method=2,dither=0).save(f'../web/assets/cg_{n}{i}.png');im=l.img();o.paste(im,(0,0),im)
    ims.append(o);print(n,flush=True)
S_=Image.new('RGB',(CW*2,CH*((len(ims)+1)//2)));[S_.paste(o,(i%2*CW,i//2*CH)) for i,o in enumerate(ims)];S_.save('out/cg.png')
