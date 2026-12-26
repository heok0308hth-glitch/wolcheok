// 고리 없이 허공의 적만 있을 때: 적을 밟고 솟는가, 땅으로 이어지는가 · 매달린 채 맞으면 · 판단에 드는 시간
import{open}from'./h.mjs';const g=await open({w:900,h:420});await g.until(()=>GAME.g.mode==='title');
for(const id of['1c','5j','3a']){await g.ev(id=>{const{g,S,newSave}=GAME;const v=S.v=newSave(1);for(const k in GAME.CUT)v.fl[k]=1;g.goto(id,{fresh:1})},id);await g.until(()=>GAME.g.mode==='play'&&GAME.g.fade<.05);
console.log(id,JSON.stringify(await g.ev(()=>{const{W,mob,g,I}=GAME,p=W.P;let fl=0;const cb=W.cb.fell;W.cb.fell=()=>{fl=1};const all=W.ents.filter(e=>e.t==='an'||e.t==='man');const U=(x,y)=>{for(let t=y/16|0;t<W.lv.h;t++)if(W.lv.g[t*W.lv.w+(x>>4)])return 1;return 0};const e=all.filter(e=>!U(e.x,e.y)&&!U(e.x+60,e.y))[0]||all[0];const out={};
 const set=()=>{W.mobs=[];p.unhook();p.st='free';p.hp=p.hpM;p.inv=0;p.plc=0;p.lastA=null;p.rid=0;p.tgt=p.tgO=null;p.x=e.x;p.y=e.y+120;p.vx=150;p.vy=100;p.gr=false;p.face=1;p.safe={x:p.x,y:p.y-60};p.dj=0;fl=0;I.bot={x:1,y:0}};
 for(const t of['gull','jell','crab','goby']){set();W.ents=W.ents.filter(q=>!all.includes(q));let m;try{m=mob(t,p.x+110,p.y-40,{})}catch(e){continue}m.step=()=>{};W.mobs.push(m);const T=p.pickT();const y0=p.y;p.hook();let my=9999,st=[];for(let i=0;i<50;i++){g.step(1/60);if(p.st!==st.at(-1))st.push(p.st);my=Math.min(my,p.y)}out[t]={골라:T&&T.m?'적':T&&T.e?'고리':'없음',흐름:st.join('>'),솟음:Math.round(y0-my),앞으로:Math.round(p.x-e.x)}}
 W.ents.push(...all);set();p.cast({x:e.x,y:e.y,e});for(let i=0;i<14;i++)g.step(1/60);const a=p.st;p.hurt({dmg:10,x:p.x+20});const b=p.st;out.맞음=[a,b,p.hp<p.hpM];
 set();const t0=performance.now();for(let i=0;i<2000;i++){p.ahd=null;p.pickT()}out.us=Math.round((performance.now()-t0)/2);W.cb.fell=cb;I.bot=null;return out})))}
console.log(g.err.filter(e=>!/404/.test(e)).slice(0,3));await g.close()
