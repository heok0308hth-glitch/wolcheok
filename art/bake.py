import sys;ids=sys.argv[1:];sys.argv=['x']
from terrain import *
import levels,time
P=[];X0=None
# 보스 자리로 쓰는 곳은 둔덕과 발판을 치워 평평하게 한다: 구역 → (왼쪽, 오른쪽, 위, 바닥)
FLAT={'5l':(5744,6420,176,336),'4i':(5380,6060,512,672)}
for l in levels.all():
    d,g=l.done()
    if ids and d['id'] not in ids: continue
    if d['id'] in FLAT:
        a,b,u,f=[v//16 for v in FLAT[d['id']]];g[u:f,a:b]=0
    t=time.time();av=[(e['x'],e['y']) for e in d['E'] if e['t'] in('stall','laundry','house','exit','start','boss','npc','valve','tgate','cannon','cart','mid','act3','sign','catch','rest','gen','crack','deco3','table3','door3','frame3','flow','tgate','bell')]
    im=bake(g,d['th'],av,sum(map(ord,d['id'])));n=0
    for x in range(0,im.shape[1],1024): Image.fromarray(im[:,x:x+1024]).quantize(255,method=2,dither=0).save(f'../web/assets/lv_{d["id"]}_{n}.png');n+=1
    d['n']=n;d['G']=[''.join('0123'[c] for c in r) for r in g];json.dump(d,open(f'out/lv_{d["id"]}.json','w'),ensure_ascii=False);print(d['id'],im.shape,round(time.time()-t,1),flush=True)
