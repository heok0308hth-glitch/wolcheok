"""넷째 판. 맵의 '모양'을 바꾼다: 되짚어 오르는 건물, 떨어지며 내려가는 우물, 위아래로 갈라지는 길,
그릇처럼 파인 골, 흩어진 섬, 높이가 다른 기둥, 뛰어넘는 담, 문이 어긋난 방, 무너지는 다리, 고리로 오르는 굴뚝."""
import numpy as np
from levels import Lv,OFF
POOL={'1':(['goby','crab','herm','star','urch'],['gull','flyf']),'2':(['gal','star','cuc','pot','crab'],['puffer','squid']),'3':(['gal','snip','star','crab'],['ray','jelly','seah','flyf','gull']),'4':(['angler','herm','turt','eelg','hooker'],['squid','jelly','seah']),'5':(['hooker','star','doll','snip','angler'],['squid','ray','sunf'])}
class Mk:
    """한 덩어리를 그리는 붓. up은 들어올 때 바닥에서 위로 센 칸"""
    def __init__(s,l,w): s.l=l;s.x0=l.x;s.f=l.f;s.w=w;s.r=np.random.RandomState(sum(map(ord,l.id))*7+l.x);s.n=0
    def box(s,dx,up,w,h=1,v=1): y=s.f-up-h;s.l.G[max(0,y):s.f-up,s.x0+dx:s.x0+dx+w]=v;return s
    def ow(s,dx,up,w): s.l.G[s.f-up,s.x0+dx:s.x0+dx+w]=2;return s
    def e(s,t,dx,up=0,**k): s.l.E.append(dict(t=t,x=int((s.x0+dx)*16+8),y=int((s.f-up)*16),**k));return s
    def mob(s,dx,up,fly=0,t=None):
        a=POOL[s.l.id[0] if s.l.id[0].isdigit() else '1'];t=t or a[fly][s.r.randint(len(a[fly]))];return s.e(t,dx,up+(6 if fly else 0),mob=1)
    def way(s,*p):
        for dx,up in p: s.e('way',dx,up)
        return s
    def pearl(s,*p):
        for dx,up in p: s.e('pearl',dx,up)
        return s
    def out(s,up=0): s.l.x=s.x0+s.w;s.l.f=s.f-up;return s.l
def zig(l,n=2,w=30,h=8,deco=1):
    """되짚어 오르는 건물. 오른쪽 끝에서 올라 왼쪽으로, 다시 오른쪽으로"""
    m=Mk(l,w);m.box(0,-60,w,60);top=n*h+h;m.box(w-2,0,2,top+2);m.box(0,7,2,top-5);m.box(0,top,w,2)
    for k in range(1,n+1):
        u=k*h;rt=k%2==1;m.box(0,u-1,w,1)
        g0=w-9 if rt else 2;m.box(g0,u-1,7,1,0);m.ow(g0,u-1,7);m.ow(g0+(4 if k%4<2 else 0),u-1-h//2,3)
        m.way((g0+3,u-h),(g0+3,u));m.pearl((g0+5,u-h//2),(g0+1,u+1),(g0+3,u+1))
        m.mob(w//2+(-3 if rt else 3),u);m.r.rand()<.6 and m.mob(w//2,u-1,1)
        if h>=8 and m.r.rand()<.6: m.ow(w//2-3,u+3,6)
    m.box(w-2,n*h-1+1,2,6,0);m.mob(w//2+2,0);m.way((w-3,n*h));m.out(n*h);return l.g(5)
def drop(l,n=2,w=30,h=9):
    """되짚어 내려가는 건물"""
    m=Mk(l,w);bot=-n*h;m.box(0,bot-50,w,50);m.box(0,9,w,2) if l.th not in('3b','5a') else 0;m.box(w-2,bot,2,n*h+10);m.box(w-2,bot,2,6,0);m.box(0,bot,2,n*h)
    for k in range(n):
        u=-k*h;rt=k%2==0;m.box(0,u-1,w,1);g0=w-9 if rt else 2;m.box(g0,u-1,7,1,0);m.way((g0+3,u-h));m.pearl((g0+3,u-2),(g0+3,u-4),(g0+3,u-6));m.mob(w//2+(2 if rt else -2),u);m.r.rand()<.5 and m.mob(w//2,u-1,1);m.ow(w//2-4,u-h+4,6) if k%2 else 0
    m.mob(w//2+3,bot);m.way((w-3,bot));m.out(bot);return l.g(5)
def well(l,h=26,w=16):
    """뚝 떨어지는 우물. 턱을 골라 밟으며 내려간다"""
    m=Mk(l,w);m.box(0,-h-50,w,50);m.box(0,-h,2,h);m.box(w-2,-h,2,h+9);m.box(w-2,-h,2,6,0)
    for i,u in enumerate(range(5,h-3,5)): k=i%2;m.box(2 if k else w-6,-u-1,4,1);m.pearl((w-4 if k else 3,-u),(w-4 if k else 3,-u-2));i%3==1 and m.mob(w//2,-u-4,1)
    m.way((w-3,-h));m.out(-h);return l.g(5)
def chim(l,h=24,w=16,sp=0):
    """고리로 오르는 굴뚝. 벽을 차도 되고 줄로 날아올라도 된다"""
    m=Mk(l,w);m.box(0,-50,w,50);m.box(0,7,2,h);m.box(w-2,0,2,h);W_=[]
    for i,u in enumerate(range(4,h,4)): k=i%2;m.ow(2 if k else w-7,u,5);W_.append((4 if k else w-5,u))
    for i,u in enumerate(range(10,h+6,9)): m.e('an',w//2,u)
    if sp: m.e('spinner',w//2,h//2+2,r=22)
    m.mob(w//2,h//2,1);m.pearl(*[(w//2,u) for u in range(6,h,6)]);m.way((3,0),*W_,(w-1,h));m.out(h);return l.g(6)
def fork(l,n=44,c=7):
    """위아래로 갈라지는 길. 위는 줄과 발판, 아래는 적이 우글거리는 굴"""
    m=Mk(l,n);m.box(0,-50,n,50);m.box(9,c,n-18,2);m.box(n//2-3,c,6,2,0);m.ow(n//2-3,c+1,6);m.ow(n//2-2,3,4);m.ow(2,3,4);m.ow(5,6,3);m.ow(n-9,5,4) 
    for dx in(14,20,n-20,n-13): m.mob(dx,0)
    for i,dx in enumerate((15,n-16)): m.e('an',dx,c+11);m.pearl((dx-2,c+7),(dx,c+6),(dx+2,c+7))
    for dx in(18,n-19): m.box(dx,c+2,2,3+(dx>n//2))
    m.mob(n//2+6,c+2,1);m.e('jar' if 0 else 'pearl',n//2,c+5,big=1);return m.out(0)
def bowl(l,w=42,d=9,wet=0):
    """그릇처럼 파인 골. 줄로 건너도 되고, 내려가서 쓸어 담아도 된다"""
    m=Mk(l,w);s_=3;q=d//s_
    m.box(0,-60,w,60)
    for i in range(s_): a=(i+1)*4-1;m.box(a,-(i+1)*q,w-2*a,q,0)
    b=-d;m.box(w//2-3,b,6,2);m.mob(w//2-7,b);m.mob(w//2+7,b);m.mob(w//2,b+1,1);m.pearl(*[(w//2+x,b+3) for x in(-2,0,2)])
    for i,dx in enumerate((7,w//2,w-8)): m.e('an',dx,8+(i==1)*2)
    m.pearl((w//2-7,5),(w//2+7,5));return m.out(0)
def isle(l,P,w=None):
    """흩어진 섬. P=[(가로, 높이, 너비)…] 마지막이 나가는 높이"""
    n=w or P[-1][0]+P[-1][2];m=Mk(l,n)
    for i,(x,u,k) in enumerate(P):
        m.box(x,u-2,k,2);m.box(x+1,u-3,max(1,k-2),1);m.way((x+k//2,u))
        if k>=5 and i%2: m.mob(x+k//2,u)
        elif k>=4: m.pearl((x+1,u+1),(x+k-2,u+1))
    m.mob(n//2,max(u for _,u,_ in P),1);return m.out(P[-1][1])
def pil(l,H_,g=5,w=3):
    """높이가 제각각인 기둥 숲"""
    n=len(H_)*(g+w)+g;m=Mk(l,n)
    for i,u in enumerate(H_):
        x=g+i*(g+w);m.box(x,u-70,w,70);m.pearl((x+w//2,u+2)) if i%2 else 0;m.way((x+w//2,u))
        if i%3==2: m.mob(x-g//2,u+1,1)
    return m.out(H_[-1])
def wall(l,h=12,deep=0):
    """뛰어넘는 담. 차고 올라 꼭대기에서 뛰어내린다"""
    w=26;m=Mk(l,w);m.box(0,-60,w,60);m.box(9,0,4,h);m.ow(3,h-5,4);m.box(9-1,h-9 if h>12 else 0,1,0);m.e('an',6,h+4);m.pearl((10,h+1),(12,h+1),(15,h-1),(16,h-3),(17,h-5))
    for u in range(4,h-3,4): m.ow(5 if (u//4)%2 else 1,u,3)
    if deep: m.box(13,-deep,13,deep,0);m.ow(20,-deep+4,5)
    m.mob(18,-deep);m.mob(6,0);m.way((6,0),(4,h-5),(11,h),(18,-deep));m.out(-deep);return l.g(4)
def doors(l,k=3,c=12):
    """문이 어긋난 방들. 낮은 문, 높은 문을 번갈아 지난다"""
    w=k*13+2;m=Mk(l,w);m.box(0,-50,w,50);m.box(0,c,w,3)
    for i in range(k+1):
        hi=i%2==1 and i<k;x=i*13;m.box(x,0,2,c)
        if hi: m.box(x,6,2,5,0);m.ow(x-5,3,4);m.ow(x+3,3,4);m.way((x-3,3),(x+1,6))
        else: m.box(x,0,2,5,0)
        if i<k: m.mob(x+8,0);i%2 and m.mob(x+8,2,1);m.way((x+8,0))
    return m.out(0)
def brid(l,n=30,d=9):
    """무너지는 다리. 떨어져도 아래 길로 기어 나온다"""
    m=Mk(l,n+10);W_=n+10;m.box(0,-d-50,W_,50);m.box(0,-d,3,d);m.box(W_-3,-d,3,d)
    for x in range(3,W_-4,3): m.e('crumble',x,0,n=3)
    m.mob(W_//2-6,-d);m.mob(W_//2+6,-d);m.mob(W_//2,0,1);m.pearl(*[(x,-d+1) for x in range(8,W_-8,5)]);m.ow(W_-8,-d+3,5);m.ow(W_-13,-d+5,4);m.ow(W_-8,-2,5);m.way((W_-2,0));return m.out(0)
def step(l,n=5,dn=0,h=3,w=6):
    """너른 계단 비탈. 한 층마다 다른 적"""
    for i in range(n): l.g(w+(i%2)*2,-h if dn else h);m=Mk(l,0);i%2 and m.mob(-3,0);i%3==2 and m.mob(-4,1,1)
    return l
SH=['flat','bowl','mound','twin','stairs','pit','high']
def arena(s,n,waves,c=None,plats=(),rw=1,shp=None):
    """싸움터도 바닥이 제각각이다"""
    Lv.cnt=getattr(Lv,'cnt',0)+1;A_=[q for q in SH if not(s.dep and q in('pit','bowl')) and not(c is not None and q in('high','twin','mound'))];k=shp or A_[Lv.cnt%len(A_)];n=max(n,32);x0=s.x;s.g(n,0,c);m=Mk(s,n);m.x0=x0;f=s.f
    if c is not None and k in('high','twin','mound'): k='stairs'
    if s.dep and k in('pit','bowl'): k='twin' if Lv.cnt%2 else 'high'
    if k=='flat':
        for dx,up,w in plats: s.G[f-up,x0+dx:x0+dx+w]=2
    elif k=='bowl': s.G[f:f+3,x0+9:x0+n-9]=0;s.G[f+1:f+3,x0+9:x0+11]=1;s.G[f+1:f+3,x0+n-11:x0+n-9]=1;s.G[f-3,x0+n//2-4:x0+n//2+4]=2
    elif k=='mound': s.G[f-2:f,x0+n//2-7:x0+n//2+7]=1;s.G[f-4:f-2,x0+n//2-3:x0+n//2+3]=1;s.G[f-6,x0+3:x0+7]=2;s.G[f-6,x0+n-7:x0+n-3]=2
    elif k=='twin': s.G[f-6,x0+4:x0+n//2-3]=2;s.G[f-6,x0+n//2+3:x0+n-4]=2;s.G[f-3,x0+n//2-2:x0+n//2+2]=2
    elif k=='stairs': s.G[f-2:f,x0+n-13:x0+n-1]=1;s.G[f-4:f-2,x0+n-8:x0+n-1]=1;s.G[f-5,x0+4:x0+10]=2
    elif k=='pit': s.G[f:f+4,x0+n//2-5:x0+n//2+5]=0;s.G[f,x0+n//2-5:x0+n//2+5]=2;s.G[f-5,x0+3:x0+8]=2;s.G[f-5,x0+n-8:x0+n-3]=2
    elif k=='high': s.G[f-4,x0+3:x0+8]=2;s.G[f-8,x0+9:x0+15]=2;s.G[f-4,x0+16:x0+21]=2;s.G[f-8,x0+n-8:x0+n-2]=2
    if k=='stairs': s.G[f-2:f,x0+n-1]=1;s.x=x0+n
    s.E.append(dict(t='arena',x=(x0+1)*16,y=f*16,w=(n-2)*16,waves=waves,rw=rw));
    if k=='stairs': s.G[f-4:f,x0+n-3:x0+n]=0;s.G[f-2:f,x0+n-3:x0+n-1]=1
    return s
Lv.arena=arena
A4=((4,4,5),(14,7,7),(27,4,5))
# ── 구역마다 다른 뒷길. 순서까지 겹치지 않게 짠다 ──
def ar(w,shp,rw=1): return lambda l:l.arena(34,w,shp=shp,plats=A4,rw=rw)
Z=lambda f,*a,**k:lambda l:f(l,*a,**k)
cp=lambda l:l.cp()
gd=lambda n,d=0:lambda l:l.g(n,d)
PLAN={
'1e':[Z(bowl,44,9),gd(8),Z(isle,[(5,2,5),(13,5,4),(20,8,6),(29,5,4),(36,2,6)]),gd(9),cp,Z(wall,12),ar([['star','star','goby'],['urch','herm'],['herm','star','gull','gull']],'mound',2)],
'1f':[Z(zig,2,30),gd(6),cp,Z(well,24),ar([['gull','gull','star'],['flyf','flyf','herm'],['crab','star','gull','gull']],'pit',2)],
'1g':[Z(doors,3),gd(6),cp,Z(drop,2,30),gd(6),ar([['crab:shell','urch'],['herm','herm','star:shell'],['crab:shell','flyf','flyf']],'stairs',2)],
'1h':[Z(zig,4,24),gd(5),cp,Z(chim,26,16,1),ar([['gull','gull','crab'],['herm','urch','star'],['crab:shell','gull','gull']],'high',2)],
'1j':[Z(step,5),Z(pil,[1,3,0,4,2]),gd(9),cp,Z(brid,30),gd(6),ar([['goby','goby','goby','gull'],['urch','star','star'],['herm','herm','gull','gull']],'bowl',2)],
'1i':[Z(fork,46),gd(8),cp,Z(chim,20),Z(step,4,1),ar([['goby','goby','gull','gull'],['star','crab'],['herm','urch','gull']],'twin',2)],
'2e':[Z(doors,4),gd(7),cp,Z(zig,2,34),ar([['gal','squid','squid'],['star','star','puffer'],['gal','gal','squid']],'twin',2)],
'2f':[Z(well,28,18),gd(8),cp,Z(fork,42),gd(6),ar([['squid','squid','star:water'],['cuc','gal:water'],['pot','squid','squid']],'bowl',2)],
'2g':[Z(zig,4,26),gd(6),cp,Z(isle,[(4,-2,5),(12,1,5),(20,4,6),(30,1,5),(38,-2,6)]),gd(8),ar([['snip','snip','star'],['doll','doll'],['snip','doll','squid','squid']],'high',2)],
'2h':[Z(brid,34),gd(7),cp,Z(chim,28,18),Z(doors,3),ar([['gal','snip','squid'],['cuc','pot','star'],['gal:shell','snip','snip']],'mound',2)],
'2i':[Z(wall,14,8),gd(6),cp,Z(drop,2,32),gd(5),Z(step,4),ar([['snip','cuc','squid'],['pot','star','star'],['doll','snip','squid','squid']],'pit',2)],
'2j':[Z(step,6,1,4,8),gd(8),cp,Z(pil,[0,2,-1,3,1,4],6,3),gd(8),ar([['gal','herm','herm'],['crab:shell','puffer','puffer'],['gal','gal','star','squid']],'stairs',2)],
'3e':[Z(isle,[(5,3,5),(13,7,4),(20,11,5),(28,15,5),(36,19,7)]),gd(7),cp,Z(well,22,18),ar([['ray','ray','star'],['jelly','jelly','squid'],['ray','jelly','snip']],'twin',2)],
'3f':[Z(chim,30,18),gd(6),Z(brid,30,10),cp,Z(isle,[(6,-4,5),(14,-8,5),(23,-4,5),(32,0,6)]),gd(8),ar([['seah','flyf','flyf','gull'],['sunf','star'],['sunf','seah','ray','ray']],'high',2)],
'3h':[Z(fork,48,8),gd(6),cp,Z(wall,16),ar([['snip','snip','ray'],['gal:shell','jelly','jelly'],['sunf','gal','snip'],['seah','ray','ray']],'stairs',2)],
'3i':[Z(pil,[2,5,8,5,9,12],6,4),gd(8),cp,Z(drop,2,28,10),ar([['flyf','flyf','gull'],['sunf','gull'],['seah','flyf','ray']],'mound',2)],
'3j':[Z(zig,2,32,9),Z(step,3),cp,Z(isle,[(5,2,4),(12,-2,4),(19,-6,5),(28,-2,4),(35,2,4),(42,6,6)]),gd(8),ar([['snip','jelly'],['ray','ray','squid'],['gal','snip','ray']],'flat',2)],
'4e':[Z(bowl,48,12),gd(7),cp,Z(zig,2,28),ar([['squid','herm','squid'],['turt','jelly'],['seah','squid','squid']],'bowl',2)],
'4f':[Z(drop,4,26,8),gd(6),cp,Z(chim,24),ar([['seah','squid'],['angler:shell','jelly'],['seah','seah','turt']],'high',2)],
'4h':[Z(wall,14),gd(6),Z(isle,[(5,3,6),(14,7,5),(22,3,5),(30,8,6),(40,4,6)]),gd(7),cp,Z(zig,2,30),ar([['angler','herm'],['hooker','squid','squid'],['doll','doll']],'twin',2)],
'4i':[Z(step,5,0,3,6),Z(brid,32,11),cp,Z(well,20),gd(6),ar([['herm','squid'],['turt','star','star'],['seah','squid','jelly']],'mound',2)],
'4j':[Z(well,30,18),Z(doors,3,13),cp,Z(chim,34,18),ar([['eelg','jelly'],['angler','squid','squid'],['hooker','eelg','jelly']],'pit',2)],
'5e':[Z(pil,[2,-1,3,0,4,1,5],6,3),gd(8),cp,Z(fork,48,8),gd(6),ar([['hooker','squid'],['sunf','star'],['hooker','hooker','squid','squid']],'mound',2)],
'5f':[Z(chim,30,18,1),gd(6),cp,Z(drop,2,34,10),gd(5),Z(wall,14),ar([['hooker','snip'],['doll','squid'],['hooker','pot','snip','star']],'high',2)],
'5i':[Z(zig,2,30),Z(brid,34,10),cp,Z(bowl,46,9),gd(8),ar([['hooker','star','star'],['sunf','squid'],['doll','snip','squid']],'twin',2)],
'5j':[Z(well,30,18),gd(6),cp,Z(isle,[(6,4,4),(14,8,4),(22,12,4),(30,8,4),(38,13,4),(46,18,6)]),gd(8),ar([['squid','squid','hooker'],['doll','star'],['sunf','hooker','hooker']],'stairs',2)]}
# 앞서 지은 큰 구역에는 첫 쉼터 앞에 모양이 다른 길을 하나씩 끼운다
INS={'1a':Z(fork,40),'1b':Z(drop,2,28),'1c':Z(pil,[1,4,2,5,3]),'1d':Z(zig,2,28),'1k':Z(doors,3),'1l':Z(bowl,44,9),'2a':Z(zig,2,32),'2b':Z(well,22),'2c':Z(bowl,46,12),'2d':Z(isle,[(4,3,5),(12,6,4),(19,2,5),(28,5,6)]),'2k':Z(fork,44),'2l':Z(brid,30),'3a':Z(chim,22),'3b':Z(isle,[(5,4,5),(13,0,4),(20,5,5),(29,9,6)]),'3c':Z(pil,[3,6,2,7,4],6,4),'3d':Z(drop,2,30),'3k':Z(zig,4,24),'3l':Z(bowl,44,9),'4a':Z(doors,4),'4b':Z(well,26,18),'4c':Z(fork,46,8),'4d':Z(step,5),'4k':Z(zig,2,34),'4l':Z(isle,[(5,4,6),(15,9,6),(25,5,5),(34,10,7)]),'5a':Z(brid,32),'5b':Z(chim,28,18),'5c':Z(zig,4,26),'5d':Z(pil,[2,6,1,7,3,8],6,3),'5k':Z(drop,4,26),'5l':Z(doors,4)}
_cp=Lv.cp
def cp2(s,talk=None):
    if s.id in INS and not getattr(s,'_ins',0): s._ins=1;s.g(5);INS[s.id](s);s.g(4)
    return _cp(s,talk)
Lv.cp=cp2
def ext(ls):
    from levels3 import reopen,close
    for l in ls:
        if l.id not in PLAN: continue
        to,out=reopen(l);l.g(4)
        for f in PLAN[l.id]: f(l)
        l.g(8);close(l,to,out)
def thin(ls):
    """같은 문이 되풀이되지 않게: 물고기가 여는 것은 한 구역에 두 개까지"""
    for l in ls:
        n={};rm=set()
        for e in list(l.E):
            if e['t'] in('crack','gen','flow','lid','storm'):
                n[e['t']]=n.get(e['t'],0)+1
                if n[e['t']]>2:
                    l.E.remove(e)
                    if e['t']=='gen': rm.add(e['id'])
                    if e['t']=='lid': x=(e['x']-8)//16;l.G[e['y']//16,x:x+e['n']]=1
        l.E=[e for e in l.E if not(e['t']=='tgate' and e['id'] in rm and not any(q['t'] in('gen','valve','bell') and q.get('id')==e['id'] for q in l.E))]
