# how varied is Lou? per-line pitch + loudness, old vs new
import json,numpy as np,soundfile as sf,pyworld as pw
for w,mt in(('old_voice.wav','old_meta.json'),('voice.wav','meta.json')):
    v,sr=sf.read(w); P=[];Lo=[];R=[]
    for m in json.load(open(mt))['segs']:
        for c in m['caps']:
            if c[3][0] in'xb':continue
            s=v[int(c[0]*sr):int(c[1]*sr)]; f,_=pw.dio(s,sr,f0_floor=70,f0_ceil=520); f=f[f>0]
            P.append(np.median(f)); Lo.append(20*np.log10(np.sqrt((s**2).mean()))); R.append(12*np.log2(np.percentile(f,90)/np.percentile(f,10)))
    print(w,'line pitch p10/50/90',np.percentile(P,[10,50,90]).round(),'loudness spread dB',round(np.ptp(Lo),1),'in-line range st',round(np.median(R),1))
