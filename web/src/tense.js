// 긴장: 몰릴수록 보스의 숨이 짧아지고, 마지막에는 어둠 속에서 남은 것을 전부 쏟아 낸다. 버티면 크게 무너진다
import*as G from'./gl.js';import{clamp,lerp,rnd,damp,hex,S,A,sfx}from'./core.js';import{W,fx,shake,shock,slow,part}from'./world.js';import{Boss,B1,B2,B3,B4,B5}from'./boss.js';import{MIDS}from'./mid.js';import{M6,M7,M8}from'./trio.js';import{NS}from'./dozenx.js';import{SC}from'./scene.js';
const[M1,M2,M3,M4,M5]=MIDS;
// at: 이 체력 아래에서 한 번 / q: 이어서 쓰는 패턴 / fl: 그동안 더 깎이지 않는 바닥
const F=[[B1,{at:.3,q:['tower','dark'],fl:.06,s:'등대가 마지막 불을 삼킨다'}],[B2,{at:.3,q:['coins','count'],fl:.06,s:'남은 물건, 전부 떨이!'}],[B3,{at:.3,q:['swit','aim'],fl:.06,s:'이번 역은 종점입니다'}],[B4,{at:.3,q:['line','sink'],fl:.06,s:'숨이 끝까지 차오른다'}],[B5,{at:.32,q:['drum','halo'],fl:.215,s:'하나만, 딱 하나만 더'}],
[M1,{at:.24,q:['cross','leap'],fl:.05,s:'형제가 눈을 맞춘다'}],[M2,{at:.24,q:['slide','frost'],fl:.05,s:'문이 닫힌다'}],[M3,{at:.24,q:['twist','dive'],fl:.05,s:'바람이 한곳으로 모인다'}],[M4,{at:.24,q:['sew','echo'],fl:.05,s:'이번엔 안 져'}],[M5,{at:.24,q:['orbit','spin'],fl:.05,s:'손들이 전부 뻗는다'}],
[M6,{at:.24,q:['weave','drop'],fl:.05,s:'그물코가 하나도 남지 않는다'}],[M7,{at:.24,q:['signal','dive'],fl:.05,s:'표 검사는 이번이 마지막입니다'}],[M8,{at:.24,q:['phase','tri'],fl:.05,s:'달이 반으로 쪼개진다'}]];
Object.defineProperty(Boss.prototype,'spd',{get(){const k=clamp(1-this.hp/this.hpM,0,1);return((this.ph>1?1.14:1)+k*.07+(this.FQ?.05:0))*(S.v.diff===0?.86:S.v.diff===2?1.1:1)}});
const FS=['닻줄이 끝까지 풀린다','허수아비가 숨을 멈춘다','수압이 한꺼번에 오른다','객석의 불이 꺼진다','천둥이 바로 위까지 왔다','별이 한꺼번에 쏟아진다','마지막 종이 울린다','광어가 샅바를 고쳐 맨다','물레가 미친 듯이 돈다','그림자가 너보다 커졌다','밀린 편지가 쏟아진다','못이 하나 빠졌다'];NS.forEach((C,i)=>F.push([C,{at:.24,q:C.fury,fl:.05,s:FS[i]}]));
const off=b=>{if(b.FQ){b.FQ=null;b.arm=0;W.dim=0}};
for(const[C,f]of F){const p=C.prototype;p.F=f;const step=p.step,brk=p.breakP,ph=p.phase,lose=p.lose,chk=p.chk,add=p.addPs;
 p.addPs=function(v,big){return add.call(this,this.FQ&&!big?v*.3:v,big)};
 p.breakP=function(){off(this);return brk.call(this)};p.phase=function(){off(this);return ph.call(this)};p.lose=function(){off(this);return lose.call(this)};
 p.chk=function(){if(this.m)return chk.call(this);if(this.FQ)this.hp=Math.max(this.hp,this.hpM*f.fl);else if(!this.fz&&this.hp<=0&&!this.dying&&this.st!=='stun'&&this.ph>=(this.th?this.th.length+(C===B5?0:1):1))this.hp=this.hpM*f.fl;return chk.call(this)};
 p.fury=function(){this.fz=1;this.FQ=[...f.q];this.fg=0;this.go('fury');this.vx=0;this.shut=1;W.proj.length=0;W.dim=.5;sfx('roar',1,.72);sfx('heart',1);shake(1);slow(.3,.35);shock(this.x-W.cx,this.y-this.h*.5-W.cy,.9);W.cb.toast(f.s,2);try{this.anim(this.a==='b2'?'laugh':this.a==='b5'?'wide':this.a==='b4'?'kneel':'roar',.5,1)}catch(e){}};
 p.step=function(dt){
  if(!this.m&&!this.dying&&this.st!=='wait'){
   if(!this.fz&&this.st==='idle'&&this.hp<this.hpM*f.at&&this.ph>=(this.th?this.th.length+(C===B5?0:1):1)&&!W.over)this.fury();
   if(this.st==='fury'){this.base(dt);if(this.s>.25)shake(.22);if(Math.random()<.8)part(this.x+rnd(-70,70),this.y-rnd(0,90),rnd(-10,10),-rnd(60,190),.6,hex('#ff8060'),4,-30,2);if(this.s>1.25){this.shut=0;this.go('idle');this.fg=.05}return}
   if(this.FQ){if(!this.arm)this.arm=.45;W.dim=Math.max(W.dim||0,.5);if(this.st==='idle'){this.base(dt);this.fg-=dt;if(this.fg<=0){const n=this.FQ.shift();if(n){this.n=undefined;this.i=0;this.vx=0;this.last=n;(this.sn??=new Set()).add(n);this.go(n);this.fg=.3}else{this.arm=0;this.FQ=[];sfx('breath',1,.7);this.ps=this.psM;this.breakP()}}return}}}
  const o=this.st;step.call(this,dt);
  // 쉬는 틈은 체력이 줄수록 짧아진다
  if(this.st==='idle'&&o!=='idle'&&this.cd>0)this.cd*=lerp(1,.62,clamp(1-this.hp/this.hpM,0,1));
  if(this.tH!==null&&this.tH>0&&this.tH<.26&&!this.dying)W.cam.z=Math.max(W.cam.z||1,1.014)}}
let bt=0;
/** 심장: 내가 위태롭거나 보스가 마지막일 때 뛴다 */
export function tense(dt){W.beat=damp(W.beat||0,0,7,dt);const b=W.B,p=W.P;if(!p)return;const on=b&&b.seen&&!b.dying&&!p.dead&&!SC.on;let k=0;if(on){k=Math.max(clamp((.34-p.hp/p.hpM)/.34,0,1),b.FQ?1:clamp((.3-b.hp/b.hpM)/.3,0,1)*.7);if(b.can)k=0}A.rate(on?1+.055*k:1);if(k<=.02){bt=0;return}bt-=dt;if(bt<=0){bt=lerp(.98,.5,k);W.beat=.45+.55*k;sfx('heart',.35+.5*k,.96+.1*k)}}
