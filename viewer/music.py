# The score, written for this scene. Melodies are old enough to be free to use: Leontovych's "Shchedryk" (1916, the tune of
# Carol of the Bells) and the medieval "Dies irae". They open with the same four-note shape, so here one keeps turning into the other.
# Sounds: FluidR3 GM soundfont (MIT). Effects at the bottom are plain maths.
import mido,subprocess,os,sys,numpy as np,random
SF='/usr/share/sounds/sf2/FluidR3_GM.sf2';T='/tmp/mus';os.makedirs(T,exist_ok=True);random.seed(4)
CEL,TUB,HARP,PIZ,STR,TREM,CEL2,BAS,TBN,TUBA,HRN,ORG,CHO,CLA,BSN,TIM,VLN,ACC,HIT,TPT,GLK=8,14,46,45,48,44,42,43,57,58,60,19,52,71,70,47,40,21,55,56,9
class S:
    def __init__(s,bpm):s.b=60/bpm;s.e=[];s.ch={};s.pan={}
    def n(s,p,note,t,d,v=80):
        if p not in s.ch and p!='d':s.ch[p]=[c for c in range(16) if c!=9][len(s.ch)]
        c=9 if p=='d' else s.ch[p]
        for k in(note if isinstance(note,(list,tuple)) else [note]):
            j=random.random()*.008;s.e+=[((t*s.b)+j,1,c,k,min(127,int(v+random.randint(-4,4)))),((t+d)*s.b+j,0,c,k,0)]
    def roll(s,p,note,t,d,v0,v1,step=.16):
        k=int(d/step)
        for i in range(k):s.n(p,note,t+i*step,step*1.1,v0+(v1-v0)*i/k)
    def out(s,name,sec,fade=.4,gain=.7,rev=.75,loop=False):
        m=mido.MidiFile(ticks_per_beat=1000);tr=mido.MidiTrack();m.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=1000000))
        pan={PIZ:84,CLA:44,BSN:80,TBN:84,HRN:44,VLN:46,ACC:58,CEL:40,GLK:90,HARP:36}
        for p,c in s.ch.items():tr+=[mido.Message('program_change',channel=c,program=p),mido.Message('control_change',channel=c,control=10,value=pan.get(p,64)),mido.Message('control_change',channel=c,control=91,value=80)]
        tr.append(mido.Message('control_change',channel=9,control=91,value=70));last=0
        for t,on,c,k,v in sorted(s.e,key=lambda x:(x[0],x[1])):
            tk=int(t*1000);tr.append(mido.Message('note_on' if on else 'note_off',channel=c,note=k,velocity=v,time=tk-last));last=tk
        m.save(f'{T}/{name}.mid')
        subprocess.run(['fluidsynth','-ni','-g',str(gain),'-r','44100','-o','synth.reverb.active=1','-o','synth.reverb.room-size=%s'%rev,'-o','synth.reverb.level=.6','-F',f'{T}/{name}.wav',SF,f'{T}/{name}.mid'],check=True,capture_output=True)
        import soundfile as sf
        x,_=sf.read(f'{T}/{name}.wav');n=int(sec*44100);x=np.pad(x,((0,max(0,n+44100*3-len(x))),(0,0)))
        if loop: # let the tail ring over the start so the join can't be heard
            y=x[:n].copy();tail=x[n:n+44100*2];y[:len(tail)]+=tail*np.linspace(1,0,len(tail))[:,None]
        else: y=x[:n].copy();f=int(fade*44100);y[-f:]*=np.linspace(1,0,f)[:,None]**2
        write(name,y)
def write(name,y,peak=.86,br='112k'):
    import soundfile as sf
    y=y/np.abs(y).max()*peak;y=np.tanh(y*1.25)/np.tanh(1.25*peak)*peak;sf.write(f'{T}/{name}.wav',y,44100);subprocess.run(['ffmpeg','-v','error','-y','-i',f'{T}/{name}.wav','-b:a',br,f'site/a/{name}.mp3'],check=True)
Bb,A,G,F,Es,D,C=70,69,67,65,63,62,60
def ost(s,p,t,o=0,v=70,h=0,d=.9): # the carol's bar: long short short long
    for k,q,l in((Bb,0,1),(A,1,.5),(Bb,1.5,.5),(G,2,1)):s.n(p,k+o,t+q,l*d,v+(6 if q==0 else 0)); 
DIES=[Bb,A,Bb,G,A,F,G,G]
def sleigh(s,t,v=50):
    for q in(0,1,1.5,2):s.n('d',83 if False else 54,t+q,.2,v-(q>0)*12)
# --- the way in: 14 bars of three
s=S(180)
for b in range(13):
    t=b*3;v=46+b*4
    ost(s,CEL,t,12,min(v+16,100));sleigh(s,t,34+b*3)
    if b>=2:ost(s,GLK,t,12,v-6)
    if b>=4:ost(s,PIZ,t,0,v+12);s.n(PIZ,G-24,t,1,v+20)
    if b>=8:ost(s,STR,t,0,v+8,d=1);ost(s,TPT,t,0,v-14)
for t,k,l,v in((0,G-36,12,64),(12,G-36,6,76),(18,Es-24,6,80),(24,C-24,3,90),(27,D-24,3,94),(30,G-36,6,100)):s.n(BAS,k,t,l,v);s.n(CHO,[k+24,k+31],t,l,v-14)
for i,k in enumerate(DIES):s.n(TBN,k-12,12+i*1.5,1.5,92);s.n(TUBA,k-24,12+i*1.5,1.5,86)
for i,k in enumerate(DIES[:4]):s.n(TBN,[k-12,k-24],24+i*3,2.9,112);s.n(HRN,k,24+i*3,2.9,104)
s.n(ORG,[G-24,G-12,Bb-12,D],24,3,90);s.n(ORG,[C-12,Es-12,G-12],27,3,90);s.n(ORG,[D-24,D-12,66-12,A-12,C],30,3,98);s.roll(TIM,G-24,21,3,40,100);s.roll(TIM,D-24,30,6,50,125)
s.roll('d',49,33,3,20,60,.33)
s.n(HIT,[G-12,G],36,3,118);s.n('d',[49,57],36,4,120);s.n(TIM,G-36,36,2,127);s.n(TUB,G,36,6,120);s.n(ORG,[G-36,G-24,G-12,Bb-12,D,G],36,5,110);s.n(CHO,[G-12,Bb-12,D,G],36,5,112);s.n(TBN,[G-24,D-12,G-12],36,4,118)
s.out('fly',15.2,2.2)
# --- alone in the cold
s=S(84)
for b in range(5):
    t=b*3;[s.n(HARP,k,t+q,2,44) for k,q in((G-24,0),(D-12,.5),(Bb-12,1),(D,1.5),(G,2),(Bb-12,2.5))];s.n(STR,[[G-12,Bb-12],[Es-12,Bb-12],[C-12,G-12],[D-12,66-12],[G-24,D-12]][b],t,3,40)
for k,t,l in((Bb+12,0,1.4),(A+12,1.5,.5),(Bb+12,2,.9),(G+12,3,2.6),(A+12,6,1),(F+12,7,1),(Es+12,8,1),(D+12,9,1),(66,10,1.8),(G,12,3)):s.n(VLN,k,t,l,84)
for t in(0,3,6,9,12):s.n(CEL,G+24,t+2.5,.5,38)
s.out('cold',10.6,1.2,1.0)
# --- the title falls down like a gavel
s=S(180);s.roll(TIM,G-24,0,1.6,50,120);s.n('d',[49,57],1.8,4,124);s.n(HIT,[G-12,G],1.8,2,122);s.n(ORG,[G-36,G-24,D-12,G-12,Bb-12,D],1.8,6,112);s.n(TUB,[G],1.8,6,120);s.n(TUB,D,4.8,5,104);s.n(TUB,Bb-12,7.8,5,100);s.n(CHO,[G-12,Bb-12,D,G],1.8,7,108);s.n(TBN,[G-24,D-12],1.8,5,120);s.n(STR,[G,Bb,D+12],1.8,7,96)
s.out('title',5,1.6)
# --- the hearing: a sneaky waltz that goes round and round (32 bars)
s=S(172);prog=[('g',G-24),('g',D-24),('c',C-24),('g',G-24),('E',Es-24),('A',68-24),('D',D-24),('D',A-24)];ch=dict(g=[G-12,Bb-12,D],c=[G-12,C,Es],E=[G-12,Bb-12,Es],A=[68-12,C,Es],D=[66-12,A-12,C])
for b in range(32):
    t=b*3;c,r=prog[b%8];sec=b//8
    s.n(TUBA if sec in(1,3) else BAS,r,t,.8,88);s.n(PIZ,r+12,t,.5,80)
    for q in(1,2):s.n(ACC if sec in(1,3) else PIZ,ch[c],t+q,.32,60 if sec in(1,3) else 66)
    s.n('d',54,t+1,.2,38);s.n('d',54,t+2,.2,30)
    if sec%2==0:ost(s,CLA,t,-12 if b%4<2 else 0,64,d=.6)
    if sec==1:s.n(BSN,DIES[b%8]-12,t,2.6,88);ost(s,CEL,t,12,42)
    if sec==2:ost(s,GLK,t,12,40);s.n(TREM,ch[c],t,3,52)
    if sec==3:s.n(TBN,DIES[b%8]-12,t,2.4,76);s.n(CLA,DIES[b%8]+12,t,2.4,66);ost(s,PIZ,t,0,70)
    if b%8==7:s.roll(TIM,D-24,t+1.5,1.5,30,64)
s.out('trial',96*60/172,.4,.8,.5,loop=True)
# --- dun, dun, DUUUN
s=S(60)
for t,ks,r,l,v in((0,[G-12,Bb-12,D,G],G-24,.5,112),(.75,[66-12,A-12,C,66],66-24,.5,116),(1.5,[D-12,F-12,68-12,D,F],D-24,2.4,126)):
    s.n(ORG,ks+[r],t,l,v);s.n(TBN,ks[:2],t,l,v);s.n(STR,[k+12 for k in ks],t,l,v);s.n(HIT,ks[0],t,.4,v);s.n(TIM,r-12,t,.6,v)
s.roll(TIM,D-24,1.6,2.0,120,50,.07);s.n('d',49,1.5,3,124);s.out('triple',4.4,1.2)
# --- a blow: one per close-up, then the big one
for name,k in(('hit1',G),('hit2',Es),('hit3',C)):
    s=S(60);s.n(HIT,[k-12,k],0,.5,122);s.n(TBN,[k-24,k-12,k-5],0,.7,122);s.n(TIM,k-36,0,.5,127);s.n('d',[49],0,1.5,96);s.n('d',36,0,.4,127);s.out(name,1.5,.7)
s=S(60);s.roll(TIM,D-24,0,1.1,30,127,.06);s.roll(TREM,[D,F,68,D+12],0,1.1,40,120,.1);s.roll('d',49,0,1.1,10,70,.1)
s.n(HIT,[G-24,G-12,G],1.15,1,127);s.n(TBN,[G-24,D-12,G-12,Bb-12],1.15,2.2,127);s.n(ORG,[G-36,G-24,G-12,D,G,Bb],1.15,2.6,122);s.n(CHO,[G-12,Bb-12,D,G],1.15,2.6,124);s.n(TUB,G,1.15,3,127);s.n('d',[49,57,36],1.15,3,127);s.roll(TIM,G-24,1.15,1.6,127,60,.07);s.out('ult',5,1.5)
# --- the sentence
s=S(76)
for i,(ks,r) in enumerate((([G-12,Bb-12,D],G-24),([Es-12,G-12,Bb-12],Es-24),([F-12,Bb-12,D],Bb-24),([F-12,A-12,C],F-24),([G-12,71-12,D,G],G-24))):
    t=i*2;l=2 if i<4 else 5;s.n(ORG,ks+[r,r-12],t,l,70);s.n(CHO,ks,t,l,66);s.n(STR,[k+12 for k in ks],t,l,54);[s.n(HARP,k,t+q*.33,1.5,62) for q,k in enumerate(ks+[ks[0]+12,ks[1]+12,ks[2]+12])]
s.n(TUB,G,8,5,80);s.out('verdict',10.4,2.2,.8)
# --- next time
s=S(180)
for b in range(8):t=b*3;ost(s,PIZ,t,-12+12*(b%2),78);s.n(BAS,G-24 if b<4 else Es-24 if b<6 else D-24,t,2.5,80);s.n(TREM,[G,Bb] if b<4 else [G-12,Bb-12] if b<6 else [66,A],t,3,34+b*7)
s.roll(TIM,D-24,20,4,30,110);s.n(HIT,[G-12,G],24,2,124);s.n('d',[49,57],24,4,120);s.n(ORG,[G-36,G-24,D-12,G-12,Bb-12,D],24,6,110);s.n(TUB,G,24,6,120);s.n(TBN,[G-24,D-12,G-12],24,4,120);s.out('next',12,2)
# --- effects
R=44100;rng=np.random.default_rng(5);tt=lambda d:np.arange(int(d*R))/R
def bp(x,f0,f1,q=1.2):
    y=np.zeros_like(x);l=b=0.;f=np.geomspace(f0,f1,len(x));k=2*np.sin(np.pi*np.minimum(f,9000)/R)
    for i in range(len(x)):l+=k[i]*b;h=x[i]-l-b/q;b+=k[i]*h;y[i]=b
    return y
def st(x,w=.012):d=int(w*R);return np.stack([x,np.r_[np.zeros(d),x[:-d]]*.85+x*.15],1)
t=tt(.42);write('whoosh',st(bp(rng.normal(size=len(t)),300,5200)*np.sin(np.pi*(t/.42)**.7)**2),.7,'96k')
t=tt(1.1);m=sum(np.sin(2*np.pi*f*t*(1+.002*np.sin(9*t)))*np.exp(-t*k) for f,k in((2093,5),(3322,6),(4699,8),(6271,9),(7902,12)));n=rng.normal(size=len(t));write('slash',st(m*.28*(1-np.exp(-t*90))+bp(n,7000,900)*np.exp(-t*13)*1.4),.75,'96k')
t=tt(.5);k=lambda a:np.where(t>a,1,0)*(np.sin(2*np.pi*(190*np.exp(-(t-a)*18)+88)*(t-a))*np.exp(-np.maximum(t-a,0)*17)+.6*rng.normal(size=len(t))*np.exp(-np.maximum(t-a,0)*120)+.5*np.sin(2*np.pi*640*(t-a))*np.exp(-np.maximum(t-a,0)*45));write('gavel',st(k(0)+k(.2)*1.1),.9,'96k')
t=tt(.9);write('glint',st(sum(np.sin(2*np.pi*f*t)*np.exp(-t*q)*a for f,q,a in((3136,5,1),(4699,6,.7),(6272,8,.5),(9397,11,.3)))*(1-np.exp(-t*60))),.45,'96k')
t=tt(.75);x=np.zeros(len(t))
for i in range(11):a=int(i*.055*R);m=int(.022*R);x[a:a+m]+=rng.normal(size=m)*np.hanning(m)+np.sin(2*np.pi*1500*np.arange(m)/R)*np.hanning(m)*.6
a=int(.64*R);m=len(x)-a;x[a:]+=bp(rng.normal(size=m),900,4000)*np.exp(-np.arange(m)/R*30)*2;write('receipt',st(x),.55,'96k')
t=tt(.35);write('stamp',st(np.sin(2*np.pi*(120*np.exp(-t*20)+55)*t)*np.exp(-t*14)+.5*rng.normal(size=len(t))*np.exp(-t*70)),.85,'96k')
