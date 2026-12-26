from props import *
import sys
for a in [('ylw','#5a3010','#a86c1c','#e8b038','#ffe48c'),('teal','#0c2c38','#1c5460','#3c8c8c','#8cccb8'),('olive','#1e2418','#3c4a2c','#6c7c48','#a8b478'),('plum','#24102c','#48245a','#7c4488','#b480b4'),('straw','#5a3c20','#a07838','#dcb868','#fff0b0'),('nvy','#0a1026','#18244c','#2c4478','#5c80ac'),('pnk','#6c2844','#b05070','#e88898','#ffc8c4'),('ghost','#1c5c74','#48a0ac','#94dcd4','#e8fff4')]: mat(*a)
def person(q,o):
    """옷·모자·소품만 바꿔 여러 사람을 만든다. 얼굴은 모두 그늘 속"""
    k=o.get('sc',1.0);S=dict(leg=o.get('leg',17),tor=o.get('tor',13),sh=o.get('sh',4),hip=2,arm=6.6,nk=5.4,ank=2.4);J=body(q,S);s=Sc();u=J['up'];f=np.array([u[1],-u[0],0]);nk=J['neck'];pel=J['pel'];Z=np.array([0,0,1.]);c,cd=o['coat'],o.get('coat2',o['coat']);bw=o.get('bw',4)
    for hp,kn,an,fa in((J['pL'],J['kL'],J['aL'],J['fa'][1]),(J['pR'],J['kR'],J['aR'],J['fa'][0])): s.grp();s.cap(o.get('leg_','trs'),hp,kn,2.4,1.9);s.cap(o.get('leg_','trs'),kn,an+np.array([0,1.6,0]),1.9,1.7,k=.8);s.grp();s.push(T(*an)@Rz(fa));s.cone(o.get('boot','btl'),(0,2.4,0),1.8,2.1,2.4);s.cap(o.get('boot','btl'),(0,-.5,0),(3.2,-1.1,0),1.8,1.3,k=1);s.box('ink',(1.3,-2.1,0),(3.3,.5,1.7),.3);s.pop()
    s.grp();s.cap(cd,J['sL'],J['eL'],2.2,1.9);s.cap(cd,J['eL'],J['hL'],1.9,2.1,k=.8);s.grp();s.sph('skin2',J['hL'],1.7)
    s.grp();s.cap(c,nk-u*2.6,pel+u*1,bw,bw*o.get('belly',1.05),no=.2,nf=.25,**o.get('pat',{}));L_=o.get('skirt',0)
    if L_: 
        for a,z in((-10,-2.4),(8,-2),(-8,2.6),(9,2.4)): d=-u*math.cos(math.radians(a))+f*math.sin(math.radians(a));p=pel+u*2+Z*z*.6;s.cap(c,p,p+d*L_,bw*.85,bw*.8,k=1.6)
    if o.get('belt'): s.grp();s.push(along(pel+u*1,pel+u*3,Z));s.cyl(o['belt'],(0,0,0),bw+.4,.9,.2);s.pop()
    if o.get('apron'): s.grp();s.push(along(pel-u*6+f*(bw+.2),nk-u*4+f*(bw+.2),f));s.box(o['apron'],(0,8,0),(4.2,9,.6),.4);s.pop()
    if o.get('bag'): s.grp();s.cap('btl',nk-u*1.5-f*2+Z*2.6,pel+u*3+f*3+Z*2,.7);s.grp();s.box(o['bag'],tuple(pel+u*0-f*1+Z*5),(4.6,3.6,1.8),.7);s.box('brass',tuple(pel+u*.6-f*1+Z*6.9),(1,.8,.3),.1)
    if o.get('muf'): s.grp();s.push(along(nk-u*.6,nk+u*2));s.tor(o['muf'],(0,.6,0),2.9,1.6,M=Rx(90));s.pop();s.cap(o['muf'],nk-f*2.6+Z*1.5,nk-f*5-u*7+Z*2,1.5,1.1,k=.8)
    s.push(T(*J['head'])@Rz(J['ha']));s.grp();s.ell(o.get('face','skin2'),(.7,-.4,0),(4.6,4.9,4.4));s.grp();s.ell(o.get('hair','blk'),(-1.2,.3,0),(4.4,5.0,4.9))
    if o.get('beard'): s.grp();s.ell('muf',(3.0,-4.0,0),(3.0,3.6,3.2),no=.4,nf=.5)
    h=o['hat'];hc=o.get('hc','straw');s.grp()
    if h=='straw': s.cone(hc,(-.2,3.6,0),9.8,3.6,1.9,th=.6);s.cyl(hc,(-.2,5.4,0),4.2,2.4,.9);s.grp();s.cyl('verm',(-.2,4.7,0),4.5,.7,.2)
    elif h=='cap': s.ell(hc,(-.4,2.9,0),(5.2,3.4,5.1));s.grp();s.ply('ink',[(3,2.4),(9.4,1.2),(9.6,.4),(3,1.2)],3.8,r=.4);s.grp();s.sph('brass',(4.6,3.8,0),1.1)
    elif h=='towel': s.tor(hc,(0,2.6,0),4.2,1.5,M=Rx(90)@Rx(6));s.ell(hc,(-.6,3.4,0),(4.5,2.6,4.6),k=1);s.ply(hc,[(-4,3),(-8,5),(-7,1)],.7,r=.3)
    elif h=='ear': s.ell(hc,(-.4,2.8,0),(5.4,4.2,5.4));s.grp();s.sph('muf',(0,-.4,4.8),2.5);s.sph('muf',(0,-.4,-4.8),2.5);s.grp();s.sph('muf',(-.4,7.4,0),2)
    elif h=='sun': s.cone(hc,(-.2,3.2,0),9,4,1.8,th=.6);s.ell(hc,(-.2,5,0),(4.3,2.6,4.3));s.grp();s.ply('muf',[(-3,2),(-6.5,-7),(-1,-7.6),(1,1)],4.2,r=.5)
    elif h=='fed': s.cone(hc,(-.2,3.4,0),7.4,4.4,1,th=.6);s.cone(hc,(-.2,5.8,0),4.4,3.6,2.2);s.grp();s.cyl('ink',(-.2,4.8,0),4.6,.8,.2)
    elif h=='visor': s.ell('blk',(-1.6,3,0),(4.6,3.8,5.2),no=.5,nf=.6);s.grp();s.ply(hc,[(1,3.8),(10.4,2.6),(10.6,1.6),(1,2.4)],4.8,r=.4);s.tor(hc,(0,3,0),4.6,.6,M=Rx(90))
    elif h=='sou': s.cone(hc,(0,3.2,0),9.4,4,2.2,th=.6);s.ell(hc,(0,5,0),(4.2,2.6,4.2),k=.8)
    s.grp();s.ell('void',(3.0,1.0,0),(2.4,1.7,3.6))
    s.pop();s.grp();s.cap(c,J['sR'],J['eR'],2.4,2.0);s.cap(c,J['eR'],J['hR'],2.0,2.2,k=.8);s.grp();s.sph('skin2',J['hR'],1.8);p=o.get('prop')
    if p=='rod': s.push(T(*J['hR'])@Rz(-14));s.grp();rod(s);s.pop()
    elif p=='lantern': s.grp();s.cap('iron',J['hR'],J['hR']-[0,3,0],.5);s.grp();s.cyl('iron',tuple(J['hR']-[0,4,0]),2.4,.6,.2);s.grp();s.cyl('glow',tuple(J['hR']-[0,7,0]),2.0,2.4,.5);s.grp();s.cyl('iron',tuple(J['hR']-[0,10,0]),2.4,.6,.2)
    elif p=='flag': s.push(T(*J['hR'])@Rz(-20));s.grp();s.cyl('wood',(0,6,0),.7,10,.2);s.grp();s.ply('verm',[(0,16),(9,14.5),(8,10.6),(0,9)],.6,r=.2);s.pop()
    elif p=='cane': s.grp();s.cap('wood',J['hR']+[0,1.5,0],J['hR']+[2,-16,0],.8)
    elif p=='letter': s.push(T(*J['hR'])@Rz(-20));s.grp();s.box('mcl',(0,3,0),(3.6,2.6,.4),.2);s.grp();s.sph('verm',(0,3,.6),.9);s.pop()
    elif p=='net': s.push(T(*J['hR'])@Rz(-12));s.grp();s.cyl('wood',(0,4,0),.8,15,.2);s.grp();s.tor('iron',(0,23,0),5,.6);s.pop()
    elif p=='bowl': s.grp();s.ell('brass',tuple(J['hR']+[1.5,2,0]),(3,1.8,3));s.grp();s.ell('gold',tuple(J['hR']+[1.5,3,0]),(1.8,1,1.8))
    elif p=='fan': s.push(T(*J['hR'])@Rz(-30));s.grp();s.cone('awr',(0,5,0),.6,4.4,3.4);s.pop()
    return s
WHO={'dalsu':dict(coat='mcl',coat2='nvy',hat='cap',hc='mcl',leg=16,muf='nvy',leg_='nvy',belt='btl',prop='net'),'granny2':dict(coat='olive',hat='towel',hc='verm',leg=12,tor=11,skirt=9,bw=4.8,belly=1.2,apron='awr'),
'yeon':dict(coat='plum',hat='sun',hc='pnk',leg=18,skirt=11,muf='gold',belt='gold',apron='mcl'),'gu':dict(coat='olive',coat2='btl',hat='fed',hc='btl',beard=1,leg=13,tor=12,bag='btl',prop='lantern'),
'clear':dict(coat='nvy',coat2='nvy',hat='cap',hc='ylw',muf='ylw',leg=19,skirt=4,prop='letter',belt='brass'),'chunsam':dict(coat='orange',coat2='ylw',hat='straw',leg=10.5,tor=9.5,sh=3,bw=3.8,leg_='olive'),
'seon':dict(coat='nvy',hat='cap',hc='mcl',beard=1,skirt=12,bw=5.2,belly=1.15,leg_='nvy',belt='brass',prop='cane'),
'chunbae':dict(coat='ylw',coat2='orange',hat='straw',bw=5.4,belly=1.25,prop='rod',pat=dict(pat=5,m2=-60,pp=(5,5,.16)),leg_='olive',belt='btl'),
'keeper':dict(coat='olive',hat='sou',hc='olive',beard=1,prop='lantern',skirt=12,bw=4.6),'sora':dict(coat='nvy',hat='cap',hc='verm',bag='btl',muf='verm',prop='letter',leg=18.5),
'vendor':dict(coat='teal',hat='towel',hc='muf',apron='awr',bw=5.2,belly=1.15,prop='net'),'dongji':dict(coat='pnk',hat='ear',hc='pnk',leg=10,tor=9.5,sh=3,muf='mcl',prop='bowl',bw=3.8,skirt=5),
'gwak':dict(coat='nvy',hat='cap',hc='nvy',belt='brass',prop='flag',muf='muf',leg=19,skirt=9),'haesong':dict(coat='mcl',hat='sun',hc='straw',prop='net',leg_='awb',apron='awb'),
'ijang':dict(coat='ghost',hat='fed',hc='ghost',prop='cane',beard=1,skirt=8,leg_='ghost',boot='ghost',hair='ghost'),'banjang':dict(coat='ghost',hat='visor',hc='cor1',prop='fan',bw=5,belly=1.2,leg_='ghost',boot='ghost',hair='ghost',skirt=6),
'granny':dict(coat='plum',hat='towel',hc='mcl',leg=13,tor=11,skirt=9,prop='bowl',bw=4.8,belly=1.15,apron='mcl'),'mom':dict(coat='mcl',hat='towel',hc='mcl',leg=18,skirt=11,leg_='suit',boot='ink',bw=4.2,belt='btl')}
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
        for i,(nm_,q,yw) in enumerate(fr):
            g=raw(person(q,o),110,110,46,84,1/o.get('sc',1),yw,5);rgb,nm=shade(g);A.add(nm_,rgb,nm,46,84)
            if i==0: v.append(rgb)
    for i in range(16): rgb,nm=shade(raw(whalet(i/16),70,50,36,25,1,24,6));A.add('whalet',rgb,nm,36,25);v.append(np.pad(rgb,((60,0),(0,40),(0,0)))) if i==0 else 0
    print(A.save('../web/assets/npc'));sheet(v,3,6).save('out/npc.png')
