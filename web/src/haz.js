/* 공격의 틀. 규칙: 예고로 보여 준 상자가 곧 맞는 상자다. 보스마다 그림은 직접 그린다(draw를 넘긴다). */
import*as G from'./gl.js';import{clamp,lerp,rnd,damp,hex,EMA,sfx}from'./core.js';import{FXH,W,part,fx,shake,light,foe}from'./world.js';
export const ent=o=>{const e={t:'haz',s:0,x:0,y:0,...o};W.ents.push(e);return e};
const off=b=>!b||b.dying||b.st==='stun'||b.st==='roar'||W.over;
/** 상자 하나: T초 예고 뒤 act초 동안 맞는다. draw(u,k): u<0 예고, 0~1 터짐 */
export const box=(b,x,y,w,h,T,o={})=>ent({x,y,tz(){if(this.s<T)W.mk(x,y,w,h,this.s/T,o.red??1,{up:o.up,f:o.f||0,lit:0})},step(dt){this.s+=dt;const u=this.s-T;if(u<0){if(off(b))this.gone=1;return}if(!this.o){this.o=1;if(o.sfx)sfx(o.sfx,o.vol??.6,o.pit||1);shake(o.sh??.25,0,1);o.on&&o.on()}if(u<(o.act||.16)&&!this.b&&foe({x,y,w,h},{dmg:b.dm(o.dmg||14),x:x+w/2,src:b,parry:o.red??1?0:1}))this.b=1;if(u>(o.life||.4))this.gone=1},draw(){const u=this.s-T;if(o.draw)o.draw(u<0?u/T-0:u/(o.life||.4),this);if(u>=0)light(x+w/2,y+h-20,Math.min(170,50+h*.6),o.l||[1,.9,.7],1-u/(o.life||.4))}});
/** 바닥에서 솟는 기둥 */
export const col=(b,x,T,o={})=>{const w=o.w||14,h=o.h||140;return box(b,x-w,b.fY-h,w*2,h,T,{up:1,...o,draw(u,e){if(u<0)return;const q=1-clamp((u-.45)/.55,0,1),H=h*Math.min(1,u*7);if(o.pic)o.pic(x-W.cx,b.fY-W.cy,w,H,q,u);else FXH.pillar({x,y:b.fY,s:e.s-T,fo:e.fo||W.fxo||b.a},w,H,q)}})};
/** 옆으로 지나가는 것: 띠를 예고하고 v로 달린다. pic(X,Y,d,u) */
export const lane=(b,y,h,d,T,v,o={})=>ent({x:0,y,tz(){if(this.s<T)W.mk(W.cx-20,y-h/2,G.VW+40,h,this.s/T,1,{f:d,lit:0})},step(dt){this.s+=dt;const u=this.s-T;if(u<0){if(off(b))this.gone=1;return}if(!this.o){this.o=1;sfx(o.sfx||'dash',.6,o.pit||1);this.x=d>0?W.cam.x-60:W.cam.x+G.VW+60}this.x+=d*v*dt;const w=o.w||44;if(!this.b&&foe({x:this.x-w/2,y:y-h/2,w,h},{dmg:b.dm(o.dmg||14),x:this.x-d*30,src:b,parry:0,kb:200}))this.b=1;if(d>0?this.x>W.cam.x+G.VW+160:this.x<W.cam.x-160)this.gone=1},draw(){if(this.s>T){o.pic(this.x-W.cx,y-W.cy,d,this.s-T);light(this.x,y,110,o.l||[1,.9,.7],1)}}});
/** 여러 패턴이 함께 쓰는 몸놀림. Mid 계열에 섞는다 */
export const MOVES={
 dm(k){return k*(1+(this.ph-1)*.08)*(1.08+.13*((+W.lv.id[0]||+W.lv.id[1])-1))},
 /** 앞을 본 상대 상자를 실제 자리로 */
 abs(q){const w=q[2]-q[0];let x=this.face>0?this.x+q[0]:this.x-q[2],r=x+w;x=Math.max(x,this.L-14);r=Math.min(r,this.R+14);return{x,y:this.y+q[1],w:r-x,h:q[3]-q[1]}},
 /** 예고 → 한 번 치기. 끝나면 true */
 strike(dt,o){const p=this.P;if(!this.q){this.q=1;this.s=0;this.b=0;this.gl=0;if(!o.nf)this.face=Math.sign(p.x-this.x)||1;this.kT=o.T/this.spd;this.anim(o.tell,o.ta||this.kT);this.tw={T:this.kT,red:o.red?1:0,q:o.box,f:this.face}}
  if(this.q===1){this.vx=damp(this.vx,o.creep?this.face*o.creep:0,9,dt);this.tw.t=this.kT-this.s;if(this.s>this.kT-.27&&!this.gl){this.gl=1;sfx(o.red?'warn':'glint',.7)}if(this.s>=this.kT){this.tw=null;this.q=2;this.s=0;this.anim(o.an,o.ad||.5);this.vx=this.face*(o.dash||0);sfx(o.sfx||'swing2',.9,o.pit||1);const v=this.abs(o.box);if(o.arc)fx('sl_'+o.arc+'r',this.x+this.face*(o.ax??16),this.y+(o.ay??-34),{d:.26,s:o.as||1.1,f:this.face<0?1:0,m:G.EM});if(o.on)o.on(v)}return false}
  if(!this.b&&this.s<(o.act||.15)){const v=this.abs(o.box);if(this.atk(v,o.dmg||15,{parry:o.red?0:1}))this.b=1}this.vx=damp(this.vx,0,o.brake||7,dt);return this.s>(o.rec||.45)},
 /** 치기 여러 번을 잇는다 */
 chain(dt,L,c=.45){if(this.i>=L.length){this.end(c);return}if(this.strike(dt,L[this.i])){this.i++;this.q=0;this.s=0}}};
/** 예고 상자 정보(tell.js가 읽는다) */
export const twInfo=m=>m.tw&&m.tw.t>-.03?{t:m.tw.t,T:m.tw.T,red:m.tw.red,f:m.face,z:m.tw.q?(v=>[[v.x,v.y,v.w,v.h]])(m.abs(m.tw.q)):null}:null;
