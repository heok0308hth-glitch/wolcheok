import numpy as np, numba as nb, subprocess, os, sys, wave
SR=44100;OUT='/home/claude/w/web/assets/';RS=np.random.RandomState
def hz(m): return 440*2**((m-69)/12)
N_={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def n(s): 
    a=N_[s[0]];i=1
    while s[i] in '#b': a+=1 if s[i]=='#' else -1;i+=1
    return 12*(int(s[i:])+1)+a
@nb.njit(cache=True,fastmath=True)
def ks(N,P,damp,bright,seed):
    np.random.seed(seed);L=int(P);b=np.random.rand(L+2)*2-1
    for k in range(3):
        p=0.
        for i in range(L+2): p+=bright*(b[i]-p);b[i]=p
    b-=b.mean();o=np.zeros(N);fr=P-L;pr=0.;j=0
    for i in range(N):
        a=b[j];c=b[(j+1)%(L+1)];v=a*(1-fr)+c*fr;o[i]=v;f=(v+pr)*.5*damp;pr=v;b[j]=f;j=(j+1)%(L+1)
    return o
@nb.njit(cache=True,fastmath=True)
def svf(x,fc,q,mode):
    lo=0.;bp=0.;o=np.empty_like(x)
    for i in range(len(x)):
        f=2*np.sin(np.pi*min(fc[i],9500.)/44100)
        for k in range(2): lo+=f*.5*bp;hi=x[i]-lo-q*bp;bp+=f*.5*hi
        o[i]=lo if mode==0 else (bp if mode==1 else hi)
    return o
@nb.njit(cache=True,fastmath=True)
def verb(x,g,damp):
    N=len(x);o=np.zeros((N,2));C=np.array([[1557,1617,1491,1422,1277,1356,1188,1116],[1580,1640,1514,1445,1300,1379,1211,1139]]);A=np.array([[225,556,441,341],[248,579,464,364]])
    for c in range(2):
        s=np.zeros(N)
        for k in range(8):
            L=C[c,k];b=np.zeros(L);j=0;lp=0.
            for i in range(N): v=b[j];lp=v*(1-damp)+lp*damp;b[j]=x[i]+lp*g;s[i]+=v;j=(j+1)%L
        for k in range(4):
            L=A[c,k];b=np.zeros(L);j=0
            for i in range(N): v=b[j];y=-s[i]+v;b[j]=s[i]+v*.5;s[i]=y;j=(j+1)%L
        o[:,c]=s*.018
    return o
def env(N,a,d,s,r,dur):
    t=np.arange(N)/SR;e=np.where(t<a,t/max(a,1e-4),np.where(t<a+d,1-(1-s)*(t-a)/max(d,1e-4),s));rel=t>dur;return np.where(rel,e*np.exp(-(t-dur)/max(r,1e-3)*3),e)
def saw(f,N,ph=0): p=(np.arange(N)*f/SR+ph)%1 if np.isscalar(f) else (np.cumsum(f)/SR+ph)%1;dt=(f/SR if np.isscalar(f) else f/SR);y=2*p-1;q=p/dt;y=np.where(p<dt,y-(2*q-q*q-1),y);q=(p-1)/dt;return np.where(p>1-dt,y-(q*q+2*q+1),y)
def pluck(m,d,v=1,br=.5,dm=.996): f=hz(m);N=int((d+1.4)*SR);o=ks(N,SR/f-.5,dm,br,m);return o*v*np.minimum(1,np.exp(-(np.arange(N)/SR-d)*4))*1.7
def gaya(m,d,v=1): # 가야금 느낌: 농현
    o=pluck(m,d+.4,v,.75,.9975);N=len(o);t=np.arange(N)/SR;w=t+.0009*np.sin(2*np.pi*5.4*t)*np.clip(t*2-.3,0,1);return np.interp(w,t,o)
def piano(m,d,v=1):
    f=hz(m);N=int((d+1.6)*SR);t=np.arange(N)/SR;o=np.zeros(N)
    for k in range(1,9): fk=f*k*np.sqrt(1+.0004*k*k);o+=np.sin(2*np.pi*fk*t+k)*np.exp(-t*(1.1+k*.55)*(f/260)**.35)*(1/k**1.25)*(1 if k<5 else v)
    o+=.05*np.exp(-t*90)*RS(m).randn(N);return o*v*.42*np.where(t>d,np.exp(-(t-d)*7),1)*np.minimum(1,t/.003)
def ep(m,d,v=1): f=hz(m);N=int((d+.7)*SR);t=np.arange(N)/SR;i=1.6*v*np.exp(-t*4);return np.sin(2*np.pi*f*t+i*np.sin(2*np.pi*f*t)+.25*np.exp(-t*18)*np.sin(2*np.pi*f*14*t))*np.exp(-t*1.4)*np.where(t>d,np.exp(-(t-d)*12),1)*v*.5
def bell(m,d,v=1): f=hz(m);N=int((d+2)*SR);t=np.arange(N)/SR;return (np.sin(2*np.pi*f*t+2.2*np.exp(-t*3)*np.sin(2*np.pi*f*3.51*t))*np.exp(-t*1.8)+.3*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*4))*v*.4
def strs(m,d,v=1,a=.12,br=1.): 
    f=hz(m);N=int((d+.5)*SR);t=np.arange(N)/SR;o=np.zeros(N);r=RS(m)
    for c in(-.09,-.04,0,.05,.1): o+=saw(f*2**(c/12)*(1+.0016*np.sin(2*np.pi*(4.8+c)*t+r.rand()*6)*np.clip(t*2,0,1)),N,r.rand())
    fc=np.minimum(9000,(500+f*2.6*br)*(.6+.4*np.clip(t/.3,0,1))*(.6+.4*v));return svf(o,fc,.9,0)*env(N,a,.2,.85,.35,d)*v*.13
def pad(m,d,v=1): f=hz(m);N=int((d+1.4)*SR);t=np.arange(N)/SR;r=RS(m+7);o=sum(saw(f*2**(c/12),N,r.rand()) for c in(-.08,.0,.07));return svf(o,500+f*1.2+260*np.sin(2*np.pi*.13*t),1.1,0)*env(N,.7,.4,.8,1.3,d)*v*.12
def choir(m,d,v=1):
    f=hz(m);N=int((d+.9)*SR);t=np.arange(N)/SR;r=RS(m+3);x=sum(saw(f*2**(c/12)*(1+.003*np.sin(2*np.pi*5.1*t+c*9)),N,r.rand()) for c in(-.1,.02,.12));o=sum(svf(x,np.full(N,F),.16,1)*g for F,g in((640,1),(1080,.6),(2700,.22)));return o*env(N,.18,.2,.9,.7,d)*v*.11
def flute(m,d,v=1): f=hz(m);N=int((d+.25)*SR);t=np.arange(N)/SR;vb=1+.006*np.sin(2*np.pi*5.3*t)*np.clip(t*3-.5,0,1);p=2*np.pi*np.cumsum(f*vb*(1-.02*np.exp(-t*30)))/SR;nz=svf(RS(m).randn(N),np.full(N,min(8000,f*2)),.5,1);return (np.sin(p)+.28*np.sin(2*p)+.1*np.sin(3*p)+nz*.10)*env(N,.05,.1,.85,.16,d)*v*.34
def lead(m,d,v=1): f=hz(m);N=int((d+.15)*SR);t=np.arange(N)/SR;vb=1+.007*np.sin(2*np.pi*5.8*t)*np.clip(t*3-.6,0,1);o=saw(f*vb,N)+.7*saw(f*1.006*vb,N,.3);o=np.tanh(svf(o,1200+f*3*np.exp(-t*2)+800,.7,0)*1.4);return o*env(N,.012,.15,.75,.12,d)*v*.22
def bass(m,d,v=1,dr=1.6): f=hz(m);N=int((d+.12)*SR);t=np.arange(N)/SR;o=saw(f,N)+.6*np.sign(np.sin(2*np.pi*f*t))*.6;o=svf(o,180+1500*np.exp(-t*9)*v+f*1.5,.55,0)+.7*np.sin(2*np.pi*f*t);return np.tanh(o*dr)*env(N,.004,.12,.7,.07,d)*v*.38
def sub(m,d,v=1): f=hz(m);N=int((d+.2)*SR);t=np.arange(N)/SR;return np.sin(2*np.pi*f*t+.3*np.sin(4*np.pi*f*t))*env(N,.01,.2,.8,.15,d)*v*.4
def brass(m,d,v=1): f=hz(m);N=int((d+.2)*SR);t=np.arange(N)/SR;o=sum(saw(f*2**(c/12),N,c) for c in(0,.06,-.05));return np.tanh(svf(o,300+f*4*np.clip(t/.06,0,1)*(.4+.6*np.exp(-t*2.5)),.6,0)*.9)*env(N,.03,.12,.8,.14,d)*v*.24
def gtr(m,d,v=1): 
    o=sum(pluck(m+k,d,1,.9,.998)[:int((d+.1)*SR)] for k in(0,7,12));N=len(o);o=np.tanh(o*5);return svf(o,np.full(N,3000.),.9,0)*env(N,.003,.05,.95,.05,d)*v*.2
def kick(v=1): t=np.arange(int(.32*SR))/SR;return (np.sin(2*np.pi*(46*t+16*(1-np.exp(-t*34))))*np.exp(-t*11)+.35*np.exp(-t*260)*RS(1).randn(len(t)))*v*.95
def snare(v=1): t=np.arange(int(.26*SR))/SR;nz=RS(2).randn(len(t));return (svf(nz,np.full(len(t),5200.),.8,1)*np.exp(-t*19)*.75+np.sin(2*np.pi*(185*t+5*(1-np.exp(-t*50))))*np.exp(-t*24)*.6)*v*.7
def hat(v=1,o=0): t=np.arange(int((.3 if o else .06)*SR))/SR;return svf(RS(3).randn(len(t)),np.full(len(t),9000.),.8,2)*np.exp(-t*(13 if o else 70))*v*.17
def clap(v=1): t=np.arange(int(.2*SR))/SR;e=sum(np.where(t>q,np.exp(-(t-q)*(90 if q<.02 else 24)),0) for q in(0,.01,.021));return svf(RS(4).randn(len(t)),np.full(len(t),1700.),.5,1)*e*v*.6
def tom(m=48,v=1): f=hz(m);t=np.arange(int(.5*SR))/SR;return (np.sin(2*np.pi*(f*t+f*.02*(1-np.exp(-t*26))))*np.exp(-t*7)+.2*np.exp(-t*80)*RS(5).randn(len(t)))*v*.8
def taiko(v=1): t=np.arange(int(1.*SR))/SR;return (np.sin(2*np.pi*(58*t+3*(1-np.exp(-t*20))))*np.exp(-t*4.4)+.5*np.sin(2*np.pi*92*t)*np.exp(-t*9)+svf(RS(6).randn(len(t)),np.full(len(t),500.),.8,0)*np.exp(-t*30)*.8)*v*.9
def jang(v=1,h=0): t=np.arange(int(.2*SR))/SR;return (np.sin(2*np.pi*((420 if h else 150)*t+4*(1-np.exp(-t*60))))*np.exp(-t*(34 if h else 16))+.4*svf(RS(7).randn(len(t)),np.full(len(t),2600. if h else 700.),.7,1)*np.exp(-t*60))*v*.6
def crash(v=1): t=np.arange(int(2.2*SR))/SR;return svf(RS(8).randn(len(t)),np.full(len(t),7000.),1,2)*np.exp(-t*2.2)*v*.22
def shk(v=1): t=np.arange(int(.09*SR))/SR;return svf(RS(9).randn(len(t)),np.full(len(t),6500.),.6,1)*np.sin(np.pi*np.clip(t/.09,0,1))*v*.2
class Song:
    def __init__(s,bpm,beats): s.b=60/bpm;s.N=int(beats*s.b*SR);s.d=np.zeros((s.N,2));s.w=np.zeros(s.N);s.r=RS(5);s.c={}
    def put(s,x,t,pan=0,rv=.2,g=1):
        i=int(t*s.b*SR)%s.N;L=len(x);x=x*g;a=np.cos((pan+1)*np.pi/4)*1.2;b=np.sin((pan+1)*np.pi/4)*1.2;p=0
        while p<L: k=min(L-p,s.N-i);s.d[i:i+k,0]+=x[p:p+k]*a;s.d[i:i+k,1]+=x[p:p+k]*b;s.w[i:i+k]+=x[p:p+k]*rv;p+=k;i=0 # 끝을 앞으로 감아 이음매를 없앤다
    def note(s,f,m,t,d,v=1,pan=0,rv=.2,hum=.006,**k):
        v=v*s.r.uniform(.92,1.04);q=(f.__name__,m,round(d,3),round(v,1),tuple(k.items()))
        if q not in s.c: s.c[q]=f(m,d*s.b,round(v,1),**k)
        s.put(s.c[q],t+s.r.uniform(-hum,hum)/s.b*.5 if t>0 else t,pan,rv,v/max(round(v,1),.1))
    def mel(s,f,t,seq,o=0,v=1,**k):
        for m,d in seq:
            if m: s.note(f,(n(m) if isinstance(m,str) else m)+o,t,d*.95,v,**k)
            t+=d
        return t
    def dr(s,f,t,v=1,pan=0,rv=.12,**k): s.put(f(v,**k) if f is not tom else tom(k['m'],v),t,pan,rv)
    def out(s,name,rv=.84,wet=1.,loud=.17,noise=None):
        w=np.concatenate([s.w,s.w]);R=verb(w,rv,.3)[s.N:];m=s.d+R*wet
        if noise is not None: m+=noise(s.N)
        hp=m-np.stack([svf(m[:,c].copy(),np.full(s.N,28.),1.2,0) for c in(0,1)],1);hi=np.stack([svf(hp[:,c].copy(),np.full(s.N,3200.),1.1,2) for c in(0,1)],1);hp=hp+hi*1.1;r=np.sqrt((hp**2).mean());hp*=loud/r;hp=np.tanh(hp*1.05)/1.02;enc('bgm_'+name,hp,3.5);print(name,round(s.N/SR,1),'s peak',round(abs(hp).max(),2),flush=True)
def enc(name,x,q=4):
    x=np.clip(x,-1,1);ch=1 if x.ndim==1 else 2;f=f'/tmp/{name}.wav'
    with wave.open(f,'wb') as w: w.setnchannels(ch);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32000).astype(np.int16).tobytes())
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-c:a','libvorbis','-q:a',str(q),OUT+name+'.ogg'],check=True);os.remove(f)
