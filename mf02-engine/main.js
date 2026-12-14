// MF-02 MindFlipHack — Slice Onions Without Crying? Chill Them 15 Minutes!
// Rigged 3D white-head pear-body noodle-limb mitten characters, lit kitchen sets (4 sub-locations),
// Anton word-by-word burned captions, dissolve-dominant cuts, NO music (voice+SFX in mix).
import * as THREE from 'three';
import { makeStickRig } from './stickrig.js';
import { makePost } from './post.js';
const Q=new URLSearchParams(location.search);
const WW=+(Q.get('w')||540),HH=+(Q.get('h')||960);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k;
const eio=x=>{x=clamp(x);const c=x<0.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;return 0.84*c+0.16*x}; // anti-plateau: camera never still
const V=(x,y,z)=>new THREE.Vector3(x,y,z),vl=(a,b,k)=>a.clone().lerp(b,k);
{const f=new FontFace('Anton','url(./film/Anton.ttf)');await f.load();document.fonts.add(f);}
const getJ=async u=>(await fetch(u)).json();
const WORDS=await getJ('./film/words.json'),LINES=await getJ('./film/lines.json');
const FL=LINES.map(l=>({start:l.start,end:l.end,text:l.text,speaker:l.speaker,words:[]}));
for(const w of WORDS){let i=w.line-1;if(i<0||i>=FL.length)i=FL.length-1;FL[i].words.push({w:w.w,t:w.start,e:w.end});}
const L=i=>FL[i].start,DUR=FL[FL.length-1].end+0.3;
const SPEAKER=FL.map(l=>l.speaker);
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};

const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#2e2118');
scene.fog=new THREE.Fog('#3a2a1e',30,90);
const camera=new THREE.PerspectiveCamera(44,WW/HH,0.03,300);
const hemi=new THREE.HemisphereLight('#cfe0f2','#6b4a30',0.9);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',3.0);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0003;sun.shadow.normalBias=0.03;sun.shadow.radius=4;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.8,0.5).normalize();
const fridgeLight=new THREE.PointLight('#7fc4ff',18,9,1.8);scene.add(fridgeLight);
const warmLight=new THREE.PointLight('#ffb36b',10,10,1.8);scene.add(warmLight);
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=0.74;U.uSat.value=1.2;U.uCon.value=1.22;U.uWarm.value=0.07;U.uVig.value=0.55;U.uTeal.value=0.05;
post.bloomPass.threshold=0.95;post.bloomPass.strength=0.25;

// ---------- faces (big expressive, SENDOK AJAIB ref) ----------
const IK='#17141a',EX=82;
const lidEyes=g=>{for(const sd of[-1,1]){g.save();g.beginPath();g.rect(sd*EX-60,-78,120,120);g.clip();g.fillStyle=IK;g.beginPath();g.ellipse(sd*EX+3,-70,27,32,0,0,7);g.fill();g.restore();g.strokeStyle=IK;g.lineWidth=14;g.beginPath();g.moveTo(sd*EX-36,-78);g.quadraticCurveTo(sd*EX,-84,sd*EX+38,-76);g.stroke();}};
const ringEyes=(g,wet=false)=>{for(const sd of[-1,1]){g.fillStyle=wet?'#dff2ff':'#fff';g.strokeStyle=IK;g.lineWidth=20;g.beginPath();g.ellipse(sd*EX,-6,68,82,0,0,7);g.fill();g.stroke();g.fillStyle=IK;g.beginPath();g.arc(sd*EX,0,20,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(sd*EX-7,-8,6,0,7);g.fill();}};
const brows=(g,tilt=0,y=-100)=>{g.strokeStyle=IK;g.lineWidth=32;g.lineCap='round';for(const sd of[-1,1]){g.beginPath();g.moveTo(sd*110,y+tilt*30);g.quadraticCurveTo(sd*180,y-14,sd*250,y-tilt*30);g.stroke();}};
const mOpen=(g,w=52,h=62,y=195)=>{g.fillStyle='#5c1212';g.strokeStyle=IK;g.lineWidth=14;g.beginPath();g.ellipse(0,y,w*0.75,h*0.55,0,0,7);g.fill();g.stroke();g.fillStyle='#e86a7a';g.beginPath();g.ellipse(0,y+h*0.28,w*0.42,h*0.22,0,0,7);g.fill();};
const mO=g=>{g.strokeStyle=IK;g.lineWidth=24;g.beginPath();g.ellipse(0,225,26,32,0,0,7);g.stroke();};
const mSmile=g=>{g.strokeStyle=IK;g.lineWidth=26;g.lineCap='round';g.beginPath();g.moveTo(-75,185);g.quadraticCurveTo(0,260,75,185);g.stroke();};
const tearStreaks=g=>{for(const sd of[-1,1]){g.fillStyle='rgba(90,180,255,0.85)';g.beginPath();g.ellipse(sd*EX,95,26,95,0,0,7);g.fill();g.beginPath();g.ellipse(sd*(EX+55),70,15,62,0.25*sd,0,7);g.fill();}};
const FACES={
 calm:g=>{lidEyes(g);g.strokeStyle=IK;g.lineWidth=15;g.beginPath();g.moveTo(-22,100);g.quadraticCurveTo(2,84,26,102);g.stroke();},
 talk:g=>{ringEyes(g);brows(g,0.05,-130);mOpen(g)},
 wide:g=>{ringEyes(g);brows(g,-0.5,-150);mO(g)},
 shout:g=>{ringEyes(g);brows(g,0.7,-120);mOpen(g,80,95,185)},
 smug:g=>{lidEyes(g);brows(g,0.2,-86);g.strokeStyle=IK;g.lineWidth=26;g.lineCap='round';g.beginPath();g.moveTo(-55,205);g.quadraticCurveTo(10,240,75,180);g.stroke();},
 grin:g=>{ringEyes(g);brows(g,-0.2,-140);mSmile(g)},
 cry:g=>{ringEyes(g,true);brows(g,-0.65,-140);tearStreaks(g);g.strokeStyle=IK;g.lineWidth=24;g.lineCap='round';g.beginPath();g.moveTo(-60,235);g.quadraticCurveTo(-30,205,0,235);g.quadraticCurveTo(30,205,60,235);g.stroke();},
 cryTalk:g=>{ringEyes(g,true);brows(g,-0.65,-140);tearStreaks(g);mOpen(g,66,80,215)},
};
const big=f=>g=>{g.translate(0,-24);g.scale(1.42,1.22);f(g)};
const FT={};for(const k in FACES)FT[k]=SR.faceTex(big(FACES[k]),false,true);
const face=(c,m)=>{c.faceMesh.material.map=FT[m]||FT.calm};

// ---------- cast ----------
const base={headCol:'#ffffff',headR:0.3,bodyW:0.82,headInk:0.004,headInkClean:true,inkPx:4.5,headLift:0.78,headFwd:0.55,flatHead:true,bodyInk:0.02,headShape:'rround',roundBottom:true,limbK:1.22,head:'ball',face:()=>{},rick:true,armCol:'#3a2418',legCol:'#33304a',shoeCol:'#241a16',flatCloth:true,noodle:true,mitten:true};
const hero=SR.build({...base,jacket:'#f7f2e6',jacket2:'#e86a10',style:'tunic',details:['buttons','belt'],btn:'#8a3c08',beltCol:'#c94f08',pattern:['vest','#f07818']});
const doubt=SR.build({...base,jacket:'#159a8c',jacket2:'#0e6e66',style:'tunic',details:['collar','belt'],beltCol:'#5a3a20',pattern:['dots','#bff2e8'],hat:'beret',hatCol:'#0e7a8a'});
const ALL=[hero,doubt];
ALL.forEach((c,i)=>{c.root.scale.setScalar(0.88);c.phase=i*0.37;c.root.rotation.order='YXZ';face(c,'calm')});
// hero chef hat: red-orange band + white puffy crown (attached to head group, r=0.3 local)
{const hm=new THREE.MeshStandardMaterial({color:'#fff8ee',roughness:0.85});
 const band=new THREE.Mesh(new THREE.CylinderGeometry(0.285,0.3,0.17,28),new THREE.MeshStandardMaterial({color:'#e85410',roughness:0.7}));
 band.position.y=0.30;band.castShadow=true;hero.head.add(band);
 const crown=new THREE.Mesh(new THREE.CylinderGeometry(0.27,0.26,0.24,28),hm);crown.position.y=0.50;crown.castShadow=true;hero.head.add(crown);
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2;const p=new THREE.Mesh(new THREE.SphereGeometry(0.135,16,12),hm);
   p.position.set(Math.cos(a)*0.17,0.66,Math.sin(a)*0.17);p.scale.y=0.85;p.castShadow=true;hero.head.add(p);}
 const top=new THREE.Mesh(new THREE.SphereGeometry(0.19,18,14),hm);top.position.y=0.72;top.scale.y=0.8;top.castShadow=true;hero.head.add(top);}
const dirW=(c,x,y,z)=>V(x,y,z).applyQuaternion(c.root.quaternion).normalize();
const Lw=(c,x,y,z)=>{c.root.updateMatrixWorld(true);return c.root.localToWorld(V(x,y,z))};
const arm=(c,s,target,hint)=>SR.limb(c,s+'Arm',s+'ForeArm',s+'Hand',target,hint||dirW(c,(s==='Left'?1:-1)*0.7,-0.6,-0.3));
function place(c,x,z,ry=0,y=0){c.root.visible=true;c.root.rotation.set(0,ry,0);c.root.position.set(x,y,z);c.root.updateMatrixWorld(true)}
function idle(c,t){SR.clipAt(c,'idle',t+c.phase*3);const f=dirW(c,0,0,1);SR.rotWorld(c.bone('LeftArm'),f,0.5);SR.rotWorld(c.bone('RightArm'),f,-0.5);SR.rotWorld(c.bone('LeftForeArm'),f,-0.3);SR.rotWorld(c.bone('RightForeArm'),f,0.3)}
function pointAt(c,P,s='Right'){const sh=SR.wp(c.bone(s+'Arm'));arm(c,s,sh.clone().add(P.clone().sub(sh).normalize().multiplyScalar(0.62)),dirW(c,s==='Left'?1:-1,-0.3,0))}
function wave(c,t){const s=Math.sin(t*9);arm(c,'Right',Lw(c,-0.55+0.12*s,2.0,0.12),dirW(c,-1,-0.2,-0.3));arm(c,'Left',Lw(c,0.55-0.12*s,2.0,0.12),dirW(c,1,-0.2,-0.3))}
const headC=c=>c.head.getWorldPosition(new THREE.Vector3());
const blobMat=new THREE.MeshBasicMaterial({color:'#140c08',transparent:true,opacity:0.34,depthWrite:false});
const blobs=ALL.map(()=>{const b=new THREE.Mesh(new THREE.CircleGeometry(0.46,24),blobMat);b.rotation.x=-Math.PI/2;b.position.y=0.03;b.renderOrder=2;scene.add(b);return b});
function updateBlobs(){ALL.forEach((c,i)=>{blobs[i].visible=c.root.visible;blobs[i].position.x=c.root.position.x+0.07;blobs[i].position.z=c.root.position.z+0.05})}

// ---------- materials / textures ----------
function canvasTex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t}
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const texFloor=canvasTex(512,512,(g,w,h)=>{const cols=['#e8dcc4','#c96f3a'];for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=cols[(x+y)%2];g.fillRect(x*128,y*128,128,128);g.strokeStyle='rgba(90,55,30,.55)';g.lineWidth=5;g.strokeRect(x*128,y*128,128,128);for(let i=0;i<60;i++){g.fillStyle=`rgba(120,80,50,${rnd()*0.12})`;g.fillRect(x*128+rnd()*120,y*128+rnd()*120,4,4)}}},5,5);
const texTile=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#bfe0d8';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<4;x++){const ox=(y%2)*64;g.fillStyle=['#cdeae2','#a8d4c8','#d8f0e8'][(x+y)%3];g.fillRect(x*128+ox-64,y*64,124,60);g.strokeStyle='rgba(70,110,100,.6)';g.lineWidth=4;g.strokeRect(x*128+ox-64,y*64,124,60)}},3,2);
const texWood=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#b57e46';g.fillRect(0,0,w,h);for(let i=0;i<46;i++){g.strokeStyle=`rgba(${120+rnd()*70|0},${70+rnd()*40|0},30,${0.25+rnd()*0.4})`;g.lineWidth=2+rnd()*5;g.beginPath();const y=rnd()*h;g.moveTo(0,y);g.bezierCurveTo(w*0.3,y+rnd()*14-7,w*0.7,y+rnd()*14-7,w,y+rnd()*10-5);g.stroke()}for(let i=0;i<7;i++){g.strokeStyle='rgba(90,50,20,.6)';g.lineWidth=3;g.beginPath();g.ellipse(rnd()*w,rnd()*h,16+rnd()*22,6+rnd()*8,0,0,7);g.stroke()}},1,1);
const texMarble=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#f2ece0';g.fillRect(0,0,w,h);for(let i=0;i<26;i++){g.strokeStyle=`rgba(150,140,125,${0.15+rnd()*0.3})`;g.lineWidth=1+rnd()*3;g.beginPath();let x=rnd()*w,y=0;g.moveTo(x,y);while(y<h){x+=rnd()*50-25;y+=30+rnd()*40;g.lineTo(x,y)}g.stroke()}},2,1);
const texOnionSkin=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#8e1f4d';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=7){g.fillStyle=`rgba(${190+rnd()*60|0},${60+rnd()*50|0},${120+rnd()*60|0},${0.35+rnd()*0.45})`;g.fillRect(x,0,3+rnd()*4,h)}for(let i=0;i<300;i++){g.fillStyle=`rgba(255,220,235,${rnd()*0.25})`;g.fillRect(rnd()*w,rnd()*h,2,8+rnd()*20)}},2,1);
const texOnionCut=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#f6e8f2';g.fillRect(0,0,w,h);for(let r=118;r>8;r-=13){g.strokeStyle=r%26<13?'#b83a72':'#e8b8d2';g.lineWidth=7;g.beginPath();g.arc(w/2,h/2,r,0,7);g.stroke()}g.fillStyle='#fff';g.beginPath();g.arc(w/2,h/2,10,0,7);g.fill()});
const mat=(c,r=0.85,m=0,map=null)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,map});
const M={floor:mat('#ffffff',0.7,0,texFloor),tile:mat('#ffffff',0.45,0,texTile),wood:mat('#ffffff',0.8,0,texWood),
 marble:mat('#ffffff',0.3,0,texMarble),cabinet:mat('#7a4a26',0.75),cabinet2:mat('#2e6e66',0.7),cream:mat('#f2e4c8',0.9),
 steel:mat('#c8ccd2',0.28,0.9),steelDark:mat('#6a7078',0.4,0.85),black:mat('#26221f',0.6),white:mat('#faf6ee',0.5),
 red:mat('#d83a26',0.55),orange:mat('#f07818',0.6),teal:mat('#159a8c',0.65),green:mat('#4a9a3a',0.8),leaf:mat('#5da848',0.9),
 glass:new THREE.MeshStandardMaterial({color:'#bfe4f2',roughness:0.12,metalness:0.1,transparent:true,opacity:0.45}),
 onionSkin:mat('#ffffff',0.5,0,texOnionSkin),onionCut:mat('#ffffff',0.45,0,texOnionCut),onionPale:mat('#f2dce8',0.5)};
function mesh(geo,material,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
const box=(w,h,d,material,x,y,z,parent)=>mesh(new THREE.BoxGeometry(w,h,d),material,x,y,z,parent);
const cyl=(r1,r2,h,material,x,y,z,parent,seg=18)=>mesh(new THREE.CylinderGeometry(r1,r2,h,seg),material,x,y,z,parent);
const sph=(r,material,x,y,z,parent)=>mesh(new THREE.SphereGeometry(r,22,16),material,x,y,z,parent);
function boardSign(text,sub,x,y,z,ry,parent,col='#8e2f1c'){const tex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#fff6e2';g.fillRect(0,0,w,h);g.strokeStyle='#7a4c26';g.lineWidth=18;g.strokeRect(9,9,w-18,h-18);g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';let fs=96;g.font=`${fs}px Anton, sans-serif`;while(g.measureText(text).width>w-46&&fs>30){fs-=6;g.font=`${fs}px Anton, sans-serif`}g.fillText(text,w/2,sub?h/2-36:h/2);if(sub){g.fillStyle='#3a2e26';g.font='46px Anton, sans-serif';g.fillText(sub,w/2,h/2+60)}});
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 mesh(new THREE.PlaneGeometry(1.9,0.95),new THREE.MeshStandardMaterial({map:tex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,g);
 box(1.98,1.03,0.06,M.wood,0,0,-0.045,g);return g}

// ---------- hero props: onion / knife / board (ref-photos) ----------
function makeOnion(r=0.17,cold=false){
 const g=new THREE.Group();
 const body=sph(r,M.onionSkin,0,r*0.92,0,g);body.scale.set(1,0.92,1);
 // papery skin sheen bands
 for(let i=0;i<5;i++){const t=mesh(new THREE.TorusGeometry(r*0.99,r*0.035,8,36),mat('#c94f7e',0.45),0,r*0.92,0,g);
   t.rotation.x=Math.PI/2;t.rotation.z=i*0.62;t.scale.set(1,1,0.92)}
 const sprout=cyl(0.012,r*0.16,r*0.42,mat('#d8b878',0.9),0,r*1.92,0,g,10);sprout.rotation.z=0.18;
 // root tuft (hairy root end)
 for(let i=0;i<11;i++){const a=i/11*Math.PI*2;const h=cyl(0.004,0.007,r*0.34,mat('#c9a868',1),Math.cos(a)*r*0.3,r*0.1,Math.sin(a)*r*0.3,g,5);
   h.rotation.set(Math.sin(a)*0.7,0,-Math.cos(a)*0.7)}
 cyl(r*0.34,r*0.42,r*0.16,mat('#e0c090',0.95),0,r*0.18,0,g,14);
 if(cold){ // frost sparkles + pale cold sheen
   const frost=mat('#dff2ff',0.25);frost.transparent=true;frost.opacity=0.08;
   const sh=sph(r*1.03,frost,0,r*0.92,0,g);sh.scale.set(1,0.92,1);sh.castShadow=false;
   for(let i=0;i<16;i++){const a=rnd()*6.28,b=rnd()*2.4-0.4;const s=sph(0.008+rnd()*0.009,mat('#ffffff',0.2),Math.cos(a)*Math.cos(b)*r*1.02,r*0.92+Math.sin(b)*r*0.92,Math.sin(a)*Math.cos(b)*r*1.02,g);s.castShadow=false}
 }
 g.userData.r=r;return g}
function makeOnionHalf(r=0.17,cold=false){
 const g=new THREE.Group();
 const body=sph(r,M.onionSkin,0,r*0.8,0,g);body.scale.set(1,0.85,0.72);
 const cut=mesh(new THREE.CircleGeometry(r*0.94,30),M.onionCut,0,r*0.82,r*0.72,g);cut.scale.y=0.9;
 const rim=mesh(new THREE.TorusGeometry(r*0.94,r*0.07,8,34),mat('#a82a5c',0.5),0,r*0.82,r*0.71,g);rim.scale.y=0.9;
 for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const h=cyl(0.004,0.007,r*0.3,mat('#c9a868',1),Math.cos(a)*r*0.28,r*0.08,Math.sin(a)*r*0.2,g,5);h.rotation.set(Math.sin(a)*0.6,0,-Math.cos(a)*0.6)}
 if(cold){const f=mat('#dff2ff',0.25);f.transparent=true;f.opacity=0.2;const sh=sph(r*1.03,f,0,r*0.8,0,g);sh.scale.set(1,0.85,0.72);sh.castShadow=false}
 return g}
function makeSlice(r=0.15){
 const g=new THREE.Group();
 const disc=cyl(r,r*0.96,0.018,M.onionCut,0,0.01,0,g,26);
 const rim=mesh(new THREE.TorusGeometry(r,0.012,8,30),mat('#b83a72',0.5),0,0.012,0,g);rim.rotation.x=Math.PI/2;
 for(let i=1;i<4;i++){const ring=mesh(new THREE.TorusGeometry(r*i/4,0.006,6,26),mat('#e0a8c4',0.5),0,0.02,0,g);ring.rotation.x=Math.PI/2}
 return g}
function makeKnife(){
 const g=new THREE.Group(); // origin at handle grip center, blade extends +X
 const shape=new THREE.Shape();
 shape.moveTo(0.02,-0.055);shape.lineTo(0.34,-0.06);shape.quadraticCurveTo(0.5,-0.045,0.56,0.045);
 shape.quadraticCurveTo(0.42,0.085,0.28,0.09);shape.lineTo(0.02,0.085);shape.closePath();
 const bladeGeo=new THREE.ExtrudeGeometry(shape,{depth:0.014,bevelEnabled:true,bevelThickness:0.003,bevelSize:0.003,bevelSegments:1});
 const blade=mesh(bladeGeo,mat('#d7dee6',0.32,0.55),0,0,-0.007,g);
 // edge highlight strip
 const edge=box(0.42,0.012,0.016,mat('#eef2f6',0.15,0.95),0.24,-0.058,0,g);edge.rotation.z=0.03;
 const bolster=cyl(0.045,0.05,0.05,M.steelDark,-0.01,0.01,0,g,14);bolster.rotation.z=Math.PI/2;bolster.scale.z=0.55;
 const handle=mesh(new THREE.CapsuleGeometry(0.038,0.2,6,14),mat('#3a2418',0.55),-0.16,0.015,0,g);
 handle.rotation.z=Math.PI/2;handle.scale.z=0.72;
 for(let i=0;i<3;i++){const rv=cyl(0.013,0.013,0.06,M.steel,-0.07-i*0.085,0.015,0,g,10);rv.rotation.x=Math.PI/2}
 return g}
function makeBoard(w=0.95,d=0.62){
 const g=new THREE.Group();
 const b=box(w,0.055,d,M.wood,0,0.028,0,g);
 // juice groove
 const groove=box(w*0.86,0.012,d*0.8,mat('#8a5a30',0.9),0,0.058,0,g);groove.castShadow=false;
 const inner=box(w*0.8,0.014,d*0.72,M.wood,0,0.06,0,g);inner.castShadow=false;
 const hole=mesh(new THREE.TorusGeometry(0.05,0.014,8,20),mat('#8a5a30',0.8),-w/2+0.09,0.06,0,g);hole.rotation.x=Math.PI/2;
 return g}
// dynamic slice set: board + onion half + knife + fanned slices + claw fingers
function makeSliceSet(cold){
 const g=new THREE.Group();
 const board=makeBoard();g.add(board);
 const half=makeOnionHalf(0.17,cold);half.position.set(-0.08,0.06,-0.02);half.rotation.y=0.5;g.add(half);
 const knife=makeKnife();g.add(knife);
 const slices=[];for(let i=0;i<7;i++){const s=makeSlice(0.145);s.position.set(0.16+i*0.045,0.065+i*0.004,0.13-i*0.028);s.rotation.y=i*0.35;g.add(s);slices.push(s)}
 const loose=makeOnion(0.15,cold);loose.position.set(-0.34,0.06,0.16);g.add(loose);
 // claw-grip fingers (curved capsules) over onion half
 const claw=new THREE.Group();g.add(claw);
 const skinM=mat('#ffffff',0.6);
 for(let i=0;i<4;i++){const f=mesh(new THREE.TorusGeometry(0.055,0.02,8,14,Math.PI*0.95),skinM,-0.16+i*0.055,0.24,0.1,claw);
   f.rotation.set(0.4,0.25,2.5)}
 const palm=sph(0.085,skinM,-0.08,0.3,0.13,claw);palm.scale.set(1.25,0.62,1);
 // vapor wisps (warm) / cold mist
 const wisps=[];const wmat=new THREE.MeshBasicMaterial({color:cold?'#bfe4ff':'#e8d8ff',transparent:true,opacity:0.34,depthWrite:false});
 for(let i=0;i<7;i++){const w=sph(0.045+rnd()*0.04,wmat,0,0,0,g);w.castShadow=false;w.receiveShadow=false;wisps.push(w)}
 g.userData={board,half,knife,slices,claw,wisps,cold};
 return g}
function animSliceSet(g,t,active=1){
 const u=g.userData,ph=(t*1.55)%1,rock=Math.sin(ph*Math.PI*2);
 u.knife.scale.setScalar(0.86);u.knife.position.set(0.06+rock*0.03,0.25-Math.max(0,Math.sin(ph*Math.PI*2))*0.08,0.16);
 u.knife.rotation.set(0,-0.18,-0.3+rock*0.13);
 u.claw.position.y=Math.sin(t*3.1)*0.006;
 u.slices.forEach((s,i)=>{const k=clamp(active*1.4-i*0.14);s.visible=k>0.05;s.scale.setScalar(Math.max(0.01,k));
   s.position.y=0.065+i*0.004+Math.max(0,Math.sin(t*3.1+i))*0.004});
 u.wisps.forEach((w,i)=>{const cyc=((t*0.32+i/7)%1);w.position.set(-0.08+Math.sin(t*1.7+i*2.2)*0.09,0.3+cyc*0.75,-0.02+Math.cos(t*1.3+i)*0.05);
   const sc=(0.5+cyc*1.5)*(u.cold?0.75:1);w.scale.set(sc,sc*1.35,sc);w.material.opacity=(u.cold?0.22:0.3)*(1-cyc)*active});
}
const sliceWarm=makeSliceSet(false),sliceCold=makeSliceSet(true);
scene.add(sliceWarm,sliceCold);
// held onion + timer + goggles props
const heldOnion=makeOnion(0.19,true);scene.add(heldOnion);
const heldWarm=makeOnion(0.19,false);scene.add(heldWarm);
const timerProp=new THREE.Group();scene.add(timerProp);
{const body=cyl(0.16,0.17,0.09,M.red,0,0.05,0,timerProp,26);
 const faceT=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#fff8ea';g.beginPath();g.arc(128,128,124,0,7);g.fill();g.fillStyle='#26221f';g.font='64px Anton';g.textAlign='center';g.fillText('15',128,118);g.font='34px Anton';g.fillText('MIN',128,168);g.strokeStyle='#d83a26';g.lineWidth=10;g.beginPath();g.moveTo(128,128);g.lineTo(128,44);g.stroke()});
 const dial=mesh(new THREE.CircleGeometry(0.145,28),new THREE.MeshStandardMaterial({map:faceT,roughness:0.5}),0,0.1,0,timerProp);dial.rotation.x=-Math.PI/2;
 cyl(0.035,0.035,0.07,M.steelDark,0,0.13,0,timerProp,12)}
const goggles=new THREE.Group();scene.add(goggles);
{for(const sd of[-1,1]){const cup=mesh(new THREE.TorusGeometry(0.11,0.035,10,26),mat('#2a7ac9',0.4),sd*0.14,0,0,goggles);
  const lens=mesh(new THREE.CircleGeometry(0.1,24),M.glass,sd*0.14,0,0.01,goggles)}
 box(0.1,0.04,0.04,mat('#2a7ac9',0.4),0,0.03,0,goggles);
 const strap=mesh(new THREE.TorusGeometry(0.3,0.025,8,30,Math.PI),mat('#1a4a7a',0.6),0,0,-0.05,goggles);strap.rotation.z=0;strap.rotation.y=Math.PI/2}
// tear drops (3D, animated from doubter eyes)
const tears=[];const tearMat=new THREE.MeshStandardMaterial({color:'#6ec2ff',roughness:0.1,transparent:true,opacity:0.9});
for(let i=0;i<14;i++){const d=sph(0.028,tearMat,0,-10,0,scene);d.scale.set(0.75,1.5,0.75);d.castShadow=false;tears.push(d)}
function animTears(c,t,on){
 const hc=headC(c),f=dirW(c,0,0,1),r=dirW(c,1,0,0);
 tears.forEach((d,i)=>{d.visible=!!on;if(!on)return;const sd=i%2?1:-1,cyc=((t*1.15+i*0.37)%1);
   const start=hc.clone().addScaledVector(r,sd*0.13).addScaledVector(f,0.26).add(V(0,0.02,0));
   d.position.copy(start).add(V(sd*cyc*0.16,-cyc*cyc*0.85,cyc*0.12));d.scale.set(0.75,1.5+cyc,0.75)});
}
// cold mist puffs for fridge
const mists=[];const mistMat=new THREE.MeshBasicMaterial({color:'#cfeaff',transparent:true,opacity:0.26,depthWrite:false});
for(let i=0;i<10;i++){const m=sph(0.16+rnd()*0.14,mistMat,0,-10,0,scene);m.castShadow=false;m.receiveShadow=false;mists.push(m)}
function animMist(cx,cy,cz,t,on){
 mists.forEach((m,i)=>{m.visible=!!on;if(!on)return;const cyc=((t*0.22+i/10)%1);
  m.position.set(cx+Math.sin(i*2.4+t*0.7)*0.4,cy-cyc*1.1,cz+cyc*0.9);const s=0.6+cyc*1.8;m.scale.set(s,s*0.7,s);
  m.material.opacity=0.26*(1-cyc)})}

// ---------- kitchen sets: 4 sub-locations ----------
function jar(x,y,z,parent,col,h=0.24,r=0.075){
 const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);
 cyl(r,r*0.92,h,mat(col,0.35),0,h/2,0,g,16);
 cyl(r*1.02,r*1.02,0.035,M.wood,0,h+0.018,0,g,16);
 box(r*1.25,h*0.42,0.012,M.white,0,h*0.5,r*0.94,g);return g}
function bottleProp(x,y,z,parent,col,h=0.34){
 const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);
 cyl(0.055,0.062,h*0.72,mat(col,0.25),0,h*0.36,0,g,14);
 cyl(0.02,0.05,h*0.28,mat(col,0.25),0,h*0.85,0,g,12);
 cyl(0.024,0.024,0.04,M.red,0,h+0.01,0,g,10);return g}
function herbPot(x,y,z,parent,s=1){
 const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);
 cyl(0.11,0.085,0.16,mat('#c95f36',0.85),0,0.08,0,g,16);
 cyl(0.1,0.1,0.03,mat('#4a3220',1),0,0.16,0,g,16);
 for(let i=0;i<9;i++){const a=i/9*6.28;const lf=sph(0.055,i%2?M.leaf:M.green,Math.cos(a)*0.06,0.26+((i*37)%5)*0.025,Math.sin(a)*0.06,g);lf.scale.set(0.7,1.25,0.7);lf.rotation.z=Math.cos(a)*0.5}
 return g}
function tomato(x,y,z,parent,r=0.075){const t=sph(r,mat('#e03424',0.35),x,y+r*0.85,z,parent);t.scale.y=0.86;
 const st=cyl(0.012,0.03,0.04,M.green,x,y+r*1.62,z,parent,8);return t}
function pendant(x,z,parent,col='#e85410'){
 const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);
 cyl(0.012,0.012,1.1,M.black,0,3.55,0,g,8);
 const shade=cyl(0.07,0.3,0.3,mat(col,0.45,0.3),0,2.95,0,g,22);
 const bulb=sph(0.085,new THREE.MeshBasicMaterial({color:'#ffd9a0'}),0,2.78,0,g);bulb.castShadow=false;
 return g}
function windowUnit(x,y,z,parent,w=1.7,h=1.9){
 const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);
 const skyTex=canvasTex(256,256,(gg,ww,hh)=>{const gr=gg.createLinearGradient(0,0,0,hh);gr.addColorStop(0,'#8fc8ee');gr.addColorStop(0.6,'#cfeaf8');gr.addColorStop(1,'#ffe9bb');gg.fillStyle=gr;gg.fillRect(0,0,ww,hh);
   gg.fillStyle='#fff3c8';gg.beginPath();gg.arc(196,52,30,0,7);gg.fill();
   gg.fillStyle='rgba(255,255,255,.92)';for(const[cx,cy,s]of[[60,60,1],[150,96,0.8],[90,150,0.7]]){for(let i=0;i<4;i++){gg.beginPath();gg.ellipse(cx+i*26*s,cy,30*s,15*s,0,0,7);gg.fill()}}
   gg.fillStyle='#7ab86a';gg.beginPath();gg.ellipse(40,256,120,52,0,Math.PI,0);gg.fill();gg.fillStyle='#5d9a4e';gg.beginPath();gg.ellipse(220,256,130,64,0,Math.PI,0);gg.fill()});
 const pane=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:skyTex}),0,0,0,g);pane.castShadow=false;
 box(w+0.16,0.1,0.09,M.white,0,h/2+0.03,0.03,g);box(w+0.16,0.1,0.09,M.white,0,-h/2-0.03,0.03,g);
 box(0.1,h+0.16,0.09,M.white,-w/2-0.03,0,0.03,g);box(0.1,h+0.16,0.09,M.white,w/2+0.03,0,0.03,g);
 box(0.055,h,0.06,M.white,0,0,0.04,g);box(w,0.055,0.06,M.white,0,0.18,0.04,g);
 box(w+0.3,0.07,0.22,M.wood,0,-h/2-0.12,0.1,g);
 herbPot(-w/2+0.25,-h/2-0.08,0.12,g,0.9);herbPot(w/2-0.28,-h/2-0.08,0.12,g,0.8);
 return g}
function spiceRack(x,y,z,parent,ry=0){
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 const cols=['#d83a26','#f2a81c','#7a4a1e','#4a9a3a','#c94f7e','#e8dcc4','#8e2f1c','#2e6e66'];
 for(let s=0;s<3;s++){box(1.15,0.045,0.2,M.wood,0,s*0.34,0,g);
   for(let i=0;i<5;i++)jar(-0.44+i*0.22,s*0.34+0.025,0,g,cols[(s*5+i)%8],0.2+((s+i)%3)*0.03,0.062)}
 box(0.045,1.02,0.2,M.wood,-0.6,0.34,0,g);box(0.045,1.02,0.2,M.wood,0.6,0.34,0,g);
 return g}
function cabinets(parent,cabMat){
 // back counter run
 box(7.6,0.92,0.95,cabMat,0,0.46,-3.1,parent);
 box(7.8,0.09,1.08,M.marble,0,0.965,-3.1,parent);
 for(let i=0;i<6;i++){const x=-3.15+i*1.26;box(1.08,0.72,0.04,mat('#000000',0.8),x,0.48,-2.6,parent).material=cabMat;
   const hd=cyl(0.016,0.016,0.34,M.steel,x,0.78,-2.56,parent,8);hd.rotation.z=Math.PI/2}
 // upper cabinets
 for(const x of[-2.9,-1.55,1.55,2.9]){box(1.2,1.15,0.55,cabMat,x,2.85,-3.35,parent);
   box(0.5,0.95,0.04,cabMat,x-0.27,2.85,-3.06,parent);box(0.5,0.95,0.04,cabMat,x+0.27,2.85,-3.06,parent);
   sph(0.03,M.steel,x-0.06,2.85,-3.02,parent);sph(0.03,M.steel,x+0.06,2.85,-3.02,parent)}
}
function fridgeUnit(parent,x,z,ry=0,open=true){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;parent.add(g);
 const bodyM=mat('#dfe6ea',0.35,0.55);
 box(1.25,2.55,0.95,bodyM,0,1.28,-0.15,g);
 // interior cavity (front face recessed look: pale blue box + shelves)
 box(1.08,2.3,0.06,mat('#cfe8f8',0.4),0,1.3,0.34,g);
 const glow=box(1.0,2.18,0.03,new THREE.MeshBasicMaterial({color:'#4f96c4'}),0,1.3,0.36,g);glow.castShadow=false;
 for(let s=0;s<4;s++){const y=0.55+s*0.52;const sh=box(1.02,0.035,0.42,M.glass,0,y,0.5,g);sh.castShadow=false;
   // food on shelf
   if(s===0){for(let i=0;i<4;i++)tomato(-0.36+i*0.24,y+0.02,0.5,g,0.085);herbPot(0.38,y+0.02,0.48,g,0.85)}
   if(s===1){jar(-0.36,y+0.02,0.5,g,'#f2a81c',0.3,0.09);jar(-0.12,y+0.02,0.52,g,'#d83a26',0.26,0.08);bottleProp(0.16,y+0.02,0.5,g,'#f6f2e6',0.4);jar(0.4,y+0.02,0.5,g,'#7ab86a',0.28,0.085)}
   if(s===2){const on=makeOnion(0.16,true);on.position.set(0.05,y+0.02,0.52);g.add(on);
     jar(-0.38,y+0.02,0.5,g,'#c94f7e',0.26,0.08);bottleProp(0.4,y+0.02,0.5,g,'#f2c53a',0.38)}
   if(s===3){for(let i=0;i<5;i++){const egg=sph(0.055,mat('#fff6e8',0.5),-0.34+i*0.15,y+0.06,0.5,g);egg.scale.y=1.25}
     jar(0.4,y+0.02,0.5,g,'#8e5aa8',0.24,0.075)}
 }
 box(1.08,0.34,0.4,mat('#b8d8ec',0.4),0,0.26,0.48,g); // crisper drawer
 const lamp=box(0.5,0.05,0.05,new THREE.MeshBasicMaterial({color:'#eaf7ff'}),0,2.42,0.42,g);lamp.castShadow=false;
 if(open){ // door swung open to the right, with bins
   const door=new THREE.Group();door.position.set(0.63,0,0.36);door.rotation.y=-1.95;g.add(door);
   box(1.22,2.5,0.09,bodyM,-0.61,1.28,0,door);
   box(1.06,2.3,0.04,mat('#eef6fa',0.5),-0.61,1.28,-0.07,door);
   for(let s=0;s<3;s++){const y=0.7+s*0.62;box(0.95,0.3,0.16,M.glass,-0.61,y,-0.16,door);
     bottleProp(-0.9,y+0.05,-0.17,door,['#d83a26','#f2a81c','#4a9a3a'][s],0.34);
     jar(-0.55,y+0.05,-0.17,door,['#f6f2e6','#c94f7e','#f2c53a'][s],0.26,0.075);
     bottleProp(-0.28,y+0.05,-0.17,door,'#7fc4e8',0.3)}
   const hd=cyl(0.025,0.025,0.9,M.steelDark,-1.16,1.45,0.1,door,10);
 }
 return g}
function sinkUnit(parent,x,z,ry=0){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;parent.add(g);
 box(1.9,0.9,0.95,M.cabinet2,0,0.45,0,g);
 box(2.0,0.08,1.05,M.marble,0,0.94,0,g);
 box(1.15,0.16,0.66,M.steelDark,-0.15,0.93,0,g);
 box(1.02,0.05,0.54,mat('#9fd4e8',0.15,0.2),-0.15,0.97,0,g); // water
 // faucet: vertical + arc + spout
 cyl(0.035,0.045,0.42,M.steel,-0.15,1.18,-0.36,g,12);
 const arc=mesh(new THREE.TorusGeometry(0.2,0.03,10,22,Math.PI),M.steel,-0.15,1.39,-0.16,g);arc.rotation.y=Math.PI/2;
 cyl(0.028,0.034,0.16,M.steel,-0.15,1.3,0.04,g,12);
 const lever=box(0.2,0.03,0.05,M.steel,0.02,1.32,-0.36,g);lever.rotation.z=0.3;
 // dishes + soap + sponge
 for(let i=0;i<3;i++){const p=cyl(0.17-i*0.015,0.12,0.035,M.white,0.62,1.0+i*0.04,0.12,g,22)}
 bottleProp(0.55,0.98,-0.32,g,'#7fc4e8',0.3);
 box(0.16,0.05,0.11,mat('#f2d13a',0.95),0.32,1.0,0.3,g);
 const on=makeOnion(0.14,false);on.position.set(-0.72,0.98,0.28);g.add(on);
 herbPot(0.82,0.98,-0.3,g,0.9);
 return g}
function stoveUnit(parent,x,z){
 const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);
 box(1.35,0.92,0.95,M.steelDark,0,0.46,0,g);
 box(1.4,0.06,1.0,M.black,0,0.95,0,g);
 for(const[dx,dz,r]of[[-0.34,-0.24,0.21],[0.34,-0.24,0.17],[-0.34,0.26,0.17],[0.34,0.26,0.23]]){
   cyl(r,r,0.025,M.black,dx,0.99,dz,g,24);
   const ring=mesh(new THREE.TorusGeometry(r*0.72,0.014,8,26),mat('#3a3a3e',0.5,0.6),dx,1.005,dz,g);ring.rotation.x=Math.PI/2}
 // pot with lid on big burner
 cyl(0.24,0.22,0.26,M.steel,0.34,1.13,0.26,g,24);
 cyl(0.25,0.25,0.04,M.steelDark,0.34,1.28,0.26,g,24);sph(0.045,M.black,0.34,1.33,0.26,g);
 // pan on other burner
 cyl(0.26,0.22,0.06,M.black,-0.34,1.03,-0.24,g,24);
 const ph=box(0.34,0.03,0.055,M.black,-0.72,1.05,-0.24,g);ph.rotation.y=0.25;
 for(let i=0;i<5;i++)cyl(0.04,0.04,0.04,M.black,-0.48+i*0.24,0.82,0.5,g,12).rotation.x=Math.PI/2;
 box(1.05,0.55,0.04,mat('#2a2e33',0.3,0.5),0,0.42,0.49,g);
 const hd=cyl(0.022,0.022,1.15,M.steel,0,0.74,0.55,g,10);hd.rotation.z=Math.PI/2;
 // hood
 const hood=cyl(0.32,0.75,0.55,M.steel,0,2.35,-0.1,g,4);hood.rotation.y=Math.PI/4;hood.scale.z=0.75;
 box(0.5,1.0,0.42,M.steel,0,3.1,-0.15,g);
 return g}
function island(parent,x,z,w=2.7,cabMat=M.cabinet){
 const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);
 box(w,0.9,1.05,cabMat,0,0.45,0,g);
 box(w+0.18,0.09,1.22,M.marble,0,0.945,0,g);
 for(let i=0;i<3;i++){box(w/3-0.16,0.68,0.04,cabMat,-w/3+i*w/3,0.46,0.545,g);
   const hd=cyl(0.015,0.015,0.3,M.steel,-w/3+i*w/3,0.74,0.58,g,8);hd.rotation.z=Math.PI/2}
 // stools in front
 for(const dx of[-w/3,0,w/3]){cyl(0.24,0.24,0.07,M.wood,dx,0.62,1.05,g,20);
   cyl(0.035,0.035,0.6,M.steelDark,dx,0.3,1.05,g,10);cyl(0.2,0.22,0.04,M.steelDark,dx,0.03,1.05,g,18)}
 return g}
function bowlFood(x,y,z,parent){
 const g=new THREE.Group();g.position.set(x,y,z);parent.add(g);
 const bowl=cyl(0.34,0.18,0.2,mat('#2e7ab8',0.4),0,0.1,0,g,26);
 const salad=sph(0.3,M.leaf,0,0.2,0,g);salad.scale.y=0.42;
 for(let i=0;i<8;i++){const a=i/8*6.28;const s=makeSlice(0.085);s.position.set(Math.cos(a)*0.17,0.3,Math.sin(a)*0.17);s.rotation.set(0.35,a,0.2);g.add(s)}
 for(let i=0;i<5;i++)tomato(Math.cos(i*1.7)*0.2,0.26,Math.sin(i*1.7)*0.2,g,0.055);
 return g}
function kitchenZone(off,variant){
 const g=new THREE.Group();g.position.x=off;scene.add(g);
 const cabMat=variant%2?M.cabinet2:M.cabinet;
 const floor=mesh(new THREE.PlaneGeometry(15,13),M.floor,0,0,0.5,g);floor.rotation.x=-Math.PI/2;floor.castShadow=false;
 const rug=box(4.6,0.025,2.6,mat(variant%2?'#a83a4a':'#2e6e7a',1),0,0.015,1.6,g);rug.castShadow=false;
 box(4.2,0.03,2.2,mat('#e8dcc4',1),0,0.02,1.6,g).castShadow=false;
 // walls
 const back=box(15,4.6,0.25,M.tile,0,2.3,-3.85,g);back.castShadow=false;
 const left=box(0.25,4.6,12,mat('#e6d3ae',0.95),-5.6,2.3,0.5,g);left.castShadow=false;
 const right=box(0.25,4.6,12,mat('#dfc9a2',0.95),5.6,2.3,0.5,g);right.castShadow=false;
 box(15,0.25,13,mat('#f2e8d4',0.95),0,4.55,0.5,g).castShadow=false;
 cabinets(g,cabMat);
 windowUnit(variant===2?1.9:-0.1,2.35,-3.68,g,1.8,2.0);
 spiceRack(variant===1?-3.9:3.95,1.55,-3.6,g);
 pendant(-1.35,-0.7,g);pendant(1.35,-0.7,g,variant%2?'#159a8c':'#e85410');
 // hanging pans rail
 const rail=cyl(0.02,0.02,1.7,M.steelDark,-3.9,2.5,-3.55,g,8);rail.rotation.z=Math.PI/2;
 for(let i=0;i<3;i++){const pan=cyl(0.21-i*0.03,0.17-i*0.03,0.05,M.steelDark,-4.45+i*0.55,2.05,-3.52,g,22);pan.rotation.x=Math.PI/2;
   box(0.05,0.3,0.03,M.black,-4.45+i*0.55,2.38,-3.52,g)}
 // counter clutter: jars, bottles, herbs, tomatoes, onion basket
 jar(-3.3,1.01,-3.25,g,'#f2a81c',0.3,0.09);jar(-3.02,1.01,-3.3,g,'#d83a26',0.26,0.08);
 bottleProp(3.25,1.01,-3.3,g,'#7a9a2e',0.42);bottleProp(3.5,1.01,-3.25,g,'#c94f08',0.38);
 herbPot(-2.2,1.01,-3.35,g,1);herbPot(2.35,1.01,-3.35,g,0.9);
 tomato(-1.7,1.01,-2.95,g);tomato(-1.52,1.01,-3.1,g,0.065);tomato(1.8,1.01,-3.0,g);
 const basket=cyl(0.34,0.26,0.24,mat('#a87a44',0.95),2.85,1.13,-2.95,g,18);
 for(let i=0;i<4;i++){const on=makeOnion(0.13,i%2===0);on.position.set(2.72+(i%2)*0.26,1.22,-3.05+Math.floor(i/2)*0.22);g.add(on)}
 // wall clock
 const clockG=new THREE.Group();clockG.position.set(variant===3?-3.9:4.15,3.35,-3.68);g.add(clockG);
 cyl(0.34,0.34,0.06,M.white,0,0,0,clockG,28).rotation.x=Math.PI/2;
 const rim=mesh(new THREE.TorusGeometry(0.34,0.035,10,32),M.red,0,0,0.03,clockG);
 const h1=box(0.035,0.2,0.02,M.black,0,0.07,0.05,clockG);h1.rotation.z=-0.7;
 const h2=box(0.025,0.28,0.02,M.black,0.09,0.02,0.05,clockG);h2.rotation.z=1.25;
 return g}
const zoneA=kitchenZone(0,0);   // slicing island
const zoneB=kitchenZone(40,1);  // fridge
const zoneC=kitchenZone(-40,2); // sink
const zoneD=kitchenZone(80,3);  // serving
island(zoneA,0,-0.85,2.9);fridgeUnit(zoneA,-3.6,-2.55,0.35,false);sinkUnit(zoneA,3.35,-2.75,-0.2);stoveUnit(zoneA,1.95,-2.95);
boardSign('15 MIN','CHILL IT!',-2.55,2.15,-3.55,0.08,zoneA,'#0e6e9a');
bowlFood(1.05,0.99,-0.8,zoneA);herbPot(-1.25,0.99,-1.05,zoneA,0.95);jar(1.45,0.99,-1.1,zoneA,'#d83a26',0.24,0.075);
fridgeUnit(zoneB,0.55,-2.5,0.12,true);island(zoneB,-1.9,-0.7,2.2,M.cabinet2);sinkUnit(zoneB,3.4,-2.75,-0.2);stoveUnit(zoneB,-2.6,-2.95);
boardSign('FRIDGE','NOT FREEZER',-2.7,2.2,-3.55,0.06,zoneB,'#0e6e9a');
sinkUnit(zoneC,0.35,-2.6,0.05);island(zoneC,-2.1,-0.65,2.2);fridgeUnit(zoneC,3.7,-2.55,-0.3,false);stoveUnit(zoneC,-2.9,-2.95);
boardSign('CLAW GRIP','FINGERS BACK',2.6,2.2,-3.55,-0.06,zoneC,'#8e2f1c');
island(zoneD,0,-0.85,3.1,M.cabinet2);fridgeUnit(zoneD,-3.7,-2.55,0.3,false);sinkUnit(zoneD,3.4,-2.75,-0.2);stoveUnit(zoneD,2.0,-2.95);
boardSign('NO TEARS?','ALMOST!',-2.6,2.2,-3.55,0.08,zoneD,'#8e2f1c');
bowlFood(-0.85,0.99,-0.85,zoneD);bowlFood(0.75,0.99,-0.95,zoneD);
for(let i=0;i<3;i++){const p=cyl(0.24,0.16,0.04,M.white,-0.1+i*0.55,1.01,-0.45,zoneD,24);
 const s=makeSlice(0.13);s.position.set(-0.1+i*0.55,1.04,-0.45);zoneD.add(s)}
herbPot(1.5,0.99,-1.05,zoneD,1);
// split divider (hook) — glowing bar between the two boards
const divider=box(0.045,2.5,0.045,new THREE.MeshBasicMaterial({color:'#ffe14d'}),0,1.25,0.72,scene);
divider.castShadow=false;
const splitCounterL=new THREE.Group();splitCounterL.position.set(-1.28,0,0.55);scene.add(splitCounterL);box(0.85,0.92,0.9,M.cabinet,0,0.46,0,splitCounterL);box(0.98,0.08,1.02,M.marble,0,0.95,0,splitCounterL);
const splitCounterR=new THREE.Group();splitCounterR.position.set(1.28,0,0.55);scene.add(splitCounterR);box(0.85,0.92,0.9,M.cabinet2,0,0.46,0,splitCounterR);box(0.98,0.08,1.02,M.marble,0,0.95,0,splitCounterR);
splitCounterL.visible=splitCounterR.visible=false;

// counters under slice sets (feet stay visible beside them)
for(const s of[sliceWarm,sliceCold]){box(1.15,0.95,0.85,M.cabinet,0,-0.52,0,s);box(1.28,0.07,0.98,M.marble,0,-0.02,0,s);
 box(0.92,0.66,0.04,M.cabinet2,0,-0.52,0.44,s)}
let focus=V(0,1.1,0),shadowR=11,EXP=0.92,HEMI=1.05,bangAt=null,cardAt=null;
function look(p,tg,fov=44,roll=0){window.__roll=roll;
 const d0=p.distanceTo(tg),ecu=d0<2.9&&tg.y>1.0;
 const tg2=tg.clone();tg2.y-=ecu?0.02:0.24;
 const p2=tg2.clone().add(p.clone().sub(tg).multiplyScalar(ecu?1.03:1.12));
 if(!ecu)p2.y-=0.08;
 camera.position.copy(p2);camera.up.set(0,1,0);camera.lookAt(tg2);if(roll)camera.rotateZ(roll);
 camera.fov=fov;camera.aspect=WW/HH;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);focus=tg2.clone()}
function prog(t,li){const a=li===0?0:L(li)-0.08,b=li<FL.length-1?L(li+1)-0.08:DUR;return clamp((t-a)/Math.max(0.1,b-a))}

// [zoneOff, mode, speakerAct, otherAct, card]
const PLAN=[
 [0,'split','sliceCold','crySlice','SAME ONION!'],
 [0,'whip','crySlice','sliceCold','WHY?!'],
 [40,'hero','fridgePut','shake','15 MINUTES'],
 [40,'ots','point','fridgePut','TINY CHILL?'],
 [0,'ecu','sliceCold','crySlice','SLOWS THE STING'],
 [0,'dutch','timer','point','TICK TOCK!'],
 [-40,'profile','walk','point','CHOP WHILE WAITING'],
 [40,'insert','fridgePut','holdWarm','IN YOU GO'],
 [40,'close2','holdCold','shake','WHOLE + UNPEELED'],
 [40,'dutch','point','holdCold','FREEZER?'],
 [-40,'ots','shake','point','FRIDGE IS ENOUGH'],
 [0,'work','crySlice','sliceCold','WARM = TEARS'],
 [0,'ecu','sliceCold','point','SHARP KNIFE'],
 [-40,'close2','crySlice','point','MORE STING?'],
 [0,'insert','sliceCold','agree','CLEAN SLICES'],
 [0,'heroR','holdWarm','point','ROOT END?'],
 [0,'ots','sliceCold','agree','ROOT LAST'],
 [-40,'work','crySlice','point','CLAW GRIP'],
 [-40,'ecu','sliceCold','crySlice','FINGERTIPS BACK'],
 [40,'crane','timer','fridgePut','15:00!'],
 [40,'hero','holdCold','wide','FIRM + COLD'],
 [0,'whip','sliceCold','point','SLICE IT!'],
 [0,'orbit','sliceCold','shake','THE CHEMISTRY'],
 [-40,'dutch','point','sliceCold','THAT GAS?'],
 [0,'dolly','sliceCold','wide','S- OXIDE'],
 [0,'close2','point','sliceCold','MORE SLOWLY?'],
 [80,'hero','sliceCold','agree','FEWER TEARS'],
 [80,'ots','point','sliceCold','NOT ZERO?'],
 [80,'profile','walk','agree','A LITTLE WATER'],
 [80,'payoff','sliceCold','wave','SMILING!'],
 [80,'close2','present','agree','THE COMBO'],
 [80,'heroR','goggles','wave','NO GOGGLES'],
 [40,'crane','fridgePut','agree','15 QUIET MINUTES'],
 [80,'payoff','wave','wave','ONE HACK A DAY'],
];
const CRY_LINES=new Set([0,1,11,13,17]);
function hideProps(){sliceWarm.visible=sliceCold.visible=heldOnion.visible=heldWarm.visible=timerProp.visible=goggles.visible=false;
 divider.visible=false;splitCounterL.visible=splitCounterR.visible=false}
function doAct(c,act,t,off,isSpeaker){
 const ax=c.root.position.x,az=c.root.position.z;
 if(act==='sliceCold'||act==='crySlice'){
   const set=act==='sliceCold'?sliceCold:sliceWarm;
   set.visible=true;set.position.set(ax+0.18,0.99,az+0.58);set.rotation.y=c.root.rotation.y-0.12;
   set.updateMatrixWorld(true);animSliceSet(set,t,1);
   const knifeHand=set.localToWorld(V(-0.08,0.28,0.17));
   const clawHand=set.localToWorld(V(-0.08,0.33,0.15));
   arm(c,'Right',knifeHand,dirW(c,-0.6,-0.7,0.2));
   arm(c,'Left',clawHand,dirW(c,0.7,-0.6,0.3));
 }else if(act==='holdCold'||act==='holdWarm'){
   const on=act==='holdCold'?heldOnion:heldWarm;on.visible=true;
   const P=Lw(c,0,1.18,0.52);on.position.copy(P).add(V(0,-0.16,0));on.rotation.y=t*0.5;
   arm(c,'Left',P.clone().add(dirW(c,0.16,-0.05,0)),dirW(c,0.6,-0.8,0.2));
   arm(c,'Right',P.clone().add(dirW(c,-0.16,-0.05,0)),dirW(c,-0.6,-0.8,0.2));
 }else if(act==='fridgePut'){
   const on=heldOnion;on.visible=true;
   const P=V(off+0.6,1.62,-1.85);on.position.copy(P).add(V(0,-0.16,0));on.rotation.y=0.4;
   pointAt(c,P,'Right');arm(c,'Left',Lw(c,0.42,0.95,0.25),dirW(c,0.8,-0.6,0));
 }else if(act==='timer'){
   timerProp.visible=true;const P=Lw(c,0,1.22,0.5);timerProp.position.copy(P);timerProp.rotation.set(0.95,c.root.rotation.y,0);
   arm(c,'Left',P.clone().add(dirW(c,0.15,-0.06,0)),dirW(c,0.6,-0.8,0.2));
   arm(c,'Right',P.clone().add(dirW(c,-0.15,-0.06,0)),dirW(c,-0.6,-0.8,0.2));
 }else if(act==='goggles'){
   goggles.visible=true;const P=Lw(c,0,1.66,0.48);goggles.scale.setScalar(1.3);goggles.position.copy(P);goggles.rotation.y=c.root.rotation.y;
   arm(c,'Left',P.clone().add(dirW(c,0.24,0,0)),dirW(c,0.7,-0.4,0.2));
   arm(c,'Right',P.clone().add(dirW(c,-0.24,0,0)),dirW(c,-0.7,-0.4,0.2));
 }else if(act==='present'){
   const set=sliceCold;set.visible=true;set.position.set(ax+0.15,0.99,az+0.58);set.rotation.y=c.root.rotation.y-0.1;
   set.updateMatrixWorld(true);animSliceSet(set,t,1);
   arm(c,'Left',Lw(c,0.55,1.55,0.35),dirW(c,0.8,-0.3,0.2));
   arm(c,'Right',Lw(c,-0.55,1.55,0.35),dirW(c,-0.8,-0.3,0.2));
 }else if(act==='point'){pointAt(c,V(off+(ax<off?1.6:-1.6),2.1,-2.6),'Right');
   arm(c,'Left',Lw(c,0.42,0.95,0.2),dirW(c,0.8,-0.6,0));
 }else if(act==='shake'){SR.clipAt(c,'headShake',t*0.9+c.phase);
   arm(c,'Left',Lw(c,0.5,1.3,0.3),dirW(c,0.8,-0.4,0));arm(c,'Right',Lw(c,-0.5,1.3,0.3),dirW(c,-0.8,-0.4,0));
 }else if(act==='agree'){SR.clipAt(c,'agree',t*0.9+c.phase);
   arm(c,'Left',Lw(c,0.45,1.05,0.3),dirW(c,0.8,-0.5,0));arm(c,'Right',Lw(c,-0.45,1.05,0.3),dirW(c,-0.8,-0.5,0));
 }else if(act==='walk'){SR.clipAt(c,'walk',t*1.55+c.phase*2);
   const on=heldOnion;on.visible=true;const P=Lw(c,0,1.1,0.45);on.position.copy(P).add(V(0,-0.15,0));
   arm(c,'Left',P.clone().add(dirW(c,0.15,-0.05,0)),dirW(c,0.6,-0.8,0.2));
   arm(c,'Right',P.clone().add(dirW(c,-0.15,-0.05,0)),dirW(c,-0.6,-0.8,0.2));
 }else if(act==='wave'){wave(c,t);
 }else if(act==='wide'){arm(c,'Left',Lw(c,0.62,1.75,0.2),dirW(c,0.9,-0.2,0));arm(c,'Right',Lw(c,-0.62,1.75,0.2),dirW(c,-0.9,-0.2,0));
 }else{idle(c,t)}
}
function stage(li){return t=>{
 hideProps();bangAt=null;
 const [off,mode,actS,actO,card]=PLAN[li];
 const sp=SPEAKER[li],S=sp==='hero'?hero:doubt,O=sp==='hero'?doubt:hero;
 const u=prog(t,li),eu=eio(u);
 let sx=-0.58,sz=0.35,sry=0.3,ox=1.0,oz=-0.75,ory=-0.5;
 let pa=[-0.25,1.0,4.15],pb=[-0.3,1.12,3.45],ta=[-0.35,1.28,-0.8],tb=[-0.38,1.3,-0.9],fov=43,fovB=null,roll=0;
 post.bokeh.enabled=false;
 if(mode==='split'){sx=0.54;sz=0.05;sry=-0.22;ox=-0.54;oz=0.05;ory=0.22;
   pa=[0,1.5,3.55];pb=[0,1.4,3.05];ta=[0,1.3,-0.5];tb=[0,1.32,-0.6];fov=44;
   divider.visible=true;splitCounterL.visible=splitCounterR.visible=true;
 }else if(mode==='heroR'){sx=0.62;sry=-0.32;ox=-1.05;oz=-0.8;ory=0.55;pa=[0.3,0.95,4.15];pb=[0.34,1.08,3.45];ta=[0.42,1.3,-0.8];tb=[0.45,1.32,-0.9];
 }else if(mode==='whip'){sx=-0.62;ox=0.95;oz=-0.55;const w=clamp((u-0.42)/0.16),we=eio(w);
   pa=[lerp(-1.15,0.55,we),1.5,3.95];pb=[lerp(-1.0,0.42,we),1.42,3.4];ta=[lerp(-0.75,0.15,we),1.3,-0.7];tb=[lerp(-0.7,0.1,we),1.32,-0.8];
   roll=Math.sin(Math.PI*we)*0.05;fov=44;
 }else if(mode==='ecu'){sx=0.35;sz=0.3;sry=-0.25;ox=-1.5;oz=-1.45;ory=0.65;
   pa=[1.0,1.85,3.1];pb=[0.78,1.72,2.5];ta=[0.42,1.22,-0.2];tb=[0.44,1.24,-0.3];fov=52;fovB=40;
 }else if(mode==='ots'){ox=1.05;oz=1.7;ory=2.95;sx=-0.62;sz=0.1;sry=0.35;
   pa=[0.5,1.8,3.7];pb=[0.34,1.7,3.05];ta=[-0.58,1.32,-0.6];tb=[-0.62,1.34,-0.7];fov=42;
 }else if(mode==='crane'){sx=-1.55;sz=-1.35;sry=0.5;ox=1.45;oz=-1.9;ory=-0.55;
   pa=[0,4.6,6.4];pb=[0,2.7,4.7];ta=[0,1.1,-2.0];tb=[0,1.2,-2.2];fov=50;fovB=45;
 }else if(mode==='dutch'){sx=0.9;sz=0.32;sry=-0.36;ox=-1.5;oz=-1.2;ory=0.65;
   pa=[0.3,1.5,4.05];pb=[0.44,1.36,3.35];ta=[0.58,1.3,-0.8];tb=[0.62,1.32,-0.9];fov=42;roll=0.1;
 }else if(mode==='profile'){sx=-1.85+u*2.2;sz=-0.5;sry=1.3;ox=-3.0+u*2.2;oz=-1.55;ory=1.3;
   pa=[-1.6+u*2.2,1.45,3.95];pb=[-1.42+u*2.2,1.38,3.5];ta=[sx+0.2,1.28,-0.9];tb=[sx+0.35,1.3,-1.0];fov=44;
 }else if(mode==='insert'){sx=-1.0;sz=-0.2;sry=0.75;ox=1.35;oz=-0.65;ory=-0.85;
   pa=[0.35,1.62,3.5];pb=[0.2,1.52,2.9];ta=[-0.72,1.25,-0.6];tb=[-0.76,1.27,-0.7];fov=44;
 }else if(mode==='orbit'){sx=0;sz=-0.75;sry=0.18;ox=1.9;oz=-2.0;ory=-0.85;
   const a=lerp(-0.72,0.58,eu);pa=[Math.sin(a)*4.3,1.95,Math.cos(a)*4.3-0.7];pb=pa;ta=[0,1.28,-1.1];tb=ta;fov=44;
 }else if(mode==='close2'){sx=-0.55;sz=0.5;sry=0.45;ox=0.62;oz=0.38;ory=-0.52;
   pa=[0,1.68,3.95];pb=[0,1.6,3.3];ta=[0,1.32,-0.4];tb=[0,1.34,-0.55];fov=44;
 }else if(mode==='work'){sx=-0.85;sz=-0.3;sry=0.42;ox=1.15;oz=-0.9;ory=-0.62;
   pa=[-1.85,1.35,3.35];pb=[-1.55,1.42,2.85];ta=[-0.62,1.22,-0.6];tb=[-0.66,1.24,-0.72];fov=44;
 }else if(mode==='dolly'){sx=-0.55;sz=0.35;sry=0.3;ox=1.35;oz=-1.3;ory=-0.7;
   pa=[-0.35,1.45,3.1];pb=[-0.4,1.55,4.35];ta=[-0.38,1.32,-0.8];tb=[-0.4,1.34,-0.9];fov=54;fovB=37;roll=lerp(0,0.06,eu);
 }else if(mode==='payoff'){sx=-0.62;sz=0.4;sry=0.25;ox=0.88;oz=-0.15;ory=-0.45;
   pa=[0,1.85,4.35];pb=[0,2.3,5.3];ta=[0,1.3,-1.4];tb=[0,1.28,-1.8];fov=48;fovB=44;
 }
 if(actS==='fridgePut'){sx=-0.55;sz=-0.55;sry=0.45}
 if(actO==='fridgePut'){ox=-0.55;oz=-0.55;ory=0.45}
 place(S,off+sx,sz,sry);place(O,off+ox,oz,ory);
 idle(S,t);idle(O,t);
 doAct(O,actO,t,off,false);doAct(S,actS,t,off,true);
 // faces
 const doubtCry=CRY_LINES.has(li);
 face(hero,sp==='hero'?'grin':'smug');
 face(doubt,doubtCry?'cry':(sp==='doubt'?'wide':'grin'));
 animTears(doubt,t,doubtCry&&doubt.root.visible);
 const mistOn=(off===40);
 animMist(off+0.55,1.9,-1.75,t,mistOn);
 fridgeLight.position.set(off+0.55,1.9,-1.6);fridgeLight.intensity=mistOn?12:4;
 warmLight.position.set(off,2.7,0.6);
 EXP=off===40?0.70:off===80?0.76:0.74;HEMI=0.9;
 const C=a=>V(off+a[0],a[1]+Math.sin(t*1.4+li)*0.012,a[2]);
 look(vl(C(pa),C(pb),eu),vl(C(ta),C(tb),eu),fovB===null?fov:lerp(fov,fovB,eu),roll);
 if(['hero','heroR','ecu','ots','insert','split'].includes(mode)){
   post.bokeh.enabled=true;post.bokeh.uniforms.focus.value=camera.position.distanceTo(focus);
   post.bokeh.uniforms.aperture.value=mode==='ecu'?0.0013:0.0011;}
 shadowR=(mode==='crane'||mode==='payoff')?15:11;
 if(sp==='doubt')bangAt=headC(doubt).add(V(0.36,0.56,0));
 cardAt=[card,li===0?118:104,li===0?104:84,li%3===0?'#ffe36b':li%3===1?'#ffffff':'#9fe8ff'];
 updateBlobs();
}}
const SHOTS=PLAN.map((_,li)=>({t0:li===0?0:L(li)-0.08,li,fn:stage(li)}));

// ---------- overlay: Anton captions + cards ----------
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const prevC=document.createElement('canvas');prevC.width=WW;prevC.height=HH;const pg=prevC.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(['onion','knife','cries','crying','because','fridge','fifteen','minutes','tears','slows','sting','twenty','chill','chop','suspicious','whole','unpeeled','cold','freezer','texture','warm','suffer','sharp','crushes','crushed','exactly','clean','less','root','tear','intact','claw','fingertips','knuckles','timer','firm','smell','slice','cry','chemicals','cells','gas','syn-propanethial','s-oxide','eyes','slowly','vapor','fewer','zero','everyone','sensitive','water','sliced','smiling','combo','goggles','subscribe','kitchen','hack']);
function caption(t){let w=null,i=-1;for(let k=0;k<ALLW.length;k++)if(t>=ALLW[k].t-0.02){w=ALLW[k];i=k}
 if(!w)return;const nx=ALLW[i+1],end=nx?Math.min(nx.t-0.02,w.e+0.35):w.e+0.35;if(t>end)return;
 const txt=w.w.replace(/["“”]/g,'');const S=WW/1080,p=backOut((t-w.t+0.02)/0.12);
 og.save();og.translate(WW/2,HH*0.885);og.scale(S*(0.82+0.18*p),S*(0.82+0.18*p));
 og.font='104px Anton, sans-serif';og.textAlign='center';og.textBaseline='middle';og.lineJoin='round';
 const k=Math.min(1,920/og.measureText(txt).width);og.scale(k,k);og.lineWidth=22;og.strokeStyle='#000';og.strokeText(txt,0,0);
 og.fillStyle=KEYWORDS.has(txt.toLowerCase().replace(/[^a-z-]/g,''))?'#ffe14d':'#ffffff';og.fillText(txt,0,0);og.restore()}
function cardDraw(t){if(!cardAt)return;const[text,y,sz,colr]=cardAt;const S=WW/1080;og.save();og.translate(WW/2,y*S);og.scale(S,S);og.rotate(-0.03);
 og.font=`${sz}px Anton, sans-serif`;og.textAlign='center';og.textBaseline='middle';og.lineJoin='round';og.lineWidth=sz*0.2;og.strokeStyle='#000';og.strokeText(text,0,0);og.fillStyle=colr;og.fillText(text,0,0);og.restore()}
function bangDraw(t){if(!bangAt)return;const p=bangAt.clone().project(camera);if(p.z>1)return;const x=(p.x+1)/2*WW,y=(1-p.y)/2*HH,S=WW/1080,s=1+0.08*Math.sin(t*30);
 og.save();og.translate(x,y);og.scale(S*s,S*s);og.font='120px Anton, sans-serif';og.textAlign='center';og.textBaseline='middle';og.lineWidth=18;og.strokeStyle='#000';og.strokeText('!',0,0);og.fillStyle='#ffe14d';og.fillText('!',0,0);og.restore()}

function renderScene(t,li){
 SHOTS[li].fn(t);
 const cur=lineAt(t),sp=SPEAKER[cur];
 if(talking(cur,t)){if(sp==='hero')face(hero,'talk');else face(doubt,CRY_LINES.has(cur)?'cryTalk':'talk')}
 ALL.forEach(c=>SR.updateLimbs(c));
 const f=focus.clone();const texel=(2*shadowR)/4096;
 f.x=Math.round(f.x/texel)*texel;f.y=Math.round(f.y/texel)*texel;f.z=Math.round(f.z/texel)*texel;
 sun.target.position.copy(f);sun.position.copy(f).addScaledVector(SUNDIR,55);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=130;sc.updateProjectionMatrix();
 renderer.toneMappingExposure=EXP;hemi.intensity=HEMI;U.uTime.value=t;post.render();
}
function render(t){
 let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k].t0)i=k;
 const local=t-SHOTS[i].t0,DISS=0.22;
 if(i>0&&local<DISS){ // dissolve-dominant transitions (Ricks target)
   renderScene(SHOTS[i].t0-0.001,i-1);pg.clearRect(0,0,WW,HH);pg.drawImage(canvas,0,0);
   renderScene(t,i);
   og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);
   og.save();og.globalAlpha=1-local/DISS;og.drawImage(prevC,0,0);og.restore();
 }else{
   renderScene(t,i);
   og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);
 }
 cardDraw(t);bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92);
}
window.DUR=DUR;window.frame=render;window.FL=FL;window.PLAN=PLAN;window.ready=true;
