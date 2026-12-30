// 적이 벽에 끼는지: 구역마다 모든 적(가두는 싸움의 물결 포함)을 밀치고 띄우고 끌며, 몸이 벽과 겹치거나 좁은 틈에서 못 나오는 시간을 잰다
import{open}from'./h.mjs';const g=await open({w:585,h:270});await g.until(()=>GAME.g.mode==='title');
const ids=process.argv[2]?process.argv[2].split(','):await g.ev(()=>GAME.ORDER.filter(k=>k[0]!=='b'&&k[0]!=='i'&&k[0]!=='0'));let A=0,B=0,N=0;
for(const l of ids){await g.ev(l=>{const{g,S,newSave}=GAME;const v=S.v=newSave(1);for(const k in GAME.CUT)v.fl[k]=1;g.goto(l,{fresh:1})},l);await g.until(()=>GAME.g.mode==='play'&&GAME.g.fade<.05);
const r=await g.ev(async()=>{const{W,g,mob,ground,boxHit}=GAME,p=W.P;let sd=7;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;const out={n:0,ov:[],gap:[]};const L=W.mobs.map(m=>[m.t,m.x,m.y,m.coat]);
 for(const e of W.ents)if(e.t==='arena')for(const w of e.waves||[])w.forEach((t0,j)=>{const[t,c]=t0.split(':');const x=e.x+e.w*(j+1)/(w.length+1);L.push([t,x,ground(x,e.y-76)??e.y,c])});
 W.ents=W.ents.filter(e=>!['arena','mid','trig','exit'].includes(e.t));p.hurt=()=>false;
 for(const[t,x,y,c]of L){out.n++;W.mobs=[];const m=mob(t,x,y-1,{coat:c});m.hp=m.hpM=1e6;m.cp=1e6;W.mobs.push(m);let ov=0,gap=0,sx=m.x,sy=m.y,mv=0,sg=0,so=0;
  for(let i=0;i<900&&!m.gone;i++){if(i%30===0){const s=(Math.floor(i/150)%2?-1:1);p.x=m.x+s*110;p.y=m.y-2;p.vx=p.vy=0;p.st='free';p.gr=true;p.inv=9}const px=p.x,py=p.y;
   if(i%75===40&&m.st!=='pop'&&!m.pull){m.vx=(R()-.5)*760;m.vy=-R()*460;m.gr=0;m.stun(.5)}
   g.step(1/60);p.x=px;p.y=py;p.vx=p.vy=0;if(m.dead||m.gone)break;
   if(['hid','rum','sink','pop'].includes(m.st))continue;
   if(boxHit(m.x-m.w+1,m.y-m.h+2,m.x+m.w-1,m.y-3))ov++;else ov=0;so=Math.max(so,ov);
   const both=!m.fly&&m.gr&&boxHit(m.x-m.w-12,m.y-20,m.x-m.w,m.y-4)&&boxHit(m.x+m.w,m.y-20,m.x+m.w+12,m.y-4);gap=both?gap+1:0;sg=Math.max(sg,gap)}
  if(so>12)out.ov.push(t+'@'+(x|0)+','+(y|0)+' '+(so/60).toFixed(1)+'s');if(sg>150)out.gap.push(t+'@'+(x|0)+','+(y|0)+'→'+(m.x|0)+','+(m.y|0)+' '+(sg/60).toFixed(1)+'s');await new Promise(r=>setTimeout(r))}
 return out});A+=r.ov.length;B+=r.gap.length;N+=r.n;if(r.ov.length||r.gap.length)console.log(l,r.n,'겹침',r.ov.slice(0,6).join(' | '),'틈',r.gap.slice(0,6).join(' | '))}
console.log('적',N,'벽과 겹침',A,'틈에 갇힘',B,g.err.filter(e=>!/404/.test(e)).slice(0,2));await g.close()
