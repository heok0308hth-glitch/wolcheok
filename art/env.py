from props import *
W,H=1024,300
Yg=np.arange(H)[:,None]
def L(): return Ly(W,H)
def ridge(ly,base,amp,sc,sd,pal,size=2,jit=.6,sub=34):
    n=noise(W,H,sc,sd,4)[0]*amp;M=Yg>base-n;ly.mass(np.where(M,1,0),np.where(M,Yg-base+n,0)*.5+noise(W,H,sub,sd+1)*16,pal,size,1,sd,jit=jit);return ly
def pr(ly,t,x,y,hz=None,k=0,k1=None,flip=False):
    """소품을 바닥점 기준으로 놓는다"""
    c,n,ax,ay=t;l=Ly(c.shape[1],c.shape[0]);l.c=c[...,:3].copy();l.a=c[...,3].copy()
    if flip: l.c=l.c[:,::-1];l.a=l.a[:,::-1];ax=c.shape[1]-ax
    if hz: l.haze(hz,k,0,k1 if k1 is not None else k)
    ly.put(l.rgba(),x-ax,y-ay,True);return ly
def bld(ly,x,y,w,h,pal,win,lit,sd,ww=5,wh=6,gx=9,gy=12,out=0):
    """건물: 옆면/정면 두 톤, 창, 옥상 물탱크"""
    r=RS(sd);p=cols(*pal);s=int(w*.22);ly.rect(x,y-h,w-s,h,p[1]);ly.rect(x+w-s,y-h,s,h,p[0]);ly.rect(x-1,y-h,w+2,3,p[2]);wc=cols(*win)
    for yy in range(int(y-h+9),int(y-4),gy):
        if r.rand()<.12: ly.rect(x+2,yy+wh+2,w-s-4,1,p[0])
        for xx in range(int(x+5),int(x+w-s-ww-1),gx):
            on=r.rand()<lit;ly.rect(xx,yy,ww,wh,wc[r.randint(1,len(wc))] if on else wc[0]);
            if on: ly.rect(xx,yy+wh//2,ww,1,p[1])
            elif r.rand()<.2: ly.rect(xx-1,yy+wh,ww+2,2,p[2])
    for _ in range(3): xx=x+r.randint(2,max(3,w-14));hh=r.randint(4,14);ly.rect(xx,y-h-hh,r.randint(4,11),hh,p[r.randint(0,2)])
    xx=x+r.randint(4,max(5,w-6));ly.rect(xx,y-h-24,1,24,p[0]);ly.rect(xx-3,y-h-20,7,1,p[0]);return ly
def sign(ly,x,y,s,vert,c,bg,sz=12,font='g11',fr=None):
    n=len(s);w,h=((sz+7,n*(sz+1)+7) if vert else (n*sz+10,sz+7));ly.rect(x-1,y-1,w+2,h+2,cols(bg)[0]//2);ly.rect(x,y,w,h,cols(bg)[0]);f=cols(fr or c)[0];ly.rect(x,y,w,1,f);ly.rect(x,y+h-1,w,1,f);ly.rect(x,y,1,h,f);ly.rect(x+w-1,y,1,h,f);text(ly,s,x+(2 if vert else 4),y+1,cols(c)[0],font,sz,vert)
def wire(ly,x0,y0,x1,y1,sag,c,bulb=None,n=6):
    k=int(abs(x1-x0))
    for i in range(k+1):
        t=i/k;x=int(x0+(x1-x0)*t)%W;y=int(y0+(y1-y0)*t+sag*4*t*(1-t));
        if 0<=y<H: ly.c[y,x]=c;ly.a[y,x]=255
    if bulb is not None:
        for i in range(1,n): t=i/n;x=int(x0+(x1-x0)*t)%W;y=int(y0+(y1-y0)*t+sag*4*t*(1-t));ly.rect(x-1,y+1,3,4,cols(bulb)[0]);ly.rect(x,y+2,1,1,cols('#fffbe0')[0])
def shafts(ly,col,k,sd,n=7,ang=.5):
    r=RS(sd);X=np.arange(W)[None]
    A=np.zeros((H,W))
    for i in range(n): x0=r.rand()*W;w=r.uniform(14,60);u=((X-x0-(H-Yg)*ang*-1)+W/2)%W-W/2;A=np.maximum(A,(abs(u)<w/2)*(1-Yg/H)*r.uniform(.5,1))
    A=np.floor(A*5+((Yg+X)%2)*.4)/5*k;ly.c=np.clip(ly.c*(1-A[...,None])+h2r(col)*255*A[...,None],0,255).astype(np.uint8);return ly
P_=lambda *c:rampn(5,*c)
BG={}
def bg11():
    A=L();cp=rampn(6,'#a8c0a8','#d0d8b0','#f4ecc0','#fffbe4')
    for x,y,w,h,sd in((140,190,300,74,1),(540,176,380,100,2),(890,200,300,66,3)): cloud(A,x,y,w,h,cp,sd,2,jit=.5)
    ridge(A,232,70,300,7,P_('#98a898','#bcbc98','#e0d0a0'))
    B=L();ridge(B,252,50,240,17,P_('#5c7480','#80908c','#b0ac8c'));pr(B,R_(ship(),440,240,210,200,16,6,False),310,258,'#d4c8a0',.42,.68);pr(B,R_(lighthouse(),60,160,30,150,10,4,False),800,250,'#d4c8a0',.42,.66);pr(B,R_(crane(),330,220,150,205,28,5,False),650,268,'#d4c8a0',.36,.66);ridge(B,272,32,160,27,rampn(4,'#788480','#a0a084','#c8b888'),2)
    fp=hazepal(rampn(6,'#7a4a3c','#a8683c','#d89a48','#f4cc74','#fff0b8'),'#e8c898',.42);fk=hazepal(rampn(4,'#4c4a5c','#6c6a74','#98948c','#c8bca0'),'#e0c8a4',.42)
    for x,h,sd in((230,110,71),(520,130,72),(720,100,73),(980,124,74)): crin(B,x,282,h,sd,fp,fk,15)
    gp=hazepal(rampn(6,'#1c4c5c','#2c7078','#4c9c94','#88c8ac','#d0ecc4'),'#d8d0a8',.36)
    for x,h,sd in((60,84,1),(400,70,2),(860,90,3)): gorg(B,x,284,h,sd,gp)
    C=L();tp=rampn(6,'#8a3c24','#c4622c','#ee9a3c','#ffcc68','#fff2b4');tk=rampn(4,'#2c2c44','#4c4c5c','#847c74','#c4b48c');iv=rampn(6,'#5c6a7c','#8c98a0','#c4c8b8','#ecead0','#fffef0');gp=rampn(6,'#0c3448','#185868','#2c8884','#5cb89c','#b4e8b8')
    for x,h,sd,p in((120,176,11,tp),(330,130,23,iv),(610,196,31,tp),(930,160,47,iv)): crin(C,x,296,h,sd,p,tk)
    for x,h,sd in((225,92,5),(500,120,6),(800,86,8)): gorg(C,x,296,h,sd,gp)
    for x,h,sd in((420,66,3),(700,80,4),(1000,60,9)): tube(C,x,296,h,sd,rampn(5,'#3c2c54','#64508c','#9c88b4','#d8c8d4'))
    pr(C,R_(boat(1),160,120,75,96,20,6,False),760,280,'#c8b890',.2);pr(C,R_(boat(0),160,120,75,96,-24,6,False),470,282,'#c8b890',.2);ridge(C,284,20,120,37,P_('#4c4a50','#746858','#a08c60','#ccb478'),1,.6);return [A,B,C]
def bg12():
    A=L();cp=rampn(6,'#4a3a6a','#8a4f78','#d0707a','#ffac7c','#ffe0a4')
    for x,y,w,h,sd in((200,210,420,70,5),(700,190,460,90,6)): cloud(A,x,y,w,h,cp,sd,2,jit=.5)
    pr(A,R_(ship(),440,240,210,200,-18,6,False),560,276,'#8a5a80',.62,.8);pr(A,R_(ship(),440,240,210,200,24,3,False),110,284,'#8a5a80',.6,.8,True)
    B=L();ribs=Sc()
    for i in range(9): x=-160+i*40;ribs.grp();ribs.arc('rust',(x,30,0),64-abs(i-4)*3,3.4,2.0,2.0,M=Ry(70)@Rz(180))
    ribs.grp();ribs.cap('rust',(-190,-34,0),(190,-34,0),6);pr(B,R_(ribs,420,170,210,120,0,8,False),300,290,'#6a3c60',.34,.5);pr(B,R_(boat(2),160,120,75,96,30,6,False),760,270,'#6a3c60',.36);pr(B,R_(crane(),330,220,150,205,-30,5,False),820,292,'#6a3c60',.42,.6);ridge(B,278,34,200,61,P_('#3c2448','#5a3458','#84505f'))
    C=L();hp=cols('#24142e','#38203a','#5a3044','#84484c','#c87a58')
    for x0,w in((0,300),(520,360)): # 선체 벽
        ly=C;r=RS(x0+3)
        for yy in range(90,300):
            sl=int((300-yy)*.22);ly.rect(x0+sl,yy,w-sl*2+20,1,hp[1 if (yy//26)%2 else 2] if yy>120 else hp[1])
        for k in range(26): xx=x0+60+r.randint(w-100);yy=100+r.randint(190);ly.rect(xx,yy,r.randint(10,40),1,hp[0]);
        for k in range(5):
            xx=x0+76+k*42;yy=150
            for dy in range(-9,10):
                hw=int(math.sqrt(81-dy*dy));ly.rect(xx-hw,yy+dy,2*hw+1,1,hp[4] if abs(dy)<9 else hp[3])
                if abs(dy)<7: hw=int(math.sqrt(49-dy*dy));ly.rect(xx-hw,yy+dy,2*hw+1,1,cols('#ffcf74' if k%2 else '#1a1028')[0])
        n=noise(W,H,30,x0+7,3)>.62;m=(C.a>0)&n&(np.arange(W)[None]>x0)&(np.arange(W)[None]<x0+w);C.c[m]=np.clip(C.c[m]*.8+np.array([70,24,8])*.5,0,255)
    for x in(340,420,470,900,980): 
        for yy in range(0,RS(x).randint(90,190)): C.rect(x+(yy//4)%2,yy,3 if yy%8<5 else 2,1,hp[2 if yy%8<5 else 0])
    ridge(C,288,18,110,67,P_('#24142e','#3a2038','#5a3046'),1);return [A,B,C]
def bg21():
    A=L();r=RS(21)
    for i in range(20): bld(A,i*52+r.randint(-8,8),300,r.randint(40,64),r.randint(90,210),('#1c1c46','#262657','#34346a'),('#1a1a40','#e8a05c','#f0c878','#5ab0b8'),.22,i)
    A.haze('#3a2f72',.45,60,.75)
    B=L()
    for i in range(12): bld(B,i*88+r.randint(-6,6),300,r.randint(70,92),r.randint(80,170),('#1a1236','#281c4a','#42305e'),('#120c2c','#ff9a4c','#ffd27a','#ffe9a8'),.36,40+i,7,9,13,16)
    for s,x,y,v,c,b in(('활어회',70,120,1,'#ff5a7a','#3a0c2c'),('대게',206,150,1,'#ffd060','#4a1c14'),('수산시장',330,140,0,'#5ff0e0','#0c2c44'),('얼음',470,130,1,'#a8f4ff','#14325c'),('24시',560,158,0,'#ff7a5a','#401020'),('회센타',690,110,1,'#ffb44c','#3c1430'),('생선',820,146,0,'#ff6a90','#30102c'),('달',930,118,1,'#fff4c0','#2c2050')): sign(B,x,y,s,v,c,b)
    for i in range(9): wire(B,i*120,100+i%3*14,i*120+130,104+(i+1)%3*14,16,cols('#0c0a20')[0],'#ffb44c' if i%2 else None)
    B.haze('#3a2060',.14,100,.34)
    C=L()
    for i,(x,k) in enumerate(((90,0),(260,1),(450,2),(640,0),(830,3),(980,1))): pr(C,R_(stall(k,i),140,90,70,80,16 if i%2 else -14,6,False),x,286,'#2c1a50',.10)
    for i in range(5): x=170+i*205;C.rect(x,60,4,232,cols('#140e2a')[0]);C.rect(x+1,60,1,232,cols('#3a2c58')[0]);C.rect(x-14,80,32,3,cols('#140e2a')[0]);wire(C,x,82,x+205,82,20,cols('#0a0818')[0],'#ffcf74',9);wire(C,x-10,82,x+195,82,34,cols('#0a0818')[0])
    for s,x,y,c,b in(('싱싱',300,170,'#ffe070','#7a1c2c'),('오늘 달 시세',700,176,'#bff8f0','#143048'),('경매 새벽 4시',500,166,'#ffb060','#3a1030')): sign(C,x,y,s,0,c,b)
    ridge(C,292,10,90,77,P_('#120c24','#1e1438','#2c2050'),1);return [A,B,C]
def bg22():
    A=L();A.rect(0,0,W,H,cols('#4a7c98')[0]);r=RS(22)
    for x in range(0,W,64):
        A.rect(x,0,2,H,cols('#386480')[0]);A.rect(x+2,0,1,H,cols('#74a4b8')[0])
        for y in range(0,H,75): A.rect(x,y,64,1,cols('#386480')[0]);A.rect(x+8,y+8,2,2,cols('#8cbccc')[0]);A.rect(x+56,y+8,2,2,cols('#8cbccc')[0])
    f=noise(W,H,70,5,4);M=(f+(1-Yg/H)*.25)>.62;A.mass(np.where(M,1,0),f*40,rampn(5,'#6c9cb4','#94c0cc','#c0e0e4','#eaf8f4'),1,1,9,jit=.8)
    for i in range(4): x=60+i*260;A.rect(x,40,150,46,cols('#2c506c')[0]);A.rect(x+3,43,144,40,cols('#9cd4dc')[0]);[A.rect(x+3,43+k*7,144,3,cols('#c8f0ec')[0]) for k in range(6)]
    A.haze('#8ab8c8',.2,0,.5)
    B=L();B.rect(0,18,W,5,cols('#2c4c64')[0]);B.rect(0,18,W,1,cols('#7cacbc')[0]);tn=R_(tuna(),80,130,40,20,20,4,False);tn2=R_(tuna(28),80,130,40,20,-24,4,False)
    for i in range(15): x=20+i*69;B.rect(x,23,2,26+i%3*8,cols('#24405a')[0]);pr(B,tn if i%2 else tn2,x,50+i%3*8,'#78a8bc',.30,.42,i%3==0)
    for i in range(7): x=i*150+20;y=292;[B.rect(x+a*34,y-30-b*22,32,20,cols(['#3c6480','#4c7890','#5c8c9c'][(a+b+i)%3])[0]) or B.rect(x+a*34,y-30-b*22,32,2,cols('#bcdce0')[0]) for a in range(3) for b in range(1+(a+i)%3)]
    ridge(B,290,14,100,33,P_('#7cacc0','#a8d0d8','#d8f0ee'),1)
    C=L();C.rect(0,6,W,8,cols('#14283e')[0]);C.rect(0,7,W,1,cols('#5c90a8')[0]);tb=R_(tuna(40),90,150,45,22,14,4,True)
    for i in range(5): x=90+i*205;C.rect(x,14,2,24,cols('#14283e')[0]);pr(C,tb,x,40)
    for i in range(6): pr(C,R_(crates(i+3),90,90,50,80,20,8,True),60+i*176,292,'#78a8bc',.25)
    ridge(C,296,16,60,43,P_('#94bccc','#c4e0e4','#f0fcf8'),1);return [A,B,C]
def bg31():
    A=L();cp=rampn(6,'#2c3454','#46506e','#6c7890','#9ca8b0','#d0d4cc')
    for x,y,w,h,sd in((160,150,420,120,31),(600,190,520,150,32),(950,130,380,110,33),(380,260,600,110,34)): cloud(A,x,y,w,h,cp,sd,2,jit=.45)
    B=L();r=RS(5)
    for i in range(18): bld(B,i*58+r.randint(-9,9),300,r.randint(34,60),r.randint(24,96),('#39436a','#48547a','#5c6a8c'),('#333c60','#f4c078','#f8dc9c'),.16,70+i)
    B.haze('#6c7890',.22,190,.6)
    def pier(ly,x,y,h,c): ly.rect(x-7,y,14,h,c[1]);ly.rect(x-7,y,3,h,c[2]);ly.rect(x+4,y,3,h,c[0]);ly.rect(x-20,y-9,40,9,c[1]);ly.rect(x-20,y-9,40,2,c[2])
    c=cols('#2c3452','#3e4868','#66748e')
    for x in range(40,W,164): pier(B,x,206,94,c)
    B.rect(0,188,W,9,c[1]);B.rect(0,187,W,2,c[2]);
    for x in range(0,W,12): B.line(x,176,x+6,187,c[0]);B.line(x+6,187,x+12,176,c[0])
    B.rect(0,175,W,2,c[1])
    C=L();c=cols('#141a30','#222b46','#43506c','#8494a4')
    for x in range(90,W,256):
        C.rect(x-4,70,8,230,c[1]);C.rect(x-4,70,2,230,c[3]);C.rect(x+60,70,8,230,c[1]);C.rect(x+60,70,2,230,c[2]);C.rect(x-30,78,130,6,c[1]);C.rect(x-30,78,130,1,c[3])
        for yy in range(90,290,28): C.line(x+2,yy,x+62,yy+28,c[1],2);C.line(x+62,yy,x+2,yy+28,c[1],2)
        for k in(-20,20,48,90): C.rect(x+k,84,3,9,c[3]);C.rect(x+k-1,93,5,3,cols('#c8786c')[0])
        for k in(-20,20,90): wire(C,x+k,96,x+k+256,96,11,c[0])
    ridge(C,296,14,120,83,P_('#1a2038','#2a3450','#465670'),1);return [A,B,C]
def bg32():
    A=L();cp=rampn(6,'#d88a80','#f4b088','#ffd49c','#fff0c4','#fffdf0')
    for x,y,w,h,sd in((120,170,300,60,41),(480,150,260,40,42),(820,180,380,80,43)): cloud(A,x,y,w,h,cp,sd,2,jit=.4)
    for x,w,sd in((0,700,44),(420,760,45),(800,640,46)): cloud(A,x,292,w,86,rampn(6,'#c0788c','#e49a90','#fcc49c','#ffe6bc','#fffaea'),sd,2,jit=.45)
    B=L();c=cols('#7a4a68','#a0647a','#cc8c88')
    for i,(x,y,w) in enumerate(((70,214,110),(330,196,150),(620,220,120),(860,190,130))):
        B.rect(x,y,w,5,c[1]);B.rect(x,y,w,1,cols('#ffd8a4')[0])
        for k in range(0,w,w//4): 
            B.rect(x+k,y-24,2,46,c[0]);B.rect(x+k-2,y-27,6,4,cols('#ffcf74')[0])
        for yy in range(y+5,y+54,5): B.rect(x+2+(yy-y)//6,yy,w-4-(yy-y)//3,1,c[1])
        for xx in range(x+4,x+w-4,6): B.line(xx,y+5,x+w/2+(xx-x-w/2)*.7,y+54,c[1])
        wire(B,x,y-22,x+w-w//4,y-22,8,c[0],'#ffe9a0',5)
    for i in range(5): pr(B,R_(buoy(['orange','awr'][i%2]),60,80,30,70,10,5,False),240+i*180,262-(i%2)*14,'#f0b090',.38)
    for x,w,sd in((200,560,48),(700,620,49)): cloud(B,x,300,w,46,rampn(5,'#d88c90','#f4b498','#ffdcb0','#fff6dc'),sd,2,jit=.45)
    C=L()
    for x,w,sd in((60,360,51),(420,420,52),(860,380,53)): cloud(C,x,304,w,58,rampn(5,'#c87a88','#ec9f90','#ffd0a4','#fff2d4','#ffffff'),sd,1,jit=.45)
    return [A,B,C]
def bg41():
    A=L();ridge(A,190,90,260,91,P_('#2c8c9c','#3ca0a8','#58b8b4'));r=RS(8);hs=R_(house(40,22),200,110,100,92,16,5,False)
    for i in range(7): pr(A,hs,60+i*150,206-(i%3)*18,'#4cacb0',.62,.8)
    ridge(A,240,40,180,92,P_('#247c90','#34949c','#4cacac'));shafts(A,'#c0f4e0',.34,3)
    B=L();hb=R_(house(58,30),240,120,120,100,18,5,False);hc=R_(house(46,26),220,120,110,100,-22,5,False);tp=hazepal(rampn(6,'#0c4c5c','#1c7470','#3c9c80','#74c08c','#b8e0a4'),'#3c98a0',.35);tk=hazepal(rampn(4,'#183848','#28505c','#406c70'),'#3c98a0',.3)
    for x,h_,sd in((250,130,61),(560,150,62),(900,120,63)): tree(B,x,276,h_,sd,tp,tk,1.3,1,1.0)
    for x,t in((110,hb),(410,hc),(720,hb),(1000,hc)): pr(B,t,x,276,'#2c8898',.34,.5)
    ridge(B,282,24,140,94,P_('#14586c','#207080','#349094'),1);shafts(B,'#a8f0dc',.16,5)
    C=L();cp1=[R_(coral(c,s),120,80,60,72,0,5,False) for c,s in(('cor1',3),('cor2',5),('cor3',7),('cor1',9))];r=RS(4)
    for i in range(16): pr(C,cp1[r.randint(4)],r.randint(W),296,'#186078',.25)
    for i in range(16): # 다시마
        x=r.randint(W);h_=r.randint(70,190);c=cols('#0c3c4c','#145c5c','#288068','#58a878')
        for yy in range(h_): xx=x+math.sin(yy*.045+i)*7;w_=2+ (3 if (yy//9)%2 else 5)*(1-yy/h_);C.rect(xx-w_/2,297-yy,int(w_)+1,1,c[1+((yy//9)+i)%2]);C.rect(xx,297-yy,1,1,c[3] if yy%9<5 else c[2])
    ridge(C,294,14,90,97,P_('#0c4054','#185868','#2c7c7c'),1);return [A,B,C]
def bg42():
    A=L();ridge(A,220,110,220,101,P_('#0a1c3c','#0e2648','#143258'));pr(A,R_(whale(),420,150,190,130,10,5,False),420,214,'#1c4064',.52,.7);ridge(A,262,40,160,103,P_('#081832','#0c2240','#123050'))
    B=L();r=RS(9)
    for i in range(12): # 발광 해초
        x=r.randint(W);h_=r.randint(90,230);c=[cols('#0c2c4c','#145070','#30b0b8','#a0ffe8'),cols('#1c1c50','#3c2c80','#9058d0','#f0b0ff')][i%2]
        for yy in range(h_):
            xx=x+math.sin(yy*.035+i)*10;B.rect(xx-1,300-yy,3,1,c[0] if yy%2 else c[1])
            if yy%17==0: s=1 if (yy//17)%2 else -1;[B.rect(xx+s*k-1,300-yy-k//2,3,3-k//5,c[1]) for k in range(1,13)];B.rect(xx+s*13,293-yy,3,3,c[3]);B.rect(xx+s*13-1,292-yy,5,5,c[2]);B.rect(xx+s*13,293-yy,3,3,c[3])
    for x,sd in((0,1),(260,2),(560,3),(800,4)): h_=blobs(W,H,[(x+k*14,300-k*k*1.6-RS(sd+k).randint(20,130)*.0,34-k*2,.35) for k in range(8)]);B.mass(np.where(h_>4,1,0),h_,P_('#060e22','#0a1a34','#143050'),1,1,sd)
    C=L()
    for x,sd,hh in((40,5,170),(330,6,110),(600,7,200),(900,8,140)): 
        cs=[(x+math.sin(k*.9+sd)*14,300-k*14,40*(1-k*14/hh)+5) for k in range(hh//14)];h_=blobs(W,H,cs);h_=h_+(noise(W,H,18,sd)-.5)*16*(h_>0);C.mass(np.where(h_>5,1,0),h_,P_('#03060f','#070f20','#0e1c34','#1c3450'),1,1,sd)
        for k in range(10): rr=RS(sd*9+k);xx=int(x+rr.uniform(-26,26));yy=int(rr.uniform(300-hh*.8,296));C.rect(xx-1,yy-1,4,4,cols('#1c6a7c')[0]);C.rect(xx,yy,2,2,cols('#8cfff0')[0])
    ridge(C,292,16,80,107,P_('#040812','#081224','#102038'),1);return [A,B,C]
def bg51():
    A=L();c=cols('#c8b8c0','#e8dcd0','#fbf4e4','#ffffff','#8c84a0')
    n=noise(W,H,220,111,3,sy=5)
    M=Yg>168;A.fill(np.broadcast_to(M,(H,W)),c[1]);q=n+(Yg-168)/132*.25;A.fill(M&(q>.60),c[2]);A.fill(M&(q>.70),c[3]);A.fill(M&(q<.42),c[0]);A.fill(M&(q<.33),c[4]);A.fill(np.broadcast_to((Yg>=168)&(Yg<170),(H,W)),c[3])
    B=L();r=RS(3);hk=hookb(20)
    for i,(x,ln_) in enumerate(((90,120),(300,60),(470,150),(690,90),(880,130))): B.rect(x,0,1,ln_,cols('#a8a0b8')[0]);pr(B,R_(hk,80,110,20,20,0,0,False),x,ln_,'#6c6484',.3 if i%2 else .1)
    for i,(x,c_) in enumerate(((190,'awr'),(560,'eely'),(790,'awr'),(1000,'cor3'))): s=Sc();s.grp();s.push(Rz(14-i*9));s.ell(c_,(0,26,0),(15,20,15));s.ell('mcl',(0,14,0),(14.4,16,14.4),k=.5);s.grp();s.cap('btl',(0,44,0),(0,78,0),2,1);s.pop();pr(B,R_(s,90,110,45,96,0,4,False),x,232+i%2*20,'#d8ccd0',.25)
    C=L();n=noise(W,H,150,117,3,sy=4);M=Yg>262+ (noise(W,H,60,118)[0]*18-9);A2=n>.52;C.fill(M,cols('#dcd0d4')[0]);C.fill(M&A2,cols('#fbf4e8')[0]);C.fill(M&(n>.64),cols('#ffffff')[0]);C.fill(M&(n<.36),cols('#a89cb4')[0]);return [A,B,C]
def bg52():
    A=L();r=RS(52);v=cols('#24060f','#3a0c1a','#581826','#843038');A.rect(0,0,W,H,v[1])
    for x in range(0,W,256):
        A.rect(x,0,16,H,cols('#4a2c20')[0]);A.rect(x+2,0,3,H,cols('#90603c')[0]);A.rect(x+13,0,3,H,cols('#281410')[0])
        for y in(96,198): A.rect(x,y,256,12,cols('#4a2c20')[0]);A.rect(x,y,256,2,cols('#a87448')[0]);A.rect(x,y+12,256,8,v[0])
    n=noise(W,H,50,53,3);m=(A.c[...,0]==v[1][0])&(n>.56);A.c[m]=v[2]
    it=[R_(lure(k),110,60,55,30,0,8,False) for k in range(3)]+[R_(spool(c),100,110,50,96,0,12,False) for c in('cyan','verm','yel')]
    for i in range(12): k=r.randint(6);x=128+(i%4)*256+r.randint(-40,40);y=(92,194,296)[i//4]-(26 if k<3 else 2);pr(A,it[k],x,y,'#3a0c1a',.34)
    B=L()
    for i,(x,k) in enumerate(((60,3),(230,4),(520,5),(760,3),(940,4))): pr(B,R_(spool(['cyan','verm','yel'][k-3],30+i%3*10),110,140,55,126,0,12,False),x,292,'#40101c',.18)
    for i,(x,l) in enumerate(((150,70),(360,110),(620,60),(860,100))): B.rect(x,0,2,l,cols('#c8a070')[0]);pr(B,R_(hookb(20),80,110,20,20,0,0,False),x+1,l,'#40101c',.12)
    C=L()
    for i,(x,y) in enumerate(((200,268),(560,274),(900,266))): pr(C,R_(lure(i),110,60,55,30,(-12,14,8)[i],10,True),x,y)
    c=cols('#1c0c0c','#4a2c1c','#8c5c38','#c89058');C.rect(0,284,W,16,c[1]);C.rect(0,284,W,2,c[3]);C.rect(0,287,W,1,c[2]);return [A,B,C]
BG={'1a':bg11,'1b':bg12,'2a':bg21,'2b':bg22,'3a':bg31,'3b':bg32,'4a':bg41,'4b':bg42,'5a':bg51,'5b':bg52}
SKY={'1a':[(0,'#1c8494'),(.12,'#48b4ac'),(.28,'#a0dcb8'),(.46,'#ecf0b8'),(.66,'#ffe08c'),(.86,'#f8bc6c'),(1,'#d89458')],'1b':[(0,'#1c3c68'),(.14,'#4a4c86'),(.34,'#9a5a88'),(.55,'#e8787a'),(.75,'#ffb478'),(1,'#ffd890')],
'2a':[(0,'#123a5c'),(.15,'#1c3468'),(.4,'#30296a'),(.7,'#54307a'),(1,'#7c3c80')],'2b':[(0,'#8ab8c8'),(1,'#5c90a8')],'3a':[(0,'#20405c'),(.2,'#38506c'),(.5,'#66768c'),(.8,'#94a0a4'),(1,'#a8aca4')],'3b':[(0,'#3c9cb0'),(.16,'#7cc4bc'),(.36,'#fbe4b4'),(.6,'#ffc890'),(1,'#f8a088')],
'4a':[(0,'#a8f0dc'),(.12,'#74d8cc'),(.4,'#44b4b8'),(.8,'#2890a0'),(1,'#1c7488')],'4b':[(0,'#184a70'),(.25,'#103458'),(.6,'#0a2040'),(1,'#06122a')],'5a':[(0,'#04050e'),(.3,'#0a0c1e'),(.5,'#1c1a38'),(.57,'#4c4060'),(1,'#d8ccd0')],'5b':[(0,'#24060f'),(1,'#3a0c1a')]}
if __name__=='__main__':
    import time;ks=sys.argv[1:] or list(BG);out=[]
    from hero import frame as hf
    for k in ks:
        t=time.time();ls=BG[k]();[l.img().save(f'out/bg_{k}{i}.png') for i,l in enumerate(ls)];o=comp([l for l in ls],520,270,sky(SKY[k],520,270),160,[.1,.4,.8]);f=hf(run(.05),None,'knife')[0];im=Image.fromarray(o);h=Image.fromarray(f);im.paste(h,(120,262-96),h);out.append(im);print(k,round(time.time()-t,1),flush=True)
    S=Image.new('RGB',(1040,270*((len(out)+1)//2)));[S.paste(o,(i%2*520,i//2*270)) for i,o in enumerate(out)];S.save('out/env.png')
