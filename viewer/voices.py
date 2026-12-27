# python voices.py <folder of recordings> [list.json]   list.json: [{id, who, en}] for lines that belong to any episode; without it, the pilot's l01-l20
# turns the recorded lines into the page's voice files: a/<id>.mp3 and a/voices.json (length, start of the last phrase, mouth opening 25 times a second)
import sys,json,subprocess,numpy as np,soundfile as sf,os
src=sys.argv[1];o=json.load(open('site/a/voices.json')) if os.path.exists('site/a/voices.json') else {}
LAST={'l06':2.08,'l08':2.32,'l16':1.48,'l20':3.48}  # start of the last sentence where the guess is wrong; check again after re-recording a line
MAXGAP=.55  # longer silences inside a line are cut down to this many seconds
def tighten(x,r):
    n=r//100;e=np.array([np.sqrt((x[j:j+n]**2).mean()) for j in range(0,len(x)-n,n)]);q=e<np.percentile(e,95)*.04;out=[];j=0;pos=0
    while j<len(q):
        k=j
        while k<len(q) and q[k]:k+=1
        if q[j] and j>0 and k<len(q) and k-j>MAXGAP*100:
            half=int(MAXGAP*r/2);a=j*n+half;b=k*n-half;out.append(x[pos:a]);pos=b
        j=max(k,j+1)
    out.append(x[pos:]);return np.concatenate(out)
LIST=json.load(open(sys.argv[2])) if len(sys.argv)>2 else [dict(id='l%02d'%i) for i in range(1,21)]
for w in LIST:
    k=w['id'];p=next((q for q in (f'{src}/{k}.wav',f'{src}/{k}.mp3') if os.path.exists(q)),f'{src}/{k}.wav')
    if not os.path.exists(p):print('missing',k);continue
    x,r=sf.read(p);x=x.mean(1) if x.ndim>1 else x;x=tighten(x,r);n=r//25;e=np.array([np.sqrt((x[j:j+n]**2).mean()) for j in range(0,len(x)-n,n)]);top=np.percentile(e,95);v=e>top*.12
    gap=[j for j in range(1,len(v)) if v[j] and not v[max(0,j-4):j].any()];last=(gap[-1] if gap else int(len(v)*.65))/25
    env=np.clip((e/top-.08)*1.1,0,1);o[k]=dict(sec=round(len(x)/r,2),last=LAST.get(k,round(last,2)),env=[round(float(q),2) for q in env],**({'say':w['who']+'|'+w['en']} if 'en' in w else {}));sf.write('/tmp/t.wav',x,r);subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/t.wav','-ac','1','-ar','44100','-b:a','80k',f'site/a/{k}.mp3'],check=True);print(k,o[k]['sec'],o[k]['last'])
json.dump(o,open('site/a/voices.json','w'))
