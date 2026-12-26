// 지금 필요한 것 위에 느낌표. 화면 밖이면 가장자리에서 방향을 알려 준다
import*as G from'./gl.js';import{clamp,hex,EMA,AL,S,D,spr,I,text,tw,sfx,saveOpt,layout}from'./core.js';import{W}from'./world.js';import{K,U}from'./ui.js';import{POS}from'./core.js';
const INK=hex('#0a0e1a'),GO=hex('#ffcf6a'),HI=hex('#fff6d8'),DK=hex('#b8702c'),SEA=hex('#6ae8d8'),SD=hex('#1c7884');
/** 느낌표 하나: 9×13, 먹선 두른 황금색. 통통 튀며 한 번씩 반짝인다 */
export function bang(x,y,c=0,ph=0){const t=W.rt*1+ph,b=Math.abs(Math.sin(t*3.2)),sq=b<.18?1:0;x=Math.round(x);y=Math.round(y-b*5);const m=c?SEA:GO,d=c?SD:DK;
 G.rect(x-4-sq,y-13+sq,8+sq*2,10-sq,INK);G.rect(x-3-sq,y-14+sq,6+sq*2,12-sq,INK);G.rect(x-3,y-2,6,6,INK);G.rect(x-2,y-3,4,8,INK);
 G.rect(x-3-sq,y-12+sq,6+sq*2,5-sq,m,G.EM);G.rect(x-2,y-8,4,4,m,G.EM);G.rect(x+1,y-12+sq,2,7-sq,d,G.EM);G.rect(x-2,y-12+sq,1,5,HI,G.EM);G.rect(x-2,y-1,4,4,m,G.EM);G.rect(x-2,y-1,2,1,HI,G.EM);G.rect(x+1,y+1,1,2,d,G.EM);
 const g=(t*.5)%1;if(g<.12)G.rect(x-6,y-15+g*60,12,1,HI,EMA(.8))}
const has=k=>S.v.skO.includes(k),lay=e=>e.t==='act3'||e.t==='table3'||e.t==='door3'||e.t==='frame3';
/** 무엇이 필요한가: 0 아님, 1 이야기에 필요, 2 물고기를 쓸 자리 */
function want(e){const f=S.v.fl;if(e.off||e.gone)return 0;
 if(lay(e))return e.use?1:0;if(e.t==='catch'||e.t==='rest')return e.use?1:0;if(e.t==='npc')return f['npc_'+e.id]?0:1;
 if(e.t==='crack'||e.t==='lid')return 2;if(e.t==='bell')return!e.done&&!(e.r>0)?2:0;if(e.t==='gen')return!(e.t_>0)?2:0;
 if(e.t==='valve')return e.t_>0?0:1;return 0}
const HT={catch:62,rest:34,npc:72,crack:0,bell:26,gen:50,flow:0,lid:12,valve:46,table3:36,frame3:88,door3:76,act3:70};
/** 장치 앞에 서면 무엇을 하면 되는지 바로 적어 준다 */
const TG=[];W.tag=(x,y,s)=>TG.push([x,y,s]);
export function tags(){for(const[x,y,s]of TG){const w=tw(s,'m')+12,X=Math.round(clamp(x-w/2,6,G.VW-w-6)),Yy=Math.round(Math.max(38,y));G.rect(X,Yy,w,15,INK,AL(.86));G.rect(X,Yy+14,w,1,GO);G.rect(Math.round(x)-1,Yy+15,3,2,GO);text(s,X+w/2,Yy+2,HI,'m',1)}TG.length=0}
const DO={gen:e=>!(e.t_>0)&&'공격 세 번으로 켜기',bell:e=>!e.done&&!(e.r>0)&&'공격이나 낚싯줄로 울리기',crack:()=>'여러 번 공격해 부수기',lid:()=>'위에서 공격해 부수기'};
function tip(){const p=W.P;if(!p||p.st==='cut')return;for(const e of W.ents){const f=DO[e.t];if(!f||e.gone||e.off)continue;const x=e.t==='lid'?e.x+(e.n||6)*8:e.x;if(Math.abs(p.x-x)>(e.t==='lid'?70:62)||Math.abs(p.y-e.y)>(e.t==='bell'?110:64))continue;const s=f(e);if(s){W.tag(x-W.cx,e.y-W.cy-(e.t==='bell'?46:e.t==='crack'?(e.n||5)*8+30:e.t==='lid'?34:72),s);break}}}
export function marks(){if(!W.arena&&!W.B)tip();if(W.arena||W.B)return;const p=W.P;let far=null;for(const e of W.ents){const k=want(e);if(!k)continue;const wx=e.t==='lid'?e.x+(e.n||6)*8:e.x;const h=e.t==='crack'||e.t==='flow'?(e.n||e.h||5)*16*.5+6:e.t==='act3'?(e.th||62)+8:(HT[e.t]||60);const x=wx-W.cx,y=e.y-W.cy-h;
  if(x>-6&&x<G.VW+6&&y>-30&&y<G.VH+30){if(e===W.near)continue;if(k===2&&Math.abs(e.x-p.x)>330)continue;bang(x,Math.max(40,y),0,e.x*.013);}
  else if(k===1&&lay(e)){const d=Math.abs(e.x-p.x);if(!far||d<far.d)far={d,x:e.x,y:e.y}}}
 const gh=W.gh;if(gh&&W.t-gh.t<9&&!(gh.e.t_>0)&&!gh.e.done){const gx=gh.x-W.cx;if(gx<-6||gx>G.VW+6)far={x:gh.x,y:gh.y}}
 if(far){const L=far.x<W.cx+G.VW/2,x=L?14:G.VW-14,y=clamp(far.y-W.cy-40,60,G.VH-110),b=Math.sin(W.rt*6)*2*(L?-1:1);for(let i=0;i<7;i++){const q=L?x+i-3+b:x-i+3+b;G.rect(q-(L?0:1),y-i-1,2,i*2+3,INK)}for(let i=0;i<6;i++){const q=L?x+i-3+b:x-i+3+b;G.rect(q,y-i,1,i*2+1,GO,G.EM)}bang(L?x+13:x-13,y+4,0)}}
// ── 단추 자리 바꾸기 ──
const NM={atk:'공격',dash:'대시',jump:'점프',hook:'낚싯줄',s1:'기술 1',s2:'기술 2',heal:'국물'};let sel='dash';
export function editUI(g){const w=G.VW,h=G.VH,o=S.o,R=G.rect;R(0,0,w,h,INK,AL(.82));for(let x=0;x<w;x+=20)R(x,0,1,h,K.line,AL(.22));for(let y=0;y<h;y+=20)R(0,y,w,1,K.line,AL(.22));
 text('단추를 끌어서 편한 자리에 두세요',w/2,16,K.pap,'b',1);const B=I.btn.filter(b=>NM[b.n]);
 for(const k in I.t){const q=I.t[k];if(!q.ui)continue;if(q.g===undefined){let b=null,bd=1.6;for(const e of B){const d=Math.hypot(q.x-e.x,q.y-e.y)/e.r;if(d<bd){bd=d;b=e}}q.g=b?b.n:'';if(b){sel=b.n;q.ox=b.x-q.x;q.oy=b.y-q.y}}if(q.g){const b=B.find(b=>b.n===q.g);o.pos??={};const cur=o.pos[q.g]||[0,0,b.r/o.btn];o.pos[q.g]=[clamp(w-q.x-q.ox,16,w-90),clamp(h-q.y-q.oy,16,h-30),cur[2]];layout()}}
 for(const b of I.btn){if(!NM[b.n])continue;const on=b.n===sel;G.blit('ring',Math.round(b.x-b.r),Math.round(b.y-b.r),b.r*2,b.r*2,64,0,64,64,0,on?K.ver:K.ink2,AL(.55));G.blit('ring',Math.round(b.x-b.r),Math.round(b.y-b.r),b.r*2,b.r*2,0,0,64,64,0,on?K.gold:K.pap,AL(1));text(NM[b.n],b.x,b.y-6,K.pap,'s',1,INK)}
 const hit=(x,y,ww,s,f,on)=>{R(x,y,ww,22,on?K.verd:K.ink2,AL(.96));R(x,y+21,ww,1,on?K.ver:K.line);text(s,x+ww/2,y+4,K.pap,'s',1);for(const[tx,ty]of I.taps)if(tx>=x&&tx<=x+ww&&ty>=y-2&&ty<=y+24){sfx('ui',.5);f();saveOpt();I.taps.length=0;return}};
 let x=16;Object.keys(POS).forEach(k=>{hit(x,36,56,k,()=>{o.pre=k;o.pos=null;layout()},o.pre===k&&!o.pos);x+=62});
 const sz=d=>()=>{const b=I.btn.find(b=>b.n===sel);o.pos??={};const c=o.pos[sel]||[w-b.x,h-b.y,b.r/o.btn];o.pos[sel]=[w-b.x,h-b.y,clamp(c[2]+d,12,44)];layout()};
 text(NM[sel]+' 크기',16,70,K.dim,'s');hit(84,66,28,'－',sz(-2));hit(118,66,28,'＋',sz(2));
 hit(16,98,130,'두 번 밀어 대시  '+(o.flick?'켬':'끔'),()=>{o.flick=o.flick?0:1},o.flick);hit(16,h-40,130,'다 됐어요',()=>{g.edit=0;U.sel=0;saveOpt()},1);if(I.p.pause){g.edit=0;I.p.pause=0}I.taps.length=0}
