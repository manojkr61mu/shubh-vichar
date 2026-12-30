"""Own-voice video. usage: own.py RECORDING SPEC.json  -> v.wav, day.js, t.js, dur.txt
SPEC: {"scene":3,"music":1,"fx":1,"screens":[{"title":1,"lines":[..],"segs":[[start,end,"words said"],..]},..]}"""
import json,re,sys,subprocess,numpy as np
from scipy.io import wavfile
from scipy.signal import fftconvolve
rec,spec=sys.argv[1:3];D=json.load(open(spec));sr=44100
subprocess.run(['ffmpeg','-y','-v','error','-i',rec,'-ac','1','-af','adeclip,highpass=f=75,afftdn=nr=8:nf=-50,equalizer=f=230:t=q:w=1:g=-2,equalizer=f=3300:t=q:w=1:g=3,equalizer=f=6500:t=q:w=1.2:g=1.5,deesser=i=.25,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=140:makeup=1.5','-ar',str(sr),'clean.wav'],check=True)
x=wavfile.read('clean.wav')[1]/32768.
wt=lambda w:.6+len(re.findall('[क-हअ-औ]',w))+.45*len(re.findall('[ा-ौ]',w))+(6 if re.search(r'\d{4}',w) else 3 if re.search(r'\d',w) else 0)
t=.45;out=np.zeros(sr*120);S=[];TT=[]
for i,s in enumerate(D['screens']):
    a=t-.35;st=[]
    for j,(b,e,w) in enumerate(s.get('segs',[])):
        i0,i1=int((b-.07)*sr),int((e+.16)*sr);p=x[i0:i1].copy();n=int(.05*sr);p[:n]*=np.linspace(0,1,n);p[-n:]*=np.linspace(1,0,n)
        k=int((t-.07)*sr);out[k:k+len(p)]+=p
        ws=w.split();q=[wt(v) for v in ws];c=0
        for v in q:st.append(round(t+(e-b)*c/sum(q)-.1,3));c+=v
        t+=e-b+(s.get('gap',.42) if j<len(s['segs'])-1 else 0)
    if not s.get('segs'):
        st=[t+.25+.3*n for n in range(9)];t+=4.6
    assert len(st)>=sum(len(l.split()) for l in s['lines']),s
    if i==0:st=[-1]*len(st);a=-1.2
    S.append(dict(a=round(a,2),b=round(t+.35,2),title=bool(s.get('title')),l=s['lines']));TT.append(st);t+=1.0
S[-1]['b']=99;dur=round(t-.6,1);out=out[:int(dur*sr)]
r=np.random.default_rng(1);n=np.arange(int(.9*sr))/sr;ir=r.normal(size=len(n))*np.exp(-n*7);ir/=np.sqrt((ir**2).sum())
out=out+.07*fftconvolve(out,ir)[:len(out)];out*=.95/abs(out).max()
wavfile.write('v.wav',sr,(out*32767).astype(np.int16));open('dur.txt','w').write(str(dur))
open('day.js','w').write(f"const DAY=null,SCENE={D['scene']},FX={D.get('fx',0)},OWN="+json.dumps({'S':S,'dur':dur},ensure_ascii=False))
open('t.js','w').write('const TT='+json.dumps(TT));print(dur,[(s['a'],s['b']) for s in S])
