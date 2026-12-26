// 공격 예고: 모든 적과 보스가 같은 말을 쓴다.
//  · 찌: 때리기 직전 머리 위에 뜬다. 찌가 쑥 잠기는 순간이 맞는 순간이다. 둘레의 고리가 남은 시간이다
//  · 금빛 = 낚싯줄로 받아칠 수 있다 / 붉은 빗금 = 못 받아친다, 대시로 피하라
//  · 칸: 실제로 맞는 자리. 시간이 다 되면 꽉 찬다
import*as G from'./gl.js';import{clamp,lerp,sgn,dist,TAU,hex,EMA,S,D,sfx,text,spr}from'./core.js';import{W,light,ground}from'./world.js';import{Boss,B3}from'./boss.js';import{Mob}from'./mobs.js';import{SC}from'./scene.js';import{TF}from'./boss4.js';import TAB from'./telltab.js';import{twInfo}from'./haz.js';
const Q=['#ffc83c','#ff4a3c'].map(c=>hex(c)),H=['#fff2b8','#ffc8b8'].map(c=>hex(c)),INK=hex('#140a18'),PAP=hex('#fff8ea');
const key=m=>(m.boss?m.a:m.t)+'/'+m.st+'/'+m.an+(!m.boss&&typeof m.k==='string'?'/'+m.k:'');
/** 맞는 자리. 상자가 아니라 공격이 쓸고 지나갈 물결로 그린다.
 *  앞으로 치는 공격은 끝이 둥근 물결, 위에서 떨어지는 공격은 빛기둥, 지나가는 공격은 띠. 가는 선 하나가 달려가 끝에 닿으면 맞는다 */
const strip=(x,y,w,h,c,a)=>{if(w>0&&h>0&&a>.01)G.rect(x,y,w,h,c,EMA(Math.min(1,a*1.22)))};
export function zone(x,y,w,h,k,red,o={}){const X=Math.round(x-W.cx),Y=Math.round(y-W.cy);w=Math.round(w);h=Math.round(h);if(X>G.VW||X+w<0||w<3||h<3)return;k=clamp(k,0,1);const c=Q[red?1:0],hi=H[red?1:0],in_=Math.min(1,k*6),hot=clamp((k-.74)/.26,0,1),E=hot>.5?PAP:hi,pul=.85+.15*Math.sin(W.rt*18);
 if(o.up){// 빛기둥: 바닥으로 갈수록 짙다
  for(let i=0;i<h;i+=4){const u=i/h,a=(.02+.26*u**1.7+.12*k*u)*in_;strip(X+1,Y+i,w-2,Math.min(4,h-i),c,a)}
  const sd=Math.round(lerp(Math.min(18,w*.3),0,Math.min(1,k*1.25)));for(let i=0;i<h;i+=4){const u=i/h,a=(.12+.75*u*u)*in_;strip(X-sd,Y+i,1,4,c,a);strip(X+w-1+sd,Y+i,1,4,c,a)}
  const yy=Y+Math.round((h-2)*k*k);strip(X+3,yy,w-6,1,E,.55+.45*k);for(let i=1;i<5;i++)strip(X+3+i,yy-i*4,w-6-i*2,3,c,(.22-.04*i)*in_);
  const ew=w*(.5+.5*k);for(const[d,q]of[[0,1],[1,.8],[2,.5]]){strip(Math.round(X+w/2-ew*q/2),Y+h-1+d,Math.round(ew*q),1,d?c:E,(.95-d*.25)*in_)}
  if(red)for(const j of[-1,1]){const x0=X+w/2+j*Math.max(5,w*.28);for(let q=0;q<3;q++)strip(Math.round(x0)-q,Y+h-9-q+Math.round(((W.rt*22)%8)),q*2+1,1,E,.5*in_)}return}
 const f=o.f||0,R=Math.min(h>>1,w>>1,20),lane=w>G.VW*.8;const cut=d=>d>=R?0:Math.round(R-Math.sqrt(Math.max(0,R*R-(R-d)*(R-d))));
 for(let i=0;i<w;i+=3){const bw=Math.min(3,w-i),u=f>0?i/w:f<0?1-i/w:Math.abs(i/w-.5)*2,e=lane?R:f>0?w-i-1:f<0?i:Math.min(i,w-i-1),q=cut(e),t=f?u:u,dn=t<=k?1:.45;const a=((lane?.13:.04+.20*u)+.08*k)*dn*in_;
  const H_=h-q*2;if(H_<=0)continue;if(X+i>G.VW||X+i<-3)continue;strip(X+i,Y+q,bw,H_,c,a);const l=(lane?.75:.12+.8*u)*in_;strip(X+i,Y+q,bw,1,hot>.5?PAP:c,l);strip(X+i,Y+h-1-q,bw,1,hot>.5?PAP:c,l);if(red&&q<h/2-5&&(i/3|0)%3===(W.rt*14|0)%3)strip(X+i,Y+q+3,bw,1,c,l*.6),strip(X+i,Y+h-4-q,bw,1,c,l*.6)}
 // 달려가는 선: 끝에 닿는 순간이 맞는 순간
 const ln=(pos,d)=>{const e=d>0?w-pos-1:pos,q=cut(e),X_=X+Math.round(pos);strip(X_,Y+q,2,h-q*2,E,(.55+.45*k)*pul*in_);for(let i=1;i<6;i++){const p2=pos-d*i*3;if(p2>0&&p2<w)strip(X+Math.round(p2),Y+cut(d>0?w-p2-1:p2),3,h-cut(d>0?w-p2-1:p2)*2,c,(.24-.04*i)*in_)}};
 if(o.inw){ln((w/2-2)*k,1);ln(w-2-(w/2-2)*k,-1)}else if(f>0)ln((w-2)*k,1);else if(f<0)ln((w-2)*(1-k),-1);else{ln(w/2+(w/2-2)*k,1);ln(w/2-(w/2-2)*k,-1)}
 // 그 보스의 조각이 공격 방향으로 흘러간다
 const bx=o.fo&&D.at['fx_'+o.fo]?'fx_'+o.fo:'bfx';if(o.fo&&D.at[bx][o.fo+'_pc'])for(let i=0;i<4;i++){const u=(W.rt*(.55+.5*k)+i/4)%1,yy=.22+.56*((i*.37+.15)%1),px=f<0?1-u:u;spr(bx,o.fo+'_pc',(i+(W.rt*6|0))%6,X+w*px,Y+h*yy,0,c,EMA(.75*Math.sin(u*Math.PI)*in_))}}
W.mk=zone;
/** 이어진 고리. k 만큼만 그린다 */
const arc=(X,Y,r,k,c,a,w=2)=>{const n=Math.max(16,Math.round(r*3.4));for(let i=0;i<n*k;i++){const q=i/n*TAU-1.57;G.rect(Math.round(X+Math.cos(q)*r)-(w>>1),Math.round(Y+Math.sin(q)*r)-(w>>1),w,w,c,EMA(a))}};
/** 머리 위 표시. 금빛은 찌, 붉은 것은 바늘. 고리의 빛이 한 바퀴 다 줄면 찌가 물속으로 쑥 들어간다 */
export function float(x,y,t,T,red,s=1){const k=clamp(1-t/T,0,1),c=Q[red?1:0],hi=H[red?1:0],dn=t<.13,X0=Math.round(clamp(x-W.cx,18,G.VW-18)),Y0=Math.round(clamp(y-W.cy,42,G.VH-60)),off=Math.abs(X0-(x-W.cx))>6,in_=Math.min(1,k*7),R=Math.round((s>1.2?17:14)+(1-in_)*9);
 if(dn){const u=1-t/.13,r=R+u*9;arc(X0,Y0,r,1,PAP,1-u*.7,2);arc(X0,Y0,R-2,1,c,.9*(1-u*.4),1)}else{arc(X0,Y0,R,1,INK,.7*in_,3);arc(X0,Y0,R,1,c,.28*in_,1);arc(X0,Y0,R,1-k,k>.7?PAP:c,in_,2)}
 const nib=k>.36&&k<.46||k>.62&&k<.7?3:0,d=dn?7:Math.round(Math.sin(W.rt*6)*1+nib),wl=Y0+4,px=(a,b,w,cl,al=1)=>{const y=Y0+b+d;if(y>wl)strip(X0+a,y,w,1,cl,al*.38);else strip(X0+a,y,w,1,cl,al)};
 if(!red){const B=[3,5,5,6,6,6,6,6,5,5,4,3];for(let i=0;i<5;i++)px(0,-12+i,1,PAP);px(-1,-12,3,c);for(let i=0;i<12;i++){const w=B[i];px(-w-1,i-7,w*2+3,INK)}for(let i=0;i<12;i++){const w=B[i],cl=i<6?c:i<8?PAP:i<11?hex('#d8602c'):hex('#8c3420');px(-w,i-7,w*2+1,cl);if(i>0&&i<6)px(-w+1,i-7,2,hi);if(i<11)px(w-1,i-7,2,i<6?hex('#c88a1c'):i<8?hex('#c8bcae'):hex('#8c3420'))}}
 else{const S_=[[-3,-11,4],[-4,-10,2],[1,-10,2],[-4,-9,2],[1,-9,2],[-3,-8,4]];const L=[];for(let i=-7;i<4;i++)L.push([-2,i,2]);L.push([-2,4,3],[-1,5,4],[0,6,6],[2,7,4],[5,5,3],[6,4,3],[7,3,2],[7,2,2],[7,1,2],[7,0,2],[6,-1,3],[5,0,2],[4,1,2]);for(const[a,b,w]of[...S_,...L]){px(a-1,b,w+2,INK);px(a,b-1,w,INK);px(a,b+1,w,INK)}for(const[a,b,w]of S_)px(a,b,w,hi);for(const[a,b,w]of L){px(a,b,w,c);px(a,b,1,hi)}}
 const wv=dn?1:Math.sin(W.rt*5)*1.5;strip(X0-9+Math.round(wv),wl,7,1,hex('#9cf4ea'),.9*in_);strip(X0+3-Math.round(wv),wl,7,1,hex('#9cf4ea'),.9*in_);strip(X0-5,wl+2,11,1,hex('#4cb4b8'),.7*in_);
 if(off){const g=sgn(x-W.cx-X0);for(let i=0;i<5;i++)strip(X0+g*(R+7-i),Y0-i,1,i*2+1,c,1)}}
const top=m=>{if(m.a==='b5'){const h=['sweep','grab','fist','reach'].includes(m.st)?m.H:null;return h?[h.x,h.y-46]:m.st==='clap'?[(m.h1.x+m.h2.x)/2,m.h1.y-66]:[m.x,(m.by||m.y)-196+(m.low||0)*78]}if(m.a==='b4'&&m.hid)return[m.bx,m.fY-120];if(m.a==='b2'&&m.st==='sink'&&m.q===2)return[m.tx,m.fY-128];if(m.boss){if(m.boxes){let t=1e9;for(const b of m.boxes())t=Math.min(t,b.y);return[m.x,t-32]}return[m.x,m.y-(m.h||60)-44]}return[m.x,m.y-m.h-(m.fly?6:0)-30]};
const dots=(x,y,a,n,k,c,w=3)=>{for(let i=18;i<n;i+=11){const o=(i+W.rt*80)%11,d=i+o;G.rect(Math.round(x-W.cx+Math.cos(a)*d)-1,Math.round(y-W.cy+Math.sin(a)*d)-1,w,w,k>.78&&Math.floor(W.rt*22)&1?PAP:c,EMA(d/n<k?1:.42))}};
// 때리는 몸이 따로 있거나(손·그림자), 시간만 있고 자리가 다른 패턴. t: 남은 초, T: 전체, z: 맞는 자리들
const q1=(T,o={})=>m=>m.q===1?{t:(typeof T==='function'?T(m):T)-m.s,T:typeof T==='function'?T(m):T,...(typeof o==='function'?o(m):o)}:null,TT=(T,o={})=>m=>({t:T-m.s,T,...(typeof o==='function'?o(m):o)});
const fwd=(m,n,h)=>[m.face>0?m.x:Math.max(m.L-10,m.x-n),m.y-h,m.face>0?Math.min(n,m.R+10-m.x):Math.min(n,m.x-m.L+10),h];
const V={
 'b1/beam':q1(.95,{red:1}),'b1/spin':q1(.8,m=>({red:1,z:[fwd(m,250,86)],f:m.face})),
 'b1/tower':m=>m.q===3?{t:m.H_+TF-m.s,T:m.H_+TF,red:1,z:[[m.x-62,m.fY-150,124,150]],up:1,nf:1}:null,
 'b2/bid':q1(m=>.7/m.spd,{red:1}),'b2/spit':q1(.42),'b2/sink':m=>m.q===2?{t:.95-m.s,T:.55,red:1,z:[[m.tx-40,m.fY-96,80,96]],up:1}:null,
 'b2/lot':q1(m=>1.9/m.spd,m=>{const t=1.9/m.spd-m.s,{n,w}=m.lanes(),z=[];if(t<.75)for(let i=1;i<=n;i++)if(i!==m.safe)z.push([m.L+(i-1)*w+3,m.fY-104,w-6,104]);return{red:1,z,up:1,zk:1-t/.75}}),
 'b4/sink':m=>{if(m.q!==2)return null;const T=(m.n>1?.72:1)/m.spd;return{t:T-m.s,T,red:1,z:[[m.bx-25,m.fY-104,50,104]],up:1}},
 'b5/fist':m=>{if(m.q!==1)return null;const T=.68/m.spd,h=m.H;return{t:T-m.s,T,red:1,z:[[h.x-30,h.y+18,60,Math.max(6,m.fY-h.y-18)]]}},
 'b5/sweep':m=>{if(m.q!==1)return null;const T=.75/m.spd;return{t:T-m.s,T,red:1,z:[[m.L,m.fY-46,m.R-m.L,46]],f:-m.H.s}},
 'b5/grab':m=>{if(m.q!==1)return null;const T=1/m.spd,h=m.H;return{t:T-m.s,T,z:[[h.s>0?h.x-163:h.x-38,h.y-28,201,56]],f:-h.s}},
 'b5/clap':m=>{if(m.q!==1)return null;const T=.85/m.spd,a=m.h1.x<m.h2.x?m.h1:m.h2,b=a===m.h1?m.h2:m.h1;return{t:T-m.s,T,red:1,inw:1,z:[[a.x,a.y-28,b.x-a.x,56]]}},
 'b5/ball':q1(1.05,{red:1,d(m,k,c){for(let i=0;i<=26;i++){const ph=Math.cos(i/26*Math.PI),x=m.cx+m.dir*(m.R-m.L)*.55*ph,y=m.fY-46-Math.pow(Math.abs(ph),1.6)*150;G.rect(Math.round(x-W.cx)-2,Math.round(y-W.cy)-2,4,4,c,EMA(i/26<k?1:.4))}}}),
 'b5/eye':q1(1,{red:1,d(m,k,c){dots(m.x,m.by-150+m.low*78,1.57+m.dir*1.12,330,k,c,4)}}),
 'm1/spit':q1(.52),'m2/slide':q1(.6,m=>({red:1,z:[fwd(m,420,60)],f:m.face})),'m2/stomp':q1(.42,{red:1}),'m2/toss':q1(m=>.55/m.spd),'m2/frost':m=>m.s<.7?{t:.7-m.s,T:.7,red:1,z:[fwd(m,262,66)],f:m.face}:null,
 'm3/fan':q1(m=>.62/m.spd,{aim:1}),'m3/ring':m=>m.s<.6?{t:.6-m.s,T:.6}:null,'hero/shoot':q1(m=>.34/m.spd,{aim:1}),'m5/rain':m=>m.s<.5?{t:.5-m.s,T:.5,red:1}:null,'m5/reach':m=>m.s<.5?{t:.5-m.s,T:.5,red:1}:null,
 'ray/tell':TT(.62,{aim:1}),'star/tell':TT(.42,{aim:1}),'snip/tell':TT(.95),'pot/tell':TT(.5),'sunf/tell':TT(.7),
 'sunf/up':TT(.62,m=>({red:1,z:[[m.x-26,m.y,52,Math.max(20,(ground(m.x,m.y,260)||m.y+90)-m.y)]]})),
 'jelly/tell':TT(.62,m=>({red:1,z:[[m.x-46,m.y-52,92,96]]})),'eelg/rum':TT(.55,m=>({red:1,z:[[m.x-13,m.y-58,26,58]],up:1}))};
const boxOf=(m,q)=>{const w=q[2]-q[0];let x=m.face>0?m.x+q[0]:m.x-q[2],r=x+w;if(m.boss){x=Math.max(x,m.L-14);r=Math.min(r,m.R+14)}return[x,m.y+q[1],r-x,q[3]-q[1]]};
/** 지금 무엇을 예고하고 있나. 없으면 null */
export const info=m=>{if(m.dead||m.dying||m.st==='stun'||m.st==='wait'||m.a==='b3'||m.st==='hold')return null;if(m.tw)return twInfo(m);const v=V[(m.boss?m.a.replace(/^m1./,'m1'):m.t)+'/'+m.st];if(v){const r=v(m);return r&&r.t>-.03?r:null}
 if(m.tH==null||m.tH<-.03||!m.tT||!m.tk_)return null;const q=TAB[m.tk_];if(q&&q[4]===3)return null;return{t:m.tH,T:m.tT,red:q&&q[5],z:q&&q[4]===0?[boxOf(m,q)]:null,aim:q&&q[4]===1,f:m.face}};
export const isRed=m=>{const i=info(m);return!!(i&&i.red)};
/** 예고가 시작되고 끝나는 때를 잰다 */
export function tellStep(){for(const m of W.mobs){const t=m.tH;if(t==null||m.dead||m.dying){m.tP=null;continue}if(t>0&&(m.tP==null||t>m.tP+.03)){m.tT=Math.max(.2,t);m.tk_=null;m.tq=0}m.tP=t;if(!m.tk_&&++m.tq>1)m.tk_=key(m);
  if(W.rec){if(t>.04&&m.tk_){m.rr={k:m.tk_,x:m.x,y:m.y,f:m.face,px:W.P.x,py:W.P.y,b:null}}}}}
const hotc=(k,c)=>k>.8?PAP:c;
/** 장면 속: 몸 테두리와 빛 */
export function tellBack(){if(SC.on)return;for(const m of W.mobs){const o=info(m);if(!o)continue;const k=clamp(1-o.t/o.T,0,1),c=Q[o.red?1:0];if(o.z&&o.z.length<2){const z=o.z[0];light(z[0]+z[2]/2,z[1]+z[3]/2,Math.min(150,40+Math.max(z[2],z[3])*.7),o.red?[1,.3,.2]:[1,.8,.35],.2+.5*k)}
  if(m.rim&&m.a!=='b5'&&!m.hid&&!(m.dn>0)&&!m.shut&&(k>.4||Math.floor(W.rt*12)&1))m.rim(hotc(k,c))}}
/** 화면 위: 어두운 곳에서도 똑같이 보이게 빛의 영향을 받지 않는 층에 그린다 */
export function tellUI(){if(SC.on||!W.P||W.P.dead)return;const I=[];for(const e of W.ents)if(e.tz&&!e.gone)e.tz();
 for(const m of W.mobs){const o=info(m);if(!o)continue;I.push(m,o);const k=clamp(1-o.t/o.T,0,1),red=o.red?1:0,c=Q[red];if(o.z)for(const z of o.z)zone(z[0],z[1],z[2],z[3],o.zk??k,red,{...o,fo:m.boss?m.a==='hero'?'m4':m.a.slice(0,2):0});if(o.d)o.d(m,k,hotc(k,c));
  if(o.aim){const p=W.P,x0=m.x-W.cx,y0=(m.a==='m3'?m.y-14:m.hy?m.hy():m.y-m.h/2)-W.cy,x1=p.x-W.cx,y1=p.y-22-W.cy,d=Math.hypot(x1-x0,y1-y0)||1,ux=(x1-x0)/d,uy=(y1-y0)/d,n=Math.min(d,260);for(let i=20;i<n;i+=12){const a=i+(W.rt*80)%12,X=Math.round(x0+ux*a),Y=Math.round(y0+uy*a),s=a/n<k?1:.45,z=a/n<k?4:3;G.rect(X-(z>>1)-1,Y-(z>>1)-1,z+2,z+2,INK,EMA(.7*s));G.rect(X-(z>>1),Y-(z>>1),z,z,hotc(k,c),EMA(s))}}}
 // 날아오는 것: 가까워지면 테두리가 선다
 for(const q of W.proj){if(!q.foe)continue;const p=W.P,d=Math.hypot(p.x-q.x,p.y-22-q.y),red=q.parry===0,X=Math.round(q.x-W.cx),Y=Math.round(q.y-W.cy),c=Q[red?1:0];if(X<-10||X>G.VW+10)continue;if(d>170)continue;const a=.35+.6*(1-d/170),R=(q.r||5)+4+(d<120?Math.sin(W.rt*24):0);arc(X,Y,R,1,c,a);const v=Math.hypot(q.vx,q.vy);if(v>40&&!q.g)for(let i=1;i<5;i++)G.rect(Math.round(X+q.vx/v*(R+3+i*7))-1,Math.round(Y+q.vy/v*(R+3+i*7))-1,2,2,c,EMA(a*(1-i*.2)))}
 for(let i=0;i<I.length;i+=2){const m=I[i],o=I[i+1],[x,y]=top(m);float(x,o.nf?m.fY-178:y,Math.max(0,o.t),o.T,o.red,m.boss?1.5:1)}
 if(I.length&&!S.v.fl.t_tell){S.v.fl.t_tell=1;W.cb.toast&&W.cb.toast('찌가 잠기면 온다 · 금빛은 낚싯줄로 받아치고, 붉은 것은 대시',3.4)}}
const th=W.threat;W.threat=p=>{const o=[];for(const m of W.mobs)if(m.tH!=null&&m.tH<.4&&isRed(m)){o.push(m,m.tH);m.tH=null}const r=th(p);for(let i=0;i<o.length;i+=2)o[i].tH=o[i+1];return r};
// 실제 판정에서 맞는 자리를 뽑아 표를 만든다(개발용). W.rec가 없으면 아무 일도 하지 않는다
for(const C of[Boss,Mob]){const a=C.prototype.atk;C.prototype.atk=function(b,k,o){const R=W.rec;if(!R)return a.call(this,b,k,o);const r=this.rr,red=o&&o.parry===0?1:0;if(!r){const u=(this.a||this.t)+'/'+this.st;R.un[u]=(R.un[u]||0)+1;return false}r.b??=W.t;if(W.t-r.b<.34){const f=r.f,x0=f>0?b.x-r.x:r.x-b.x-b.w;(R.s[r.k]??=[]).push([r.b,x0,b.y-r.y,x0+b.w,b.y+b.h-r.y,red])}return false}}
