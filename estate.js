/* Live 3D estate for the first screen. Cars arrive, and each visited plot turns yellow. */
(()=>{
const stage=document.getElementById('stage'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!stage)return;
const phone=innerWidth<760,T=THREE;
let R;try{R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:!!window.ESTATE_SHOT,powerPreference:'high-performance'})}catch(e){return}
R.setPixelRatio(Math.min(devicePixelRatio||1,phone?1.5:1.75));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene(),cam=new T.PerspectiveCamera(28,1.2,10,220);
S.add(new T.HemisphereLight(0xeaf6ff,0xd08a66,1.75));
const sun=new T.DirectionalLight(0xfff0d8,2.5);sun.position.set(-26,40,20);sun.castShadow=true;sun.shadow.mapSize.set(phone?1024:2048,phone?1024:2048);
Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:5,far:110});sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;S.add(sun);
const mat=o=>new T.MeshLambertMaterial(o),B=new T.BoxGeometry(1,1,1).translate(0,.5,0),
 HIP=new T.ConeGeometry(.7071,1,4,1).rotateY(Math.PI/4).translate(0,.5,0).toNonIndexed(),BALL=new T.IcosahedronGeometry(1,1),LEAF=new T.ConeGeometry(.5,1,4).translate(0,.5,0);
HIP.computeVertexNormals();
const list={box:[],hip:[],ball:[],leaf:[]},M=new T.Matrix4,Q=new T.Quaternion,U=new T.Euler,P=new T.Vector3,Z=new T.Vector3;
const put=(k,x,y,z,a,b,c,col,ry=0,rx=0,rz=0)=>list[k].push([x,y,z,a,b,c,col,rx,ry,rz]);
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
/* ground */
const slab=(w,d,h,y,c,r=1.6)=>{const s=new T.Shape,x=-w/2,z=-d/2;s.moveTo(x+r,z);s.lineTo(x+w-r,z);s.quadraticCurveTo(x+w,z,x+w,z+r);s.lineTo(x+w,z+d-r);s.quadraticCurveTo(x+w,z+d,x+w-r,z+d);s.lineTo(x+r,z+d);s.quadraticCurveTo(x,z+d,x,z+d-r);s.lineTo(x,z+r);s.quadraticCurveTo(x,z,x+r,z);
const m=new T.Mesh(new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:8}).rotateX(-Math.PI/2),mat({color:c}));m.position.y=y;m.receiveShadow=true;S.add(m)};
slab(42,34,.5,-.5,0xe09a76);slab(42,34,1.5,-2,0xa63a1e);slab(40.6,32.6,1.1,-3.1,0x7a2612);
put('box',0,-.5,20.5,4.4,.5,8,0xe09a76);put('box',0,-1.6,20.5,4.4,1.1,7.8,0xa63a1e);
/* road markings */
for(let z=-13;z<24;z+=2.2)put('box',0,.01,z,.12,.02,1.1,0xffffff);
for(const z of[-7,7])for(let x=-17;x<18;x+=2.2)if(Math.abs(x)>2.4)put('box',x,.01,z,1.1,.02,.12,0xffffff);
/* perimeter wall and gate */
const wall=(x,z,w,d)=>{put('box',x,0,z,w,1.05,d,0xfffaf5);put('box',x,1.05,z,w+.12,.14,d+.12,0xa63a1e)};
wall(0,-16.4,41,.35);wall(-20.4,0,.35,32.8);wall(20.4,0,.35,32.8);wall(-11.6,16.4,17.6,.35);wall(11.6,16.4,17.6,.35);
for(const x of[-2.7,2.7]){put('box',x,0,16.4,.9,3,.9,0xfffaf5);put('box',x,3,16.4,1.1,.2,1.1,0xa63a1e)}
put('box',0,3.2,16.4,6.6,.75,.55,0xa63a1e);put('box',0,3.95,16.4,6.8,.16,.75,0xffc93c);
put('box',4.6,0,14.9,1.7,1.5,1.5,0xfffaf5);put('hip',4.6,1.5,14.9,2.1,.8,1.9,0x5b7f95);
/* plants */
const tree=(x,z,s=1)=>{put('box',x,0,z,.2*s,1*s,.2*s,0x6b3a22);put('ball',x,1.55*s,z,.85*s,.8*s,.85*s,0x3f7d3a);put('ball',x+.35*s,2.05*s,z-.2*s,.55*s,.52*s,.55*s,0x5c9c48)};
const palm=(x,z,h=3)=>{put('box',x,0,z,.2,h,.2,0x8a5a38);for(let i=0;i<7;i++)put('leaf',x,h,z,.55,1.7,.14,i%2?0x3f7d3a:0x5c9c48,i/7*6.283,0,1.95)};
const win=0x2f5266;
const hip=(x,z,f,c)=>{put('box',x,.16,z,3.3,1.7,2.8,0xfffdf9);put('hip',x,1.86,z,4,1.45,3.5,c);put('box',x,.16,z+f*1.42,.6,1.15,.08,0x7a2612);for(const k of[-1.05,1.05])put('box',x+k,.85,z+f*1.42,.62,.6,.08,win);for(const k of[-.7,.7])for(const e of[-1,1])put('box',x+e*1.66,.85,z+k,.08,.6,.62,win)};
const mod=(x,z,f)=>{put('box',x,.16,z,3.5,1.45,3,0xfffdf9);put('box',x-.45,1.6,z-f*.15,2.5,1.4,2.6,0xf3e3d9);put('box',x-.45,3,z-f*.15,2.9,.16,3,0xa63a1e);put('box',x+1.2,1.6,z,1.1,.12,3.1,0xffffff);put('box',x-.45,2,z+f*1.17,1.7,.7,.08,win);put('box',x+.75,.55,z+f*1.52,1.3,.75,.08,win);put('box',x-.95,.16,z+f*1.52,.65,1.15,.08,0x7a2612);for(const e of[-1,1])put('box',x+e*1.77,.75,z,.08,.65,1.5,win)};
/* plots */
const X=[-15.5,-10,-4.5,4.5,10,15.5],ROW=[[-11,-7,1],[-3,-7,-1],[3,7,1],[11,7,-1]];
const HOUSE={'0,0':1,'0,1':2,'0,4':1,'0,5':2,'1,0':2,'1,5':1,'3,5':2,'2,0':1},GO=['3,2','2,3','1,2','3,4','0,3','2,1','1,4','3,0','2,5','0,2'],goal={};
ROW.forEach(([z,road,f],r)=>X.forEach((x,c)=>{const k=r+','+c;put('box',x,0,z,5.1,.09,5.8,0xffffff);
 const h=HOUSE[k],g=GO.includes(k);
 if(g){const m=new T.Mesh(B,mat({color:0x86b35a}));m.position.set(x,.02,z);m.scale.set(4.8,.12,5.5);m.receiveShadow=true;S.add(m);goal[k]={m,x,z,road,f}}
 else put('box',x,.02,z,4.8,.12,5.5,h?0xffc93c:[0x86b35a,0x7aa850,0x92bd66][(r+c)%3]);
 if(h==1)hip(x,z-f*.5,f,(r+c)%2?0x5b7f95:0xa63a1e);if(h==2)mod(x,z-f*.5,f);
 if(h){put('box',x,.14,z+f*1.9,1.1,.03,1.9,0xefe3da);tree(x-2,z+f*2,.62);tree(x+1.9,z+f*1.9,.55)}
 else if(!g){tree(x-1.2,z-1.2,.9);tree(x+1.3,z+.9,.75);tree(x+.3,z-1.9,.6)}
 else tree(x-1.9,z-f*2.1,.6)}));
for(const z of[-14.6,-10,-4,0,4,10])for(const x of[-1.85,1.85])palm(x,z,2.6+rnd()*.6);
for(const x of[-18.9,18.9])for(const z of[-11,-3,3,11])tree(x,z,.8);
for(const [k,geo]of[['box',B],['hip',HIP],['ball',BALL],['leaf',LEAF]]){const a=list[k],m=new T.InstancedMesh(geo,mat({color:0xffffff,flatShading:k!='box'}),a.length),c=new T.Color;
 a.forEach(([x,y,z,sx,sy,sz,col,rx,ry,rz],i)=>{m.setMatrixAt(i,M.compose(P.set(x,y,z),Q.setFromEuler(U.set(rx,ry,rz,'YXZ')),Z.set(sx,sy,sz)));m.setColorAt(i,c.set(col))});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;S.add(m)}
/* clouds */
const clouds=[[-25,7,-13,1.5],[21,9,-15,1.2],[23,2,13,1.1],[-27,1,12,1.25]].map(([x,y,z,s])=>{const g=new T.Group;[[0,0,0,2],[2,-.3,.3,1.5],[-2,-.35,.2,1.45],[.8,.8,-.3,1.4]].forEach(([a,b,c,r])=>{const m=new T.Mesh(BALL,mat({color:0xffffff,emissive:0xbfd6e2,emissiveIntensity:.35}));m.position.set(a,b,c);m.scale.set(r,r*.66,r);g.add(m)});g.position.set(x,y,z);g.scale.setScalar(s);g.userData.x=x;S.add(g);return g});
/* cars and flags */
const part=(g,x,y,z,a,b,c,col)=>{const m=new T.Mesh(B,mat({color:col}));m.position.set(x,y,z);m.scale.set(a,b,c);m.castShadow=true;g.add(m)};
const tri=new T.BufferGeometry;tri.setAttribute('position',new T.Float32BufferAttribute([0,0,0,0,1.25,0,1.9,.62,0],3));tri.computeVertexNormals();
const paint=[0xffffff,0x2b120b,0xa63a1e,0x4f7f9c,0xd9dde0,0xffffff,0x2b120b,0x4f7f9c,0xa63a1e,0xd9dde0];
const cars=GO.slice(0,5).map((k,i)=>{const p=goal[k],car=new T.Group,flag=new T.Group;
 part(car,0,.22,0,.98,.42,2.1,paint[i]);part(car,0,.62,-.12,.84,.4,1.15,0x2f4552);part(car,0,1,-.12,.8,.06,1,paint[i]);for(const a of[-.5,.5])for(const b of[-.65,.65])part(car,a,0,b,.16,.4,.42,0x1d1512);
 part(flag,0,0,0,.13,3.6,.13,0xffffff);const f=new T.Mesh(tri,mat({color:0xa63a1e,side:T.DoubleSide,emissive:0xa63a1e,emissiveIntensity:.35}));f.position.set(.06,2.3,0);f.castShadow=true;flag.add(f);flag.position.set(p.x-.3,.14,p.z-p.f*.6);S.add(car,flag);
 const side=p.x>0?1:-1,pts=[[.75,24],[.75,p.road+side*-.45],[p.x+1.2,p.road-side*-.45],[p.x+1.2,p.z+p.f*1.1]],seg=pts.slice(1).map((q,j)=>Math.hypot(q[0]-pts[j][0],q[1]-pts[j][1])),len=seg.reduce((a,b)=>a+b);
 return{car,flag,p,pts,seg,len,cloth:f,at:i*3.8,dur:2.2+len/13}});
const along=(o,d)=>{let j=0;while(j<o.seg.length-1&&d>o.seg[j]){d-=o.seg[j];j++}const a=o.pts[j],b=o.pts[j+1],u=Math.min(1,d/o.seg[j]);return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]};
const ease=u=>u<.5?2*u*u:1-(-2*u+2)**2/2,back=u=>{const c=1.9;return 1+(c+1)*(u-1)**3+c*(u-1)**2},clamp=u=>Math.max(0,Math.min(1,u));
const green=new T.Color(0x86b35a),yellow=new T.Color(0xffc93c),LOOP=30;
const num=document.getElementById('hud-n'),day=document.getElementById('hud-d'),ticks=[...document.querySelectorAll('#hud i')];let shown=-1;
const act=t=>{const q=t%LOOP,out=clamp((q-28.4)/1.2);let n=0;
 cars.forEach(o=>{const u=clamp((q-o.at)/o.dur),e=ease(u),d=e*o.len,[x,z]=along(o,d),[x2,z2]=along(o,Math.min(o.len,d+.7)),done=clamp((q-o.at-o.dur)/.7);
  o.car.position.set(x,.03,z);if(Math.hypot(x2-x,z2-z)>.05)o.car.rotation.y=Math.atan2(x2-x,z2-z);o.car.scale.setScalar(Math.max(.001,Math.min(clamp((q-o.at)/.4),1-out)));
  o.flag.scale.setScalar(Math.max(.001,done?back(done)*(1-out):0));o.cloth.rotation.y=Math.sin(t*2.4+o.at)*.35;o.p.m.material.color.copy(green).lerp(yellow,done*(1-out));if(done>0&&out<1)n++});
 if(n!==shown){shown=n;if(num){num.textContent=n;day.textContent=n?Math.round(n*1.4):1;ticks.forEach((e,i)=>e.classList.toggle('on',i<n))}}
 clouds.forEach((g,i)=>g.position.x=g.userData.x+Math.sin(t*.09+i*2)*2.6)};
let px=0,py=0,mx=0,my=0;if(!phone)addEventListener('pointermove',e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5},{passive:true});
const look=t=>{mx+=(px-mx)*.04;my+=(py-my)*.04;const a=.66+Math.sin((t-9)*.13)*.17+mx*.12,e=.6+my*.05,r=107;cam.position.set(Math.sin(a)*Math.cos(e)*r,Math.sin(e)*r,Math.cos(a)*Math.cos(e)*r);cam.lookAt(0,-.6,1.6)};
const size=()=>{const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
const draw=t=>{act(t);look(t);R.render(S,cam)};
stage.append(R.domElement);size();new ResizeObserver(()=>{size();draw(clock)}).observe(stage);
let clock=still?26:9,last=0,seen=true,slow=0,frames=0;window.estateDraw=draw;draw(clock);requestAnimationFrame(()=>stage.classList.add('ready'));
if(still||window.ESTATE_SHOT)return;
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(stage);
const tick=now=>{requestAnimationFrame(tick);if(!seen||document.hidden){last=now;return}const dt=now-last;if(phone&&dt<30)return;last=now;
 if(++frames<90&&frames>10&&dt>70&&++slow==25){R.setPixelRatio(1);R.shadowMap.type=T.BasicShadowMap;sun.shadow.mapSize.set(512,512);sun.shadow.map?.dispose();sun.shadow.map=null;size()}
 clock+=Math.min(dt,60)/1000;draw(clock)};requestAnimationFrame(tick);
})();
