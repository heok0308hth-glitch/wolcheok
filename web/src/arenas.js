/* 가두는 싸움을 줄인다. 원래 구역마다 둘씩 있던 것을 길 순서대로 골라 열에 넷을 없애고, 남은 것도 물결 둘을 넘지 않는다.
   없앤 자리에는 첫 물결에 나오던 놈들 몇이 길에 그냥 서 있다. 지나쳐도 된다 */
import{D}from'./core.js';import{TRIO}from'./trio.js';import{ORDER}from'./main.js';
const near=(A,T)=>A.slice().sort((a,b)=>Math.abs(a.x+a.w/2-T[2]-T[3]/2)-Math.abs(b.x+b.w/2-T[2]-T[3]/2))[0];
let K=null;
const route=()=>ORDER.filter(k=>D.lv[k]);
export const plan=()=>{if(K)return K;K={keep:new Set(),boss:{},all:0};let i=0,j=0;for(const id of route()){const E=D.lv[id].E,A=E.filter(e=>e.t==='arena');K.all+=A.length;const T=TRIO[id],b=T&&near(A,T);if(b)K.boss[id]=b;const L=A.filter(e=>e!==b),own=T||E.some(e=>e.t==='mid');if(!L.length)continue;
  if(own){/* 보스가 있는 구역: 하나 걸러 하나만 남긴다 */if(j++%2===0)K.keep.add(id+':'+E.indexOf(L[0]))}
  else{const n=i%2?1:Math.min(2,L.length);for(let q=0;q<n;q++)K.keep.add(id+':'+E.indexOf(n===1?L[i%4===1?0:L.length-1]:L[q]));i++}}return K};
export const waves=w=>w.length>2?[w[0],w[w.length-1]]:w;
