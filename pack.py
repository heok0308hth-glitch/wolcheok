# 시트·맵·이야기 자료를 한 벌로 묶는다
import json,glob,os,shutil,re
A='/home/claude/w/art/out/';W='/home/claude/w/web/assets/';at={}
for k in 'hero mob mob2 mob3 b1 b2 tent b3 b4 b5 hand m1a m1b m2 m3 m5 m6 m7 m8 n1 n2 n3 n4 n5 n6 n7 n8 n9 na nb nc'.split():
    at[k]=json.load(open(A+k+'.json'));shutil.copy(A+k+'.png',W+k+'.png');shutil.copy(A+k+'_n.png',W+k+'_n.png')
for k in ['fx_'+q for q in 'n1 n2 n3 n4 n5 n6 n7 n8 n9 na nb nc'.split()]: at[k]=json.load(open(W+k+'.json'))
for k in('misc','npc','act','gim','fxa','bfx','wfx','dev'): at[k]=json.load(open(W+k+'.json'))
lv={}
for f in glob.glob(A+'lv_*.json'): d=json.load(open(f));lv[d['id']]=d
from PIL import Image
for f in glob.glob(A+'bg_*.png'): Image.open(f).quantize(255,method=2,dither=0).save(W+os.path.basename(f))
sfx=[os.path.basename(f)[4:-4] for f in glob.glob(W+'sfx_*.ogg')]
json.dump(dict(at=at,pt=json.load(open(A+'hero_pt.json')),lv=lv,sfx=sfx),open(W+'data.json','w'),ensure_ascii=False,separators=(',',':'));print(len(lv),'맵',len(sfx),'소리',os.path.getsize(W+'data.json')//1024,'KB')

import subprocess;subprocess.run(['python3','/home/claude/w/art/squeeze.py'],check=True)
