// 보스마다 실제로 고르는 패턴 수(국면별)와 이름
import{open}from'./h.mjs';const g=await open({w:585,h:270});await g.until(()=>GAME.g.mode==='title');
for(const l of process.argv[2].split(',')){await g.ev(l=>{const{g,S,newSave}=GAME;const v=S.v=newSave(1);for(const k in GAME.CUT)v.fl[k]=1;g.goto(l,{fresh:1})},l);await g.until(()=>GAME.g.mode==='play'&&GAME.g.fade<.05);if(l[0]!=='b')await g.ev(()=>{const e=GAME.W.ents.find(e=>e.t==='mid'),p=GAME.W.P;p.x=e.x+90;p.y=e.y;GAME.W.mobs=[]});await g.until(()=>GAME.W.B&&GAME.W.B.st==='idle');
console.log(l,await g.ev(()=>{const{W}=GAME,b=W.B,p=W.P;const ks=new Set();for(let o=Object.getPrototypeOf(b);o&&o!==Object.prototype;o=Object.getPrototypeOf(o))for(const k of Object.getOwnPropertyNames(o))if(/^p_/.test(k))ks.add(k.slice(2));const go=b.go,C={};let ph=0;b.go=function(k){C[k]=C[k]||new Set();C[k].add(ph)};
 for(ph of[1,2,3])for(let i=0;i<900;i++){b.ph=ph;b.hp=b.hpM*[0,.9,.5,.15][ph];b.st='idle';b.t=0;b.s=9;p.x=b.x+[-60,60,170,-220][i%4];b.cd=-1;b.i=0;W.mobs=[];try{b.think(.001)}catch(e){return'오류 '+e.message}}
 const used=Object.keys(C);return`정의 ${ks.size} 고름 ${used.length} `+used.map(k=>k+[...C[k]].join('')).join(' ')+' | 안 고름 '+[...ks].filter(k=>!C[k]).join(',')}))}
await g.close()
