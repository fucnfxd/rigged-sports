s=open('scene0.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:60],s.count(a)); s=s.replace(a,b)
i=s.index('// ---------- STUDIO + GUS'); j=s.index('// ---------- STADIUM'); s=s[:i]+open('studio.js').read()+s[j:]
r("const W=1280,H=720,FPS=24","const W=720,H=1280,PR=1.5,FH=690,FPS=24"); r("R.setSize(W,H);","R.setPixelRatio(PR);R.setSize(W,H);")
# --- new / changed plays
def gag(name,body):
    global s
    a=s.index('\n'+name+'(u,c,e){')+1; b=s.index('\n',a); s=s[:a]+body+s[b:]
a=s.index('\nBUF(u,c,e){')+1; s=s[:a]+"""BUF(u,c,e){if(u<c[2]-.05)return this.BUF1(u,c,e);const q=u-c[2],fm=q>1.9;set(P[1],{x:.2,z:.9,y:-.28,ry:.45,rx:.35,arm:fm?[-2.2,-2.2]:[-.7,-.9],hx:-.1,mo:1.6});P[1].lg[0].rotation.x=-1.5;P[1].lg[1].rotation.x=1.35;set(P[0],{x:-1.7,z:.7,ry:PI/2,rx:.35,arm:[-1.6,-1.6],y:.1*Mx.abs(sin(u*9))});set(ref,{x:2.7,z:-.3,ry:2.6,arm:[-.6,-1.9],hy:.4*sin(u*3)});kn.visible=true;kn.position.set(.5,.30,1.35);kn.scale.setScalar(1+.15*sin(u*13));kn.lookAt(.3,2.4,8);const f=cl((q-1.9)/.7);ball.position.set(...(fm?arc([.4,1.5,1.7],[-3,.3,2.6],1.4,f):[.5,1.2,1.75]));if(fm)spin(u);const z=ss(0,.7,q);return[[lp(.3,.6,z),lp(2.8,1.7,z),lp(9,7.0,z)],[.5,lp(1.7,.95,z),.4]]},
"""+s[a:].replace('BUF(u,c,e)','BUF1(u,c,e)',1)
gag('LAC',"LAC(u,c,e){const h=c[1]+.7,k=cl((u-h)/1.1);post.position.set(1.6,0,-6);const m=u>h+1.0;set(P[1],{x:u<h?lp(-3.6,-1.1,ss(c[1]-.5,h,u)):-1.1,z:1.3,ry:2.6,run:u<h&&u>c[1]-.5?u*15:null,arm:m?[-2.5,-2.5]:null,out:m?-.3:.2});if(u>h&&!m)P[1].lg[1].rotation.x=-1.5;set(P[0],m?dance(u,2.6,.9,-.2):{x:2.4,z:.6,ry:-.4,arm:[-2.8,-2.8],y:u>h?.5*sin(PI*cl((u-h)*2)):0});set(P[2],m?dance(u+.3,3.9,-.4,-.2):{x:3.8,z:-.3,ry:-.4});ball.position.set(...arc([-.8,.35,1],[-4.6,5.2,-8],2,k));spin(u>h?u:0);return[[-.3,2.7,9.8],[-.1,2.3,0]]},")
a=s.index('\nKC(u,c,e){')+1; s=s[:a]+"""KC(u,c,e){if(u>=c[2]-.05){const r_=this.KC1(u,[c[0],c[2],c[3]],e),b=c[2]+(c[3]-c[2])*.42;if(u>b){set(P[0],{x:-2.8,z:.6,ry:.3,arm:[-.3,-1.7+.5*sin(u*8)],mo:2});chick.visible=true;const p=((u-b)%.8)/.8;chick.position.set(-2.1,2.0+1.7*4*p*(1-p)*.8,1.5);chick.rotation.set(-p*PI*2,.4,0)}return r_}
 const q=u-c[1];set(P[1],{x:1.7,z:.7,ry:-.3,arm:[-2.5+.3*sin(u*18),-2.5-.3*sin(u*18)],out:.2,mo:2.2,hx:.2});set(P[3],{x:3.1,z:-.5,ry:-.3,arm:[-2.4,-2.4],out:-.3,mo:2});set(P[0],{...dance(u,-2.9,.5,.3)});set(ref,{x:-.6,z:.2,ry:.7,arm:[-1.2-1.5*Mx.max(0,sin(u*22)),-1.2-1.5*Mx.max(0,-sin(u*22))],mo:1.8});flags.forEach((f,i)=>{const t0=.25+i*.17,k=cl((q-t0)/.45);f.visible=q>t0;f.position.set(...arc([-.2,2.8,.7],[1.0+(rnd(i)*2.6),.1+.05*i,1.5+rnd(i+3)*1.7],1.5,k));f.rotation.set(k*8+(k==1?i:0)*0,k*5+i,0)});ball.visible=false;return[[0,2.8,9],[.1,1.8,0]]},
"""+s[a:].replace('KC(u,c,e)','KC1(u,c,e)',1)
a=s.index('\nDET(u,c,e){')+1; s=s[:a]+"""DET(u,c,e){if(u<c[2]-.05)return this.DET1(u,c,e);const q=u-c[2],p=sin(u*12);set(P[1],{x:1.0+.12*p,z:.9,ry:PI/2-.55,run:u*17,rx:.3,arm:[-1.8,-2.6],mo:2.2});set(P[0],{x:-1.25+.1*p,z:.8,ry:PI/2-.35,rx:-.28,arm:[-1.5,-1.5],out:-.05,mo:1.5});pull.visible=true;pull.material.color.copy(P[1].jm.color);pull.position.set(.05+.1*p,1.42,1.05);pull.rotation.set(0,0,PI/2+.05*p);pull.scale.set(.85-.12*p,1.75+.15*p,.45);set(ref,{x:3.5,z:-.9,ry:-.5,hx:-.3,hy:.7*sin(u*2.2),arm:[-.1,-.1]});const f=q%1.3/1.3;ball.position.set(...arc([-3,5,2],[3.4,3.0,1.4],1.2,f));spin(u);return[[.2,2.5,7.6],[.2,1.65,0]]},
"""+s[a:].replace('DET(u,c,e)','DET1(u,c,e)',1)
r("const drops=","""const kn=new T.Mesh(new T.TorusGeometry(.46,.06,10,40),new T.MeshBasicMaterial({color:0xffe21a,toneMapped:false,depthTest:false}));kn.renderOrder=9;S2.add(kn);
const flags=pool(11,()=>flag.clone());const pull=pool(1,()=>cyl(.16,.5,1,mat(0xffffff,.8),18))[0];
const chick=pool(1,()=>{const g=new T.Group(),w=mat(0xffd83a,.8),o=mat(0xff7a1a,.5);const b=sph(.42,w);b.scale.set(1,.95,1.15);g.add(b);at(sph(.28,w),0,.45,.25,g);const k=new T.Mesh(new T.ConeGeometry(.1,.24,8),o);k.rotation.x=PI/2;at(k,0,.43,.6,g);[-1,1].forEach(s=>{at(sph(.05,mat(0x111111)),s*.12,.54,.47,g);const q=sph(.24,w);q.scale.set(.3,.7,1.1);q.rotation.z=s*.9;at(q,s*.5,.08,0,g);at(cyl(.025,.025,.3,o),s*.14,-.5,0,g)});return g})[0];
const drops=""")
i=s.index('const cam=new T.PerspectiveCamera(42'); s=s[:i]+open('render.js').read(); open('scene.js','w').write(s)
