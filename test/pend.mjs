// 모든 보스의 모든 패턴이 끝나는지, 같은 패턴만 되풀이하지 않는지
import{open}from'./h.mjs';const g=await open({w:1170,h:540});await g.until(()=>GAME.g.mode==='title');
for(const l of(process.argv[2]||'b1,b2,b3,b4,b5,1b,2b,3b,4d,5b').split(',')){const load=async()=>{await g.ev(l=>{const{g,S,newSave}=GAME;const v=S.v=newSave(1);for(const k in GAME.CUT)v.fl[k]=1;g.goto(l,{fresh:1})},l);await g.until(()=>GAME.g.mode==='play'&&GAME.g.fade<.05);if(l[0]!=='b')await g.ev(()=>{const e=GAME.W.ents.find(e=>e.t==='mid'),p=GAME.W.P;p.x=e.x+90;p.y=e.y;p.vx=0;GAME.W.mobs=[]});await g.until(()=>GAME.W.B&&GAME.W.B.st==='idle')};await load();
const r=await g.ev(()=>{const{W,g}=GAME,b=W.B,p=W.P;const ks=new Set();for(let o=Object.getPrototypeOf(b);o&&o!==Object.prototype;o=Object.getPrototypeOf(o))for(const k of Object.getOwnPropertyNames(o))if(/^p_/.test(k))ks.add(k.slice(2));const bad=[],lens={};let n=0;
 for(const k of ks)for(const f of[.9,.5,.12])for(const side of[-60,170]){b.th=null;b.hp=b.hpM*f;if(b.st!=='idle'){b.st='idle';b.t=0}p.dead=0;p.hp=p.hpM=1e6;p.x=Math.max(W.cam.lx||0,b.x+side);p.vx=0;try{b.go(k)}catch(e){bad.push(k+' 오류 '+e.message);continue}let t=0;while(b.st===k&&t<16){g.step(1/60);p.hp=1e6;b.hp=b.hpM*f;t+=1/60;if(g.tug)g.tug=null}n++;lens[k]=Math.max(lens[k]||0,+t.toFixed(1));if(t>=16)bad.push(k+' 안 끝남 hp'+f+' 거리'+side)}
 // 그냥 두고 90초: 고르는 순서
 const seq=[];b.hp=b.hpM*.5;b.st='idle';b.t=0;let last='';for(let i=0;i<5400;i++){g.step(1/60);p.hp=1e6;b.hp=b.hpM*.5;if(g.tug)g.tug=null;if(b.st!==last){last=b.st;if(ks.has(last))seq.push(last)}}let run=1,mx=1;for(let i=1;i<seq.length;i++){run=seq[i]===seq[i-1]?run+1:1;mx=Math.max(mx,run)}
 return{n,bad,lens,kinds:new Set(seq).size,len:seq.length,mx,all:ks.size}});
console.log(l,`시험 ${r.n} 패턴 ${r.all}종, 90초에 ${r.len}번·${r.kinds}종, 같은 것 연속 최대 ${r.mx}`,r.bad.length?'문제: '+r.bad.join(' / '):'전부 끝남',JSON.stringify(r.lens),g.err.filter(e=>!/404/.test(e)).splice(0,3).join('|').slice(0,300))}
await g.close()
