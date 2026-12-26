import{open}from'./h.mjs';const g=await open({touch:true});const O='/home/claude/w/out/';
await g.until(()=>GAME.g.mode==='title');await g.run(1.5);await g.shot(O+'a1.png');
await g.ev(()=>{const{g,S,newSave}=GAME;S.v=newSave(1);S.v.fl={c1_laundry:1,t_move:1};g.goto('1a')});await g.until(()=>GAME.g.mode==='play');await g.run(1.2);await g.shot(O+'a2.png');console.log(g.err.slice(0,6));
console.log(await g.ev(()=>{const p=GAME.W.P;return[GAME.g.mode,p.x,p.y,p.st,p.gr,GAME.W.mobs.length,GAME.W.ents.length]}));await g.close()
