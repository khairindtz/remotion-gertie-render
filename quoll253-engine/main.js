// Video 253 Spotted-tailed Quoll — GAYA BARU+MANDAT+Harness²: rigged 3D white deadpan, pear, noodle, mitten,
// dua kaki+sepatu, benda realistis (trough/truss/menara/kapal ref Wikimedia) grip benar, kamera crane/hero/OTS/ECU snap/whip/dolly Dutch. TANPA Tommy/Raka.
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
const L=i=>FL[i].start,DUR=FL[FL.length-1].end+0.55; // tail callback hold >=90dtk
const SPEAKER=["maya", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "narr", "finn", "maya", "finn", "maya"];
const talking=(li,t)=>FL[li].words.some(w=>t>=w.t&&t<w.t+Math.max(0.09,(w.e-w.t)*0.6));
const lineAt=t=>{let i=0;FL.forEach((l,k)=>{if(t>=l.start-0.08)i=k});return i};
const canvas=document.createElement('canvas');canvas.width=WW;canvas.height=HH;document.body.appendChild(canvas);
const renderer=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true});
renderer.setSize(WW,HH,false);renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();scene.background=new THREE.Color('#8fb4c4');
scene.fog=new THREE.Fog('#a8b898',45,150);
const camera=new THREE.PerspectiveCamera(45,WW/HH,0.03,400);
const hemi=new THREE.HemisphereLight('#ffe8c8','#5a6a4a',1.9);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffd29a',4.4);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-0.0003;sun.shadow.normalBias=0.03;sun.shadow.radius=4;scene.add(sun,sun.target);
const SUNDIR=V(-0.45,0.75,0.48).normalize();
const SR=await makeStickRig(scene,'./assets/rigs/Xbot.glb');SR.setInkRes(WW,HH);
const post=makePost({renderer,scene,camera,W:WW,H:HH});const U=post.grade.uniforms;
renderer.toneMappingExposure=0.76;U.uSat.value=1.18;U.uCon.value=1.16;U.uWarm.value=0.09;U.uVig.value=0.30;U.uTeal.value=0.06;
post.bloomPass.threshold=0.8;post.bloomPass.strength=0.45;
const IK='#17141a',EX=82;
const lidEyes=g=>{for(const sd of[-1,1]){g.save();g.beginPath();g.rect(sd*EX-60,-78,120,120);g.clip();g.fillStyle=IK;g.beginPath();g.ellipse(sd*EX+3,-70,27,32,0,0,7);g.fill();g.restore();g.strokeStyle=IK;g.lineWidth=14;g.beginPath();g.moveTo(sd*EX-36,-78);g.quadraticCurveTo(sd*EX,-84,sd*EX+38,-76);g.stroke();}};
const ringEyes=g=>{for(const sd of[-1,1]){g.fillStyle='#fff';g.strokeStyle=IK;g.lineWidth=20;g.beginPath();g.ellipse(sd*EX,-6,68,82,0,0,7);g.fill();g.stroke();g.fillStyle=IK;g.beginPath();g.arc(sd*EX,0,20,0,7);g.fill();}};
const brows=(g,tilt=0,y=-100)=>{g.strokeStyle=IK;g.lineWidth=32;g.lineCap='round';for(const sd of[-1,1]){g.beginPath();g.moveTo(sd*110,y+tilt*30);g.quadraticCurveTo(sd*180,y-14,sd*250,y-tilt*30);g.stroke();}};
const mFrownS=g=>{g.strokeStyle=IK;g.lineWidth=15;g.beginPath();g.moveTo(-22,100);g.quadraticCurveTo(2,84,26,102);g.stroke();};
const mOpen=(g,w=52,h=62,y=195)=>{g.fillStyle='#5c1212';g.strokeStyle=IK;g.lineWidth=14;g.beginPath();g.ellipse(0,y,w*0.75,h*0.55,0,0,7);g.fill();g.stroke();};
const mO=g=>{g.strokeStyle=IK;g.lineWidth=24;g.beginPath();g.ellipse(0,225,26,32,0,0,7);g.stroke();};
const mSmile=g=>{g.strokeStyle=IK;g.lineWidth=26;g.beginPath();g.moveTo(-70,190);g.quadraticCurveTo(0,250,70,190);g.stroke();};
const FACES={calm:g=>{lidEyes(g);mFrownS(g)},talk:g=>{ringEyes(g);brows(g,0.05,-150);mOpen(g)},
 wide:g=>{ringEyes(g);brows(g,-0.5,-150);mO(g)},shout:g=>{lidEyes(g);brows(g,0.7,-92);mOpen(g,80,95,180)},
 smug:g=>{lidEyes(g);brows(g,0.2,-86);g.strokeStyle=IK;g.lineWidth=26;g.beginPath();g.moveTo(-55,205);g.quadraticCurveTo(10,240,75,180);g.stroke();},
 grin:g=>{ringEyes(g);brows(g,-0.2,-150);mSmile(g)}};
const big=f=>g=>{g.translate(0,-24);g.scale(1.42,1.22);f(g)};
const FT={};for(const k in FACES)FT[k]=SR.faceTex(big(FACES[k]),false,true);
const face=(c,m)=>{c.faceMesh.material.map=FT[m]||FT.calm};
const base={headCol:'#ffffff',headR:0.3,bodyW:0.82,headInk:0.004,headInkClean:true,capBack:true,inkPx:4.5,headLift:0.78,headFwd:0.55,flatHead:true,bodyInk:0.02,headShape:'rround',roundBottom:true,limbK:0.6,head:'ball',face:()=>{},rick:true,shoe:'#111',sole:'#111',armCol:'#3a2418',legCol:'#2b2230',shoeCol:'#17120e',flatCloth:true,noodle:true,mitten:true};
// inga=pahlawan engineer oranye hi-vis+cap, bram=peragu kapten navy+beret
const maya=SR.build({...base,jacket:'#0e6e8e',jacket2:'#0a4e66',style:'tunic',details:['buttons','belt'],btn:'#333333',beltCol:'#3a2416',pattern:['vest','#f2cf2c'],hat:'boonie',hatCol:'#e86a10'});
const finn=SR.build({...base,jacket:'#e86a10',jacket2:'#b84e08',style:'tunic',details:['collar','belt'],beltCol:'#3a2416',pattern:['stripes','#ffffff'],hat:'cap',hatCol:'#1c5a8e'});
const CROWDDEF=[['#e5483a','#b02e24',['belt']],['#f2cf2c','#c9a516',['collar']],['#6cc04a','#4a9431',['buttons']],['#9a6ad6','#6e46a6',['sash']],['#3f8de0','#2a65a8',['buttons']],['#ee7a10','#b85a08',['belt']]];
const crowd=CROWDDEF.map(([a,b,det],i)=>SR.build({...base,jacket:a,jacket2:b,style:'tunic',details:det,pattern:[['dots','#ffffff'],['plaid','#16857a'],['hstripes','#c5a6ef'],['zigzag','#e0a60f'],['pinstripe','#bcd8f7'],['stripes','#ffffff']][i],hat:i%3===0?'cap':i%3===1?'beret':undefined,hatCol:['#2a65a8','#8e1b22','#333'][i%3]}));
const guide=crowd[0];const ALL=[maya,finn,...crowd];
ALL.forEach((c,i)=>{c.root.scale.setScalar(0.8);c.phase=i*0.37;c.root.rotation.order='YXZ';face(c,'calm')});
ALL.forEach(c=>{const b=new THREE.Mesh(new THREE.CircleGeometry(0.55,24),new THREE.MeshBasicMaterial({color:'#0c1412',transparent:true,opacity:0.34,depthWrite:false}));b.rotation.x=-Math.PI/2;b.position.y=0.02;b.renderOrder=1;c.root.add(b)});
const Lw=(c,x,y,z)=>{c.root.updateMatrixWorld(true);return c.root.localToWorld(V(x,y,z))};
const dirW=(c,x,y,z)=>V(x,y,z).applyQuaternion(c.root.quaternion).normalize();
const arm=(c,s,target,hint)=>SR.limb(c,s+'Arm',s+'ForeArm',s+'Hand',target,hint||dirW(c,(s==='Left'?1:-1)*0.7,-0.6,-0.3));
function place(c,x,z,ry=0,y=0){c.root.visible=true;c.root.rotation.set(0,ry,0);c.root.position.set(x,y,z);c.root.updateMatrixWorld(true)}
function idle(c,t){SR.clipAt(c,'idle',t+c.phase*3);const f=dirW(c,0,0,1);SR.rotWorld(c.bone('LeftArm'),f,0.5);SR.rotWorld(c.bone('RightArm'),f,-0.5);SR.rotWorld(c.bone('LeftForeArm'),f,-0.3);SR.rotWorld(c.bone('RightForeArm'),f,0.3)}
function pointAt(c,P,s='Right'){const sh=SR.wp(c.bone(s+'Arm'));arm(c,s,sh.clone().add(P.clone().sub(sh).normalize().multiplyScalar(0.62)),dirW(c,s==='Left'?1:-1,-0.3,0))}
function wave(c,t){const s=Math.sin(t*9);arm(c,'Right',Lw(c,-0.55+0.12*s,2.0,0.12),dirW(c,-1,-0.2,-0.3));arm(c,'Left',Lw(c,0.55-0.12*s,2.0,0.12),dirW(c,1,-0.2,-0.3))}
const headC=c=>c.head.getWorldPosition(new THREE.Vector3());
function canvasTex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
let seed=253;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
// beton pucat berpanel (ref menara/piers), baja truss gelap, air kanal gelap, rumput floodplain
const texConcrete=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#c9c4b8';g.fillRect(0,0,w,h);
 for(let i=0;i<500;i++){g.fillStyle=['#b8b2a4','#d8d2c4','#a8a294'][i%3];g.globalAlpha=0.4;g.fillRect(rnd()*w,rnd()*h,20+rnd()*60,8+rnd()*24)}
 g.globalAlpha=0.65;g.strokeStyle='#8a8478';g.lineWidth=3;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(0,i*h/4);g.lineTo(w,i*h/4);g.stroke();g.beginPath();g.moveTo(i*w/4,0);g.lineTo(i*w/4,h);g.stroke()}g.globalAlpha=1},2,2);
const texGrass=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#5a8a3e';g.fillRect(0,0,w,h);
 for(let i=0;i<1400;i++){g.fillStyle=['#6aa04a','#4a7a34','#7ab058','#8a9a4a'][i%4];g.globalAlpha=0.55;g.fillRect(rnd()*w,rnd()*h,3,9+rnd()*14)}g.globalAlpha=1},8,8);
const texWater=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#23444e';g.fillRect(0,0,w,h);
 for(let i=0;i<900;i++){g.fillStyle=['#2e5a66','#1a343e','#7ab8c4','#cfe8dd'][i%4];g.globalAlpha=i%4>=2?0.5:0.4;g.fillRect(rnd()*w,rnd()*h,i%4>=2?4:18,2)}g.globalAlpha=1},6,6);
const texPave=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#b0aa9c';g.fillRect(0,0,w,h);
 g.strokeStyle='#8a8474';g.lineWidth=3;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(0,i*h/8);g.lineTo(w,i*h/8);g.stroke();g.beginPath();g.moveTo(i*w/8,0);g.lineTo(i*w/8,h);g.stroke()}},4,4);
const mat=(c,r=0.85,m=0,map=null)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,map});
const M={concrete:mat('#ffffff',0.92,0,texConcrete),conc2:mat('#a8a294',0.95),steel:mat('#3a4248',0.5,0.65),steel2:mat('#565e64',0.45,0.7),
 pale:mat('#d8d2c2',0.7,0.15),water:mat('#ffffff',0.2,0.08,texWater),grass:mat('#ffffff',1,0,texGrass),pave:mat('#ffffff',0.95,0,texPave),
 wood:mat('#7a4c28',0.9),wood2:mat('#96602f',0.9),brass:mat('#b08a3a',0.35,0.8),glass:new THREE.MeshStandardMaterial({color:'#bfe0ea',transparent:true,opacity:0.3,roughness:0.1}),
 hull:mat('#8e1b22',0.55,0.3),hull2:mat('#1c3a5e',0.55,0.3),white:mat('#f2eee2',0.6),dark:mat('#22262a',0.8),
 green:mat('#2e7a3e',0.95),green2:mat('#4a9a4e',0.95),trunk:mat('#5a3a22',0.95),red:mat('#d93a2b',0.7),yellow:mat('#f2cf2c',0.7)};
function mesh(geo,material,x=0,y=0,z=0,parent=scene){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
const box=(w,h,d,material,x,y,z,parent)=>mesh(new THREE.BoxGeometry(w,h,d),material,x,y,z,parent);
const cyl=(r1,r2,h,material,x,y,z,parent,seg=16)=>mesh(new THREE.CylinderGeometry(r1,r2,h,seg),material,x,y,z,parent);
const sph=(r,material,x,y,z,parent)=>mesh(new THREE.SphereGeometry(r,20,15),material,x,y,z,parent);
{const skyTex=canvasTex(64,512,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3e7a8e');gr.addColorStop(0.55,'#7fb8a8');gr.addColorStop(1,'#f2c898');g.fillStyle=gr;g.fillRect(0,0,w,h)});
 const sky=new THREE.Mesh(new THREE.SphereGeometry(180,24,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false}));sky.position.y=10;scene.add(sky);
 for(let i=0;i<16;i++){const cl=new THREE.Group();cl.position.set(-25+rnd()*175,10+rnd()*7,-34-rnd()*22);scene.add(cl);
  for(let k=0;k<5;k++){const s=sph(1.6+rnd()*1.8,new THREE.MeshBasicMaterial({color:'#eef4f2',fog:false}),k*1.7-3.4,rnd()*0.7,rnd()*1.2,cl);s.scale.y=0.45;s.castShadow=false}}}
function board(text,x,y,z,ry=0,scale=1,parent=scene,sub=''){const tex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#f6ead2';g.fillRect(0,0,w,h);g.strokeStyle='#7a4c26';g.lineWidth=18;g.strokeRect(9,9,w-18,h-18);
  g.fillStyle='#144a6a';g.textAlign='center';g.textBaseline='middle';let fs=88;g.font=`${fs}px Anton, sans-serif`;while(g.measureText(text).width>w-50&&fs>28){fs-=6;g.font=`${fs}px Anton, sans-serif`}
  g.fillText(text,w/2,sub?h/2-34:h/2);if(sub){g.fillStyle='#3a2e26';g.font='42px Anton, sans-serif';g.fillText(sub,w/2,h/2+58);}});
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);
 mesh(new THREE.PlaneGeometry(2.2*scale,1.1*scale),new THREE.MeshStandardMaterial({map:tex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,g);
 box(2.3*scale,1.2*scale,0.07,M.wood,0,0,-0.05,g);cyl(0.05,0.06,1.5,M.wood,-0.8*scale,-1.15*scale,-0.05,g);cyl(0.05,0.06,1.5,M.wood,0.8*scale,-1.15*scale,-0.05,g);return g}
const flags=[];
function tree(parent,x,z,s=1,y=0){const tr=new THREE.Group();tr.position.set(x,y,z);tr.scale.setScalar(s);parent.add(tr);
 cyl(0.09,0.14,1.5,M.trunk,0,0.75,0,tr,8);
 for(let q=0;q<5;q++){const c1=sph(0.5+rnd()*0.35,q%2?M.green:M.green2,(rnd()-0.5)*1.0,1.8+q*0.34,(rnd()-0.5)*0.8,tr);c1.scale.y=1.12}
 return tr}
function railing(parent,x0,x1,y,z){const len=x1-x0;for(const dy of[0,0.42]){const r=cyl(0.03,0.03,len,M.steel2,(x0+x1)/2,y+dy,z,parent,8);r.rotation.z=Math.PI/2}
 for(let x=x0;x<=x1+0.01;x+=1.1)cyl(0.025,0.025,0.85,M.steel,x,y-0.0,z,parent,6)}









// ===== Video 253 sets ref ref-photos/: quoll coklat bintik putih besar sampai ekor, hidung pink, telinga bulat =====
const texCoat=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#755334';g.fillRect(0,0,w,h);
 for(let i=0;i<2600;i++){g.strokeStyle=['#5e4430','#826244','#4e3826','#947052'][i%4];g.globalAlpha=0.5;g.lineWidth=2;
  const x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-0.5)*8,y+12+rnd()*20);g.stroke()}
 g.globalAlpha=0.96;g.fillStyle='#f6f2e8';
 for(let i=0;i<11;i++){g.beginPath();g.ellipse(rnd()*w,rnd()*h,13+rnd()*13,10+rnd()*10,rnd()*3,0,7);g.fill()}
 g.globalAlpha=1},2,2);
const texSoil=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#5e5a3c';g.fillRect(0,0,w,h);
 for(let i=0;i<3000;i++){g.fillStyle=['#5e5a3c','#6e6a48','#4e4c32','#7a7450','#55603e'][i%5];g.globalAlpha=0.55;
  g.fillRect(rnd()*w,rnd()*h,3+rnd()*10,2+rnd()*5)}
 for(let i=0;i<500;i++){g.strokeStyle=['#8a7a4e','#6e7a46','#a08a58'][i%3];g.globalAlpha=0.6;g.lineWidth=2;const x=rnd()*w,y=rnd()*h;
  g.beginPath();g.moveTo(x,y);g.lineTo(x+(rnd()-0.5)*14,y-8-rnd()*16);g.stroke()}g.globalAlpha=1},6,6);
const texLeaf=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#425e34';g.fillRect(0,0,w,h);
 for(let i=0;i<1100;i++){g.fillStyle=['#527a40','#38502c','#648a4c','#476a38'][i%4];g.globalAlpha=0.65;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,18+rnd()*34,5+rnd()*9,rnd()*3,0,7);g.fill()}g.globalAlpha=1},4,4);
const texBark=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#7a6a58';g.fillRect(0,0,w,h);
 for(let i=0;i<240;i++){g.fillStyle=['#8a7a64','#6a5a48','#9a8a72','#5a4c3c'][i%4];g.globalAlpha=0.55;
  g.beginPath();g.ellipse(rnd()*w,rnd()*h,8+rnd()*18,50+rnd()*100,0,0,7);g.fill()}g.globalAlpha=1},2,3);
const layerTex=canvasTex(512,640,(g,w,h)=>{
 g.fillStyle='#f2ead2';g.fillRect(0,0,w,h);g.strokeStyle='#2a1c10';g.lineWidth=10;g.strokeRect(5,5,w-10,h-10);
 // quoll profile: brown spotted body + long spotted tail curling right
 g.strokeStyle='#6e5138';g.lineWidth=52;g.lineCap='round';
 g.beginPath();g.moveTo(w*0.62,360);g.quadraticCurveTo(w*0.92,330,w*0.88,170);g.stroke();
 g.fillStyle='#f6f2e8';for(const [x,y,r] of [[0.78,330,17],[0.9,270,15],[0.9,205,13],[0.87,160,11]]){g.beginPath();g.arc(w*x,y,r,0,7);g.fill()}
 g.strokeStyle='#2a1c10';g.lineWidth=7;g.fillStyle='#6e5138';
 g.beginPath();g.ellipse(w*0.42,350,150,104,0,0,7);g.fill();g.stroke();
 g.fillStyle='#f6f2e8';for(let i=0;i<18;i++){g.beginPath();g.ellipse(w*0.42-120+rnd()*240,285+rnd()*120,15+rnd()*12,11+rnd()*9,rnd()*3,0,7);g.fill()}
 g.fillStyle='#8a6a4c';g.beginPath();g.ellipse(w*0.2,300,82,66,-0.2,0,7);g.fill();g.stroke();
 g.fillStyle='#d88a7a';g.beginPath();g.ellipse(w*0.07,322,22,16,0,0,7);g.fill();
 for(const sd of[-1,1]){g.fillStyle='#6e5138';g.beginPath();g.ellipse(w*0.24+sd*36,232,30,38,sd*0.15,0,7);g.fill();g.stroke();
  g.fillStyle='#c87a68';g.beginPath();g.ellipse(w*0.24+sd*36,238,16,24,sd*0.15,0,7);g.fill()}
 g.fillStyle='#17100a';g.beginPath();g.arc(w*0.17,292,13,0,7);g.fill();
 g.fillStyle='#e8dcc2';for(const lx of[0.28,0.58]){g.fillRect(w*lx-16,430,34,66)}
 g.textAlign='center';g.font='56px Anton, sans-serif';g.fillStyle='#7a3a1e';g.fillText('SPOTS ON TAIL?!',w/2,h*0.86);
 g.font='42px Anton, sans-serif';g.fillStyle='#2e5a2e';g.fillText('ONLY THIS QUOLL',w/2,h*0.94);});
const MM={coat:mat('#ffffff',0.95,0,texCoat),brown:mat('#6e5138',0.95),brown2:mat('#826244',0.95),
 cream:mat('#e8dcc2',0.95),faceW:mat('#f6f2e8',0.9),dark:mat('#241a12',0.95),pupil:mat('#120c08',0.25),
 nose:mat('#c86a62',0.45),earIn:mat('#c87a68',0.8),claw:mat('#e8dcc2',0.45),
 grassDry:mat('#a89a62',0.98),grassGrn:mat('#5e7a42',0.98),
 leaf:mat('#ffffff',0.95,0,texLeaf),leaf2:mat('#527a40',0.95),leaf3:mat('#38502c',0.95),euc:mat('#7a9a7e',0.9),
 soil:mat('#ffffff',0.98,0,texSoil),wood:mat('#6e4a26',0.92),wood2:mat('#8a5e30',0.92),
 bark:mat('#ffffff',0.92,0,texBark),rock:mat('#8a8474',0.95),rock2:mat('#6e6858',0.95),
 devil:mat('#2a2426',0.95),devilW:mat('#e8e2d4',0.9),fox:mat('#c85e28',0.95),foxW:mat('#f2ead8',0.95),
 cat:mat('#7a7268',0.95),toad:mat('#7a7a4e',0.85),toad2:mat('#5e5e3a',0.85),
 bird:mat('#4a7ab8',0.8),bird2:mat('#e8b83a',0.8),possum:mat('#8a8078',0.95),
 water:new THREE.MeshStandardMaterial({color:'#3e6a7a',transparent:true,opacity:0.82,roughness:0.15,metalness:0.1}),
 steel:mat('#8a9298',0.35,0.8),alu:mat('#c8ccd0',0.3,0.85),black:mat('#17141a',0.6),white:mat('#f6f0e2',0.7),
 red:mat('#c83a2a',0.6),yellow:mat('#f2cf2c',0.6),orange:mat('#e86a10',0.65),teal:mat('#0e7a6e',0.6),
 glass:new THREE.MeshStandardMaterial({color:'#cfeaf2',transparent:true,opacity:0.3,roughness:0.08}),
 glow:new THREE.MeshStandardMaterial({color:'#ffe36b',emissive:'#c89a1e',emissiveIntensity:0.8,roughness:0.4}),
 ring:new THREE.MeshStandardMaterial({color:'#7ff2e2',emissive:'#1e8a7a',emissiveIntensity:0.9,transparent:true,opacity:0.9,roughness:0.3})};
const swimmers=[],bubbles=[],snowflakes=[],TARHEADS=[],LEAPERS=[],HOPPERS=[];let glowLayer=null;
function limbTube(parent,pts,r,material){const curve=new THREE.CatmullRomCurve3(pts.map(p=>V(...p)));
 const m=mesh(new THREE.TubeGeometry(curve,14,r,7),material,0,0,0,parent);return m}
function fern(parent,x,z,h=1.2,n=8){const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);
 for(let i=0;i<n;i++){const a=i/n*6.28,bl=cyl(0.01,0.035,h*(0.7+rnd()*0.5),i%2?MM.grassGrn:MM.leaf2,Math.cos(a)*0.22,h*0.4,Math.sin(a)*0.22,g,5);
  bl.rotation.z=Math.cos(a)*0.55;bl.rotation.x=-Math.sin(a)*0.55;bl.castShadow=false}
 return g}
function quoll(parent,x,z,s=1,ry=0,mode='stand',y=0,spottedTail=true){
 const g=new THREE.Group();g.position.set(x,y,z);g.rotation.order='YXZ';g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 if(mode==='stalk')g.rotation.x=0.14; if(mode==='leap')g.rotation.x=-0.35;
 // low-slung robust body, cream belly
 const body=sph(0.5,MM.coat,0,0.5,-0.1,g);body.scale.set(0.78,0.72,1.58);
 const chest=sph(0.4,MM.coat,0,0.5,0.48,g);chest.scale.set(0.78,0.76,0.9);
 const belly=sph(0.4,MM.cream,0,0.38,0.02,g);belly.scale.set(0.58,0.44,1.25);
 const rump=sph(0.44,MM.coat,0,0.52,-0.66,g);rump.scale.set(0.82,0.8,0.9);
 for(const sd of[-1,1])for(let i=0;i<7;i++){const sp=sph(0.075-(i%3)*0.014,MM.faceW,sd*0.37,0.62-(i%2)*0.17,0.42-i*0.19,g);sp.scale.set(0.28,0.85,1.15);sp.castShadow=false}
 for(const sd of[-1,1]){const th=sph(0.21,MM.coat,sd*0.3,0.42,-0.58,g);th.scale.set(0.62,0.95,1.15);
  const sh=sph(0.17,MM.coat,sd*0.27,0.42,0.44,g);sh.scale.set(0.6,0.95,0.95)}
 if(mode==='pouch'){const p=sph(0.3,MM.cream,0,0.3,0.18,g);p.scale.set(0.85,0.55,1.0);
  for(let i=-1;i<=1;i++){const j=sph(0.11,MM.brown2,i*0.16,0.4,0.42,g);j.scale.set(0.9,0.8,1.0);
   sph(0.035,MM.nose,i*0.16,0.38,0.53,g);
   for(const sd of[-1,1])sph(0.028,MM.pupil,i*0.16+sd*0.05,0.46,0.5,g)}}
 // LONG thick tail, white spots continuing (diagnostic) or plain (northern comparison)
 for(let i=0;i<11;i++){const t=i/10,tx=Math.sin(t*2.6)*0.55,ty=0.52-t*0.28+t*t*0.72,tz=-1.02-t*1.0+t*t*0.55,seg=sph(0.135-t*0.05,MM.coat,tx,ty,tz,g);
  seg.scale.set(0.9,0.95,1.2);
  if(spottedTail&&i>0){const sp=sph(0.068-t*0.022,MM.faceW,tx+(i%2?0.1:-0.1),ty+0.07,tz,g);
   sp.scale.set(0.75,0.55,1.25);sp.castShadow=false;
   const sp2=sph(0.05-t*0.015,MM.faceW,tx,ty+0.11,tz+0.05,g);sp2.scale.set(1,0.45,1.2);sp2.castShadow=false}}
 // pointed head, pink nose, round ears pink inside
 const headG=new THREE.Group();headG.position.set(0,mode==='stalk'?0.52:0.64,0.92);g.add(headG);TARHEADS.push({g:headG,ph:rnd()*6.28});
 const head=sph(0.24,MM.brown2,0,0,0,headG);head.scale.set(0.82,0.78,1.18);
 const snout=sph(0.16,MM.brown2,0,-0.06,0.26,headG);snout.scale.set(0.74,0.62,1.12);
 const jaw=sph(0.11,MM.cream,0,-0.14,0.24,headG);jaw.scale.set(0.68,0.4,1.05);
 sph(0.042,MM.nose,0,-0.03,0.44,headG);
 for(const sd of[-1,1]){
  const ear=sph(0.078,MM.brown,sd*0.14,0.17,-0.1,headG);ear.scale.set(0.95,1.0,0.4);ear.rotation.z=-sd*0.25;
  const earIn=sph(0.055,MM.earIn,sd*0.15,0.19,-0.05,headG);earIn.scale.set(0.8,1,0.32);
  sph(0.036,MM.pupil,sd*0.12,0.03,0.24,headG);
  const hi=sph(0.012,MM.white,sd*0.12-0.012,0.055,0.27,headG);hi.castShadow=false;
}
 // four short sturdy legs, pink-grey paws, claws
 const legPos=[[-0.28,0.42],[0.28,0.42],[-0.32,-0.52],[0.32,-0.52]];
 legPos.forEach(([lx,lz],li)=>{
  const front=li<2;let footY=0.07,footZ=lz+(front?0.04:0.02);
  if(mode==='leap'&&front){footY=0.55;footZ=lz+0.4}
  if(mode==='stalk'&&li===1){footY=0.18;footZ=lz+0.42}
  limbTube(g,[[lx,0.44,lz],[lx*1.06,(0.44+footY)/2,(lz+footZ)/2],[lx,footY+0.08,footZ]],front?0.105:0.125,MM.brown2);
  const foot=sph(0.105,MM.brown2,lx,footY,footZ+0.05,g);foot.scale.set(0.9,0.45,1.3);
  for(let cI=-1;cI<=1;cI++){const cl=mesh(new THREE.ConeGeometry(0.022,0.13,7),MM.claw,lx+cI*0.06,footY-0.01,footZ+0.22,g);
   cl.rotation.x=Math.PI/2+0.5}});
 HOPPERS.push({g,x,y,ph:rnd()*6.28});
 return g}
function devil(parent,x,z,s=1,ry=0){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 const b=sph(0.55,MM.devil,0,0.62,-0.05,g);b.scale.set(0.9,0.82,1.25);
 const hd=sph(0.36,MM.devil,0,0.72,0.62,g);hd.scale.set(0.95,0.85,1.0);
 const sn=sph(0.2,MM.devil,0,0.62,0.92,g);sn.scale.set(0.85,0.65,1.0);sph(0.07,MM.nose,0,0.66,1.12,g);
 for(const sd of[-1,1]){const e=sph(0.13,MM.devil,sd*0.24,1.02,0.5,g);e.scale.set(0.85,1.05,0.45);
  const ei=sph(0.08,MM.earIn,sd*0.24,1.02,0.56,g);ei.scale.set(0.8,1,0.35);
  sph(0.04,MM.pupil,sd*0.16,0.78,0.92,g);
  const patch=sph(0.16,MM.devilW,sd*0.42,0.62,0.28,g);patch.scale.set(0.35,0.9,1.1);patch.castShadow=false}
 const rumpPatch=sph(0.3,MM.devilW,0,0.72,-0.68,g);rumpPatch.scale.set(1.1,0.7,0.4);
 limbTube(g,[[0,0.6,-0.72],[0.1,0.35,-1.25],[0.2,0.18,-1.6]],0.09,MM.devil);
 for(const [lx,lz] of [[-0.3,0.4],[0.3,0.4],[-0.34,-0.48],[0.34,-0.48]]){
  limbTube(g,[[lx,0.55,lz],[lx,0.3,lz],[lx,0.12,lz+0.04]],0.11,MM.devil);
  const f=sph(0.12,MM.devil,lx,0.07,lz+0.08,g);f.scale.set(0.9,0.45,1.35)}
 HOPPERS.push({g,x,y:0,ph:rnd()*6.28});return g}
function foxCat(parent,x,z,s,ry,kind){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 const coatM=kind==='fox'?MM.fox:MM.cat;
 const b=sph(0.42,coatM,0,0.78,-0.05,g);b.scale.set(0.72,0.72,1.3);
 const hd=sph(0.26,coatM,0,1.05,0.62,g);hd.scale.set(0.85,0.85,0.95);
 const sn=sph(0.15,kind==='fox'?MM.foxW:MM.cat,0,0.96,0.86,g);sn.scale.set(0.7,0.6,1.15);sph(0.045,MM.dark,0,1.0,1.02,g);
 for(const sd of[-1,1]){const e=mesh(new THREE.ConeGeometry(0.11,0.34,8),coatM,sd*0.15,1.38,0.55,g);e.rotation.z=-sd*0.15;
  sph(0.035,MM.pupil,sd*0.11,1.1,0.84,g)}
 if(kind==='fox'){for(let i=0;i<6;i++){const t=i/5,seg=sph(0.16-t*0.03,i>=4?MM.foxW:MM.fox,Math.sin(t*1.4)*0.14,0.78-t*0.4,-0.62-t*0.55,g);seg.scale.set(0.9,1.1,0.9)}}
 else limbTube(g,[[0,0.85,-0.6],[0.25,1.25,-1.05],[0.4,1.7,-1.15]],0.055,MM.cat);
 for(const [lx,lz] of [[-0.22,0.38],[0.22,0.38],[-0.24,-0.45],[0.24,-0.45]]){
  limbTube(g,[[lx,0.7,lz],[lx,0.38,lz],[lx,0.12,lz+0.03]],0.07,kind==='fox'?MM.dark:MM.cat);
  const f=sph(0.09,coatM,lx,0.06,lz+0.06,g);f.scale.set(0.85,0.45,1.3)}
 HOPPERS.push({g,x,y:0,ph:rnd()*6.28});return g}
function toad(parent,x,z,s=1,ry=0){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);g.rotation.y=ry;parent.add(g);
 const b=sph(0.42,MM.toad,0,0.34,0,g);b.scale.set(1.05,0.72,1.15);
 for(let i=0;i<22;i++){const w=sph(0.045+rnd()*0.04,MM.toad2,(rnd()-0.5)*0.62,0.52+rnd()*0.14,(rnd()-0.5)*0.7,g);w.castShadow=false}
 for(const sd of[-1,1]){const gl=sph(0.14,MM.toad2,sd*0.3,0.52,0.28,g);gl.scale.set(0.6,0.8,1.3);
  sph(0.07,MM.yellow,sd*0.2,0.58,0.42,g);sph(0.035,MM.pupil,sd*0.2,0.6,0.48,g);
  limbTube(g,[[sd*0.34,0.3,0.3],[sd*0.52,0.16,0.42],[sd*0.5,0.06,0.58]],0.08,MM.toad);
  limbTube(g,[[sd*0.38,0.34,-0.3],[sd*0.6,0.3,-0.45],[sd*0.55,0.07,-0.18]],0.11,MM.toad)}
 HOPPERS.push({g,x,y:0,ph:rnd()*6.28});return g}
function eucalypt(parent,x,z,s=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);parent.add(g);
 const tr=cyl(0.22,0.42,5.2,MM.bark,0,2.6,0,g,14);tr.rotation.z=0.06;
 for(let i=0;i<5;i++){const a=i/5*6.28,br=cyl(0.05,0.13,2.6,MM.bark,Math.cos(a)*1.0,5.4,Math.sin(a)*1.0,g,8);
  br.rotation.z=Math.cos(a)*1.0;br.rotation.x=-Math.sin(a)*1.0}
 for(let i=0;i<7;i++){const a=i/7*6.28,lf=sph(1.15,i%2?MM.leaf:MM.euc,Math.cos(a)*1.55,6.5+(i%2)*0.4,Math.sin(a)*1.55,g);
  lf.scale.set(1.3,0.42,1.05)}
 const top=sph(1.6,MM.leaf,0,7.0,0,g);top.scale.set(1.45,0.45,1.25);
 return g}
function forest(parent,rocky=false){
 const ground=box(26,0.4,16,MM.soil,0,-0.22,-3.5,parent);ground.castShadow=false;
 for(let i=0;i<24;i++)fern(parent,-11+rnd()*22,-1.9-rnd()*6.2,0.9+rnd()*0.9,7);
 for(let i=0;i<9;i++)fern(parent,(i%2?1:-1)*(5.4+rnd()*4.6),1.5+rnd()*1.7,0.8+rnd()*0.6,6);
 for(let i=0;i<12;i++){const r=sph(0.2+rnd()*0.45,i%2?MM.rock:MM.rock2,-10+rnd()*20,0.12,-2-rnd()*5.5,parent);r.scale.y=0.62}
 eucalypt(parent,-5.2,-11.5,1.05);eucalypt(parent,5.6,-12,1.15);eucalypt(parent,-11,-10.5,0.85);eucalypt(parent,11.2,-11,0.9);
 for(const [bx,bz] of [[-6.6,-3.6],[6.8,-3.8],[-9.2,-6.8],[9.2,-7]]){
  const b=sph(0.8,MM.leaf3,bx,0.55,bz,parent);b.scale.y=0.72;
  const b2=sph(0.55,MM.leaf2,bx+0.6,0.78,bz+0.2,parent);b2.scale.y=0.7}
 if(rocky){for(const [rx,rz,rs] of [[-6.8,-6.2,1.5],[7.0,-6.6,1.3],[-4.2,-8.6,1.1],[4.6,-8.8,1.2]]){
   const r=sph(rs,MM.rock,rx,rs*0.42,rz,parent);r.scale.set(1.25,0.72,1.0);
   const r2=sph(rs*0.62,MM.rock2,rx+rs*0.8,rs*0.3,rz+0.4,parent);r2.scale.set(1.1,0.65,0.95)}
  const creek=sph(1,MM.water,0,0.03,-6.4,parent);creek.scale.set(6.5,0.09,1.15);creek.castShadow=false}
 const log=cyl(0.42,0.46,3.8,MM.bark,-5.4,0.44,-4.6,parent,16);log.rotation.z=Math.PI/2;log.rotation.y=0.22;
 const hollow=cyl(0.3,0.3,0.12,MM.dark,-3.62,0.44,-4.28,parent,16);hollow.rotation.z=Math.PI/2;hollow.rotation.y=0.22;
 for(const dx of[-6.7,-5.95]){box(0.72,0.72,0.72,MM.wood2,dx,0.38,-1.9,parent);box(0.76,0.1,0.76,MM.wood,dx,0.78,-1.9,parent)}
 for(const dx of[5.7,6.45]){cyl(0.3,0.3,0.85,dx<6?MM.teal:MM.orange,dx,0.45,-1.9,parent,18);cyl(0.32,0.32,0.09,MM.steel,dx,0.9,-1.9,parent,18)}
 for(let i=0;i<12;i++){const lf=sph(0.09,MM.euc,-7+rnd()*14,2.6+rnd()*3,-4.5+rnd()*4,parent);
  lf.scale.set(1.7,0.22,0.7);lf.castShadow=false;snowflakes.push({m:lf,ph:rnd()*6.28,y:lf.position.y,x:lf.position.x})}
 for(let i=0;i<10;i++){const b=sph(0.035+rnd()*0.04,MM.glow,-6+rnd()*12,0.7+rnd()*3.0,-4.2-rnd()*2.6,parent);
  b.castShadow=false;bubbles.push({m:b,y:b.position.y,ph:rnd()*6.28})}}
// SET A x0 hero spotted tail forest log
const setA=new THREE.Group();scene.add(setA);
{forest(setA,false);
 quoll(setA,-0.75,-0.35,0.8,2.25,'stand');
 quoll(setA,3.4,-4.4,1.0,-0.85,'stalk');
 board('SPOTS ON ITS TAIL?!',-6.9,3.7,-4.2,0.18,0.95,setA,'ONLY THIS QUOLL');
 board('NOT A CAT',7.0,3.7,-4.2,-0.18,0.92,setA,'MARSUPIAL HUNTER');
 board('SPOTTED-TAILED QUOLL',0,5.3,-10.8,0,1.02,setA,'DASYURUS MACULATUS')}
// SET B x+40 rocky gully + devil comparison + night hunt
const setB=new THREE.Group();setB.position.x=40;scene.add(setB);
{forest(setB,true);
 quoll(setB,-1.75,0.25,0.88,1.4,'stalk');
 devil(setB,3.05,-2.7,1.05,-0.7);
 quoll(setB,5.6,-6.4,0.8,-0.9,'leap',0.5);
 board('MAINLAND BIGGEST',-6.9,3.8,-4.2,0.18,0.92,setB,'MARSUPIAL CARNIVORE');
 board('DEVIL: TASMANIA',6.9,3.8,-4.2,-0.18,0.92,setB,'BIGGER OVERALL');
 board('NIGHT HUNTER',0,5.3,-10.8,0,1.0,setB,'DENS BY DAY')}
// SET C x+80 den pouch joeys + northern comparison plain tail
const setC=new THREE.Group();setC.position.x=80;scene.add(setC);
{forest(setC,false);
 quoll(setC,-1.7,0.3,0.88,1.35,'pouch');
 quoll(setC,3.3,-4.2,0.98,-0.85,'stand',0,false);
 board('SEASONAL POUCH',-6.9,3.8,-4.2,0.18,0.9,setC,'SIX TEATS');
 board('NORTHERN QUOLL',6.9,3.8,-4.2,-0.18,0.92,setC,'PLAIN TAIL + DIE-OFF');
 board('SPECIES MATTER',0,5.3,-10.8,0,1.0,setC,'NOT ONE LABEL')}
// SET D x+120 map east Australia + threats
const setD=new THREE.Group();setD.position.x=120;scene.add(setD);
{forest(setD,true);
 quoll(setD,2.6,-1.4,1.0,0.95,'stand');
 foxCat(setD,-4.6,-5.4,0.95,0.6,'fox');
 foxCat(setD,6.2,-6.2,0.85,-0.6,'cat');
 toad(setD,-1.8,-2.4,0.95,0.4);
 const mapTex=canvasTex(640,768,(g,w,h)=>{g.fillStyle='#2e6a8a';g.fillRect(0,0,w,h);
  const AUS=[[128,392],[150,330],[185,300],[225,318],[255,282],[300,272],[330,238],[368,242],[398,205],[428,168],[452,118],[478,72],[492,58],[488,118],[468,178],[448,228],[470,262],[512,282],[548,330],[562,392],[548,452],[520,512],[492,552],[452,578],[428,606],[398,588],[368,612],[330,600],[302,624],[272,600],[238,612],[205,585],[168,590],[140,548],[118,492],[108,438]];
  g.fillStyle='#c8a85e';g.strokeStyle='#8a6a34';g.lineWidth=5;g.beginPath();
  AUS.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();g.stroke();
  const TAS=[[452,648],[512,640],[528,672],[492,706],[448,692],[438,666]];
  g.beginPath();TAS.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();g.stroke();
  g.strokeStyle='#c83a2a';g.lineWidth=14;g.lineCap='round';g.beginPath();
  g.moveTo(486,96);g.lineTo(452,205);g.lineTo(478,268);g.lineTo(540,360);g.lineTo(540,455);g.lineTo(495,548);g.lineTo(432,600);g.stroke();
  g.fillStyle='#c83a2a';g.beginPath();g.arc(484,672,17,0,7);g.fill();
  g.fillStyle='#ffffff';g.textAlign='center';g.font='48px Anton, sans-serif';g.fillText('EASTERN AUSTRALIA',w/2,44);
  g.font='38px Anton, sans-serif';g.fillText('+ TASMANIA',w/2,744)});
 const map=mesh(new THREE.PlaneGeometry(3.5,4.2),new THREE.MeshStandardMaterial({map:mapTex,roughness:0.85}),-2.1,3.15,-8.9,setD);map.castShadow=false;
 box(3.7,4.4,0.12,MM.wood,-2.1,3.0,-9.08,setD);
 board('NEAR THREATENED?',-6.9,3.9,-4.2,0.15,0.9,setD,'IUCN GLOBAL');
 board('ENDANGERED HERE',7.0,3.9,-4.2,-0.15,0.9,setD,'AUSTRALIAN LAW');
 board('NEVER A PET',0,5.4,-11.0,0,1.0,setD,'WILD + RESPECT')}
// panel spotted tail digenggam hero
const panel=new THREE.Group();scene.add(panel);let panelFace=null;
{panelFace=mesh(new THREE.PlaneGeometry(1.0,1.25),new THREE.MeshStandardMaterial({map:layerTex,roughness:0.8,side:THREE.DoubleSide}),0,0,0,panel);
 box(1.1,1.35,0.06,MM.wood,0,0,-0.05,panel);
 for(const sx of[-0.44,0.44])cyl(0.035,0.035,0.3,MM.wood2,sx,-0.8,-0.02,panel,8);
 const gb=cyl(0.045,0.045,0.95,MM.wood2,0,-0.72,0.1,panel,10);gb.rotation.z=Math.PI/2;
 for(const sx of[-0.52,0.52])cyl(0.04,0.04,0.85,MM.wood2,sx,-0.25,0.09,panel,10)}
function holdPanel(c){panel.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.46).addScaledVector(sd,0.44);P.y=0.98;
 panel.scale.setScalar(0.42);panel.position.copy(P);panel.rotation.set(0.05,c.root.rotation.y,0.05);
 arm(c,'Left',P.clone().addScaledVector(sd,-0.26).addScaledVector(f,0.17).add(V(0,-0.3,0)),dirW(c,1,-0.4,0.3))}
// kamera digenggam peragu
const magnifier=new THREE.Group();scene.add(magnifier);
{box(0.78,0.52,0.34,MM.black,0,0.05,0,magnifier);
 const lens=cyl(0.2,0.23,0.34,MM.steel,0,0.05,0.3,magnifier,20);lens.rotation.x=Math.PI/2;
 const glass=cyl(0.16,0.16,0.04,MM.glass,0,0.05,0.48,magnifier,20);glass.rotation.x=Math.PI/2;glass.castShadow=false;
 box(0.3,0.14,0.2,MM.black,0,0.38,0,magnifier);
 cyl(0.055,0.055,0.06,MM.red,0.28,0.34,0.1,magnifier,12);
 box(0.2,0.34,0.26,MM.wood2,0.44,-0.12,0,magnifier);
 cyl(0.09,0.11,0.3,MM.wood2,0,-0.42,0,magnifier,12)}
function holdMagnifier(c){magnifier.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.44).addScaledVector(sd,-0.33);P.y=1.05;
 magnifier.scale.setScalar(0.52);magnifier.position.copy(P);magnifier.rotation.set(-0.15,c.root.rotation.y,-0.1);
 arm(c,'Right',P.clone().addScaledVector(sd,0.16).addScaledVector(f,0.14).add(V(0,-0.22,0)),dirW(c,-1,-0.3,0.4))}
// tongkat ukur ranger
const stick=new THREE.Group();scene.add(stick);
{cyl(0.035,0.045,2.5,MM.alu,0,0,0,stick,10);sph(0.075,MM.red,0,1.28,0,stick);
 for(let i=0;i<5;i++)box(0.22,0.06,0.06,i===2?MM.red:MM.white,0,0.9-i*0.45,0.05,stick);
 cyl(0.05,0.06,0.3,MM.black,0,-1.28,0,stick,8)}
function holdStick(c){stick.visible=true;const f=dirW(c,0,0,1),sd=dirW(c,1,0,0);
 const P=c.root.position.clone().addScaledVector(f,0.4).addScaledVector(sd,0.42);P.y=1.1;
 stick.scale.setScalar(0.6);stick.position.copy(P);stick.rotation.set(0.1,c.root.rotation.y,0.14);
 arm(c,'Left',P.clone().add(V(0,0.16,0)),dirW(c,1,-0.4,0.3))}

let focus=V(0,1,0),dofAp=0.004,camDist=5,shadowR=10,bangAt=null,cardAt=null;
function look(p,tg,fov=45,roll=0){camera.position.copy(p);camera.up.set(0,1,0);camera.lookAt(tg);if(roll)camera.rotateZ(roll);camera.fov=fov;camera.aspect=WW/HH;camera.updateProjectionMatrix();focus=tg.clone();camDist=p.distanceTo(tg);window.__cam={p:p.toArray(),tg:tg.toArray(),fov,roll}}
const SHOTS=[];const shot=(li,fn)=>SHOTS.push({t0:li===0?0:L(li)-0.08,li,fn});
function prog(t,li){const a=li===0?0:L(li)-0.08,b=li<34?L(li+1)-0.08:DUR;return clamp((t-a)/Math.max(0.1,b-a))}
const camU=(t,li)=>{const p=prog(t,li);return 0.18*p+0.82*eio(p)};
function camCrane(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.0022;look(vl(pa,pb,u),vl(ta,tb,u),lerp(50,45,u))}
function camHero(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.0075;look(vl(pa,pb,u),vl(ta,tb,u),40)}
function camOTS(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.008;look(vl(pa,pb,u),vl(ta,tb,u),42)}
function shotDur(li){const a=li===0?0:L(li)-0.08,b=li<34?L(li+1)-0.08:DUR;return Math.max(0.5,b-a)}
function camSnap(t,li,pa,pb,ta,tb){const u=prog(t,li),s=1-Math.pow(1-clamp(u/0.22),3);dofAp=0.009;look(vl(pa,pb,camU(t,li)),vl(ta,tb,camU(t,li)),lerp(52,33,s))}
function camWhip(t,li,pa,pb,ta,tb){const u=prog(t,li),w0=0.40,w1=w0+0.28/shotDur(li);let w=clamp((u-w0)/(w1-w0));w=w*w*(3-2*w);const k=Math.min(1,w*0.9+0.1*camU(t,li));dofAp=0.006;look(vl(pa,pb,k),vl(ta,tb,k),43,Math.sin(w*Math.PI)*0.05)}
function camDollyZoom(t,li,pa,pb,ta,tb){const u=camU(t,li);dofAp=0.007;look(vl(pa,pb,u),vl(ta,tb,u),lerp(47,32,u),0.055)}
function hideAll(){ALL.forEach(c=>c.root.visible=false);bangAt=null;cardAt=null;stick.visible=false;panel.visible=false;magnifier.visible=false}
function duo(x1,z1,x2,z2,ry1,ry2){place(maya,x1,z1,ry1);place(finn,x2,z2,ry2)}
const CARDS=[["SPOTS ON ITS TAIL?!", 285, 56, "#ffe36b"], ["ALL DOWN THE TAIL?", 285, 62, "#ffffff"], ["BECAUSE: ONLY THIS QUOLL", 285, 52, "#7ff2e2"], ["DASYURUS MACULATUS", 285, 58, "#ffe36b"], ["TINY TIGER?", 285, 72, "#ffffff"], ["NOT A CAT!", 285, 76, "#7ff2e2"], ["MAINLAND BIGGEST!", 285, 62, "#ffe36b"], ["DEVIL WINS IN TASMANIA?", 285, 52, "#ffffff"], ["MAINLAND RULES", 285, 66, "#7ff2e2"], ["SPOTS TO THE TAIL", 285, 62, "#ffe36b"], ["HUNTS WHILE WE SLEEP?", 285, 56, "#ffffff"], ["NIGHT HUNTER", 285, 70, "#7ff2e2"], ["FOREST STALKER", 285, 66, "#ffe36b"], ["BITE HARD? NO WAY?", 285, 60, "#ffffff"], ["MIGHTY BITE!", 285, 72, "#7ff2e2"], ["STRONGEST FOR ITS SIZE", 285, 54, "#ffe36b"], ["BIGGER PREY?!", 285, 70, "#ffffff"], ["NEAR OR ABOVE ITS WEIGHT", 285, 48, "#7ff2e2"], ["EVEN WOMBATS REPORTED", 285, 54, "#ffe36b"], ["A POUCH TOO?", 285, 70, "#ffffff"], ["SEASONAL POUCH", 285, 66, "#7ff2e2"], ["SIX TEATS, ~FIVE YOUNG", 285, 54, "#ffe36b"], ["ALL MALES DIE?!", 285, 68, "#ffffff"], ["THAT'S NORTHERN QUOLLS", 285, 56, "#ff9a7a"], ["NOT COMPLETE SEMELPARITY", 285, 48, "#ffe36b"], ["ONE LABEL FITS ALL?", 285, 60, "#ffffff"], ["SPECIES + PLACE MATTER", 285, 54, "#7ff2e2"], ["NEAR THREATENED GLOBAL", 285, 54, "#ffe36b"], ["BOTH TRUE?!", 285, 74, "#ffffff"], ["DIFFERENT POPULATION RISKS", 285, 46, "#7ff2e2"], ["CATS, FOXES, TOADS, ROADS", 285, 50, "#ffe36b"], ["KEEP ONE AS PET?", 285, 62, "#ffffff"], ["NEVER A PET", 285, 74, "#7ff2e2"], ["SPOTTED TAIL RULES!", 285, 60, "#ffffff"], ["SUBSCRIBE + SHARE!", 300, 80, "#ffe36b"]]
const OFFS=[0, 0, 40, 0, 80, 40, 0, 40, 0, 40, 80, 0, 40, 80, 40, 80, 40, 80, 40, 80, 120, 80, 120, 80, 120, 80, 120, 120, 80, 120, 80, 120, 120, 0, 0]
const TYPES=["hero", "whip", "ots", "crane", "snap", "dolly", "hero", "whip", "snap", "crane", "ots", "hero", "dolly", "whip", "snap", "crane", "hero", "ots", "whip", "dolly", "crane", "hero", "snap", "whip", "ots", "crane", "dolly", "hero", "whip", "snap", "crane", "ots", "dolly", "hero", "crane"]
for(let li=0;li<35;li++){const off=OFFS[li],type=TYPES[li];
 shot(li,t=>{hideAll();const sp=SPEAKER[li];
  const POSES=[[-0.95,0.45,1.1,-0.35,0.1,-0.16],[-1.3,0.05,0.8,-0.75,0.28,-0.3],[-0.65,-0.25,1.35,0.1,-0.12,-0.05],[-1.45,-0.55,0.65,0.3,0.35,-0.35],[-0.5,0.6,1.5,-0.2,-0.18,-0.1],[-1.15,0.7,0.95,-1.05,0.05,-0.28]];
  const PS=(li===0||li===34||SPEAKER[li]==='narr')?[-0.8,0.3,0.85,-0.2,0.1,-0.16]:POSES[li%6];duo(off+PS[0],PS[1],off+PS[2],PS[3],PS[4],PS[5]);if(li===15)duo(off-0.6,0.3,off+0.66,-0.05,0.08,-0.12);idle(maya,t);idle(finn,t);if(off===120||off===80){place(guide,off-3.4,0.25,0.45);idle(guide,t);face(guide,'calm');holdStick(guide)}else if(li===34){place(guide,off+2.55,0.15,-0.5);idle(guide,t);face(guide,'grin');wave(guide,t+0.4)}
  face(maya,sp==='maya'?'grin':'wide');face(finn,sp==='finn'?'wide':'calm');
  if(li===34){wave(maya,t);face(maya,'grin');face(finn,'grin')}else{pointAt(maya,V(off+0.4,2.2,-4.5));}
  holdPanel(maya);if(li!==34)holdMagnifier(finn);
  if(li===32||li===34){crowd.slice(1).forEach((c,i)=>{place(c,off-3.9+i*1.35,-0.9-(i%2)*0.9,0.12);idle(c,t);face(c,'grin');if(li===34)wave(c,t+i*0.22)})}
  if(type==='hero')camHero(t,li,V(off-0.1,0.9,5.2),V(off-0.12,1.0,4.55),V(off+0.05,1.65,-2),V(off+0.08,1.72,-2.3));
  else if(type==='ots')camOTS(t,li,V(off+2.1,1.6,2.9),V(off+1.85,1.55,2.25),V(off-0.5,1.5,-2.2),V(off-0.55,1.55,-2.5));
  else if(type==='snap')camSnap(t,li,V(off+0.9,1.95,5.2),V(off+0.6,1.85,4.1),V(off+0.2,1.75,-3.0),V(off+0.22,1.8,-3.3));
  else if(type==='crane'&&li===15)camCrane(t,li,V(off+0.12,2.45,5.7),V(off-0.1,1.9,4.85),V(off+0.02,1.45,-1.1),V(off-0.02,1.42,-1.35));
  else if(type==='crane')camCrane(t,li,V(off+0.05,2.3,4.9),V(off-0.15,1.8,4.05),V(off+0.02,1.08,-1.5),V(off+0.1,1.05,-1.8));
  else if(type==='whip')camWhip(t,li,V(off-2.7,1.6,4.1),V(off+2.1,1.6,3.9),V(off-1.1,1.5,-1.4),V(off+0.8,1.5,-1.4));
  else camDollyZoom(t,li,V(off+1.9,1.45,2.9),V(off+2.5,1.6,4.4),V(off,1.4,-1.6),V(off-0.1,1.45,-1.8));
  shadowR=type==='crane'?16:11;
  if(sp==='finn')bangAt=headC(finn).add(V(0.32,0.55,0));
  cardAt=li===34?null:CARDS[li];});}
const out2=document.createElement('canvas');out2.width=WW;out2.height=HH;const og=out2.getContext('2d');
const backOut=x=>{x=clamp(x);const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const ALLW=FL.flatMap(l=>l.words);
const KEYWORDS=new Set(["marsupial", "hunter", "spots", "tail", "wait", "all", "down", "because", "only", "quoll", "wears", "there", "dasyurus", "maculatus", "spotted", "tailed", "also", "called", "tiger", "eastern", "australia", "tiny", "wild", "meat", "eating", "not", "cat", "largest", "living", "carnivore", "mainland", "second", "overall", "behind", "tasmania", "devil", "wins", "exactly", "rules", "white", "cover", "rufous", "brown", "back", "continue", "along", "long", "unlike", "other", "hunts", "fast", "asleep", "mostly", "night", "resting", "dens", "day", "stalks", "birds", "possums", "rabbits", "prey", "wet", "forests", "woodland", "rocky", "gullies", "small", "bite", "hard", "right", "wrong", "mighty", "size", "studies", "rank", "force", "relative", "body", "among", "strongest", "mammalian", "carnivores", "tackle", "bigger", "itself", "near", "above", "weight", "kills", "neck", "skull", "even", "wombats", "reported", "babies", "pouch", "yes", "develops", "breeding", "season", "after", "three", "weeks", "tiny", "young", "crawl", "six", "teats", "five", "born", "average", "males", "die", "mating", "careful", "famous", "northern", "spotted", "do", "help", "raise", "copy", "species", "complete", "semelparity", "onto", "label", "fit", "every", "matter", "place", "globally", "iucn", "lists", "near", "threatened", "yet", "law", "protects", "populations", "endangered", "vulnerable", "both", "true", "once", "mainland", "tasmanian", "face", "different", "risks", "habitat", "clearing", "fragmentation", "feral", "cats", "foxes", "roads", "baiting", "cane", "toad", "poisoning", "threaten", "people", "keep", "pet", "never", "respect", "aboriginal", "knowledge", "local", "custodians", "wild", "distance", "biggest", "believe", "subscribe", "share"]);
function caption(t){let w=null,i=-1;for(let k=0;k<ALLW.length;k++)if(t>=ALLW[k].t-0.02){w=ALLW[k];i=k}
 if(!w)return;const nx=ALLW[i+1],end=nx?Math.min(nx.t-0.02,w.e+0.35):w.e+0.35;if(t>end)return;
 const txt=w.w.replace(/["“”]/g,'');const S=WW/1080,p=backOut((t-w.t+0.02)/0.12);
 og.save();og.translate(WW/2,HH*0.79);og.scale(S*(0.82+0.18*p),S*(0.82+0.18*p));
 og.font='104px Anton, sans-serif';og.textAlign='center';og.textBaseline='middle';og.lineJoin='round';
 const k=Math.min(1,840/og.measureText(txt).width);og.scale(k,k);og.lineWidth=22;og.strokeStyle='#000';og.strokeText(txt,0,0);
 og.fillStyle=KEYWORDS.has(txt.toLowerCase().replace(/[^a-z-]/g,''))?'#ffe14d':'#ffffff';og.fillText(txt,0,0);og.restore()}
function cardDraw(t){if(!cardAt)return;const[text,y,sz,colr]=cardAt;const S=WW/1080;og.save();og.translate(WW/2,y*S);og.scale(S,S);og.rotate(-0.03);
 og.font=`${sz}px Anton, sans-serif`;og.textAlign='center';og.textBaseline='middle';og.lineJoin='round';og.lineWidth=sz*0.2;og.strokeStyle='#000';og.strokeText(text,0,0);og.fillStyle=colr;og.fillText(text,0,0);og.restore()}
function bangDraw(t){if(!bangAt)return;const p=bangAt.clone().project(camera);if(p.z>1)return;const x=(p.x+1)/2*WW,y=(1-p.y)/2*HH,S=WW/1080,s=1+0.08*Math.sin(t*30);
 og.save();og.translate(x,y);og.scale(S*s,S*s);og.font='120px Anton, sans-serif';og.textAlign='center';og.textBaseline='middle';og.lineWidth=18;og.strokeStyle='#000';og.strokeText('!',0,0);og.fillStyle='#ffe14d';og.fillText('!',0,0);og.restore()}
// Gerbang dialog 02:38: pembicara medium-closeup, wajah utuh margin aman.
const CHARMAP={maya,finn};
function dialogueFrame(t){const li=lineAt(t),sp=SPEAKER[li],c=CHARMAP[sp];window.__speaker=null;if(!c||!c.root.visible)return;
 c.root.updateMatrixWorld(true);const head=headC(c);const cam0=camera.position.clone(),fov=camera.fov;
 const tanF=Math.tan(fov*Math.PI/360),dNeed=0.48/(0.25*2*tanF*(WW/HH));
 const dir=cam0.clone().sub(head);const dist=dir.length();dir.normalize();dir.y=clamp(dir.y,-0.12,0.42);dir.normalize();
 camera.updateMatrixWorld(true);const hn0=head.clone().project(camera);
 // NO-GETAR (Kondo 13 Des 2026): boolean threshold reframe snapped wide<->close on alternate
 // frames. Continuous seek-safe blend instead: weight eases in over the line and scales
 // with how far the shot camera is from dialogue distance. No snap. (pola svalbard-vault)
 const excess=clamp((dist-dNeed*0.75)/(dNeed*0.35));
 const edge=clamp((Math.abs(hn0.x)-0.42)/0.3);
 const w=eio(clamp(prog(t,li)/0.22))*clamp(Math.max(excess,edge))*0.92;
 const need=w>0.02;
 if(need){const pos=head.clone().addScaledVector(dir,Math.min(dist,dNeed));pos.y=Math.max(pos.y,head.y-0.55);
  const upper=head.clone();upper.y-=0.30;look(vl(cam0,pos,w),vl(focus,upper,w),fov,(window.__cam&&window.__cam.roll)||0)}
 camera.updateMatrixWorld(true);const right=V(1,0,0).applyQuaternion(camera.quaternion);
 const a=head.clone().addScaledVector(right,-0.24).project(camera),bb=head.clone().addScaledVector(right,0.24).project(camera);
 const top=head.clone();top.y+=0.26;const tp=top.project(camera),fp=c.root.position.clone().project(camera),hn=head.clone().project(camera);
 const toCam=camera.position.clone().sub(head).normalize();
 window.__speaker={li,sp,faceWidthPct:+(Math.abs(bb.x-a.x)/2*100).toFixed(1),bodyHeightPct:+(Math.abs(tp.y-fp.y)/2*100).toFixed(1),
  headNdc:[+hn.x.toFixed(3),+hn.y.toFixed(3)],dist:+camera.position.distanceTo(head).toFixed(2),
  facingDot:+dirW(c,0,0,1).dot(toCam).toFixed(2),reframed:need}}
window.__auditAt=t=>{let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k].t0)i=k;SHOTS[i].fn(t);dialogueFrame(t);return{shot:i,cam:window.__cam,speaker:window.__speaker}};
function render(t){
 let i=0;for(let k=0;k<SHOTS.length;k++)if(t>=SHOTS[k].t0)i=k;SHOTS[i].fn(t);dialogueFrame(t);
 const li=lineAt(t),sp=SPEAKER[li];
 if(talking(li,t)){if(sp==='maya'&&maya.root.visible)face(maya,'talk');if(sp==='finn'&&finn.root.visible)face(finn,'talk')}
 ALL.forEach(c=>{if(c.root.visible)SR.updateLimbs(c)});
 for(const s of swimmers){s.g.position.y=s.y+Math.sin(t*0.8+s.ph)*(s.fish?0.07:0.11);s.g.rotation.z=Math.sin(t*0.6+s.ph)*0.03}
 for(const b of bubbles){b.m.position.y=b.y+((t*0.22+b.ph)%1.6)}
 if(glowLayer)glowLayer.material.emissiveIntensity=0.6+0.3*Math.sin(t*1.8);
 for(const h of TARHEADS){h.g.rotation.y=Math.sin(t*0.55+h.ph)*0.3;h.g.rotation.z=Math.sin(t*0.8+h.ph)*0.06}
 for(const lp of LEAPERS){const k=(Math.sin(t*0.9+lp.ph)+1)/2;lp.g.position.x=lp.x+(k-0.5)*2.2;lp.g.position.y=lp.y+Math.sin(k*Math.PI)*0.6;lp.g.rotation.z=(k-0.5)*-0.4}
 for(const hp of HOPPERS){hp.g.position.x=hp.x+Math.sin(t*0.7+hp.ph)*0.22;hp.g.position.y=hp.y+Math.abs(Math.sin(t*2.2+hp.ph))*0.035;hp.g.rotation.z=Math.sin(t*2.2+hp.ph)*0.02}
 for(const lf of snowflakes){lf.m.position.y=lf.y-((t*0.32+lf.ph)%2.6);lf.m.position.x=lf.x+Math.sin(t*1.3+lf.ph)*0.35}
 const f=focus.clone();const texel=(2*shadowR)/4096;f.x=Math.round(f.x/texel)*texel;f.y=Math.round(f.y/texel)*texel;f.z=Math.round(f.z/texel)*texel; // texel snap: shadow edges must not crawl
 sun.target.position.copy(f);sun.position.copy(f).addScaledVector(SUNDIR,55);
 const sc=sun.shadow.camera;sc.left=sc.bottom=-shadowR;sc.right=sc.top=shadowR;sc.near=1;sc.far=130;sc.updateProjectionMatrix();
 post.bokeh.enabled=true;post.bokeh.uniforms.focus.value=camDist;post.bokeh.uniforms.aperture.value=dofAp;U.uTime.value=t;post.render();
 og.clearRect(0,0,WW,HH);og.drawImage(canvas,0,0);
 cardDraw(t);bangDraw(t);caption(t);
 return out2.toDataURL('image/jpeg',0.92);
}
window.DUR=DUR;window.frame=render;window.FL=FL;window.ready=true;
