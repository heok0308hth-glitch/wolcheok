cd /home/claude/w/art && python3 - <<'P'
# 지형 그림은 그대로 두고 물건 자리만 바꾼 맵은 다시 굽지 않는다
import json,levels,numpy as np
for l in levels.all():
    d,g=l.done();f=f'out/lv_{d["id"]}.json'
    try: o=json.load(open(f))
    except Exception: print(d['id'],end=' ');continue
    G=[''.join('0123'[c] for c in r) for r in g]
    if G==o['G']: d['n']=o['n'];d['G']=G;json.dump(d,open(f,'w'),ensure_ascii=False)
    else: print(d['id'],end=' ')
P
