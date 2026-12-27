# python mix.py <cues.json from film.mjs> <folder of the page's sounds> <out.wav>: the same music, effects and voices the page plays, as one track
import sys,json,subprocess,wave,numpy as np
d=json.load(open(sys.argv[1]));R=44100;N=int((d['seconds']+1.5)*R);bus={k:np.zeros((N,2),np.float32) for k in('music','fx','voice')};got={}
MUSIC={'fly','cold','title','trial','next','verdict'};LEVEL=dict(music=1,fx=.6,voice=1.25)
def load(n):
    if n not in got:got[n]=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{sys.argv[2]}/{n}','-f','f32le','-ac','2','-ar',str(R),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)
    return got[n]
for c in d['cues']:
    if 'n' not in c:continue
    x=load(c['n']);n=c['n'][:-4];kind='music' if n in MUSIC else 'fx' if n in{'triple','hit1','hit2','hit3','ult','whoosh','slash','gavel','glint','receipt','stamp'} else 'voice'
    a=max(0,int(c['t']*R));end=min(N,int(c['stop']*R)) if 'stop' in c else N
    if c['loop']:x=np.tile(x[:int(c['loop']*R)],(int((end-a)/R/c['loop'])+2,1))
    x=x[int(c['from']*R):][:max(0,end-a)].copy()
    if kind=='music' and 'stop' in c:  # fades out over its last 1.4 s, as on the page
        k=min(len(x),int(1.4*R));x[len(x)-k:]*=np.exp(-np.arange(k)/R/.22)[:,None] if a+len(x)>=end-9 else 1
    bus[kind][a:a+len(x)]+=x
g=np.zeros(N,np.float32);v=.4;ev=sorted((c['t'],c['gain']) for c in d['cues'] if c.get('gain') in(.15,.4));i=0;to=.4;B=441  # the music steps back while someone speaks
for j in range(0,N,B):
    while i<len(ev) and ev[i][0]*R<=j:to=ev[i][1];i+=1
    v+=(to-v)*(1-np.exp(-B/R/(.06 if to<.3 else .35)));g[j:j+B]=v
m=bus['music']*g[:,None]+bus['fx']*LEVEL['fx']+bus['voice']*LEVEL['voice']
p=np.abs(m).max(1);w=441;p=np.array([p[max(0,j-w):j+2*w].max() for j in range(0,N,w)]);lim=np.minimum(1,.89/np.maximum(p,1e-6));lim=np.interp(np.arange(N),np.arange(len(lim))*w,np.minimum(lim,np.minimum(np.r_[lim[1:],1],np.r_[1,lim[:-1]])));m*=lim[:,None]
o=wave.open(sys.argv[3],'wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(R);o.writeframes((np.clip(m,-1,1)*32767).astype('<i2').tobytes());o.close()
print(d['seconds'],'s, lowest limiter',round(float(lim.min()),2))
