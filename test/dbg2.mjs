// 보스 자리마다 지형 글자그림
import{open}from'./h.mjs';const g=await open({w:585,h:270});await g.until(()=>GAME.g.mode==='title');
for(const l of process.argv[2].split(',')){await g.ev(l=>{const{g,S,newSave}=GAME;const v=S.v=newSave(1);for(const k in GAME.CUT)v.fl[k]=1;g.goto(l,{fresh:1})},l);await g.until(()=>GAME.g.mode==='play'&&GAME.g.fade<.05);
console.log(await g.ev(l=>{const{W}=GAME,e=W.ents.find(e=>e.t==='mid');const o=[l+' '+[e.x,e.y,e.w].join(' ')];for(let y=e.y-220;y<=e.y+24;y+=8){let r='';for(let x=e.x-48;x<=e.x+e.w+48;x+=8)r+=(x===e.x||x===e.x+e.w)?'|':GAME.solid(x+4,y+4)?'#':'.';o.push(r)}return o.join('\n')},l))}
await g.close()
