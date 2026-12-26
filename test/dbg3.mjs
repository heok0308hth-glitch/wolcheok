// 보스 자리에 걸친 움직이는 발판·물건
import{open}from'./h.mjs';const g=await open({w:585,h:270});await g.until(()=>GAME.g.mode==='title');
for(const l of process.argv[2].split(',')){await g.ev(l=>{const{g,S,newSave}=GAME;const v=S.v=newSave(1);for(const k in GAME.CUT)v.fl[k]=1;g.goto(l,{fresh:1})},l);await g.until(()=>GAME.g.mode==='play'&&GAME.g.fade<.05);
console.log(await g.ev(l=>{const{W}=GAME,e=W.ents.find(e=>e.t==='mid');const in_=(x,w=0)=>x+w>e.x-60&&x<e.x+e.w+60;return l+' '+[e.x,e.y,e.w]+'\n  발판 '+W.sol.filter(s=>in_(s.x,s.w)).map(s=>[s.x|0,s.y|0,s.w,s.h,s.ow?'통과':'막힘',s.off?'꺼짐':''].join(','))+'\n  물건 '+W.ents.filter(q=>q!==e&&in_(q.x,q.w||0)&&Math.abs(q.y-e.y)<260).map(q=>q.t+(q.k!==undefined?':'+q.k:'')+(q.id?'#'+q.id:'')+'@'+(q.x|0)+','+(q.y|0)+(q.w?'w'+q.w:'')).join(' ')},l))}
await g.close()
