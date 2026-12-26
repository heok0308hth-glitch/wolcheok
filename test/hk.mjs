// 고리마다 폰에서 실제로 나올 법한 위치·방향으로 재서, 왜 안 걸리는지 센다
import{open}from'./h.mjs';const g=await open({w:1170,h:540});await g.until(()=>GAME.g.mode==='title');const ids=await g.ev(()=>Object.keys(GAME.D.lv).filter(k=>k[0]!=='b'));const T={n:0,ok:0,hid:0,vis:0,press:0,pok:0};
for(const id of ids){await g.ev(id=>{const{g,S,newSave}=GAME;const v=S.v=newSave(1);for(const k in GAME.CUT)v.fl[k]=1;g.goto(id,{fresh:1})},id);await g.until(()=>GAME.g.mode==='play'&&GAME.g.fade<.05);
const r=await g.ev(()=>{const{W,I,G}=GAME,p=W.P;const an=W.ents.filter(e=>e.t==='an'||e.t==='man');const o={n:0,ok:0,hid:0,vis:0};const free=(x,y)=>{for(let a=-6;a<=6;a+=6)for(let b=2;b<42;b+=8){const X=Math.floor((x+a)/16),Y=Math.floor((y-b)/16);if(X<0||Y<0||Y>=W.lv.h||W.lv.g[Y*W.lv.w+X]===1)return 0}return 1};
for(const e of an)for(let dx=-250;dx<=-30;dx+=20)for(let dy=40;dy<=200;dy+=20){const x=e.x+dx,y=e.y+dy+30;if(!free(x,y)||Math.hypot(dx,dy)>280)continue;p.x=x;p.y=y;p.gr=false;p.vy=0;p.face=1;p.tgt=null;p.lastA=null;p.vx=150;for(const[ix,iy]of[[1,0],[1,-1],[0,0]]){I.x=ix;I.y=iy;const t=p.pickT();o.n++;if(t&&t.e&&t.e.x>x-10)o.ok++}}
return o});T.n+=r.n;T.ok+=r.ok;console.log(id,r.n,(r.ok/r.n*100).toFixed(0)+'%')}
console.log('합계',T.n,(T.ok/T.n*100).toFixed(1)+'%',g.err.slice(0,3));await g.close()
