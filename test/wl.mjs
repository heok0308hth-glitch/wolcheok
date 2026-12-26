import{open}from'./h.mjs';const g=await open({touch:true});await g.until(()=>GAME.g.mode==='title');
await g.ev(()=>{const{g,S,newSave}=GAME;S.v=newSave(1);for(const k in GAME.CUT)S.v.fl[k]=1;g.goto('1d',{fresh:1})});await g.until(()=>GAME.g.mode==='play');
await g.ev(()=>{const p=GAME.W.P;GAME.W.mobs=[];p.x=152*16;p.y=45*16;p.st='free';GAME.I.bot={x:0,y:0};window.__bot=()=>{GAME.I.bot.x=-1}});
for(let i=0;i<14;i++){await g.run(.5);console.log(await g.ev(()=>{const p=GAME.W.P;return JSON.stringify([p.x|0,p.y|0,p.st,p.vy|0,p.gr,GAME.g.fall,+GAME.g.fade.toFixed(2),GAME.W.lv.h*16,p.safe])}))}await g.close()
