import numpy as np
from scipy.signal import fftconvolve,butter,sosfilt
from scipy.io import wavfile
import os
sr=44100;D=float(os.environ.get('DUR',40));N=int(sr*D);rng=np.random.default_rng(3);L=np.zeros(N+sr*6);R=L.copy()
def add(s,t,g,p):
    i=int(t*sr);L[i:i+len(s)]+=s*g*(1-p);R[i:i+len(s)]+=s*g*p
def pluck(f,d,br,dec):
    t=np.arange(int(d*sr))/sr;s=0
    for k in range(1,15):
        if f*k<9000:s=s+np.sin(2*np.pi*f*k*(1+.00012*k*k)*t+k)*k**-br*np.exp(-t*dec*(1+.35*k))
    return s*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.05)
def flute(f,d,f0=None):
    t=np.arange(int(d*sr))/sr;fr=np.full_like(t,f)
    if f0:fr=f+(f0-f)*np.exp(-t/.07)
    fr=fr*(1+.005*np.sin(2*np.pi*5*t)*np.clip((t-.35)/.5,0,1));ph=2*np.pi*np.cumsum(fr)/sr
    e=np.minimum(1,t/.13)*np.minimum(1,(d-t)/.3)
    n=sosfilt(butter(2,[f*.9,min(f*2.6,9000)],'band',fs=sr,output='sos'),rng.normal(size=len(t)))
    return e*(np.sin(ph)+.28*np.sin(2*ph)+.09*np.sin(3*ph)+.05*n)
import os
sc=int(os.environ.get('MUSIC') or (open('scene.txt').read() if os.path.exists('scene.txt') else 0))
S=146.83*[1,1.122,.891,.944,1.06,1.122,.944][sc]
r={'P':.75,'s':1,'r':9/8,'g':5/4,'p':1.5,'d':5/3,'S':2,'R':9/4,'G':5/2}
th={2:6/5,3:6/5,4:4/3,6:4/3}.get(sc,5/4);r['g']=th;r['G']=2*th
for i in range(0,int(D/.8)-1): # tanpura
    t=i*.8;add(pluck(S*[.75,1,1,.5][i%4],4.5,.75,.45),t,.05,[.35,.6,.45,.5][i%4])
A='s p S G R S d p g p d S R S d p'.split();arp=A[sc*2%16:]+A[:sc*2%16]
for i in range(int(D/.4)): # santoor
    t=2.2+i*.4
    if t<D-3.5 and not(i%8 in(3,7)):add(pluck(S*2*r[arp[i%16]],2.2,1.5,1.5),t+rng.normal()*.008,.055*(1.25 if i%4==0 else .85),.68)
mel=[(.9,1.2,'g'),(2.1,.8,'p'),(2.9,2.3,'d'),(9.6,.8,'p'),(10.4,.6,'g'),(11,.6,'r'),(11.6,1.8,'s'),(17.2,.7,'p'),(17.9,.7,'d'),(18.6,2,'S'),(24.6,.7,'S'),(25.3,.7,'d'),(26,2,'p'),(31.8,.7,'g'),(32.5,.7,'p'),(33.2,1.2,'d'),(34.6,1,'S'),(35.6,.7,'R'),(36.3,2.8,'S')]
pf=None;pe=0
for t,d,n in mel:
    t+=(D-40)*(t>20)
    f=S*2*r[n];add(flute(f,d+.18,pf if t-pe<.1 else None),t,.085,.42);pf=f;pe=t+d
ir_t=np.arange(int(2.4*sr))/sr
def rev(x):
    ir=rng.normal(size=len(ir_t))*np.exp(-ir_t*2.6);ir=sosfilt(butter(2,[250,4500],'band',fs=sr,output='sos'),ir);ir/=np.sqrt((ir**2).sum());return x+.33*fftconvolve(x,ir)[:len(x)]
m=np.stack([rev(L),rev(R)],1)[:N];t=np.arange(N)/sr
m*=(np.minimum(1,t/1.2)*np.clip((D-t)/2.2,0,1))[:,None];m*=.8/abs(m).max()
wavfile.write('m.wav',sr,(m*32767).astype(np.int16))
