import numpy as np, soundfile as sf, json, pyworld as pw
from kokoro_onnx import Kokoro
from scipy.signal import butter, sosfilt
from script import S
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin'); SR=24000
LOU=(.6*k.get_voice_style('am_fenrir')+.4*k.get_voice_style('am_puck')).astype(np.float32)
def trim(s):
    i=np.where(np.abs(s)>.006)[0]; return s[max(0,i[0]-900):i[-1]+900]
def world(s,up,ex,fm,crack=0,stretch=None,contour=None,seed=0):
    s=s.astype(np.float64); f0,t=pw.harvest(s,SR,f0_floor=60,f0_ceil=420); sp=pw.cheaptrick(s,f0,t,SR); ap=pw.d4c(s,f0,t,SR)
    v=f0>0; med=np.median(f0[v]); g=np.where(v,med*up*(np.maximum(f0,1)/med)**ex,0)
    if stretch is not None:
        idx=np.interp(np.linspace(0,1,int(len(f0)*stretch[1])),stretch[0][0],stretch[0][1])*(len(f0)-1); idx=idx.astype(int); g,sp,ap=g[idx],sp[idx].copy(order='C'),ap[idx].copy(order='C')
    n=len(g); r=np.random.default_rng(seed)
    if contour is not None: g=np.where(g>0,np.interp(np.linspace(0,1,n),*contour),0)
    # shaking-with-rage flutter + puberty voice cracks
    tt=np.arange(n)*.005; g=g*(1+.018*np.sin(2*np.pi*7.3*tt)+.012*r.normal(size=n))
    e=np.sqrt(sp.sum(1)); 
    for j in range(crack):
        lo=int(n*(.55 if j==0 else .1)); c=[i for i in range(lo,n-12) if g[i]>0 and e[i]>np.percentile(e,65)]
        if c:
            i=c[r.integers(len(c))]; w=int(r.integers(14,22)); a=np.arange(n); g*=1+.55*np.exp(-((a-i)/w)**4)
    b=sp.shape[1]; src=np.arange(b)/fm; sp=np.array([np.exp(np.interp(src,np.arange(b),np.log(q+1e-16))) for q in sp])
    g=np.where(g>0,np.clip(g,70,560),0)
    return pw.synthesize(g,np.ascontiguousarray(sp),np.ascontiguousarray(ap),SR)
def dirt(s,d=2.6,lv=.75):
    honk=sosfilt(butter(2,[1100,2600],'band',fs=SR,output='sos'),s); s=s+.55*honk   # big-nose honk
    s=sosfilt(butter(2,130,'high',fs=SR,output='sos'),s); return np.tanh(d*s/np.percentile(np.abs(s),99.7))*lv/np.tanh(d)
def lou(t,sp=1.16,crack=1,seed=0,up=1.34):
    s,_=k.create(t,voice=LOU,speed=sp,lang='en-us'); return dirt(world(trim(s),up,1.45,1.07,crack,seed=seed))
def scream(seed):
    s,_=k.create("Raah!",voice=LOU,speed=.8,lang='en-us'); s=trim(s)
    return dirt(world(s,1.3,1,1.08,0,stretch=(([0,.12,.85,1],[0,.35,.6,1]),2.6),contour=([0,.15,.5,.6,.68,.8,1],[210,400,440,300,480,430,180]),seed=seed),4)
B={'santa':(.75*k.get_voice_style('am_santa')+.25*k.get_voice_style('am_onyx'),1.0,1.15,1.5,.95),'couch':(k.get_voice_style('am_eric'),1.12,1.5,1.5,1.12),'boat':(k.get_voice_style('bm_fable'),1.0,1.45,1.7,1.0),'shirt':(k.get_voice_style('am_liam'),1.05,1.35,1.6,.92)}
def bettor(w,t):
    st,sp,up,ex,fm=B[w]; s,_=k.create(t,voice=st.astype(np.float32),speed=sp,lang='en-us')
    kw=dict(stretch=(([0,.6,.92,1],[0,.72,.86,1]),1.45)) if w=='santa' else dict(stretch=(([0,.8,.96,1],[0,.86,.95,1]),1.12))
    return dirt(world(trim(s),up,ex,fm,1,seed=7,**kw),1.8,.65)
if __name__=='__main__':
    sig=[lou("That ain't a ticket!",1.0,0,3),lou("That's confetti!",.92,1,11,1.5)]   # identical every week
    sf.write('signature.wav',np.concatenate(sig),SR)
    out=[np.zeros(int(.3*SR))];pos=len(out[0]);meta=[]
    for i,(id,ch) in enumerate(S):
        m=dict(id=id,start=pos/SR,caps=[])
        for j,(tag,t,show) in enumerate(ch):
            a=sig[0] if tag=='r' else sig[1] if tag=='R' else scream(i) if tag=='x' else bettor(tag[2:],t) if tag[0]=='b' else lou(t,1.27 if j==0 and tag=='g' else 1.2,1 if j else 0,i*10+j)
            gap={'r':.12,'R':.5,'x':.55,'b':.32}.get(tag[0],.07)
            if tag=='x' and id=='DET': gap=1.5
            m['caps'].append([pos/SR,(pos+len(a))/SR,show,tag]); out+=[a,np.zeros(int(gap*SR))]; pos+=len(a)+int(gap*SR)
        z=int(.1*SR); out.append(np.zeros(z)); pos+=z; m['end']=pos/SR; meta.append(m)
    v=np.concatenate(out+[np.zeros(int(1.3*SR))]); sf.write('voice.wav',v,SR); json.dump(dict(dur=len(v)/SR,segs=meta),open('meta.json','w'))
    print(len(v)/SR,[(m['id'],round(m['end']-m['start'],1)) for m in meta])
