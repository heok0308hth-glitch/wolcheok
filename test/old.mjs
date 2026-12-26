import{open}from'./h.mjs';const g=await open();await g.until(()=>GAME.g.mode==='title');
console.log(await g.ev(()=>Object.entries(GAME.CUT).filter(([k,l])=>l.some&&l.some(q=>q.cg)).map(q=>q[0])));
await g.ev(()=>{const v=GAME.newSave(1);delete v.mv;v.lv='2f';v.cp=57;v.fl={'2far30':1,g_2f12:1,p_deep:1,npc_x:1};v.skO=['mack'];localStorage.setItem('wc_sv2',JSON.stringify(v))});await g.p.reload();await g.until(()=>window.GAME&&GAME.g.mode==='title');
await g.ev(()=>{const k='x'});console.log(await g.ev(()=>JSON.stringify([GAME.S.v&&[GAME.S.v.lv,GAME.S.v.cp,GAME.S.v.fl]])),await g.ev(()=>localStorage.getItem('wc_sv2').slice(0,80)));await g.ev(()=>{const v=JSON.parse(localStorage.getItem('wc_sv2'));0});await g.close()
