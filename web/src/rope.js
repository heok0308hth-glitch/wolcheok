/* 4장: 집에서 나온 줄. 엄마가 매듭지은 밧줄이 집 문에서 다음 구역 출구까지 정말로 이어져 있다.
 * 테왁이 군데군데 줄을 띄우고, 줄 안쪽으로 빛이 한 방울씩 가야 할 쪽으로 흘러간다. 부딪히지 않는다. */
import*as G from'./gl.js';import{clamp,lerp,hex,EMA,AL,D,spr,nf}from'./core.js';import{W,TS,at,light}from'./world.js';import{C}from'./cine.js';
/** 구역마다 가닥 수. 언덕에 가까울수록 다른 집 줄이 모여든다 */
const N={'4a':1,'4e':1,'4i':1,'4b':1,'4k':1,'4f':1,'4j':1,'4d':1,'4g':2,'4c':2,'4l':3,'4h':3};
const FL=['#d8503c','#f0c048','#4c9cb8','#f4ecd8','#6cb068'].map(c=>hex(c)),COL=[null,'#b8a480','#8ca0a8'];
/** 시작에서 출구까지 빈 곳으로만, 되도록 바닥에서 네댓 칸 위로 지나는 길 */
function trace(x0,y0,x1,y1){const w=W.lv.w,h=W.lv.h,S=(x,y)=>at(x,y)===1,n=w*h,hg=new Uint8Array(n);for(let x=0;x<w;x++){let k=14;for(let y=h-1;y>=0;y--){const c=at(x,y);k=c===1||c===2?0:Math.min(14,k+1);hg[y*w+x]=k}}
 const ok=(x,y)=>x>0&&y>2&&x<w-1&&y<h-1&&!S(x,y)&&!S(x,y-1)&&!S(x-1,y)&&!S(x+1,y),pen=i=>{const k=hg[i];return k<2?5:k===2?1.6:k<6?0:k<10?.5:1.3};
 const near=(x,y)=>{for(let r=0;r<9;r++)for(let a=-r;a<=r;a++)for(const[p,q]of[[x+a,y-r],[x+r,y+a],[x-r,y+a],[x+a,y+r]])if(ok(p,q))return q*w+p;return-1};const s=near(x0,y0),e=near(x1,y1);if(s<0||e<0)return null;
 const g=new Float32Array(n).fill(1e9),fr=new Int32Array(n).fill(-1),H=[],K=[];const push=(i,k)=>{let c=H.length;H.push(i);K.push(k);while(c){const p=(c-1)>>1;if(K[p]<=k)break;H[c]=H[p];K[c]=K[p];c=p}H[c]=i;K[c]=k},pop=()=>{const r=H[0],i=H.pop(),k=K.pop(),m=H.length;if(m){let c=0;for(;;){let q=2*c+1;if(q>=m)break;if(q+1<m&&K[q+1]<K[q])q++;if(K[q]>=k)break;H[c]=H[q];K[c]=K[q];c=q}H[c]=i;K[c]=k}return r};
 const ex=e%w,ey=e/w|0;g[s]=0;push(s,0);const dn=new Uint8Array(n);while(H.length){const i=pop();if(dn[i])continue;dn[i]=1;if(i===e)break;const x=i%w,y=i/w|0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b)continue;const X=x+a,Y=y+b;if(!ok(X,Y)||a&&b&&(!ok(X,y)||!ok(x,Y)))continue;const j=Y*w+X,v=g[i]+Math.hypot(a,b)*(1+pen(j));if(v<g[j]){g[j]=v;fr[j]=i;push(j,v+Math.hypot(ex-X,ey-Y))}}}
 if(!dn[e])return null;const o=[];for(let i=e;i>=0;i=fr[i])o.push([(i%w+.5)*TS,((i/w|0)+.5)*TS]);return o.reverse()}
const clear=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/7);for(let i=0;i<=n;i++){const t=i/n,x=lerp(a[0],b[0],t),y=lerp(a[1],b[1],t),s=Math.sin(t*Math.PI)*d*.09;for(const q of[-6,s+7])if(at(Math.floor(x/TS),Math.floor((y+q)/TS))===1)return false}return true};
export function rope(id){const n=N[id];if(!n)return null;const E=W.lv.E,s=(id==='4a'?E.find(e=>e.t==='house'):null)||E.find(e=>e.t==='start'),x=E.filter(e=>e.t==='exit').sort((a,b)=>Math.abs(b.x-s.x)-Math.abs(a.x-s.x))[0];if(!s||!x)return null;const P=trace(s.x/TS|0,(s.y/TS|0)-3,x.x/TS|0,(x.y/TS|0)-3);if(!P)return null;
 const K=[id==='4a'?[s.x+34,s.y-30]:P[0]];let i=0;while(i<P.length-1){let j=i+1;for(let k=i+2;k<P.length&&k-i<=15;k++)if(clear(K[K.length-1],P[k]))j=k;i=j;K.push([...P[i]])}
 if(id!=='4a')K.unshift([K[0][0]-260,K[0][1]-10]);const l=K[K.length-1];K.push([l[0]+(l[0]>s.x?260:-260),l[1]-6]);
 const L=[0];for(let i=1;i<K.length;i++)L.push(L[i-1]+Math.hypot(K[i][0]-K[i-1][0],K[i][1]-K[i-1][1]));const flag=id==='4e'||id==='4d';
 const Y=(i,o)=>K[i][1]+Math.sin(W.t*1.25+i*1.7)*2.6+o;
 const pt=(i,t,o)=>{const d=L[i+1]-L[i];return[lerp(K[i][0],K[i+1][0],t),lerp(Y(i,o),Y(i+1,o),t)+Math.sin(t*Math.PI)*d*(.055+.02*Math.sin(W.t*.9+i))+Math.sin(t*9-W.t*2.1+i)*1.1]};
 return{t:'rope',x:K[0][0],y:K[0][1],K,step(){},draw(){const a=W.cx-40,b=W.cx+G.VW+40,ink=hex('#2c1c18');for(let c=n-1;c>=0;c--){const o=c*9*(c&1?1:-1)*.8,lt=c?hex(COL[c]):hex('#f4e2b4'),dk=c?hex('#5c5448'):hex('#b8804c');
   for(let i=0;i<K.length-1;i++){const x0=Math.min(K[i][0],K[i+1][0]),x1=Math.max(K[i][0],K[i+1][0]);if(x1<a||x0>b||Math.max(K[i][1],K[i+1][1])<W.cy-60||Math.min(K[i][1],K[i+1][1])>W.cy+G.VH+60)continue;const d=L[i+1]-L[i],m=Math.max(3,Math.ceil(d/4));let[px,py]=pt(i,0,o);px-=W.cx;py-=W.cy;for(let q=1;q<=m;q++){let[X,Z]=pt(i,q/m,o);X-=W.cx;Z-=W.cy;if(X>-8&&X<G.VW+8){G.line(px,py+1,X,Z+1,ink,G.M0,c?2:4);G.line(px,py,X,Z,((L[i]+d*q/m)/4|0)&1?lt:dk,G.rgb(0,.3,0,1),c?1:2)}
      if(!c&&flag&&q%6===3){const f=FL[(i*7+q/6|0)%5],sw=Math.sin(W.t*2.4+q*.5+i)*2;for(let r=0;r<9;r++)G.rect(Math.round(X-(4.5-r*.5)+sw*r/9),Math.round(Z+2+r),Math.max(1,Math.round(9-r)),1,f)}px=X;py=Z}}}
   // 매듭과 테왁
   for(let i=id==='4a'?0:1;i<K.length-1;i++){const X=K[i][0]-W.cx,Z=Y(i,0)-W.cy;if(X<-30||X>G.VW+30||Z<-40||Z>G.VH+40)continue;if(i||id!=='4a'){G.line(X,Z-13,X,Z,hex('#c09058'),G.M0,2);spr('misc','taewak',0,Math.round(X),Math.round(Z-20+Math.sin(W.t*1.25+i*1.7+.4)))}for(const[u,v,w_,h]of[[-4,-3,8,6],[-6,-1,3,3],[3,-1,3,3]]){G.rect(X+u-1,Z+v-1,w_+2,h+2,ink);G.rect(X+u,Z+v,w_,h,hex('#f4e2b4'))}G.rect(X-2,Z-3,1,6,hex('#b8804c'));G.rect(X+1,Z-3,1,6,hex('#b8804c'));light(K[i][0],Y(i,0)-14,46,[1,.8,.5],.35)}
   // 가야 할 쪽으로 흐르는 빛
   const T=L[L.length-1];for(let u=(W.t*120)%260;u<T;u+=260){let i=0;while(i<L.length-2&&L[i+1]<u)i++;if(Math.abs(K[i][0]-W.cx-G.VW/2)>G.VW)continue;for(let q=0;q<7;q++){const v=u-q*5;if(v<L[i])break;const[X,Z]=pt(i,(v-L[i])/(L[i+1]-L[i]),0);G.rect(Math.round(X-W.cx)-1,Math.round(Z-W.cy)-1,3,2,hex('#fff8d8'),EMA(1-q/7));if(!q)light(X,Z,52,[1,.9,.6],.9)}}}}}
