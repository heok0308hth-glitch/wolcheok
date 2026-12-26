// 보스 전용 이펙트. 보스가 움직이는 동안 생긴 효과·장치·탄환은 전부 그 보스의 재료로 바뀐다. 서로 나눠 쓰는 그림은 없다
import*as G from'./gl.js';import{clamp,sgn,rnd,TAU,hex,D,sfx,nf}from'./core.js';import{W,FXH,fx,light}from'./world.js';import{Boss}from'./boss.js';import{MIDS}from'./mid.js';
export const okey=b=>b.a==='hero'?'m4':b.a.slice(0,2);
// 색: 알갱이, 빛, 꼬리
const T={b1:[['#f08c30','#ffd070','#fff0b8'],[1,.75,.35]],b2:[['#160a24','#6c3c8c','#e0a030'],[.75,.45,.9]],b3:[['#1cb0c8','#7cf4ec','#f8f07c'],[.4,1,1]],b4:[['#38c0b8','#98ecd8','#ffffff'],[.4,1,.9]],b5:[['#0a0812','#c02c3c','#e8dcc8'],[1,.92,.8]],
m1:[['#58381e','#8c6032','#c09450'],[.8,.55,.3]],m2:[['#74bcdc','#b4e4f4','#ffffff'],[.6,.9,1]],m3:[['#a0e0dc','#f0563c','#ffd048'],[1,.8,.5]],m4:[['#88a4d4','#ff7464','#ffffff'],[.7,.8,1]],m5:[['#7c1020','#ff6458','#c8d0dc'],[1,.35,.35]],m6:[['#8c7a64','#f08c38','#dcc8a0'],[1,.8,.55]],m7:[['#f0e4c0','#ffc048','#3c4c74'],[1,.8,.4]],m8:[['#90b4e4','#f4e8b0','#ffffff'],[.75,.9,1]]};
for(const k in T)T[k][0]=T[k][0].map(c=>hex(c));
Object.assign(T,{n1:[['#9a4c2c','#ef8438','#a5fbe8'],[1,.7,.4]],n2:[['#a07428','#dcb04c','#ffffff'],[1,.9,.6]],n3:[['#3c8c78','#98ecd8','#ffe690'],[.5,1,.9]],n4:[['#8c1c34','#d84048','#fff8e0'],[1,.6,.6]],n5:[['#2c549c','#6c9cd8','#7cf0ff'],[.45,.8,1]],n6:[['#b87418','#fff08c','#6860a0'],[1,.9,.5]],n7:[['#84581c','#ffe088','#f8fcf0'],[1,.9,.6]],n8:[['#6c5434','#d4c080','#e84c48'],[.9,.8,.55]],n9:[['#8850a8','#ff5a50','#4a8cff'],[.9,.6,1]],na:[['#141040','#7070d0','#ffffff'],[.6,.6,1]],nb:[['#981428','#ff8c68','#f4ecd8'],[1,.6,.45]],nc:[['#5c5464','#dcd8c8','#ffe690'],[1,.95,.8]]});
for(const k in T)if(k[0]==='n')T[k][0]=T[k][0].map(c=>hex(c));
/** 새 보스들은 이펙트 장을 따로 갖는다 */
const BX=k=>D.at['fx_'+k]?'fx_'+k:'bfx';
const FL=G.rgb(1,1,0,1);let tick=-1,big=[];
const piece=(o,x,y,vx,vy,s=1)=>W.fx.push({a:BX(o),bx:1,n:o+'_pc',fi:Math.floor(Math.random()*6),x,y,t:0,d:rnd(.35,.75),f:0,r:rnd(TAU),s:s*rnd(.8,1.3),vx,vy,g:o==='b4'||o==='b5'?-40:o==='m3'?60:420,vr:rnd(-9,9),m:G.EM});
/** 공용 효과 이름 → 이 보스의 그림 */
FXH.fx=(n,x,y,o)=>{const k=W.fxo;if(!k)return false;const p=k+'_',A=D.at[BX(k)],l=T[k][1];let m=null,s=o.s||1;
 if(n==='dust'||n==='splash'){if(W.t!==tick){tick=W.t;big=[]}if((s>=1.35||n==='splash'&&s>=1.2)&&!big.some(b=>Math.abs(b-x)<96)){big.push(x);m='slam';s=clamp(s*.72,.8,1.35)}else{m='tr';s=clamp(s,.7,1.3)}}
 else if(/^hit/.test(n)){m='hit';if(o.c!==undefined)return void W.fx.push({n:p+m,a:BX(k),bx:1,x,y,t:0,d:.3,f:0,r:0,s:s*.9,c:o.c,m:FL,l:o.l,lr:o.lr})||true}
 else if(n==='boom'){m='boom';s*=.62}else if(n==='parry'){m='boom';s*=.8}else if(n==='ring'){m='hit';s*=1.5}else if(n==='cross'){m='hit';s*=1.3}
 else if(/^sl_/.test(n)){m='sl'+({f:'o'}[n[3]]||n[3]);if(o.f===undefined&&W.fxb)o.f=W.fxb.face<0?1:0}else if(n==='th_r'){m='sld';s*=.8}
 if(!m||!A[p+m])return false;const r=/^sl/.test(m)?0:o.r||0;W.fx.push({...o,n:p+m,a:BX(k),bx:1,x,y,t:0,d:Math.max(o.d||.26,m==='slam'?.46:m==='boom'?.5:m==='tr'?.36:.24),f:o.f||0,r,s:k==='m8'&&m==='slam'?s*.72:s,c:k==='m8'&&m==='slam'?hex('#a8bce8',.72):undefined,m:G.EM,l:o.l||m==='slam'?l:undefined,vx:o.vx,vy:o.vy});return true};
FXH.burst=(x,y,n,sp,o)=>{const k=W.fxo;if(!k)return null;const c=Math.min(9,Math.ceil(n*.45));for(let i=0;i<c;i++){const a=o.dir==null?rnd(TAU):o.dir+rnd(-1,1)*(o.spr??3)/2,v=sp*rnd(.3,1);piece(k,x,y,Math.cos(a)*v,Math.sin(a)*v)}return T[k][0]};
const SH=new Set(['orb','redorb','ink','bolt','crum']);
FXH.shot=q=>{const k=W.fxo;if(!k)return;q.fo=k;if((q.a||'misc')==='misc'&&(SH.has(q.n||'redorb')||k==='m5'&&q.n==='hookd')){q.s=clamp((q.r||5)/6.4*(q.n==='hookd'?1.2:1),.8,1.9);q.a=BX(k);q.n=k+'_shot';q.rot=0;q.spin=0;q.c=undefined;q.l=T[k][1];if(q.trail)q.trail=T[k][0][0]}};
/** 달리는 충격파와 솟는 기둥도 저마다 다르다 */
FXH.wave=e=>{const bx=e.fo&&BX(e.fo);if(!e.fo||!D.at[bx][e.fo+'_wv'])return false;const n=e.fo+'_wv';W.sprF(bx,n,Math.floor(e.s*16)%nf(bx,n),e.x-W.cx,e.y-W.cy,e.d<0?1:0,(e.h||20)/24);light(e.x,e.y-10,60,T[e.fo][1],.7);return true};
FXH.pillar=(e,w,h,q)=>{const n=(e.fo||'')+'_pl';if(!D.at.bfx[n])return false;W.sprF('bfx',n,Math.floor(e.s*18)%nf('bfx',n),e.x-W.cx,e.y-W.cy,0,w/14,h/150,G.rgb(0,.6,0,q));light(e.x,e.y-60,120,T[e.fo][1],q);return true};
/** 무기를 휘두를 때 남는 자국 */
const ARC={'b1/slam':['d',44,-46,1.1],'b2/gavel':['d',30,-54,1.05],'m2/chop':['d',26,-52,1.15],'m1/bite':['o',22,-32,.62],'m1/leap':['d',6,-26,.7],'m4/dash':['o',8,-24,.7],'m4/dive':['d',4,-20,.7],'m5/cut':['d',20,-42,1],'m5/leap':['d',10,-40,.95],'m5/spin':['o',0,-36,.95],'b4/thrust':['o',26,-30,.8],'b4/leap':['d',6,-20,.8],'m3/dive':['o',10,-14,.9],'b4/taew':null};
const wrap=(C,f)=>{const o=C[f];if(!o)return;C[f]=function(...a){const p=W.fxo,b=W.fxb;W.fxo=okey(this);W.fxb=this;const E=W.ents,n=new Set(E);try{return o.apply(this,a)}finally{for(const e of W.ents)if(e.fo===undefined&&!n.has(e))e.fo=okey(this);W.fxo=p;W.fxb=b}}};
const seen=new Set();const all=C=>{for(let p=C;p&&p!==Object.prototype;p=Object.getPrototypeOf(p)){if(seen.has(p))continue;seen.add(p);for(const f of['step','breakP','phase','lose','fury'])if(Object.prototype.hasOwnProperty.call(p,f))wrap(p,f)}};
export const skin=L=>{for(const C of[...L,...MIDS])all(C.prototype);const a=Boss.prototype.atk;Boss.prototype.atk=function(b,k,o){const r=ARC[okey(this)+'/'+this.st];if(r&&(!this.aT||W.t-this.aT>.3)){this.aT=W.t;const mc=okey(this)==='m4'&&this.st==='combo';if(mc&&this.i===2)return a.call(this,b,k,o);const s=mc&&this.i===1?'u':r[0];fx('sl_'+s+'r',this.x+this.face*r[1],this.y+r[2],{d:.26,s:r[3],l:T[okey(this)][1],lr:120})}return a.call(this,b,k,o)}};
