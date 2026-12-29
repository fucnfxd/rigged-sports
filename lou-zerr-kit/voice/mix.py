import numpy as np, soundfile as sf, json
from scipy.signal import butter, sosfilt
M=json.load(open('meta.json')); v,SR=sf.read('voice.wav'); N=len(v); R=np.random.default_rng(1)
mus=np.zeros(N+SR*2); heavy=np.zeros(N+SR*2); fx=np.zeros(N+SR*6)
env=lambda n,a,d:np.minimum(1,np.arange(n)/SR/a)*np.exp(-np.arange(n)/SR/d)
bp=lambda x,lo,hi:sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def put(b,x,t,g=1):
    i=int(t*SR)
    if 0<=i<len(b): x=x[:len(b)-i]; b[i:i+len(x)]+=x*g
def tone(f,d,dec,h=(1,.5,.25,.12)):
    n=int(d*SR);t=np.arange(n)/SR; return sum(a*np.sin(2*np.pi*f*(k+1)*t) for k,a in enumerate(h))*env(n,.006,dec)
def noise(d,lo,hi,dec): n=int(d*SR); return bp(R.normal(size=n),lo,hi)*env(n,.002,dec)
kick=np.sin(2*np.pi*(50*np.arange(5000)/SR+4*(1-np.exp(-np.arange(5000)/SR*30))))*env(5000,.002,.08)
snare=noise(.2,900,7000,.06); hat=noise(.06,6000,11000,.015)
mid=lambda m:440*2**((m-69)/12)
def chug(m,d):   # distorted power chord
    n=int(d*SR);t=np.arange(n)/SR; x=sum(np.sign(np.sin(2*np.pi*mid(q)*t+.3*q)) for q in (m,m+7,m+12)); return bp(np.tanh(x*2),90,2600)*env(n,.004,d*.55)
caps=[(m['id'],c) for m in M['segs'] for c in m['caps']]
smash=[c[0]+.55 for i,c in caps if c[3]=='x']
bt=60/152; prog=[40,40,43,45,40,40,46,45]; riff=[0,0,12,0,0,10,0,7]
b=0
while b*bt<N/SR:
    root=prog[(b//4)%8]; t=b*bt; q=b%4
    put(mus,kick if q%2==0 else snare,t,.6 if q%2==0 else .4); put(mus,hat,t,.25); put(mus,hat,t+bt/2,.3)
    if q==3: put(mus,kick,t+bt/2,.4)
    for h in (0,1): put(heavy,chug(root+(12 if riff[(b%4)*2+h]==12 else 0),bt*.45),t+h*bt/2,.16 if (q,h)!=(0,0) else .24)
    if (b//32)%2:
        n=root+24+riff[(b*2)%8]+[0,3,7,6][q]; put(mus,tone(mid(n),.2,.08,(1,.8,.6,.5,.4)),t,.07)
    if q in(0,2): put(mus,tone(mid(root+(7 if q else 0)),.3,.14,(1,.4,.15,.05)),t,.45)      # walking bass carries the calm parts
    if q in(1,3):
        for z in (0,3,7): put(mus,tone(mid(root+24+z),.12,.05,(1,.5,.3)),t+bt/2,.05)
    b+=1
gain=np.ones(len(mus))    # band goes dead when something breaks, and is quiet under bettor cam
tm=np.arange(len(mus))/SR
for s in smash: gain*=1-((tm>s)&(tm<s+1.0))
for i,c in caps:
    if c[3][0]=='b': gain*=1-.75*((tm>c[0]-.2)&(tm<c[1]+.15))
kf=[(0,1)]
for i,c in caps:
    if c[3][0]!='b': kf+=[(c[0],c[4][0]),(c[1],c[4][1])]
lev=np.interp(tm,*zip(*kf)); lev=np.convolve(lev,np.ones(6000)/6000,'same'); mus=mus*(.8+.12*lev)+heavy*np.clip((lev-.9)/1.7,0,1.15)   # guitars build with him
gain=np.convolve(gain,np.ones(800)/800,'same')
def cheer(t,d=1.6,g=.25): n=int(d*SR); put(fx,bp(R.normal(size=n),400,2200)*np.sin(np.pi*np.linspace(0,1,n))**.7,t,g)
def whistle(t): n=int(.35*SR);tt=np.arange(n)/SR; put(fx,np.sin(2*np.pi*2700*tt+3*np.sin(2*np.pi*38*tt))*np.sin(np.pi*np.linspace(0,1,n))**.4,t,.18)
def thud(t,g=.9): put(fx,kick,t,g); put(fx,noise(.15,150,900,.05),t,.55*g)
def womp(t):
    for i,f in enumerate((233,220,208,185)):
        n=int((.2 if i<3 else .55)*SR);tt=np.arange(n)/SR; put(fx,np.tanh(3*np.sin(2*np.pi*f*tt+(1.2*np.sin(2*np.pi*6*tt) if i==3 else 0)))*np.sin(np.pi*np.linspace(0,1,n))**.4,t+i*.2,.11)
def whoosh(t): n=int(.3*SR); put(fx,bp(R.normal(size=n),500,3000)*np.sin(np.pi*np.linspace(0,1,n))**2,t,.3)
def rip(t,d=.34,g=.6):
    n=int(d*SR); x=R.normal(size=n); x=bp(x,1500,9000); saw=(np.arange(n)/SR*(90+160*np.linspace(0,1,n))%1); put(fx,x*(.25+saw**3)*np.minimum(1,np.arange(n)/300)*(1-np.linspace(0,1,n)**6),t,g)
def glass(t):
    thud(t,1.3); put(fx,noise(.5,1800,10000,.12),t,1.0)
    for i in range(34): put(fx,tone(R.uniform(2200,7000),.25,R.uniform(.02,.09),(1,0,.6)),t+R.exponential(.22),.10)
    for i in range(12): put(fx,noise(.04,3000,9000,.01),t+.1+i*.05+R.uniform(0,.03),.5)  # sparks
def wood(t):
    thud(t,1.6); put(fx,noise(.6,120,1800,.13),t,1.5)
    for i in range(16): put(fx,noise(.05,300,3500,.012),t+R.exponential(.2),.9)
    for i in range(3): thud(t+.35+i*.17,.7-.15*i)
def steam(t,d=.7): n=int(d*SR); put(fx,bp(R.normal(size=n),3000,9000)*np.sin(np.pi*np.linspace(0,1,n))**.5,t,.16); put(fx,np.sin(2*np.pi*np.cumsum(900+700*np.linspace(0,1,n))/SR)*np.sin(np.pi*np.linspace(0,1,n)),t,.045)
def stic(t): put(fx,noise(.12,1000,8000,.05),t,.5)
seg={m['id']:m for m in M['segs']}
C=lambda i,k:seg[i]['caps'][k][0]
for m in M['segs']:
    whoosh(m['start']-.28)
    if len(m['caps'][0][2])==0: thud(m['start']-.04,.45); cheer(m['caps'][0][1]-.1,1.3,.12)
    if m['id']=='BAL': rip(m['end']-.42,.3,.7)
for i,c in caps:
    if c[3]=='R': rip(c[0]-.1,.36,.9); rip(c[0]+.32,.22,.6); cheer(c[0]+.2,1.1,.18)
    if c[3]=='x':
        steam(c[0]-.25); (wood if i=='DET' else glass)(c[0]+.55)
        if i=='DET': glass(c[0]+1.35)
    if c[3][0]=='b': stic(c[0]-.2); stic(c[1]+.1)
H=lambda i:C(i,1)+seg[i]['sh']
thud(H('CHI')+1.2); whoosh(C('BUF',1)+.5); whistle(C('SEA',1)+.3); thud(C('SEA',1)); thud(C('TB',1)+.4); thud(C('TB',2)+.3); thud(H('BAL')+1.9); thud(H('LAC')+.7); womp(H('LAC')+1.5)
for d in np.arange(.5,2.6,.22): put(fx,noise(.05,800,4000,.02),C('KC',1)+d,.35)
whistle(C('KC',1)+.4); whistle(C('KC',2)+.7); whoosh(C('DET',2)+.1); womp(C('WAS',2)+.9); cheer(C('NYJ',1),2.5,.18)
e=np.convolve(np.abs(v),np.ones(4800)/4800,'same'); duck=1-.70*np.clip(e/.05,0,1)
x=v+(mus*gain)[:N]*.42*duck+fx[:N]*.55
x*=np.minimum(1,np.arange(N)[::-1]/(SR*.8)); x=np.tanh(x*1.05); x/=np.abs(x).max()/.93; sf.write('mix.wav',x,SR)
fps=24;n=int(N/SR*fps);s=SR//fps
m=np.array([np.sqrt(np.mean(v[i*s:(i+1)*s]**2)) for i in range(n)]); 
for i,c in caps:      # quiet lines still move his mouth
    a,b=int(c[0]*fps),int(c[1]*fps)+1; m[a:b]=np.clip(m[a:b]/max(1e-6,np.percentile(m[a:b],85)),0,1)*(.62+.127*max(c[4]))
m=np.clip(m,0,1)
M['mouth']=[round(float(a),3) for a in m]; M['n']=n; json.dump(M,open('meta.json','w')); print(n,N/SR)
