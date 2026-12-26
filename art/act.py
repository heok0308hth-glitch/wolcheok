"""배우: 어린 이레·엄마·할매·마을 사람·낚시꾼의 걷기와 몸짓. 컷신과 막간에서 쓴다 → web/assets/act"""
from npc import *
WHO['kid']=dict(coat='ylw',coat2='ylw',hat='sou',hc='ylw',leg=10.5,tor=9,sh=2.9,bw=3.9,belly=1.15,skirt=5,leg_='nvy',boot='verm',muf=None,hair='blk')
WHO['kid']['face']='void';WHO['kid']['pack']=None;WHO['mom']={**WHO['mom'],'face':'void','skirt':3.5,'prop':None,'bag':None};
WHO['fish']=dict(face='void',coat='olive',coat2='nvy',hat='straw',hc='straw',leg=16.5,tor=12.5,bw=4.2,leg_='nvy',boot='btl',prop=None,beard=1)
WHO['momq']={**WHO['mom']}
WHO['cs0']={**WHO['chunsam']};WHO['cb0']=dict(coat='ylw',coat2='orange',hat='straw',leg=14,tor=11,sh=3.4,bw=4,leg_='olive',belt='btl')
def walkp(o,t,amp=1,ln=3):
    k=o.get('leg',17)/17;st=7.6*k*amp;fr=gait(t,st,2.6*k*amp+.4,.62,24);fl=gait(t+.5,st,2.6*k*amp+.4,.62,24);H=o.get('prop')
    return P(py=-1.1*k+.7*k*cs(2*(t-.31)),px=.2,lean=ln+1*cs(2*t),tw=6*cs(t),fr=fr,fl=fl,hr=((4,-6.4+.5*sn(2*t),3) if H else (-4.2*cs(t)*k+.6,-9.2+.6*abs(cs(t)),2)),hl=(4.2*cs(t)*k+1,-9.2+.6*abs(cs(t)),-1),ht=1.4*cs(2*(t-.15)))
def runp(o,t):
    k=o.get('leg',17)/17;fr=gait(t,11*k,7*k,.38,46);fl=gait(t+.5,11*k,7*k,.38,46);q=math.cos(2*math.pi*t);return P(py=-2*k+1.5*k*cs(2*(t-.42)),lean=14+2*cs(2*t),tw=11*cs(t),fr=(fr[0]-1,*fr[1:]),fl=(fl[0]-1,*fl[1:]),hr=(-6.5*q+1,-6.8,2),hl=(6.5*q+1.4,-6.6,-1),ht=-3)
def still(t,**k): b=sn(t);d=sn(t-.2);return P(**{**dict(py=-.7+.5*b,lean=2-1*b,hr=(1.5,-9.6+.7*b,3),hl=(2,-9.2+.6*b,-1.4),fr=(3,0,0),fl=(-2.4,0,0),ht=1.6*d),**k})
L=8
ANI={}
def A_(k,who,fn,n,yaw=30): ANI[k]=(who,[fn(i/n) for i in range(n)],yaw)
for w in('kid','mom','granny','dalsu','granny2','seon','cs0','cb0','fish','sora','chunbae','yeon'):
    o={**WHO[w]};A_(w+'_walk',w,lambda t,o=o:walkp(o,t),16);A_(w+'_idle',w,still,16)
for w in('kid','cs0','mom','granny'): A_(w+'_run',w,lambda t,o=WHO[w]:runp(o,t),12)
A_('kid_jump','kid',lambda t:P(py=1,lean=6-8*t,fr=(4,3+2*t,-10),fl=(-3,1,-40),hr=(5,2+4*t,3),hl=(-5,1+4*t,-2)),3)
A_('kid_fall','kid',lambda t:P(py=0,lean=-2,fr=(4,2.5,8),fl=(-3.5,3,-20),hr=(4,6+.5*sn(t),4),hl=(-6,5+.5*sn(t),-3)),4)
A_('kid_up','kid',lambda t:still(t,ht=-24,lean=-6),12);A_('kid_wave','kid',lambda t:still(t,ht=-12,hr=(4+2.6*sn(2*t),9,3),lean=-3,py=.4*abs(sn(2*t))),12)
A_('kid_sit','kid',lambda t:P(py=-7.5,px=-2,lean=-2+1.2*sn(t),fr=(9,0,0),fl=(7,0,0),hr=(4,-4,3),hl=(4,-4,-1),ht=-8+2*sn(t)),12)
A_('kid_reach','kid',lambda t:still(t,ht=-14,hr=(5.4,5+.6*sn(t),3),hl=(4.4,4.4+.6*sn(t),-1.4),lean=3),10)
A_('kid_hold','kid',lambda t:still(t,ht=16,hr=(4.6,-4.6+.4*sn(t),2),hl=(4.6,-4.6+.4*sn(t),-1),lean=8),12)
A_('kid_puff','kid',lambda t:still(t,hr=(3.4,2.4,2),hl=(3.4,2.4,-1),ht=4,lean=5,py=-.9),8)
A_('mom_wave','mom',lambda t:still(t,hr=(5+2.4*sn(2*t),10,3),ht=-3),12);A_('mom_hang','mom',lambda t:still(t,hr=(5+1.4*sn(t),8+1.2*sn(2*t),3),hl=(5-1.2*sn(t),7.6+sn(2*t),-1),ht=-14,lean=-2),14)
A_('mom_kneel','mom',lambda t:P(py=-9.5,lean=12+1*sn(t),fr=(6,0,0),fl=(-7,0,-60),hr=(6.6,-1+.5*sn(t),2),hl=(6.4,-2+.5*sn(t),-1),ht=8),12);A_('mom_tie','mom',lambda t:still(t,hr=(3.4+1.6*sn(2*t),-5,3),hl=(3.4-1.6*sn(2*t),-5,0),ht=20,lean=6),12)
A_('mom_set','mom',lambda t:still(t,hr=(7,-4+.8*sn(t),3),hl=(7,-4+.8*sn(t),-1),ht=12,lean=14),12);A_('mom_sit','mom',lambda t:P(py=-13,px=-3,lean=2+1*sn(t),fr=(9,0,0),fl=(6,0,0),hr=(5,-6,3),hl=(5,-6,-1),ht=4+2*sn(t)),12)
# ── 헤엄 ── 몸을 눕히고(rot) 개구리헤엄: 뻗어 미끄러지기 → 물 젓기 → 웅크리기 → 차기
_L=dict(fr=(.6,-.6,-82),fl=(-1.2,-.2,-88))
S_G=P(lean=3,hr=(2.6,12.6,1.8),hl=(1.6,12.8,-1.6),ht=-26,**_L);S_P=P(lean=-2,hr=(8.6,3.2,6.5),hl=(8,3.4,-6.5),ht=-34,**_L);S_R=P(lean=7,hr=(6,-3.4,2.6),hl=(6,-3.6,-1.6),ht=-30,fr=(3.4,8.6,-52),fl=(1,9.6,-60));S_K=P(lean=5,hr=(5,7,2),hl=(4.4,7.4,-1.6),ht=-22,fr=(6,2.6,-34),fl=(-6.6,3,-70))
_SW=keys(S_G,(4,{**S_G,'cy':.6}),(5,S_P),(4,S_R),(3,S_K,'o'),(4,S_G,'o'))[:-1]
def stroke(rot): return [{**q,'rot':rot+2.5*sn(i/len(_SW))} for i,q in enumerate(_SW)]
def tread(t,a=0): # 서서 뜨기
    return P(py=2+1.2*sn(2*t),lean=7+2.4*sn(t),tw=8*sn(t),hr=(7.4+1.8*cs(2*t),-2.8+1.8*sn(2*t),5),hl=(-5.6-1.8*cs(2*t),-2.6+1.8*sn(2*t+.1),-5),fr=(2.8+4.2*cs(t),3+2.6*sn(t),-40+20*sn(t)),fl=(-1.8-4.2*cs(t),3.2-2.6*sn(t),-46-20*sn(t)),ht=-6+2.4*sn(2*t-.2))
def swim_old(t,c=0): k=sn(t);return P(rot=0,py=4,cy=0,lean=66,ht=-40,fr=(-9,6+3.4*k,-60),fl=(-11,7-3.4*k,-64),hr=(8-7*max(0,cs(t)),2+3*sn(t),3),hl=(9-7*max(0,cs(t+.1)),1+3*sn(t+.1),-2))
def AL_(k,who,v,yaw=24): ANI[k]=(who,v,yaw)
for w in('mom','kid','cs0','sora','chunbae'):
    AL_(w+'_swim',w,stroke(-74));AL_(w+'_tread',w,[tread(i/20) for i in range(20)])
AL_('mom_swup','mom',stroke(-34));AL_('mom_swdn','mom',stroke(-124))
# 손을 뻗어 부르기 · 줄을 당기며 나아가기 · 팽팽한 줄을 붙들고 버티기 · 줄을 끊기
AL_('mom_reachw','mom',[{**tread(i/16),'hr':(9.4+.8*sn(i/8),6+1.2*sn(i/16),3),'lean':16,'ht':-12} for i in range(16)])
AL_('mom_ropew','mom',[P(rot=-52+3*sn(2*i/18),lean=2+4*sn(2*i/18),tw=14*sn(i/18),hr=(5+4.6*cs(i/18),7.6+3.2*sn(i/18),2),hl=(5-4.6*cs(i/18),7.6-3.2*sn(i/18),-1),ht=-24,fr=(1.6+2*sn(2*i/18),.8+1.6*cs(2*i/18),-72),fl=(-2.4-2*sn(2*i/18),1-1.6*cs(2*i/18),-80)) for i in range(18)])
AL_('mom_holdw','mom',[P(rot=16+4*sn(i/14),lean=-8+3*sn(i/14),hr=(10+.6*sn(3*i/14),2+.6*sn(3*i/14),2),hl=(9+.6*sn(3*i/14),0,-1),ht=-6,fr=(9+1.4*sn(i/14),5+1.4*sn(2*i/14),-18),fl=(5-1.4*sn(i/14),3-1.4*sn(2*i/14),-34)) for i in range(14)])
AL_('mom_cutw','mom',[{**q} for q in keys(P(rot=10,lean=2,hr=(-2,8,4),hl=(9,1,-1),ht=6,fr=(6,4,-24),fl=(2,2,-40)),(4,P(rot=12,lean=-4,hr=(-5,9.6,4),hl=(9,1.4,-1),ht=4,fr=(7,5,-24),fl=(3,3,-40)),'o'),(2,P(rot=-4,lean=18,hr=(10,-2,3),hl=(8,1,-1),ht=14,fr=(4,3,-34),fl=(-3,3,-54)),'o'),(5,P(rot=0,lean=12,hr=(7,-7,3),hl=(5,-4,-2),ht=22,fr=(3,3,-40),fl=(-3,3,-54))))])
AL_('mom_sinkw','mom',[P(rot=-14+6*sn(i/16),lean=10,hr=(-4+2*sn(i/16),6+1.4*sn(i/16+.2),4),hl=(-7+2*sn(i/16),4+1.4*sn(i/16+.3),-4),ht=16+3*sn(i/16),fr=(2+1.4*sn(i/16+.1),2,-50),fl=(-4+1.4*sn(i/16+.3),3,-64)) for i in range(16)])
AL_('cs0_clingw','cs0',[P(rot=-20+7*sn(i/14),lean=6,hr=(6.6,6+.5*sn(2*i/14),2),hl=(6.4,4+.5*sn(2*i/14),-1),ht=-16,fr=(-3+2.4*sn(2*i/14),4+2*cs(2*i/14),-60),fl=(-6-2.4*sn(2*i/14),5-2*cs(2*i/14),-70)) for i in range(14)])
AL_('granny_liftw','granny',[P(rot=-26+7*sn(i/16),cy=1,lean=-6,hr=(8.6,6.4+.8*sn(3*i/16),2),hl=(7.6,4.4+.8*sn(3*i/16),-1),ht=-14,fr=(-2+3*sn(2*i/16),2.4+1.6*cs(2*i/16),-50),fl=(-5-3*sn(2*i/16),3-1.6*cs(2*i/16),-64)) for i in range(16)])
A_('mom_dive','mom',lambda t:P(py=1-1*t,lean=20+75*t,ht=10,fr=(-3-6*t,3+5*t,-40),fl=(-5-6*t,4+5*t,-50),hr=(6,8,3),hl=(6,7,-1)),6)
A_('mom_hung','mom',lambda t:P(py=2,lean=-14+5*sn(t),ht=-20,fr=(2+2*sn(t),1,-30),fl=(-3+2*sn(t+.2),2,-36),hr=(-1,-8,3),hl=(-2,-7,-2)),12)
A_('mom_pull','mom',lambda t:P(px=-2+1.4*sn(t),py=-4,lean=-18-4*sn(t),fr=(7,0,6),fl=(-7,0,0),hr=(8-1.5*sn(t),1,2),hl=(6-1.5*sn(t),0,0),ht=-4),12)
A_('granny_pull','granny',lambda t:P(px=-2+1.6*sn(t),py=-3.4,lean=-16-5*sn(t),fr=(6,0,6),fl=(-6,0,0),hr=(8-1.8*sn(t),0,2),hl=(6-1.8*sn(t),-1,0),ht=-4),12)
A_('granny_fall','granny',lambda t:P(py=-8,lean=26-3*t,fr=(5,0,0),fl=(-7,0,-50),hr=(6,-6,2),hl=(5,-7,-1),ht=26),6)
A_('dalsu_mop','dalsu',lambda t:still(t,hr=(5+2.6*sn(t),-5,3),hl=(6+2.6*sn(t),-7,0),lean=16,ht=10),12)
A_('fish_sit','fish',lambda t:P(py=-12.5,px=-2,lean=5+1.2*sn(t),fr=(10,0,0),fl=(8,0,0),hr=(6,-3+.4*sn(t),3),hl=(5,-5+.4*sn(t),0),ht=6),14)
A_('fish_reel','fish',lambda t:P(py=-11.5,px=-3,lean=-12+3*sn(t),fr=(11,0,0),fl=(8,0,0),hr=(6+1*sn(2*t),-1+1.6*cs(2*t),3),hl=(6,-1,0),ht=-8),10)
def roda(s,o,k,q,t):
    J=body(q,dict(leg=o.get('leg',17),tor=o.get('tor',13),sh=o.get('sh',4),hip=2,arm=6.6,nk=5.4,ank=2.4));b=k.endswith('reel');s.push(T(*J['hR'])@Rz(-46 if not b else -20));s.grp();rod(s,.25 if not b else 1.3);s.pop()
if __name__=='__main__':
    A=Atlas(2048);v=[]
    for k,(w,ps,yaw) in ANI.items():
        o={**WHO[w]}
        if k.split('_')[1] in('hang','kneel','tie','set','pull','swim','dive','hung','wave','mop','run','tread','swup','swdn','liftw','clingw'): o['prop']=None
        for i,q in enumerate(ps):
            s=person(q,o)
            if w=='fish' and k.split('_')[1] in('sit','reel'): roda(s,o,k,q,i/len(ps))
            if w=='mom' and k.split('_')[1] in('walk','wave','idle','swim','tie','run','tread','swup','swdn','reachw','ropew','holdw','cutw','sinkw'): # 등에 멘 테왁
                J=body(q,dict(leg=18,tor=13,sh=4,hip=2,arm=6.6,nk=5.4,ank=2.4));u=J['up'];f=np.array([u[1],-u[0],0]);c=J['neck']-u*7-f*6.4;s.grp();s.sph('taew',tuple(c),4.6,pat=2,m2=-60,pp=(3,.5,.5));s.grp();s.cap('rope',c+u*4.6,J['neck']+f*2.4-u*3,.5)
            rgb,nm=shade(raw(s,140,124,60,96,1/1.12,yaw,5));A.add(k,rgb,nm,60,96)
            if i==len(ps)//4: v.append(rgb[20:110,10:120])
    print(A.save('../web/assets/act'),len(A.fr));sheet(v,2,12).save('out/act.png')
