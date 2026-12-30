import sys
from PIL import Image,ImageDraw
A='b1,b2,b3,b4,b5,1b,2b,3b,4d,5b,1i,2g,3d,1e,1c,2f,2l,3e,3c,4i,4k,4c,5e,5j,5l'.split(',') if len(sys.argv)<2 else sys.argv[1].split(',')
w,h=351,162
for k in range(0,len(A),5):
    R=A[k:k+5];S=Image.new('RGB',(6*w,len(R)*h))
    for j,l in enumerate(R):
        for i,q in enumerate((0,1,2,4,5,6)): S.paste(Image.open(f'/home/claude/w/out/tug_{l}/{q}.png').convert('RGB').resize((w,h),1),(i*w,j*h))
        ImageDraw.Draw(S).text((4,j*h+70),l,fill='#ff0')
    S.save(f'/home/claude/w/out/tug{k//5}.jpg',quality=88)
