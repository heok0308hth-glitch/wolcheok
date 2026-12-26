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
def swim(t,c=0): k=sn(t);return P(rot=0,py=4,cy=0,lean=66,ht=-40,fr=(-9,6+3.4*k,-60),fl=(-11,7-3.4*k,-64),hr=(8-7*max(0,cs(t)),2+3*sn(t),3),hl=(9-7*max(0,cs(t+.1)),1+3*sn(t+.1),-2))
A_('mom_swim','mom',swim,14)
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
        if k.split('_')[1] in('hang','kneel','tie','set','pull','swim','dive','hung','wave','mop','run'): o['prop']=None
        for i,q in enumerate(ps):
            s=person(q,o)
            if w=='fish' and k.split('_')[1] in('sit','reel'): roda(s,o,k,q,i/len(ps))
            if w=='mom' and k.split('_')[1] in('walk','wave','idle','swim','tie','run'): # 등에 멘 테왁
                J=body(q,dict(leg=18,tor=13,sh=4,hip=2,arm=6.6,nk=5.4,ank=2.4));u=J['up'];f=np.array([u[1],-u[0],0]);c=J['neck']-u*7-f*6.4;s.grp();s.sph('taew',tuple(c),4.6,pat=2,m2=-60,pp=(3,.5,.5));s.grp();s.cap('rope',c+u*4.6,J['neck']+f*2.4-u*3,.5)
            rgb,nm=shade(raw(s,140,124,60,96,1/1.12,yaw,5));A.add(k,rgb,nm,60,96)
            if i==len(ps)//4: v.append(rgb[20:110,10:120])
    print(A.save('../web/assets/act'),len(A.fr));sheet(v,2,12).save('out/act.png')
