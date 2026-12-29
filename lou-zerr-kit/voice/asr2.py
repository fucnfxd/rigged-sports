import sherpa_onnx, soundfile as sf, json, sys
from scipy.signal import resample_poly
d='sherpa-onnx-whisper-base.en/base.en-'; q=int(sys.argv[1])
r=sherpa_onnx.OfflineRecognizer.from_whisper(d+'encoder.int8.onnx',d+'decoder.int8.onnx',d+'tokens.txt',num_threads=1)
v,sr=sf.read(sys.argv[2] if len(sys.argv)>2 else 'voice.wav')
for n,m in enumerate(json.load(open('meta.json'))['segs']):
    if n%4!=q: continue
    c=[c for c in m['caps'] if c[3][0] in 'gf']; run=[]
    for a in c:
        if run and a[0]-run[-1][1]<.5: run[-1][1]=a[1]
        else: run.append([a[0],a[1]])
    o=[]
    for a,b in run:
        s=r.create_stream(); s.accept_waveform(16000,resample_poly(v[int(a*sr):int((b+.1)*sr)],2,3).astype('float32')); r.decode_stream(s); o.append(s.result.text)
    print(m['id'],' /'.join(o))
