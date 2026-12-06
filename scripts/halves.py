import sys,glob,os
from PIL import Image
src,dst=sys.argv[1],sys.argv[2]
for f in sorted(glob.glob(src+'/*.jpg')):
    n=os.path.basename(f)[:-4]; im=Image.open(f); w,h=im.size
    im.crop((0,0,w,int(h*0.54))).save(f'{dst}/{n}a.jpg',quality=88)
    im.crop((0,int(h*0.46),w,h)).save(f'{dst}/{n}b.jpg',quality=88)
