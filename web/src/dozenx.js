/* 새 보스 열둘을 번호와 자리에 묶는다 */
import{N1,N2,N3,N4}from'./dozen.js';import{N5,N6,N7,N8,N9,NA,NB,NC}from'./dozen2.js';import{MIDS}from'./mid.js';import{TRI,TRIO,REST}from'./trio.js';
export const NS=[N1,N2,N3,N4,N5,N6,N7,N8,N9,NA,NB,NC];NS.forEach((C,i)=>{TRI[9+i]=C});MIDS.push(...NS);
// 구역: [번호, 몸, 왼쪽 끝, 너비, 바닥 높이]
Object.assign(TRIO,{'1e':[9,N1,3060,640,496],'1c':[10,N2,5760,640,336],'2f':[11,N3,3028,596,352],'2l':[12,N4,4340,548,400],'3e':[13,N5,4790,640,704],'3c':[14,N6,5424,640,416],'4i':[15,N7,5400,640,672],'4k':[16,N8,4720,640,432],'4c':[17,N9,5568,640,496],'5e':[18,NA,2120,640,592],'5j':[19,NB,4796,520,544],'5l':[20,NC,5770,640,336]});
// 쓰러진 뒤: [이야기하는 동안, 그 뒤, 빠르기]
Object.assign(REST,{9:['stun','idle',1.4],10:['stun','idle',2],11:['stun','stun',2.4],12:['stun','stun',2.6],13:['idle','glide',2],14:['idle','idle',2.2],15:['idle','idle',1.8],16:['stun','idle',1.6],17:['idle','idle',2.2],18:['idle','idle',1.6],19:['idle','idle',1.7],20:['stun','stun',3]});
