# 동작 미리보기: python3 pv2.py 이름... → out/pv2.png
import sys;from hero import *
B={**{k:v for k,v in base('knife').items()},**rodset(),**knife(),**anchor(),**harpoon()};r=[]
for n in sys.argv[1:]:
    v=B[n];k=[int(i*len(v)/8) for i in range(8)] if len(v)>8 else list(range(len(v)))
    for i in range(8): r.append(frame(*v[k[i]])[0][14:112,16:126] if i<len(k) else np.zeros((98,110,4),np.uint8))
sheet(r,2,8).save('out/pv2.png')
