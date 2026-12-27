# makes the inside of Luci's mouth dark, so it shows from afar when she talks
from glb import *
from PIL import ImageDraw
j,B=load('site/m/luci.glb')
for m in j['meshes']:
    for p in m['primitives']:
        if p['material']!=3: continue
        P=acc(j,B,p['attributes']['POSITION']);U=acc(j,B,p['attributes']['TEXCOORD_0']);D=acc(j,B,p['targets'][0]['POSITION']);I=acc(j,B,p['indices']).reshape(-1,3)
        k=np.linalg.norm(D,axis=1)>.001;t=I[(k[I].all(1))];z=P[:,2]
        for lo in np.arange(.055,.098,.004):print(round(lo,3),((z>=lo)&(z<lo+.004)&k).sum(),end='  ')
        ti=j['textures'][j['materials'][3]['pbrMetallicRoughness']['baseColorTexture']['index']]['source'];im=img(j,B,ti);S=im.size[0];mask=Image.new('L',im.size)
        d=ImageDraw.Draw(mask);t=I[(z[I].max(1)<.086)&(np.linalg.norm(D[I],axis=2).max(1)>.0005)&(np.abs(P[I][:,:,0]).max(1)<.02)&((P[I][:,:,1].min(1)>1.382)|((z[I].max(1)<.074)&(np.abs(P[I][:,:,0]).max(1)<.017)))];print(len(t))
        for a in t: q=[tuple(U[i]*S) for i in a];d.polygon(q,fill=255);d.line(q+[q[0]],fill=255,width=3)
        a=np.array(im).astype('f4');mk=np.array(mask)[...,None]/255.;dark=np.array((58,6,20),'f4')+a*.12;a=a*(1-mk)+dark*mk
        f=io.BytesIO();Image.fromarray(a.clip(0,255).astype('u1')).save(f,'JPEG',quality=90);save(j,B,'site/m/luci.glb',{ti:f.getvalue()});break
