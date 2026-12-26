# cuts 克羅 out of the original drawing: background and the gap between the legs go, stray ink specks go
import numpy as np;from PIL import Image;from scipy import ndimage as nd
im=Image.open('/tmp/k/a.jpg').convert('RGB');a=np.array(im);l=np.load('/tmp/k/l.npy');bg=np.isin(l,[1,1378]);fg=~nd.binary_dilation(bg,iterations=1);m,n=nd.label(fg);fg=m==np.argmax(np.bincount(m.ravel())[1:])+1
# bleed edge colour outward so no pale fringe shows
core=nd.binary_erosion(fg,iterations=2);_,(iy,ix)=nd.distance_transform_edt(~core,return_indices=True);col=a[iy,ix];al=np.clip(nd.gaussian_filter(fg.astype('f4'),.9)*255,0,255).astype('u1')
y,x=np.where(fg);b=(x.min()-6,y.min()-6,x.max()+7,y.max()+2);o=Image.fromarray(np.dstack([col.astype('u1'),al])).crop(b);o.save('site/m/kro.webp',quality=90);print(o.size)
