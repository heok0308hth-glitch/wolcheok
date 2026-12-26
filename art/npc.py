from props import *
import sys
for a in [('ylw','#5a3010','#a86c1c','#e8b038','#ffe48c'),('teal','#0c2c38','#1c5460','#3c8c8c','#8cccb8'),('olive','#1e2418','#3c4a2c','#6c7c48','#a8b478'),('plum','#24102c','#48245a','#7c4488','#b480b4'),('straw','#5a3c20','#a07838','#dcb868','#fff0b0'),('nvy','#0a1026','#18244c','#2c4478','#5c80ac'),('pnk','#6c2844','#b05070','#e88898','#ffc8c4'),('ghost','#1c5c74','#48a0ac','#94dcd4','#e8fff4')]: mat(*a)
for a in [('ylwd','#4a2410','#8c5414','#cc9428','#f4cc60'),('mcld','#5c5468','#948c94','#c8c0b8','#f0e8d8'),('tealh','#143c44','#2c7074','#64b0a4','#c0ecd4'),('nvyl','#1c2c58','#34508c','#6088c0','#a4c8e4'),('strwd','#4c2c18','#8c6430','#c89c54','#ecd494'),('indg','#141a3c','#26386c','#44629c','#7ca0c8'),('blk2','#0c0c18','#1c1c30','#343450','#5c5c7c'),('lips','#5c2430','#8c3c44','#bc5c58','#dc8478')]: mat(*a)
TRIM={'mcl':'mcld','ylw':'ylwd','nvy':'nvyl','teal':'tealh','straw':'strwd','olive':'btl','plum':'pnk','pnk':'mcl','ghost':'mcl','orange':'ylw'}
def person(q,o):
    """사람. 옷감이 겹치고 접히는 자리, 여밈·주머니·단추·소매 끝까지 따로 만든다. 눈은 모자 그늘 속"""
    S=dict(leg=o.get('leg',17),tor=o.get('tor',13),sh=o.get('sh',4),hip=2,arm=6.6,nk=5.4,ank=2.4);J=body(q,S);s=Sc();u=J['up'];f=np.array([u[1],-u[0],0]);nk=J['neck'];pel=J['pel'];Z=np.array([0,0,1.]);c,cd=o['coat'],o.get('coat2',o['coat']);bw=o.get('bw',4);tr=o.get('trim',TRIM.get(c,'mcl'));small=S['leg']<12
    def leg(hp,kn,an,fa,z):
        m=o.get('leg_','trs');s.grp();s.cap(m,hp,kn,2.5,2.0,no=.25,nf=.5);s.cap(m,kn,an+np.array([0,1.8,0]),2.0,1.8,k=.8,no=.25,nf=.6)
        if not small:
            s.grp()
            for i in range(3 if o.get('wrap') else 1): s.push(along(an+np.array([0,2.8+i*1.6,0]),kn));s.tor(o.get('wrap') or m,(0,0,0),1.85-.08*i,.42,M=Rx(90));s.pop()
        b=o.get('boot','btl');s.grp();s.push(T(*an)@Rz(fa));s.cone(b,(0,2.4,0),1.9,2.3,2.4);s.cap(b,(0,-.4,0),(3.3,-1.0,0),1.8,1.45,k=1);s.grp();s.tor(b,(0,4.6,0),2.1,.45,M=Rx(90));s.grp();s.box('ink',(1.3,-2.1,0),(3.4,.55,1.8),.3);s.pop()
    leg(J['pL'],J['kL'],J['aL'],J['fa'][1],-1);leg(J['pR'],J['kR'],J['aR'],J['fa'][0],1)
    def arm(sh,el,ha,z):
        s.grp();s.cap(cd,sh,el,2.5,2.1,no=.3,nf=.5);s.cap(cd,el,ha,2.1,2.25,k=.7,no=.3,nf=.55);d=(ha-el)/max(np.linalg.norm(ha-el),1e-6)
        s.grp();s.push(along(ha-d*2.0,ha));s.cyl(o.get('cuff',TRIM.get(cd,'mcl')),(0,0,0),2.35,.85,.35);s.pop()
        s.grp();s.sph('skin2',ha+d*.7,1.75);s.cap('skin2',ha+d*.8,ha+d*1.9+f*.5,1.0,.8,k=.4)
    arm(J['sL'],J['eL'],J['hL'],-1)
    # 몸통: 어깨가 넓고 허리가 잘록한 두 덩이, 그 위에 여밈과 주머니
    s.grp();s.cap(c,nk-u*2.8,pel+u*4.2,bw*1.04,bw*.96,no=.25,nf=.35,**o.get('pat',{}));s.cap(c,pel+u*4,pel+u*.6,bw*.96,bw*o.get('belly',1.05),k=1.4,no=.25,nf=.35,**o.get('pat',{}));L_=o.get('skirt',0) or 2.6
    # 옷자락: 주름이 잡힌 네 폭
    s.grp();r1=bw*(1.02+.028*L_)+.5;w=.5+.5*math.sin(q.get('lean',0)*.25)
    for a,z,l in((-15,-2.2,.96),(13,-1.8,1.0),(-12,2.2,1.0),(15,2.0,.94),(0,2.9,1.03),(0,-2.8,.98)):
        d=-u*math.cos(math.radians(a*.75))+f*math.sin(math.radians(a*.75));p0=pel+u*1.8+Z*z*.5+f*(a*.035);s.cap(c,p0,p0+d*(L_+1.2)*l,bw*.74,bw*(.50+.016*L_)+.35,k=.9,no=.3,nf=.4)
    s.grp()
    for a,z in((-14,-2.2),(14,-1.8),(-11,2.5),(15,2.2),(0,3.1)): d=-u*math.cos(math.radians(a*.75))+f*math.sin(math.radians(a*.75));p0=pel+u*1.8+Z*z*.6+f*(a*.04)+d*(L_+1.8);s.sph(tr,tuple(p0),bw*.50+.5)
    A_=f*(bw+.12);s.grp();s.cap(tr,nk-u*2.4+A_*.96,pel-u*(L_*.5)+A_*1.12,.62,.62)
    if not o.get('apron'): s.grp();[s.sph(o.get('btn','brass'),tuple(nk-u*(3.6+i*2.7)+A_*1.1+Z*.9),.62) for i in range(3 if not small else 2)]
    s.grp();s.push(along(nk-u*1.0,nk+u*1));s.cone(tr,(0,.2,0),bw*.86,2.7,1.2,th=.55);s.pop()
    if not small and not o.get('apron'): s.grp();s.push(along(pel+u*.6+f*1.0+Z*(bw+.1),pel+u*3,Z));s.box(c,(0,0,0),(1.7,1.4,.5),.25);s.pop();s.grp();s.cap(tr,pel+u*2.0-f*.6+Z*(bw+.5),pel+u*2.0+f*2.6+Z*(bw+.4),.5)
    if o.get('belt'): s.grp();s.push(along(pel+u*2.2,pel+u*4,Z));s.cyl(o['belt'],(0,0,0),bw+.62,.95,.3);s.pop();s.grp();s.box('brass',tuple(pel+u*2.2+f*(bw+.8)),(.5,1.1,1.1),.2)
    if o.get('apron'):
        ap=o['apron'];s.grp();s.push(along(pel-u*(L_*.75+1)+f*(bw+.35),nk-u*4+f*(bw+.1),f));s.box(ap,(0,3.4+L_*.38,0),(3.9,3.6+L_*.38,.55),.5,no=.25,nf=.4);s.box(ap,(0,9.6+L_*.7,0),(2.7,2.6,.5),.4,k=.6);s.grp();s.box(TRIM.get(ap,'mcld'),(0,5.2+L_*.4,.62),(2.2,1.5,.2),.2);s.pop();s.grp();s.push(along(pel+u*2.6,pel+u*4,Z));s.cyl(ap,(0,0,0),bw+.4,.5,.2);s.pop();s.grp();s.cap(ap,pel+u*2.4-f*(bw+.3),pel-u*3.4-f*(bw+1.6)+Z,.7,.45)
    if o.get('bag'): s.grp();s.cap('btl',nk-u*1.2-f*2.4+Z*2.6,pel+u*3+f*3.2+Z*2.6,.62);s.grp();s.box(o['bag'],tuple(pel+u*0-f*1.6+Z*5.2),(4.8,3.8,1.9),.8);s.grp();s.box(o['bag'],tuple(pel+u*1.6-f*1.6+Z*6.6),(5.0,2.0,1.0),.6);s.grp();s.box('brass',tuple(pel+u*.0-f*1.6+Z*7.5),(.9,.8,.3),.1)
    if o.get('pack'): s.grp();s.box(o['pack'],tuple(pel+u*8-f*(bw+3.2)),(2.6,5.0,3.4),1.2);s.grp();s.cap(TRIM.get(o['pack'],'btl'),pel+u*13.4-f*(bw+3.2)-Z*3.4,pel+u*13.4-f*(bw+3.2)+Z*3.4,1.7);s.grp();s.cap('btl',nk-u*1+Z*2.8-f*2,pel+u*5+Z*2.9-f*2.4,.55)
    if o.get('muf'): m=o['muf'];s.grp();s.push(along(nk-u*.8,nk+u*2));s.tor(m,(0,.5,0),3.0,1.5,M=Rx(90),no=.3,nf=.6);s.tor(m,(0,2.0,0),2.6,1.1,M=Rx(90)@Rx(8),k=.4);s.pop();s.grp();b=1.4*math.sin(q.get('lean',0)*.8);s.cap(m,nk-f*2.7+Z*1.6,nk-f*4.9-u*5+Z*2.2,1.5,1.35);s.cap(m,nk-f*4.9-u*5+Z*2.2,nk-f*(5.6+b)-u*9.4+Z*2.4,1.35,1.0,k=.7);s.grp();s.sph(TRIM.get(m,'mcl'),tuple(nk-f*(5.6+b)-u*9.8+Z*2.4),1.15)
    # 머리: 턱·코·귀·머리칼 가닥
    fc=o.get('face','skin2');s.push(T(*J['head'])@Rz(J['ha']));s.grp();s.ell(fc,(.6,.2,0),(4.4,4.6,4.2));s.ell(fc,(1.6,-2.4,0),(2.9,2.6,2.9),k=1.4)
    if fc!='void': s.sph(fc,(5.0,-.9,0),.95,k=.5);s.grp();s.cap('lips',(4.1,-3.0,-.7),(4.0,-3.05,1.4),.36);s.grp();s.ell(fc,(-.4,-.6,4.2),(1.1,1.5,.7))
    hr=o.get('hair','blk');s.grp();s.ell(hr,(-1.5,.7,0),(4.3,4.8,4.9),no=.3,nf=.8)
    for a,b_,r in(((-3.6,-1.5,3.0),(-4.6,-5.2,2.6),1.3),((-4.4,-1,0),(-5.4,-5.6,.2),1.5),((-1.4,-1.0,4.6),(-1.8,-4.6,4.4),.95)): s.cap(hr,a,b_,r,r*.55,k=.6)
    if o.get('bun'): s.grp();s.sph(hr,(-5.6,1.4,0),2.5,no=.4,nf=.7);s.grp();s.cap('brass',(-7.6,3.2,-1.5),(-4.2,.4,1.5),.4)
    if o.get('braid'): s.grp();s.rope(hr,(-4.6,-2.4,1.4),(-6.0,-11,2.4),1.45,1.0,amp=.6,tw=.9);s.grp();s.sph('verm',(-6.1,-11.4,2.4),1.2)
    if o.get('beard'): s.grp();s.ell('muf',(2.6,-4.0,0),(3.0,3.4,3.3),no=.5,nf=.55);s.cap('muf',(2.6,-5.6,0),(3.6,-8.6,0),2.0,.7,k=1,no=.4,nf=.6);s.grp();s.cap('muf',(4.4,-1.9,-1.4),(4.2,-2.4,1.9),.75)
    h=o['hat'];hc=o.get('hc','straw');tc=TRIM.get(hc,'mcl')
    if h in('straw','sou'):
        n=9.8 if h=='straw' else 9.0;s.grp();s.cone(hc,(-.2,3.3,0),n,3.8,1.9,th=.62,pat=13 if h=='straw' else 0,m2=tc,pp=(1.9,0,.55));s.grp();s.tor(tc,(-.2,1.5,0),n-.1,.62,M=Rx(90));s.grp();s.ell(hc,(-.2,5.2,0),(4.2,2.5,4.2),no=.2);s.grp();s.cyl(o.get('band','verm'),(-.2,4.9,0),4.35,.75,.25)
        if o.get('band','verm') and h=='straw': s.grp();s.cap(o.get('band','verm'),(-4.2,4.6,1.5),(-8.0,2.4,2.4),.8,.5)
        s.grp();s.cap('rope',(1.4,1.6,4.2),(1.9,-4.6,1.8),.32)
    elif h=='cap': s.grp();s.ell(hc,(-.5,3.2,0),(5.3,3.7,5.2));s.grp();s.cyl(o.get('band',tc),(-.4,2.2,0),5.25,.8,.3);s.grp();s.ply('ink',[(3,2.3),(9.6,1.0),(9.9,.2),(3,1.0)],3.9,r=.45);s.grp();s.sph('brass',(4.9,3.9,0),1.15);s.grp();s.sph(hc,(-.5,6.8,0),.8)
    elif h=='towel': s.grp();s.tor(hc,(-.1,2.5,0),4.35,1.55,M=Rx(90)@Rx(6),no=.4,nf=.6);s.ell(hc,(-.7,3.6,0),(4.6,2.9,4.7),k=1,no=.3,nf=.5);s.grp();s.sph(hc,(-5.0,3.0,.8),1.5);s.ply(hc,[(-5,3.4),(-9,5.4),(-8.6,1.8)],.8,r=.4);s.ply(hc,[(-5,2.8),(-9.4,-.4),(-7.2,-2.4)],.8,r=.4,p=(0,0,1))
    elif h=='ear': s.grp();s.ell(hc,(-.4,3.0,0),(5.5,4.3,5.5),pat=1,m2=tc,pp=(2.4,0,.5));s.grp();s.tor('muf',(-.2,1.4,0),5.2,1.1,M=Rx(90),no=.5,nf=.7);s.grp();s.sph('muf',(-.6,-1.8,4.9),2.5,no=.4,nf=.6);s.sph('muf',(-.6,-1.8,-4.9),2.5);s.grp();s.sph('muf',(-.4,7.9,0),2.2,no=.5,nf=.7)
    elif h=='sun': s.grp();s.cone(hc,(-.2,3.0,0),9.4,4,1.7,th=.6,no=.3,nf=.25);s.grp();s.tor(tc,(-.2,1.4,0),9.3,.6,M=Rx(90));s.grp();s.ell(hc,(-.2,5,0),(4.3,2.8,4.3));s.grp();s.cyl(tc,(-.2,4.6,0),4.5,.9,.3);s.grp();s.sph('verm',(1.6,5.0,4.2),1.6);s.sph('gold',(1.6,5.0,5.3),.7);s.grp();s.ply('muf',[(-3,2),(-6.8,-6.4),(-1.4,-7.4),(.6,1)],4.4,r=.5)
    elif h=='fed': s.grp();s.cone(hc,(-.2,3.4,0),7.6,4.4,1,th=.65);s.grp();s.cone(hc,(-.2,6,0),4.6,3.5,2.3,no=.2);s.grp();s.cyl(o.get('band','ink'),(-.2,4.8,0),4.7,.85,.2);s.grp();s.ply('verm',[(-1,5),(-3.4,10.4),(-4.6,9.6),(-3,5)],.4,r=.2,p=(0,0,4.6))
    elif h=='visor': s.grp();s.ell('blk',(-1.6,3.2,0),(4.7,4.0,5.3),no=.7,nf=.7);[s.sph('blk',(x,y,z),1.9,k=.4) for x,y,z in((-4,5.6,2),(-1,7,1),(1.4,5.8,2.6),(-5.6,2.6,1))];s.grp();s.ply(hc,[(1,3.8),(10.4,2.6),(10.6,1.6),(1,2.4)],4.8,r=.4);s.tor(hc,(0,3,0),4.7,.7,M=Rx(90))
    s.grp();s.ell('void' if fc=='void' else 'blk2',(2.9,1.3,0),(2.4,1.5,3.7))
    if o.get('glass') : s.grp();s.tor('brass',(4.6,.6,2.0),1.35,.35,M=Ry(62));s.grp();s.sph('glow',(4.5,.6,2.1),.7)
    s.pop();arm(J['sR'],J['eR'],J['hR'],1);p=o.get('prop')
    if p=='rod': s.push(T(*J['hR'])@Rz(-14));s.grp();rod(s);s.pop()
    elif p=='lantern': H=J['hR'];s.grp();s.cap('iron',H,H-[0,3,0],.5);s.grp();s.cone('iron',tuple(H-[0,4,0]),2.7,.7,.9);s.grp();s.cyl('glow',tuple(H-[0,7.2,0]),2.0,2.5,.5);s.grp();[s.cap('iron',H+np.array([math.cos(a)*2.2,-4.6,math.sin(a)*2.2]),H+np.array([math.cos(a)*2.2,-9.8,math.sin(a)*2.2]),.32) for a in(.7,2.3,3.9,5.5)];s.grp();s.cyl('iron',tuple(H-[0,10.2,0]),2.7,.7,.2)
    elif p=='flag': s.push(T(*J['hR'])@Rz(-20));s.grp();s.cyl('wood',(0,6,0),.7,10,.2);s.grp();s.ply('verm',[(0,16),(9,14.5),(8,10.6),(0,9)],.6,r=.2);s.grp();s.sph('brass',(0,16.6,0),1);s.pop()
    elif p=='cane': H=J['hR'];s.grp();s.cap('wood',H+[0,1.5,0],H+[2,-16,0],.85,no=.3,nf=.6);s.grp();s.arc('wood',tuple(H+[-1.4,1.6,0]),1.8,.8,1.5) if 0 else s.sph('wood',tuple(H+[-.4,2.2,0]),1.4)
    elif p=='letter': s.push(T(*J['hR'])@Rz(-20));s.grp();s.box('mcl',(0,3,0),(3.8,2.8,.4),.2);s.grp();s.cap('mcld',(-3.4,5.2,.6),(0,2.8,.6),.3);s.cap('mcld',(3.4,5.2,.6),(0,2.8,.6),.3);s.grp();s.sph('verm',(0,2.6,.7),1.0);s.pop()
    elif p=='net':
        s.push(T(*J['hR'])@Rz(-12));s.grp();s.cyl('wood',(0,4,0),.85,15,.2);s.grp();s.tor('steel',(0,23.4,0),5,.62);s.grp();[s.cap('rope',(math.cos(a)*4.4,23.4+math.sin(a)*4.4,0),(math.cos(a+2.4)*4.2,22.4+math.sin(a+2.4)*4.6,-2.6),.24) for a in(0,.9,1.8,2.7,3.6,4.5,5.4)];s.pop()
    elif p=='bowl': H=J['hR'];s.grp();s.ell('brass',tuple(H+[1.8,1.9,0]),(3.3,2.0,3.3));s.grp();s.tor('gold',tuple(H+[1.8,3.0,0]),2.7,.5,M=Rx(90));s.grp();s.ell('gold',tuple(H+[1.8,3.0,0]),(2.1,.9,2.1))
    elif p=='fan': s.push(T(*J['hR'])@Rz(-30));s.grp();s.cone('awr',(0,5,0),.6,4.8,3.6,pat=10,m2='mcl',pp=(14,.35));s.grp();s.sph('wood',(0,1,0),1);s.pop()
    return s
WHO={'dalsu':dict(wrap='rope',coat='mcl',coat2='nvy',hat='cap',hc='mcl',leg=16,muf='nvy',leg_='nvy',belt='btl',prop='net'),'granny2':dict(bun=1,hair='muf',coat='olive',hat='towel',hc='verm',leg=12,tor=11,skirt=9,bw=4.8,belly=1.2,apron='awr'),
'yeon':dict(bun=1,coat='plum',hat='sun',hc='pnk',leg=18,skirt=11,muf='gold',belt='gold',apron='mcl'),'gu':dict(glass=1,pack='wood',coat='olive',coat2='btl',hat='fed',hc='btl',beard=1,leg=13,tor=12,bag='btl',prop='lantern'),
'clear':dict(coat='nvy',coat2='nvy',hat='cap',hc='ylw',muf='ylw',leg=19,skirt=4,prop='letter',belt='brass'),'chunsam':dict(pack='teal',coat='orange',coat2='ylw',hat='straw',leg=10.5,tor=9.5,sh=3,bw=3.8,leg_='olive'),
'seon':dict(coat='nvy',hat='cap',hc='mcl',beard=1,skirt=12,bw=5.2,belly=1.15,leg_='nvy',belt='brass',prop='cane'),
'chunbae':dict(wrap='rope',pack='btl',coat='ylw',coat2='orange',hat='straw',bw=5.4,belly=1.25,prop='rod',pat=dict(pat=5,m2=-60,pp=(5,5,.16)),leg_='olive',belt='btl'),
'keeper':dict(glass=1,hair='muf',coat='olive',hat='sou',hc='olive',beard=1,prop='lantern',skirt=12,bw=4.6),'sora':dict(braid=1,coat='nvy',hat='cap',hc='verm',bag='btl',muf='verm',prop='letter',leg=18.5),
'vendor':dict(coat='teal',hat='towel',hc='muf',apron='awr',bw=5.2,belly=1.15,prop='net'),'dongji':dict(braid=1,coat='pnk',hat='ear',hc='pnk',leg=10,tor=9.5,sh=3,muf='mcl',prop='bowl',bw=3.8,skirt=5),
'gwak':dict(coat='nvy',hat='cap',hc='nvy',belt='brass',prop='flag',muf='muf',leg=19,skirt=9),'haesong':dict(wrap='rope',coat='mcl',hat='sun',hc='straw',prop='net',leg_='awb',apron='awb'),
'ijang':dict(coat='ghost',hat='fed',hc='ghost',prop='cane',beard=1,skirt=8,leg_='ghost',boot='ghost',hair='ghost'),'banjang':dict(coat='ghost',hat='visor',hc='cor1',prop='fan',bw=5,belly=1.2,leg_='ghost',boot='ghost',hair='ghost',skirt=6),
'granny':dict(bun=1,hair='muf',coat='plum',hat='towel',hc='mcl',leg=13,tor=11,skirt=9,prop='bowl',bw=4.8,belly=1.15,apron='mcl'),'mom':dict(bun=1,coat='mcl',hat='towel',hc='mcl',leg=18,skirt=11,leg_='suit',boot='ink',bw=4.2,belt='btl')}
# 사람마다 다른 버릇. 한 바퀴의 뒤쪽 절반에서 한 번씩 나온다
def bump(t,a,b): k=(t-a)/(b-a);return math.sin(math.pi*k)**2 if 0<k<1 else 0
def _ch(q,t): k=bump(t,.45,.95);q['hr']=(4+1.5*k,-6.5+3.2*k,3);q['lean']-=5*k;q['ht']-=5*k          # 낚싯대를 추켜올려 끝을 본다
def _ke(q,t): k=bump(t,.4,1);q['hr']=(4+4*k,-6.5+7.5*k,3);q['ht']-=8*k;q['lean']+=2*k                 # 등불을 들어 멀리 비춘다
def _so(q,t): k=bump(t,.35,.95);q['hr']=(4+1*k,-6.5+5*k,3);q['hl']=(2+4*k,-9.2+7*k,-1.4);q['ht']+=9*k      # 봉투의 주소를 확인한다
def _ve(q,t): k=sn(t*2);q['hr']=(5+2*k,-5.5+1.2*cs(t*2),3);q['tw']=7*k;q['lean']+=1.5*k                  # 뜰채로 수조를 젓는다
def _do(q,t): k=abs(sn(t*2))*(t>.5);q['py']+=0;q['cy']=3.4*k;q['fr']=(3,0,-14*k);q['fl']=(-2.4,0,-14*k);q['hl']=(2-2*k,-8+3*k,-3)   # 깡충깡충
def _gw(q,t): k=bump(t,.45,.95);q['hr']=(4+1*k,-6.5+9*k,3);q['tw']-=8*k;q['ht']-=4*k                   # 깃발을 든다
def _ha(q,t): k=bump(t,.4,1);q['py']-=3.2*k;q['lean']+=16*k;q['hr']=(4+3*k,-6.5-2*k,3);q['ht']+=6*k         # 허리를 숙여 바닥을 살핀다
def _ij(q,t): k=bump(t,.5,1);q['ht']+=10*k;q['lean']+=3*k                                          # 꾸벅 존다
def _ba(q,t): k=sn(t*4);q['hr']=(5.5,-3+1.7*k,3);q['ht']-=2                                        # 부채질
def _gr(q,t): q['hl']=(5+1.6*cs(t*2),-6.2+1.0*sn(t*2),0);q['ht']+=6;q['lean']+=3                       # 사발을 젓는다
def _mo(q,t): k=bump(t,.35,1);q['hl']=(4*k+2,-9.2+11*k,-1.4);q['ht']-=9*k                             # 손차양으로 수면을 본다
ACT=dict(dalsu=_ve,granny2=_gr,yeon=_so,gu=_ha,clear=_so,chunsam=_do,seon=_ij,chunbae=_ch,keeper=_ke,sora=_so,vendor=_ve,dongji=_do,gwak=_gw,haesong=_ha,ijang=_ij,banjang=_ba,granny=_gr,mom=_mo)
def whalet(t): s=Sc();s.push(T(0,sn(t)*1.5,0));s.grp();s.ell('tuna',(0,0,0),(18,10,9));s.ell('mcl',(3,-4,0),(15,6,7.6),k=2,pat=1,m2=-60,pp=(2,0,.6));s.ply('tuna',[(-15,2),(-28,9+sn(t)*4),(-24,2),(-28,-3+sn(t)*4),(-15,-3)],2,r=.8);s.grp();s.push(T(2,-5,8)@Rz(-30+sn(t)*16));s.ply('tuna',[(2,2),(-4,-10),(-8,-10),(-3,2)],1.2,r=.5);s.pop();s.grp();s.sph('void',(11,.6,6.6),1.5);s.pop();return s
if __name__=='__main__':
    A=Atlas(2048);v=[]
    for n,o in WHO.items():
        H_=o.get('prop')
        def pose(t,talk=0):
            b=sn(t);c=sn(t-.13);d=sn(t-.24);q=P(py=-.7+.6*b,px=.3*sn(t+.1),lean=(3 if n!='ijang' else 12)-1.1*c,tw=1.6*c,hr=(4 if H_ else 1.5,(-6.5 if H_ else -9.6)+.8*c,3),hl=(2,-9.2+.7*c,-1.4),fr=(3,0,0),fl=(-2.4,0,0),ht=1.8*d);e=ACT.get(n)
            if talk: q.update(ht=q['ht']+3.4*sn(2*t)+1.5,lean=q['lean']+1.6*sn(t),hl=(5.5+1.6*sn(2*t+.1),-3.4+2.2*sn(t+.2),-1.0),py=q['py']+.4*sn(2*t))
            elif e: e(q,t)
            return q
        fr=[(n,pose(i/20),30) for i in range(20)]+[(n+'_t',pose(i/12,1),30) for i in range(12)]+[(n+'_r',pose(0),y) for y in(56,80)]
        if n in('ijang','banjang','chunbae','chunsam'): # 물속에서는 서 있지 않고 떠서 헤엄친다. 버릇은 그대로
            k_=o.get('leg',17)/17
            def wt(t,talk=0):
                q=pose(t,talk);sl={'ijang':.7,'banjang':.9,'chunbae':1,'chunsam':1.25}[n];c=cs(t);s_=sn(t);q.update(py=1.6+1.2*sn(2*t)*sl,lean=q['lean']+5+2*s_,tw=7*s_,fr=((2.6+4.2*c*sl)*k_,(3+2.6*s_*sl)*k_,-40+20*s_),fl=((-1.6-4.2*c*sl)*k_,(3.2-2.6*s_*sl)*k_,-46-20*s_))
                if not talk: q['hl']=(-4.6-2*cs(2*t),-3.4+2*sn(2*t+.1),-4.6)
                return q
            fr+=[(n+'_w',wt(i/24),26) for i in range(24)]+[(n+'_wt',wt(i/16,1),26) for i in range(16)]
        for i,(nm_,q,yw) in enumerate(fr):
            g=raw(person(q,o),120,120,50,96,1/1.12,yw,5);rgb,nm=shade(g);A.add(nm_,rgb,nm,50,96)
            if i==0: v.append(rgb)
    for i in range(16): rgb,nm=shade(raw(whalet(i/16),70,50,36,25,1,24,6));A.add('whalet',rgb,nm,36,25);v.append(np.pad(rgb,((60,0),(0,40),(0,0)))) if i==0 else 0
    print(A.save('../web/assets/npc'));sheet(v,3,6).save('out/npc.png')
