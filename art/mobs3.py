"""셋째 어획: 소라게·불가사리·오징어·개복치 → out/mob3, 물고기 동료와 길 여는 장치 → web/assets/gim"""
from mobs2 import *
from env1 import boat,lighthouse
from props import buoy,crates
for a in [('hsh','#3c1c24','#7c3c3c','#c87858','#f0c890','#fff0c8'),('hsb','#5c2c20','#a85438','#e88c5c','#ffd0a0'),('st1','#5c1420','#a82c30','#e86044','#ffb078','#ffe8b8'),('st2','#7c3440','#d07060','#ffc8a0'),('sq','#3a1840','#74407c','#b880b0','#f0c4dc','#fff0f8'),('sqd','#24102c','#4c2858','#8c5890'),('sun','#1c2c40','#3c5870','#7898a8','#b8ccd0','#ecf4f0'),('sunb','#74848c','#b4c4c4','#e8f0ec','#ffffff'),('mk1','#0c2c4c','#1c5c84','#44a0b8','#a4e4dc'),('mk2','#7c9cac','#c4dce0','#ffffff'),('pf','#6c4c1c','#b88c34','#f0cc64','#fff0b0'),('pfb','#a89878','#ece0c0','#ffffff'),('ele','#1c2430','#34485c','#5c7c84','#a8ccb8'),('jly','#4c2c74','#8c5cb4','#cc9ce4','#fbe4ff'),('mrl','#141c4c','#283c8c','#5474cc','#a8c4f4'),('whb','#142840','#24486c','#44789c','#8cbcd0')]: mat(*a)
def herm(t=0,mv=0,inn=0,roll=None,an=0):
    s=Sc();b=.5*sn(2*t)*(1 if mv else .5)
    if roll is not None: s.push(T(0,13,0)@Rz(-roll)@T(0,-13,0))
    s.push(T(-3-inn*1,11+b,0)@Rz(18+an));s.grp()
    for i in range(6): r=10.4-i*1.55;s.ell('hsh',(-2-i*4.3,1.4+i*2.1,0),(r,r,r),k=1.1,pat=1,m2='st2',pp=(3.6,0,.26))
    s.grp();s.tor('hsh',(5,-2,0),7.6,2,M=Ry(90),k=1);s.grp();s.ell('void',(6,-2,0),(2.4,6,6));s.pop()
    if inn<.8:
        k=1-inn;s.push(T(2+6*k,7+b,0));s.grp();s.ell('hsb',(0,0,0),(5.6*k+1,4.2,4.8))
        for z in(-1,1): s.grp();s.cap('hsb',(3*k,2,z*2),(6*k,9*k,z*3),.9,.7);eyeb(s,(6*k,9.6*k,z*3),1.7,(1,0,.4))
        for z,g in((1,1.0),(-1,.75)): s.grp();s.cap('hsb',(2,-1,z*4),(8*k,1+an*.1,z*6),1.8,2.2);s.grp();s.ell('hsb',(11*k,3+an*.16,z*6),(4.6*g,3.4*g,2.8*g));s.ply('hsb',[(12*k,4),(17*k,6.4+an*.1),(16*k,2)],1.4,r=.5)
        for z in(-1,1):
            for i in range(3): ph=t+i*.33+(z>0)*.5;x=-1-i*3.2+2.2*cs(ph)*mv;s.grp();s.cap('hsb',(-1-i*2.6,-1,z*3.4),(x,1,z*8),1.4,1.1);s.cap('hsb',(x,1,z*8),(x+1,-7-b+max(0,sn(ph))*2.6*mv,z*9.6),1.1,.5)
        s.pop()
    if roll is not None: s.pop()
    return s
def star(t=0,rot=0,sq=0,thr=0):
    s=Sc();s.push(T(0,15-sq*5+.7*sn(t),0)@Rz(rot));s.grp();s.ell('st1',(0,0,0),(6.4,6.4*(1-sq*.2),4.6))
    for i in range(5):
        a=math.radians(90+i*72+(8*sn(t+i*.2)));l=14*(1-.16*sq)*(1-(.55*thr if i==4 else 0));d=np.array([math.cos(a),math.sin(a),0]);s.cap('st1',d*3,d*l,4.4,1.6,k=1.6)
        for j in(.42,.68,.9): s.grp();s.sph('st2',tuple(d*l*j+np.array([0,0,4.4-3*j])),1.25-.4*j);s.grp()
    s.pop();s.push(T(0,15-sq*5+.7*sn(t),0))
    for z in(-1,1): eyeb(s,(2.6*z+1.4,.8,4.8),1.8,(.4,0,1))
    s.pop();return s
def squid(t=0,sp=0,rot=0,inkp=0):
    s=Sc();s.push(T(0,16+1.2*sn(t),0)@Rz(rot));k=.5+.5*sn(t);s.grp();s.ell('sq',(0,8,0),(6.4-sp*.8,12+sp*3,6.4-sp*.8),pat=3,m2='sqd',pp=(3.4,.16));s.ply('sq',[(0,22+sp*3),(9-sp*2,15),(0,11),(-9+sp*2,15)],1.0,r=.6)
    s.grp();s.ell('sq',(0,-3,0),(5.4,4.4,5.2),k=1.4)
    for z in(-1,1): eyeb(s,(3.4*z+.8,-3,4.4),2.2,(.4,-.1,1),'jeli')
    for i in range(6):
        a=i/6*6.28;x=math.cos(a)*3.6;z=math.sin(a)*3.4;w=(3.4*sn(t+i*.17))*(1-sp*.8)+x*(.5-sp*.5);s.grp();s.cap('sq',(x,-6,z),(x+w*.5,-12-2*sp,z*1.1),1.5,1.1,k=.6);s.cap('sq',(x+w*.5,-12-2*sp,z*1.1),(x+w,-18-5*sp,z),1.1,.4)
    if inkp: s.grp();s.sph('void',(0,-8,3),1+inkp*2.4)
    s.pop();return s
def sunf(t=0,op=0,rot=0,puf=0):
    s=Sc();b=2*sn(t);s.push(T(0,34+b,0)@Rz(rot));R=20+puf*3;s.grp();s.ell('sun',(0,0,0),(R,R*1.02,8.5+puf*4),pat=3,m2='sunb',pp=(6,.18));s.ell('sunb',(4,-7,0),(R*.72,R*.6,8.4+puf*4),k=4)
    a=16*sn(t);s.grp();s.push(T(-5,17,0)@Rz(8+a*.5));s.ply('sun',[(-7,-2),(5,-2),(-2,19),(-8,17)],1.7,r=1);s.pop();s.push(T(-5,-17,0)@Rz(-8-a*.5));s.ply('sun',[(-7,2),(5,2),(-2,-19),(-8,-17)],1.7,r=1);s.pop()
    s.grp();s.ell('sun',(-R+1,0,0),(4,R*.8,3.4),k=2);s.grp();s.push(T(5,-3,8.4+puf*3)@Rz(-20+a));s.ply('sun',[(2,2),(-9,3),(-8,-4),(1,-2)],.7,r=.6);s.pop()
    eyeb(s,(12,4,6.8+puf*2),3,(.6,.1,1));s.grp();s.ell('void',(R+.4,-2,0),(1.6+op*1.6,1.8+op*3.6,2.2+op*2));s.grp();s.tor('sunb',(R+.2,-2,0),2.6+op*3.4,1.1,M=Ry(90));s.pop();return s
M3={'herm':dict(yaw=30,W=90,H=70,ox=46,oy=56,a=dict(idle=[herm(i/12) for i in range(12)],walk=[herm(i/14,1) for i in range(14)],tell=[herm(0,0,0),herm(0,0,.2,None,8)]+[herm(0,0,v,None,-6*v) for v in(.4,.8,1,1)],roll=[herm(0,0,1,i*30) for i in range(12)],land=[herm(0,0,v,None,0) for v in(1,.7,.35,.1,0)],hurt=[herm(.1,0,.5,None,14),herm(.3,0,.3,None,-6),herm(.6,0,.1,None,2)])),
'star':dict(yaw=14,W=70,H=64,ox=35,oy=52,a=dict(idle=[star(i/12) for i in range(12)],walk=[star(0,-i*24,.0) for i in range(15)],tell=[star(i/6,-i*8,.25+.1*i,i/6) for i in range(6)],shoot=[star(0,40,0,1),star(.1,70,0,.9),star(.2,72,0,.6),star(.4,72,.1,.3),star(.6,72,0,0)],hurt=[star(.1,24,.8),star(.3,-12,.5),star(.6,4,.2)])),
'squid':dict(yaw=16,W=70,H=90,ox=35,oy=62,a=dict(fly=[squid(i/14) for i in range(14)],tell=[squid(i/8,-.35-.05*i,-8*i,i/8) for i in range(8)],dive=[squid(i/6,1,0) for i in range(6)],shoot=[squid(.1,.9,-40,.6),squid(.2,.7,-20),squid(.4,.3,-8),squid(.6,0,0)],hurt=[squid(.1,-.4,26),squid(.3,-.2,-12),squid(.6,0,4)])),
'sunf':dict(yaw=28,W=120,H=130,ox=60,oy=96,a=dict(fly=[sunf(i/16,.15+.15*sn(i/16)) for i in range(16)],tell=[sunf(i/8,.2+i*.08,-i*1.6,i/8) for i in range(8)],shoot=[sunf(.1,1,10,.4),sunf(.2,.9,6,.2),sunf(.35,.5,3),sunf(.5,.2,0)],slam=[sunf(i/4,.4,-78,.3) for i in range(4)],hurt=[sunf(.1,.8,12),sunf(.4,.4,-5),sunf(.7,.2,1)]))}
def fin(s,m,p,w=.8): s.ply(m,p,w,r=.4)
def mack(t,x=0,y=0): 
    s=Sc()
    for i,(dx,dy,z,k) in enumerate(((0,0,3,1),(-13,7,-3,.8),(-15,-7,1,.85),(11,9,-6,.72),(9,-9,-5,.74))):
        q=t+i*.21;s.push(T(dx+1.4*sn(q),dy+1.2*cs(q),z)@Ry(8*sn(2*q)));s.grp();s.ell('mk1',(0,0,0),(8*k,2.7*k,1.9*k),pat=1,m2=-60,pp=(2.2,0,.4));s.ell('mk2',(.6,-1.1*k,0),(7*k,1.8*k,1.8*k),k=1);s.grp();fin(s,'mk1',[(-7*k,0),(-12*k,3.6*k+sn(2*q)),(-10*k,0),(-12*k,-3.6*k+sn(2*q))]);eyeb(s,(5.6*k,.4,1.6*k),.9*k,(.3,0,1),'eye');s.pop()
    return s
def puf(t): s=Sc();s.push(T(0,1.4*sn(t),0));k=1+.05*sn(t);s.grp();s.sph('pf',(0,0,0),11*k,pat=3,m2=-60,pp=(3.4,.2));s.ell('pfb',(1,-4,0),(9.6*k,7*k,9.8*k),k=2);[ (s.grp(),s.cap('pfb',(math.cos(a)*10*k,math.sin(a)*10*k,z),(math.cos(a)*14*k,math.sin(a)*14*k,z*1.3),.8,.2)) for a in np.linspace(0,5.9,11) for z in(3,)];s.grp();fin(s,'pf',[(-10,0),(-17,5+2*sn(2*t)),(-15,0),(-17,-5+2*sn(2*t))]);[eyeb(s,(5.6,3,z*7.4),2.4,(.5,0,z),'eye') for z in(1,)];s.grp();s.sph('verm',(10.6,-1,2),1.3);s.pop();return s
def eel(t):
    s=Sc();p=None
    for i in range(15):
        x=17-i*2.6;y=5*math.sin(t*6.28-i*.62)*(.25+i*.055);r=3.6-.2*i;q=np.array([x,y,0]);
        if p is not None: s.cap('ele',p,q,r+.2,r,k=.8,pat=1,m2=-60,pp=(3,0,.3))
        p=q
    s.grp();s.ell('ele',(18,5*math.sin(t*6.28)*.25,0),(5.4,4,3.8));eyeb(s,(20,2+1*sn(t),2.8),1.3,(.4,0,1),'jeli');return s
def jel(t): k=.5+.5*sn(t);s=Sc();s.push(T(0,4+2*sn(t+.2),0));s.grp();s.ell('jly',(0,3,0),(11-k*1.6,9+k*1.4,10));s.grp();s.tor('jly',(0,-1,0),9.4-k*1.6,1.6,M=Rx(90),k=1);[ (s.grp(),s.cap('jly',(x,-2,z),(x+1.6*sn(t+x*.1),-9,z),1.1,.8),s.cap('jly',(x+1.6*sn(t+x*.1),-9,z),(x+3*sn(t+x*.1-.15),-16+k*2,z),.8,.3)) for x,z in((-6,2),(-2,4),(2,-3),(6,2))];[eyeb(s,(3*z+1,2,9),1.5,(.2,0,1),'eye') for z in(-1,1)];s.pop();return s
def mrl(t): s=Sc();s.push(T(0,sn(t),0)@Ry(5*sn(2*t)));s.grp();s.ell('mrl',(0,0,0),(15,4.8,3.6),pat=1,m2=-60,pp=(3.6,0,.2));s.ell('mk2',(1,-2,0),(13,3,3.4),k=1.4);s.cap('mrl',(13,0,0),(28,1.4,0),1.8,.3,k=1);s.grp();fin(s,'mrl',[(8,3),(3,13),(-3,7),(-10,5),(-8,2)],.6);fin(s,'mrl',[(-13,0),(-21,9+sn(2*t)*1.4),(-17,0),(-21,-9+sn(2*t)*1.4)],.8);fin(s,'mrl',[(4,-3),(-2,-10),(-3,-3)],.6);eyeb(s,(11,1,3),1.4,(.4,0,1),'eye');s.pop();return s
def wha(t): s=Sc();s.push(T(0,1.6*sn(t),0));s.grp();s.ell('whb',(0,0,0),(19,10.5,9.5));s.ell('mk2',(4,-5,0),(15,6,8),k=2,pat=1,m2=-60,pp=(2,0,.6));s.grp();fin(s,'whb',[(-15,2),(-28,10+sn(t)*4),(-24,2),(-28,-3+sn(t)*4),(-15,-3)],2);s.grp();s.push(T(2,-5,8)@Rz(-30+sn(t)*16));fin(s,'whb',[(2,2),(-4,-11),(-8,-11),(-3,2)],1.2);s.pop();eyeb(s,(12,.4,7),1.6,(.3,0,1),'eye');s.pop();return s
def bell(sw=0): s=Sc();s.grp();s.cap('iron',(0,20,0),(0,14,0),.6);s.push(T(0,14,0)@Rz(sw));s.grp();s.cone('brass',(0,-6,0),7.4,3.4,6);s.sph('brass',(0,0,0),3.4,k=1);s.tor('brass',(0,-11.4,0),7.2,1,M=Rx(90),k=.4);s.grp();s.sph('iron',(sw*.06,-13,0),1.9);s.pop();return s
def gen(on=0,t=0):
    s=Sc();s.grp();s.box('iron',(0,12,0),(12,11,8),1.4);s.grp();s.box('iron',(0,2,0),(14,2,10),.5);s.grp();s.tor('brass',(0,13,8.4),6,1.2);s.grp();s.sph('jeli' if on else 'ink',(0,13,7.4),4.6)
    for x in(-7,7): s.grp();s.cyl('btl',(x,27,0),2,4,.4);[ (s.grp(),s.tor('cyan' if on else 'iron',(x,25+j*2.4,0),2.8,.7,M=Rx(90))) for j in range(3)];s.grp();s.sph('jeli' if on else 'iron',(x,33,0),2.4)
    return s
if __name__=='__main__':
    A=Atlas(2048);pv=[]
    for n,m in M3.items():
        W,H,ox,oy=m['W'],m['H'],m['ox'],m['oy'];th=m['a'].get('idle',m['a'].get('fly'))[0]
        for yw in(56,80): rgb,nm=shade(raw(th,W,H,ox,oy,1,yw,7));A.add(n+'_turn',rgb,nm,ox,oy)
        for an,fs in m['a'].items():
            for i,s in enumerate(fs):
                rgb,nm=shade(raw(s,W,H,ox,oy,1,m['yaw'],7,3,far=300,smax=60));A.add(n+'_'+an,rgb,nm,ox,oy)
                if i==min(2,len(fs)-1): pv.append(rgb)
    print('mob3',A.save('out/mob3'),len(A.fr),flush=True)
    H=max(x.shape[0] for x in pv);W=max(x.shape[1] for x in pv);sheet([np.pad(x,((H-x.shape[0],0),(0,W-x.shape[1]),(0,0))) for x in pv],1,11).save('out/mobs3.png')
    A=Atlas(1024);pv=[]
    for n,f in dict(mack=mack,puffer=puf,eel=eel,jelly=jel,marlin=mrl,whale=wha).items():
        for i in range(14): rgb,nm=shade(raw(f(i/14),80,60,40,30,1,24,5));A.add('f_'+n,rgb,nm,40,30);pv.append(rgb) if i==3 else 0
    for i,v in enumerate((0,22,-18,12,-6)): rgb,nm=shade(raw(bell(v),50,50,25,28,1,16,5));A.add('bell',rgb,nm,25,28);pv.append(np.pad(rgb,((0,10),(0,30),(0,0)))) if i==0 else 0
    for on in(0,1): rgb,nm=shade(raw(gen(on),60,60,30,50,1,26,8));A.add('gen',rgb,nm,30,50);pv.append(np.pad(rgb,((0,0),(0,20),(0,0))))
    for n,(sc,W,H,ox,oy,yw,k) in dict(boat=(boat(0),160,120,75,96,20,1),buoy=(buoy(),60,80,30,70,10,1),crate=(crates(2),90,90,50,80,20,1),lighth=(lighthouse(),60,160,30,150,10,1)).items(): rgb,nm=shade(raw(sc,W,H,ox,oy,k,yw,6));A.add(n,rgb,nm,ox,oy);pv.append(np.pad(rgb,((0,0),(0,0),(0,0)))) if 0 else 0
    s=Sc();s.grp();s.cone('brass',(0,5,0),6.4,8,5,pat=5,m2='wood',pp=(3,3,.2));s.tor('brass',(0,9.4,0),8,1.2,M=Rx(90));[(s.grp(),s.box(c,(x,11,z),(1,2.4,.7),.3,M=Rz(a))) for x,z,c,a in((-4,1,'verm',20),(0,3,'cyan',-12),(3,-1,'gold',30),(4,3,'verm',-30))];rgb,nm=shade(raw(s,40,40,20,32,1,20,10));A.add('basket',rgb,nm,20,32)
    print('gim',A.save('../web/assets/gim'));sheet(pv,2,9).save('out/gim.png')
