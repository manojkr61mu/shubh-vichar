import sys,numpy as np, json, subprocess, soundfile as sf
SR=44100
rng=np.random.default_rng(5)
from piper import PiperVoice, SynthesisConfig
T={m:PiperVoice.load(f"voices/x_{m}/vits-piper-hi_IN-{m}-medium/hi_IN-{m}-medium.onnx") for m in("rohan","pratham","priyamvada")}
# voice: model, speed, pitch
# add a voice for a new character in the episode file: V['name']=(model,speed,pitch)
V={"hero":("rohan",1.08,1.06),"nar":("pratham",1.05,1.0),"rajai":("priyamvada",.95,.88),"mummy":("priyamvada",1.12,1.14),"coach":("pratham",1.05,.86),"bucket":("priyamvada",.92,.78),"geyser":("pratham",.85,.8),"halwa":("priyamvada",1.05,1.38)}
def say(who,txt):
    m,s,p=V[who]; cs=list(T[m].synthesize(txt,SynthesisConfig(length_scale=1/s))); x=np.concatenate([c.audio_float_array for c in cs]); r=cs[0].sample_rate
    sf.write("/tmp/a.wav",x,r)
    subprocess.run(["ffmpeg","-v","error","-y","-i","/tmp/a.wav","-af",f"asetrate={int(r*p)},aresample={SR},atempo={1/p}","/tmp/b.wav"],check=True)
    y,_=sf.read("/tmp/b.wav"); n=np.where(abs(y)>.01)[0]; y=y[max(0,n[0]-400):n[-1]+2500]
    return y/np.sqrt(np.mean(y[abs(y)>.02]**2))*.15
# (who, caption, spoken or None, gap before)
EPF=open(f"episodes/ep{int(sys.argv[1]):02d}.py").read(); exec(EPF)
# owner's own recordings of Golu: voice/epNN/hero_1.wav, hero_2.wav ... in the order of the "hero" lines
import os
HN=0
def own(who,check=0):
    f=f"voice/ep{int(sys.argv[1]):02d}/hero_{HN+1}.wav"
    if check: return os.path.exists(f)
    subprocess.run(["ffmpeg","-v","error","-y","-i",f,"-ac","1","-ar",str(SR),"-af","highpass=f=80,afftdn=nf=-28","/tmp/o.wav"],check=True)
    y,_=sf.read("/tmp/o.wav"); y=y/abs(y).max(); n=np.where(abs(y)>.04)[0]; y=y[max(0,n[0]-1500):n[-1]+3000]
    return y/np.sqrt(np.mean(y[abs(y)>.05]**2))*.15
t=0;scenes=[];lines=[];clips=[]
for sid,ls,tail in S:
    st=t
    for who,cap,sp,gap in ls:
        t+=gap; y=own(who) if who=="hero" and own(who,1) else say(who,sp or cap); d=len(y)/SR; HN+=who=="hero"
        n=int(d*30)+1; e=[float(np.sqrt(np.mean(y[int(i/30*SR):int((i+1)/30*SR)]**2)) if int(i/30*SR)<len(y) else 0) for i in range(n)]
        e=np.nan_to_num(np.array(e)); e=np.clip(e/.2,0,1)
        lines.append(dict(scene=sid,who=who,cap=cap,start=t,end=t+d,env=[round(float(v),2) for v in e])); clips.append((t,y)); t+=d
        print(sid,who,round(d,2))
    t=round((t+tail)*30)/30; scenes.append(dict(id=sid,start=st,end=t))
N=int(t*SR); vo=np.zeros(N); fx=np.zeros(N); mu=np.zeros(N)
def add(b,at,y,g=1):
    i=int(at*SR); y=y[:max(0,N-i)]; b[i:i+len(y)]+=y*g
for a,y in clips: add(vo,a,y)
def tt(d): return np.arange(int(d*SR))/SR
def pluck(f,d=.45):
    x=tt(d); return (np.sin(2*np.pi*f*x)+.5*np.sin(4*np.pi*f*x)*np.exp(-x*9)+.2*np.sin(6*np.pi*f*x)*np.exp(-x*15))*np.exp(-x*8)*np.minimum(1,x*400)
def noise(d,k,sm=1):
    y=rng.standard_normal(int(d*SR)); y=np.convolve(y,np.ones(sm)/sm,"same")*np.sqrt(sm); return y*np.exp(-tt(d)*k)[:len(y)]
def slide(f0,f1,d,k=3):
    x=tt(d); f=f0*(f1/f0)**(x/d); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x*k)*np.minimum(1,x*200)
b=60/124; mid=lambda m:440*2**((m-69)/12)
ch=[(48,[64,67,72]),(45,[64,69,72]),(41,[65,69,72]),(43,[65,67,71])]
mel=[72,76,None,72,79,None,76,None,72,None,69,72,None,76,None,None,77,None,72,None,69,72,None,None,74,71,None,67,71,None,74,None]
i=0
while i*b/2<t:
    at=i*b/2; r,c=ch[(i//8)%4]
    if i%4==0: add(mu,at,pluck(mid(r if i%8==0 else r+7),.5),.5)
    if i%4==2: [add(mu,at,pluck(mid(n),.25),.16) for n in c]
    if mel[i%32]: add(mu,at,pluck(mid(mel[i%32])),.27)
    if i%2: add(mu,at,noise(.05,90),.03)
    i+=1
env=np.convolve(abs(vo),np.ones(6000)/6000,"same"); g=1/(1+env*14)
sc={s["id"]:s for s in scenes}; x=np.arange(N)/SR
L=lambda s,k:[l for l in lines if l["scene"]==s][k]
def quiet(a,b,v=.08): 
    global g; g=g*np.where((x>a)&(x<b),v,1)
def splash(at,v=.3,d=.7): add(fx,at,noise(d,5,3)*np.minimum(1,tt(d)*30),v); [add(fx,at+.1+i*.07,slide(500+rng.random()*700,1400,.07,9),.08) for i in range(6)]
def ice(at): [add(fx,at+i*.045,pluck(1800+rng.random()*2600,.35),.12) for i in range(12)]
def sting(at): [add(fx,at,pluck(f,1.6)*1,.22) for f in(98,104,147,155)]; add(fx,at,noise(1.2,4,60),.4)
SFX()
for s in scenes[1:]:
    w=rng.standard_normal(int(.3*SR)); w=np.convolve(w,np.ones(12)/12,"same")*np.sin(np.pi*np.arange(len(w))/len(w)); add(fx,s["start"]-.15,w,.2)
for k,n in enumerate((72,76,79,84)): add(fx,sc["end"]["start"]+k*.09,pluck(mid(n),.8),.25)
mu*=g*.42; fade=np.minimum(1,(t-x)/.8)
m=vo+fx+mu; fade=np.minimum(1,(t-x)/.8); m=np.tanh(m*1.25*fade); m*=.89/abs(m).max()
sf.write("mix.wav",m,SR)
json.dump(dict(dur=t,scenes=scenes,lines=lines),open("tl.json","w"),ensure_ascii=False)
print("TOTAL",t,[(s["id"],round(s["start"],2)) for s in scenes])
