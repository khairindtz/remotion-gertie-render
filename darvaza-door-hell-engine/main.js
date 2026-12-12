// Video 176 Darvaza Door to Hell — GAYA BARU claude-3d-animated-shorts
import * as THREE from 'three';
import { makeStickRig } from './stickrig.js';
import { makePost } from './post.js';
const Q=new URLSearchParams(location.search),WW=+(Q.get('w')||540),HH=+(Q.get('h')||960);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eio=x=>{x=clamp(x);return x<0.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const lerp=(a,b,k)=>a+(b-a)*k,V=(x,y,z)=>new THREE.Vector3(x,y,z),vl=(a,b,k)=>a.clone().lerp(b,k);
{const f=new FontFace('Anton','url(./film/Anton.ttf)');await f.load();document.fonts.add(f)}
const getJ=async u=>(await fetch(u)).json();
let WORDS=await getJ('./film/words.json'),LINES=await getJ('./film/lines.json');
const FL=LINES.map(l=>({start:l.start,end:l.end,text:l.text,words:[]}));
for(const w of WORDS){let i=FL.findIndex(l=>w.start>=l.start-0.06&&w.start<l.end+0.06);if(i<0)i=FL.length-1;FL[i].words.push({w:w.w,t:w.start,e:w.end})}
const L=i=>FL[i].start,DUR=FL[FL.length-1].end+0.25;
const SPEAKER=['hero','dou','hero','narr','dou','hero','narr','dou','hero','narr','dou','hero','narr','dou','hero','narr','dou','hero','narr','dou','hero','narr'];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#4a5c84');scene.fog=new THREE.Fog('#4a4258',26,75);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,300);
scene.add(new THREE.HemisphereLight('#c4d2ee','#7a5a36',1.15));
const sun=new THREE.DirectionalLight('#ffb36b',2.9);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.02;scene.add(sun,sun.target);
const SUNDIR=V(-0.55,0.8,0.45).normalize();
const warm=new THREE.PointLight('#ff8a3a',38,24,1.5);warm.position.set(0,1.2,-5.2);scene.add(warm);const moonL=new THREE.PointLight('#bcd2ff',18,30,1.6);moonL.position.set(-6,7,4);scene.add(moonL);
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH}),U=post.grade.uniforms;
renderer.toneMappingExposure=1.3;U.uSat.value=1.2;U.uCon.value=1.22;U.uWarm.value=0.07;U.uVig.value=0.55;U.uTeal.value=0.05;
post.bloomPass.threshold=0.95;post.bloomPass.strength=0.25;
// faces
const IK='#17141a',EX=82;
const lidEyes=g=>{for(const sd of[-1,1]){g.save();g.beginPath();g.rect(sd*EX-60,-78,120,120);g.clip();g.fillStyle=IK;g.beginPath();g.ellipse(sd*EX+3,-70,27,32,0,0,7);g.fill();g.restore();g.strokeStyle=IK;g.lineWidth=14;g.beginPath();g.moveTo(sd*EX-36,-78);g.quadraticCurveTo(sd*EX,-84,sd*EX+38,-76);g.stroke()}};
const ringEyes=g=>{for(const sd of[-1,1]){g.fillStyle='#fff';g.strokeStyle=IK;g.lineWidth=20;g.beginPath();g.ellipse(sd*EX,-6,68,82,0,0,7);g.fill();g.stroke();g.fillStyle=IK;g.beginPath();g.arc(sd*EX,0,20,0,7);g.fill()}};
const brows=(g,tilt=0,y=-100)=>{g.strokeStyle=IK;g.lineWidth=32;g.lineCap='round';for(const sd of[-1,1]){g.beginPath();g.moveTo(sd*110,y+tilt*30);g.quadraticCurveTo(sd*180,y-14,sd*250,y-tilt*30);g.stroke()}};
const mFrown=g=>{g.strokeStyle=IK;g.lineWidth=15;g.beginPath();g.moveTo(-22,100);g.quadraticCurveTo(2,84,26,102);g.stroke()};
const mOpen=(g,w=52,h=62,y=195)=>{g.fillStyle='#5c1212';g.strokeStyle=IK;g.lineWidth=14;g.beginPath();g.ellipse(0,y,w*0.75,h*0.55,0,0,7);g.fill();g.stroke()};
const mO=g=>{g.strokeStyle=IK;g.lineWidth=24;g.beginPath();g.ellipse(0,225,26,32,0,0,7);g.stroke()};
const mSmile=g=>{g.strokeStyle=IK;g.lineWidth=26;g.beginPath();g.moveTo(-70,190);g.quadraticCurveTo(0,250,70,190);g.stroke()};
const FACES={calm:g=>{lidEyes(g);mFrown(g)},talk:g=>{lidEyes(g);brows(g,0.05,-92);mOpen(g)},wide:g=>{ringEyes(g);brows(g,-0.5,-150);mO(g)},shout:g=>{lidEyes(g);brows(g,0.7,-92);mOpen(g,80,95,180)},smug:g=>{lidEyes(g);brows(g,0.2,-86);g.strokeStyle=IK;g.lineWidth=26;g.beginPath();g.moveTo(-55,205);g.quadraticCurveTo(10,240,75,180);g.stroke()},grin:g=>{lidEyes(g);brows(g,-0.2,-120);mSmile(g)},sleep:g=>{g.strokeStyle=IK;g.lineWidth=18;g.lineCap='round';for(const sd of[-1,1]){g.beginPath();g.moveTo(sd*EX-38,-60);g.quadraticCurveTo(sd*EX,-42,sd*EX+38,-60);g.stroke()}mFrown(g)}};
const big=f=>g=>{g.translate(0,-24);g.scale(1.42,1.22);f(g)};const FT={};for(const k in FACES)FT[k]=SR.faceTex(big(FACES[k]),false,true);
const face=(c,m)=>{c.faceMesh.material.map=FT[m]||FT.calm};

// cast gaya baru TANPA Tommy/Raka
const base={headCol:'#ffffff',headR:0.3,bodyW:0.82,headInk:0.004,headInkClean:true,capBack:true,inkPx:4.5,headLift:0.78,headFwd:0.55,flatHead:true,bodyInk:0.02,headShape:'rround',roundBottom:true,limbK:0.6,head:'ball',face:()=>{},rick:true,shoe:'#111',sole:'#111',armCol:'#3a2418',legCol:'#2b2230',shoeCol:'#17110d',flatCloth:true,noodle:true,mitten:true};
const hero=SR.build({...base,jacket:'#cbb27e',jacket2:'#6e3a1e',style:'tunic',details:['tie','vestBtn','hanky','belt'],tieCol:'#8e2f1c',beltCol:'#3a2416',pattern:['vest','#7a3a22'],hat:'beret',hatCol:'#8a6a38'});
const dou=SR.build({...base,jacket:'#159a8c',jacket2:'#0d6e63',style:'tunic',details:['buttons','belt'],btn:'#083f39',beltCol:'#3a2416',pattern:['stripes','#e8f4f0'],hat:'cap',hatCol:'#e43a2a'});
const guide=SR.build({...base,jacket:'#e8a33a',jacket2:'#b87a24',style:'tunic',details:['collar','buttons','belt'],btn:'#6a4a10',beltCol:'#3a2416',pattern:['hstripes','#8a5a1c'],hat:'cap',hatCol:'#6b7a4a'});
const CROWDDEF=[['#e5483a','#b02e24'],['#9a6ad6','#6e46a6'],['#3f8de0','#2a65a8'],['#6cc04a','#4a9431']];
const crowd=CROWDDEF.map(([a,b],i)=>SR.build({...base,jacket:a,jacket2:b,style:'tunic',details:['buttons'],pattern:[['dots','#fff'],['plaid','#4a2a7a'],['pinstripe','#bcd8f7'],['zigzag','#e0a60f']][i],hat:i%2?'beret':'cap',hatCol:['#333','#8e1b22','#2a65a8','#333'][i]}));
const ALL=[hero,dou,guide,...crowd];ALL.forEach((c,i)=>{c.root.scale.setScalar(0.8);c.phase=i*0.37;c.root.rotation.order='YXZ';face(c,'calm')});
const blobs=ALL.map(c=>{const b=new THREE.Mesh(new THREE.CircleGeometry(0.48,24),new THREE.MeshBasicMaterial({color:'#140b06',transparent:true,opacity:0.36,depthWrite:false}));b.rotation.x=-Math.PI/2;b.position.y=0.02;b.renderOrder=2;scene.add(b);return b});
const Lw=(c,x,y,z)=>{c.root.updateMatrixWorld(true);return c.root.localToWorld(V(x,y,z))};
const dirW=(c,x,y,z)=>V(x,y,z).applyQuaternion(c.root.quaternion).normalize();
const arm=(c,s,target,hint)=>SR.limb(c,s+'Arm',s+'ForeArm',s+'Hand',target,hint||dirW(c,(s==='Left'?1:-1)*0.7,-0.6,-0.3));
function place(c,x,z,ry=0,y=0){c.root.visible=true;c.root.rotation.set(0,ry,0);c.root.position.set(x,y,z);c.root.updateMatrixWorld(true)}
function idle(c,t){SR.clipAt(c,'idle',t+c.phase*3);const f=dirW(c,0,0,1);SR.rotWorld(c.bone('LeftArm'),f,0.5);SR.rotWorld(c.bone('RightArm'),f,-0.5);SR.rotWorld(c.bone('LeftForeArm'),f,-0.3);SR.rotWorld(c.bone('RightForeArm'),f,0.3)}
function pointAt(c,P,s='Right'){const sh=SR.wp(c.bone(s+'Arm'));arm(c,s,sh.clone().add(P.clone().sub(sh).normalize().multiplyScalar(0.62)),dirW(c,s==='Left'?1:-1,-0.3,0))}
function wave(c,t){const s=Math.sin(t*9);arm(c,'Right',Lw(c,-0.55+0.12*s,2.0,0.12),dirW(c,-1,-0.2,-0.3));arm(c,'Left',Lw(c,0.55-0.12*s,2.0,0.12),dirW(c,1,-0.2,-0.3))}
function holdBoth(c,P){arm(c,'Left',P.clone().add(V(0.27,0,0)),dirW(c,1,-0.5,0));arm(c,'Right',P.clone().add(V(-0.27,0,0)),dirW(c,-1,-0.5,0))}
const headC=c=>c.head.getWorldPosition(new THREE.Vector3());
function canvasTex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
let seed=17;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const texSand=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#c8a06a';g.fillRect(0,0,w,h);for(let i=0;i<5200;i++){g.fillStyle=['#b98f56','#dcb87e','#a87e4c','#e8cc96'][i%4];g.fillRect(rnd()*w,rnd()*h,4,3)}for(let i=0;i<40;i++){g.strokeStyle='rgba(120,88,50,.35)';g.beginPath();g.moveTo(0,rnd()*h);g.bezierCurveTo(w*0.3,rnd()*h,w*0.7,rnd()*h,w,rnd()*h);g.stroke()}},8,8);
const texRock=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#8a4a28';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=42){g.fillStyle=['#9a5630','#7a3e20','#a86438','#6e3418'][(y/42)%4];g.fillRect(0,y,w,40);for(let i=0;i<90;i++){g.fillStyle=['#5c2c14','#c07844','#e09a58'][i%3];g.fillRect(rnd()*w,y+rnd()*38,10+rnd()*26,5)}}for(let i=0;i<260;i++){g.fillStyle=i%3?'#ffb84a':'#ff7a22';g.globalAlpha=0.5+rnd()*0.5;g.beginPath();g.arc(rnd()*w,h*0.45+rnd()*h*0.55,2+rnd()*6,0,7);g.fill()}g.globalAlpha=1},6,2);
const texFloor=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#3a1e10';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=['#ff8a2a','#ffc44a','#e85a16','#5c3018'][i%4];g.globalAlpha=0.35+rnd()*0.65;g.beginPath();g.arc(rnd()*w,rnd()*h,2+rnd()*9,0,7);g.fill()}g.globalAlpha=1},3,3);
const mat=(c,r=0.85,m=0,map=null)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,map});
const M={sand:mat('#a37f4f',1,0,texSand),rock:new THREE.MeshStandardMaterial({color:'#b07a4e',map:texRock,roughness:0.95,side:THREE.DoubleSide,emissive:'#7a2c08',emissiveIntensity:0.13,emissiveMap:texRock}),cfloor:new THREE.MeshStandardMaterial({color:'#7a4a2c',map:texFloor,roughness:0.9,emissive:'#a83e08',emissiveIntensity:0.3,emissiveMap:texFloor}),wood:mat('#6e4a2c',0.85),wood2:mat('#8a6238',0.85),dark:mat('#2c2118',0.9),metal:mat('#b4bcc2',0.35,0.8),steel:mat('#5c646c',0.4,0.8),cream:mat('#f2e6cc',0.85),red:mat('#b03a2a',0.8),green:mat('#4a6a38',0.95),dry:mat('#a8894e',1)};
const glass=new THREE.MeshPhysicalMaterial({color:'#cfe4e2',roughness:0.06,metalness:0,transparent:true,opacity:0.2,side:THREE.DoubleSide,depthWrite:false});
function mesh(geo,material,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
const box=(w,h,d,material,x,y,z,parent)=>mesh(new THREE.BoxGeometry(w,h,d),material,x,y,z,parent);
const cyl=(r1,r2,h,material,x,y,z,parent,seg=20)=>mesh(new THREE.CylinderGeometry(r1,r2,h,seg),material,x,y,z,parent);
const sph=(r,material,x,y,z,parent)=>mesh(new THREE.SphereGeometry(r,22,16),material,x,y,z,parent);
function boardSign(text,x,y,z,ry=0,scale=1,sub='',col='#8e2f1c'){const tex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#f6ead2';g.fillRect(0,0,w,h);g.strokeStyle='#7a4c26';g.lineWidth=18;g.strokeRect(9,9,w-18,h-18);g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';let fs=88;g.font=`${fs}px Anton`;while(g.measureText(text).width>w-46&&fs>28){fs-=6;g.font=`${fs}px Anton`}g.fillText(text,w/2,sub?h/2-36:h/2);if(sub){g.fillStyle='#3a2e26';g.font='42px Anton';g.fillText(sub,w/2,h/2+60)}});
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;scene.add(g);mesh(new THREE.PlaneGeometry(2.0*scale,1.0*scale),new THREE.MeshStandardMaterial({map:tex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,g);box(2.1*scale,1.1*scale,0.07,M.wood,0,0,-0.05,g);
 cyl(0.06,0.07,1.6,M.wood,-0.7*scale,-1.15,0,g,10);cyl(0.06,0.07,1.6,M.wood,0.7*scale,-1.15,0,g,10);return g}
// ---------- DESERT + CRATER ikut ref ----------
const flames=[];let fireLevel=1,gasOn=false;const gasBubbles=[];
{const gnd=mesh(new THREE.PlaneGeometry(70,55),M.sand,0,0,-8);gnd.rotation.x=-Math.PI/2;gnd.castShadow=false;
 // dunes
 for(const [x,z,s] of [[-14,-20,9],[10,-22,11],[0,-27,13],[-20,-10,7],[19,-12,8]]){const d=sph(s,mat('#7d5f38',1),x,-s*0.72,z);d.scale.y=0.32;d.castShadow=false}
 // stars + moon
 const starGeo=new THREE.BufferGeometry();const sp=[];for(let i=0;i<420;i++)sp.push((rnd()-0.5)*90,9+rnd()*26,-34-rnd()*10);
 starGeo.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
 scene.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:'#dfe8ff',size:0.07})));
 const moon=sph(1.15,new THREE.MeshBasicMaterial({color:'#f2ead2'}),-11,10.5,-30);moon.castShadow=false;
 // crater bowl: rim y0.15, floor y-2.5, centre z-6.2
 const wall=mesh(new THREE.CylinderGeometry(5.6,2.5,2.75,56,1,true),M.rock,0,-1.18,-6.2);wall.castShadow=false;
 const rim=mesh(new THREE.TorusGeometry(5.6,0.34,12,56),mat('#a37f4f',1,0,texSand),0,0.12,-6.2);rim.rotation.x=Math.PI/2;rim.scale.set(1,1,0.55);
 const fl=mesh(new THREE.CircleGeometry(2.65,44),M.cfloor,0,-2.52,-6.2);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
 // rocks around rim + floor
 for(let i=0;i<70;i++){const a=rnd()*Math.PI*2,r=5.7+rnd()*1.5;const rz=Math.sin(a)*r-6.2;if(rz>-1.8)continue;const rk=mesh(new THREE.DodecahedronGeometry(0.1+rnd()*0.2),mat(i%2?'#8a6238':'#6e4a2c',0.95),Math.cos(a)*r,0.08,rz);rk.rotation.set(rnd()*3,rnd()*3,rnd()*3)}
 for(let i=0;i<46;i++){const a=rnd()*Math.PI*2,r=rnd()*2.2;const rk=mesh(new THREE.DodecahedronGeometry(0.16+rnd()*0.3),mat('#4a2814',0.95),Math.cos(a)*r,-2.35+rnd()*0.2,Math.sin(a)*r-6.2);rk.rotation.set(rnd()*3,rnd()*3,rnd()*3)}
 // flames many small (ref: api kecil di lantai+dinding bawah)
 const fMats=['#ff6a08','#ff9a1e','#ffd24a'].map(c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:0.82,blending:THREE.AdditiveBlending,depthWrite:false}));
 for(let i=0;i<110;i++){const a=rnd()*Math.PI*2,r=Math.pow(rnd(),0.6)*3.6;const x=Math.cos(a)*r,z=Math.sin(a)*r-6.2;
  const y=r<2.5?-2.45:-2.45+(r-2.5)*1.15;const h=0.75+rnd()*1.3,w=0.13+rnd()*0.17;
  const f=mesh(new THREE.ConeGeometry(w,h,9),fMats[i%3],x,y+h/2,z);f.castShadow=false;f.rotation.z=(rnd()-0.5)*0.4;f.userData.w=1;flames.push(f);
  const core=mesh(new THREE.ConeGeometry(w*0.5,h*0.62,8),fMats[2],x,y+h*0.3,z);core.castShadow=false;core.userData.w=1;flames.push(core)}
 // dry shrubs + pebbles foreground (dunia padat)
 for(let i=0;i<34;i++){const x=(rnd()-0.5)*22,z=2.5-rnd()*13;if(Math.hypot(x,z+6.2)<6.6)continue;
  for(let k=0;k<5;k++){const br=cyl(0.015,0.03,0.55,M.dry,x+(rnd()-0.5)*0.3,0.24,z+(rnd()-0.5)*0.3,scene,6);br.rotation.z=(rnd()-0.5)*0.9;br.rotation.x=(rnd()-0.5)*0.9}}
 for(let i=0;i<90;i++){const x=(rnd()-0.5)*24,z=3-rnd()*15;if(Math.hypot(x,z+6.2)<6.4)continue;const p=sph(0.05+rnd()*0.1,mat('#a87e4c',1),x,0.04,z);p.scale.y=0.55}
 // gas bubbles (metana)
 for(let i=0;i<16;i++){const b=sph(0.16+rnd()*0.22,new THREE.MeshStandardMaterial({color:'#9fe8a8',transparent:true,opacity:0,roughness:0.2}), (rnd()-0.5)*4.4,-1,-6.2+(rnd()-0.5)*4.4);b.castShadow=false;gasBubbles.push(b)}
 boardSign('DARVAZA',-4.9,1.85,0.6,0.5,0.95,'KARAKUM DESERT');
 boardSign('DOOR TO HELL',5.1,1.85,-1.2,-0.55,0.95,'EST. 1971?','#b03a2a');
}
// yurt camp left
function yurt(x,z,ry,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;g.scale.setScalar(s);scene.add(g);
 cyl(1.55,1.6,1.25,M.cream,0,0.63,0,g,28);
 const roof=cyl(0.28,1.72,0.95,mat('#e8dcc0',0.9),0,1.72,0,g,28);
 const ring=mesh(new THREE.TorusGeometry(0.3,0.07,8,20),M.red,0,2.2,0,g);ring.rotation.x=Math.PI/2;
 for(const yy of [0.35,0.95,1.28]){const band=mesh(new THREE.TorusGeometry(1.62,0.045,8,36),M.red,0,yy,0,g);band.rotation.x=Math.PI/2}
 box(0.72,1.05,0.1,M.wood,0,0.55,1.58,g);box(0.6,0.9,0.06,mat('#c8542e',0.85),0,0.55,1.65,g);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const rope=cyl(0.02,0.02,2.1,M.red,Math.cos(a)*0.95,1.55,Math.sin(a)*0.95,g,6);rope.rotation.z=Math.cos(a)*0.72;rope.rotation.x=-Math.sin(a)*0.72}
 return g}
yurt(-6.4,-3.4,0.6,1.05);yurt(-8.6,-6.2,0.9,0.85);yurt(7.6,-5.4,-0.7,0.9);
// drill rig right background (menara lattice+pipa+kabin+roda)
const rig=new THREE.Group();rig.position.set(6.6,0,-8.6);rig.rotation.y=-0.5;scene.add(rig);
{box(3.2,0.35,1.7,M.steel,0,0.55,0,rig);
 for(const dx of [-1.25,1.25])for(const dz of [-0.6,0.6]){const wh=cyl(0.42,0.42,0.24,M.dark,dx,0.42,dz,rig,20);wh.rotation.x=Math.PI/2;const hub=cyl(0.15,0.15,0.28,M.metal,dx,0.42,dz,rig,14);hub.rotation.x=Math.PI/2}
 box(1.5,1.25,1.45,mat('#c8542e',0.7,0.2),-0.75,1.35,0,rig);box(1.1,0.6,0.06,mat('#9fd8e8',0.25,0.3),-0.75,1.62,0.76,rig);
 for(const [dx,dz] of [[-0.55,-0.55],[0.55,-0.55],[-0.55,0.55],[0.55,0.55]]){const leg=cyl(0.06,0.08,5.6,M.steel,1.0+dx*0.55,3.4,dz*0.55,rig,10);leg.rotation.z=dx*0.16;leg.rotation.x=-dz*0.16}
 for(let i=0;i<6;i++){const y=1.1+i*0.85,s=1-i*0.11;box(1.25*s,0.07,0.07,M.metal,1.0,y,-0.55*s,rig);box(1.25*s,0.07,0.07,M.metal,1.0,y,0.55*s,rig);box(0.07,0.07,1.15*s,M.metal,1.0-0.58*s,y,0,rig);box(0.07,0.07,1.15*s,M.metal,1.0+0.58*s,y,0,rig)}
 cyl(0.09,0.09,4.6,M.metal,1.0,2.6,0,rig,12);cyl(0.16,0.05,0.6,M.dark,1.0,0.45,0,rig,12);
 box(0.9,0.7,0.9,M.metal,1.0,6.35,0,rig)}
// well pump foreground right (sumur pipa+valve)
const well=new THREE.Group();well.position.set(4.5,0,0.1);well.rotation.y=-0.6;scene.add(well);
{cyl(0.34,0.4,0.5,M.steel,0,0.25,0,well,18);cyl(0.13,0.13,1.5,M.metal,0,1.05,0,well,14);
 const elbow=mesh(new THREE.TorusGeometry(0.34,0.12,10,18,Math.PI/2),M.metal,0.34,1.8,0,well);
 const horiz=cyl(0.12,0.12,1.5,M.metal,1.05,2.14,0,well,14);horiz.rotation.z=Math.PI/2;
 const flange=cyl(0.24,0.24,0.1,M.steel,1.82,2.14,0,well,18);flange.rotation.z=Math.PI/2;
 const wheel=mesh(new THREE.TorusGeometry(0.34,0.05,10,26),M.red,0,1.45,0.42,well);
 for(let i=0;i<3;i++){const sp=box(0.62,0.06,0.05,M.red,0,1.45,0.42,well);sp.rotation.z=i*Math.PI/3}
 cyl(0.05,0.05,0.42,M.metal,0,1.45,0.2,well,10).rotation.x=Math.PI/2;
 const gauge=cyl(0.17,0.17,0.07,M.cream,-0.34,1.72,0.2,well,20);gauge.rotation.x=Math.PI/2;gauge.rotation.y=0.5}
// props dinamis (grip benar)
const bucket=new THREE.Group();scene.add(bucket);
{cyl(0.30,0.24,0.52,M.metal,0,0,0,bucket,22);cyl(0.32,0.32,0.06,M.steel,0,0.27,0,bucket,22);
 cyl(0.27,0.27,0.04,new THREE.MeshStandardMaterial({color:'#5aa8d8',roughness:0.15,transparent:true,opacity:0.9}),0,0.25,0,bucket,22);
 const hd=mesh(new THREE.TorusGeometry(0.30,0.028,8,24,Math.PI),M.steel,0,0.28,0,bucket)}
const torch=new THREE.Group();scene.add(torch);let torchFlame;
{cyl(0.04,0.05,0.85,M.wood,0,0,0,torch,10);cyl(0.07,0.07,0.22,mat('#3a2416',0.95),0,0.48,0,torch,12);
 torchFlame=mesh(new THREE.ConeGeometry(0.17,0.62,10),new THREE.MeshBasicMaterial({color:'#ffb02a'}),0,0.88,0,torch);torchFlame.castShadow=false}
const mapPaper=new THREE.Group();scene.add(mapPaper);
{const tex=canvasTex(512,384,(g,w,h)=>{g.fillStyle='#f2e6cc';g.fillRect(0,0,w,h);g.strokeStyle='#b89a68';g.lineWidth=4;for(let i=0;i<7;i++){g.beginPath();g.moveTo(0,i*64);g.lineTo(w,i*64+30);g.stroke()}g.fillStyle='#b03a2a';g.beginPath();g.arc(330,180,34,0,7);g.fill();g.fillStyle='#ff8a2a';g.beginPath();g.arc(330,180,20,0,7);g.fill();g.fillStyle='#3a2e26';g.font='44px Anton';g.fillText('DARVAZA ?',40,70);g.font='64px Anton';g.fillText('?',430,320)});
 mesh(new THREE.PlaneGeometry(1.05,0.78),new THREE.MeshStandardMaterial({map:tex,roughness:0.85,side:THREE.DoubleSide}),0,0,0,mapPaper)}
const jar=new THREE.Group();scene.add(jar);
{cyl(0.17,0.17,0.44,glass,0,0,0,jar,20);cyl(0.15,0.15,0.26,mat('#7a4a28',1),0,-0.07,0,jar,18);cyl(0.18,0.18,0.07,M.red,0,0.25,0,jar,20)}
const ropeCoil=new THREE.Group();scene.add(ropeCoil);
{for(let i=0;i<3;i++){const r=mesh(new THREE.TorusGeometry(0.34-i*0.05,0.055,8,26),mat('#c8a868',1),0,i*0.1,0,ropeCoil);r.rotation.x=Math.PI/2}}
const shovel=new THREE.Group();scene.add(shovel);
{cyl(0.035,0.035,1.15,M.wood2,0,0.25,0,shovel,10);const bl=box(0.34,0.46,0.05,M.steel,0,-0.55,0,shovel);bl.rotation.x=0.15;
 const grip=mesh(new THREE.TorusGeometry(0.11,0.03,8,18,Math.PI),M.wood,0,0.86,0,shovel)}
function hideProps(){bucket.visible=torch.visible=mapPaper.visible=jar.visible=ropeCoil.visible=shovel.visible=false}
// ---------- shots ----------
let focus=V(0,1.4,-2),shadowR=12,bangAt=null,cardAt=null,EXP=1.3;
function look(p,tg,fov=45,roll=0){camera.position.copy(p);camera.up.set(0,1,0);camera.lookAt(tg);if(roll)camera.rotateZ(roll);camera.fov=fov;camera.aspect=WW/HH;camera.updateProjectionMatrix();focus=tg.clone();window.__cam={p:p.toArray(),tg:tg.toArray(),fov,roll}}
const SHOTS=[];const shot=(li,fn)=>SHOTS.push({t0:li===0?0:L(li)-0.08,li,fn});
function prog(t,li){const a=li===0?0:L(li)-0.08,b=li<21?L(li+1)-0.08:DUR;return clamp((t-a)/Math.max(0.1,b-a))}
const camU=(t,li)=>{const p=prog(t,li);return 0.18*p+0.82*eio(p)};
function camMove(t,li,pa,pb,ta,tb,fov=44,roll=0){const u=camU(t,li);look(vl(pa,pb,u),vl(ta,tb,u),fov,roll)}
function camFov(t,li,pa,pb,ta,tb,fa,fb,roll=0){const u=camU(t,li);look(vl(pa,pb,u),vl(ta,tb,u),lerp(fa,fb,u),roll)}
function whipMove(t,li,pa,pb,ta,tb,fov){const d=(li<21?L(li+1):DUR)-L(li);const s=prog(t,li)*d;const wr=s<0.55?0:s<0.83?eio((s-0.55)/0.28):1;const w=clamp(wr*0.88+0.12*camU(t,li));look(vl(pa,pb,w),vl(ta,tb,w),fov,Math.sin(w*Math.PI)*0.07)}
function snapMove(t,li,pa,pb,ta,tb){const d=(li<21?L(li+1):DUR)-L(li);const s=prog(t,li)*d;const u=s<0.38?eio(s/0.38):1;const creep=u>=1?0.09*camU(t,li):0;look(vl(pa,pb,Math.min(1,u+creep)),vl(ta,tb,Math.min(1,u+creep*0.5)),lerp(54,34,u)-creep*8)}
function dollyZoom(t,li,pa,pb,ta,tb){const u=camU(t,li);look(vl(pa,pb,u),vl(ta,tb,u),lerp(52,36,u),lerp(0,0.075,u))}
function hideAll(){ALL.forEach(c=>c.root.visible=false);hideProps();bangAt=null;cardAt=null;EXP=1.3;fireLevel=1;gasOn=false;well.visible=true;rig.visible=true}
const CRATER=V(0,0.2,-6.2);
shot(0,t=>{hideAll();place(hero,-0.65,1.5,0.3);place(dou,1.9,0.0,-0.55);idle(hero,t);idle(dou,t);face(hero,'grin');face(dou,'calm');pointAt(hero,CRATER);
 camFov(t,0,V(0.25,2.15,6.6),V(0.1,2.0,5.7),V(-0.35,1.05,-1.8),V(-0.4,1.1,-2.0),42,38);shadowR=12;cardAt=['50 YEARS BURNING!',320,112,'#ffe36b']});
shot(1,t=>{hideAll();place(dou,0.8,0.7,-0.35);place(hero,-1.7,-0.3,0.7);idle(dou,t);idle(hero,t);face(dou,'smug');face(hero,'calm');
 bucket.visible=true;bucket.scale.setScalar(0.82);const bp=Lw(dou,0.52,1.0,0.42);bucket.position.copy(bp);arm(dou,'Left',bp.clone().add(V(0,0.48,0)));
 camMove(t,1,V(2.7,1.95,4.9),V(2.3,1.9,4.1),V(0.1,1.55,-1.2),V(0,1.6,-1.4),44);cardAt=['JUST ADD WATER?',320,104,'#9fd8e8']});
shot(2,t=>{hideAll();place(hero,-0.95,0.5,0.45);place(guide,1.35,0.3,-0.6);place(dou,2.3,-1.1,-0.9);idle(hero,t);idle(guide,t);idle(dou,t);face(hero,'grin');face(guide,'calm');face(dou,'wide');pointAt(hero,CRATER);
 whipMove(t,2,V(-2.6,1.95,4.2),V(1.4,1.85,4.0),V(-0.2,1.7,-1.6),V(0.6,1.75,-1.8),48);cardAt=['LIT FOR WEEKS!',320,118,'#ff7a5c'];bangAt=headC(dou).add(V(0.3,0.5,0))});
shot(3,t=>{hideAll();place(hero,-1.9,0.1,0.8);place(dou,2.0,0.0,-0.7);place(guide,3.1,-1.3,-0.4);idle(hero,t);idle(dou,t);idle(guide,t);face(hero,'calm');face(dou,'calm');face(guide,'calm');pointAt(guide,V(6.6,3.4,-8.6));
 camFov(t,3,V(0,5.2,9.6),V(0,2.9,6.8),V(0.4,1.6,-3.4),V(0.3,1.7,-3.2),56,50);shadowR=15;cardAt=['KARAKUM DESERT',320,104,'#ffe36b']});
shot(4,t=>{hideAll();place(dou,-1.15,0.6,0.4);place(hero,1.7,-0.4,-0.7);idle(dou,t);idle(hero,t);face(dou,'wide');face(hero,'calm');
 mapPaper.visible=true;mapPaper.scale.setScalar(0.72);const mp=Lw(dou,0.95,1.02,0.42);mapPaper.position.copy(mp);mapPaper.rotation.y=0.4;holdBoth(dou,mp);
 camMove(t,4,V(-2.4,2.0,4.5),V(-1.9,2.05,3.7),V(0.1,1.85,-1.2),V(0.2,1.9,-1.4),50);cardAt=['REPORTEDLY?',320,120,'#ffe36b'];bangAt=headC(dou).add(V(0.3,0.5,0))});
shot(5,t=>{hideAll();place(hero,-2.3,-0.2,0.85);idle(hero,t);face(hero,'grin');pointAt(hero,CRATER);
 snapMove(t,5,V(3.8,4.4,3.8),V(2.9,3.6,1.4),V(0,-0.2,-5.2),V(0,-0.7,-6.1));cardAt=['70M WIDE!',320,128,'#ffe36b']});
shot(6,t=>{hideAll();gasOn=true;place(hero,-1.9,0.2,0.7);place(dou,2.05,0.1,-0.7);idle(hero,t);idle(dou,t);face(hero,'calm');face(dou,'wide');pointAt(hero,V(0,0.8,-6.2));
 const u=camU(t,6);const a=lerp(-0.55,0.5,u);look(V(Math.sin(a)*7.4,2.9,Math.cos(a)*7.4-1.4),V(0,0.5,-5.2),48);shadowR=13;cardAt=['METHANE!',320,130,'#a8e8b8']});
shot(7,t=>{hideAll();place(dou,0.55,0.85,-0.25);place(hero,-1.9,-0.4,0.8);idle(dou,t);idle(hero,t);face(dou,'shout');face(hero,'calm');wave(dou,t);
 dollyZoom(t,7,V(1.6,1.6,3.3),V(2.3,1.8,4.7),V(0,1.7,-1.2),V(-0.1,1.7,-1.4));cardAt=['SET IT ON FIRE?!',320,106,'#ff7a5c'];bangAt=headC(dou).add(V(0.32,0.55,0))});
shot(8,t=>{hideAll();place(hero,-1.2,0.45,0.5);place(dou,1.8,-0.2,-0.65);place(guide,2.9,-1.4,-0.4);idle(hero,t);idle(dou,t);idle(guide,t);face(hero,'grin');face(dou,'wide');face(guide,'calm');
 torch.visible=true;const tp=Lw(hero,-0.55,1.5,0.35);torch.position.copy(tp);torch.rotation.z=0.35;arm(hero,'Right',tp.clone().add(V(0.1,-0.25,0)));
 camMove(t,8,V(-2.5,1.9,4.3),V(-2.0,1.85,3.6),V(-0.2,1.7,-1.4),V(-0.2,1.75,-1.6),50);cardAt=['BURN THE GAS!',320,112,'#ffe36b']});
shot(9,t=>{hideAll();fireLevel=1.18;place(hero,-2.1,-0.3,0.7);place(guide,2.2,-0.4,0.45);idle(hero,t);idle(guide,t);face(hero,'calm');face(guide,'calm');
 crowd.slice(0,2).forEach((c,i)=>{place(c,-3.8+i*0.9,-2.6-i*0.7,0.4);idle(c,t);face(c,'calm')});
 const u=camU(t,9);const a=lerp(0.55,-0.5,u);look(V(Math.sin(a)*7.8,3.2,Math.cos(a)*7.8-1.6),V(0,0.4,-5.4),49);shadowR=13;cardAt=['DECADES OF FIRE',320,104,'#ffe36b']});
shot(10,t=>{hideAll();place(dou,-1.15,0.6,0.45);place(hero,1.75,-0.4,-0.7);idle(dou,t);idle(hero,t);face(dou,'wide');face(hero,'grin');pointAt(dou,CRATER,'Left');
 camMove(t,10,V(-2.6,2.05,4.6),V(-2.0,2.1,3.8),V(0.2,1.8,-2.0),V(0.3,1.85,-2.2),51);cardAt=['DOOR TO HELL!',320,118,'#ff7a5c'];bangAt=headC(dou).add(V(0.3,0.5,0))});
shot(11,t=>{hideAll();place(guide,-1.5,0.3,0.55);place(dou,1.35,0.2,-0.5);idle(guide,t);idle(dou,t);face(guide,'grin');face(dou,'grin');pointAt(guide,V(-6.4,1.4,-3.4));
 crowd.forEach((c,i)=>{place(c,-3.6+i*1.15,-2.2-(i%2)*0.9,0.25);idle(c,t);face(c,'grin');wave(c,t+i*0.2)});
 camMove(t,11,V(0.4,2.3,6.6),V(0.1,2.5,5.7),V(-0.8,1.7,-2.6),V(-0.9,1.75,-2.8),53);shadowR=14;cardAt=['CAMP BY HELL',320,112,'#ffe36b']});
shot(12,t=>{hideAll();place(guide,1.9,-0.2,0.6);place(hero,-1.9,-0.2,0.75);idle(guide,t);idle(hero,t);face(guide,'calm');face(hero,'calm');
 ropeCoil.visible=true;ropeCoil.position.set(0.9,0.06,-0.5);pointAt(guide,V(0,-1.4,-6.2));
 camMove(t,12,V(3.4,3.6,3.4),V(2.7,2.9,2.2),V(0.2,0.2,-4.4),V(0.1,-0.4,-5.6),50);cardAt=['2013: HE CLIMBED IN',320,92,'#ffe36b']});
shot(13,t=>{hideAll();place(dou,0.45,0.8,-0.2);place(guide,-1.85,-0.4,0.8);idle(dou,t);idle(guide,t);face(dou,'shout');face(guide,'wide');wave(dou,t);
 camMove(t,13,V(2.1,1.65,4.1),V(1.65,1.6,3.3),V(0.1,1.75,-1.2),V(0,1.75,-1.4),50,-0.025);cardAt=['FLAMES UNDER BOOTS?!',320,88,'#ff7a5c'];bangAt=headC(dou).add(V(0.32,0.55,0))});
shot(14,t=>{hideAll();place(hero,-0.9,0.65,0.35);place(dou,1.8,-0.5,-0.75);idle(hero,t);idle(dou,t);face(hero,'grin');face(dou,'wide');
 jar.visible=true;const jp=Lw(hero,-0.5,1.5,0.4);jar.position.copy(jp);arm(hero,'Right',jp.clone());
 snapMove(t,14,V(1.9,2.2,4.6),V(1.15,2.0,3.1),V(-0.3,1.8,-0.6),V(-0.55,1.85,-0.4));cardAt=['MINUTES ONLY!',320,112,'#ffe36b']});
shot(15,t=>{hideAll();place(guide,-1.35,0.4,0.5);place(hero,1.65,-0.5,-0.7);idle(guide,t);idle(hero,t);face(guide,'calm');face(hero,'calm');pointAt(guide,CRATER);
 shovel.visible=true;const sp=Lw(guide,0.55,1.15,0.3);shovel.position.copy(sp);shovel.rotation.z=0.25;arm(guide,'Left',sp.clone().add(V(0.05,0.55,0)));
 camMove(t,15,V(-2.5,2.0,4.5),V(-1.95,2.05,3.8),V(0.2,1.8,-1.8),V(0.3,1.85,-2.0),51);cardAt=['ORDERED OUT... TWICE!',320,88,'#ffe36b']});
shot(16,t=>{hideAll();place(dou,0.5,0.75,-0.25);place(hero,-1.85,-0.4,0.8);idle(dou,t);idle(hero,t);face(dou,'shout');face(hero,'calm');
 bucket.visible=true;const bp=Lw(dou,0.52,1.05,0.42);bucket.position.copy(bp);bucket.rotation.z=0.5;arm(dou,'Left',bp.clone().add(V(0,0.58,0)));
 camMove(t,16,V(2.2,1.7,4.2),V(1.75,1.65,3.4),V(0.1,1.75,-1.2),V(0,1.75,-1.4),50,0.03);cardAt=['STILL BURNING?!',320,112,'#ff7a5c'];bangAt=headC(dou).add(V(0.32,0.55,0))});
shot(17,t=>{hideAll();gasOn=true;place(hero,-1.25,0.4,0.55);place(dou,1.85,-0.3,-0.7);idle(hero,t);idle(dou,t);face(hero,'grin');face(dou,'wide');pointAt(hero,V(0,-1.8,-6.2));
 camMove(t,17,V(-2.7,2.6,3.6),V(-2.1,2.3,2.7),V(0.1,0.6,-4.2),V(0.1,0.1,-5.2),48);cardAt=['GAS FROM BELOW',320,108,'#a8e8b8']});
shot(18,t=>{hideAll();fireLevel=0.72;place(guide,2.15,0.75,0.7);place(hero,-1.8,-0.3,0.75);idle(guide,t);idle(hero,t);face(guide,'grin');face(hero,'calm');pointAt(guide,V(3.9,1.6,0.9));
 camMove(t,18,V(5.6,2.3,5.2),V(4.8,2.15,4.3),V(1.6,1.6,-1.2),V(1.5,1.6,-1.4),51);cardAt=['STEAL ITS FUEL!',320,112,'#ffe36b']});
shot(19,t=>{hideAll();fireLevel=0.42;place(dou,-1.15,0.55,0.45);place(guide,1.7,-0.4,-0.3);idle(dou,t);idle(guide,t);face(dou,'wide');face(guide,'grin');pointAt(dou,CRATER,'Left');
 camMove(t,19,V(-2.6,2.1,4.7),V(-2.0,2.15,3.9),V(0.2,1.7,-2.4),V(0.3,1.7,-2.6),51);cardAt=['SHRINKING?!',320,126,'#a8e8b8'];bangAt=headC(dou).add(V(0.3,0.5,0))});
shot(20,t=>{hideAll();fireLevel=0.38;place(hero,-0.55,0.7,0.3);place(dou,1.8,-0.3,-0.65);idle(hero,t);idle(dou,t);face(hero,'grin');face(dou,'grin');pointAt(hero,CRATER);
 camFov(t,20,V(0.3,1.5,5.2),V(0.15,1.65,4.4),V(-0.1,1.55,-1.6),V(-0.15,1.6,-1.8),44,38);cardAt=['3x SMALLER!',320,130,'#a8e8b8']});
shot(21,t=>{hideAll();fireLevel=0.4;place(hero,-1.15,0.5,0.35);place(dou,1.35,0.4,-0.45);place(guide,2.6,-0.7,-0.8);idle(hero,t);idle(dou,t);idle(guide,t);face(hero,'grin');face(dou,'grin');face(guide,'grin');wave(hero,t);wave(dou,t);wave(guide,t+0.3);
 crowd.forEach((c,i)=>{place(c,-3.5+i*1.1,-2.4-(i%2)*0.8,0.2);idle(c,t);face(c,'grin');wave(c,t+i*0.22)});
 camMove(t,21,V(0,2.2,7.2),V(0,3.2,9.2),V(0.2,1.8,-2.6),V(0.2,1.6,-3.2),56);shadowR=15;cardAt=['BEFORE HELL GOES OUT',320,88,'#ffe36b']});

// caption Anton
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(['burned','fifty','nonstop','water','because','weeks','never','karakum','reportedly','collapsed','seventy','thirty','methane','poisoning','fire','burn','village','decades','hell','tourists','inside','boots','heat','minutes','extinguished','twice','still','burning','below','wells','fuel','shrinking','smaller','closing','subscribe']);
function caption(t){let w=null,i=-1;for(let k=0;k<ALLW.length;k++)if(t>=ALLW[k].t-0.02){w=ALLW[k];i=k}
 if(!w)return;const nx=ALLW[i+1],end=nx?Math.min(nx.t-0.02,w.e+0.35):w.e+0.35;if(t>end)return;
 const txt=w.w.replace(/["“”]/g,''),S=WW/1080,p=backOut((t-w.t+0.02)/0.12);
 og.save();og.translate(WW/2,HH*0.74);og.scale(S*(0.82+0.18*p),S*(0.82+0.18*p));
 og.font='104px Anton';og.textAlign='center';og.textBaseline='middle';og.lineJoin='round';
 const k=Math.min(1,920/og.measureText(txt).width);og.scale(k,k);og.lineWidth=22;og.strokeStyle='#000';og.strokeText(txt,0,0);
 og.fillStyle=KEYWORDS.has(txt.toLowerCase().replace(/[^a-z-]/g,''))?'#ffe14d':'#ffffff';og.fillText(txt,0,0);og.restore()}
function cardDraw(){if(!cardAt)return;const[text,y,sz,colr]=cardAt,S=WW/1080;og.save();og.translate(WW/2,y*S);og.scale(S,S);og.rotate(-0.03);
 og.font=`${sz}px Anton`;og.textAlign='center';og.textBaseline='middle';og.lineJoin='round';og.lineWidth=sz*0.2;og.strokeStyle='#000';og.strokeText(text,0,0);og.fillStyle=colr;og.fillText(text,0,0);og.restore()}
function bangDraw(t){if(!bangAt)return;const p=bangAt.clone().project(camera);if(p.z>1)return;const x=(p.x+1)/2*WW,y=(1-p.y)/2*HH,S=WW/1080,s=1+0.08*Math.sin(t*30);
 og.save();og.translate(x,y);og.scale(S*s,S*s);og.font='120px Anton';og.textAlign='center';og.textBaseline='middle';og.lineWidth=18;og.strokeStyle='#000';og.strokeText('!',0,0);og.fillStyle='#ffe14d';og.fillText('!',0,0);og.restore()}

// Gerbang dialog 02:38: pembicara medium-closeup (wajah >=18% lebar / badan >=55%), wajah utuh margin aman.
const CHARMAP={hero,dou,guide};
function dialogueFrame(t){const li=lineAt(t),sp=SPEAKER[li],c=CHARMAP[sp];window.__speaker=null;if(!c||!c.root.visible)return;
 c.root.updateMatrixWorld(true);const head=headC(c);const cam0=camera.position.clone(),fov=camera.fov;
 const tanF=Math.tan(fov*Math.PI/360),dNeed=0.48/(0.25*2*tanF*(WW/HH));
 const dir=cam0.clone().sub(head);const dist=dir.length();dir.normalize();dir.y=clamp(dir.y,-0.12,0.42);dir.normalize();
 camera.updateMatrixWorld(true);const hn0=head.clone().project(camera);
 const need=dist>dNeed||Math.abs(hn0.x)>0.58||hn0.y>0.72||hn0.y<-0.35;
 if(need){const pos=head.clone().addScaledVector(dir,Math.min(dist,dNeed));pos.y=Math.max(pos.y,head.y-0.55);
  const upper=head.clone();upper.y-=0.30;look(pos,upper,fov,(window.__cam&&window.__cam.roll)||0)}
 camera.updateMatrixWorld(true);const right=V(1,0,0).applyQuaternion(camera.quaternion);
 const a=head.clone().addScaledVector(right,-0.24).project(camera),bb=head.clone().addScaledVector(right,0.24).project(camera);
 const top=head.clone();top.y+=0.26;const tp=top.project(camera),fp=c.root.position.clone().project(camera),hn=head.clone().project(camera);
 const toCam=camera.position.clone().sub(head).normalize();
 window.__speaker={li,sp,faceWidthPct:+(Math.abs(bb.x-a.x)/2*100).toFixed(1),bodyHeightPct:+(Math.abs(tp.y-fp.y)/2*100).toFixed(1),
  headNdc:[+hn.x.toFixed(3),+hn.y.toFixed(3)],dist:+camera.position.distanceTo(head).toFixed(2),
  facingDot:+dirW(c,0,0,1).dot(toCam).toFixed(2),reframed:need}}
window.__auditAt=t=>{let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k].t0)i=k;SHOTS[i].fn(t);dialogueFrame(t);return{shot:i,cam:window.__cam,speaker:window.__speaker}};
function render(t){let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k].t0)i=k;SHOTS[i].fn(t);dialogueFrame(t);
 const li=lineAt(t),sp=SPEAKER[li];
 if(talking(li,t)){if(sp==='hero'&&hero.root.visible)face(hero,'talk');if(sp==='dou'&&dou.root.visible)face(dou,'talk')}
 ALL.forEach(c=>{if(c.root.visible)SR.updateLimbs(c)});
 flames.forEach((f,i)=>{const s=fireLevel*(0.82+0.28*Math.sin(t*11+i*1.7)+0.12*Math.sin(t*23+i));f.scale.set(f.userData.w,s,f.userData.w);f.rotation.y=t*0.7+i});
 warm.intensity=38*fireLevel*(0.9+0.14*Math.sin(t*13));
 gasBubbles.forEach((b,i)=>{b.position.y=-1.6+((t*0.55+i*0.37)%3.4);b.material.opacity=gasOn?0.34:0});
 sun.target.position.copy(focus);sun.position.copy(focus).addScaledVector(SUNDIR,40);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=100;sc.updateProjectionMatrix();
 ALL.forEach((c,i)=>{blobs[i].visible=c.root.visible;blobs[i].position.set(c.root.position.x,c.root.position.y+0.02,c.root.position.z)});post.bokeh.enabled=true;post.bokeh.uniforms.focus.value=camera.position.distanceTo(focus);post.bokeh.uniforms.aperture.value=[0,1,5,14].includes(i)?0.013:0.0045;renderer.toneMappingExposure=EXP;U.uTime.value=t;post.render();
 og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);cardDraw();bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92)}
window.DUR=DUR;window.frame=render;window.FL=FL;window.ready=true;
