# makes the two bone shapes used by the scene: the giant beast skull (the gate) and a small demon skull
import numpy as np, struct
from skimage.measure import marching_cubes
import fast_simplification as fs
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def smax(a,b,k): return -smin(-a,-b,k)
def ell(p,c,r,rz=0,rx=0):
    q=p-np.array(c,'f4')
    if rz: s,k=np.sin(rz),np.cos(rz);q=np.stack([q[...,0]*k+q[...,1]*s,-q[...,0]*s+q[...,1]*k,q[...,2]],-1)
    if rx: s,k=np.sin(rx),np.cos(rx);q=np.stack([q[...,0],q[...,1]*k+q[...,2]*s,-q[...,1]*s+q[...,2]*k],-1)
    r=np.array(r,'f4');a=np.linalg.norm(q/r,axis=-1);b=np.linalg.norm(q/r**2,axis=-1);return a*(a-1)/np.maximum(b,1e-6)
def cap(p,a,b,ra,rb=None):
    a,b=np.array(a,'f4'),np.array(b,'f4');rb=ra if rb is None else rb;h=np.clip(((p-a)@(b-a))/((b-a)@(b-a)),0,1);return np.linalg.norm(p-a-h[...,None]*(b-a),axis=-1)-(ra+(rb-ra)*h)
def rbox(p,c,h,r):
    q=np.abs(p-np.array(c,'f4'))-np.array(h,'f4')+r;return np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(q.max(-1),0)-r
def mesh(f,lo,hi,s,tris,z):
    ax=[np.arange(a,b,s,dtype='f4') for a,b in zip(lo,hi)];p=np.stack(np.meshgrid(*ax,indexing='ij'),-1);d=f(p)
    v,t,_,_=marching_cubes(d,0,spacing=(s,)*3);v+=np.array(lo);t=t[:,::-1]
    # keep outward winding
    e=v[t];vol=np.einsum('ij,ij->i',e[:,0],np.cross(e[:,1],e[:,2])).sum()
    if vol<0:t=t[:,::-1]
    v,t=fs.simplify(v.astype('f4'),t.astype('i4'),target_count=tris);print(len(v),len(t),v.min(0),v.max(0));return v,t,np.clip(1-(-f(v[None],0)[0]-.02*z)/(.2*z),0,1)
def beast(p,cutit=1):
    q=p.copy();q[...,0]=np.abs(q[...,0])
    d=ell(q,(0,7.2,-.6),(3.3,2.9,3.7))
    d=smin(d,ell(q,(0,5.6,1.2),(2.7,2.1,2.7)),.9)                       # face
    d=smin(d,cap(q,(.25,6.35,3.9),(3.5,8.2,1.5),.6,.85),.5)               # angry brow
    d=smin(d,cap(q,(2.1,4.7,3.1),(3.7,5.6,.2),.62,.5),.5)                # cheekbone
    d=smin(d,rbox(q,(0,4.05,2.5),(2.05,.85,2.5),.7),.8)                  # upper jaw
    d=smin(d,cap(q,(0,6.2,3.6),(0,5.0,4.7),.42,.5),.5)                   # nose bridge
    for a,b,r,R in(((3.5,4.9,.0),(3.25,1.2,.3),.62,.7),((3.25,1.2,.3),(2.55,-.7,4.0),.72,.62),((2.55,-.7,4.0),(0,-1.25,5.3),.62,.8)): d=smin(d,cap(q,a,b,r,R),.35)
    if not cutit: return d
    d=smax(d,-ell(q,(1.85,5.7,3.9),(1.45,.88,2.6),.45),.22)             # eye
    d=smax(d,-ell(q,(.45,4.5,5.3),(.4,.85,1.5),-.35),.12)              # nose holes
    d=smax(d,-ell(q,(3.6,4.1,1.7),(.8,.7,1.5)),.3)                      # hollow cheek
    d=smax(d,-rbox(q,(0,1.6,0),(1.95,1.62,14),.9),.25)                   # the way in
    for i in range(4): d=smax(d,-cap(q,(.55+i*.5,4.3,5.1-i*i*.12),(.55+i*.5,3.1,5.1-i*i*.12),.09),.1) # tooth roots
    n=.05*np.sin(q[...,0]*3.1+1)*np.sin(q[...,1]*2.7)*np.sin(q[...,2]*2.9)
    return d+n
def small(p,cutit=1):
    q=p.copy();q[...,0]=np.abs(q[...,0])
    d=ell(q,(0,.64,-.06),(.40,.34,.46));d=smin(d,cap(q,(.04,.60,.36),(.33,.68,.2),.075),.05);d=smin(d,ell(q,(0,.40,.12),(.27,.22,.25)),.07);d=smin(d,cap(q,(.19,.33,.31),(.37,.42,.05),.06,.05),.04)
    d=smin(d,rbox(q,(0,.2,.21),(.185,.085,.17),.05),.05);d=smin(d,cap(q,(0,-.02,.3),(.22,.0,.2),.07),.03);d=smin(d,cap(q,(.22,.0,.2),(.3,.26,-.02),.06),.03)
    if not cutit: return d
    d=smax(d,-ell(q,(.165,.47,.40),(.135,.112,.24),.35),.02);d=smax(d,-ell(q,(.036,.325,.44),(.038,.075,.14),-.3),.015);d=smax(d,-ell(q,(.36,.27,.17),(.09,.12,.12)),.02)
    for x in(0,.07,.14): d=smax(d,-cap(q,(x,.25,.42-x*x*2),(x,-.02,.42-x*x*2),.013),.01)
    d=smax(d,-rbox(q,(0,.085,.34),(.2,.022,.16),.01),.01);return d
out=b''
for v,t,c in(mesh(beast,(-5,-3,-5.2),(5,11,7),.1,15000,2.2),mesh(small,(-.6,-.3,-.7),(.6,1.2,.7),.015,2600,.22)):
    if len(t)>9000: c=c*np.where((np.abs(rbox(v[None],(0,1.6,0),(1.95,1.62,14),.9)[0])<.2)&(v[:,2]<4.6),.12,1) # the throat is dark
    out+=struct.pack('<II',len(v),len(t))+v.astype('<f4').tobytes()+c.astype('<f4').tobytes()+t.astype('<u4').tobytes()
import base64,json;json.dump({'b64':base64.b64encode(out).decode()},open('site/m/bones.json','w'));print(len(out))
