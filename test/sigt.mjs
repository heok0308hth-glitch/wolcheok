// 얼굴 패턴: 가만히 있을 때와 제대로 했을 때를 비교한다
import{open}from'./h.mjs';const g=await open({w:585,h:270});await g.until(()=>GAME.g.mode==='title');
const T=[['b1','search'],['b2','paddle'],['b4','volley'],['b5','reel'],['1b','food'],['2b','wall'],['3b','lift'],['5b','tie'],['2g','beat']].filter(q=>!process.argv[2]||process.argv[2].split(',').includes(q[1]));
for(const[l,k]of T){for(const ph of[1,2]){await g.ev(l=>{const{g,S,newSave}=GAME;const v=S.v=newSave(1);for(const k in GAME.CUT)v.fl[k]=1;g.goto(l,{fresh:1})},l);await g.until(()=>GAME.g.mode==='play'&&GAME.g.fade<.05);if(l[0]!=='b')await g.ev(()=>{const e=GAME.W.ents.find(e=>e.t==='mid'),p=GAME.W.P;p.x=e.x+90;p.y=e.y;GAME.W.mobs=[]});await g.until(()=>GAME.W.B&&GAME.W.B.st==='idle');
console.log(l,k,'국면'+ph,JSON.stringify(await g.ev(([k,ph])=>{const{W,g,I}=GAME,b=W.B,p=W.P,out={};
 for(const mode of['가만히','제대로']){let hits=0,dmg=0,ps=0,ok=0;for(let n=0;n<8;n++){b.th=null;b.ph=ph;b.shut=0;b.hp=b.hpM*.8;b.ps=0;b.st='idle';W.ents=W.ents.filter(e=>e.t!=='haz');W.proj.length=0;W.zone=null;p.dead=0;p.st='free';p.hp=p.hpM=5000;p.inv=0;p.x=(b.L+b.R)/2+(n%2?70:-70);p.y=b.fY;p.vx=p.vy=0;b.cd=9;b.go(k);let t=0,h0=5000,bc=0;const sl=(x,y)=>{p.face=x<p.x?-1:1;if(p.st!=='atk'&&p.st!=='bound')I.p.atk=1;};
  while((b.st===k||W.tied&&!W.tied.gone&&k==='tie')&&t<16){I.bot=I.bot||{x:0,y:0};I.bot.x=0;I.bot.y=0;I.h.jump=0;if(mode==='제대로'){
    if(k==='search'){const e=W.ents.filter(e=>e.t==='haz'&&e.e!==undefined).sort((a,c)=>Math.abs(a.x-p.x)-Math.abs(c.x-p.x))[0];if(e){let d=p.x<e.x?-1:1;if(p.x<b.L+60||p.x>b.R-60){if(Math.abs(e.x-p.x)<70){if(p.x<b.L+60)d=1;else d=-1;if(p.dcd<=0)I.p.dash=1}}if(Math.abs(e.x-p.x)<110)I.bot.x=d}}
    if(k==='paddle'&&b.pd){const e=b.pd.find(e=>e.ok&&!e.gone);if(e){const dx=e.x-p.x;if(Math.abs(dx)>26)I.bot.x=Math.sign(dx);else{if(e.y<b.fY-60&&p.gr){I.p.jump=1}I.h.jump=1;if(e.y>b.fY-60||!p.gr)sl(e.x)}}}
    if(k==='volley'&&b.vb&&!b.vb.gone&&b.vb.d>0&&Math.hypot(b.vb.x-p.x,b.vb.y-p.y+24)<b.vb.v*.13+34)sl(b.vb.x);
    if(k==='reel'){if(p.st==='bound'&&Math.floor(t*60)%8===0)I.p.atk=1;else if(b.hk&&b.hk.m===1&&0)I.p.dash=1}
    if(k==='food'){const e=b.fsh;if(e&&!e.gone&&!e.out){const dx=e.x-p.x;if(Math.abs(dx)>30){I.bot.x=Math.sign(dx);if(p.dcd<=0&&Math.abs(dx)>90)I.p.dash=1}else if(e.y>b.fY-60)sl(e.x)}}
    if(k==='wall'){const e=W.ents.filter(e=>e.t==='haz'&&e.ps===0&&!e.o&&!e.gone).sort((a,c)=>Math.abs(a.x-p.x)-Math.abs(c.x-p.x))[0];if(e&&Math.abs(e.x-p.x)<46&&p.inv<=0&&p.dcd<=0){p.face=Math.sign(e.x-p.x)||1;I.bot.x=p.face;I.p.dash=1}}
    if(k==='lift'){const m=b.ln;if(m&&!b.q2){I.bot.y=m>b.fY-120?-1:1}}
    if(k==='tie'&&W.tied&&W.tied.on&&!W.tied.gone){const dx=W.tied.x-p.x;if(Math.abs(dx)>34)I.bot.x=Math.sign(dx);else sl(W.tied.x)}
    if(k==='beat'&&b.bt){const u=b.bt[b.bk];if(u!==undefined&&u-b.s<.16&&p.gr){I.p.jump=1}I.h.jump=u!==undefined&&u-b.s>-.05&&u-b.s<.2}}
   g.step(1/60);t+=1/60;ps=Math.max(ps,0);if(p.hp<h0){hits++;dmg+=h0-p.hp;h0=p.hp}if(b.st==='stun'){ok++;break}bc=Math.max(bc,b.ps)}ok+=0;ps+=bc;out[mode]=0}out[mode]=`맞음 ${(hits/8).toFixed(1)}번 피해 ${Math.round(dmg/8)} 자세 ${Math.round(ps/8/b.psM*100)}% 무너짐 ${ok}`}return out},[k,ph])),g.err.filter(e=>!/404/.test(e)).splice(0,2).join('|').slice(0,300))}}
await g.close()
