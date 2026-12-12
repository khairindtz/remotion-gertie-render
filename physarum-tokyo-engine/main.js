// Video 173 Physarum Tokyo — GAYA BARU claude-3d-animated-shorts + MANDAT 13 Des 01:07:
// benda PALING realistis, pegang benar (mitten+jari menutup gagang), kaki dua+sepatu menapak,
// kamera crane-down -> hero low push -> OTS -> ECU snap -> whip 0.28s -> dolly-zoom Dutch, DOF per shot.
// Rigged 3D white deadpan heads, pear bodies, noodle limbs, mitten hands. TANPA Tommy/Raka.
import * as THREE from 'three';
import { makeStickRig } from './stickrig.js';
import { makePost } from './post.js';
const Q=new URLSearchParams(location.search);
const WW=+(Q.get('w')||540),HH=+(Q.get('h')||960);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const eio=x=>{x=clamp(x);return x<0.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const lerp=(a,b,k)=>a+(b-a)*k,V=(x,y,z)=>new THREE.Vector3(x,y,z),vl=(a,b,k)=>a.clone().lerp(b,k);
{const f=new FontFace('Anton','url(./film/Anton.ttf)');await f.load();document.fonts.add(f);}
const getJ=async u=>{const r=await fetch(u);return r.json()};
let WORDS=await getJ('./film/words.json'),LINES=await getJ('./film/lines.json');
const FL=LINES.map(l=>({start:l.start,end:l.end,text:l.text,words:[]}));
for(const w of WORDS){let i=FL.findIndex(l=>w.start>=l.start-0.06&&w.start<l.end+0.06);if(i<0)i=FL.length-1;FL[i].words.push({w:w.w,t:w.start,e:w.end});}
const L=i=>FL[i].start,DUR=FL[FL.length-1].end+0.25;
const SPEAKER=['yuki','ren','yuki','narr','ren','yuki','narr','ren','yuki','narr','ren','yuki','narr','ren','yuki','narr','ren','yuki','narr','ren','yuki','narr'];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#3d4a55');
scene.fog=new THREE.Fog('#7a8a94',34,115);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#d8e8f2','#6a5638',1.32);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',3.3);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.02;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=0.79;U.uSat.value=1.2;U.uCon.value=1.22;U.uWarm.value=0.07;U.uVig.value=0.42;U.uTeal.value=0.05;
post.bloomPass.threshold=0.92;post.bloomPass.strength=0.3;
const IK='#17141a',EX=82;
const lidEyes=g=>{for(const sd of[-1,1]){g.save();g.beginPath();g.rect(sd*EX-60,-78,120,120);g.clip();g.fillStyle=IK;g.beginPath();g.ellipse(sd*EX+3,-70,27,32,0,0,7);g.fill();g.restore();g.strokeStyle=IK;g.lineWidth=14;g.beginPath();g.moveTo(sd*EX-36,-78);g.quadraticCurveTo(sd*EX,-84,sd*EX+38,-76);g.stroke();}};
const ringEyes=g=>{for(const sd of[-1,1]){g.fillStyle='#fff';g.strokeStyle=IK;g.lineWidth=20;g.beginPath();g.ellipse(sd*EX,-6,68,82,0,0,7);g.fill();g.stroke();g.fillStyle=IK;g.beginPath();g.arc(sd*EX,0,20,0,7);g.fill();}};
const brows=(g,tilt=0,y=-100)=>{g.strokeStyle=IK;g.lineWidth=32;g.lineCap='round';for(const sd of[-1,1]){g.beginPath();g.moveTo(sd*110,y+tilt*30);g.quadraticCurveTo(sd*180,y-14,sd*250,y-tilt*30);g.stroke();}};
const mFrownS=g=>{g.strokeStyle=IK;g.lineWidth=15;g.beginPath();g.moveTo(-22,100);g.quadraticCurveTo(2,84,26,102);g.stroke();};
const mOpen=(g,w=52,h=62,y=195)=>{g.fillStyle='#5c1212';g.strokeStyle=IK;g.lineWidth=14;g.beginPath();g.ellipse(0,y,w*0.75,h*0.55,0,0,7);g.fill();g.stroke();};
const mO=g=>{g.strokeStyle=IK;g.lineWidth=24;g.beginPath();g.ellipse(0,225,26,32,0,0,7);g.stroke();};
const mSmile=g=>{g.strokeStyle=IK;g.lineWidth=26;g.beginPath();g.moveTo(-70,190);g.quadraticCurveTo(0,250,70,190);g.stroke();};
const FACES={calm:g=>{lidEyes(g);mFrownS(g)},talk:g=>{lidEyes(g);brows(g,0.05,-92);mOpen(g)},
 wide:g=>{ringEyes(g);brows(g,-0.5,-150);mO(g)},shout:g=>{lidEyes(g);brows(g,0.7,-92);mOpen(g,80,95,180)},
 smug:g=>{lidEyes(g);brows(g,0.2,-86);g.strokeStyle=IK;g.lineWidth=26;g.beginPath();g.moveTo(-55,205);g.quadraticCurveTo(10,240,75,180);g.stroke();},
 grin:g=>{lidEyes(g);brows(g,-0.2,-120);mSmile(g)}};
const big=f=>g=>{g.translate(0,-24);g.scale(1.42,1.22);f(g)};
const FT={};for(const k in FACES)FT[k]=SR.faceTex(big(FACES[k]),false,true);
const face=(c,m)=>{c.faceMesh.material.map=FT[m]||FT.calm};
const base={headCol:'#ffffff',headR:0.3,bodyW:0.82,headInk:0.004,headInkClean:true,capBack:true,inkPx:4.5,headLift:0.78,headFwd:0.55,flatHead:true,bodyInk:0.02,headShape:'rround',roundBottom:true,limbK:1.18,head:'ball',face:()=>{},rick:true,shoe:'#111',sole:'#111',armCol:'#3a2418',legCol:'#2b2230',shoeCol:'#1a1512',flatCloth:true,noodle:true,mitten:true};
const yuki=SR.build({...base,jacket:'#e8e4da',jacket2:'#12808a',style:'tunic',details:['buttons','belt'],btn:'#12808a',beltCol:'#3a2416',pattern:['hstripes','#12808a'],hat:'cap',hatCol:'#f2cf2c'});
const ren=SR.build({...base,jacket:'#2a5a8e',jacket2:'#1c3a5e',style:'tunic',details:['tie','vestBtn','hanky','belt'],tieCol:'#8e1b22',beltCol:'#3a2416',pattern:['vest','#16304e'],hat:'beret',hatCol:'#16304e'});
const CROWDDEF=[['#e5483a','#b02e24',['belt']],['#f2cf2c','#c9a516',['collar']],['#6cc04a','#4a9431',['buttons']],['#9a6ad6','#6e46a6',['sash']],['#3f8de0','#2a65a8',['buttons']],['#ee7a10','#b85a08',['belt']]];
const crowd=CROWDDEF.map(([a,b,det],i)=>SR.build({...base,jacket:a,jacket2:b,style:'tunic',details:det,pattern:[['dots','#ffffff'],['plaid','#16857a'],['hstripes','#c5a6ef'],['zigzag','#e0a60f'],['pinstripe','#bcd8f7'],['stripes','#ffffff']][i],hat:i%3===0?'cap':i%3===1?'beret':undefined,hatCol:['#2a65a8','#8e1b22','#333'][i%3]}));
const ALL=[yuki,ren,...crowd];
ALL.forEach((c,i)=>{c.root.scale.setScalar(0.8);c.phase=i*0.37;c.root.rotation.order='YXZ';face(c,'calm')});
// MANDAT KAKI: bayangan kontak blob di bawah tiap karakter (sepatu gelap dari rig menapak di y=0)
ALL.forEach(c=>{const b=new THREE.Mesh(new THREE.CircleGeometry(0.66,24),new THREE.MeshBasicMaterial({color:'#160f0a',transparent:true,opacity:0.38,depthWrite:false}));b.rotation.x=-Math.PI/2;b.position.y=0.02;b.renderOrder=1;c.root.add(b)});
const Lw=(c,x,y,z)=>{c.root.updateMatrixWorld(true);return c.root.localToWorld(V(x,y,z))};
const dirW=(c,x,y,z)=>V(x,y,z).applyQuaternion(c.root.quaternion).normalize();
const arm=(c,s,target,hint)=>SR.limb(c,s+'Arm',s+'ForeArm',s+'Hand',target,hint||dirW(c,(s==='Left'?1:-1)*0.7,-0.6,-0.3));
function place(c,x,z,ry=0,y=0){c.root.visible=true;c.root.rotation.set(0,ry,0);c.root.position.set(x,y,z);c.root.updateMatrixWorld(true)}
function idle(c,t){SR.clipAt(c,'idle',t+c.phase*3);const f=dirW(c,0,0,1);SR.rotWorld(c.bone('LeftArm'),f,0.5);SR.rotWorld(c.bone('RightArm'),f,-0.5);SR.rotWorld(c.bone('LeftForeArm'),f,-0.3);SR.rotWorld(c.bone('RightForeArm'),f,0.3)}
function pointAt(c,P,s='Right'){const sh=SR.wp(c.bone(s+'Arm'));arm(c,s,sh.clone().add(P.clone().sub(sh).normalize().multiplyScalar(0.62)),dirW(c,s==='Left'?1:-1,-0.3,0))}
function wave(c,t){const s=Math.sin(t*9);arm(c,'Right',Lw(c,-0.55+0.12*s,2.0,0.12),dirW(c,-1,-0.2,-0.3));arm(c,'Left',Lw(c,0.55-0.12*s,2.0,0.12),dirW(c,1,-0.2,-0.3))}
const headC=c=>c.head.getWorldPosition(new THREE.Vector3());

// ---- materials realistis (ref: Physarum kuning berurat, kereta Yamanote perak+garis hijau) ----
function canvasTex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
let seed=173;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const texFloor=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#8a7a62';g.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=64)for(let x=0;x<w;x+=64){g.fillStyle=(x+y)/64%2?'#96866c':'#7e6f58';g.fillRect(x+2,y+2,60,60)}
 for(let i=0;i<1500;i++){g.fillStyle=['#a89478','#6e604a','#b8a888'][i%3];g.fillRect(rnd()*w,rnd()*h,3,2)}},8,8);
const texAgar=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#cdbb92';g.fillRect(0,0,w,h);
 for(let i=0;i<2200;i++){g.fillStyle=['#dccda6','#c2ae80','#d2bf92','#b39c68'][i%4];g.globalAlpha=.6;g.beginPath();g.ellipse(rnd()*w,rnd()*h,3+rnd()*16,2+rnd()*8,rnd()*3,0,7);g.fill()}
 g.globalAlpha=.25;for(let i=0;i<50;i++){g.strokeStyle='#b89a62';g.beginPath();g.arc(rnd()*w,rnd()*h,8+rnd()*30,0,7);g.stroke()}g.globalAlpha=1},2,2);
const texBldg=canvasTex(256,512,(g,w,h)=>{g.fillStyle='#9aa2a8';g.fillRect(0,0,w,h);
 for(let y=18;y<h-30;y+=44)for(let x=16;x<w-30;x+=42){g.fillStyle=rnd()>0.45?'#ffe9a8':'#2c3e4c';g.fillRect(x,y,28,30);g.strokeStyle='#5a646c';g.strokeRect(x,y,28,30)}
 for(let i=0;i<500;i++){g.fillStyle='rgba(70,80,88,.35)';g.fillRect(rnd()*w,rnd()*h,4,3)}},1,1);
const texStreet=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#6e6a64';g.fillRect(0,0,w,h);
 for(let i=0;i<1800;i++){g.fillStyle=['#5c5a56','#3e3c3a','#6a6864'][i%3];g.fillRect(rnd()*w,rnd()*h,3,2)}
 g.fillStyle='#e8e2d2';for(let x=0;x<w;x+=64)g.fillRect(x,h/2-3,36,6)},7,7);
const mat=(c,r=0.85,m=0,map=null)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,map});
const M={floor:mat('#ffffff',0.95,0,texFloor),agar:new THREE.MeshStandardMaterial({color:'#ffffff',roughness:0.32,metalness:0,map:texAgar}),
 bldg:mat('#ffffff',0.8,0.1,texBldg),street:mat('#ffffff',0.95,0,texStreet),
 wall:mat('#cbbfa4',0.95),wall2:mat('#a8b4ac',0.95),bench:mat('#e2ded2',0.6),benchSide:mat('#5e6a72',0.7,0.3),
 wood:mat('#7a4c28',0.9),wood2:mat('#96602f',0.9),dark:mat('#24201e',0.85),white:mat('#f2eee2',0.7),cream:mat('#e6dcc2',0.85),
 red:mat('#b02e24',0.65,0.2),teal:mat('#12808a',0.65),metal:mat('#9aa2a8',0.35,0.85),steel:mat('#d2d6da',0.35,0.45),
 glass:new THREE.MeshStandardMaterial({color:'#bfe0ea',roughness:0.12,metalness:0.1,transparent:true,opacity:0.38}),
 glassDark:mat('#1a2c38',0.22,0.4),yellow:new THREE.MeshStandardMaterial({color:'#f2c618',roughness:0.42,emissive:'#8a6a00',emissiveIntensity:0.35}),
 yellowThin:new THREE.MeshStandardMaterial({color:'#e8d84a',roughness:0.5,emissive:'#6a5800',emissiveIntensity:0.22,transparent:true,opacity:0.75}),
 oat:mat('#d8b878',0.95),oat2:mat('#c4a05c',0.95),green:mat('#7ab648',0.6,0.25),trainBody:mat('#d6dade',0.42,0.25),
 concrete:mat('#9a958a',0.95),rail:mat('#8a8f94',0.35,0.9),sleeper:mat('#4a3a2a',0.95),water:mat('#2a7a9e',0.25,0.05),
 rock:mat('#7a7268',1),lamp:new THREE.MeshBasicMaterial({color:'#ffe9b0'}),finger:mat('#ffffff',0.75)};
function mesh(geo,material,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
const box=(w,h,d,material,x,y,z,parent)=>mesh(new THREE.BoxGeometry(w,h,d),material,x,y,z,parent);
const cyl=(r1,r2,h,material,x,y,z,parent,seg=18)=>mesh(new THREE.CylinderGeometry(r1,r2,h,seg),material,x,y,z,parent);
const sph=(r,material,x,y,z,parent)=>mesh(new THREE.SphereGeometry(r,18,13),material,x,y,z,parent);
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#33587e');gr.addColorStop(0.55,'#7d9cb2');gr.addColorStop(1,'#eacfa0');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));sky.position.y=10;scene.add(sky);
 const sunBall=sph(3.2,new THREE.MeshBasicMaterial({color:'#ffe9b0',fog:false}),-38,26,-70,scene);sunBall.castShadow=false;}
function board(text,x,y,z,ry=0,scale=1,parent=scene,sub=''){const tex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#f6ead2';g.fillRect(0,0,w,h);g.strokeStyle='#7a4c26';g.lineWidth=18;g.strokeRect(9,9,w-18,h-18);
  g.fillStyle='#8e2f1c';g.textAlign='center';g.textBaseline='middle';let fs=88;g.font=`${fs}px Anton, sans-serif`;while(g.measureText(text).width>w-50&&fs>28){fs-=6;g.font=`${fs}px Anton, sans-serif`}
  g.fillText(text,w/2,sub?h/2-34:h/2);if(sub){g.fillStyle='#3a2e26';g.font='42px Anton, sans-serif';g.fillText(sub,w/2,h/2+58);}});
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 mesh(new THREE.PlaneGeometry(2.2*scale,1.1*scale),new THREE.MeshStandardMaterial({map:tex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,g);
 box(2.3*scale,1.2*scale,0.07,M.wood,0,0,-0.05,g);cyl(0.05,0.06,1.5,M.wood,-0.8*scale,-1.15*scale,-0.05,g);cyl(0.05,0.06,1.5,M.wood,0.8*scale,-1.15*scale,-0.05,g);return g}
// oat flake realistis: pipih oval beralur tengah
function oatFlake(parent,x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rnd()*3;g.scale.setScalar(s);parent.add(g);
 const b=sph(0.11,M.oat,0,0,0,g);b.scale.set(1,0.32,0.68);
 const groove=box(0.19,0.012,0.022,M.oat2,0,0.032,0,g);groove.castShadow=false;
 for(let i=0;i<5;i++){const st=box(0.15,0.008,0.012,M.oat2,0,0.03,-0.05+i*0.025,g);st.castShadow=false}
 return g}
// jaringan Physarum: node kota + tabung kuning (tebal=ramai, tipis=sepi)
const pulses=[];
function network(parent,cx,cy,cz,R,nNodes=36,lean=true,tiltX=0){
 const g=new THREE.Group();g.position.set(cx,cy,cz);g.rotation.x=tiltX;parent.add(g);
 const CITY=[[0,0],[0.18,0.22],[-0.2,0.18],[0.34,-0.05],[-0.36,-0.12],[0.1,-0.3],[-0.12,-0.34],[0.48,0.28],[-0.52,0.34],[0.62,-0.28],[-0.64,-0.38],[0.28,0.48],[-0.3,0.55],[0.72,0.08],[-0.78,0.02],[0.05,0.68],[-0.55,-0.62],[0.55,-0.58],[0.85,0.42],[-0.88,0.5],[0.9,-0.12],[-0.92,-0.3],[0.38,0.72],[-0.42,0.8],[0.75,0.68],[-0.72,0.78],[0.15,-0.62],[-0.2,-0.7],[0.68,-0.72],[-0.8,-0.68],[0.95,0.25],[-0.98,0.22],[0.45,-0.42],[-0.48,-0.45],[0.02,0.38],[-0.05,-0.52]];
 const nodes=CITY.slice(0,nNodes).map(([x,y])=>V(x*R*0.92,y*R*0.82,0));
 const edges=new Set();
 const tube=(a,b,r,material)=>{const d=b.clone().sub(a),len=d.length();
  const m=cyl(r,r*0.82,len,material,(a.x+b.x)/2,(a.y+b.y)/2,0.015,g,8);
  m.rotation.z=Math.atan2(d.y,d.x)-Math.PI/2;m.castShadow=false;
  pulses.push({m,r,ph:rnd()*6});return m};
 nodes.forEach((p,i)=>{if(i===0)return;
  // hubungkan ke node terdekat + ke pusat bila dekat (cross-links ketahanan)
  let best=0,bd=1e9;nodes.forEach((q,j)=>{if(j!==i){const d=p.distanceTo(q);if(d<bd){bd=d;best=j}}});
  const key=Math.min(i,best)+'-'+Math.max(i,best);
  if(!edges.has(key)){edges.add(key);tube(p,nodes[best],lean?0.02+rnd()*0.026:0.014,M.yellow); if(lean&&i%4===0){const mid=p.clone().add(nodes[best]).multiplyScalar(0.5);tube(mid,nodes[(i+7)%nNodes],0.013,M.yellowThin)}}
  if(i%5===0){const k2='0-'+i;if(!edges.has(k2)){edges.add(k2);tube(p,nodes[0],lean?0.034:0.014,lean?M.yellow:M.yellowThin)}}
  if(!lean&&i%2===0)tube(p,nodes[(i+5)%nNodes],0.01,M.yellowThin); // web berantakan awal
 });
 // pusat Tokyo: gumpalan kuning + oat
 const c=sph(0.16,M.yellow,0,0,0.03,g);c.scale.set(1.25,1,0.45);
 nodes.forEach((p,i)=>{oatFlake(g,p.x,p.y,0.035,i===0?1.25:0.95);
  const dot=sph(0.045,M.yellow,p.x,p.y,0.02,g);dot.scale.z=0.5;dot.castShadow=false});
 return g;
}
function petri(parent,x,y,z,R=2.35,tiltX=-0.42,lean=true){
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.x=tiltX;parent.add(g);
 const agar=cyl(R,R,0.09,M.agar,0,0,0,g,44);agar.rotation.x=Math.PI/2;
 const rim=mesh(new THREE.TorusGeometry(R,0.075,12,52),M.glass,0,0,0.05,g);
 const wall=cyl(R+0.03,R+0.03,0.22,M.glass,0,0,-0.02,g,44);wall.rotation.x=Math.PI/2;wall.castShadow=false;
 network(g,0,0,0.075,R*0.86,36,lean,0);
 // pin label TOKYO di pusat
 cyl(0.016,0.016,0.34,M.red,0,0.16,0.14,g,8);sph(0.055,M.red,0,0.35,0.14,g);
 return g;
}
function microscope(parent,x,y,z,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 box(0.62,0.09,0.44,M.dark,0,0.045,0,g); // base
 const armB=box(0.13,0.95,0.16,M.dark,-0.2,0.55,-0.1,g);armB.rotation.z=0.18;
 box(0.58,0.05,0.46,M.metal,0.02,0.42,0,g); // stage
 box(0.3,0.015,0.2,M.glass,0.02,0.455,0,g); // slide kaca
 const tube=cyl(0.085,0.095,0.72,M.dark,0.05,0.92,0,g,16);tube.rotation.z=0.32;
 cyl(0.055,0.055,0.16,M.metal,0.17,1.28,0,g,12).rotation.z=0.32; // eyepiece
 cyl(0.045,0.065,0.18,M.steel,-0.06,0.6,0,g,12).rotation.z=0.32; // objective
 for(const sd of[-1,1]){const knob=cyl(0.09,0.09,0.06,M.dark,-0.2,0.62,sd*0.16,g,14);knob.rotation.x=Math.PI/2}
 const mirror=cyl(0.11,0.11,0.025,M.steel,0.02,0.2,0,g,16);mirror.rotation.x=0.7;
 return g}
function bottle(parent,x,y,z,col,h=0.5,r=0.13){const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);
 cyl(r,r,h,mat(col,0.25,0.05),0,h/2,0,g,14);cyl(r*0.45,r*0.6,0.16,M.glass,0,h+0.07,0,g,12);
 cyl(r*0.5,r*0.5,0.07,M.dark,0,h+0.18,0,g,12);box(r*1.3,h*0.42,0.02,M.white,0,h*0.48,r+0.005,g);return g}
function stool(parent,x,z){const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);
 cyl(0.42,0.42,0.09,M.teal,0,0.78,0,g,20);cyl(0.05,0.05,0.72,M.metal,0,0.4,0,g,10);
 for(let i=0;i<4;i++){const a=i*Math.PI/2+0.4;const leg=cyl(0.03,0.03,0.55,M.metal,Math.cos(a)*0.3,0.06,Math.sin(a)*0.3,g,8);leg.rotation.z=Math.cos(a)*1.25;leg.rotation.x=-Math.sin(a)*1.25}
 return g}
// SET A lab Hokkaido
const lab=new THREE.Group();scene.add(lab);
{const fl=mesh(new THREE.CircleGeometry(36,44),M.floor,0,-0.02,2,lab);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
 box(26,9,0.4,M.wall,0,4.5,-8.2,lab);box(26,1.1,0.45,M.wall2,0,0.55,-8.15,lab);
 // jendela + cahaya
 for(let i=0;i<3;i++){box(2.6,3.0,0.12,M.glassDark,-7.5+i*3.4,4.6,-7.95,lab);
  box(2.8,0.14,0.16,M.white,-7.5+i*3.4,6.15,-7.9,lab);box(0.12,3.0,0.16,M.white,-7.5+i*3.4,4.6,-7.9,lab)}
 // rak botol kanan
 for(let s=0;s<3;s++){box(4.6,0.1,0.7,M.wood2,7.6,2.2+s*1.25,-7.6,lab);
  for(let i=0;i<7;i++)bottle(lab,5.7+i*0.62,2.25+s*1.25,-7.6,['#2a7a9e','#7ab648','#c46a2a','#8e4a8e','#2a5a8e','#b02e24','#12808a'][i%7],0.42+rnd()*0.25,0.11+rnd()*0.05)}
 // meja bench panjang + kabinet
 box(11,0.18,2.2,M.bench,0,1.02,-3.4,lab);box(10.6,0.95,1.9,M.benchSide,0,0.5,-3.5,lab);
 for(let i=0;i<5;i++){box(1.8,0.7,0.06,M.metal,-4.2+i*2.1,0.52,-2.52,lab);box(0.5,0.06,0.08,M.dark,-4.2+i*2.1,0.72,-2.47,lab)}
 // petri raksasa di stand miring (pusat cerita)
 petri(lab,0.85,2.55,-3.55,2.3,-0.4,true);
 box(0.18,1.5,0.18,M.metal,-0.9,1.75,-3.95,lab);box(0.18,1.5,0.18,M.metal,2.6,1.75,-3.95,lab);
 box(3.9,0.14,0.5,M.dark,0.85,1.12,-3.7,lab);
 microscope(lab,-3.6,1.11,-3.3,0.35);microscope(lab,4.6,1.11,-3.5,-0.3);
 bottle(lab,-4.7,1.11,-3.8,'#2a7a9e',0.62,0.17);bottle(lab,-5.25,1.11,-3.4,'#c46a2a',0.5,0.14);
 bottle(lab,5.6,1.11,-3.2,'#7ab648',0.55,0.15);
 // tumpukan petri kecil + oat jar di meja
 for(let i=0;i<3;i++){const p=cyl(0.42,0.42,0.07,M.glass,-2.2,1.15+i*0.09,-3.0,lab,26)}
 for(let i=0;i<8;i++)oatFlake(lab,-1.4+rnd()*0.8,1.14,-2.9+rnd()*0.5,0.9);
 board('PHYSARUM',-6.3,3.1,-5.6,0.3,0.95,lab,'NO BRAIN');
 board('TOKYO RAIL?',6.4,3.0,-5.4,-0.3,0.9,lab,'36 OAT CITIES');
 stool(lab,-3.4,-1.7);stool(lab,4.2,-1.8);
 // lampu gantung
 for(let i=0;i<3;i++){cyl(0.025,0.025,1.6,M.dark,-4+i*4,7.4,-3.4,lab,8);
  const shade=mesh(new THREE.ConeGeometry(0.55,0.5,20,1,true),M.teal,-4+i*4,6.5,-3.4,lab);
  const bulb=sph(0.16,M.lamp,-4+i*4,6.32,-3.4,lab);bulb.castShadow=false}
}
// kereta Yamanote realistis: bodi perak garis hijau, jendela, pintu, pantograf, bogie roda
const trains=[];
function train(parent,x,y,z,ry=0,cars=3,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;g.scale.setScalar(s);parent.add(g);
 for(let c=0;c<cars;c++){const car=new THREE.Group();car.position.x=c*3.15;g.add(car);
  box(3.0,1.05,1.05,M.trainBody,0,0.78,0,car);
  box(3.02,0.3,1.07,M.green,0,0.62,0,car); // garis hijau Yamanote
  box(3.0,0.16,0.95,M.metal,0,1.38,0,car); // atap
  for(let i=0;i<5;i++)box(0.42,0.42,0.04,M.glassDark,-1.15+i*0.58,1.02,0.54,car);
  for(let i=0;i<5;i++)box(0.42,0.42,0.04,M.glassDark,-1.15+i*0.58,1.02,-0.54,car);
  for(const dx of[-0.85,0.85]){box(0.55,0.95,0.045,M.steel,dx,0.72,0.545,car);box(0.04,0.95,0.05,M.dark,dx,0.72,0.55,car)}
  box(0.06,0.5,0.8,M.glassDark,1.52,0.95,0,car); // kabin depan
  // pantograf
  const p1=box(0.7,0.05,0.05,M.dark,0,1.72,0,car);p1.rotation.z=0.5;
  const p2=box(0.7,0.05,0.05,M.dark,0,1.72,0,car);p2.rotation.z=-0.5;
  box(0.85,0.05,0.3,M.dark,0,1.92,0,car);
  // bogie + roda menempel rel
  for(const dx of[-1.05,1.05]){box(0.85,0.22,0.8,M.dark,dx,0.18,0,car);
   for(const dz of[-0.36,0.36])for(const wx of[-0.28,0.28]){const wh=cyl(0.17,0.17,0.09,M.dark,dx+wx,0.17,dz,car,16);wh.rotation.x=Math.PI/2}}
 }
 trains.push({g,x0:x,ph:rnd()*6});return g}
function track(parent,x,y,z,len,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 box(len,0.14,1.5,M.concrete,0,-0.07,0,g);
 for(let i=0;i<Math.floor(len/0.55);i++)box(0.32,0.07,1.25,M.sleeper,-len/2+0.3+i*0.55,0.035,0,g);
 for(const dz of[-0.36,0.36])box(len,0.09,0.09,M.rail,0,0.11,dz,g);
 return g}
function building(parent,x,z,w,h,d,ry=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;parent.add(g);
 box(w,h,d,M.bldg,0,h/2,0,g);box(w+0.15,0.18,d+0.15,M.concrete,0,h+0.09,0,g);
 cyl(0.05,0.05,0.9,M.metal,w*0.3,h+0.6,0,g,8);return g}
// SET B Tokyo mini x-40
const tokyo=new THREE.Group();tokyo.position.x=-40;scene.add(tokyo);
{const fl=mesh(new THREE.CircleGeometry(36,44),M.street,0,-0.02,2,tokyo);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
 const pos=[[-8.5,-6.5,2.6,6.5],[-5,-7.5,2.2,4.6],[5.2,-7.2,2.8,7.2],[8.6,-6.2,2.3,5.2],[-9.5,-2.5,2.0,3.8],[9.6,-2.2,2.1,4.2],[-6.8,-4.6,1.9,3.4],[7.0,-4.8,2.0,3.9]];
 pos.forEach(([x,z,w,h])=>building(tokyo,x,z,w,h,2.0,(rnd()-0.5)*0.3));
 // rel layang + tiang + kabel
 track(tokyo,0,2.05,-3.6,24,0);
 for(let i=0;i<7;i++){cyl(0.16,0.2,2.0,M.concrete,-9+i*3,1.0,-3.6,tokyo,12);box(1.7,0.22,0.3,M.concrete,-9+i*3,1.92,-3.6,tokyo)}
 for(let i=0;i<8;i++){cyl(0.05,0.06,3.6,M.metal,-10.5+i*3,3.8,-4.5,tokyo,8);box(1.5,0.07,0.07,M.metal,-10.5+i*3,5.35,-4.15,tokyo)}
 const wireMat=new THREE.LineBasicMaterial({color:'#222222'});
 for(const dz of[-3.85,-3.35]){const lg=new THREE.BufferGeometry().setFromPoints([V(-12,5.35,dz),V(12,5.35,dz)]);tokyo.add(new THREE.Line(lg,wireMat))}
 train(tokyo,-3.2,2.22,-3.6,0,3,1.0);
 // peron stasiun
 box(9,0.5,1.8,M.concrete,0,0.25,-1.35,tokyo);box(9,0.09,0.35,M.yellow,0,0.53,-0.62,tokyo);
 for(let i=0;i<4;i++)cyl(0.07,0.07,2.2,M.metal,-3.6+i*2.4,1.6,-1.9,tokyo,10);
 box(3.2,0.12,2.2,M.teal,-3.4,2.78,-1.5,tokyo);box(3.2,0.12,2.2,M.teal,3.4,2.78,-1.5,tokyo);
 board('TOKYO',-6.2,3.2,-5.2,0.3,0.95,tokyo,'YAMANOTE LINE');
 board('RAIL MAP',6.4,3.1,-5.0,-0.3,0.9,tokyo,'HUMAN BUILT');
 for(let i=0;i<10;i++){const lampPost=cyl(0.045,0.055,2.6,M.metal,-9+i*2,1.3,1.8,tokyo,8);const b=sph(0.14,M.lamp,-9+i*2,2.68,1.8,tokyo);b.castShadow=false}
}
// SET C agar geografi x+40: masker cahaya air/gunung, web menyebar
const agarSet=new THREE.Group();agarSet.position.x=40;scene.add(agarSet);
let spreadSheet=null;
{const fl=mesh(new THREE.CircleGeometry(36,44),M.floor,0,-0.02,2,agarSet);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
 box(24,8,0.4,M.wall2,0,4,-8.2,agarSet);
 box(11,0.18,3.4,M.bench,0,1.0,-3.6,agarSet);box(10.6,0.95,3.0,M.benchSide,0,0.48,-3.7,agarSet);
 petri(agarSet,0.4,2.75,-3.9,2.55,-0.38,false); // web berantakan belum lean
 // gunung + air mini di sisi (geografi yang dihindari)
 for(let i=0;i<5;i++){const mt=mesh(new THREE.ConeGeometry(0.85+rnd()*0.5,1.5+rnd()*0.9,7),M.rock,-6.2+i*1.15,1.85,-4.6-(i%2)*0.7,agarSet);
  const cap=mesh(new THREE.ConeGeometry(0.34,0.55,7),M.white,-6.2+i*1.15,2.75,-4.6-(i%2)*0.7,agarSet)}
 const sea=box(4.6,0.14,2.6,M.water,6.3,1.16,-3.9,agarSet);
 for(let i=0;i<12;i++){const wv=box(0.7,0.05,0.12,M.white,4.5+rnd()*3.6,1.26,-4.9+rnd()*2,agarSet);wv.rotation.y=rnd()*0.6}
 // berkas cahaya masker dari lampu atas ke gunung/air
 for(const bx of[-4.6,6.3]){const beam=mesh(new THREE.ConeGeometry(1.7,4.6,20,1,true),
   new THREE.MeshBasicMaterial({color:'#ffe9a8',transparent:true,opacity:0.20,side:THREE.DoubleSide,depthWrite:false}),bx,4.3,-4.1,agarSet);
  beam.castShadow=false;cyl(0.3,0.42,0.4,M.dark,bx,6.7,-4.1,agarSet,14);const b=sph(0.2,M.lamp,bx,6.45,-4.1,agarSet);b.castShadow=false}
 board('LIGHT MASK',-6.4,3.2,-5.8,0.3,0.9,agarSet,'WATER + MOUNTAINS');
 board('SPREADING',6.5,3.1,-5.6,-0.3,0.9,agarSet,'EVERY ROUTE');
 microscope(agarSet,-4.4,1.09,-3.2,0.4);bottle(agarSet,4.8,1.09,-3.0,'#2a7a9e',0.55,0.15);
 stool(agarSet,-3.2,-1.6);stool(agarSet,3.8,-1.7);
 spreadSheet=sph(1.0,new THREE.MeshStandardMaterial({color:'#f2d84a',transparent:true,opacity:0.4,roughness:0.5,emissive:'#8a6a00',emissiveIntensity:0.3}),0.4,2.75,-3.55,agarSet);
 spreadSheet.scale.set(0.4,0.32,0.12);spreadSheet.castShadow=false;
}
// SET D simpang rel model x+80: jalur putus -> reroute
const junction=new THREE.Group();junction.position.x=80;scene.add(junction);
{const fl=mesh(new THREE.CircleGeometry(36,44),M.street,0,-0.02,2,junction);fl.rotation.x=-Math.PI/2;fl.castShadow=false;
 building(junction,-8.6,-6.4,2.6,6.0,2.0,0.2);building(junction,8.7,-6.3,2.5,5.4,2.0,-0.2);
 building(junction,-6.4,-7.6,2.1,4.2,2.0,0);building(junction,6.5,-7.7,2.2,4.8,2.0,0);
 track(junction,0,1.55,-4.4,24,0);            // jalur utama atas
 track(junction,-3.5,0.55,-2.2,15,0.32);      // jalur cadangan miring
 track(junction,4.5,0.55,-2.4,13,-0.28);
 for(let i=0;i<6;i++)cyl(0.16,0.2,1.5,M.concrete,-8.5+i*3.4,0.75,-4.4,junction,12);
 // celah putus di jalur utama: rel bengkok terangkat + tanda
 const bent=box(1.7,0.09,0.09,M.rail,1.4,1.85,-4.05,junction);bent.rotation.z=0.5;
 const bent2=box(1.7,0.09,0.09,M.rail,2.6,1.8,-4.75,junction);bent2.rotation.z=-0.42;
 box(0.9,0.5,0.08,M.red,2.0,2.5,-4.4,junction);cyl(0.04,0.04,0.9,M.metal,2.0,1.95,-4.4,junction,8);
 train(junction,-3.4,0.72,-1.5,0.18,2,0.92); // kereta reroute jalur cadangan
 board('LINK BREAKS',-6.3,3.3,-5.4,0.3,0.92,junction,'BACKUP ROUTE');
 board('FAULT TOLERANT',6.5,3.2,-5.2,-0.3,0.88,junction,'STILL CONNECTED');
 // papan jaringan fisik tabung kuning di stand
 building(junction,0.2,-7.8,3.2,5.6,2.0,0);building(junction,-4.6,-7.4,2.4,4.4,2.0,0.15);building(junction,4.8,-7.4,2.4,4.8,2.0,-0.15);
}
// ---- prop dipegang: MANDAT jari menutup gagang ----
function gripFingers(g,x,y,z,ry=0,spread=0.16){
 // 3 jari kapsul melengkung melingkari gagang + jempol seberang (mitten menutup)
 const fg=new THREE.Group();fg.position.set(x,y,z);fg.rotation.y=ry;g.add(fg);
 for(let i=0;i<3;i++){const f=mesh(new THREE.CapsuleGeometry(0.031,0.085,4,10),M.finger,-spread/2+i*spread/2,0.02,0.075,fg);
  f.rotation.x=1.15;f.rotation.z=0.25;
  const tip=sph(0.033,M.finger,-spread/2+i*spread/2,-0.055,0.015,fg)}
 const thumb=mesh(new THREE.CapsuleGeometry(0.034,0.085,4,10),M.finger,spread*0.75,-0.01,-0.07,fg);
 thumb.rotation.x=-1.0;thumb.rotation.z=-0.6;
 return fg;
}
const tweezers=new THREE.Group();scene.add(tweezers);
{for(const sd of[-1,1]){const a=box(0.035,0.68,0.07,M.steel,sd*0.04,0,0,tweezers);a.rotation.z=sd*0.07;
  for(let i=0;i<4;i++)box(0.055,0.03,0.1,M.metal,sd*0.045,0.18-i*0.09,0,tweezers)} // gerigi grip
 box(0.13,0.09,0.1,M.metal,0,0.42,0,tweezers);
 oatFlake(tweezers,0,-0.44,0,1.15); // oat terjepit ujung
 gripFingers(tweezers,0,0.12,0,0,0.15)}
const oatJar=new THREE.Group();scene.add(oatJar);
{cyl(0.24,0.24,0.62,M.glass,0,0,0,oatJar,22);
 cyl(0.21,0.21,0.46,M.oat2,0,-0.05,0,oatJar,20);
 for(let i=0;i<14;i++)oatFlake(oatJar,(rnd()-0.5)*0.3,0.2+rnd()*0.08,(rnd()-0.5)*0.3,0.85);
 cyl(0.26,0.26,0.1,M.red,0,0.37,0,oatJar,22);
 for(let i=0;i<12;i++){const rib=box(0.03,0.1,0.03,M.red,Math.cos(i/12*6.28)*0.26,0.37,Math.sin(i/12*6.28)*0.26,oatJar)}
 box(0.3,0.24,0.02,M.white,0,0.02,0.245,oatJar);
 gripFingers(oatJar,-0.2,-0.05,0.1,0.7,0.2);gripFingers(oatJar,0.2,-0.05,0.1,-0.7,0.2)}
const magnifier=new THREE.Group();scene.add(magnifier);
{const rim=mesh(new THREE.TorusGeometry(0.34,0.045,12,36),M.metal,0,0.42,0,magnifier);
 const lens=cyl(0.32,0.32,0.02,M.glass,0,0.42,0,magnifier,32);lens.rotation.x=Math.PI/2;
 cyl(0.05,0.06,0.55,M.wood,0,-0.18,0,magnifier,12);
 for(let i=0;i<3;i++){const ring=mesh(new THREE.TorusGeometry(0.058,0.014,8,16),M.metal,0,-0.32+i*0.14,0,magnifier);ring.rotation.x=Math.PI/2}
 gripFingers(magnifier,0,-0.2,0,0,0.14)}
const clipboard=new THREE.Group();scene.add(clipboard);
{box(0.42,0.58,0.04,M.wood2,0,0,0,clipboard);box(0.36,0.5,0.02,M.white,0,0,0.032,clipboard);
 box(0.17,0.07,0.05,M.metal,0,0.31,0.03,clipboard);
 // sketsa peta rel di kertas: garis + node
 const lm=new THREE.LineBasicMaterial({color:'#2a5a8e'});
 const pts=[V(-0.13,-0.18,0.05),V(-0.05,0.02,0.05),V(0.04,-0.1,0.05),V(0.13,0.14,0.05),V(0.02,0.2,0.05),V(-0.12,0.1,0.05),V(-0.05,0.02,0.05)];
 clipboard.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),lm));
 for(const p of pts)sph(0.016,M.red,p.x,p.y,0.055,clipboard);
 gripFingers(clipboard,-0.19,-0.08,0.03,0.5,0.15);gripFingers(clipboard,0.19,-0.08,0.03,-0.5,0.15)}
const pointer=new THREE.Group();scene.add(pointer);
{cyl(0.022,0.03,0.95,M.steel,0,0.28,0,pointer,10);sph(0.045,M.red,0,0.78,0,pointer);
 cyl(0.045,0.05,0.3,M.dark,0,-0.28,0,pointer,12);gripFingers(pointer,0,-0.28,0,0,0.13)}
function holdProp(c,prop,dx=0,dy=1.02,dz=0.5,grip=0.17){prop.visible=true;const P=Lw(c,dx,dy,dz);
 prop.position.copy(P);prop.rotation.set(0,c.root.rotation.y,0);
 arm(c,'Left',P.clone().add(dirW(c,grip,0,0.02)),dirW(c,1,-0.5,0));
 arm(c,'Right',P.clone().add(dirW(c,-grip,0,0.02)),dirW(c,-1,-0.5,0))}
function holdOne(c,prop,s='Right',dx=0,dy=1.05,dz=0.5){prop.visible=true;const P=Lw(c,dx,dy,dz);
 prop.position.copy(P);prop.rotation.set(0,c.root.rotation.y,0);
 arm(c,s,P.clone(),dirW(c,s==='Left'?1:-1,-0.5,0))}
// ---- kamera MANDAT PERSIS SKILL ----
let focus=V(0,1.4,0),shadowR=11,bangAt=null,cardAt=null,dofAp=0.0012;
let curRoll=0;function look(p,tg,fov=44,roll=0){curRoll=roll;camera.position.copy(p);camera.up.set(0,1,0);camera.lookAt(tg);if(roll)camera.rotateZ(roll);camera.fov=fov;camera.aspect=WW/HH;camera.updateProjectionMatrix();focus=tg.clone()}
const SHOTS=[];const shot=(li,fn)=>SHOTS.push({t0:li===0?0:L(li)-0.08,li,fn});
function prog(t,li){const a=li===0?0:L(li)-0.08,b=li<21?L(li+1)-0.08:DUR;return clamp((t-a)/Math.max(0.1,b-a))}
function camMove(t,li,pa,pb,ta,tb,fov=44,roll=0,fovB=null){const u=eio(prog(t,li));look(vl(pa,pb,u),vl(ta,tb,u),fovB===null?fov:fov+(fovB-fov)*u,roll)}
function whipMove(t,li,pa,pb,ta,tb){const el=t-(li===0?0:L(li)-0.08);const w=Math.min(1,0.14*(0.35*prog(t,li)+0.65*eio(prog(t,li)))+0.86*ease((el-0.95)/0.28)); // whip 0,28dtk TANPA hold + roll
 look(vl(pa,pb,w),vl(ta,tb,w),44,(w>0&&w<1)?0.055*Math.sin(w*Math.PI):0)}
function snapMove(t,li,pa,pb,ta,tb){const el=t-(L(li)-0.08);const snap=ease(el/0.25),push=eio(prog(t,li));
 look(vl(pa,pb,push),vl(ta,tb,push),52-19*snap-3*push,0)} // ECU snap-zoom fov 52->30
function dollyZoom(t,li,pa,pb,ta,tb){const u=eio(prog(t,li));look(vl(pa,pb,u),vl(ta,tb,u),50-17*u,0.05+0.025*u)} // mundur + fov menyempit + Dutch
function hideAll(){ALL.forEach(c=>c.root.visible=false);bangAt=null;cardAt=null;
 tweezers.visible=false;oatJar.visible=false;magnifier.visible=false;clipboard.visible=false;pointer.visible=false}
function duo(x1,z1,x2,z2,ry1,ry2){place(yuki,x1,z1,ry1);place(ren,x2,z2,ry2)}
// 1 CRANE-DOWN sudut tinggi -> hero (hook frame0, kartu+caption langsung)
shot(0,t=>{hideAll();duo(-0.85,0.95,1.05,-0.1,0.35,-0.55);idle(yuki,t);idle(ren,t);face(yuki,'grin');face(ren,'wide');
 pointAt(yuki,V(0.85,2.9,-3.4));holdProp(ren,clipboard,0,0.98,0.48);
 crowd.slice(0,2).forEach((c,i)=>{place(c,3.3+i*1.2,-2.0-i*0.4,-0.5);idle(c,t);face(c,'wide')});
 camMove(t,0,V(-2.3,3.7,6.5),V(-0.2,1.5,4.35),V(0.3,1.9,-2.6),V(0.15,1.55,-2.2),52,0,45);shadowR=14;dofAp=0.0009;cardAt=['BRAINLESS BLOB!',300,104,'#ffe36b']});
// 2 HERO low-angle push-in DOF dangkal
shot(1,t=>{hideAll();duo(-1.15,-1.1,0.75,-0.15,-0.55,2.5);idle(yuki,t);idle(ren,t);face(ren,'smug');face(yuki,'calm');
 holdProp(ren,clipboard,0,1.0,0.5);holdOne(yuki,pointer,'Right',-0.15,1.0,0.5);
 camMove(t,1,V(0.7,0.72,4.9),V(0.55,0.92,3.95),V(0.45,1.62,-1.6),V(0.4,1.66,-1.9),45);shadowR=10;dofAp=0.0018;bangAt=headC(ren).add(V(0.3,0.5,0));cardAt=['NO BRAIN?',312,112,'#ffe36b']});
// 3 OTS insert: bahu Yuki foreground, petri tajam
shot(2,t=>{hideAll();duo(-1.35,1.15,1.5,-0.9,2.85,-0.7);idle(yuki,t);idle(ren,t);face(yuki,'grin');face(ren,'wide');
 pointAt(yuki,V(0.85,2.7,-3.4));holdProp(ren,oatJar,0,0.95,0.5);
 camMove(t,2,V(-2.15,1.85,3.6),V(-1.9,1.8,2.95),V(0.7,2.15,-3.2),V(0.8,2.25,-3.4),42);shadowR=10;dofAp=0.0016;cardAt=['FOLLOWED FOOD',300,100,'#7fe8a8']});
// 4 ECU snap-zoom pinset jepit oat
shot(3,t=>{hideAll();duo(-0.55,-0.5,1.25,-1.2,0.5,-0.75);idle(yuki,t);idle(ren,t);face(yuki,'grin');face(ren,'wide');
 holdOne(yuki,tweezers,'Right',0.28,1.02,0.55);holdProp(ren,clipboard,0,0.98,0.48);
 snapMove(t,3,V(0.15,1.75,4.9),V(-0.05,1.62,3.85),V(0.1,1.75,-2.2),V(0.05,1.8,-2.4));shadowR=9;dofAp=0.002;cardAt=['2010 HOKKAIDO',300,100,'#7fe8d8']});
// 5 WHIP-PAN antar reaksi
shot(4,t=>{hideAll();duo(-1.25,-0.6,1.0,-0.85,0.55,-0.7);idle(yuki,t);idle(ren,t);face(ren,'shout');face(yuki,'calm');wave(ren,t);
 whipMove(t,4,V(-2.8,1.7,3.8),V(2.4,1.65,3.4),V(-0.6,1.55,-2.0),V(0.4,1.55,-2.1));shadowR=10;dofAp=0.0012;bangAt=headC(ren).add(V(0.32,0.55,0));cardAt=['NO NERVES!',306,108,'#ffe36b']});
// 6 DOLLY-ZOOM + Dutch oh-no
shot(5,t=>{hideAll();duo(-0.6,-0.35,1.15,-1.15,0.4,-0.7);idle(yuki,t);idle(ren,t);face(yuki,'grin');face(ren,'wide');
 holdOne(yuki,magnifier,'Right',0.1,1.15,0.55);
 dollyZoom(t,5,V(0.1,1.5,3.3),V(0.25,1.75,5.4),V(0.2,1.7,-2.2),V(0.3,1.75,-2.5));shadowR=11;dofAp=0.0014;cardAt=['PHYSARUM',312,116,'#ffe36b']});
shot(6,t=>{hideAll();duo(-1.3,1.0,1.55,-0.85,2.8,-0.7);idle(yuki,t);idle(ren,t);face(yuki,'grin');face(ren,'wide');
 pointAt(ren,V(0.85,2.8,-3.4),'Left');
 camMove(t,6,V(2.5,1.9,3.7),V(2.2,1.85,3.0),V(0.7,2.2,-3.2),V(0.8,2.3,-3.4),42);shadowR=10;dofAp=0.0016;cardAt=['36 OAT CITIES',300,100,'#ffe36b']});
shot(7,t=>{hideAll();duo(-1.2,-0.8,0.8,-0.3,0.5,-0.65);idle(yuki,t);idle(ren,t);face(ren,'smug');face(yuki,'grin');
 holdProp(ren,oatJar,0,0.98,0.52);
 camMove(t,7,V(0.65,0.78,4.8),V(0.5,0.95,3.9),V(0.4,1.6,-1.7),V(0.35,1.64,-2.0),45);shadowR=10;dofAp=0.0018;cardAt=['STARTED ON TOKYO?',292,84,'#ffffff']});
shot(8,t=>{hideAll();duo(38.6,-0.5,40.95,-1.15,0.55,-0.7);idle(yuki,t);idle(ren,t);face(yuki,'grin');face(ren,'wide');
 pointAt(yuki,V(35.4,2.6,-4.4));holdOne(ren,pointer,'Left',-0.1,1.0,0.5);
 snapMove(t,8,V(40.2,2.0,4.7),V(39.95,1.9,3.5),V(39.9,1.95,-2.6),V(39.9,2.0,-2.9));shadowR=10;dofAp=0.0018;cardAt=['LIGHT BLOCKED',300,100,'#ffe36b']});
shot(9,t=>{hideAll();duo(38.5,0.5,41.1,0.0,0.35,-0.5);idle(yuki,t);idle(ren,t);face(yuki,'grin');face(ren,'wide');
 crowd.slice(0,3).forEach((c,i)=>{place(c,36.9+i*1.25,-0.9-i*0.4,0.4);idle(c,t);face(c,'wide')});
 camMove(t,9,V(36.8,5.0,8.6),V(39.9,2.5,6.0),V(40,2.0,-3.2),V(40,2.05,-3.6),52,0,46);shadowR=15;dofAp=0.0009;cardAt=['SPREAD EVERYWHERE',290,84,'#7fe8a8']});
shot(10,t=>{hideAll();duo(38.7,-0.6,40.85,-1.05,0.55,-0.7);idle(yuki,t);idle(ren,t);face(ren,'smug');face(yuki,'calm');wave(ren,t);
 whipMove(t,10,V(37.3,1.75,3.8),V(42.2,1.65,3.4),V(39.3,1.6,-2.2),V(40.3,1.6,-2.3));shadowR=10;dofAp=0.0012;cardAt=['MESSY WEB?',308,108,'#ffe36b']});
shot(11,t=>{hideAll();duo(-0.55,-0.45,1.2,-1.15,0.5,-0.75);idle(yuki,t);idle(ren,t);face(yuki,'grin');face(ren,'wide');
 holdOne(yuki,magnifier,'Right',0.08,1.2,0.55);
 snapMove(t,11,V(0.2,1.85,4.9),V(0.0,1.72,3.9),V(0.3,1.95,-2.4),V(0.35,2.0,-2.6));shadowR=9;dofAp=0.002;cardAt=['BUSY TUBES THICKENED',284,76,'#7fe8a8']});
shot(12,t=>{hideAll();duo(-1.5,0.5,1.45,0.0,0.3,-0.5);idle(yuki,t);idle(ren,t);face(yuki,'grin');face(ren,'wide');
 pointAt(yuki,V(0.85,2.8,-3.4));holdProp(ren,clipboard,0,0.98,0.48);
 crowd.slice(0,3).forEach((c,i)=>{place(c,-3.9+i*1.2,-1.6-i*0.4,0.4);idle(c,t);face(c,'grin')});
 camMove(t,12,V(3.6,4.9,8.6),V(0.1,2.4,6.0),V(0.2,2.0,-3.0),V(0.2,2.0,-3.4),52,0,46);shadowR=15;dofAp=0.0009;cardAt=['26 HOURS',314,118,'#ffe36b']});
shot(13,t=>{hideAll();duo(-41.3,0.55,-38.8,0.05,0.55,-0.75);idle(yuki,t);idle(ren,t);face(ren,'wide');face(yuki,'grin');
 pointAt(ren,V(-40,2.9,-3.6),'Left');
 dollyZoom(t,13,V(-40,1.7,4.1),V(-39.85,2.05,6.2),V(-40,1.95,-2.4),V(-40,2.0,-2.7));shadowR=12;dofAp=0.0014;bangAt=headC(ren).add(V(0.32,0.55,0));cardAt=['TOKYO RAIL!',306,110,'#7fe8d8']});
shot(14,t=>{hideAll();duo(78.6,0.35,81.0,-0.35,0.5,-0.65);idle(yuki,t);idle(ren,t);face(yuki,'grin');face(ren,'wide');
 pointAt(yuki,V(82,1.9,-4.4));holdProp(ren,clipboard,0,0.98,0.48);
 camMove(t,14,V(79.9,2.3,5.2),V(79.95,2.05,4.2),V(79.9,1.75,-2.8),V(79.95,1.78,-3.1),46);shadowR=11;dofAp=0.0016;cardAt=['BACKUP ROUTES',298,96,'#7fe8a8']});
shot(15,t=>{hideAll();duo(-1.25,-0.55,0.95,-1.05,0.5,-0.7);idle(yuki,t);idle(ren,t);face(yuki,'grin');face(ren,'calm');
 holdOne(yuki,pointer,'Right',0.05,1.05,0.52);
 camMove(t,15,V(-0.15,0.8,4.85),V(-0.25,0.98,3.95),V(-0.05,1.64,-1.9),V(-0.08,1.68,-2.2),45);shadowR=10;dofAp=0.0018;cardAt=['NOT IDENTICAL',300,100,'#ffffff']});
shot(16,t=>{hideAll();duo(-1.2,-0.6,1.0,-0.9,0.55,-0.7);idle(yuki,t);idle(ren,t);face(ren,'smug');face(yuki,'calm');wave(ren,t);
 whipMove(t,16,V(-2.8,1.7,3.8),V(2.4,1.65,3.4),V(-0.6,1.55,-2.0),V(0.4,1.55,-2.1));shadowR=10;dofAp=0.0012;cardAt=['HIRE SLIME?',308,108,'#ffe36b']});
shot(17,t=>{hideAll();duo(-0.6,-0.4,1.1,-1.1,0.4,-0.7);idle(yuki,t);idle(ren,t);face(yuki,'grin');face(ren,'grin');
 holdOne(yuki,magnifier,'Right',0.1,1.18,0.55);holdProp(ren,clipboard,0,0.98,0.48);
 camMove(t,17,V(0.15,0.78,4.8),V(0.05,0.95,3.9),V(0.15,1.64,-1.9),V(0.12,1.68,-2.2),45);shadowR=10;dofAp=0.0018;cardAt=['SMARTER DESIGN',296,94,'#7fe8d8']});
shot(18,t=>{hideAll();duo(-0.55,-0.45,1.2,-1.15,0.5,-0.75);idle(yuki,t);idle(ren,t);face(yuki,'grin');face(ren,'wide');
 holdOne(yuki,tweezers,'Right',0.28,1.04,0.55);
 snapMove(t,18,V(0.2,1.9,4.9),V(0.0,1.78,3.9),V(0.35,2.0,-2.4),V(0.4,2.05,-2.6));shadowR=9;dofAp=0.002;cardAt=['FLOW STRENGTHENS',292,86,'#7fe8a8']});
shot(19,t=>{hideAll();duo(-1.15,-0.5,0.95,-0.95,0.5,-0.7);idle(yuki,t);idle(ren,t);face(ren,'wide');face(yuki,'calm');
 holdProp(ren,oatJar,0,0.98,0.52);
 dollyZoom(t,19,V(0,1.5,3.35),V(0.15,1.78,5.5),V(0.05,1.72,-2.1),V(0.15,1.76,-2.4));shadowR=11;dofAp=0.0014;cardAt=['FOUND THE BALANCE?',290,84,'#ffe36b']});
shot(20,t=>{hideAll();duo(-0.5,-0.35,0.9,-1.2,0.32,-0.55);idle(yuki,t);idle(ren,t);face(yuki,'grin');face(ren,'grin');
 holdOne(yuki,tweezers,'Right',0.28,1.0,0.55);
 camMove(t,20,V(0.15,0.85,4.15),V(0.05,1.0,3.35),V(0.1,1.66,-1.9),V(0.12,1.7,-2.15),45);shadowR=10;dofAp=0.0018;cardAt=['HUNGER BUILT IT',296,96,'#ffe36b']});
shot(21,t=>{hideAll();duo(-0.9,0.5,1.0,0.0,0.2,-0.4);idle(yuki,t);idle(ren,t);face(yuki,'grin');face(ren,'grin');wave(yuki,t);wave(ren,t);
 crowd.forEach((c,i)=>{place(c,-3.8+i*1.3,-0.8-(i%2)*1.0,0.12);idle(c,t);face(c,'grin');wave(c,t+i*0.22)});
 camMove(t,21,V(0,2.2,6.6),V(0,4.2,9.4),V(0.2,1.95,-3.0),V(0.2,1.9,-3.6),50,0,38);shadowR=15;dofAp=0.0009;cardAt=['MAPPED TOKYO!',300,102,'#ffe36b']});
// caption Anton bakar kata-per-kata
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(['brainless','yellow','blob','rebuilt','tokyo','rail','map','brain','yuki','see','because','followed','food','blueprint','twenty','ten','hokkaido','giant','cell','nerves','physarum','polycephalum','hunt','oat','flakes','thirty-six','cities','started','exactly','light','blocked','water','mountains','avoids','spread','everywhere','exploring','route','messy','web','lines','busy','tubes','thickened','useless','disappeared','twenty-six','hours','lean','network','remained','resembles','system','efficiency','cost','backup','routes','links','break','identical','comparable','human-built','engineers','hire','slime','rules','inspired','smarter','design','flow','strengthens','paths','starved','fade','balance','magic','ren','hunger','built','subscribe']);
function caption(t){let w=null,i=-1;for(let k=0;k<ALLW.length;k++)if(t>=ALLW[k].t-0.02){w=ALLW[k];i=k}
 if(!w)return;const nx=ALLW[i+1],end=nx?Math.min(nx.t-0.02,w.e+0.35):w.e+0.35;if(t>end)return;
 const txt=w.w.replace(/["“”]/g,'');const S=WW/1080,p=backOut((t-w.t+0.02)/0.12);
 og.save();og.translate(WW/2,HH*0.72);og.scale(S*(0.82+0.18*p),S*(0.82+0.18*p));
 og.font='104px Anton, sans-serif';og.textAlign='center';og.textBaseline='middle';og.lineJoin='round';
 const k=Math.min(1,840/og.measureText(txt).width);og.scale(k,k);og.lineWidth=22;og.strokeStyle='#000';og.strokeText(txt,0,0);
 og.fillStyle=KEYWORDS.has(txt.toLowerCase().replace(/[^a-z-]/g,''))?'#ffe14d':'#ffffff';og.fillText(txt,0,0);og.restore()}
function cardDraw(t){if(!cardAt)return;const[text,y,sz,colr]=cardAt;const S=WW/1080;og.save();og.translate(WW/2,y*S);og.scale(S,S);og.rotate(-0.03);
 og.font=`${sz}px Anton, sans-serif`;og.textAlign='center';og.textBaseline='middle';og.lineJoin='round';og.lineWidth=sz*0.2;og.strokeStyle='#000';og.strokeText(text,0,0);og.fillStyle=colr;og.fillText(text,0,0);og.restore()}
function bangDraw(t){if(!bangAt)return;const p=bangAt.clone().project(camera);if(p.z>1)return;const x=(p.x+1)/2*WW,y=(1-p.y)/2*HH,S=WW/1080,s=1+0.08*Math.sin(t*30);
 og.save();og.translate(x,y);og.scale(S*s,S*s);og.font='120px Anton, sans-serif';og.textAlign='center';og.textBaseline='middle';og.lineWidth=18;og.strokeStyle='#000';og.strokeText('!',0,0);og.fillStyle='#ffe14d';og.fillText('!',0,0);og.restore()}

// ===== MANDAT 13Des 02:38 (Kondo): pembicara BESAR medium-closeup wajah/lip-sync utuh +
// kamera bergerak terus tanpa diam sedikit pun; whip/snap TANPA hold. Lapisan akhir kamera:
// dialog -> reframe ke pembicara (push-in/orbit/whip-orbit/snap-zoom, wajah ke kamera);
// narator -> gerakan desain shot (crane/ECU/dolly) + drift kontinu anti-plateau.
const CHARMAP={yuki:yuki,ren:ren},WHIPLI=[4, 10, 16],SNAPLI=[8, 11, 18];
function applyMandate(t,li){
 const u=prog(t,li),eu=0.35*u+0.65*eio(u),sp=SPEAKER[li];
 if(sp!=='narr'&&CHARMAP[sp]&&CHARMAP[sp].root.visible){
  const c=CHARMAP[sp];c.root.updateMatrixWorld(true);
  const p=c.root.position.clone(),head=headC(c);
  const dir=camera.position.clone().sub(p);dir.y=0;
  if(dir.lengthSq()<0.01)dir.set(0,0,1);dir.normalize();
  let az=Math.atan2(dir.x,dir.z);const side=(li%2?1:-1);
  az+=side*0.10*(eu-0.5);
  let roll=0.012*Math.sin(u*Math.PI*2+li);
  const el=t-(li===0?0:L(li)-0.08);
  if(WHIPLI.includes(li)){const dur=(li<21?L(li+1)-0.08:DUR)-(li===0?0:L(li)-0.08);
   const w=ease((el-dur*0.38)/0.28);az+=side*0.85*(w-0.5);roll+=0.05*Math.sin(w*Math.PI);}
  let D=lerp(4.15,3.75,eu),fov=lerp(44,41.5,eu);
  if(SNAPLI.includes(li)){const s=ease(el/0.25);fov=lerp(52,39,s)-2.5*eu;D=lerp(4.35,3.85,eu);}
  const ty=p.y+(head.y-p.y)*0.62;
  const target=V(p.x,ty,p.z);
  const camY=lerp(p.y+1.15,p.y+1.32,eu);
  const pos=V(p.x+Math.sin(az)*D,camY,p.z+Math.cos(az)*D);
  c.root.rotation.y=Math.atan2(pos.x-p.x,pos.z-p.z);c.root.updateMatrixWorld(true);
  look(pos,target,fov,roll);
 }else{
  const right=V(1,0,0).applyQuaternion(camera.quaternion);right.y=0;
  if(right.lengthSq()<0.01)right.set(1,0,0);right.normalize();
  const drift=right.multiplyScalar(0.14*(eu-0.5));drift.y=0.05*(eu-0.5);
  const pos=camera.position.clone().add(drift);
  const tg=focus.clone().add(drift.clone().multiplyScalar(0.55));
  look(pos,tg,Math.max(28,camera.fov-1.2*eu),curRoll+0.008*Math.sin(u*Math.PI*2+li));
 }
}
window.__audit=t=>{let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k].t0)i=k;
 SHOTS[i].fn(t);applyMandate(t,i);
 camera.updateMatrixWorld(true);const li=i,sp=SPEAKER[li];let spk=null;
 if(sp!=='narr'&&CHARMAP[sp]&&CHARMAP[sp].root.visible){const c=CHARMAP[sp];c.root.updateMatrixWorld(true);
  const box=new THREE.Box3().setFromObject(c.root),pts=[];
  for(const x of[box.min.x,box.max.x])for(const y of[box.min.y,box.max.y])for(const z of[box.min.z,box.max.z]){
   const v=V(x,y,z).project(camera);pts.push([(v.x+1)/2,(1-v.y)/2]);}
  const head=headC(c),hr=0.3*c.root.scale.x;
  const right=V(1,0,0).applyQuaternion(camera.quaternion);
  const hp=[head.clone().addScaledVector(right,-hr),head.clone().addScaledVector(right,hr),
   head.clone().add(V(0,hr,0)),head.clone().add(V(0,-hr,0))].map(v=>{const q=v.project(camera);return[(q.x+1)/2,(1-q.y)/2];});
  spk={body_h:Math.max(...pts.map(p=>p[1]))-Math.min(...pts.map(p=>p[1])),
   body_y:[Math.min(...pts.map(p=>p[1])),Math.max(...pts.map(p=>p[1]))],
   face_w:Math.abs(hp[1][0]-hp[0][0]),
   face_x:[Math.min(hp[0][0],hp[1][0]),Math.max(hp[0][0],hp[1][0])],
   face_y:[Math.min(hp[2][1],hp[3][1]),Math.max(hp[2][1],hp[3][1])],
   head_y:head.y,box_h:box.max.y-box.min.y,head_pos:head.toArray(),root_pos:c.root.position.toArray(),root_ry:c.root.rotation.y,head_dir:c.head.getWorldDirection(new THREE.Vector3()).toArray()};}
 return{t,li,sp,pos:camera.position.toArray(),target:focus.toArray(),fov:camera.fov,roll:curRoll,spk};};

function render(t){
 let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k].t0)i=k;SHOTS[i].fn(t);applyMandate(t,i);
 const li=lineAt(t),sp=SPEAKER[li];
 if(talking(li,t)){if(sp==='yuki'&&yuki.root.visible)face(yuki,'talk');if(sp==='ren'&&ren.root.visible)face(ren,'talk')}
 ALL.forEach(c=>{if(c.root.visible)SR.updateLimbs(c)});
 pulses.forEach(o=>{const s=1+0.16*Math.sin(t*4.2+o.ph);o.m.scale.x=s;o.m.scale.z=s}); // aliran berdenyut di tabung
 trains.forEach(o=>{o.g.position.x=o.x0+Math.sin(t*0.55+o.ph)*1.6});
 if(spreadSheet){const u=clamp((t-L(9))/Math.max(0.1,L(11)-L(9)));const s=0.4+1.7*ease(u);
  spreadSheet.scale.set(s,s*0.8,0.12);spreadSheet.material.opacity=0.42-0.3*ease(clamp((t-L(11))/3))}
 const f=focus.clone();sun.target.position.copy(f);sun.position.copy(f).addScaledVector(SUNDIR,55);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=130;sc.updateProjectionMatrix();
 // DOF per shot (mandat kamera): fokus ke target shot, aperture sesuai jenis shot
 post.bokeh.enabled=true;post.bokeh.uniforms.focus.value=camera.position.distanceTo(focus);
 post.bokeh.uniforms.aperture.value=dofAp;
 U.uTime.value=t;post.render();
 og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);
 cardDraw(t);bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92);
}
window.DUR=DUR;window.frame=render;window.FL=FL;window.ready=true;
