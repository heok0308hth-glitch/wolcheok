import sys;from mobs import *
M=mk();r=[]
for n in sys.argv[1:]:
    a,b=n.split('.');m=M[a];v=m['a'][b];k=[int(i*len(v)/8) for i in range(8)] if len(v)>8 else list(range(len(v)))
    for i in range(8):
        o=np.zeros((112,170,4),np.uint8)
        if i<len(k): x=shade(raw(v[k[i]],m['W'],m['H'],m['ox'],m['oy'],m.get('sc',1),m['yaw'],7))[0];x=x[-112:,:170];o[112-x.shape[0]:,(170-x.shape[1])//2:(170-x.shape[1])//2+x.shape[1]]=x
        r.append(o)
sheet(r,1,8).save('out/pvm.png')
