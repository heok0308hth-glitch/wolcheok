// 고리마다: 폰에서 흔한 자리와 스틱 방향으로 줄이 어디에 걸리는지
import{open}from'./h.mjs';const g=await open({w:1170,h:540});await g.until(()=>GAME.g.mode==='title');
const ids=(process.argv[2]||'1a,1b,1d,1c,2a,2b,2d,2c,3a,3b,3d,3c,4a,4b,4d,4c,5a,5b,5d,5c').split(',');const T={n:0,ok:0,wall:0,mob:0,other:0,none:0,off:0,hud:0,r:{}};
for(const id of ids){await g.ev(([id])=>{const{g,S,newSave}=GAME;const v=S.v=newSave(1);for(const k in GAME.CUT)v.fl[k]=1;g.goto(id,{fresh:1})},[id]);await g.until(()=>GAME.g.mode==='play'&&GAME.g.fade<.05);
 const r=await g.ev(()=>{const{W,I,G}=GAME;const p=W.P,l=W.lv;const o={n:0,ok:0,wall:0,mob:0,other:0,none:0,off:0,hud:0,r:{},bad:[]};const at=(x,y)=>{x=Math.floor(x/16);y=Math.floor(y/16);return x<0||x>=l.w?1:y<0||y>=l.h?0:l.g[y*l.w+x]};const A=W.ents.filter(e=>e.t==='an'||e.t==='man');W.mobs=[];
  const los=(x0,y0,x1,y1)=>{const d=Math.hypot(x1-x0,y1-y0);for(let i=0;i<d;i+=3)if(at(x0+(x1-x0)*i/d,y0+(y1-y0)*i/d)===1)return 0;return 1};
  for(const a of A){let ok=0,n=0;const k0=o.n;for(const dx of[-190,-150,-110,-70,-40])for(const dy of[70,100,130,160]){const x=a.x+dx,y=a.y+dy+36;if(y>l.h*16||at(x,y-4)===1||at(x,y-38)===1)continue;if(!los(x,y-30,a.x,a.y-4))continue;// 눈으로 보면 걸려야 하는 자리
    for(const[ix,iy]of[[0,0],[1,0],[1,-1],[0,-1]]){p.x=x;p.y=y;p.face=1;p.gr=false;p.st='free';I.x=ix;I.y=iy;p.lastA=null;const t=p.pickT();n++;o.n++;const near=t&&t.e&&t.e!==a&&Math.hypot(t.e.x-x,t.e.y-y+30)<=Math.hypot(dx,dy+6)+1;if(t&&(t.e===a||near)){o.ok++;ok++}else if(t&&t.e)o.other++;else if(t&&t.sol){o.wall++}else o.none++;
     if(!(t&&t.e)){const d=Math.hypot(a.x-x,a.y-y+30);const rs=d>p.reach()?'사거리':!los(x,y-30,a.x,a.y-2)?'시야':'각도';o.r[rs+` ${ix},${iy}`]=(o.r[rs+` ${ix},${iy}`]||0)+1}}
    // 화면 안에 보이는가: 바닥에 섰을 때
   }
   // 바로 앞 바닥에서 올려다볼 때 화면 위치
   let gx=null;for(let dx=-30;dx>-260&&gx===null;dx-=16)for(let y=Math.floor(a.y/16)+2;y<l.h;y++)if(at(a.x+dx,y*16)===1&&at(a.x+dx,y*16-8)!==1){if(y*16-a.y<300)gx=[a.x+dx,y*16];break}
   if(gx){const sy=a.y-(Math.max(0,Math.min(l.h*16-G.VH,gx[1]-G.VH*.68)));o.seen=(o.seen||0)+1;if(sy<14)o.off++;else if(sy<46)o.hud++}
   if(ok/n<.6)o.bad.push(`${Math.round(a.x/16)}:${(ok/n).toFixed(2)}`)}
  I.x=I.y=0;return{...o,A:A.length,VW:G.VW}});
 for(const k of['n','ok','wall','other','none','off','hud'])T[k]+=r[k];for(const k in r.r)T.r[k]=(T.r[k]||0)+r.r[k];T.A=(T.A||0)+r.A;T.seen=(T.seen||0)+(r.seen||0);console.log(id,'고리',r.A,'성공',(r.ok/r.n*100).toFixed(0)+'%','벽',r.wall,'딴고리',r.other,'빈손',r.none,'화면밖',r.off,'HUD',r.hud,r.bad.join(' '))}
console.log(JSON.stringify(T),(T.ok/T.n*100).toFixed(1)+'%');console.log(g.err.slice(1));await g.close()
