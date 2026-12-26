import sys;ids=sys.argv[1:];sys.argv=['x']
from terrain import *
import levels,time
P=[];X0=None
for l in levels.all():
    d,g=l.done()
    if ids and d['id'] not in ids: continue
    t=time.time();av=[(e['x'],e['y']) for e in d['E'] if e['t'] in('stall','laundry','house','exit','start','boss','npc','valve','tgate','cannon','cart','mid','act3','sign','catch','rest','gen','crack','deco3','table3','door3','frame3','flow','tgate','bell')]
    im=bake(g,d['th'],av,sum(map(ord,d['id'])));n=0
    for x in range(0,im.shape[1],1024): Image.fromarray(im[:,x:x+1024]).quantize(255,method=2,dither=0).save(f'../web/assets/lv_{d["id"]}_{n}.png');n+=1
    d['n']=n;d['G']=[''.join('0123'[c] for c in r) for r in g];json.dump(d,open(f'out/lv_{d["id"]}.json','w'),ensure_ascii=False);print(d['id'],im.shape,round(time.time()-t,1),flush=True)
