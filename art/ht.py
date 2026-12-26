from hero import *
ps=[(idle(0),None,'knife'),(run(.02),None,'anchor'),(run(.3),None,'harpoon'),(J3,None,'knife'),(swing(-34,.7),'rod',None),(knife()['a1k'][1][0],'knife',None),(knife()['a3k'][2][0],'knife',None),(anchor()['a1a'][2][0],'anchor',None),(harpoon()['a1h'][0][0],'harpoon',None),(DS,None,'knife')]
sheet([frame(*p)[0][8:112,12:132] for p in ps],3,5).save('out/ht.png')
