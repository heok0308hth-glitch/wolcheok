"""새 보스 열둘의 이펙트. 보스마다 자기 장(fx_n1 …)을 갖고, 그 보스가 나오는 곳에서만 읽는다. 재료와 터지는 모양이 모두 다르다."""
src=open('bfx.py').read();exec(src[:src.index('def add(n,L')].replace('A=Atlas(2048)','A=None'))
PAL2={'n1':('#1a1420','#5a2820','#9a4c2c','#ef8438','#a5fbe8','#ffffff'),'n2':('#4c3018','#a07428','#dcb04c','#fff0a4','#b8c8d8','#ffffff'),'n3':('#0c2c30','#1c5450','#3c8c78','#98ecd8','#ffe690','#ffffff'),'n4':('#3c0c20','#8c1c34','#d84048','#ff9478','#9c90dc','#fff8e0'),
'n5':('#0a1430','#182c60','#2c549c','#6c9cd8','#7cf0ff','#ffffff'),'n6':('#2c1c48','#6860a0','#b87418','#f0b838','#fff08c','#ffffff'),'n7':('#1a3038','#3a6048','#84581c','#c89438','#ffe088','#f8fcf0'),'n8':('#3c2c1c','#6c5434','#a08850','#d4c080','#e84c48','#fff8e8'),
'n9':('#241444','#8850a8','#c88cd4','#ff5a50','#4a8cff','#fff4ff'),'na':('#04040c','#141040','#343480','#7070d0','#c4e8d8','#ffffff'),'nb':('#4c0818','#981428','#d83838','#ff8c68','#f4ecd8','#ffffff'),'nc':('#2c1410','#5c5464','#a09c9c','#dcd8c8','#ffe690','#fffff4')}
P.update({k:hexc(*v) for k,v in PAL2.items()});import sys
def star5(o,x,y,r,a,c,hi=None):
    q=[(x+math.cos(a+i*.628)*r*(1 if i%2==0 else .44),y+math.sin(a+i*.628)*r*(1 if i%2==0 else .44)) for i in range(10)];cv2.fillPoly(o,[np.round(np.array(q)).astype(np.int32)],[*map(int,c),255])
    if hi is not None: disc(o,x,y,r*.34,hi)
def cres(o,x,y,r,a,c,c2=None):
    q=[(x+math.cos(a+t)*r,y+math.sin(a+t)*r) for t in np.linspace(-1.35,1.35,13)]+[(x+math.cos(a+t)*r*.72-math.cos(a)*r*.0+math.cos(a)*r*.12*(1-abs(t)/1.35),y+math.sin(a+t)*r*.72+math.sin(a)*r*.12*(1-abs(t)/1.35)) for t in np.linspace(1.35,-1.35,13)]
    cv2.fillPoly(o,[np.round(np.array(q)).astype(np.int32)],[*map(int,c),255])
    if c2 is not None: ln(o,q[:13],c2,1)
def bone(o,x,y,r,s,c,d):
    cx,cy=math.cos(r)*4.4*s,math.sin(r)*4.4*s;ln(o,[(x-cx,y-cy),(x+cx,y+cy)],d,3 if s>.9 else 2);ln(o,[(x-cx,y-cy),(x+cx,y+cy)],c,1)
    for g in(-1,1):
        for h in(-1,1): disc(o,x+g*cx-h*cy*.34,y+g*cy+h*cx*.34,1.5*s,c)
def env(o,x,y,r,s,p): poly(o,[(-5,-3.4),(5,-3.4),(5,3.4),(-5,3.4)],x,y,r,s,p[4],p[5],p[0]);c,q=math.cos(r),math.sin(r);ln(o,[(x+(-4.6*c+3*q)*s,y+(-4.6*q-3*c)*s),(x+(-.4*q)*s*-1,y+(.4*c)*s),(x+(4.6*c+3*q)*s,y+(4.6*q-3*c)*s)],p[2],1)
_p0=piece
def piece(o,b,i,x,y,r,s,fade=0):
    if b[0]!='n': return _p0(o,b,i,x,y,r,s,fade)
    p=P[b];k=i%3;c,q=math.cos(r),math.sin(r)
    if b=='n1': (cv2.ellipse(o,(int(x),int(y)),(max(1,int(4*s)),max(1,int(2.4*s))),math.degrees(r),0,360,[*map(int,p[3 if k==0 else 2]),255],1) if k<2 else poly(o,[(-3,-2),(3,-1),(2,3),(-2,2)],x,y,r,s,p[2],p[3],p[0]))
    elif b=='n2': (ln(o,[(x-c*5*s,y-q*5*s),(x+c*5*s,y+q*5*s)],p[2+k],2 if s>1 else 1) if k<2 else poly(o,[(-2.4,-2.4),(2.4,-2.4),(2.4,2.4),(-2.4,2.4)],x,y,r,s,p[4],p[5],None))
    elif b=='n3': (hoop(o,x,y,max(1.4,(3.6-k)*s),p[3],1) or disc(o,x-1.2*s,y-1.2*s,.8*s,p[5]) if k<2 else poly(o,[(0,-4),(2.6,1),(0,3.6),(-2.6,1)],x,y,r,s,p[4],p[5],p[1]))
    elif b=='n4': poly(o,[[(0,-4.4),(2.6,0),(0,4.4),(-2.6,0)],[(-5,-1),(1,-2),(5,1),(-1,2)],[(-1,-4),(1,-4),(1.4,4),(-1.4,4)]][k],x,y,r,s,p[(2,4,5)[k]],p[5],p[0])
    elif b=='n5': (poly(o,[(4.6,0),(-1,2.2),(-3.4,0),(-1,-2.2)],x,y,r,s,p[4 if k else 3],p[5],p[1]) if k<2 else ln(o,[(x-c*5*s,y-q*5*s),(x-q*2*s,y+c*2*s),(x+q*1.6*s,y-c*1.6*s),(x+c*5*s,y+q*5*s)],p[5],1))
    elif b=='n6': (star5(o,x,y,(4.6-k)*s,r,p[4-k],p[5]) if k<2 else disc(o,x,y,1.3*s,p[4]))
    elif b=='n7': (poly(o,[(-4.4,-1.2),(4.4,-1.2),(4.4,1.2),(-4.4,1.2)],x,y,r,s,p[5],None,p[1]) if k==0 else (disc(o,x-c*2*s,y+2*s,1.9*s,p[4]),ln(o,[(x-c*2*s+1.6*s,y+2*s),(x-c*2*s+1.6*s,y-4*s),(x-c*2*s+4*s,y-2.6*s)],p[4],1)) if k==1 else disc(o,x,y,1.6*s,p[5]))
    elif b=='n8': (disc(o,x,y,(3-k)*s,p[2+k],p[5] if s>1 else None) if k<2 else poly(o,[(-4,-1.6),(2,-2.4),(4.6,.6),(-2,2.4)],x,y,r,s,p[4],None,p[0]))
    elif b=='n9': ln(o,[(x+math.cos(r+z*4)*z*5*s,y+math.sin(r+z*4)*z*5*s) for z in np.linspace(.1,1,8)],p[(3,4,2)[k]],2 if s>1.1 else 1)
    elif b=='na': (cres(o,x,y,4.6*s,r,p[4],p[5]) if k==0 else poly(o,[(-4,0),(0,-2),(4.6,0),(0,2)],x,y,r,s,p[1+k],p[3],None))
    elif b=='nb': (env(o,x,y,r,s,p) if k<2 else (hoop(o,x,y,3*s,p[2],1),disc(o,x,y,1*s,p[3])))
    elif b=='nc': (bone(o,x,y,r,s,p[5],p[1]) if k<2 else poly(o,[(-2.6,-2),(2.6,-2),(0,4)],x,y,r,s,p[3],p[5],p[1]))
_c0=core
def core(o,b,t,cx,cy,R,sd,gnd=0):
    if b[0]!='n': return _c0(o,b,t,cx,cy,R,sd,gnd)
    p=P[b];rr=R_(sd);e=1-(1-t)**2.4;f=1-t;q=R*(.25+.85*e);A=lambda n:[(-math.pi*(i+.5)/n if gnd else i/n*6.283) for i in range(n)];y0=cy-(R*.16 if gnd else 0);at=lambda a,d:(cx+math.cos(a)*d,cy+math.sin(a)*d)
    if b=='n1': # 쇠사슬이 튕겨 나가고 땅에 닻 자국이 난다
        for a in A(6 if gnd else 8):
            for j in range(7):
                d=q*(j+1)/7
                if j/7>t*1.4-.4: x,y=at(a+.25*math.sin(j*.9+a),d);cv2.ellipse(o,(int(x),int(y)),(4,2) if j%2 else (2,4),math.degrees(a),0,360,[*map(int,p[3 if t<.4 else 2]),255],2)
        if t<.45: poly(o,[(-16,0),(-10,10),(0,14),(10,10),(16,0),(12,2),(3,8),(3,-16),(-3,-16),(-3,8),(-12,2)],cx,cy-R*.25,0,R/54*(1+t),p[5],None,p[1])
    elif b=='n2': # 지푸라기가 사방으로 뻗고 소금이 뭉게뭉게
        for i in range(9): a=A(9)[i];x,y=at(a,q*.62);disc(o,x,y,R*.2*f+1,p[4 if i%2 else 5])
        for i in range(22): a=A(22)[i]+rr.uniform(-.1,.1);l=rr.uniform(.6,1.1);ln(o,[at(a,q*l*(.2+.6*t)),at(a,q*l)],p[1+i%3],2 if t<.5 else 1)
    elif b=='n3': # 물기둥 왕관과 방울
        for k in range(3): hoop(o,cx,y0,q*(1-k*.27),p[3-k if k<2 else 5],max(1,int(5*f)-k),1 if not gnd else .55)
        for i in range(10): a=A(10)[i]+.2;d=q*rr.uniform(.6,1.08);x,y=at(a,d);hoop(o,x,y-t*8,rr.uniform(3,7)*(1-.5*t)*R/54,p[3],1);disc(o,x-1.6,y-t*8-1.6,1,p[5])
        if t<.3: disc(o,cx,y0,R*.4*(1-t*3),p[5])
    elif b=='n4': # 마름모 조명과 색종이 띠
        for k in range(3):
            d=q*(1-k*.28)
            if t<.85: ln(o,[at(a,d*(1 if i%2==0 else .62)) for i,a in enumerate((A(9) if gnd else [j/12*6.283 for j in range(13)]))],p[(5,3,2)[k]],max(1,int(5*f)))
        for i in range(8): a=A(8)[i];ln(o,[(at(a,q*z)[0]+math.sin(z*9+i)*4,at(a,q*z)[1]+math.cos(z*9+i)*4) for z in np.linspace(.3+.5*t,1,9)],p[(4,2,3)[i%3]],2)
    elif b=='n5': # 번개 가지와 빗방울 왕관
        for i,a in enumerate(A(6 if gnd else 7)):
            r2=R_(sd+i+int(t*6)*7);pt=[at(a+r2.uniform(-.2,.2)*(j>0),q*j/5) for j in range(6)]
            if t<.7: ln(o,pt,p[2],5 if t<.4 else 3);ln(o,pt,p[4],3 if t<.4 else 1);ln(o,pt,p[5],1)
        for i in range(12): a=A(12)[i];x,y=at(a,q*1.02);piece(o,b,0,x,y+t*t*14,a+t*1.4,1.2*(1-t*.5)*R/54+.3)
    elif b=='n6': # 큰 별 하나가 열리고 부서진다
        if t<.8: star5(o,cx,y0,q*1.05,-1.571+t*.6,p[3]);star5(o,cx,y0,q*(.95-t*.5),-1.571+t*.6,p[4] if t<.4 else p[1]);star5(o,cx,y0,q*max(0,.55-t),-1.571-t,p[5])
        else: [star5(o,*at(-1.571+t*.6+i*1.257,q),R*.13*f*3,t*5,p[4]) for i in range(5)]
        for i in range(10): a=A(10)[i]+.3;x,y=at(a,q*1.1);disc(o,x,y,1.8*f+.4,p[5])
    elif b=='n7': # 종소리: 겹겹의 반원과 분필 가루
        for k in range(4):
            d=q*(1.05-k*.2)
            for g in((0,) if gnd else (0,3.1416)): ln(o,[at((-math.pi if gnd else -.9+g)+z*(math.pi if gnd else 1.8),d) for z in np.linspace(0,1,24)],p[(4,3,5,2)[k]],max(1,int(4*f)-(k>1)))
        for i in range(14): a=A(14)[i];x,y=at(a,q*rr.uniform(.4,.95));disc(o,x,y,rr.uniform(1,3.6)*f+.4,p[5] if i%3 else p[1])
    elif b=='n8': # 모래 돔과 땅 갈라짐
        for i in range(13): a=A(13)[i];x,y=at(a,q*.8);disc(o,x,y,R*.23*f+1,p[2 if i%2 else 3],p[5] if t<.4 else None)
        disc(o,cx,y0,R*.5*f*(1 if t<.5 else .5),p[3 if t<.3 else 2])
        for i in range(5): a=A(5)[i];pt=[at(a+.18*math.sin(j*2.1+i),q*1.1*j/4) for j in range(5)];ln(o,pt,p[0],2);
        if t<.3: ln(o,[at(a,q*1.1) for a in A(16)],p[4],3)
    elif b=='n9': # 삼색 실이 나선으로 풀린다
        for k in range(6): ln(o,[at((-math.pi*z if gnd else k*1.047+z*3.4+t*2.4)+(k*.1 if gnd else 0),(q*(z if not gnd else 1-k*.14)*(1+.05*math.sin(z*20+k)))) for z in np.linspace(.08+t*.5,1,20)],p[(3,4,2,5,1,3)[k]],3 if t<.45 else 1)
        for i in range(7): a=A(7)[i];x,y=at(a,q);disc(o,x,y,2.4*f+.8,p[5])
    elif b=='na': # 검은 얼룩, 테두리만 달빛
        for k,(m,c) in enumerate(((1.0,4),(.94,1),(.8,0))):
            pt=[at(a,q*m*(1+.16*math.sin(i*2.7+sd)+.08*math.sin(i*5.1))*(1 if t<.6 else 1-(t-.6)*1.4)) for i,a in enumerate(np.linspace(-math.pi,0,20) if gnd else np.linspace(0,6.283,30))];cv2.fillPoly(o,[np.round(np.array(pt)).astype(np.int32)],[*map(int,p[c]),255])
        for g in(-.7,.7): cres(o,cx,y0,q*(.9+.2*t),g-1.57+t,p[5],p[4]) if t<.65 else 0
    elif b=='nb': # 소인이 쾅: 두 겹 테와 물결 줄
        w=max(1,int(5*f));hoop(o,cx,y0,q,p[2],w+1,1 if not gnd else .5);hoop(o,cx,y0,q*.74,p[3],w,1 if not gnd else .5)
        for k in range(4): ln(o,[(cx+R*(.2+1.0*z)*(.6+.5*e),y0-R*.24+k*R*.15+math.sin(z*14+t*3)*R*.05) for z in np.linspace(0,1,20)],p[2 if k%2 else 1],w)
        for i in range(8): a=A(8)[i]+.15;x,y=at(a,q*1.05);env(o,x,y+t*t*16,a+t*5,(1.25-.7*t)*R/54+.2,p)
    else: # 갈비뼈가 벌어진다
        for i in range(6):
            for g in(-1,1): a0=(-1.571 if gnd else -1.571+(i%2)*3.1416);s=.24+i*.15;pt=[(cx+g*q*s*math.sin(z*2.2)*(1.05),y0+(0 if gnd else (i-2.5)*R*.16)-q*(.95 if gnd else .3)*(z**.8)*(1-i*.07)+(R*.12 if gnd else 0)) for z in np.linspace(0,1,10)];ln(o,pt,p[1],4 if t<.4 else 2);ln(o,pt,p[5],2 if t<.4 else 1)
        for i in range(8): a=A(8)[i];x,y=at(a,q*1.02);bone(o,x,y+t*t*14,a+t*6,(1.5-.8*t)*R/54+.2,p[5],p[1])
        if t<.3: disc(o,cx,y0,R*.34*(1-t*3),p[4])
def swing(b,R,a0,a1,sd):
    S=int(R*2+44);c=S/2;p=P[b];out=[];rr=R_(sd);sp=math.radians(a1-a0);A0=math.radians(a0);pol=lambda u,r:(c+math.cos(A0+sp*u)*r,c-math.sin(A0+sp*u)*r*.86)
    for i in range(8):
        t=i/7;o=new(S);hd=min(1,.32+t*3);tl=max(0,(t-.12)*1.2)
        if hd-tl>.04:
            U=np.linspace(tl,hd,30);W=lambda u,k=1:k*math.sin(max(0,min(1,(u-tl)/(hd-tl+.01)))*math.pi)**.7*(1-.6*t);on=lambda u:tl<u<hd;ang=lambda u:-(A0+sp*u)-1.57
            band=lambda r0,r1,cc:cv2.fillPoly(o,[np.round(np.array([pol(u,R+W(u,r0)) for u in U]+[pol(u,R-W(u,r1)) for u in U[::-1]])).astype(np.int32)],[*map(int,p[cc]),255])
            N=lambda n:[(j+.5)/n for j in range(n) if on((j+.5)/n)]
            if b=='n1':
                for j,u in enumerate(N(17)): x,y=pol(u,R-2);cv2.ellipse(o,(int(x),int(y)),(5,3) if j%2 else (3,2),math.degrees(ang(u)),0,360,[*map(int,p[3 if t<.4 else 2]),255],2)
                ln(o,[pol(u,R+5) for u in U],p[5],1);x,y=pol(hd,R);disc(o,x,y,5*(1-t*.6),p[2],p[3])
            elif b=='n2':
                for k in range(5): ln(o,[pol(u,R+3-k*6) for u in U],p[2+k%2],2 if t<.4 else 1)
                for u in N(14): x,y=pol(u,R+rr.uniform(-28,6));piece(o,b,2,x,y+t*8,u*9,.9-.4*t)
            elif b=='n3':
                band(6,16,1);band(5,9,2);band(3,2,3);ln(o,[pol(u,R+W(u,5)) for u in U],p[5],1)
                for u in N(8): x,y=pol(u,R-rr.uniform(6,24)-t*8);hoop(o,x,y,rr.uniform(2,5),p[3],1)
            elif b=='n4':
                for k,cc in enumerate((2,5,4)): ln(o,[pol(u,R-k*8+4*math.sin(u*13+k*2+t*5)) for u in U],p[cc],4 if t<.4 else 2)
                for j,u in enumerate(N(7)): x,y=pol(u,R+rr.uniform(-2,12));piece(o,b,0,x,y,u*7+t*3,1-.5*t)
            elif b=='n5':
                for j,u in enumerate(N(20)): r0=R-10-(j*7%18);ln(o,[pol(u,r0),pol(u,R+4)],p[2 if j%2 else 3],2 if t<.5 else 1)
                ln(o,[pol(u,R+3) for u in U],p[4],3 if t<.4 else 1);ln(o,[pol(u,R+4) for u in U],p[5],1)
            elif b=='n6':
                ln(o,[pol(u,R) for u in U],p[3],3 if t<.4 else 1)
                for j,u in enumerate(N(9)): x,y=pol(u,R-(j%2)*7);star5(o,x,y,(8 if j%2 else 5.4)*(1-.6*t),u*8+t*3,p[4],p[5])
                for u in N(12): x,y=pol(u,R-rr.uniform(10,26));disc(o,x,y,1.2,p[1])
            elif b=='n7':
                for k in range(2):
                    for u in N(26): x,y=pol(u,R-k*9+rr.uniform(-1,1));disc(o,x,y,(2.4-k*.6)*(1-.5*t),p[5 if k==0 else 4])
                ln(o,[pol(u,R+5) for u in U],p[4],2 if t<.4 else 1)
                for u in N(5): x,y=pol(u,R-20-t*6);piece(o,b,1,x,y,0,1)
            elif b=='n8':
                band(9,20,1);band(7,12,2);band(4,4,3)
                for u in N(12): x,y=pol(u,R+rr.uniform(-20,10)*(1+t*.5));disc(o,x,y+t*8,rr.uniform(1.6,4)*(1-.5*t),p[3],p[5] if t<.3 else None)
                ln(o,[pol(u,R+W(u,9)) for u in U],p[4],2 if t<.4 else 1)
            elif b=='n9':
                for k,cc in enumerate((3,4,2,5)): ln(o,[pol(u,R-6+9*math.sin(u*10+k*1.57+t*4)) for u in U],p[cc],3 if t<.4 and k<3 else 1)
                x,y=pol(hd,R-4);disc(o,x,y,4*(1-t*.5),p[5])
            elif b=='na':
                band(4,20,0);band(3,12,1);ln(o,[pol(u,R+W(u,4)) for u in U],p[5],3 if t<.4 else 1);ln(o,[pol(u,R-W(u,20)) for u in U],p[3],1)
            elif b=='nb':
                band(5,13,2);band(3,3,3);ln(o,[pol(u,R+W(u,5)) for u in U],p[0],1)
                for j,u in enumerate(N(6)): x,y=pol(u,R-12-t*8+rr.uniform(-4,4));env(o,x,y+t*6,u*8+t*4,.95-.4*t,p)
            else:
                for j,u in enumerate(N(12)): x0,y0=pol(u,R-15);x1,y1=pol(u,R+4);ln(o,[(x0,y0),(x1,y1)],p[1],4 if t<.4 else 2);ln(o,[(x0,y0),(x1,y1)],p[5],2 if t<.4 else 1)
                ln(o,[pol(u,R-15) for u in U],p[3],2);ln(o,[pol(u,R+5) for u in U],p[4],1)
        out.append(o)
    return out,S//2
def fly2(o,b,t,n,sd,cx,cy,R,s,up,g,gnd):
    r=R_(sd)
    for i in range(n):
        a=(r.uniform(-3.0,-.14) if gnd else r.uniform(0,6.283));v=r.uniform(.45,1.1)*R;e=1-(1-t)**2
        if t<r.uniform(.75,1.2): piece(o,b,i,cx+math.cos(a)*v*e,cy+math.sin(a)*v*e*(1 if not gnd else up)+g*R*t*t,a+t*r.uniform(-9,9),s*(1-.55*t)*r.uniform(.7,1.2))
def one(b,q):
    global A
    A=Atlas(1024);sd=q*37+11;p=P[b];add=lambda n,L,ax,ay:[A.add(b+n,o,nm(o),ax,ay) for o in L]
    def sq(F,W,H,cx,cy,R,n,s,gnd,up,g):
        L=[]
        for i in range(F): o=new(W,H);t=i/(F-1);core(o,b,t,cx,cy,R,sd+gnd*3,gnd);fly2(o,b,t,n,sd+5,cx,cy,R*1.15,s,up,g,gnd);L.append(o)
        return L
    add('_hit',sq(7,58,58,29,29,22,6,.8,0,1,.2),29,29);add('_slam',sq(9,150,96,75,88,54,14,1.2,1,1.1,.55),75,88);add('_boom',sq(10,170,170,85,85,70,20,1.35,0,1,.2),85,85);add('_tr',sq(7,36,36,18,24,11,3,.7,1,1.2,.3),18,24)
    for n,a0,a1 in(('d',122,-72),('u',-82,112),('o',176,-150)): L,k=swing(b,52,a0,a1,sd+ord(n));add('_sl'+n,L,k,k)
    L=[]
    for i in range(6): # 달리는 충격파: 저마다의 조각이 물결로 선다
        t=i/6;o=new(48,52);w=math.sin(t*6.283)
        if b=='na': cres(o,24,46,30+w*2,-.75,p[5],p[4]);o[48:]=0;poly(o,[(-22,0),(12,-6),(16,0)],26,47,0,1,p[1],p[3],None)
        elif b=='n3': cv2.ellipse(o,(20,47),(20,int(26+w*4)),0,180,360,[*map(int,p[2]),255],-1);cv2.ellipse(o,(16,47),(15,int(18+w*3)),0,180,360,[*map(int,p[3]),255],-1);[hoop(o,12+j*9,20-j*4+w*3,3+j,p[5],1) for j in range(3)]
        elif b=='n8': [disc(o,38-j*8,42-abs(math.sin(t*6.28+j))*6,9-j*.9,p[3 if j%2 else 2],p[5]) for j in range(5)]
        elif b=='n6': star5(o,26,28+w*3,17,t*2.1,p[3],p[5]);star5(o,26,28+w*3,12,t*2.1,p[4],p[5]);[piece(o,b,2,10-j*3,40-j*8,0,1.4) for j in range(3)]
        elif b=='n5': [ln(o,[(44-j*10,47),(40-j*10+w*2,32),(45-j*10,24),(38-j*10,8+j*8)],p[4 if j else 5],3 if j else 2) for j in range(3)];ln(o,[(4,47),(46,47)],p[3],2)
        elif b=='nc': [ln(o,[(40-j*9,47),(44-j*9+w,30),(34-j*9,14+j*5)],p[1],4) or ln(o,[(40-j*9,47),(44-j*9+w,30),(34-j*9,14+j*5)],p[5],2) for j in range(4)]
        else: [piece(o,b,j,38-j*7,43-abs(math.sin(t*6.283+j*1.1))*(20-j*2),t*6.28+j,1.8-j*.12) for j in range(5)];ln(o,[(6,47),(44,47)],p[3],2)
        L.append(o)
    add('_wv',L,26,47);L=[]
    for i in range(6): # 탄환
        t=i/6;o=new(30);c=15;w=math.sin(t*6.283);a=t*6.283
        if b=='n1': disc(o,c,c,6,p[0]);disc(o,c,c,4.6,p[3],p[5]);[cv2.ellipse(o,(int(c-6-j*4),int(c+math.sin(a+j)*2)),(2,1),0,0,360,[*map(int,p[2]),255],1) for j in range(2)]
        elif b=='n2': poly(o,[(-6,-6),(6,-6),(6,6),(-6,6)],c,c,a/4,1,p[4],p[5],p[0]);[ln(o,[(c,c),(c+math.cos(a+j*1.57)*11,c+math.sin(a+j*1.57)*11)],p[2],1) for j in range(4)]
        elif b=='n3': disc(o,c,c,8,p[1]);hoop(o,c,c,8+w*.6,p[3],2);disc(o,c-3,c-3,1.8,p[5])
        elif b=='n4': poly(o,[(0,-10),(6,0),(0,10),(-6,0)],c,c,a/2,1,p[2],p[5],p[0]);poly(o,[(0,-5),(3,0),(0,5),(-3,0)],c,c,a/2,1,p[5])
        elif b=='n5': disc(o,c+1,c,6.4,p[2]);disc(o,c+1,c,5,p[4],p[5]);poly(o,[(-11,0),(-2,-4.6),(-2,4.6)],c,c,0,1,p[3])
        elif b=='n6': star5(o,c,c,11,a/5,p[3]);star5(o,c,c,8.4,a/5,p[4],p[5])
        elif b=='n7': poly(o,[(-10,-2.6),(10,-2.6),(10,2.6),(-10,2.6)],c,c,a/2,1,p[5],None,p[1]);disc(o,c+math.cos(a/2)*9,c+math.sin(a/2)*9,2.2,p[4])
        elif b=='n8': disc(o,c,c,7.4,p[1]);disc(o,c,c,6,p[3],p[5]);[disc(o,c+math.cos(a+j*2.1)*8,c+math.sin(a+j*2.1)*8,1.8,p[2]) for j in range(3)]
        elif b=='n9': [ln(o,[(c+math.cos(a+j*2.094+z*2.2)*z*11,c+math.sin(a+j*2.094+z*2.2)*z*11) for z in np.linspace(.1,1,9)],p[(3,4,2)[j]],3) for j in range(3)];disc(o,c,c,3,p[5])
        elif b=='na': disc(o,c,c,8,p[0]);hoop(o,c,c,8,p[3],1);cres(o,c,c,9,a,p[5],p[4])
        elif b=='nb': env(o,c,c,a/2,1.9,p)
        else: bone(o,c,c,a/2,2.1,p[5],p[1])
        L.append(o)
    add('_shot',L,15,15);L=[]
    for i in range(6): o=new(20);piece(o,b,i,10,10,i*.9+.4,1.25);L.append(o)
    add('_pc',L,10,10);print(b,A.save('../web/assets/fx_'+b),len(A.fr),flush=True)
for q,b in enumerate(PAL2):
    if len(sys.argv)>1 and b not in sys.argv[1:]: continue
    one(b,q)
import json
W_=[('slam',3,150),('slam',5,150),('sld',2,150),('slo',2,150),('boom',3,170),('wv',1,50),('shot',1,32),('hit',2,60)];o=np.full((len(PAL2)*130,sum(w for _,_,w in W_),3),(52,60,84),np.uint8)
for r,b in enumerate(PAL2):
    M=json.load(open(f'../web/assets/fx_{b}.json'));im=cv2.cvtColor(cv2.imread(f'../web/assets/fx_{b}.png',-1),cv2.COLOR_BGRA2RGBA);x=0
    for n,k,w in W_:
        f=M[b+'_'+n][k];s=im[f[1]:f[1]+f[3],f[0]:f[0]+f[2]];y0=r*130+(130-s.shape[0])//2;x0=x+(w-s.shape[1])//2;y1=max(0,y0);s=s[y1-y0:];h=min(s.shape[0],o.shape[0]-y1);s=s[:h];x1=max(0,x0);s=s[:,x1-x0:];d=o[y1:y1+h,x1:x1+s.shape[1]];m=s[...,3]>0;d[m]=s[...,:3][m];x+=w
cv2.imwrite('out/bfx2.png',cv2.cvtColor(o,cv2.COLOR_RGB2BGR))
