import sys;sys.argv=['x'];import hero as h
from hero import *
def show(L,f,cols=8,z=2,back='knife',box=(0,0,140,126)):
    v=[]
    for q in L: rgb,nm,J=frame(q,'rod' if q.get('_r') else None,back if not q.get('_r') else None);v.append(rgb[box[1]:box[3],box[0]:box[2]])
    sheet(v,z,cols).save(f)
if __name__=='__main__':
    R=rodset();L=[]
    for k in('tug','tugp','tugs','tugw','parry','casu','casd','caso'):
        f=[q for q,_,_ in R[k]];n=len(f);L+=[{**f[int(i*n/8)],'_r':1} for i in range(8)]
    show(L,'out/pvh1.png',8,1.6 if 0 else 1)
    B=base('knife');L=[]
    for k in('widle','wrun','wfall'):
        f=[q for q,_,_ in B[k]];n=len(f);L+=[f[int(i*n/8)] for i in range(8)]
    L+=[q for k in('wjump','wapex','wdj') for q,_,_ in B[k]][:16];show(L,'out/pvh2.png',8,1)
