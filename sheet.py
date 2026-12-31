import sys
from PIL import Image
L=[Image.open(f).convert('RGB') for f in sys.argv[2:]];w,h=L[0].size;k=min(1,940/w);w,h=int(w*k),int(h*k);n=len(L);r=(n+1)//2
o=Image.new('RGB',(w*2,h*r));[o.paste(i.resize((w,h)),(q%2*w,q//2*h)) for q,i in enumerate(L)];o.save(sys.argv[1])
