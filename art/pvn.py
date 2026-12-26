from npc import *;import act
v=[]
for n in['kid','mom','granny','dalsu','granny2','seon','cs0','chunbae','fish','sora','yeon','gu','clear','keeper','vendor','dongji','gwak','haesong','ijang','banjang']:
    o=act.WHO[n];q=act.still(.2) if not o.get('prop') else P(py=-.5,lean=3,hr=(4,-6.5,3),hl=(2,-9.2,-1.4),fr=(3,0,0),fl=(-2.4,0,0));rgb,nm=shade(raw(person(q,o),110,110,46,84,1,30,5));v.append(rgb[18:92,14:92])
sheet(v,4,7).save('out/npc.png')
