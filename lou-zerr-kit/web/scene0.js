import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const W=1280,H=720,FPS=24,Mx=Math, sin=Mx.sin,PI=Mx.PI;
const cl=(x,a=0,b=1)=>Mx.min(b,Mx.max(a,x)), ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)}, lp=(a,b,t)=>a+(b-a)*t;
const back=x=>{x=cl(x);const c=1.9;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
const rnd=i=>{const s=sin(i*127.1+11.7)*43758.5453;return s-Mx.floor(s)};
const M=await (await fetch('/meta.json')).json();
const G={ // nick, colour, trim, score : winner then loser
HOU:['TEXANS',0x14305c,0xc8202f,17,'EAGLES',0x0b5a56,0xb9c2c6,13],CHI:['BEARS',0x14233f,0xe0591c,21,'PACKERS',0x1f5a3c,0xffc22e,19],
BUF:['BILLS',0x1b50b8,0xd3222f,24,'BRONCOS',0xf2661f,0x12305e,20],SEA:['SEAHAWKS',0x16305a,0x72cf2c,20,'RAMS',0x1f4fc4,0xffc21a,13],
CIN:['BENGALS',0xf6591a,0x151515,41,'COLTS',0x12468f,0xffffff,23],WAS:['COMMANDERS',0x6b1a26,0xffbb22,17,'VIKINGS',0x56309a,0xffc52e,10],
TB:['BUCCANEERS',0xc01824,0x4a443c,26,'FALCONS',0x1c1c20,0xb8202e,9],CAR:['PANTHERS',0x1090d8,0x111418,16,'STEELERS',0x202022,0xffbd1c,6],
BAL:['RAVENS',0x3a2488,0xc9a227,23,'BROWNS',0xe8511a,0x3c2010,20],LAC:['CHARGERS',0x1590dd,0xffc92e,22,'DOLPHINS',0x0a9aa6,0xff6a1c,20],
NO:['SAINTS',0xcdb27c,0x141414,41,'CARDINALS',0xa8203f,0xffffff,16],NYJ:['JETS',0x14704e,0xffffff,34,'PATRIOTS',0x16294e,0xc92336,0],
LV:['RAIDERS',0x2a2c2f,0xb9c0c4,16,'TITANS',0x4f9be0,0x12264a,10],KC:['CHIEFS',0xe0203a,0xffc12e,20,'49ERS',0xa81818,0xc2a26a,9],
JAX:['JAGUARS',0x0a7484,0xd8a42a,30,'COWBOYS',0x163a78,0xc4ccd2,24],DET:['LIONS',0x0b7cc0,0xb8c0c6,17,'GIANTS',0x1c3aa0,0xc42030,10]};
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.autoClear=false;
const env=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
const mat=(c,r=.55,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const sph=(r,m,a=28)=>new T.Mesh(new T.SphereGeometry(r,a,Mx.round(a*.7)),m);
const box=(x,y,z,m,r=.06)=>new T.Mesh(new RB(x,y,z,3,r),m);
const cyl=(a,b,h,m,s=20)=>new T.Mesh(new T.CylinderGeometry(a,b,h,s),m);
const cap=(r,l,m)=>new T.Mesh(new T.CapsuleGeometry(r,l,5,14),m);
const at=(o,x,y,z,p)=>{o.position.set(x,y,z);p&&p.add(o);return o};
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');f(x,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
const F="'Inter Display',Inter,sans-serif";
const shade=s=>s.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});
function lights(s,x,sp){const h=new T.HemisphereLight(0xcfe0ff,0x3a5a34,.9);s.add(h);const d=new T.DirectionalLight(0xfff0d8,2.6);d.position.set(x+6,13,9);d.target.position.set(x,0,0);s.add(d,d.target);
 d.castShadow=true;d.shadow.mapSize.set(1024,1024);const c=d.shadow.camera;c.left=c.bottom=-sp;c.right=c.top=sp;c.far=40;d.shadow.bias=-.0006;d.shadow.normalBias=.03;d.shadow.radius=4;s.environment=env;s.environmentIntensity=.45}
// ---------- STUDIO + GUS ----------
const S1=new T.Scene();S1.background=new T.Color(0x20123c);lights(S1,0,6);
{const l=new T.PointLight(0xff3fa4,60);l.position.set(-5,4,-1);S1.add(l);const m=new T.PointLight(0x28c8ff,60);m.position.set(5,4,-1);S1.add(m);
const fl=new T.Mesh(new T.PlaneGeometry(40,20),mat(0x3a2358,.4));fl.rotation.x=-PI/2;S1.add(fl);
const wall=new T.Mesh(new T.PlaneGeometry(26,11),new T.MeshStandardMaterial({roughness:.8,map:cv(1024,440,(x,w,h)=>{x.fillStyle='#3b2168';x.fillRect(0,0,w,h);for(let i=0;i<32;i++){x.fillStyle=i%2?'#472a7c':'#3b2168';x.fillRect(i*32,0,32,h)}})}));at(wall,0,5,-4,S1);
const sign=(t,c,x,y,w,h,ry)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({transparent:true,toneMapped:false,map:cv(768,Mx.round(768*h/w),(g,W,H)=>{g.font=`900 italic ${H*.62}px ${F}`;g.textAlign='center';g.textBaseline='middle';g.shadowColor=c;g.shadowBlur=26;g.strokeStyle=c;g.lineWidth=7;for(let i=0;i<3;i++)g.strokeText(t,W/2,H/2,W*.9);g.shadowBlur=0;g.fillStyle='#fff';g.fillText(t,W/2,H/2,W*.9)})}));at(m,x,y,-3.6,S1);m.rotation.z=ry};
sign("GUS'S LOCKS",'#ff3fa4',-3.6,4.7,4.4,1.1,.05);sign('0-16 THIS WEEK','#28c8ff',3.7,4.7,4.2,.95,-.05);
for(let i=0;i<3;i++){const tv=box(2.1,1.3,.12,mat(0x111118));at(tv,-4.3+(i==1?8.4:i*4.2-(i?0:0)),3,-3.7,i==2?null:S1)}
}
const gus=new T.Group();S1.add(gus);const skin=mat(0x8a6a5c,.6),skin2=mat(0xc9a592,.6),blz=new T.MeshStandardMaterial({roughness:.8,map:cv(256,256,x=>{x.fillStyle='#e0a01c';x.fillRect(0,0,256,256);x.globalAlpha=.45;x.fillStyle='#0f7a70';for(let i=0;i<4;i++){x.fillRect(i*64,0,20,256);x.fillRect(0,i*64,256,20)}x.globalAlpha=.7;x.fillStyle='#d8362a';for(let i=0;i<4;i++){x.fillRect(i*64+40,0,4,256);x.fillRect(0,i*64+40,256,4)}})});blz.map.wrapS=blz.map.wrapT=T.RepeatWrapping;blz.map.repeat.set(3,2);
const body=sph(1.25,blz,36);body.scale.set(1.12,1.15,.92);at(body,0,1.35,0,gus);
const shirt=sph(1.02,mat(0xf4f0ff),30);shirt.scale.set(.52,1.05,.5);at(shirt,0,1.55,.72,gus);
const tie=new T.Group();at(tie,0,2.12,1.2,gus);{const m=mat(0xff2f8e,.35);const a=sph(.13,m);tie.add(a);const b=new T.Mesh(new T.ConeGeometry(.24,.95,4),m);b.scale.z=.3;b.rotation.y=PI/4*0;at(b,0,-.5,.1,tie)}
const head=new T.Group();at(head,0,2.55,.1,gus);
const sk=sph(.88,skin,36);sk.scale.set(1.05,1,.95);at(sk,0,.55,0,head);
const mz=[-1,1].map(s=>{const m=sph(.44,skin2,28);m.scale.set(1.08,.82,.85);return at(m,s*.33,.33,.68,head)});
at(sph(.2,mat(0x33211f,.25)),0,.66,.98,head).scale.set(1.25,.8,.8);
const mouth=at(sph(.3,mat(0x4a0d18,.4),24),0,-.02,.66,head),tong=at(sph(.17,mat(0xe8566a,.4)),0,-.1,.8,head),jaw=at(sph(.42,skin,24),0,-.16,.42,head);
[-1,1].forEach(s=>{const t=new T.Mesh(new T.ConeGeometry(.105,.82,16),mat(s>0?0xffc62a:0xfff6e2,s>0?.2:.35,s>0?.9:0));t.rotation.x=PI-.08;t.rotation.z=s*.1;at(t,s*.33,-.28,.9,head);
 for(let i=0;i<7;i++){const w=cyl(.012,.006,.42,mat(0x2a1a16),6);w.rotation.z=s*(1.25+(i%3)*.22);w.rotation.y=-s*.4;at(w,s*(.62+(i%2)*.06),.42-i*.055,.95-(i%2)*.06,head)}});
const eyes=[-1,1].map(s=>{const g=at(new T.Group(),s*.36,.93,.62,head);g.add(sph(.2,mat(0xffffff,.15)));at(sph(.09,mat(0x10151c,.1)),-s*.03,0,.145,g);at(sph(.026,new T.MeshBasicMaterial({color:0xffffff})),.03,.05,.225,g);const lid=new T.Mesh(new T.SphereGeometry(.212,20,12,0,PI*2,0,PI/2),skin);g.add(lid);const br=cap(.055,.28,mat(0x3a2420));br.rotation.z=PI/2;at(br,0,.3,.06,g);return{g,lid,br,s}});
{const v=new T.Mesh(new T.CylinderGeometry(.99,1.05,.09,40,1,false,-PI/2,PI),new T.MeshStandardMaterial({color:0x18c46a,transparent:true,opacity:.82,roughness:.15}));v.scale.z=1.35;v.rotation.x=.13;at(v,0,1.24,.08,head);const b=new T.Mesh(new T.TorusGeometry(.8,.075,10,40),mat(0x0c6f3e));b.rotation.x=PI/2;at(b,0,1.24,0,head)}
const arms=[-1,1].map(s=>{const g=at(new T.Group(),s*1.18,2.05,.15,gus);const a=cap(.27,.75,blz);at(a,0,-.45,0,g);const f=at(new T.Group(),0,-.92,0,g);const b=cap(.23,.5,blz);at(b,0,-.35,0,f);const h=sph(.27,skin);h.scale.set(1.1,1.3,.55);at(h,0,-.86,0,f);const c=cyl(.25,.25,.1,mat(0xffffff));at(c,0,-.64,0,f);return{g,f,s}});
const desk=box(6.4,1.1,1.5,mat(0x7c3f1e,.4),.12);at(desk,0,.55,2,S1);at(box(6.8,.14,1.8,mat(0xffc22e,.3,.3)),0,1.14,2,S1);
{const n=new T.Mesh(new T.PlaneGeometry(3,.7),new T.MeshStandardMaterial({roughness:.5,map:cv(768,180,(x,w,h)=>{x.fillStyle='#ff2f8e';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font=`900 92px ${F}`;x.textAlign='center';x.textBaseline='middle';x.fillText('GUS TUSKERTON',w/2,h/2+4,w*.92)})}));at(n,0,.55,2.77,S1);
for(let i=0;i<26;i++){const s=box(.34,.015,.5,mat([0xffffff,0xfff3b8,0xffc9dc][i%3],.8),.005);s.rotation.y=rnd(i)*3;at(s,(i%2?1:-1)*(1.7+rnd(i+50)*.9),1.23+i*.012,2+rnd(i+90)*.6-.3,S1)}
const mug=cyl(.2,.17,.42,mat(0x28c8ff,.3));at(mug,-1.15,1.42,2.35,S1)}
shade(S1);S1.traverse(o=>{if(o.material&&o.material.transparent)o.castShadow=false});
const bills=[...Array(36)].map((_,i)=>{const b=box(.42,.02,.2,mat(0x5fc07a,.8),.005);S1.add(b);b.visible=false;return b});
function poseGus(t,m,seg,shot){const lau=seg.laugh&&t>=seg.laugh[0]-.05&&t<seg.laugh[1];const tl=t*2*PI;
 gus.position.y=lau?.07*Mx.abs(sin(tl*3.1)):.02*sin(tl*.7);body.scale.y=1.15+(lau?.05*sin(tl*6.2):.012*sin(tl*.7));
 head.rotation.set(lau?-.28+.07*sin(tl*6.2):-.05*m+.05*sin(t*2.3),.16*sin(t*1.3)+.05*sin(t*3.7),.07*sin(t*1.9)+(lau?.06*sin(tl*3.1):0));
 const o=cl(m*1.05);mouth.scale.set(1.05-.2*o,.18+.95*o,.7);mouth.position.y=.03-.13*o;jaw.position.y=-.1-.24*o;tong.position.y=-.02-.24*o;tong.scale.setScalar(.35+.65*o);
 mz.forEach((q,i)=>q.position.y=.33+.045*o);
 const bl=(t%2.7)<.12||lau;eyes.forEach((e,i)=>{e.lid.rotation.x=bl?1.35:(-.45);e.br.position.y=.3+.09*o+(shot%2&&i?.09:0);e.br.rotation.z=PI/2+e.s*(lau?-.3:.18)});
 arms.forEach((a,i)=>{const k=sin(t*(2.6+i*.5)+i*2+shot);a.g.rotation.set(-.75-.3*k-(lau?.3:0),0,a.s*(.35+.12*k));a.f.rotation.set(-1.15-.45*sin(t*3.3+i*1.7)-(lau?.2*sin(tl*3.1):0),0,-a.s*.15)});
 tie.rotation.z=.12*sin(t*3)+(lau?.2*sin(tl*3):0);
 const money=seg.id=='outro'||seg.id=='intro'||seg.id=='CHI'&&shot;bills.forEach((b,i)=>{b.visible=!!money;if(money){const T0=t-seg.start+rnd(i)*4;b.position.set((rnd(i+7)-.5)*9+.4*sin(t*2+i),6-((T0*1.9+rnd(i+3)*6)%6),(rnd(i+20)-.5)*3+.3);b.rotation.set(t*2+i,t*1.4+i*2,i)}})}
// ---------- STADIUM ----------
const S2=new T.Scene();S2.background=cv(16,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0c1440');g.addColorStop(.55,'#3a3f92');g.addColorStop(1,'#e58a6a');x.fillStyle=g;x.fillRect(0,0,w,h)});lights(S2,0,9);
{const tx=cv(1024,512,(x,w,h)=>{for(let i=0;i<16;i++){x.fillStyle=i%2?'#3fa04a':'#358f41';x.fillRect(i*64,0,64,h)}x.fillStyle='#fff';for(let i=1;i<16;i+=2){x.fillRect(i*64-3,0,6,h)}for(let i=0;i<64;i++){x.fillRect(i*16,190,4,14);x.fillRect(i*16,310,4,14)}});
const f=new T.Mesh(new T.PlaneGeometry(56,28),new T.MeshStandardMaterial({map:tx,roughness:.95}));f.rotation.x=-PI/2;f.receiveShadow=true;S2.add(f);
const N=1300,im=new T.InstancedMesh(new T.SphereGeometry(.3,8,6),mat(0xffffff,.8),N);S2.add(im);const st=mat(0x5a607c,.9);
for(let r=0;r<10;r++)at(box(70,.8,1.3,st),0,.9+r*.75,-14-r*1.15,S2);at(box(70,1.3,.3,mat(0x2a2f6e)),0,.65,-13,S2);S2.crowd=im;
const c=new T.Color();for(let i=0;i<N;i++){c.setHSL(rnd(i),.6,.35+.35*rnd(i+5));im.setColorAt(i,c)}
[-15,15].forEach(X=>{at(cyl(.2,.3,15,st),X,7,-27,S2);const p=at(box(5,2.4,.3,mat(0x222438)),X,15,-26.6,S2);for(let i=0;i<8;i++)at(sph(.42,new T.MeshBasicMaterial({color:0xfff6cf,toneMapped:false}),12),(i%4-1.5)*1.15,(i>3?.55:-.55),.25,p)})}
const post=new T.Group();{const m=mat(0xffd21f,.35);at(cyl(.13,.13,2.4,m),0,1.2,0,post);const b=cyl(.1,.1,4,m);b.rotation.z=PI/2;at(b,0,2.4,0,post);[-2,2].forEach(x=>at(cyl(.08,.08,4,m),x,4.4,0,post))}at(post,0,0,-9,S2);
function player(){const g=new T.Group(),in_=new T.Group();g.add(in_);const jm=mat(0xffffff,.6),hm=mat(0xffffff,.18,.1),pm=mat(0xf2f2f2,.7),tm=mat(0xffffff,.4),sk=mat(0xc98d62,.6);
 const tor=box(1.05,.95,.68,jm,.2);at(tor,0,1.2,0,in_);const pad=box(1.45,.42,.8,jm,.19);at(pad,0,1.6,0,in_);at(box(.98,.12,.7,tm,.04),0,.76,0,in_);
 const h=at(new T.Group(),0,2.28,.02,in_);const he=sph(.6,hm,30);he.scale.set(.98,1,1.08);h.add(he);const st=new T.Mesh(new T.TorusGeometry(.605,.06,8,40,PI*1.05),tm);st.rotation.y=PI/2;st.rotation.x=0;st.scale.set(1.08,1,1.6);h.add(st);
 const fc=sph(.46,sk,24);fc.scale.set(1,.88,.7);at(fc,0,-.08,.36,h);const ey=[-1,1].map(s=>{const e=at(sph(.105,mat(0xffffff,.2),14),s*.17,.03,.63,h);at(sph(.052,mat(0x111111,.1),10),0,0,.075,e);return e});const mo=at(sph(.09,mat(0x3a0a10)),0,-.21,.66,h);
 for(let i=0;i<3;i++){const b=new T.Mesh(new T.TorusGeometry(.47,.03,6,24,PI*.95),tm);b.rotation.x=PI/2;b.rotation.z=PI*.025;b.scale.y=.75;at(b,0,-.13-i*.12,.38,h)}
 const nm=new T.MeshStandardMaterial({transparent:true,roughness:.7});at(new T.Mesh(new T.PlaneGeometry(.92,.5),nm),0,1.3,.352,in_);
 const ar=[-1,1].map(s=>{const a=at(new T.Group(),s*.72,1.6,0,in_);at(cap(.17,.32,jm),0,-.22,0,a);at(cap(.14,.3,sk),0,-.6,0,a);at(sph(.19,mat(0xffffff),14),0,-.92,0,a);return a});
 const lg=[-1,1].map(s=>{const a=at(new T.Group(),s*.27,.75,0,in_);at(cap(.22,.3,pm),0,-.24,0,a);const sh=box(.34,.24,.56,mat(0x181818,.4),.1);at(sh,0,-.62,.09,a);return a});
 shade(g);S2.add(g);return{g,in_,jm,hm,tm,nm,h,ar,lg,ey,mo}}
const P=[0,1,2,3].map(player),ref=player();
ref.jm.map=cv(256,64,x=>{for(let i=0;i<16;i++){x.fillStyle=i%2?'#111':'#fff';x.fillRect(i*16,0,16,64)}});ref.jm.needsUpdate=true;ref.hm.color.set(0x16161a);ref.tm.color.set(0xffffff);
const ball=new T.Group();{const b=sph(.3,mat(0x8a4420,.5));b.scale.set(1,.68,.68);ball.add(b);[-1,1].forEach(s=>{const r=new T.Mesh(new T.TorusGeometry(.155,.025,6,20),mat(0xffffff));r.rotation.y=PI/2;at(r,s*.185,0,0,ball)});at(box(.2,.03,.05,mat(0xffffff),.01),0,.2,0,ball);ball.scale.setScalar(1.35);shade(ball);S2.add(ball)}
const pool=(n,f)=>[...Array(n)].map((_,i)=>{const o=f(i);shade(o);S2.add(o);return o});
const loaf=pool(14,i=>{const g=new T.Group();const a=cap(.24,.6,mat(0xd18a3c,.7));a.rotation.z=PI/2;g.add(a);for(let k=-1;k<2;k++){const s=box(.07,.05,.3,mat(0xffe0a8),.02);s.rotation.y=.5;at(s,k*.24,.225,0,g)}return g});
const coal=pool(26,i=>new T.Mesh(new T.IcosahedronGeometry(.2+.16*rnd(i),0),new T.MeshStandardMaterial({color:0x1b1b22,roughness:.35,flatShading:true})));
const balls=pool(12,()=>ball.clone());const flag=pool(1,()=>{const g=new T.Group();g.add(box(.6,.05,.5,mat(0xffe21a,.7),.02));at(sph(.12,mat(0xffc400)),0,-.05,0,g);return g})[0];
const brick=pool(1,()=>new T.Mesh(new T.BoxGeometry(.7,4,5),new T.MeshStandardMaterial({roughness:.9,map:cv(256,256,x=>{x.fillStyle='#d8c8b8';x.fillRect(0,0,256,256);x.fillStyle='#b0412e';for(let r=0;r<8;r++)for(let c=-1;c<5;c++)x.fillRect(c*64+(r%2)*32+3,r*32+3,58,26)})})))[0];
const tumble=pool(1,()=>{const g=new T.Group();for(let i=0;i<16;i++){const t=new T.Mesh(new T.TorusGeometry(.5+.1*rnd(i),.025,5,20),mat(0xb08a4a,.9));t.rotation.set(rnd(i)*6,rnd(i+9)*6,0);g.add(t)}return g})[0];
const chain=pool(1,()=>{const t=new T.Mesh(new T.TorusKnotGeometry(.3,.1,40,8),mat(0xffc62a,.2,1));return t})[0];
const pillow=pool(1,()=>box(1.2,.4,.8,mat(0xffffff,.9),.18))[0];
const drops=new T.InstancedMesh(new T.BoxGeometry(.03,.5,.03),new T.MeshBasicMaterial({color:0xaed4ff,transparent:true,opacity:.6}),350);S2.add(drops);
const flakes=new T.InstancedMesh(new T.SphereGeometry(.055,6,5),new T.MeshBasicMaterial({color:0xffffff}),350);S2.add(flakes);
const D=new T.Object3D();
let cur='';function dress(id){if(cur===id)return;cur=id;const g=G[id];P.forEach((p,i)=>{const o=i%2*4;p.jm.color.set(g[o+1]);p.hm.color.set(g[o+1]);p.tm.color.set(g[o+2]);const n=['16','8','26','44'][i];p.nm.map=cv(256,140,(x,w,h)=>{x.font=`900 130px ${F}`;x.textAlign='center';x.textBaseline='middle';x.lineWidth=14;x.strokeStyle='#'+new T.Color(g[o+2]).getHexString();x.strokeText(n,w/2,h/2+4);x.fillStyle=i%2==1&&['NYJ'].includes(id)?'#fff':'#fff';if(g[o+2]==0xffffff){x.strokeStyle='#222';x.strokeText(n,w/2,h/2+4)}x.fillText(n,w/2,h/2+4)});p.nm.needsUpdate=true})}
const set=(p,o)=>{p.g.visible=true;p.g.position.set(o.x||0,o.y||0,o.z||0);p.g.rotation.set(0,o.ry||0,0);p.in_.rotation.set(o.rx||0,0,o.rz||0);p.in_.scale.set(1/Mx.sqrt(o.sq||1),o.sq||1,1/Mx.sqrt(o.sq||1));
 const r=o.run==null?null:o.run;p.lg.forEach((l,i)=>l.rotation.x=r==null?0:(i?1:-1)*sin(r)*.95);const a=o.arm;p.ar.forEach((q,i)=>{q.rotation.set(a?a[i]:(r==null?0:(i?-1:1)*sin(r)*.9),0,(i?1:-1)*(o.out==null?.18:o.out))});p.h.rotation.set(o.hx||0,o.hy||0,o.hz||0);p.ey.forEach(e=>e.scale.y=o.shut?.15:1);p.mo.scale.setScalar(o.mo||1)};
const spin=(t)=>{ball.rotation.set(t*18,0,.3)};
const dance=(t,x,z=0,ry=0)=>({x,z,ry:ry+.35*sin(t*7),y:.32*Mx.abs(sin(t*7)),arm:[-2.7+.5*sin(t*14),-2.7-.5*sin(t*14)],out:.35,rz:.14*sin(t*7),mo:2});
const down=(x,z=0,o={})=>({x,z,y:.42,rx:-PI/2,arm:[-.2,.2],out:1.1,shut:1,...o});
const arc=(a,b,h,u)=>[lp(a[0],b[0],u),lp(a[1],b[1],u)+h*4*u*(1-u),lp(a[2],b[2],u)];
const rain=(arr,t,f)=>arr.forEach((o,i)=>{o.visible=true;f(o,i)});
// each gag: u secs in, c=caption starts (relative), e=end, cam -> [pos,look]
const gags={
HOU(u,c,e){const k=ss(c[1]-1.6,c[1]+.2,u);const got=k>=1;const x=lp(-4,1.4,ss(0,c[1]+.2,u));set(P[0],got?dance(u,1.4,.6):{x,z:.6,ry:PI/2,run:u*15,arm:k>.6?[-2.8,-2.8]:null});set(P[1],got?down(-1.6,1.1,{y:.3}):{x:x-1.7,z:.2,ry:PI/2,run:u*15+1,rx:.25*k});
 ball.position.set(...arc([-9,3,0],[1.5,got?3.6+.32*Mx.abs(sin(u*7)):3.3,.8],2.4,k));spin(u);const q=u-c[3];if(q>-.1){rain(coal,u,(o,i)=>{const T0=q-rnd(i)*.7;o.position.set(-1.6+(rnd(i+3)-.5)*2.6,Mx.max(.25+.3*rnd(i+8),7-9*T0*T0*(T0>0?1:0)),1.1+(rnd(i+5)-.5)*1.7);o.rotation.set(i,i*2+Mx.min(1,T0)*3,0)})}return[[-.5+u*.12,3.2,10],[-.2,1.7,0]]},
CHI(u,c,e){const k=ss(c[1]-.2,c[1]+1.1,u),no=u>c[1]+1.15;set(P[1],no?{x:-2+0,z:0,arm:[-2.5,-2.5],out:-.3,hx:.35,rx:.1,mo:2}:{x:-2.6,z:0,ry:.8,arm:[0,-2.6+2*k]});set(P[0],no?dance(u,1.7,.3):{x:1.3,z:.3,ry:-.5,y:1.0*Mx.max(0,sin(PI*cl((u-c[1]-.55)/1.1))),arm:[-2.9,-2.9]});
 const p=no?arc([1.3,3.9,.5],[4.4,.3,3],1,cl((u-c[1]-1.15)/.7)):arc([-2.6,2.6,.4],[1.3,3.9,.5],1,k);ball.position.set(...p);spin(u);return[[.4-u*.1,2.8,9.2],[-.2,1.9,0]]},
BUF(u,c,e){const a=c[1]+.5,k=cl((u-a)/2.0),got=k>=1;set(P[0],{x:-6,z:0,ry:PI/2-.4,arm:[-.5,k>0?-.3:-2.9]});set(P[2],got?dance(u,4,.6):{x:lp(-3.5,4,ss(c[1]-1,a+2,u)),z:.6,ry:PI/2,run:u*16,arm:k>.75?[-2.9,-2.9]:null});set(P[1],got?down(1.9,.9,{y:.3}):{x:lp(-4.6,2.4,ss(c[1]-1,a+2,u)),z:-.2,ry:PI/2,run:u*16+2});
 ball.position.set(...(got?[4,3.7+.3*Mx.abs(sin(u*7)),.8]:arc([-6,3,0],[4,3.5,.7],4.2,k)));spin(u);const f=ss(a,a+1.9,u);return[[lp(-4.5,2.6,f),3+1.2*sin(PI*f),9.5+2*sin(PI*f)],[lp(-4.4,2.6,f),2+1.8*sin(PI*f),0]]},
SEA(u,c,e){const h=c[1],k=cl((u-h+.7)/.7),l=k>=1;set(P[1],l?down(-.6,.6,{mo:2}):{x:-.6,z:.6,ry:.3,arm:[-.4,-2.6]});set(P[0],l?{x:-.6,z:.75,y:1.05,rx:PI/2-.05,arm:[-2.4,-2.4],out:.9,hx:-.9}:{x:lp(4,-.4,k),z:.6,ry:-PI/2,y:2.4*sin(PI*k*.75),rx:.9*k,arm:[-2.6,-2.6]});if(l&&u>c[2]-.1)P[0].g.position.y=1.05;
 const f=cl((u-h-.35)/.9);set(ref,{x:3,z:.4,ry:-.7,arm:[u>h+.3?-2.9:0,u>h+.2?-2.6:0],mo:u>h?2.2:1});if(u>h+.35){flag.visible=true;flag.position.set(...arc([3,3.2,.6],[.9,.12,2],1.6,f));flag.rotation.set(f*9,f*6,0)}ball.position.set(-2.4-.6*cl(u-h),.35,1.9);return[[.7,3,9-ss(h,h+1.5,u)*1.2],[.7,1.6,0]]},
CIN(u,c,e){const br=ss(c[2]-.1,c[2]+.1,u);set(P[1],{x:-1.2,z:0,ry:.25*sin(u*6),run:u*12,arm:[-1.4+.3*sin(u*9),-1.4-.3*sin(u*9)],mo:2.2,hz:.15*sin(u*8)});set(P[0],{...dance(u*1.0,2.3,.5,-.4),arm:[-1.6,-1.6]});ball.visible=false;const bk=u>c[2]+.4;(bk?loaf:balls).forEach((o,i)=>{const p=((u*1.25+i/12)%1);o.visible=u>c[1]-.9;const s=i%3-1;o.position.set(...arc([-1.2,1.7,.5],[-1.2+(i%2?1:-1)*(1.4+2.2*rnd(i)),.3,2.4+rnd(i+4)],1.7,p));o.rotation.set(u*6+i,i,u*4)});return[[.3,2.9,9.2],[.4,1.8,0]]},
WAS(u,c,e){const s=ss(c[1]+.9,c[1]+1.3,u);set(P[1],s>.5?down(-1.5,1,{ry:-PI/2,rx:-PI/2+.0,y:.42+.05*sin(u*5)}):{x:-1.5,z:1,arm:[-2.6*ss(c[1]-1,c[1],u),-2.6*ss(c[1]-1,c[1],u)],hz:.3*s});P[1].g.rotation.y=s>.5?PI/2:0;pillow.visible=s>.5;pillow.position.set(-3.75,.22,1);const k=ss(0,e,u);set(P[0],{x:lp(-3.5,4.2,k),z:-.9,ry:PI/2-.3,run:u*13,arm:[-1,null]});P[0].ar[1].rotation.x=-1.2;ball.position.set(P[0].g.position.x+.5,1.6,-.3);ball.rotation.set(0,.6,0);return[[-.4,2.9,9],[-.4,1.5,0]]},
TB(u,c,e){brick.visible=true;brick.position.set(1.4,2,-.4);const w=(a)=>{const q=cl((u-a+.6)/.6);return q};const a=c[1]+.4,b=c[2]+.3;const q=u<a?lp(-5,.35,w(a)):u<b-.6?lp(.35,-2.2,ss(a,a+.7,u)):u<b?lp(-2.2,.35,w(b)):.35-1.2*ss(b,b+.3,u);const fl=u>b;set(P[1],fl?down(-1.2,.2,{ry:PI/2,y:.42}):{x:q,z:.2,ry:PI/2,run:u*15,rx:.35});if(fl)P[1].g.rotation.y=PI/2;const hit=Mx.max(0,1-Mx.abs(u-a-.07)*6)+Mx.max(0,1-Mx.abs(u-b-.07)*6);brick.rotation.z=-.09*hit;set(P[0],{...dance(u,3.2,.4,-.3)});set(P[2],{...dance(u+.3,4.9,-.3,-.3)});ball.position.set(fl?-2.2:q+.8,fl?.3:1.5,1.1);return[[.6,3.1,9.8],[.6,1.8,0]]},
CAR(u,c,e){const a=c[1]-.7;const th=(u-a)/.62;const n=Mx.floor(th),k=cl(th-n);set(P[1],{x:-3.2,z:.3,ry:1.0,arm:[-.4,th>0?-2.8+2.4*Mx.min(1,k*2):-2.8],shut:0,mo:1.6});const catchers=[0,2];catchers.forEach((i,j)=>set(P[i],{x:1.6+j*1.9,z:.5-j*.9,ry:-.8,y:.3*Mx.abs(sin(u*8+j)),arm:[-2.2,-2.2],out:-.1,mo:2}));ball.position.set(...arc([-3,3,.5],[(n%2?3.3:1.4),2.7,.9],.9,th<0?0:n>5?1:k));spin(u);for(let i=0;i<Mx.min(4,n);i++){balls[i].visible=true;balls[i].position.set(1.1+i*.75,.3,2.5);balls[i].rotation.set(0,.3,0)}return[[0,2.9,9.2],[.1,1.7,0]]},
BAL(u,c,e){const k=cl((u-c[1]-1.9)/1.4);post.position.set(3.2,0,-6);const kk=u>c[1]+1.9;set(P[0],k>=1?dance(u,-1.4,1):{x:lp(-4,-1.6,ss(c[1]+.6,c[1]+1.8,u)),z:1.4,ry:2.6-0,run:u<c[1]+1.8&&u>c[1]+.6?u*15:null});if(kk&&k<1)P[0].lg[1].rotation.x=-1.5;set(P[1],{x:2,z:1.2,ry:-.3,arm:k>=1?[-2.5,-2.5]:[-2.9,-2.9],out:k>=1?-.3:.1,hx:k>=1?.4:0,y:kk&&k<.5?.5*sin(PI*k*2):0,sq:1});ball.position.set(...arc([-1.1,.35,.9],[3.2,4.4,-7],2.2,k));ball.visible=k<1;spin(k?u:0);
 const s=u<c[1]+1;set(P[2],{x:-3.6,z:-1,ry:.4,run:null,arm:s?[-2.4,-2.4]:[0,0],mo:s?2:1});return[[-.6,2.6,9.6],[.2,2.2,0]]},
LAC(u,c,e){const y=ss(c[1]-.6,c[1]+1.6,u);const a=u>c[2]-.1;set(P[1],a?{x:0,z:.8,arm:[-2.95,-2.95],out:.5,mo:2,hy:.4*sin(u*9)}:{x:lp(-5,0,y),z:.8,ry:PI/2*(1-ss(.9,1,y)),run:y<1?u*17:null,arm:[-1.2,0]});ball.position.set(P[1].g.position.x+(a?1.4:.5),a?.3:1.7,1.8);[P[0],P[2]].forEach((p,i)=>{const s=i?1:-1;set(p,a?{x:s*1.9,z:.5,ry:-s*1.2,arm:[-1.6,-1.6],out:-.1,mo:1.8}:{x:3+i*1.6,z:-1.2,ry:-.4,y:.2*Mx.abs(sin(u*7+i)),arm:[-2.6,-2.6]})});set(ref,{x:-4.2,z:-.6,ry:.6,arm:[0,a?-1.5:0]});return[[0,2.7,9],[0,1.8,0]]},
NO(u,c,e){set(P[1],{x:0,z:.2,arm:[-1.4+.5*sin(u*10),-1.4-.5*sin(u*10)],out:.6,mo:1.8,hy:.5*sin(u*5)});[P[0],P[2]].forEach((p,i)=>set(p,{x:(i?1:-1)*3,z:.9,ry:-(i?1:-1)*1.0,y:.28*Mx.abs(sin(u*8+i)),arm:[-1.9,-1.9],mo:2}));ball.visible=false;balls.forEach((o,i)=>{const p=(u*1.3+i/12)%1,s=i%2?1:-1;o.visible=u>c[1]-1;o.position.set(...arc([s*.5,1.6,.7],[s*2.7,1.9,1.3],1.3,p));o.rotation.set(u*10+i,0,.3)});return[[0,3,8.8],[0,1.7,0]]},
NYJ(u,c,e){const sq=.32;set(P[1],{x:0,z:1,sq:u>.35?sq:lp(1,sq,cl(u/.35)),mo:.6,arm:[0,0],out:.9,shut:1});const by=3.05*sq;const b=Mx.abs(sin(u*6));set(P[0],{...dance(u,0,1),y:by+.55*b});set(P[2],dance(u+.2,-2.9,0,.3));set(P[3],{...down(3,.4,{y:.35})});if(u>.35)P[1].in_.scale.y*=1-.25*(1-b);ball.position.set(-1.7,.3,2.4);return[[0,2.9+.2*sin(u),9],[0,1.9,0]]},
LV(u,c,e){set(P[0],{x:-1.7,z:.2,ry:.35,hz:.25,shut:(u%1.6)<.8});set(P[1],{x:1.7,z:.2,ry:-.35,hz:-.25,hx:.25,shut:(u%1.8)<1});const k=u/e;tumble.visible=true;tumble.position.set(lp(-6,6,k),.6+.35*Mx.abs(sin(u*6)),2);tumble.rotation.z=-u*7;ball.position.set(0,.3,.9);return[[0,2.5,8.5],[0,1.5,0]]},
KC(u,c,e){const a=c[1],b=a+(c[2]-a)*.42;set(P[1],{x:2.6,z:.6,ry:-.5,arm:u<a+.9?[-1.6+.3*sin(u*16),-1.6-.3*sin(u*16)]:[-2.4,-2.4],out:u<a+.9?.6:-.3,mo:2,hx:u>b?.25:0});set(P[0],u<b?{x:-2.8,z:.6,ry:.5}:dance(u,-2.8,.6,.3));const f=cl((u-a-.6)/.6);const away=ss(b-.1,b+.25,u);set(ref,{x:0,z:.1,ry:lp(.7,.2,away),arm:u>a+.5&&u<b?[0,-2.7]:[0,0],out:.25,hy:lp(0,.9,away),mo:away?.7:2,hz:.12*sin(u*4)*away});if(u>a+.55){flag.visible=true;flag.position.set(...arc([.8,3,.4],[2.4,.12,2.5],1.3,f));flag.rotation.set(f*9,f*7,0)}ball.visible=false;return[[0,2.7,8.6],[0,1.8,0]]},
JAX(u,c,e){const k=ss(c[1]-1.3,c[1]-.1,u);set(P[0],u>c[1]-.1?dance(u,2.3,.2,-.2):{x:2.3,z:.2,ry:-.6,arm:[-2.6,-2.6]});set(P[1],u>c[1]-.1?{x:-1.6,z:.7,arm:u<c[2]-.05?[-.1,-2.9]:[-.1,0],hx:u<c[2]?-.2:.5,rx:u<c[2]?0:.18,mo:u<c[2]?2:.6}:{x:-1.6,z:.7,ry:.8,arm:[0,-2.8+2.4*k]});ball.position.set(...arc([-1.4,3,.8],[2.3,3.4,.6],1.2,k));if(k>=1)ball.position.y=3.5+.3*Mx.abs(sin(u*7));spin(u);chain.visible=u>c[1]-.1;chain.position.set(2.3,1.75+.32*Mx.abs(sin(u*7)),.75);return[[.2,2.7,8.8],[.2,1.9,0]]},
DET(u,c,e){const k=cl((u-c[1]+.2)/1.9);const m=k>=1;[1,3].forEach((i,j)=>set(P[i],m?down(-1.7+j*3.7,1.4,{y:.3}):{x:-1.1+j*2,z:.9,arm:[-2.95,-2.95],y:.9*Mx.max(0,sin(PI*cl((k-.72)/.5)))}));[0,2].forEach((i,j)=>set(P[i],m?dance(u+j*.2,-1.2+j*2.6,-.7):{x:-.2+j*1.9,z:-.2,arm:[-2.95,-2.95],y:.95*Mx.max(0,sin(PI*cl((k-.7)/.5)))}));const p=m?arc([.4,4,1],[.2,.32,3],.6,cl((u-c[1]-1.7)/.55)):arc([-9,3,3],[.4,4,1],4,k);ball.position.set(...p);spin(m?0:u);return[[.2,2.9+1.2*sin(PI*k),9.6],[.1,2.1+1.6*sin(PI*k),0]]}};
const cam=new T.PerspectiveCamera(42,W/H,.1,120),pip=new T.PerspectiveCamera(30,1,.1,60);
const out=document.createElement('canvas');out.width=W;out.height=H;const X=out.getContext('2d');document.body.append(out);
const hx=c=>'#'+new T.Color(c).getHexString();
const rr=(x,y,w,h,r)=>{X.beginPath();X.roundRect(x,y,w,h,r)};
const txt=(s,x,y,sz,col,{al='center',st=0,sc='#120a24',it='',mw}={})=>{X.font=`900 ${it} ${sz}px ${F}`;X.textAlign=al;X.textBaseline='middle';X.lineJoin='round';if(st){X.lineWidth=st;X.strokeStyle=sc;X.strokeText(s,x,y,mw)}X.fillStyle=col;X.fillText(s,x,y,mw)};
const NUM=[['minus three and a half','-3½'],['plus three and a half','+3½'],['plus three','+3'],['forty-six seconds','46 seconds'],['seven points','7 points'],['forty-six yard','46-yard'],['a minute ten','1:10'],['five turnovers','5 turnovers'],['ten nothing','10-0'],['four picks','4 picks'],['fourteen point','14-point'],['a hundred eighty yards','180 yards'],['nineteen ninety-six','1996'],['Week Sixteen','Week 16'],['all sixteen','all 16']];
const STAMP={HOU:[3,'BAD BEAT!'],BUF:[2,'BAD BEAT!'],BAL:[2,'BAD BEAT!'],CHI:[2,'COVERED!'],SEA:[1,'FLAG!'],NYJ:[1,'SHUTOUT!'],KC:[2,'"RIGGED!"'],DET:[1,'NO GOOD!']};
window.draw=async f=>{const t=f/FPS,seg=M.segs.findLast(s=>t>=s.start)||M.segs[0],u=t-seg.start,m=M.mouth[f]||0,idx=M.segs.indexOf(seg),game=G[seg.id];
 const c=seg.caps.map(a=>a[0]-seg.start),e=seg.end-seg.start,last=c.length-1;const full=!game||(u>=c[last]-.04&&!['LV','WAS','TB','NO','HOU','CAR'].includes(seg.id))||(seg.laugh&&t>seg.laugh[0]-.1);
 poseGus(t,m,seg,full?1:0);R.setScissorTest(false);R.setViewport(0,0,W,H);R.clear();
 if(full){const v=game?u-c[last]:u,k=game?.9:1;cam.fov=38;const side=idx%3-1;cam.position.set(side*1.6+(game?0:.6*sin(u*.5)),2.7,(game?7.9:9.6)-ss(0,3,v)*.9);cam.lookAt(0,2.25,.3);cam.updateProjectionMatrix();R.render(S1,cam)}
 else{dress(seg.id);[...P,ref].forEach(p=>p.g.visible=false);[...loaf,...coal,...balls,flag,brick,tumble,chain,pillow].forEach(o=>o.visible=false);ball.visible=true;ball.rotation.set(0,.4,0);post.position.set(0,0,-9);
  const [p,l]=gags[seg.id](u,c,e);cam.fov=42;cam.position.set(...p);cam.lookAt(...l);cam.updateProjectionMatrix();
  for(let i=0;i<1300;i++){const r=i%10;D.position.set((rnd(i+1)-.5)*62,1.65+r*.75+.22*Mx.abs(sin(t*(5+3*rnd(i))+i)),-14-r*1.15);D.scale.setScalar(1);D.updateMatrix();S2.crowd.setMatrixAt(i,D.matrix)}S2.crowd.instanceMatrix.needsUpdate=true;
  drops.visible=seg.id=='HOU';flakes.visible=['CHI','BUF'].includes(seg.id);const w=drops.visible?drops:flakes;if(w.visible){for(let i=0;i<350;i++){const v=drops.visible?16:1.6;D.position.set((rnd(i)-.5)*20+(drops.visible?0:.4*sin(t+i)),9-((t*v+rnd(i+2)*9)%9),rnd(i+4)*11-5);D.updateMatrix();w.setMatrixAt(i,D.matrix)}w.instanceMatrix.needsUpdate=true}
  R.render(S2,cam);
  const s=210;R.setViewport(W-s-28,H-s-28,s,s);R.setScissor(W-s-28,H-s-28,s,s);R.setScissorTest(true);R.clear();pip.position.set(-.5,3.1,8.4);pip.lookAt(0,2.75,.3);R.render(S1,pip);R.setScissorTest(false)}
 X.drawImage(R.domElement,0,0,W,H);
 if(!full){X.lineWidth=8;X.strokeStyle='#ffc22e';rr(W-238,28,210,210,18);X.stroke()}
 if(game){const b=back(u/.35),y=H-112+(1-b)*150;const pw=470;X.save();X.shadowColor='#0008';X.shadowBlur=18;
  [[W/2-pw-6,0],[W/2+6,4]].forEach(([x,o])=>{X.fillStyle=hx(game[o+1]);rr(x,y,pw,84,14);X.fill()});X.restore();
  [[W/2-pw-6,0,1],[W/2+6,4,-1]].forEach(([x,o,s])=>{X.fillStyle=hx(game[o+2]);X.fillRect(x+16,y+76,pw-32,5);const sx=s>0?x+pw-62:x+62;X.fillStyle='#120a24';rr(sx-50,y+10,100,60,10);X.fill();const pop=1+.5*Mx.max(0,1-Mx.abs(u-(o?1.1:.5))*5);txt(String(u>(o?1.05:.45)?game[o+3]:'–'),sx,y+42,50*pop,o?'#cfc8e0':'#ffd84a');txt(game[o],s>0?x+26:x+pw-26,y+41,44,'#fff',{al:s>0?'left':'right',st:6,mw:320})});
  X.fillStyle='#120a24';rr(28,28,236,52,12);X.fill();txt(`GAME ${idx} OF 16`,146,55,27,'#ffc22e')}
 else if(seg.id=='intro'&&u<3.2){const b=back((u-.1)/.4);X.save();X.translate(W/2,98);X.scale(b,b);X.rotate(-.03);txt('WEEK 16: WHO ROBBED ME?',0,0,76,'#ffd84a',{st:18,it:'italic'});X.restore()}
 const ci=seg.caps.findLastIndex(a=>t>=a[0]-.03);const cp=seg.caps[ci],lau=seg.laugh&&t>=seg.laugh[0];let s=lau?'BWAH-HAH-HAH!':cp&&(ci>0||!game)&&t<cp[1]+.25?cp[2]:'';NUM.forEach(([a,b])=>s=s.replace(a,b));
 if(s)txt(s,W/2,game?H-158:H-70,46,lau?'#ffd84a':'#fff',{st:12,mw:W-80});
 const q=STAMP[seg.id];if(q&&u>c[q[0]]+.35&&!lau){const v=cl((u-c[q[0]]-.35)/.18),z=lp(2.6,1,v);X.save();X.globalAlpha=v;X.translate(full?1010:300,190);X.rotate(-.14);X.scale(z,z);X.font=`900 72px ${F}`;const w=X.measureText(q[1]).width+50;X.fillStyle=q[1]=='COVERED!'?'#12a05a':'#e0203a';rr(-w/2,-54,w,108,14);X.fill();X.lineWidth=7;X.strokeStyle='#fff';X.stroke();txt(q[1],0,4,72,'#fff');X.restore()}
 if(u<.14&&idx){X.fillStyle=`rgba(255,255,255,${.75*(1-u/.14)})`;X.fillRect(0,0,W,H)}
 if(f>M.n-14){X.fillStyle=`rgba(0,0,0,${(f-M.n+14)/13})`;X.fillRect(0,0,W,H)}
 return out.toDataURL('image/jpeg',.94)};
await document.fonts.ready;window.ready=1;