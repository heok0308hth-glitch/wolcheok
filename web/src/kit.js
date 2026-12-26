/* 3.7 보스들이 함께 쓰는 뼈대. 그림과 규칙은 dozen.js에서 보스마다 따로 준다 */
import*as G from'./gl.js';import{clamp,lerp,sgn,rnd,damp,hex,EMA,AL,sfx,text}from'./core.js';import{W,fx,shake,shot,light}from'./world.js';import{ent}from'./haz.js';
export const WH=hex('#ffffff'),GOLD=hex('#ffd84c'),INK=hex('#120c1a');
/** 그 패턴이 끝나거나 보스가 쓰러지면 함께 사라지는 장치 */
export const own=(b,o)=>{const st=b.st,f=o.step;return ent({...o,step(dt){this.s+=dt;if(b.dying||b.st!==st){this.die&&this.die();this.gone=1;return}f&&f.call(this,dt)}})};
/** 예고 네모만 그린다: rect()는 [x,y,w,h], T초 */
export const mark=(b,T,rect,o={})=>own(b,{step(){if(this.s>T)this.gone=1},draw(){},tz(){const r=rect(this.s);r&&W.mk(r[0],r[1],r[2],r[3],clamp(this.s/T,0,1),o.red??1,{up:o.up??1,lit:0,f:o.f||0})}});
/** 정한 박자로 k번 부른다. 다 부르고 tail초가 지나면 true */
export const beat=(b,n,t0,gap,f,tail=.8)=>{if(!b.q){b.q=1;b.k=0;b.vx=0;b.face=sgn(b.P.x-b.x)||1}if(b.k<n&&b.s>(t0+b.k*gap)/b.spd)f(b.k++);return b.k>=n&&b.s>(t0+(n-1)*gap)/b.spd+tail};
/** 선분에 닿았는가 */
export const pseg=(b,x0,y0,x1,y1,r,d)=>{const p=W.P,dx=x1-x0,dy=y1-y0,t=clamp(((p.x-x0)*dx+(p.y-22-y0)*dy)/(dx*dx+dy*dy||1),0,1),X=x0+dx*t,Y=y0+dy*t;return Math.hypot(p.x-X,(p.y-22-Y)*.62)<r+7&&b.atk({x:p.x-6,y:p.y-34,w:12,h:24},d,{parry:0})};
/** 둥근 자리에 닿았는가 */
export const pdot=(b,x,y,r,d,o)=>{const p=W.P;return Math.hypot(p.x-x,(p.y-22-y)*.75)<r+9&&b.atk({x:p.x-6,y:p.y-34,w:12,h:24},d,{parry:0,...o})};
/** 뛰어내리기. 그림자 상자가 곧 맞는 자리 */
export const leapK=(b,dt,o)=>{const p=b.P;if(!b.q){b.q=1;b.pn??=o.n||1;b.vx=0;b.s=0;b.face=sgn(p.x-b.x)||1;b.anim('crouch',.3)}
 if(b.q===1&&b.s>(o.pre??.32)/b.spd){b.q=2;b.s=0;b.b=0;const T=o.T||.86,tx=clamp(o.tx?o.tx():p.x+p.vx*(o.lead??.3),b.L+20,b.R-20);b.vy=-650*T;b.gr=0;b.vx=clamp((tx-b.x)/T,-760,760);b.anim('leap',T*.5);sfx('jump',.7,o.pit||.8);const hw=o.hw||42,hh=o.hh||88;mark(b,T,()=>b.q===2?[b.x+b.vx*Math.max(0,T-b.s)-hw,b.fY-hh,hw*2,hh]:null)}
 else if(b.q===2){if(b.vy>0&&b.an!=='fall')b.anim('fall',.4);if(b.gr&&b.s>.2){b.q=3;b.s=0;b.vx=0;b.anim('land',.6);sfx('slam',.9,o.pit||1);shake(.7,0,1);fx('dust',b.x,b.fY-4,{d:.45,s:1.6});b.atk({x:b.x-(o.hw||42),y:b.fY-(o.hh||88),w:(o.hw||42)*2,h:o.hh||88},o.dmg||16,{parry:0});o.on&&o.on()}}
 else if(b.q===3&&b.s>(b.pn>1?o.gap??.12:o.rec??.7)){if(--b.pn>0){b.q=0;b.s=0}else return true}return false};
/** 끝에서 끝까지 돌진 */
export const dashK=(b,dt,o)=>{const p=b.P,T=(o.T||.55)/b.spd,h=o.h||48;if(!b.q){b.q=1;b.pn??=o.n||1;b.vx=0;b.s=0;b.b=0;b.face=sgn(p.x-b.x)||1;b.anim(o.tell||'tell3',T);b.tw={T,t:T,red:1,q:[0,-h-(o.up||0),1400,-(o.up||0)]}}
 if(b.q===1){b.tw.t=T-b.s;if(b.s>T){b.tw=null;b.q=2;b.s=0;b.anim(o.an||'atk3',o.ad||.4,o.al||0);sfx('dash',1,o.pit||.9)}}
 else if(b.q===2){b.vx=b.face*(o.v||620)*b.spd;if(o.up){b.air=1;b.y=damp(b.y,b.fY-o.up,14,dt);b.x=clamp(b.x+b.vx*dt,b.L+18,b.R-18)}o.trail&&o.trail();if(!b.b&&b.atk({x:b.x-(o.w||34),y:b.y-h,w:(o.w||34)*2,h},o.dmg||16,{parry:0}))b.b=1;if(b.x<=b.L+20&&b.face<0||b.x>=b.R-20&&b.face>0){b.vx=0;b.q=3;b.s=0;shake(.4,b.face,0);sfx('slam',.5);o.wall&&o.wall()}}
 else if(b.q===3&&b.s>(b.pn>1?o.gap??.12:.1)){if(--b.pn>0){b.q=0;b.s=0}else return true}return false};
/** 사라졌다가 나타나기 */
export const gone=(b,on)=>{b.shut=on?1:0;b.hid=on?1:0};
export const disc=(x,y,r,c,m)=>{for(let j=-Math.ceil(r);j<=r;j+=2){const z=Math.sqrt(Math.max(0,r*r-j*j));if(z>.5)G.rect(Math.round(x-z),Math.round(y+j),Math.round(z*2),2,c,m)}};
export const hoop=(x,y,r,c,m,s=3,n=0)=>{n=n||Math.min(72,Math.ceil(r*.7));for(let i=0;i<n;i++){const a=i/n*6.2832;G.rect(x+Math.cos(a)*r-s/2,y+Math.sin(a)*r-s/2,s,s,c,m)}};
export const starS=(X,Y,r,a,c,m)=>{for(let i=0;i<5;i++){const q=a+i*1.2566;const x=Math.cos(q)*r,y=Math.sin(q)*r,u=Math.cos(q+1.57)*r*.42,v=Math.sin(q+1.57)*r*.42;G.quad4('white',X+x,Y+y,X+u,Y+v,X,Y,X-u,Y-v,0,0,1,1,c,m)}disc(X,Y,r*.4,c,m)};
/** 돌린 네모 여럿: [x0,y0,x1,y1,색,빛나나] */
export const rot=(X,Y,a,L)=>{const c=Math.cos(a),s=Math.sin(a);for(const[x0,y0,x1,y1,k,e]of L)G.quad4('white',X+x0*c-y0*s,Y+x0*s+y0*c,X+x1*c-y0*s,Y+x1*s+y0*c,X+x1*c-y1*s,Y+x1*s+y1*c,X+x0*c-y1*s,Y+x0*s+y1*c,0,0,1,1,k,e?G.EM:G.M0)};
export const sag=(x0,y0,x1,y1,g,c,m,w=1)=>{const n=Math.max(4,Math.ceil(Math.hypot(x1-x0,y1-y0)/10));let px=x0,py=y0;for(let i=1;i<=n;i++){const t=i/n,X=lerp(x0,x1,t),Y=lerp(y0,y1,t)+Math.sin(t*3.1416)*g;G.line(px,py,X,Y,c,m,w);px=X;py=Y}};
export const say=(X,Y,s,c)=>text(s,X,Y,c||WH,'x',1,INK);
export{ent,shot,light};
