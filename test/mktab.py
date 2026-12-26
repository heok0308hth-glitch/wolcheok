import json,glob
S={}
for f in glob.glob('/home/claude/w/out/rec_*.json'):
    if 'b1_b2_b4.json' in f and '1b' not in f: continue
    for k,v in json.load(open(f))['s'].items(): S.setdefault(k,[]).extend(v)
FORCE={'b4/breath/guard':3,'b4/taew/tell2':1,'m1a/toss/tell':2,'m1b/toss/tell':2,'hero/hook/throw':1,'sunf/slam/slam':3,'gull/tell/tell':1,'squid/tell/tell':1,'gull/dive/dive':3,'flyf/fly/fly':3}
out={}
for k,v in sorted(S.items()):
    n={}
    for t,a,b,c,d,red in v:
        e=n.setdefault(t,[a,b,c,d,red]);e[0]=min(e[0],a);e[1]=min(e[1],b);e[2]=max(e[2],c);e[3]=max(e[3],d)
    L=list(n.values());m=[sorted(x[i] for x in L) for i in range(4)];md=[round(q[len(q)//2]) for q in m];sp=[round(q[int(len(q)*.85)]-q[int(len(q)*.15)]) for q in m]
    red=sum(x[4] for x in L)*2>len(L);ty=FORCE.get(k,0)
    print(f'{k:28}{len(L):5}',md,sp,'RED' if red else '')
    if md[3]-md[1]<18: md[1]=md[3]-18
    if k.startswith('b5/') or '/hold/' in k: continue
    out[k]=md+[ty,int(red)]
open('/home/claude/w/web/src/telltab.js','w').write('// 자동 생성: test/rec.mjs + test/mktab.py (몸 기준 [왼,위,오른,아래, 종류, 못 받아침])\nexport default'+json.dumps(out,separators=(',',':'))+';\n')
