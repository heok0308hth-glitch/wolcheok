from px import *
def ik(a,b,l1,l2,pole):
    """두 마디 IK. pole 방향으로 관절이 굽는다."""
    a=np.asarray(a,float);b=np.asarray(b,float);d=b-a;L_=np.linalg.norm(d);m=l1+l2-.05
    if L_>m: b=a+d/L_*m;d=b-a;L_=m
    if L_<abs(l1-l2)+.05: L_=abs(l1-l2)+.05
    x=(l1*l1-l2*l2+L_*L_)/(2*L_);h=math.sqrt(max(l1*l1-x*x,0));u=d/max(np.linalg.norm(d),1e-6);p=np.asarray(pole,float);p=p-u*(p@u);p/=max(np.linalg.norm(p),1e-6);return a+u*x+p*h,b
def rz2(v,a): c,s=math.cos(math.radians(a)),math.sin(math.radians(a));return np.array([v[0]*c-v[1]*s,v[0]*s+v[1]*c,v[2]])
D=dict(px=0,py=0,lean=0,tw=0,hx=0,hy=0,ht=0,hr=(3,-9,1.5),hl=(2,-9,-1),fr=(2.5,0,0),fl=(-2.5,0,0),wa=0,wz=0,rot=0,eye=0,cy=0,mouth=0,kr=1,kl=1,er=-1,el=-1)
def mix(a,b,t):
    o={}
    for k in {**a,**b}:
        x=a.get(k,D.get(k));y=b.get(k,D.get(k));x=y if x is None else x;y=x if y is None else y
        if isinstance(x,(tuple,list)): o[k]=tuple(p+(q-p)*t for p,q in zip(x,y))
        elif isinstance(x,(int,float)) and isinstance(y,(int,float)) and k not in('eye','mouth'): o[k]=x+(y-x)*t
        else: o[k]=x if t<.5 else y
    return o
EZ={'l':lambda t:t,'o':lambda t:1-(1-t)**3,'i':lambda t:t**2.4,'s':lambda t:t*t*(3-2*t)}
def P(**k): return {**D,**k}
def body(q,S):
    """관절 좌표를 만든다. S: 체형"""
    hipY=S['leg'];r=q['rot'];piv=np.array([0,hipY+S['tor']*.5,0])
    def W(p): return rz2(np.asarray(p,float)-piv,r)+piv+np.array([0,q['cy'],0]) if r else np.asarray(p,float)+np.array([0,q['cy'],0])
    pel=np.array([q['px'],hipY+q['py'],0.]);up=rz2(np.array([0,1.,0]),-q['lean']);chest=pel+up*S['tor']*.72;neck=pel+up*S['tor']
    tw=math.radians(q['tw']);sd=np.array([-math.sin(tw),0,math.cos(tw)])*S['sh']
    sR=neck-up*2.2+sd;sL=neck-up*2.2-sd;hR=pel+np.array([0,0,S['hip']]);hL=pel-np.array([0,0,S['hip']])
    hr=sR+np.array(q['hr']);hl=sL+np.array(q['hl'])
    eR,hr=ik(sR,hr,S['arm'],S['arm'],(q['er'],-.9,.5));eL,hl=ik(sL,hl,S['arm'],S['arm'],(q['el'],-.9,-.5))
    aR=np.array([q['fr'][0],q['fr'][1]+S['ank'],S['hip']]);aL=np.array([q['fl'][0],q['fl'][1]+S['ank'],-S['hip']])
    kR,aR=ik(hR,aR,S['leg']*.5,S['leg']*.5-S['ank']*.3,(q['kr'],.15,.12));kL,aL=ik(hL,aL,S['leg']*.5,S['leg']*.5-S['ank']*.3,(q['kl'],.15,-.12))
    hd=neck+rz2(up*S['nk'],-q['ht']*.5)+np.array([q['hx'],q['hy'],0])
    J=dict(pel=pel,chest=chest,neck=neck,head=hd,sR=sR,sL=sL,eR=eR,eL=eL,hR=hr,hL=hl,pR=hR,pL=hL,kR=kR,kL=kL,aR=aR,aL=aL)
    J={k:W(v) for k,v in J.items()};J['up']=rz2(up,r);J['ha']=-q['lean']*.35-q['ht']+r;J['fa']=(q['fr'][2]+r,q['fl'][2]+r);J['wa']=q['wa']+r;return J
# ── 움직임 공용 ──
def gait(t,st,lift,duty,heel=0):
    """디딤 구간은 땅과 같은 속도로 곧게 밀리고(미끄러지지 않음), 뜬 구간은 뒤꿈치부터 접어 앞으로 뻗는다"""
    u=t%1
    if u<duty: k=u/duty;return (st*(1-2*k),0.,heel*(.30*max(0,1-k*6)-.55*max(0,(k-.68)/.32)))
    k=(u-duty)/(1-duty);e=k*k*(3-2*k);y=lift*math.sin(math.pi*k**.8);return (st*(2*e-1),y,heel*(-.55-.55*math.sin(math.pi*min(1,k*1.7))+.85*max(0,(k-.45)/.55)))
def stride(st,duty,yaw,sc=1): return 2*st*math.cos(math.radians(yaw))/duty/sc
def mixT(a,b,t):
    n=max(len(a),len(b));return tuple((a[i] if i<len(a) else 0)+((b[i] if i<len(b) else 0)-(a[i] if i<len(a) else 0))*t for i in range(n))
def keys(first,*ks):
    """(프레임수, 자세, 이징) 묶음을 잇는다. 자세는 숫자 튜플이나 관절 사전"""
    o=[first];cur=first
    for k in ks:
        n,p=k[0],k[1];e=EZ[k[2] if len(k)>2 else 's'];m=mix if isinstance(p,dict) else mixT
        for i in range(1,n+1): o.append(m(cur,p,e(i/n)))
        cur=p
    return o
def lag(v,ks=('cb','cf'),k=.5):
    """천은 몸보다 한 박자 늦게 따라오고, 멈추면 조금 넘쳤다 돌아온다"""
    st={};o=[]
    for q in v:
        q=dict(q)
        for a in ks:
            if a not in q or q[a] is None: continue
            x,vv=st.get(a,(q[a],0.));vv=vv*.42+(q[a]-x)*k;x+=vv;st[a]=(x,vv);q[a]=x
        o.append(q)
    return o
