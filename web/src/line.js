/* 낚싯줄의 눈: 무엇에 걸지 고른다.
 *
 *  판단 순서는 늘 '살 길 → 뜻 → 싸움'이다.
 *   1. 이대로 두면 어디에 떨어지나를 먼저 내다본다(fate). 받아 줄 땅이 없거나 한참 아래면 '건너는 중'이다
 *   2. 건너는 중에는 고리가 늘 먼저다. 고리마다 실제로 매달려 흔들어 보고(ahead) 다음 고리나 땅으로 이어지는 것을 고른다
 *   3. 지금은 닿지 않아도 곧 닿을 앞 고리가 있으면(soon) 적이나 지나온 고리에 걸지 않고 기다렸다 건다
 *   4. 고리가 정말 없을 때만 적에 건다. 이때는 끌어오지 않고 날아가 밟고 다시 솟는다(디딤) → 줄 때문에 떨어지는 일이 없다
 *   5. 땅에 서 있거나 떨어져도 되는 곳이면 싸움이 먼저다(player.js의 순서 그대로) */
import{clamp,sgn,damp,dist}from'./core.js';import{W,TS,at,boxHit}from'./world.js';
const RUN=176,GU=1260,GD=1900,FALL=520,DEEP=130;
const deck=(x,y0,y1)=>{for(let t=Math.ceil((y0-1)/TS);t*TS<=y1;t++)for(const o of[-5,5]){const c=at(Math.floor((x+o)/TS),t);if((c===1||c===2)&&at(Math.floor((x+o)/TS),t-1)!==1)return t*TS}for(const s of W.sol)if(!s.off&&x+6>s.x&&x-6<s.x+s.w&&y0<=s.y+2&&y1>=s.y)return s.y;return null};
/** 지금 속도와 스틱으로 떨어지면 닿는 곳. 없으면 null. path를 주면 지나는 자리를 적는다 */
export function fate(x,y,vx,vy,ix,lim,path){const dt=1/30;for(let t=0,i=0;t<2.8;t+=dt,i++){vx=damp(vx,ix*RUN,Math.abs(vx)>RUN+10&&sgn(ix)===sgn(vx)?.8:5,dt);vy=Math.min(FALL,vy+(vy<0?GU:GD)*dt);const nx=x+vx*dt;if(boxHit(nx-6,y-40,nx+6,y-3))vx=0;else x=nx;const ny=y+vy*dt;if(vy>0){const g=deck(x,y,ny);if(g!==null)return{x,y:g,t}}else if(boxHit(x-6,ny-40,x+6,ny-3)){vy=0;continue}y=ny;if(path&&i%2===0)path.push([x,y,t]);if(y>lim)return null}return null}
export const limit=p=>Math.min(W.lv.h*TS+40,p.safe.y+350);
/** 발밑 사정. void: 이대로면 떨어진다 · drop: 끌기로 몸이 멈추면 떨어진다 · trv: 고리를 타고 건너는 중 */
export function sense(p){if(p.gr)p.rid=0;if(p.gr||W.zone&&W.zone.up!==undefined)return{void:0,drop:0,trv:0,path:[]};const lim=limit(p),path=[],a=fate(p.x,p.y,p.vx,p.vy,I_(p),lim,path),b=fate(p.x,p.y,0,Math.max(0,p.vy),0,lim),bad=q=>!q||q.y>p.safe.y+DEEP&&q.y>p.y+DEEP;const v=bad(a),d=v||bad(b),ride=!(W.arena||W.B)&&p.lastA&&p.rid;return{void:+v,drop:+d,trv:+(d||!!ride),path}}
let I_=p=>0;export const stick=f=>{I_=f};
const rings=()=>W.ents.filter(e=>e.t==='an'||e.t==='man');
/** 고리에 매달려 흔들린 뒤 놓으면 땅이나 다음 고리로 이어지는가. 2: 땅에 닿는다 · 1: 다음 고리 · 0: 막다른 고리 */
export function ahead(p,e,dir,R,L=rings()){const c=p.ahd||(p.ahd=new Map()),k=c.get(e);if(k&&W.t-k.t<.12&&k.d===dir)return k.v;const v=run(p,e,dir,R,L);c.set(e,{t:W.t,v,d:dir});return v}
function run(p,e,dir,R,L){const lim=limit(p),dt=1/40;let x=p.x,y=p.y,vx=p.vx,vy=p.vy,len=Math.max(40,dist(x,y-36,e.x,e.y)*.94);if(Math.abs(vx)<150)vx=vx*.2+dir*230*.8;if(vy<0)vy*=.6;const l0=Math.min(len,178);let hop=0;
 for(let i=0;i<64;i++){if(len>l0)len=Math.max(l0,len-420*dt);vy+=960*dt;const dx0=x-e.x,dy0=y-36-e.y;vx+=dir*430*dt*(dy0>0?1:.2);const sp=Math.hypot(vx,vy);if(sp>560){vx*=560/sp;vy*=560/sp}let nx=x+vx*dt,ny=y+vy*dt;let dx=nx-e.x,dy=ny-36-e.y,d=Math.hypot(dx,dy)||1;if(d>len){dx/=d;dy/=d;nx-=dx*(d-len);ny-=dy*(d-len);const vr=vx*dx+vy*dy;if(vr>0){vx-=vr*dx;vy-=vr*dy}}
  if(boxHit(nx-6,ny-40,nx+6,ny-3)){if(vy>0&&deck(nx,y,ny+4)!==null)return 2;vx*=-.35;vy*=.6;continue}x=nx;y=ny;
  if(i%3===0&&(x-e.x)*dir>8&&vx*dir>50){let ry=vy*1.08-120;if(ry>-150)ry=-190;const path=[],q=fate(x,y,vx*1.1,ry,dir,lim,path);if(q&&(q.x-e.x)*dir>0&&q.y<p.safe.y+DEEP+60)return 2;if(!hop)for(const[a,b,t]of path){if(t>1)break;if(L.some(o=>o!==e&&(o.x-e.x)*dir>24&&o.y<b-20&&dist(a,b-30,o.x,o.y)<R*.95)){hop=1;break}}}}return hop}
/** 건너는 중의 고리 고르기. 반환 {e,soon} — soon이면 아직 멀지만 곧 닿는다 */
export function ringFor(p,s,ux,uy,R,old){const ox=p.x,oy=p.y-30,L=rings(),dir=ux||(Math.abs(p.vx)>60?sgn(p.vx):p.face),fresh=W.t-(p.lastT||-9)<1.1,ang=Math.atan2(uy||-.55,ux||(uy?0:dir*.8));const C=[];
 for(const e of L){const d=dist(ox,oy,e.x,e.y);if(d>R||d<10||!p.see(e.x,e.y))continue;const f=(e.x-ox)*dir,a=Math.abs(((Math.atan2(e.y-oy,e.x-ox)-ang+Math.PI*3)%(Math.PI*2))-Math.PI);
  let v=d*.35+a*70;const back=f<-24&&!(uy<0&&!ux),last=e===p.lastA&&fresh;if(back)v+=380;if(last)v+=520;if(e.y>p.y-8)v+=260;if(old&&old.e===e)v-=32;C.push({e,v,poor:back||last})}
 C.sort((a,b)=>a.v-b.v);for(const c of C.slice(0,4))c.v+=[230,40,0][ahead(p,c.e,dir,R,L)];C.sort((a,b)=>a.v-b.v);const b=C[0];if(b&&!b.poor)return{e:b.e};
 // 앞에 걸 것이 없다: 곧 닿을 앞 고리가 있으면 그것을 기다린다
 let q=null,qt=9;for(const[x,y,t]of s.path){if(t>.46)break;for(const e of L)if(!(e===p.lastA&&fresh)&&(e.x-x)*dir>0&&e.y<y-10&&dist(x,y-30,e.x,e.y)<R-4&&t<qt){q=e;qt=t}if(q)break}
 if(q)return{e:q,soon:1};
 // 지나온 고리로 되돌아가는 것은 정말 떨어질 때만
 return b&&s.void?{e:b.e}:null}
/** 적이 허공 위에 떠 있나: 땅에서 고를 때 고리보다 뒤로 미룬다 */
export const adrift=(m,p)=>{for(let t=Math.floor(m.y/TS);t*TS<Math.min(W.lv.h*TS,p.safe.y+DEEP+40);t++){const c=at(Math.floor(m.x/TS),t);if(c===1||c===2)return 0}return W.sol.some(s=>!s.off&&m.x>s.x&&m.x<s.x+s.w&&s.y>=m.y-4&&s.y<p.safe.y+DEEP)?0:1};
