import numpy as np, soundfile as sf, json, sys, pyworld as pw, re
from kokoro_onnx import Kokoro
from scipy.signal import butter, sosfilt
from script import S,SIG
import tts_v1 as V1
k=V1.k; SR=24000; trim=V1.trim; st=k.get_voice_style
A=(.55*st('am_onyx')+.45*st('am_santa')).astype(np.float32); B=(.6*st('am_fenrir')+.4*st('am_onyx')).astype(np.float32)
def accent(p):   # light Jersey lean: soften r after vowels, dem/dose only on unstressed 'th'
    p=re.sub(r'(?<=[ɑɛɪʊə])ː?ɹ(?![ɑɔɛɪʊəaeiouæʌɜɐᵻ])','ː',p).replace('ɚ','ə'); return p
def lou(t,L,seed=0,sp=None):
    a,b=L if isinstance(L,tuple) else (L,L); mx=max(a,b); w=np.clip((a+b)/2/2.4,0,1)
    speed=sp or 1.30+.05*(a+b)/2
    ph=accent(k.tokenizer.phonemize(t,'en-us'))
    s,_=k.create(ph,voice=((1-w)*A+w*B).astype(np.float32),speed=speed,is_phonemes=True); s=trim(s).astype(np.float64)
    f0,tm=pw.harvest(s,SR,f0_floor=60,f0_ceil=420); sp_=pw.cheaptrick(s,f0,tm,SR); ap=pw.d4c(s,f0,tm,SR)
    v=f0>0; med=np.median(f0[v]); n=len(f0); x=np.linspace(0,1,n); lv=a+(b-a)*x**1.25      # emotion moves through the line
    base=np.interp(lv,[0,1,2,3],[112,146,196,262]); ex=np.interp(lv,[0,1,2,3],[1.35,1.9,1.8,1.45])
    g=np.where(v,base*(np.maximum(f0,1)/med)**ex,0)
    r=np.random.default_rng(seed); tt=np.arange(n)*.005; g*=1+np.interp(lv,[0,3],[.008,.022])*(np.sin(2*np.pi*6.7*tt)+.6*r.normal(size=n))
    if mx>=2.5:      # voice cracks at the peak only
        e=np.sqrt(sp_.sum(1)); c=[i for i in range(int(n*.6),n-12) if g[i]>0 and e[i]>np.percentile(e,65)]
        if c: g*=1+.4*np.exp(-((np.arange(n)-c[r.integers(len(c))])/17)**4)
    g=np.where(g>0,np.clip(g,72,520),0)
    nb=sp_.shape[1]; src=np.arange(nb)/1.09; sp_=np.array([np.exp(np.interp(src,np.arange(nb),np.log(q+1e-16))) for q in sp_])  # small guy
    fr=np.linspace(0,1,nb); ap=np.clip(ap+(.10+.05*lv[:,None])*np.clip(fr*4,0,1),0,1)                                       # breathy rasp
    y=pw.synthesize(g,np.ascontiguousarray(sp_),np.ascontiguousarray(ap),SR)
    ps=np.interp(np.arange(len(y))/SR,tm[:n],g); ll=np.interp(np.arange(len(y))/SR,tm[:n],lv); phs=2*np.pi*np.cumsum(ps/2)/SR
    y*=1+np.interp(ll,[0,1,2,3],[.30,.24,.30,.42])*np.sin(phs+.7*np.sin(phs*.37))                                            # throat gravel, half pitch
    y=y+.35*sosfilt(butter(2,[900,2300],'band',fs=SR,output='sos'),y); y=sosfilt(butter(2,95,'high',fs=SR,output='sos'),y)
    y/=np.percentile(np.abs(y),99.7); d=np.interp(ll,[0,1,2,3],[1.0,1.2,1.8,2.8]); return np.tanh(d*y)/np.tanh(d)*np.interp(ll,[0,1,2,3],[.56,.64,.72,.82])
if __name__=='__main__':
    sig=[lou(SIG[0][1],0,3,1.0),lou(SIG[1][1],3,11,.98)]; sf.write('signature.wav',np.concatenate(sig),SR)
    out=[np.zeros(int(.3*SR))];pos=len(out[0]);meta=[]
    for i,(id,ch) in enumerate(S):
        m=dict(id=id,start=pos/SR,caps=[])
        for j,(tag,t,show,L) in enumerate(ch):
            a=sig[0] if tag=='r' else sig[1] if tag=='R' else V1.scream(i) if tag=='x' else V1.bettor(tag[2:],t) if tag[0]=='b' else lou(t,L,i*10+j,1.30 if show=='' else None)
            gap={'r':.22,'R':.5,'x':.55,'b':.3}.get(tag[0],.06)
            nx=ch[j+1] if j+1<len(ch) else None
            if nx and nx[0]=='f' and nx[3] in(0,(1,0),(0,3)): gap=.24      # beat before the deadpan
            if tag=='x' and id=='DET': gap=1.5
            l2=list(L) if isinstance(L,tuple) else [L,L]
            m['caps'].append([pos/SR,(pos+len(a))/SR,show,tag,l2]); out+=[a,np.zeros(int(gap*SR))]; pos+=len(a)+int(gap*SR)
        d=m['caps'][1][1]-m['caps'][1][0]; m['sh']=max(0,d-{'HOU':1.0,'CHI':1.35,'BAL':2.9,'LAC':1.9,'WAS':1.5}.get(id,99))
        z=int(.05*SR); out.append(np.zeros(z)); pos+=z; m['end']=pos/SR; meta.append(m)
    v=np.concatenate(out+[np.zeros(int(1.2*SR))]); sf.write('voice.wav',v,SR); json.dump(dict(dur=len(v)/SR,segs=meta),open('meta.json','w'))
    print(len(v)/SR,[(m['id'],round(m['end']-m['start'],1)) for m in meta])
