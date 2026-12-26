"""고해상 인형: 게임 속 인물 뼈대를 그대로 크게 그리고, 부드러운 셀 음영과 테두리 빛을 입힌다"""
import sys,os
sys.path.insert(0,'/home/claude/w/art');_a=sys.argv;sys.argv=['x']
from px import *
import px,cv2
import act
from act import WHO,person,walkp,runp,still,P,sn,cs,swim
from props import *
sys.argv=_a
from hi_mats import *
def hi(sc,W,H,ox,oy,px_per=8.,yaw=30,pitch=5,key=(.38,.74,.56),lit=(1.05,.98,.88),amb=(.62,.72,.88),rim=(1.2,1.05,.8),rimk=.7,soft=1,ss=2,back=0,ink=.0):
    """sc를 px_per 배로. 결과는 선형 RGBA(미리 곱함). back>0이면 역광"""
    S=1.6;w,h=int(W*S),int(H*S);k=np.array(key,float);k/=np.linalg.norm(k);old=px.KEY;px.KEY=k
    try: m,n,d,ao,sh,t=raw(sc,w,h,ox*S,oy*S,1/(px_per*S),yaw,pitch,ss,220,1.1/(px_per*S)*0+1.4*px_per*S*.12,40)
    finally: px.KEY=old
    on=m>=0;R=np.array(px.RAMP).astype(np.float32)/255;R=R**2.2;nl=n@k.astype(np.float32);nl=cv2.GaussianBlur(nl,(0,0),1.0);lum=np.clip(nl*.62+.40,0,1)*(.42+.58*sh)*(.4+.6*ao)
    st=lambda a,b,x:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
    v=1.35+1.35*st(.10,.24,lum)+1.45*st(.34,.46,lum)+1.2*st(.60,.76,lum)+t*.18*soft;v=v*(1-back*.35);v=np.clip(v,1,6);f=np.floor(v).astype(int);a=(v-f)[...,None];mm=np.maximum(m,0);c=R[mm,f]*(1-a)+R[mm,np.minimum(f+1,7)]*a
    sf=(st(.28,.5,lum)*sh)[...,None];c=c*(np.array(amb,np.float32)*(1-sf)+np.array(lit,np.float32)*sf)
    e=np.clip(1-n[...,2],0,1);side=np.clip(n[...,0]*np.sign(k[0])*.7+n[...,1]*.7+(.4 if back else 0),0,1);r=st(.45,.85,e)*side*rimk;c=c+np.array(rim,np.float32)*r[...,None]*(.25+c.mean(2,keepdims=True)*1.2)
    em=np.array(px.EMI)[mm]>0;c[em&on]=R[mm,6][em&on]*2.2
    if ink>0: # 안쪽 경계선
        dd=np.where(on,d,1e3).astype(np.float32);q=np.abs(cv2.Laplacian(dd,cv2.CV_32F,ksize=3));g=np.clip((q-.8)*.5,0,1)*(on)+0;c*=(1-ink*cv2.GaussianBlur(g.astype(np.float32),(0,0),.7)[...,None])
    A=on.astype(np.float32)[...,None];o=np.concatenate([c.astype(np.float32)*A,A],2);return cv2.resize(o,(W,H),interpolation=cv2.INTER_AREA)
def over(bg,im,x=0,y=0,k=1.,sc=1.,rot=0.,tint=None,fog=None,fk=0.):
    """bg(선형 RGB) 위에 im(미리 곱한 RGBA)을 얹는다. x,y는 im의 기준점(가운데 아래)이 놓일 자리"""
    h,w=im.shape[:2];H,W=bg.shape[:2]
    if sc<.7:
        n=max(1,int(round(1/sc))) if sc<.5 else 1
        if n>1: im=cv2.resize(im,None,fx=1/n,fy=1/n,interpolation=cv2.INTER_AREA);h,w=im.shape[:2];sc=sc*n
    M=cv2.getRotationMatrix2D((w/2,h),rot,sc);M[0,2]+=x-w/2;M[1,2]+=y-h;q=cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_LINEAR);a=q[...,3:]*k;c=q[...,:3]*k
    if tint is not None: c=c*np.array(tint,np.float32)
    if fog is not None: c=c*(1-fk)+np.array(fog,np.float32)*a*fk
    return bg*(1-a)+c
