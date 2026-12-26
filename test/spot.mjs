// node spot.mjs lv:x:y ... 자리마다 한 장 (칸 단위). y 생략하면 첫 길표
import{open}from'./h.mjs';const g=await open({w:1170,h:540,touch:true});await g.until(()=>GAME.g.mode==='title');let n=0,cur='';
for(const a of process.argv.slice(2)){const[lv,x,y]=a.split(':');if(lv!==cur){cur=lv;await g.ev(lv=>{const{g,S,newSave}=GAME;const v=S.v=newSave(1);for(const k in GAME.CUT)v.fl[k]=1;for(const k in GAME.TIP||{})v.fl[k]=1;v.skO=['mack','puffer'];g.goto(lv,{fresh:1})},lv);await g.until(()=>GAME.g.mode==='play'&&GAME.g.fade<.05)}
await g.ev(([x,y])=>{const p=GAME.W.P;p.x=x*16;p.y=y*16-1;p.vx=p.vy=0;p.hp=p.hpM;p.st='free';GAME.U.bub=null},[+x,+y]);await g.run(+(process.env.T||.9));await g.shot(`out/p${n++}.png`)}
console.log(n,g.err.filter(e=>!/404/.test(e)).slice(0,3));await g.close()
