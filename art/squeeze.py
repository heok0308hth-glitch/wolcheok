"""그림 파일 줄이기. 색이 256개 이하인 장은 팔레트로(원본과 똑같음), 법선 장은 xy를 8단위로 끊는다(빛은 어차피 7단으로 끊어 칠한다)."""
import sys,glob,os,numpy as np
from PIL import Image
def one(f):
    im=Image.open(f);b0=os.path.getsize(f)
    if im.mode=='P': return b0,b0
    a=np.array(im.convert('RGBA'));nrm=f.endswith('_n.png')
    if nrm: a[...,:2]=np.clip((a[...,:2].astype(int)+4)//8*8,0,255);a[a[...,3]==0]=0
    v=a.reshape(-1,4).copy().view(np.uint32).ravel();u,ix=np.unique(v,return_inverse=True);t=f+'.tmp'
    if len(u)<=256:
        c=u.view(np.uint8).reshape(-1,4);p=Image.fromarray(ix.reshape(a.shape[:2]).astype(np.uint8),'P');p.putpalette(c[:,:3].ravel().tolist());p.save(t,'PNG',compress_level=9,transparency=bytes(c[:,3].tolist()));assert (np.array(Image.open(t).convert('RGBA'))==a).all(),f
    else: Image.fromarray(a).save(t,'PNG',compress_level=9)
    if os.path.getsize(t)<b0: os.replace(t,f)
    else: os.remove(t)
    return b0,os.path.getsize(f)
if __name__=='__main__':
    from multiprocessing import Pool
    F=sorted(glob.glob('/home/claude/w/web/assets/*.png'))
    with Pool(2) as p: R=p.map(one,F,chunksize=4)
    print('그림',len(F),round(sum(a for a,_ in R)/1e6,1),'→',round(sum(b for _,b in R)/1e6,1),'MB')
