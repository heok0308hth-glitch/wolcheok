"""스테이지 10 + 보스방 5. 칸 단위(16px)로 방을 이어 붙인다."""
import numpy as np, json
OFF=120
HT=190;OFF=120
class Lv:
    def __init__(s,id,th,f=28,name='',**k): s.id=id;s.th=th;s.G=np.zeros((HT,700),int);s.x=0;s.f=f+OFF;s.E=[];s.k=k;s.name=name;s.dep=k.get('dep',0);s.g(3);s.G[:,0:1]=1
    def g(s,n,d=0,c=None):
        """땅 n칸. d: 바닥 오르내림(+위). c: 천장 줄"""
        s.f-=d;s.G[s.f:(s.f+s.dep if s.dep else None),s.x:s.x+n]=1
        if c is not None: s.G[:s.f-c,s.x:s.x+n]=1
        s.x+=n;return s
    def gap(s,n,c=None):
        if c is not None: s.G[:s.f-c,s.x:s.x+n]=1
        s.x+=n;return s
    def b(s,dx,up,w,h=1): s.G[s.f-up-h:s.f-up,s.x+dx:s.x+dx+w]=1;return s
    def cut(s,dx,up,w,h): s.G[s.f-up-h:s.f-up,s.x+dx:s.x+dx+w]=0;return s
    def ow(s,dx,up,w): s.G[s.f-up,s.x+dx:s.x+dx+w]=2;return s
    def sp(s,dx,w,up=0): s.G[s.f-1-up,s.x+dx:s.x+dx+w]=3;return s
    def e(s,t,dx,up=0,/,**k): s.E.append(dict(t=t,x=int((s.x+dx)*16+8),y=int((s.f-up)*16),**k));return s
    def an(s,*p): [s.e('an',dx,up) for dx,up in p];return s
    def m(s,t,*p): [s.e(t,*(q if isinstance(q,tuple) else (q,)),mob=1) for q in p];return s
    def tr(s,id,dx=0,**k): return s.e('trig',dx,0,id=id,**k)
    NP={'s1a':'chunbae1','s1c':'keeper1','s1b':'sora1','s2a':'vendor1','s2b':'chunbae2','s2c':'dongji1','s2d':'sora2','s3a':'gwak1','s3b':'chunbae3','s3c':'haesong1','s3d':'sora3','s4a':'ijang1','s4b':'banjang1','s4c':'chunbae4','s4d':'whale4','s5a':'hook5','s5c':'chunbae5','s1x':'dalsu','s1d':'tank1','s2x':'gu','s3x':'clear','s3g':None,'s4x':'chunsam','s4y':'doll2','s5x':'seon'}
    def cp(s,talk=None):
        n=s.NP.get(talk);s.g(20 if n else 12);s.e('stall',-14 if n else -6,0)
        if n: s.e('npc',-4,0,id=n)
        return s
    def pearls(s,*p): [s.e('pearl',dx,up) for dx,up in p];return s
    def arena(s,n,waves,c=None,plats=(),rw=1):
        x0=s.x;s.g(n,0,c)
        for dx,up,w in plats: s.G[s.f-up,x0+dx:x0+dx+w]=2
        s.E.append(dict(t='arena',x=(x0+1)*16,y=s.f*16,w=(n-2)*16,waves=waves,rw=rw));return s
    def mid(s,k,n=38,plats=((5,4,6),(27,4,6)),rw=1):
        x0=s.x;s.g(n);s.k['mid']=k
        for dx,up,w in plats: s.G[s.f-up,x0+dx:x0+dx+w]=2
        s.E.append(dict(t='mid',k=k,x=(x0+1)*16,y=s.f*16,w=(n-2)*16));s.g(5);return s
    def shaft(s,h,w=9,dirs=1):
        """벽차기와 발판으로 오르는 세로 통로"""
        x0=s.x;s.G[s.f:,x0:x0+w]=1
        for i in range(3,h-1,4): 
            k=(i//4)%2;s.G[s.f-i,x0+(1 if k else w-4):x0+(4 if k else w-1)]=2
        s.x+=w;s.f-=h;s.G[s.f:,s.x:s.x+4]=1;s.x+=4;s.G[:s.f+h-5,x0-1]=np.where(s.G[:s.f+h-5,x0-1]==0,0,s.G[:s.f+h-5,x0-1]);return s
    def end(s,to): s.g(14);s.e('exit',-3,0,to=to);s.G[:,s.x-1]=1;return s
    def done(s):
        g=s.G[:,:s.x].copy();r=np.where((g[:,2:-2]==1).any(1)&~(g[:,2:-2]==1).all(1))[0]
        fl=[np.argmax(g[:,x]==1) if (g[:,x]==1).any() else HT for x in range(2,s.x-2)]
        ys=[e['y']//16 for e in s.E];hasc=s.k.get('boss') or 0
        tops=[y for y in range(HT) for x in (0,)]
        su=[y for x in range(1,s.x-1) for y in range(1,HT) if g[y,x] in(1,2) and g[y-1,x] not in(1,)];y0=max(0,min(min(su),min(ys))-(13 if not hasc else 15));y1=min(HT,max(su)+(8 if not hasc else 5));g=g[y0:y1]
        for e in s.E: e['y']-=y0*16
        return dict(id=s.id,th=s.th,name=s.name,w=s.x,h=y1-y0,E=s.E,k=s.k),g
def all():
    import levels4
    o=[]
    # ── 1장 마른 항구 ─────────────────────────
    l=Lv('1a','1a',28,'마른 항구');l.g(8).e('start',-5).g(16).e('laundry',-12).tr('c1_laundry',-13).tr('t_move',-6)
    l.g(8,2).g(7,2).pearls((-5,2),(-3,2),(-1,2)).tr('t_jump',-14).g(9,-2);l.m('goby',-3).tr('t_atk',-9).g(6)
    l.gap(6).g(8).m('goby',-3).tr('t_dash',-15).b(0,0,2,3).g(8);l.g(5)
    l.tr('t_hook',-3).an((6,8)).pearls((4,3),(6,2),(8,3)).gap(13).g(9).an((6,9),(15,9)).pearls((10,5),(11,6),(12,5)).gap(22).g(7)
    l.m('goby',-3).g(8,1).m('gull',(-3,9)).tr('t_pull',-7).ow(-6,5,4).g(6,-2);l.arena(27,[['goby','goby'],['gull','goby','gull']],plats=((4,4,5),(18,4,5)));l.tr('c1_reward',2).g(4)
    l.cp('s1a').g(5,3).g(5,3).g(6,2).an((5,8),(14,10),(23,8)).pearls((9,4),(10,5),(18,4),(19,5)).gap(29).ow(-16,-1,3).g(10).m('crab',-4).tr('t_crab',-9)
    l.g(7,-3).m('goby',-3).g(12,0,7).m('goby',-6).sp(-9,2).g(7,0,9).b(-4,3,3,1).e('fish',-3,4,id='1a').g(8,2).m('gull',(-6,8),(-2,10)).g(6,-2)
    l.gap(5).b(0,0,3,1).gap(8).b(-4,1,3,1).gap(6).g(6).tr('t_parry',-5).g(4).m('crab',-1).g(10).m('goby',-6);l.arena(28,[['crab','gull'],['goby','goby','goby'],['crab','gull','gull']],plats=((3,4,5),(12,7,5),(20,4,5)),rw=2);l.g(4).tr('c1_end',-2).end('1b');o.append(l)
    l=Lv('1b','1b',30,'배 무덤');l.g(10).e('start',-7).tr('c1b_in',-4).g(8,1).m('goby',-3).g(16,0,8).sp(-12,3).sp(-6,3).e('crumble',-11,4,n=4).m('goby',-2).g(5,0,8)
    l.shaft(20,10).pearls((-9,8),(-9,-4)).m('gull',(-3,8)).g(8);l.gap(4).gap(4).b(-4,0,3,1).e('crumble',2,0,n=3).gap(8).e('crumble',0,1,n=3).gap(6).g(7).m('goby',-3).g(6,-3)
    l.an((7,10),(17,12),(27,10)).e('spinner',12,4,r=34).e('spinner',22,4,r=34,rev=1).gap(34).g(8).cp('s1b');l.g(10,-2,11).m('crab',-4).g(14,0,7).sp(-10,2).sp(-5,2).m('goby',-7).g(6,0,12)
    l.shaft(16,9).m('gull',(-1,9),(2,8)).g(9).m('crab',-3).b(-14,-5,2,1);l.arena(30,[['goby','crab'],['gull','gull','gull'],['crab','crab','goby']],plats=((4,4,4),(13,6,5),(22,4,4)));l.g(5)
    l.g(6,-4).g(6,-4).e('fish',-10,9,id='1b').b(-12,8,5,1).an((8,9)).gap(16).b(-9,-3,3,1).an((3,12)).gap(8).g(9).m('goby',-5,-3).m('gull',(-4,8)).g(7,2).cp('s1x').mid(1).tr('c1b_out',-3).end('1d');o.append(l)
    # ── 2장 네온 수산시장 ─────────────────────
    l=Lv('2a','2a',30,'하늘 수산시장');l.g(12).e('start',-9).tr('c2_in',-6).g(10,1).m('puffer',(-5,5)).tr('t_puffer',-9).g(5,3).g(9,-2);l.e('belt',-7,0,n=6,d=1).g(5)
    l.b(3,5,6,1).b(12,8,6,1).b(3,11,5,1).g(22).m('goby',-16,-8).m('puffer',(-8,11)).pearls((-17,6),(-16,6),(-8,9),(-7,9)).e('fish',-18,12,id='2a').g(6)
    l.e('belt',0,0,n=10,d=-1).g(12).m('puffer',(-3,6)).gap(7).g(6).an((5,9),(14,11),(23,9)).m('puffer',(9,5),(18,5)).gap(29).g(8).tr('t_gal',-6).g(9).m('gal',-3).g(8,2).cp('s2a')
    l.g(6).arena(30,[['puffer','goby','puffer'],['gal'],['gal','puffer','puffer']],plats=((3,4,5),(12,7,6),(22,4,5)));l.tr('c2_mid',2).g(6);l.g(5,3).g(5,3).b(4,5,4,1).b(11,3,4,1).gap(16).g(6,2).m('gal',-2).g(12,0,7).sp(-9,2).sp(-5,2).g(6)
    l.shaft(14,10).m('puffer',(-9,5)).g(7).e('belt',0,0,n=12,d=1).g(14).e('spinner',-7,4,r=34).m('gal',-2).g(5);l.an((6,8),(13,12),(21,12),(29,9)).pearls((9,7),(17,8),(25,8)).gap(35).g(9).m('gal',-4)
    l.arena(32,[['gal','gal'],['puffer','puffer','gull','gull'],['gal','crab','puffer']],plats=((4,4,5),(13,7,6),(23,4,5)),rw=2);l.g(5).cp('s2b').end('2b');o.append(l)
    l=Lv('2b','2b',28,'냉동창고',ice=1);l.g(12,0,13).e('start',-9).tr('c2b_in',-5).g(14,0,11).e('tuna',-9,11).m('crab',-3).g(12,0,11).sp(-8,3).e('icicle',-3,10).e('icicle',-10,10).g(8,0,11).m('gal',-3)
    l.gap(7,11).g(6,0,11).e('tuna',-3,11).gap(8,11).g(8,0,11).g(6,3,10).m('puffer',(-3,5)).g(6,3,10).e('icicle',-3,9).g(12,-2,10).m('gal',-3).e('icicle',-8,9).e('icicle',-6,9)
    l.arena(30,[['crab','crab'],['puffer','gal','puffer'],['gal','gal','crab']],c=13,plats=((4,4,4),(13,7,5),(23,4,4)));l.g(6,0,13).cp('s2c');l.g(8,0,12)
    l.e('tuna',5,12).e('tuna',15,12,p=.5).e('tuna',25,12,p=.25).gap(6,12).b(0,0,4,1).gap(8,12).b(-3,0,3,1).gap(8,12).b(-4,1,4,1).gap(8,12).g(8,0,12).m('gal',-3).g(16,0,7).sp(-13,2).sp(-8,2).sp(-3,2).e('icicle',-10,6).e('icicle',-5,6)
    l.g(9,0,14).b(-6,4,4,1).b(-8,8,4,1).e('fish',-7,9,id='2b').shaft(13,9).g(8).m('crab',-3).m('puffer',(-4,8)).g(7);l.arena(32,[['gal','puffer'],['crab','crab','gull','gull'],['gal','gal','puffer','puffer']],plats=((4,4,5),(14,7,5),(23,4,5)),rw=2);l.g(5).cp('s2d').mid(2,40,((6,4,5),(29,4,5))).tr('c2b_out',-3).end('2d');o.append(l)
    # ── 3장 폭풍 고가 ─────────────────────────
    l=Lv('3a','3a',28,'폭풍 고가선로',rain=1,dep=12);l.g(12).e('start',-9).tr('c3_in',-6).e('bolt',4,0,n=12).g(18).m('jelly',(-9,7),(-3,6)).tr('t_jelly',-15).g(6,3).gap(8).g(6)
    l.e('train',0,0,n=34).g(34).tr('t_train',-33).ow(-28,5,5).ow(-17,5,5).ow(-7,5,5).m('goby',-20,-8).pearls((-26,6),(-15,6),(-5,6)).g(6);l.an((6,10),(15,10),(24,10)).m('ray',(12,8)).tr('t_ray',-4).gap(30).g(8).m('jelly',(-3,7)).cp('s3a')
    l.g(6).arena(30,[['ray','ray'],['jelly','gal','jelly'],['ray','gal','goby','goby']],plats=((4,4,5),(13,7,5),(22,4,5)));l.tr('c3_mid',2).g(5);l.e('wind',0,0,n=26,fx=-1).gap(6).b(0,0,4,1).gap(8).b(-3,1,4,1).gap(8).b(-3,2,4,1).gap(7).g(7).m('ray',(-3,8))
    l.shaft(18,10).m('jelly',(-9,8)).g(6).m('ray',(-2,8)).e('train',0,0,n=40).g(40).ow(-34,5,4).ow(-23,5,4).ow(-12,5,4).m('gal',-26,-8).m('jelly',(-16,7)).e('bolt',-39,0,n=36).g(6).cp('s3b')
    l.g(5,3).an((5,9),(13,13),(21,9),(30,13)).m('jelly',(9,8),(26,8)).e('fish',21,16,id='3a').b(19,14,4,1).gap(37).g(9).m('gal',-3);l.arena(32,[['ray','ray','jelly'],['gal','gal','ray'],['crab','gal','jelly','ray']],plats=((4,4,5),(13,8,6),(23,4,5)),rw=2);l.g(5).tr('c3_out',-3).end('3b');o.append(l)
    l=Lv('3b','3b',30,'구름 위 양식장',dep=9);l.g(12).e('start',-9).tr('c3b_in',-6).g(7,1);l.e('bounce',3,-2).gap(7).b(0,-4,7,2).g(8,5).m('ray',(-3,7)).e('bounce',3,-2).gap(8).b(-8,-4,8,2).g(8,5).m('seah',(-3,4)).tr('t_seah',-7).g(12,-6).m('gull',(-6,8),(-3,9),(-9,9))
    l.an((6,8),(14,12),(23,14),(32,12)).pearls((10,8),(18,11),(27,12)).gap(39).g(9,4).m('seah',(-3,4)).cp('s3c');l.g(5).e('mov',2,0,n=4,dx=9,per=4.2).gap(16).g(6).e('mov',2,0,n=4,dx=0,dy=8,per=4).gap(8).g(7,7).m('ray',(-3,7),(-1,9))
    l.arena(32,[['seah','gull','gull'],['ray','ray','seah'],['seah','seah','jelly']],plats=((4,4,5),(13,8,6),(23,4,5)));l.g(5).e('wind',0,0,n=22,fy=-1).e('spinner',7,5,r=34).e('spinner',15,8,r=34,rev=1).gap(23).g(8,6).m('seah',(-3,4)).e('fish',-28,14,id='3b').b(-30,11,4,1)
    l.g(10,-3).m('gal',-6).m('ray',(-3,8)).g(8,-3).cp('s3d');l.arena(32,[['gal','seah'],['ray','ray','jelly','jelly'],['seah','seah','gal']],plats=((4,4,5),(13,7,6),(23,4,5)),rw=2);l.g(4).cp('s3x').mid(3,42,((5,4,6),(17,7,7),(31,4,6))).tr('c3b_out',-2).end('3d');o.append(l)
    # ── 4장 하늘바다 ─────────────────────────
    l=Lv('4a','4a',30,'가라앉은 옛 마을',water=1);l.g(14).e('start',-10).tr('c4_in',-7).g(10,2).m('seah',(-4,4)).g(8,2).m('angler',-3).tr('t_angler',-7).g(8,-2);l.b(4,6,6,1).b(13,10,6,1).b(22,6,5,1).g(30).m('jelly',(-22,8),(-11,12)).m('angler',-8).pearls((-23,7),(-14,11),(-13,11),(-6,7)).e('fish',-13,12,id='4a')
    l.e('current',0,0,n=26,fy=-1).gap(26).an((6,8),(18,8)).e('spinner',-14,6,r=40).g(8,4).m('seah',(-3,5)).cp('s4a');l.g(8).tr('c4_house',-3).e('house',4).g(26).tr('c4_house2',-10).g(8,3).m('angler',-3).g(6)
    l.arena(32,[['seah','seah'],['angler','jelly','jelly'],['angler','seah','ray']],plats=((4,4,5),(13,8,6),(23,4,5)));l.g(5);l.shaft(16,10).m('jelly',(-9,7),(-8,13)).g(6).gap(10).b(-6,1,4,1).gap(9).b(-5,-1,4,1).m('seah',(-3,5)).gap(8).g(9).m('gal',-4)
    l.g(16,0,8).sp(-13,2).sp(-7,3).m('angler',-3).g(7).arena(32,[['gal','gal','jelly'],['seah','ray','ray'],['angler','angler','seah']],plats=((4,4,5),(13,7,6),(23,4,5)),rw=2);l.g(4).cp('s4b').end('4b');o.append(l)
    l=Lv('4b','4b',28,'빛이 닿지 않는 골',water=1,dark=1);l.g(12).e('start',-9).tr('c4b_in',-6).g(9,-3).m('jelly',(-4,7)).g(14,0,9).m('angler',-4).g(8,-3,12).sp(-5,2);l.shaft(14,9).m('jelly',(-8,6)).g(6)
    l.an((6,9),(15,12),(24,9)).e('spinner',11,5,r=36).e('spinner',20,5,r=36,rev=1).m('jelly',(15,5)).gap(31).g(8).m('hooker',-2).tr('t_hooker',-7).g(10).cp('s4c');l.g(10,-3,10).m('angler',-3).g(12,0,7).sp(-9,2).sp(-4,2).g(8,-3,11).m('hooker',-3).g(6)
    l.arena(32,[['hooker','jelly'],['angler','ray','ray'],['hooker','hooker','jelly']],plats=((4,4,5),(13,7,6),(23,4,5)));l.g(5);l.gap(6).b(0,1,3,1).gap(8).e('crumble',-6,2,n=3).gap(8).e('crumble',-6,3,n=3).m('ray',(-2,8)).gap(8).b(-6,2,3,1).e('fish',-12,-7,id='4b').b(-14,-9,5,1).gap(6).g(8,3).m('hooker',-3)
    l.shaft(18,10).m('hooker',(1,0)).m('jelly',(-8,9)).g(8).cp('s4d');l.arena(34,[['seah','seah','jelly'],['hooker','hooker','ray'],['angler','hooker','gal']],plats=((4,4,5),(14,8,6),(25,4,5)),rw=2);l.g(5).tr('c4b_out',-3).end('4d');o.append(l)
    # ── 5장 수면 위 ──────────────────────────
    l=Lv('5a','5a',28,'수면',dep=14);l.g(22).e('start',-18).tr('c5_in',-12).g(12).m('hooker',-3).g(7,3).e('hookd',4,0).gap(9).g(8).e('hookd',4,0,p=.4).e('hookd',11,0,p=.8).gap(16).g(8).m('hooker',-3).m('seah',(-5,5))
    l.e('man',6,8,dy=5,per=3.4).e('man',15,10,dy=5,per=3.4,p=.5).e('man',24,9,dx=5,per=4).pearls((10,6),(19,8)).gap(31).g(9).cp('s5a');l.g(6).arena(32,[['hooker','hooker'],['seah','ray','hooker'],['hooker','angler','hooker']],plats=((4,4,5),(13,7,6),(23,4,5)));l.tr('c5_mid',2).g(6)
    l.shaft(18,10).m('ray',(-9,9),(0,9)).g(7).e('mov',3,0,n=4,dx=12,per=4.6).e('hookd',10,0).gap(20).g(6).m('gal',-2).g(12,0,8).e('hookd',-7,7).sp(-4,2).g(6).e('man',6,9,dx=6,per=3.6).e('man',20,11,dx=6,per=3.6,p=.5).e('fish',13,16,id='5a').b(11,14,5,1).m('hooker',(30,0)).gap(27).g(10)
    l.arena(34,[['gal','gal','seah'],['hooker','hooker','ray','ray'],['angler','hooker','gal']],plats=((4,4,5),(14,8,6),(25,4,5)),rw=2);l.g(5).cp('s5b').end('5b');o.append(l)
    l=Lv('5b','5b',30,'미끼통');l.g(12).e('start',-9).tr('c5b_in',-6).g(9,2).m('hooker',-3).e('bounce',4,0).g(8).b(-1,4,5,1).g(8,0).b(2,9,6,1).m('ray',(-4,12)).g(10).e('spinner',5,6,r=44).e('spinner',17,8,r=44,rev=1).e('spinner',28,6,r=44).an((11,10),(23,12)).gap(34).g(8).m('hooker',-3).cp('s5c')
    l.e('belt',0,0,n=14,d=-1).g(16).e('hookd',-11,6).e('hookd',-5,6,p=.5).m('hooker',-2).g(6,3);l.shaft(20,10).m('hooker',(1,0)).m('jelly',(-8,7),(-8,14)).g(7).arena(34,[['hooker','hooker','jelly'],['gal','gal','ray'],['hooker','hooker','hooker']],plats=((4,4,5),(14,8,6),(25,4,5)));l.g(5)
    l.e('man',5,10,dy=6,per=3).e('man',14,12,dy=6,per=3,p=.5).e('man',23,10,dy=6,per=3).e('man',32,12,dy=6,per=3,p=.5).e('fish',23,17,id='5b').b(21,15,5,1).gap(38).g(8).m('angler',-3).g(7,-2).cp('s5d')
    l.g(5).arena(36,[['gal','hooker','seah'],['angler','angler','ray'],['hooker','hooker','gal','jelly']],plats=((4,4,5),(14,8,7),(26,4,5)),rw=3);l.g(6).cp().mid(5,42,((6,4,6),(18,7,6),(30,4,6))).end('5d');o.append(l)
    # ── 시간과 물이 바뀐 다섯 곳 ──
    l=Lv('1c','1a',30,'등대로 가는 밤',sky='1c');l.g(12).e('start',-9).tr('c1c_in',-6).g(8,2).m('goby',-3).g(8,2).m('gull',(-3,9),(-6,10)).shaft(18,10).m('gull',(-8,12)).g(7).m('crab',-3)
    l.e('man',6,9,dy=6,per=3.6).e('man',17,11,dy=6,per=3.6,p=.5).e('man',28,9,dy=6,per=3.6).pearls((11,6),(12,7),(22,6),(23,7)).gap(34).g(9).m('crab',-4).cp();l.g(6)
    l.arena(30,[['goby','goby','gull'],['crab','crab'],['crab','gull','gull','goby']],plats=((4,4,5),(12,8,6),(21,4,5)));l.g(4).shaft(22,10).m('gull',(-9,9),(-8,17)).g(6).e('crumble',1,1,n=3).gap(6).e('crumble',1,2,n=3).gap(6).e('crumble',1,3,n=3).gap(6).b(0,3,4,1).gap(6).e('fish',-22,14,id='1c').b(-24,12,5,1)
    l.g(9,4).m('crab',-3).m('gull',(-5,9)).g(14,0,7).sp(-11,2).sp(-6,2).m('goby',-8).g(6);l.an((6,10),(16,13),(26,16),(36,13)).e('spinner',11,5,r=34).e('spinner',31,8,r=34,rev=1).m('gull',(21,8)).gap(42).g(9,3).cp();l.shaft(14,9).g(6)
    l.arena(34,[['crab','goby','goby'],['gull','gull','crab','gull'],['crab','crab','goby','goby']],plats=((4,4,5),(14,8,6),(25,4,5)),rw=2);l.g(5).tr('c1c_out',-3).end('b1');o.append(l)
    l=Lv('2c','2a',28,'물에 잠긴 경매장',sky='2c',water=1);l.g(12).e('start',-9).tr('c2c_in',-6).g(9,-2).m('puffer',(-4,6)).g(12,0,12).m('crab',-4).e('tuna',-8,12).g(7,-2,13).b(-5,5,3,1).g(7,2,12).m('gal',-3)
    l.b(3,5,5,1).b(11,9,5,1).b(19,5,5,1).b(27,10,5,1).g(34).m('puffer',(-26,7),(-18,12),(-10,7)).m('crab',-22,-8).pearls((-29,6),(-28,6),(-21,10),(-20,10),(-13,6),(-5,11)).g(5).gap(7).b(0,1,3,1).gap(7).b(-3,3,3,1).m('jelly',(-2,8)).gap(7).b(-3,5,3,1).gap(6).g(8,6).m('gal',-3).cp()
    l.g(5).arena(32,[['puffer','puffer','crab'],['gal','jelly'],['gal','gal','puffer','puffer']],plats=((4,4,5),(13,8,6),(23,4,5)));l.g(5,0,13).e('belt',0,0,n=16,d=-1).g(18,0,12).e('tuna',-12,12).e('tuna',-4,12,p=.5).m('crab',-2).g(8,-3,14).e('fish',-4,10,id='2c').b(-6,8,4,1)
    l.g(5);l.e('current',0,0,n=24,fy=-1).e('spinner',7,6,r=38).e('spinner',16,10,r=38,rev=1).m('jelly',(11,12)).gap(24).g(8,8).m('gal',-3).g(10,0,8).sp(-7,3).g(8,-3).m('puffer',(-4,6)).cp();l.g(5)
    l.arena(34,[['gal','puffer','jelly'],['crab','crab','gal'],['gal','gal','jelly','jelly']],plats=((4,4,5),(14,8,6),(25,4,5)),rw=2);l.g(5).tr('c2c_out',-3).end('b2');o.append(l)
    l=Lv('3c','3b',30,'별을 말리는 양식장',sky='3c',dep=9);l.g(12).e('start',-9).tr('c3c_in',-6);l.e('mov',1,0,n=4,dx=10,per=4.4).gap(16).g(6).e('bounce',3,-2).gap(7).b(-7,-4,7,2).g(8,6).m('seah',(-3,4)).an((6,10),(16,14),(26,18)).m('ray',(11,9),(21,12)).gap(31).g(9,8).m('gal',-4).cp()
    l.g(5).e('wind',0,0,n=30,fx=-1).gap(5).b(0,0,3,1).gap(7).b(-4,1,3,1).gap(7).b(-4,2,3,1).gap(7).b(-4,3,3,1).gap(4).g(7,3).m('ray',(-3,8));l.arena(32,[['seah','ray'],['jelly','jelly','gal'],['seah','seah','ray']],plats=((4,4,5),(13,8,6),(23,4,5)));l.g(5)
    l.e('man',6,9,dx=6,per=3.8).e('man',19,12,dx=6,per=3.8,p=.5).e('man',32,9,dx=6,per=3.8).m('seah',(12,4),(25,6)).e('fish',19,19,id='3c').b(17,17,5,1).gap(39).g(8).m('gal',-3).cp();l.g(6,2).e('bounce',4,-2).gap(8).b(-8,-4,8,2).g(9,7).m('seah',(-3,4)).m('jelly',(-6,8)).g(8,-3)
    l.arena(34,[['gal','ray','ray'],['seah','jelly','seah'],['gal','gal','seah','ray']],plats=((4,4,5),(14,8,6),(25,4,5)),rw=2);l.g(4).tr('c3c_out',-2).end('b3');o.append(l)
    l=Lv('4c','4a',30,'엄마의 바다밭',sky='4c',water=1);l.g(12).e('start',-9).tr('c4c_in',-6).g(9,2).m('seah',(-4,4)).g(10,-2).m('angler',-4).b(-8,7,4,1).g(7,2);l.gap(8).b(-6,2,4,1).gap(8).b(-6,4,4,1).m('jelly',(-2,9)).gap(8).b(-6,6,4,1).gap(6).g(8,7).m('hooker',-3).cp()
    l.g(5).e('current',0,0,n=28,fy=-1).e('spinner',8,7,r=40).e('spinner',19,11,r=40,rev=1).pearls((8,12),(14,9),(20,6)).gap(28).g(8,6).m('seah',(-3,5),(-6,8)).g(20).e('laundry',-9).tr('c4c_net',-12).g(6);l.arena(32,[['angler','seah'],['hooker','jelly','jelly'],['angler','angler','seah']],plats=((4,4,5),(13,8,6),(23,4,5)));l.g(5)
    l.shaft(18,10).m('jelly',(-9,8),(-8,14)).g(6).an((6,9),(17,11),(28,9)).m('seah',(12,6),(23,6)).e('fish',17,18,id='4c').b(15,16,5,1).gap(34).g(9).m('hooker',-4).g(12,0,8).sp(-9,2).sp(-4,2).g(5).cp()
    l.g(5).arena(34,[['hooker','hooker','seah'],['angler','ray','ray'],['angler','hooker','hooker']],plats=((4,4,5),(14,8,6),(25,4,5)),rw=2);l.g(5).tr('c4c_out',-3).end('b4');o.append(l)
    l=Lv('5c','5a',30,'낚싯줄이 당기는 곳',sky='5c',dep=14);l.g(14).e('start',-11).tr('c5c_in',-8).g(8).e('hookd',-3,8).m('hooker',-2).g(6,2);l.shaft(24,10).m('ray',(-9,9),(-9,17)).m('hooker',(1,0)).g(7).e('man',6,9,dy=7,per=2.8).e('man',16,11,dy=7,per=2.8,p=.5).e('hookd',11,0).e('hookd',21,0,p=.5).e('man',26,9,dy=7,per=2.8).gap(32).g(8).m('gal',-3).cp()
    l.g(5).arena(34,[['hooker','gal'],['angler','ray','ray'],['hooker','hooker','seah','seah']],plats=((4,4,5),(14,8,6),(25,4,5)));l.g(4).e('wind',0,0,n=26,fx=1).e('spinner',8,5,r=40).e('spinner',18,8,r=40,rev=1).an((5,9),(14,12),(22,9)).gap(26).g(8,2).m('hooker',-3)
    l.shaft(20,10).m('jelly',(-9,8),(-8,15)).g(7).e('mov',1,0,n=4,dx=11,per=3.8).e('hookd',7,0).e('hookd',13,0,p=.5).e('fish',9,12,id='5c').b(7,10,5,1).gap(17).g(7).m('angler',-3).cp();l.g(5)
    l.arena(36,[['hooker','hooker','ray'],['angler','gal','seah'],['hooker','angler','hooker'],['gal','gal','hooker','hooker']],plats=((4,4,5),(14,8,7),(26,4,5)),rw=3);l.g(6).tr('c5c_out',-3).end('b5');o.append(l)
    # ── 장마다 한 곳씩, 그 장에서만 쓰는 장치 ──
    l=Lv('1d','1b',30,'물탱크 마을',sky='1d');l.g(12).e('start',-9).tr('c1d_in',-6).g(8,2).tr('t_urch',-6).g(10).m('urch',-3).g(6,3).m('goby',-3).g(9).tr('t_valve',-8).e('valve',-4,0,id='a',dur=5).g(8).g(5,0,6).e('tgate',-3,0,id='a',n=6).g(6).m('crab',-2).cp('s1d')
    l.shaft(16,10).m('gull',(-8,10)).g(8).tr('t_flyf',-6).an((6,9),(16,11)).m('flyf',(8,3),(17,4)).pearls((10,6),(11,7),(19,7)).gap(24).g(8).m('urch',-3).g(6,2).e('valve',-3,0,id='b',dur=9).g(4).an((6,9)).b(9,1,4,1).gap(18).g(6).g(5,0,6).e('tgate',-3,0,id='b',n=6).g(6)
    l.arena(32,[['urch','goby'],['flyf','flyf','crab'],['urch','urch','gull']],plats=((4,4,5),(13,7,6),(23,4,5)));l.g(5).cp('s1c');l.g(5,3).g(5,3).b(4,5,4,1).e('fish',5,6.1,id='1d').b(4,9,4,1).gap(14).g(8).m('urch',-3).sp(-6,1).g(10,0,8).m('goby',-6,-3).e('valve',-1,0,id='c',dur=6)
    l.g(6,0,8).g(4,0,6).e('tgate',-2,0,id='c',n=6).g(8).m('crab',-3).an((5,8),(14,10),(23,8)).m('flyf',(9,3),(18,3)).e('spinner',19,3,r=30).gap(30).g(9).cp();l.arena(34,[['urch','crab','urch'],['flyf','flyf','flyf','goby'],['urch','crab','crab','gull']],plats=((4,4,5),(14,8,6),(25,4,5)),rw=2);l.g(5).tr('c1d_out',-3).end('1c');o.append(l)
    l=Lv('2d','2a',34,'간판 켜는 지붕',sky='2d');l.g(12).e('start',-9).tr('c2d_in',-6).g(9,2).tr('t_neon',-5).e('neon',1,0,n=5,g=0).e('neon',8,1,n=5,g=1).e('neon',15,2,n=5,g=0).gap(22).g(7,3).m('puffer',(-3,7)).g(8).tr('t_snip',-7).g(8).b(-4,0,3,2).m('snip',(-3,2)).g(7).cp('s2x')
    l.tr('c2d_mid',-6);l.e('neon',1,2,n=4,g=0).e('neon',6,4,n=4,g=1).e('neon',11,6,n=4,g=0).e('neon',16,8,n=4,g=1).pearls((3,5),(8,7),(13,9)).gap(21).g(8,9).m('snip',-3).m('gal',-6).g(6,-2);l.arena(32,[['snip','puffer'],['cuc','cuc'],['snip','snip','gal']],plats=((4,4,5),(13,7,6),(23,4,5)));l.g(5)
    l.e('neon',1,1,n=3,g=0,per=2.2).e('neon',6,3,n=3,g=1,per=2.2).an((12,9),(20,11)).e('neon',25,4,n=4,g=0,per=2.2).e('neon',31,2,n=4,g=1,per=2.2).m('puffer',(16,6)).e('fish',21,15.1,id='2d').b(20,13,4,1).gap(36).g(8).m('cuc',-3).tr('t_pot',-6).g(8).m('pot',-3).g(6).cp('s2y')
    l.shaft(16,10).m('puffer',(-8,9)).g(6).e('belt',0,0,n=10,d=-1).g(12).m('snip',-2).g(6).e('neon',0,-1,n=6,g=0,per=1.9).e('neon',7,-1,n=6,g=1,per=1.9).e('neon',14,-1,n=6,g=0,per=1.9).e('spinner',10,3,r=30).gap(21).g(8);l.arena(34,[['pot','snip'],['cuc','cuc','gal'],['pot','snip','gal','puffer']],plats=((4,4,5),(14,8,6),(25,4,5)),rw=2);l.g(5).end('2c');o.append(l)
    l=Lv('3d','3a',32,'구름 위 화물선로',sky='3d',dep=9);l.g(12).e('start',-9).tr('c3d_in',-6).g(10).tr('t_cart',-6).e('cart',0,0,n=46).an((22,10)).pearls((10,4),(11,5),(12,4),(24,4),(25,5),(26,4),(36,4),(37,5)).m('ray',(18,8),(34,9)).e('spinner',30,6,r=24).gap(46).g(10,-1).m('snip',-3).g(6,2).cp()
    l.tr('t_cannon',-5).g(4).e('cannon',4,2,a0=-.95).gap(20).b(-4,1,5,1).gap(2).e('cannon',1,3,a0=-2.2,a1=-.7,per=2.4).pearls((8,9),(9,10),(10,10)).gap(20).g(9,3).m('ray',(-4,8)).m('gal',-3).g(6);l.arena(32,[['snip','ray'],['flyf','flyf','flyf'],['seah','snip','ray']],plats=((4,4,5),(13,8,6),(23,4,5)));l.g(6)
    l.e('cart',0,0,n=60,v=250).e('hookd',18,-1,p=.2).e('hookd',34,-1,p=.6).e('hookd',48,-1).m('flyf',(12,3),(28,3),(42,3)).pearls((8,4),(22,5),(23,5),(39,5),(52,4)).e('fish',30,9,id='3d').gap(60).g(10,-1).m('pot',-3).cp();l.g(6)
    l.e('cannon',3,2,a0=-1.35).gap(6).b(0,10,6,1).e('cannon',9,12,a0=-2.4,a1=-.7,per=2.2).gap(26).g(9,8).m('snip',-2).m('ray',(-4,9)).g(6);l.arena(34,[['pot','ray'],['snip','snip','flyf','flyf'],['gal','seah','pot']],plats=((4,4,5),(14,8,6),(25,4,5)),rw=2);l.g(5).tr('c3d_out',-3).end('3c');o.append(l)
    l=Lv('4d','4a',34,'가라앉은 운동회',sky='4d',water=1);l.g(12).e('start',-9).tr('c4d_in',-6).g(9,2).tr('t_turt',-7).g(10).m('turt',-6).sp(-2,1).g(14).sp(-13,12).g(8).m('seah',(-3,5)).cp('s4x')
    l.tr('t_bub',-6).g(6).e('bub',-3,0,h=17).gap(3).b(-3,0,3,1).g(6,14).m('jelly',(-3,7)).g(8).tr('t_eelg',-7).g(14).m('eelg',-9,-3).g(6);l.gap(4).b(0,0,3,1).e('bub',1,1,h=14).gap(10).e('bub',0,3,h=14,p=.5).pearls((2,9),(3,11),(4,13)).gap(10).g(8,6).m('angler',-3).cp()
    l.arena(32,[['eelg','jelly'],['turt','seah'],['eelg','eelg','angler']],plats=((4,4,5),(13,8,6),(23,4,5)));l.g(6).tr('t_doll',-5).g(12).m('doll',-3).e('fish',-7,13.1,id='4d').b(-9,11,5,1).e('bub',-10,0,h=9).g(8,3).m('jelly',(-3,8)).g(10).m('eelg',-5).g(6)
    l.arena(34,[['doll','seah'],['turt','eelg','jelly'],['doll','doll']],plats=((4,4,5),(14,8,6),(25,4,5)),rw=2);l.g(5).cp('s4y').mid(4,40,((6,4,6),(17,7,6),(28,4,6))).tr('c4d_out',-3).end('4c');o.append(l)
    l=Lv('5d','5a',34,'달의 그늘',sky='5d',dep=14);l.g(12).e('start',-9).tr('c5d_in',-6).g(10).tr('t_tide',-6).e('tide',0,0,n=34).b(8,2,4,1).b(18,6,4,1).b(27,9,4,1).pearls((14,8),(15,9),(23,12)).gap(34).g(8,10).m('eelg',-3).g(10).m('doll',-3).cp('s5x')
    l.g(4).e('tide',0,0,n=40,per=5).e('spinner',10,4,r=34).e('spinner',26,8,r=34,rev=1).b(6,1,3,1).b(16,4,3,1).b(24,8,3,1).b(33,5,3,1).m('ray',(20,10)).gap(40).g(8,3).m('hooker',-3).g(6);l.arena(34,[['doll','hooker'],['eelg','eelg','ray'],['doll','snip','hooker']],plats=((4,4,5),(14,8,6),(25,4,5)));l.g(5)
    l.shaft(18,10).m('ray',(-8,10)).g(6).e('cannon',4,2,a0=-1.1).gap(8).e('tide',0,0,n=40,per=4.6).an((6,14),(16,18),(26,14)).e('hookd',11,9).e('hookd',21,9,p=.5).e('fish',17,24.1,id='5d').b(16,22,4,1).gap(34).g(9,8).m('doll',-3).cp()
    l.arena(36,[['doll','doll'],['pot','snip','hooker','hooker'],['doll','angler','eelg']],plats=((4,4,5),(14,8,7),(26,4,5)),rw=3);l.g(6).end('5c');o.append(l)
    # 이미 있는 맵에도 새 얼굴을 섞는다
    MIX={'1c':[['urch','gull'],['flyf','flyf','crab']],'2c':[['cuc','snip'],['pot','cuc','gal']],'3a':[['snip','ray'],['flyf','flyf','snip','gal']],'3b':[['flyf','flyf','seah'],['snip','seah','ray']],'3c':[['pot','ray'],['snip','snip','seah']],'4a':[['turt','jelly'],['eelg','eelg','seah']],'4b':[['eelg','hooker'],['pot','hooker','jelly']],'4c':[['doll','seah'],['doll','turt','hooker']],'5a':[['doll','hooker'],['snip','doll','ray']],'5b':[['eelg','eelg','hooker'],['pot','hooker','ray'],['doll','gal','snip']],'5c':[['doll','doll'],['snip','snip','doll','angler']]}
    for l in o:
        a=[e for e in l.E if e['t']=='arena']
        for e,w in zip(a,MIX.get(l.id,[])): e['waves']=e['waves'][:-1]+[w]+e['waves'][-1:]
    import levels2 as L2
    n,NX=L2.add();o+=n;n,N3=L2.more();o+=n;NX={**NX,**N3};import levels3 as L3,levels4 as L4;L4.ext(o);n,N3=L3.more3();o+=n;NX={**NX,**N3};L2.fix(o);L4.thin(o)
    for l in o:
        for e in l.E:
            if e['t']=='exit' and l.id in NX: e['to']=NX[l.id]
    W1={'1a':[[['goby','star'],['gull','goby','star']],[['crab','star'],['herm','goby'],['crab','gull','star']]],'1b':[[['goby','herm'],['urch','gull','gull'],['crab','star','herm']]],'2a':[[['puffer','goby','star'],['squid','gal']],None],'3a':[None,[['ray','squid','jelly'],['gal','sunf'],['snip','gal','jelly','ray']]],'4b':[[['hooker','squid'],['angler','ray','ray'],['hooker','sunf']]],'4a':[[['seah','squid'],['turt','jelly'],['angler','squid','squid']]],'5a':[[['hooker','star'],['squid','squid','hooker'],['hooker','sunf']]]}
    for l in o:
        a=[e for e in l.E if e['t']=='arena']
        for e,w in zip(a,W1.get(l.id,[])):
            if w: e['waves']=w
    for i,(th,nm,w,k) in enumerate((('1b','등대지기',44,{}),('2a','경매사',42,{}),('3a','막차',56,dict(rain=1)),('4a','물숨',42,dict(water=1)),('5a','낚시꾼',44,{}))):
        l=Lv(f'b{i+1}',th,30,nm,boss=i+1,**k);l.g(w-3).e('start',-w+8).e('boss',-12);l.G[:,l.x-1]=1;l.x=w
        if i==0: l.G[26+OFF,6:11]=2;l.G[26+OFF,32:37]=2
        if i==1: l.G[26+OFF,5:10]=2;l.G[22+OFF,17:24]=2;l.G[26+OFF,31:36]=2
        if i==2: l.G[26+OFF,8:14]=2;l.G[23+OFF,24:32]=2;l.G[26+OFF,42:48]=2;l.E+=[dict(t='an',x=19*16,y=(18+OFF)*16),dict(t='an',x=37*16,y=(18+OFF)*16)]
        if i==4: l.G[25+OFF,4:9]=2;l.G[25+OFF,34:39]=2;l.E+=[dict(t='an',x=14*16,y=(19+OFF)*16),dict(t='an',x=30*16,y=(19+OFF)*16)]
        o.append(l)
    return o
def show(l):
    g=l.G[:,:l.x];r=[''.join(' #=^'[c] for c in row) for row in g];print(l.id,l.x,'칸, 적',sum(1 for e in l.E if e.get('mob')));return r
if __name__=='__main__':
    for l in all(): show(l)
