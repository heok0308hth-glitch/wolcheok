import sys,glob;from PIL import Image
d,o,c=sys.argv[1],sys.argv[2],int(sys.argv[3]);F=sorted(glob.glob(d+'/*.png'),key=lambda f:int(f.split('/')[-1][:-4]));w,h=292,135
S=Image.new('RGB',(c*w,(len(F)+c-1)//c*h))
for i,f in enumerate(F): S.paste(Image.open(f).convert('RGB').resize((w,h),1),(i%c*w,i//c*h))
S.save(o,quality=88)
