from piper import PiperVoice,SynthesisConfig
import numpy as np,glob,json
from scipy.io import wavfile
D=json.load(open('day.json'));T=[[' '.join(l).rstrip('।')+'।'] if len(l)==2 else [' '.join(l[:2]),' '.join(l[2:])] for l in D]
import sys
for m in ['rohan']:
    d=glob.glob(f'mdl_{m}/*')[0]
    v=PiperVoice.load(glob.glob(d+'/*.onnx')[0])
    for i,s in enumerate(T):
        for j,l in enumerate(s):
            x=np.concatenate([c.audio_float_array for c in v.synthesize(l,SynthesisConfig(length_scale=1.22,noise_scale=.6,noise_w_scale=.7))]);SR=v.config.sample_rate;k=np.where(abs(x)>.015)[0];x=x[max(0,k[0]-600):k[-1]+2500]
            wavfile.write(f'{m}_{i}_{j}.wav',SR,(x/abs(x).max()*.9*32767).astype(np.int16));print(m,i,j,round(len(x)/SR,2))
