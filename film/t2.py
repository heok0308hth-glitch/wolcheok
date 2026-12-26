from hi import *;import time
from fl import tone
t=time.time();kid=hi(person(still(.1),WHO['kid']),340,420,170,395,8.2,30,5);print(time.time()-t)
kb=hi(person(still(.1),WHO['kid']),340,420,170,395,8.2,215,5,key=(.5,.6,-.6),back=1)
mom=hi(person(still(.2),{**WHO['mom'],'prop':None}),340,520,170,500,8.2,30,5);gr=hi(person(act.ANI['granny_pull'][1][3],{**WHO['granny'],'prop':None}),440,520,220,500,8.2,30,5)
ho=hi(house(64,32,1),900,460,450,420,6,14,5)
bg=np.full((900,1500,3),(.25,.42,.5),np.float32)
for im,x,y in((kid,150,500),(kb,430,500),(mom,740,500),(gr,1080,500),(ho,760,890)): bg=over(bg,im,x,y,1)
cv2.imwrite('m.png',(tone(bg)[...,::-1]*255).astype(np.uint8))
