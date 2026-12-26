from syn import *
def t_(d): return np.arange(int(d*SR))/SR
def nz(N,s=1): return RS(s).randn(N)
def sw(f0,f1,d,c=1): t=t_(d);f=f1+(f0-f1)*np.exp(-t*c/d*5);return np.sin(2*np.pi*np.cumsum(f)/SR)
def fl(x,f0,f1,q=.7,m=1): N=len(x);return svf(x,np.geomspace(f0,f1,N),q,m)
def ex(d,k): return np.exp(-t_(d)*k)
def at(x,a=.004): N=int(a*SR);x=x.copy();x[:N]*=np.linspace(0,1,N);return x
def mixn(*a): N=max(len(x) for x in a);o=np.zeros(N);[o.__setitem__(slice(0,len(x)),o[:len(x)]+x) for x in a];return o
def dl(x,d): return np.concatenate([np.zeros(int(d*SR)),x])
def wet(x,k=.25,g=.75): y=np.concatenate([x,np.zeros(int(.5*SR))]);r=verb(y,g,.35).mean(1);return y+r*k*2
S={}
S['land']=lambda:mixn(fl(nz(int(.13*SR)),900,200,.8,0)*ex(.13,30)*1.6,sw(120,55,.12)*ex(.12,28)*.8)
S['thud']=lambda:mixn(np.tanh(sw(118,40,.2)*ex(.2,17)*2.2)*.75,fl(nz(int(.05*SR),11),1500,240,.8,0)*ex(.05,60)*1.5)
S['zjump']=lambda:mixn(np.tanh(sw(210,560,.16,.6)*ex(.16,14)*1.4)*.5,sw(150,60,.12)*ex(.12,24)*.6,dl(fl(nz(int(.16*SR),12),1200,3600,.6)*ex(.16,20)*.8,.01))
S['jump']=lambda:mixn(at(fl(nz(int(.16*SR)),500,1800,.6))*ex(.16,18)*.5,sw(190,420,.12,.6)*ex(.12,20)*.35)
S['grab']=lambda:fl(nz(int(.09*SR)),1800,700)*ex(.09,40)*.9
S['dash']=lambda:mixn(at(fl(nz(int(.3*SR)),3800,500,.5),.012)*ex(.3,11)*1.1,sw(520,130,.2)*ex(.2,16)*.4)
S['swing1']=lambda:at(fl(nz(int(.17*SR)),1800,6200,.45),.03)*ex(.17,13)*.9
S['swing2']=lambda:at(fl(nz(int(.19*SR),2),2400,7600,.4),.03)*ex(.19,12)
S['swing3']=lambda:mixn(at(fl(nz(int(.24*SR),3),1200,8200,.4),.03)*ex(.24,10),dl(sw(2600,3400,.18)*ex(.18,16)*.12,.03))
S['swingh']=lambda:mixn(at(fl(nz(int(.42*SR),4),260,1300,.5),.12)*ex(.42,5.5)*1.7,at(sw(70,140,.36,.4),.1)*ex(.36,6)*.6)
S['slam']=lambda:wet(mixn(sw(150,34,.5)*ex(.5,8)*1.3,fl(nz(int(.4*SR)),2400,140,.7,0)*ex(.4,11)*1.5,fl(nz(int(.05*SR),2),5000,2000)*ex(.05,60)*.6),.3)
S['shoot']=lambda:mixn(fl(nz(int(.12*SR)),5200,700,.6)*ex(.12,34)*1.2,sw(900,160,.12)*ex(.12,30)*.6,dl(sw(2400,1700,.2)*ex(.2,22)*.14,.02))
S['latch']=lambda:mixn(sw(2300,2050,.16)*ex(.16,26)*.45,sw(3510,3400,.1)*ex(.1,40)*.25,fl(nz(int(.04*SR)),4200,2200)*ex(.04,70))
S['cast']=lambda:mixn(at(fl(nz(int(.2*SR)),900,5200,.35),.02)*ex(.2,14)*.7,np.sign(sw(1100,1900,.14,.5))*ex(.14,20)*.05)
S['reel']=lambda:mixn(*[dl(fl(nz(int(.02*SR),i),5200,3000)*ex(.02,120)*(.7+.3*(i%2)),i*.022) for i in range(9)],at(sw(300,620,.2,.5))*ex(.2,10)*.15)
S['fling']=lambda:mixn(at(fl(nz(int(.32*SR)),600,4200,.4),.05)*ex(.32,8)*.9,at(sw(260,640,.24,.4))*ex(.24,12)*.22)
S['kick']=lambda:mixn(sw(190,52,.24)*ex(.24,15)*1.3,fl(nz(int(.13*SR)),3600,500,.7,0)*ex(.13,28)*1.3)
S['hit']=lambda:mixn(sw(240,82,.12)*ex(.12,28)*.9,fl(nz(int(.09*SR),5),5200,1100,.6)*ex(.09,42)*1.5,fl(nz(int(.02*SR),6),8000,5000)*ex(.02,150)*.9)
S['hitb']=lambda:mixn(sw(200,42,.3)*ex(.3,13)*1.4,fl(nz(int(.2*SR),7),4800,360,.7,0)*ex(.2,18)*1.7,fl(nz(int(.03*SR),8),7600,4000)*ex(.03,100),dl(sw(1300,900,.12)*ex(.12,30)*.12,.01))
S['crit']=lambda:mixn(sw(1760,1740,.3)*ex(.3,14)*.3,sw(2640,2610,.3)*ex(.3,18)*.22,fl(nz(int(.05*SR)),9000,6000)*ex(.05,70)*.5)
S['stab']=lambda:mixn(fl(nz(int(.16*SR)),7000,1500,.4)*ex(.16,24)*1.3,sw(1600,300,.12)*ex(.12,30)*.4)
S['clank']=lambda:mixn(*[sw(f,f*.99,.35)*ex(.35,k)*v for f,k,v in((640,16,.4),(1490,20,.35),(2310,26,.25),(3370,34,.18))],fl(nz(int(.03*SR)),6000,3000)*ex(.03,90))
S['parry']=lambda:wet(mixn(*[sw(f,f*.997,.9)*ex(.9,k)*v for f,k,v in((1320,5,.38),(1985,6,.3),(2960,8,.24),(4430,11,.16),(660,9,.25))],fl(nz(int(.06*SR)),9000,4000)*ex(.06,60)*1.4,sw(160,50,.2)*ex(.2,18)*.8),.35,.8)
S['perfect']=lambda:wet(mixn(sw(420,1500,.4,.4)*ex(.4,7)*.3,at(fl(nz(int(.4*SR)),6000,800,.4),.02)*ex(.4,8)*.5),.4)
S['shield']=lambda:wet(mixn(sw(900,1240,.35,.5)*ex(.35,10)*.4,sw(1350,1860,.3,.5)*ex(.3,13)*.25),.4)
S['hurt']=lambda:mixn(sw(320,70,.3)*ex(.3,12)*1.1,fl(nz(int(.22*SR)),2600,300,.7,0)*ex(.22,16)*1.5,np.sign(sw(210,110,.16))*ex(.16,20)*.2)
S['skill']=lambda:wet(mixn(sw(300,1100,.32,.5)*ex(.32,8)*.35,sw(450,1650,.3,.5)*ex(.3,10)*.2,at(fl(nz(int(.3*SR)),800,5000),.05)*ex(.3,9)*.4),.35)
S['fish']=lambda:mixn(sw(500,1150,.09,.4)*ex(.09,30)*.5,fl(nz(int(.07*SR)),2800,1200)*ex(.07,45)*.8)
S['zap']=lambda:mixn(fl(nz(int(.34*SR)),7000,2400,.4)*ex(.34,9)*(np.sin(2*np.pi*63*t_(.34))>0)*1.1,np.sign(sw(1500,190,.3))*ex(.3,12)*.2)
S['boom']=lambda:wet(mixn(sw(130,26,.9)*ex(.9,4.6)*1.5,fl(nz(int(.8*SR)),3200,90,.7,0)*ex(.8,5.5)*2.2,fl(nz(int(.05*SR)),7000,2000)*ex(.05,50)),.35,.8)
S['sip']=lambda:mixn(*[dl(sw(280+i*50,520+i*60,.09,.5)*ex(.09,26)*.5,i*.13) for i in range(3)])
S['heal']=lambda:wet(mixn(*[dl(sw(f,f,.6)*ex(.6,6)*.3,i*.07) for i,f in enumerate((587,740,880,1174))]),.4)
S['die']=lambda:wet(mixn(sw(260,40,1.1)*ex(1.1,3.2),fl(nz(int(.9*SR)),1600,80,.7,0)*ex(.9,4)*1.2),.5,.85)
S['fall']=lambda:mixn(at(sw(700,120,.5,.6),.02)*ex(.5,5)*.35,at(fl(nz(int(.5*SR)),2600,300),.05)*ex(.5,6)*.6)
for k,(a,b,c,v) in dict(grass=(2400,900,46,.9),metal=(3200,1500,60,.6),stone=(1500,500,54,1.1),snow=(3000,1800,30,.8),wood=(700,260,48,1.3)).items(): S['step_'+k]=lambda a=a,b=b,c=c,v=v,k=k:mixn(fl(nz(int(.09*SR),ord(k[0])),a,b,.7,1 if k!='wood' else 0)*ex(.09,c)*v,sw(1400 if k=='metal' else 150,1350 if k=='metal' else 70,.06)*ex(.06,60)*(.2 if k=='metal' else .5))
S['no']=lambda:mixn(np.sign(sw(170,160,.09))*ex(.09,20)*.25,dl(np.sign(sw(130,120,.11))*ex(.11,20)*.25,.09))
S['kill']=lambda:mixn(sw(300,48,.34)*ex(.34,11)*1.1,fl(nz(int(.26*SR)),6000,300,.6)*ex(.26,13)*1.7,dl(sw(900,1500,.12,.5)*ex(.12,24)*.25,.05))
S['glint']=lambda:wet(mixn(sw(3100,3080,.3)*ex(.3,15)*.3,sw(4650,4630,.25)*ex(.25,20)*.2),.4)
S['warn']=lambda:mixn(np.sign(sw(420,410,.12))*ex(.12,10)*.2,dl(np.sign(sw(420,410,.14))*ex(.14,14)*.2,.13))
S['croak']=lambda:np.sign(sw(150,240,.2,.5))*(np.sin(2*np.pi*34*t_(.2))>-.2)*ex(.2,11)*.35
S['bite']=lambda:mixn(fl(nz(int(.06*SR)),2800,900)*ex(.06,60)*1.4,sw(260,80,.1)*ex(.1,34)*.9)
S['gull']=lambda:mixn(sw(1500,900,.22,.7)*at(ex(.22,8),.02)*.3,sw(3000,1800,.2,.7)*ex(.2,10)*.12,dl(sw(1350,820,.2,.7)*ex(.2,9)*.25,.2))
S['snap']=lambda:mixn(fl(nz(int(.05*SR)),3600,1200)*ex(.05,80)*1.8,sw(500,120,.09)*ex(.09,40)*.8)
S['inflate']=lambda:mixn(at(sw(130,420,.5,.4),.05)*.35*np.linspace(.4,1,int(.5*SR)),at(fl(nz(int(.5*SR)),500,1700),.1)*.35)
S['charge']=lambda:mixn(at(sw(180,900,.6,.35),.1)*.28*np.linspace(.2,1,int(.6*SR)),at(fl(nz(int(.6*SR)),900,6500,.4),.2)*np.linspace(.1,.6,int(.6*SR)))
S['spit']=lambda:mixn(sw(700,170,.14)*ex(.14,24)*.8,fl(nz(int(.1*SR)),2200,700)*ex(.1,34)*1.1)
S['growl']=lambda:np.tanh(sum(saw(f*(1+.02*np.sin(2*np.pi*9*t_(.6))),int(.6*SR)) for f in(62.,65.,93.))*.9)*at(ex(.6,4),.08)*.5
S['neigh']=lambda:sw(900,520,.4,.5)*(1+.4*np.sin(2*np.pi*19*t_(.4)))*at(ex(.4,6),.03)*.3
S['break']=lambda:wet(mixn(S['parry']()[:int(.9*SR)]*.8,*[dl(fl(nz(int(.07*SR),i),7000,3000)*ex(.07,50)*.8,.03+i*.035) for i in range(7)],sw(110,30,.7)*ex(.7,6)*1.3),.4,.85)
def roar():
    t=t_(1.5);f=np.interp(t,[0,.25,1.5],[70,130,48])*(1+.03*np.sin(2*np.pi*13*t));o=sum(saw(f*k,len(t)) for k in(1,1.01,1.5));o=np.tanh(svf(o,np.interp(t,[0,.3,1.5],[400,2100,300]),.5,0)*1.3)+fl(nz(len(t)),2600,300)*.8;return wet(o*np.interp(t,[0,.08,.8,1.5],[0,1,.7,0])*.6,.5,.86)
S['roar']=roar
S['beam']=lambda:at(mixn(sum(saw(f,int(1.6*SR)) for f in(110.,111.3,220.7))*.16,fl(nz(int(1.6*SR)),5200,2600,.4)*.35),.05)*np.interp(t_(1.6),[0,1.2,1.6],[1,.8,0])
S['tent']=lambda:mixn(fl(nz(int(.26*SR)),700,2400,.5)*at(ex(.26,11),.02)*1.6,sw(80,260,.18,.5)*ex(.18,14)*.8)
S['bell']=lambda:wet(mixn(*[sw(f,f,1.)*ex(1.,k)*v for f,k,v in((880,4,.35),(2217,6,.2),(3520,9,.12))]),.4)
S['gavel']=lambda:wet(mixn(sw(420,300,.1)*ex(.1,40),fl(nz(int(.05*SR)),2400,900)*ex(.05,70)*2),.3)
S['horn']=lambda:wet(sum(saw(f,int(.9*SR)) for f in(233.,277.,349.))*at(ex(.9,1.6),.03)*.17,.4,.84)
S['train']=lambda:mixn(fl(nz(int(1.3*SR)),700,220,.8,0)*np.interp(t_(1.3),[0,.3,1.3],[0,1,0])*2,*[dl(sw(130,60,.08)*ex(.08,40)*.9,i*.11) for i in range(11)])
S['breath']=lambda:wet(at(fl(nz(int(1.1*SR)),500,2600,.5),.4)*np.interp(t_(1.1),[0,.8,1.1],[0,1,0])*.9,.5)
S['ui']=lambda:sw(760,900,.05,.5)*ex(.05,50)*.5
S['ok']=lambda:mixn(sw(660,660,.1)*ex(.1,30)*.4,dl(sw(990,990,.16)*ex(.16,20)*.4,.05))
S['text']=lambda:sw(620,560,.03)*ex(.03,90)*.35
S['coin']=lambda:mixn(sw(1320,1320,.06)*ex(.06,40)*.35,dl(sw(1980,1980,.18)*ex(.18,18)*.3,.045))
S['save']=lambda:wet(mixn(*[dl(sw(f,f,.5)*ex(.5,7)*.28,i*.09) for i,f in enumerate((440,587,880))]),.5)
S['letter']=lambda:wet(mixn(*[dl(sw(f,f,.9)*ex(.9,4)*.24,i*.13) for i,f in enumerate((587,880,784,1174))]),.6,.86)
S['win']=lambda:wet(mixn(*[dl(sw(f,f,1.)*ex(1.,3.6)*.24+saw(f/2,SR)*ex(1.,4)*.05,i*.1) for i,f in enumerate((587,740,880,1174,1480))]),.5)
S['thunder']=lambda:wet(mixn(fl(nz(int(1.8*SR)),1500,60,.8,0)*ex(1.8,2.4)*2.6,fl(nz(int(.1*SR),3),8000,2000)*ex(.1,24)*1.5),.4,.86)
S['gate']=lambda:mixn(S['clank']()*.7,sw(90,40,.3)*ex(.3,12))
S['splash']=lambda:mixn(fl(nz(int(.5*SR)),900,3800,.6)*at(ex(.5,8),.01)*1.3,*[dl(sw(500+i*130,900+i*170,.05,.4)*ex(.05,50)*.3,.08+i*.05) for i in range(5)])
S['zzi']=lambda:mixn(sw(900,1300,.05,.4)*ex(.05,40)*.4,dl(sw(1200,980,.06,.4)*ex(.06,40)*.35,.05))
S['rainin']=lambda:np.tile(fl(nz(int(2.2*SR)),5200,5200,.8)*.35,1)*np.interp(t_(2.2),[0,.5,1.7,2.2],[0,1,1,0])
S['heart']=lambda:mixn(np.tanh(sw(92,44,.2)*ex(.2,17)*2),dl(np.tanh(sw(78,40,.2)*ex(.2,19)*1.6)*.7,.15),fl(nz(int(.05*SR),3),420,120,.8,0)*ex(.05,50)*.5)
if __name__=='__main__':
    for k,f in S.items():
        if len(sys.argv)>1 and k not in sys.argv[1:]: continue
        x=f();p=np.abs(x).max();x=x/p*.86;r=np.sqrt((x**2).mean());N=int(.004*SR);x[-N:]*=np.linspace(1,0,N);enc('sfx_'+k,x,3)
    print(len(S),' '.join(S))
