import json,numpy as np,re
from scipy.io import wavfile
from scipy.signal import resample_poly
A=[.6,5.2,12.8,20.2,27.6,34.9]
L=json.load(open('day.json'))
out=np.zeros(44100*40);T=[]
wt=lambda w:.6+len(re.findall('[क-हअ-औ]',w))+.45*len(re.findall('[ा-ौ]',w))
for i,ls in enumerate(L):
    t=A[i]+.3;st=[]
    for j,h in enumerate([ls] if len(ls)==2 else [ls[:2],ls[2:]]):
        sr,x=wavfile.read(f'rohan_{i}_{j}.wav');x=resample_poly(x/32768.,2,1);k=int(t*44100);out[k:k+len(x)]+=x
        d=len(x)/44100-.12;ws=[(w,n==0 and m==len(l.split())-1 and len(ls)==4) for n,l in enumerate(h) for m,w in enumerate(l.split())]
        q=[wt(w)+(1.2 if p else 0) for w,p in ws];c=0
        for v in q:st.append(-1.0 if i==0 else round(t+d*c/sum(q)-.12,3));c+=v
        t+=len(x)/44100+.4
    print(i,A[i],round(t-.4,2));T.append(st)
wavfile.write('v.wav',44100,(out*.95*32767).astype(np.int16));open('t.js','w').write('const TT='+json.dumps(T))
