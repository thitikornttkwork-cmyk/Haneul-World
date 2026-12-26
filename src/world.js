import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {clone as cloneSkeleton} from 'three/addons/utils/SkeletonUtils.js';
const avatarFiles=['vita','shino','fumi'];
const loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const natureModels=['tree1','tree2','tree3','bush'].map(n=>loader.loadAsync('/models/'+n+'.glb').then(o=>o.scene).catch(()=>null));
const models=avatarFiles.map(n=>loader.loadAsync('/models/'+n+'.glb').then(o=>o.scene).catch(e=>{console.warn('Avatar download error',e);return null}));

const rand=(n)=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const palette=['#e2bf98','#d1cdb5','#d9d3bc','#e1c5a3','#e4bcac','#bcd0c4'];
const meshCache=new Map(),geoCache=new Map();
function mat(color,rough=0.82,em=0){let k=color+'/'+em;if(!meshCache.has(k))meshCache.set(k,new T.MeshStandardMaterial({color,roughness:rough,emissive:em?color:0,emissiveIntensity:em}));return meshCache.get(k)}
function geo(kind,...args){let key=kind+args.join(',');if(!geoCache.has(key)){geoCache.set(key,kind==='box'?new T.BoxGeometry(...args):kind==='sphere'?new T.SphereGeometry(...args):kind==='cyl'?new T.CylinderGeometry(...args):new T.IcosahedronGeometry(...args))}return geoCache.get(key)}
function mesh(parent,g,m,x,y,z,shadow=false){let o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;parent.add(o);return o}
const box=(p,w,h,d,x,y,z,c,s=false,e=0)=>mesh(p,geo('box',w,h,d),mat(c,.8,e),x,y,z,s);
const ball=(p,r,x,y,z,c,s=false)=>mesh(p,geo('sphere',r,12,8),mat(c),x,y,z,s);
const cyl=(p,rt,rb,h,x,y,z,c,s=false)=>mesh(p,geo('cyl',rt,rb,h,10),mat(c),x,y,z,s);
function sign(p,txt,w,h,x,y,z,color='#243f51',fg='#fff3d9'){const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;let ctx=canvas.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,512,128);ctx.strokeStyle='#fff4d8';ctx.globalAlpha=.35;ctx.lineWidth=3;ctx.strokeRect(9,9,494,110);ctx.globalAlpha=1;ctx.fillStyle=fg;ctx.font='bold 56px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,256,64,470);let t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;let o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,side:T.DoubleSide}));o.position.set(x,y,z);p.add(o);return o}
function paving(){let canvas=document.createElement('canvas');canvas.width=256;canvas.height=256;let c=canvas.getContext('2d');c.fillStyle='#bdaea0';c.fillRect(0,0,256,256);for(let y=0;y<8;y++)for(let x=0;x<8;x++){let v=rand(y*8+x);c.fillStyle=['#d3c5b5','#d9d0bf','#c5b8a9','#cfc0ad'][Math.floor(v*4)];c.fillRect(x*32+1,y*32+1,30,30);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(x*32+1,y*32+1,30,2)}let tex=new T.CanvasTexture(canvas);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(6,6);tex.colorSpace=T.SRGBColorSpace;return tex}
export const destinations=[
 {id:'academy',ko:'한울 어학당',en:'Language Academy',th:'สถาบันภาษา',x:-22,z:-20,action:'study',color:'#607d9b'},
 {id:'cafe',ko:'하늘 카페',en:'Haneul Café',th:'ร้านกาแฟ',x:0,z:-20,action:'dialogue',color:'#aa6d5a'},
 {id:'cinema',ko:'별빛 영화관',en:'Starlight Cinema',th:'โรงภาพยนตร์',x:22,z:-20,action:'story',color:'#645a86'},
 {id:'market',ko:'한울 시장',en:'Haneul Market',th:'ตลาด',x:-24,z:16,action:'dialogue',color:'#bd7752'},
 {id:'library',ko:'도서관',en:'Library',th:'ห้องสมุด',x:24,z:16,action:'study',color:'#567c74'},
 {id:'park',ko:'벚꽃 공원',en:'Cherry Blossom Park',th:'สวนซากุระ',x:-30,z:36,action:'sit',color:'#b26f8a'},
 {id:'stage',ko:'음악 광장',en:'Music Square',th:'ลานดนตรี',x:0,z:34,action:'dance',color:'#7d638c'},
 {id:'station',ko:'한울역',en:'Haneul Station',th:'สถานีรถไฟ',x:30,z:36,action:'travel',color:'#477589'},
];
export function makeWorld(canvas,onNear,onReady){
 let renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,matchMedia('(pointer:coarse)').matches?1.25:1.65));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;
 const scene=new T.Scene();scene.background=new T.Color('#99c7ec');scene.fog=new T.Fog('#a9c9e2',53,150);
 const camera=new T.PerspectiveCamera(52,1,.1,220);
 const hemi=new T.HemisphereLight('#d4edff','#7d665a',1.75);scene.add(hemi);
 const sun=new T.DirectionalLight('#ffe2ad',2.6);sun.position.set(-32,52,20);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);Object.assign(sun.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:125});sun.shadow.bias=-.0005;sun.shadow.normalBias=.035;scene.add(sun);scene.add(sun.target);
 const town=new T.Group();scene.add(town);const blockers=[],interact=[],npcs=[],pets=[],cars=[],remotes=new Map();
 box(town,140,.6,140,0,-.36,0,'#527c6c');let ground=box(town,110,.12,106,0,-.01,0,'#cfbcac');let groundTex=paving();groundTex.repeat.set(22,22);ground.material=new T.MeshStandardMaterial({map:groundTex,color:'#c9bfb2',roughness:.96});
 for(let x of [-30,30]){box(town,17,.17,17,x,.02,35,'#789f7d');}
 // Decorative distant mountain silhouettes and floating sky islands.
 for(let layer=0;layer<3;layer++){let geom=new T.PlaneGeometry(200,40,100,20);geom.rotateX(-Math.PI/2);let a=geom.attributes.position,colors=[],color=new T.Color();for(let i=0;i<a.count;i++){let x=a.getX(i),z=a.getZ(i),ridge=Math.sin(x*.095+layer*1.7)+.45*Math.sin(x*.22+layer*3)+.14*Math.sin(x*.89);let h=Math.max(0,1-Math.abs(z)/23)*(17+ridge*9+layer*4)+(rand(i+layer*111)-.5)*2.4;a.setY(i,h);color.set(['#7b9eb4','#7898a8','#6c938c'][layer]);color.multiplyScalar(.90+rand(i+83)*.19);colors.push(color.r,color.g,color.b)}geom.setAttribute('color',new T.Float32BufferAttribute(colors,3));geom.computeVertexNormals();let m=new T.Mesh(geom,new T.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:false}));m.position.set(0,-3,-105+layer*17);town.add(m)}

 // Streets, curbs, patterned plazas.
 const road='#78818a', sidewalk='#bcae9a';
 for(let z of [-37,3,51]){box(town,108,.08,7,0,.06,z,road);for(let x=-50;x<55;x+=5)box(town,2,.025,.14,x,.12,z,'#ece0b3');for(let d of [-1,1])box(town,108,.3,.65,0,.12,z+d*3.75,sidewalk)}
 for(let x of [-43,43]){box(town,7,.08,103,x,.07,0,road);for(let z=-48;z<52;z+=5)box(town,.14,.025,2,x,.13,z,'#f2dfae')}
 let plaza=box(town,35,.13,29,0,.06,18,'#d5c2b1');plaza.material=new T.MeshStandardMaterial({map:paving(),roughness:.97}); 
 for(let x of [-39,39])for(let z=-48;z<50;z+=9)box(town,.25,.03,2.3,x,.18,z,'#eee2c3');
 // River and embankment.
 box(town,140,.05,11,0,-.03,-56,'#4f9bab');for(let z of [-50,-62])box(town,140,.25,1.2,0,.05,z,'#a9b2ad');
 for(let i=0;i<45;i++){let x=-67+i*3;box(town,1.6,.018,.09,x,.005,-54-rand(i)*4,'#97c9c9')}
 for(let x of [-43,43]){box(town,8,.35,14,x,.15,-56,'#bdb7ac');for(let s of [-1,1]){box(town,.14,.6,14,x+s*4,.6,-56,'#455d66');for(let i=0;i<7;i++)box(town,.18,.8,.18,x+s*4,.54,-62+i*2,'#516a71')}}
 // Original curved Korean-inspired pavilion roof, with curved eaves and tiled ribs.
 function roof(parent,w,d,y,col='#385f67'){
   let group=new T.Group();group.position.y=y;parent.add(group);let vertices=[],indices=[],nx=24,nz=24;const hf=(x,z)=>1.7*Math.pow(1-Math.abs(z),.64)+.37*Math.pow(Math.abs(x),5)*Math.pow(Math.abs(z),2.4);
   for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){let x=i/nx*2-1,z=j/nz*2-1;vertices.push(x*w/2,hf(x,z),z*d/2)}
   for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){let k=i*(nz+1)+j;indices.push(k,k+1,k+nz+1,k+1,k+nz+2,k+nz+1)}
   let geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geom.setIndex(indices);geom.computeVertexNormals();let rm=mat(col);rm.side=T.DoubleSide;mesh(group,geom,rm,0,0,0,true);
   let n=Math.max(8,Math.round(w/.48));for(let i=0;i<=n;i++){let x=i/n*2-1;let pts=[];for(let j=0;j<=14;j++){let z=j/14*2-1;pts.push(new T.Vector3(x*w/2,hf(x,z)+.035,z*d/2))}mesh(group,new T.TubeGeometry(new T.CatmullRomCurve3(pts),12,.035,4,false),mat(i%2?'#294951':'#56777b'),0,0,0)}
   for(let side of [-1,1]){let pts=[];for(let i=0;i<=14;i++){let x=i/7-1,z=side;pts.push(new T.Vector3(x*w/2,hf(x,z)-.04,z*d/2))}mesh(group,new T.TubeGeometry(new T.CatmullRomCurve3(pts),14,.105,5,false),mat('#b59157'),0,0,0)}
   box(group,w*.89,.19,.22,0,1.72,0,'#32535e',true);for(let s of [-1,1]){let o=box(group,.65,.19,.24,s*w*.47,1.86,0,'#c8b071',true);o.rotation.z=s*.28}
   return group
 }
 function lantern(p,x,y,z,c='#d86c63'){let h=.6;let lantern=mesh(p,new T.SphereGeometry(.23,12,10),mat(c,.6,.32),x,y,z);lantern.scale.y=1.3;box(p,.22,.08,.22,x,y+h*.48,z,'#6c423f');box(p,.2,.07,.2,x,y-h*.48,z,'#99754b');cyl(p,.018,.018,.2,x,y+.44,z,'#a78353');cyl(p,.018,.018,.23,x,y-.41,z,'#f2c37d')}
 function building(d,x,z,w,h,depth,idx,front=1){
  const group=new T.Group();group.position.set(x,0,z);town.add(group);let col=palette[idx%palette.length],wood='#77463e',jade='#3c7773',glass='#d9ba83',roofCol=['#345a66','#496e77','#4b596f','#495b66'][idx%4];
  h=Math.min(h*.76,6.5);let baseY=.28;box(group,w+.65,.44,depth+.55,0,.19,0,'#8d9390',true);box(group,w,h,depth,0,baseY+h/2,0,col,true);
  let f=depth/2+.02;let bays=Math.floor(w/1.9);
  for(let i=0;i<=bays;i++){let xx=-w/2+i*w/bays;box(group,.18,h+.22,.19,xx,baseY+h/2,f+.08,wood,true);box(group,.23,.35,.24,xx,.45,f+.1,'#a6a69a')}
  for(let s of [-1,1]){for(let i=0;i<4;i++)box(group,.19,h+.2,.19,s*w/2,baseY+h/2,-depth/2+i*depth/3,wood,true);box(group,.23,.2,depth+.3,s*(w/2),h+.28,0,jade,true)}
  box(group,w+.25,.23,.29,0,h+.21,f+.08,jade,true);box(group,w+.22,.16,.24,0,2.55,f+.11,wood,true);
  for(let i=0;i<bays;i++){let xx=(i-(bays-1)/2)*w/bays;let door=i===Math.floor(bays/2);let ww=w/bays*.8;box(group,ww,door?2.05:1.66,.13,xx,door?1.45:1.59,f+.15,wood);box(group,ww-.19,door?1.85:1.47,.09,xx,door?1.45:1.59,f+.24,door?'#758d8b':glass,false,door?0:.08);for(let j=0;j<4;j++)box(group,.042,door?1.85:1.47,.09,xx+(j-1.5)*(ww-.2)/4,door?1.45:1.59,f+.3,wood);for(let j=0;j<3;j++)box(group,ww-.2,.05,.09,xx,1.10+j*.43,f+.3,wood)}
  if(h>3.8){box(group,w+.3,.14,.28,0,3.12,f+.11,jade);for(let i=0;i<bays;i++){let xx=(i-(bays-1)/2)*w/bays;box(group,w/bays*.74,.91,.1,xx,3.79,f+.1,wood);box(group,w/bays*.64,.74,.1,xx,3.79,f+.18,'#e2ca93',false,.06);for(let j=0;j<3;j++)box(group,.055,.76,.07,xx+(j-1)*w/bays*.17,3.79,f+.24,wood)}}
  roof(group,w+1.35,depth+1.65,h+.45,roofCol);if(h>5.2){let smallW=w*.53,smallD=depth*.51;box(group,smallW,1.25,smallD,0,h+2.5,0,col,true);roof(group,smallW+1.0,smallD+1.2,h+3.0,roofCol);for(let s of [-1,1])box(group,.13,1.24,.14,s*(smallW/2),h+2.5,smallD/2,wood)}
  let label=d?.ko||['편의점','꽃집','빵집','서점','식당','문구점'][idx%6];box(group,w*.72,.82,.17,0,2.83,f+.28,'#664a48');sign(group,label,w*.68,.66,0,2.83,f+.38,d?.color||'#476e6c','#fff0c7');for(let ss of [-1,1])lantern(group,ss*(w*.37),2.39,f+.49,idx%2?'#e6a662':'#d86e72');
  box(group,w*.66,.12,.9,0,.22,f+.5,'#bbb7a6');for(let j=0;j<3;j++)box(group,3.9-j*.25,.13,.5,0,.07+j*.11,f+1.55-j*.41,'#a4a59c');
  if(d){const zz=z+depth/2+2.6;interact.push({...d,x,z:zz,range:4.6});}
  blockers.push({x,z,w:w/2+.28,d:depth/2+.28});return group;
 }
 building(destinations[0],-22,-20,15,8,11,0);building(destinations[1],0,-20,13,6.3,11,1);building(destinations[2],22,-20,16,7.7,11,3);
 building(destinations[3],-24,16,14,6,12,4);building(destinations[4],24,16,14,8.4,12,2);
 for(let i=0;i<10;i++){let x=-37+i%5*18.4,z=i<5?-44:44; if(i<5)building(null,x,z,12,7+rand(i)*7,7,5+i);else if(Math.abs(x)>14)building(null,x,z,10,5+rand(i)*4,6,i)}
 // Background pavilions instead of repeated rectangular high-rises.
 for(let i=0;i<7;i++){let x=-57+i*19,z=-66;let g=new T.Group();g.position.set(x,0,z);town.add(g);box(g,10,4.2,7,0,2.1,0,'#879b9c');roof(g,11.4,8.2,4.3,'#4a687b')}
 // Trees, flower beds, bench.
 function tree(x,z,pink=true,seed=1){let g=new T.Group();g.position.set(x,0,z);town.add(g);let trunk=cyl(g,.16,.27,2.6,0,1.3,0,'#775b4d',true);let branches=new T.Group();g.add(branches);for(let i=0;i<5;i++){let a=i*2.4;let limb=cyl(branches,.08,.13,1.65,Math.sin(a)*.45,2.2,Math.cos(a)*.45,'#876553',true);limb.rotation.z=Math.sin(a)*.65;limb.rotation.x=Math.cos(a)*.65;for(let j=0;j<4;j++){let r=.58+rand(seed+i*7+j)*.45;let o=mesh(branches,new T.IcosahedronGeometry(1,2),mat(pink?['#e78eae','#efb2c7','#df7ca2','#ffccd5'][j]:['#56896b','#709e6f','#8ab17d','#9fbd83'][j]),Math.sin(a)*1.0+(rand(j+i*3)-.5),2.85+rand(seed+i*2+j)*.65,Math.cos(a)*1.05+(rand(j+i*4)-.5),true);o.scale.set(r*1.2,r*.8,r*1.2)}}
 if(true){natureModels[seed%3].then(src=>{if(!src)return;g.remove(trunk);g.remove(branches);let m=src.clone(true);m.updateMatrixWorld(true);let b=new T.Box3().setFromObject(m),size=4.9/(b.max.y-b.min.y);m.scale.setScalar(size);m.position.y=-b.min.y*size;m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(pink&&o.material?.color&&o.material.color.g>o.material.color.r*1.1){o.material=o.material.clone();o.material.color.set('#e0a0be')}}});g.add(m)})}
 blockers.push({x,z,w:.45,d:.45})}
 for(let i=0;i<16;i++){let x=-36+i%8*10.3,z=i<8?-9:10;tree(x,z,i%3!==0,i+10)}
 for(let i=0;i<10;i++)tree(-36+rand(i+80)*13,25+rand(i+91)*15,true,i+60);
 for(let i=0;i<7;i++)tree(20+rand(i+111)*16,25+rand(i+129)*11,false,i+90);
 function bench(x,z,angle=0){let g=new T.Group();g.position.set(x,0,z);g.rotation.y=angle;town.add(g);for(let i=0;i<4;i++)box(g,2.1,.1,.14,0,.52,(i-1.5)*.14,'#a27650');for(let i=0;i<3;i++)box(g,2.1,.1,.12,0,.73+i*.13,-.31,'#b08359');for(let s of [-1,1]){box(g,.11,.55,.55,s*.8,.26,0,'#455b5e');box(g,.12,.6,.12,s*.8,.73,-.29,'#455b5e')}interact.push({id:'bench'+x+z,ko:'의자',en:'Bench',th:'ม้านั่ง',x,z:z+.8,action:'sit',range:2.4});}
 for(let x of [-12,12])for(let z of [14,24])bench(x,z,x<0?Math.PI/2:-Math.PI/2);bench(-29,30);
 function lamp(x,z){let g=new T.Group();g.position.set(x,0,z);town.add(g);cyl(g,.06,.12,3,0,1.5,0,'#40545a');cyl(g,.13,.13,.2,0,.12,0,'#45575b');box(g,.7,.09,.09,.32,2.9,0,'#40545a');box(g,.44,.18,.31,.66,2.86,0,'#ffe5ae',false,.45);box(g,.52,.08,.36,.66,3.0,0,'#45575b')}
 for(let i=0;i<10;i++){let x=-37+8.2*i;lamp(x,-7);lamp(x,7)}
 // Fountain and flowers.
 let f=new T.Group();f.position.set(0,0,15);town.add(f);cyl(f,3.0,3.2,.44,0,.22,0,'#c6b7a2',true);cyl(f,2.72,2.72,.08,0,.47,0,'#78b8c3');cyl(f,.25,.5,1.35,0,.91,0,'#d7c5b0',true);cyl(f,1.2,.82,.24,0,1.55,0,'#e2d4c0',true);cyl(f,.94,.94,.05,0,1.69,0,'#83cee0');ball(f,.25,0,1.93,0,'#e2e7df');blockers.push({x:0,z:15,w:3.1,d:3.1});
 for(let x of [-9,9]){box(town,4,.28,1.7,x,.17,17,'#ad9480');box(town,3.7,.08,1.45,x,.34,17,'#637c5c');for(let i=0;i<14;i++){let xx=x-1.65+rand(i+33)*3.3,zz=16.35+rand(i+431)*1.3;cyl(town,.025,.035,.26,xx,.46,zz,'#548b64');ball(town,.12,xx,.61,zz,['#f1a4b5','#f5d46f','#fff0d0'][i%3])}}
 // Magical plaza: glowing crystals, hanging lanterns, portal arch and garden paths.
 const crystals=[];function crystal(x,z,scale=1,color='#9a9fed'){const g=new T.Group();g.position.set(x,0,z);town.add(g);cyl(g,.8,.98,.28,0,.14,0,'#888b8d');cyl(g,.64,.75,.25,0,.4,0,'#ac9175');let c=mesh(g,new T.OctahedronGeometry(.85,0),new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.65,metalness:.23,roughness:.3,transparent:true,opacity:.94}),0,1.65,0);c.scale.set(.64*scale,1.4*scale,.64*scale);for(let i=0;i<4;i++){let q=mesh(g,new T.OctahedronGeometry(.19),mat(color,.35,.55),Math.cos(i*1.57)*.85,1.3,Math.sin(i*1.57)*.85);crystals.push({o:q,y:1.3,off:i*2+x})}crystals.push({o:c,y:1.65,off:x});let ring=mesh(g,new T.TorusGeometry(.95,.026,8,40),mat(color,.5,.55),0,.5,0);ring.rotation.x=Math.PI/2}
 for(let [x,z] of [[-14,-4],[14,-4],[-15,29],[15,30],[-36,10],[36,10]])crystal(x,z,.8,x<0?'#b0a1ff':'#83d6d3');
 const portal=new T.Group();portal.position.set(0,0,-8);town.add(portal);for(let side of [-1,1]){cyl(portal,.19,.27,3.3,side*2.25,1.65,0,'#8b5952',true);cyl(portal,.42,.42,.24,side*2.25,.17,0,'#aaa696');lantern(portal,side*1.45,2.4,.15,'#e28f79')}roof(portal,6.6,2.7,3.3,'#456a78');sign(portal,'한울',2.8,.65,0,3.0,.32,'#486d76','#ffe7b1');
 for(let i=0;i<10;i++){let x=-36+8*i;for(let z of [-1,9]){let g=new T.Group();g.position.set(x,0,z);town.add(g);cyl(g,.065,.09,2.8,0,1.4,0,'#534c4b');box(g,.65,.10,.1,.28,2.65,0,'#795a53');lantern(g,.58,2.18,0,i%2?'#e4ad6c':'#d77e79')}}
 for(let i=0;i<10;i++){let x=-38+(i%5)*3.8,z=i<5?31:41;natureModels[3].then(src=>{if(!src)return;let m=src.clone(true);m.updateMatrixWorld(true);let b=new T.Box3().setFromObject(m),size=.95/(b.max.y-b.min.y);m.scale.setScalar(size);m.position.set(x,-b.min.y*size+.15,z);m.traverse(o=>{if(o.isMesh)o.castShadow=true});town.add(m)})}
 // Stage.
 const stage=new T.Group();stage.position.set(0,0,34);town.add(stage);box(stage,12,.6,6,0,.3,0,'#556674',true);box(stage,11.5,.1,5.8,0,.65,0,'#c59a84');box(stage,12,3.8,.26,0,2.55,-2.8,'#5f6788',true);sign(stage,'하늘 음악회',7.6,1.36,0,2.55,-2.64,'#775a90');for(let s of [-1,1]){box(stage,.65,2.1,.62,s*5.1,1.7,-.8,'#273846');for(let i=0;i<2;i++)ball(stage,.26,s*5.1,1.35+i*.85,-.43,'#718092');box(stage,.13,4.3,.14,s*6,2.2,-2.9,'#526574')}
 roof(stage,12.8,3.5,4.35,'#49687b');box(stage,12.2,.2,.2,0,4.45,-2.8,'#a9b4c2');for(let i=0;i<7;i++)ball(stage,.18,(i-3)*1.6,4.2,-2.55,['#f8bcab','#a4d9ee','#edb3df'][i%3]);box(stage,5,.22,1.0,0,.12,3.35,'#c9b5a7');box(stage,4,.21,.8,0,.36,2.95,'#c9b5a7');interact.push({...destinations[6],x:0,z:38,range:4.0});
 // Kiosk, transit station and train.
 const station=new T.Group();station.position.set(30,0,36);town.add(station);box(station,11,.35,5,0,.15,0,'#b7c7c3');box(station,10.8,.22,5.3,0,3.15,0,'#568897',true);for(let x of [-4.8,4.8])for(let z of [-2,2])cyl(station,.09,.13,3,x,1.6,z,'#4b6c75');box(station,10,2.1,.16,0,1.3,-2.2,'#8db9bf');sign(station,'한울역',5,1.0,0,2.65,2.6,'#34687b');bench(29,37);interact.push({...destinations[7],x:30,z:40,range:3.7});
 // Traditional pavilion at park.
 const pag=new T.Group();pag.position.set(-28,0,36);town.add(pag);box(pag,6,.35,5,0,.18,0,'#bcbcaa');for(let x of [-2.4,2.4])for(let z of [-1.9,1.9])cyl(pag,.17,.19,2.7,x,1.6,z,'#a15b55',true);box(pag,6.2,.37,5.2,0,3.05,0,'#416d69',true);roof(pag,7.0,6.1,3.2,'#416877');interact.push({...destinations[5],x:-28,z:39,range:3.5});
 // Practice target, harmless prop and object to interact with.
 let stick=cyl(town,.075,.075,1.0,16,.7,25,'#a27955',true);stick.rotation.z=.8;box(town,1.3,.12,.55,16,.12,25,'#9fae9c');interact.push({id:'stick',ko:'나무 막대',en:'Practice stick',th:'ไม้ฝึกซ้อม',x:16,z:25,action:'stick',range:2.6});
 cyl(town,.14,.18,1.7,18,.85,25,'#9a7252');let target=cyl(town,.55,.55,.15,18,1.75,25,'#b08c62');target.rotation.x=Math.PI/2;ball(town,.18,18,1.75,25.13,'#e2b088');interact.push({id:'target',ko:'연습 표적',en:'Practice target',th:'เป้าฝึกซ้อม',x:18,z:26,action:'target',range:2.6});

 const activities=[[-12,6,'사진 찍기','Take a photo','ถ่ายรูป','사진을 찍어요.','cheer'],[12,6,'꽃 구경','Look at flowers','ชมดอกไม้','꽃이 예뻐요.','bow'],[-14,25,'차 마시기','Drink tea','ดื่มชา','차를 마셔요.','sit'],[9,42,'소원 빌기','Make a wish','อธิษฐาน','소원을 빌어요.','cheer'],[-18,42,'책 읽기','Read a book','อ่านหนังสือ','책을 읽어요.','sit'],[24,29,'간식 먹기','Have a snack','กินของว่าง','간식을 먹어요.','wave']];
 activities.push([-9,12,"종이 접기","Fold paper","พับกระดาษ","종이를 접어요.","cast"],[13,20,"연 날리기","Fly a kite","เล่นว่าว","연을 날려요.","cheer"],[-12,32,"시장 구경","Visit the market","เดินตลาด","시장을 구경해요.","wave"],[8,31,"노래 부르기","Sing a song","ร้องเพลง","노래를 불러요.","dance"]);for(const [i,a] of activities.entries()){let [x,z,ko,en,th,line,gesture]=a;let disk=cyl(town,.65,.65,.06,x,.09,z,'#ecc78f');let ring=mesh(town,new T.TorusGeometry(.59,.035,8,24),mat('#f3c272',.7,.15),x,.16,z);ring.rotation.x=Math.PI/2;let pole=cyl(town,.04,.06,1.4,x,.74,z,'#526f79');sign(town,ko,1.8,.46,x,1.43,z,'#314a51');interact.push({id:'activity'+i,ko,en,th,line,gesture,x,z,action:'activity',range:2.5})}
 const avatarCache=new Map(),avatarTasks=new Map();let allCharacters=[];
 function loadAvatar(g,index){const key=index%3;g.userData.avatar=key;if(avatarCache.has(key)){attachAvatar(g,avatarCache.get(key));return}if(!avatarTasks.has(key))avatarTasks.set(key,models[key].then(o=>{if(o)avatarCache.set(key,o);return o}));avatarTasks.get(key).then(o=>{if(o&&g.userData.avatar===key&&!g.userData.loaded)attachAvatar(g,o)})}
 function attachAvatar(g,source){
   if(g.userData.model)g.userData.body.remove(g.userData.model);const model=cloneSkeleton(source);model.rotation.y=Math.PI;
   model.updateMatrixWorld(true);const bound=new T.Box3().setFromObject(model),height=bound.max.y-bound.min.y;let size=2.25/Math.max(.1,height);model.scale.setScalar(size);model.position.y=-bound.min.y*size;model.position.x=-(bound.max.x+bound.min.x)*size/2;g.userData.body.add(model);
   model.traverse(o=>{if(o.isMesh){o.frustumCulled=false;o.castShadow=false;o.receiveShadow=false}});
   let bone=n=>model.getObjectByName('J_Bip_'+n),u=g.userData;u.model=model;u.loaded=true;u.legs=[bone('L_UpperLeg'),bone('R_UpperLeg')];u.knees=[bone('L_LowerLeg'),bone('R_LowerLeg')];u.feet=[bone('L_Foot'),bone('R_Foot')];u.arms=[bone('L_UpperArm'),bone('R_UpperArm')];u.elbows=[bone('L_LowerArm'),bone('R_LowerArm')];u.spine=bone('C_Spine');u.head=bone('C_Head');u.placeholder.visible=false;
   for(let i=0;i<2;i++)if(u.arms[i])u.arms[i].rotation.z=i===0?1.22:-1.22;
 }
 function character(color='#5385a6',hair='#342e35',skin='#f0c1a1',scale=1,index=0){
  let g=new T.Group(),body=new T.Group();g.add(body);let placeholder=mesh(body,new T.OctahedronGeometry(.23),mat('#e7c9f8',.5,.7),0,1.3,0);const shadow=mesh(g,new T.CircleGeometry(.52,24),new T.MeshBasicMaterial({color:'#22303b',transparent:true,opacity:.19,depthWrite:false}),0,.04,0);shadow.rotation.x=-Math.PI/2;
  g.scale.setScalar(scale);g.userData={body,placeholder,legs:[],knees:[],arms:[],elbows:[],loaded:false,avatar:index%3};allCharacters.push(g);return g;
 }
 const player=character('#527d9e','#332e35','#efc2a0',1);player.position.set(0,.12,-1);player.rotation.y=Math.PI;scene.add(player);let outfit=0;loadAvatar(player,0);
 const names=['민준','서연','지우','현우','수빈','하린','지민','유나','도윤','예린','은우','서준','민서','지호','수아','지안','지윤','윤서','하윤','채원'];
 const coats=['#c87f85','#688993','#ac9972','#626a91','#a5b38b','#ba8f80','#588f92','#835b77'];
 for(let i=0;i<100;i++){
 let x,z;for(let tries=0;tries<100;tries++){x=-37+rand(i*13+tries*3+30)*74;z=-29+rand(i*19+tries*5+60)*75;if(!blockers.some(o=>Math.abs(x-o.x)<o.w+1.2&&Math.abs(z-o.z)<o.d+1.2)&&!npcs.some(n=>Math.hypot(n.position.x-x,n.position.z-z)<1.8))break}
 if(i<5){x=-4.5+i*2.25;z=34.4}
 let n=character(coats[i%coats.length],null,null,.88+rand(i+2)*.12,i%3);n.position.set(x,i<5?.85:.12,z);n.rotation.y=i<5?0:rand(i+13)*Math.PI*2;n.userData.origin=n.position.clone();n.userData.npc=i;n.userData.name=names[i%20]+' '+String(Math.floor(i/20)+1);scene.add(n);npcs.push(n)}
 function pet(x,z,i){let g=new T.Group(),legs=[];let col=['#d9b597','#e7e4d5','#8d7b6d'][i%3];let b=ball(g,.28,0,.32,0,col);b.scale.set(.8,.75,1.5);ball(g,.22,0,.47,.34,col);for(let s of [-1,1]){let e=mesh(g,geo('cyl',0,.105,.2,4),mat(col),s*.13,.67,.35);e.rotation.z=s*.26;for(let zz of [-.22,.22]){let leg=new T.Group();leg.position.set(s*.15,.29,zz);cyl(leg,.055,.06,.27,0,-.135,0,col);g.add(leg);legs.push(leg)}}ball(g,.035,0,.43,.54,'#453c3e');let tail=cyl(g,.03,.07,.39,0,.47,-.43,col);tail.rotation.x=-.65;g.position.set(x,0,z);g.userData={origin:g.position.clone(),legs,tail};scene.add(g);pets.push(g)}
 for(let i=0;i<14;i++)pet(-33+rand(i+6)*66,8+rand(i+9)*32,i);
 function bus(x,z,i){let g=new T.Group();box(g,2.1,2.35,5.8,0,1.4,0,i%2?'#91aeb1':'#d1a16e',true);box(g,1.98,1.14,.06,0,1.88,2.93,'#54788b');for(let s of [-1,1]){for(let j=0;j<4;j++)box(g,.08,.98,1.12,s*1.055,1.93,-2+j*1.33,'#6892a2');for(let zz of [-1.85,1.85]){let wheel=cyl(g,.36,.36,.26,s*1.02,.44,zz,'#35424a');wheel.rotation.z=Math.PI/2}}box(g,1.8,.14,.07,0,.65,2.98,'#f2e3bf');g.position.set(x,0,z);g.rotation.y=Math.PI/2;town.add(g);cars.push({g,base:x,z,dir:i%2?1:-1});}
 bus(-18,-37,0);bus(15,3,1);
 const keys=new Set(),move={x:0,y:0};let yaw=0,pitch=.25,distance=12,paused=false,mode='',holding=false,night=false,last=0,near=null,lastNear='',lastSend=0,drag=null,rideCar=null,jumpY=0,jumpV=0,snowing=false,emoteUntil=0,hitUntil=0;
 const stickHand=cyl(player.userData.body,.045,.045,1.05,.46,.87,.12,'#a07852',true);stickHand.rotation.z=-.4;stickHand.visible=false;
 const snowCount=650,snowPositions=new Float32Array(snowCount*3);for(let i=0;i<snowCount;i++){snowPositions[i*3]=(rand(i*3)-.5)*56;snowPositions[i*3+1]=rand(i*3+1)*20;snowPositions[i*3+2]=(rand(i*3+2)-.5)*56}const snowGeo=new T.BufferGeometry();snowGeo.setAttribute('position',new T.BufferAttribute(snowPositions,3));const snow=new T.Points(snowGeo,new T.PointsMaterial({color:'#fff9ed',size:.11,transparent:true,opacity:.85,depthWrite:false}));snow.visible=false;scene.add(snow);
 const spells=[];const colors={fire:'#ff9d4e',ice:'#91e8ff',lightning:'#b9a4ff',magic:'#e7a1f7'};
 const guardians=[];for(let [x,z,col] of [[-2,12,"#adcef5"],[3,28,"#dcb3ef"],[-5,42,"#9bdfca"]]){let g=new T.Group();g.position.set(x,0,z);let body=new T.Mesh(new T.SphereGeometry(.55,18,14),new T.MeshStandardMaterial({color:col,roughness:.45}));body.scale.set(1.1,.8,1);body.position.y=.6;g.add(body);for(let j of [-1,1]){let eye=new T.Mesh(new T.SphereGeometry(.07,8,8),new T.MeshStandardMaterial({color:0x172327}));eye.position.set(j*.19,.72,.49);g.add(eye);let ear=new T.Mesh(new T.ConeGeometry(.18,.45,12),new T.MeshStandardMaterial({color:col}));ear.position.set(j*.4,1.05,0);ear.rotation.z=j*-.27;g.add(ear)}let bar=new T.Group(),back=new T.Mesh(new T.PlaneGeometry(1.1,.1),new T.MeshBasicMaterial({color:0x27313d})),fill=new T.Mesh(new T.PlaneGeometry(1,.065),new T.MeshBasicMaterial({color:0x79e7aa}));back.position.z=.01;fill.position.z=.02;bar.add(back,fill);bar.position.y=1.6;g.add(bar);scene.add(g);guardians.push({g,body,bar,fill,hp:100,respawn:0})}let victories=Number(localStorage.getItem("haneul-guardian-wins")||0),lastCast=0;
 function cast(type){if(paused||rideCar||last/1000-lastCast<.65)return null;lastCast=last/1000;let m=guardians.filter(q=>q.hp>0&&q.g.position.distanceTo(pos)<5.2).sort((a,b)=>a.g.position.distanceTo(pos)-b.g.position.distanceTo(pos))[0];let result=null;if(m){m.hp=Math.max(0,m.hp-({fire:32,ice:20,lightning:35,magic:18}[type]||20));m.fill.scale.x=m.hp/100;m.fill.position.x=-(1-m.hp/100)*.5;if(!m.hp){m.g.visible=false;m.respawn=last/1000+12;localStorage.setItem("haneul-guardian-wins",++victories);result="✦ 수호령 · Victory "+victories}else result="수호령 · "+m.hp+" HP"}mode='cast';hitUntil=last/1000+.7;let color=colors[type]||colors.magic,g=new T.Group();g.position.copy(pos);g.position.y+=1.0;g.rotation.y=player.rotation.y;scene.add(g);const material=new T.MeshBasicMaterial({color,transparent:true,opacity:.93,depthWrite:false,blending:T.AdditiveBlending});let orb=new T.Mesh(new T.IcosahedronGeometry(.37,1),material);g.add(orb);let light=new T.PointLight(color,3,5);g.add(light);for(let i=0;i<24;i++){const particle=new T.Mesh(new T.IcosahedronGeometry(.055+rand(i)*.075,0),material);let a=i*Math.PI*2/24;particle.position.set(Math.cos(a)*.65,Math.sin(a)*.65,0);g.add(particle)}let ring=new T.Mesh(new T.TorusGeometry(.8,.035,6,36),material);g.add(ring);spells.push({g,material,age:0,dir:new T.Vector3(Math.sin(player.rotation.y),0,Math.cos(player.rotation.y)),type});return result;}

 let targetCam=new T.Vector3();const pos=player.position;
 function resize(){let w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(canvas);resize();
 function blocked(x,z){return blockers.some(o=>Math.abs(x-o.x)<o.w&&Math.abs(z-o.z)<o.d)}
 function animateChar(g,walk,t,dancing=false,emote='',running=false,inAir=false){
 let u=g.userData;if(!u.loaded)return;
 // A continuous locomotion state: blend from breathing through walk/run, with
 // foot lift, knees, arms, hip and spine motion instead of snapping poses.
 let m=u.motion||(u.motion={time:t,phase:0,weight:0,run:0,landing:0,air:false,emote:'',since:t});
 let dt=Math.min(.07,Math.max(0,t-m.time));m.time=t;
 m.weight+=(Number(walk&&!inAir)-m.weight)*Math.min(1,dt*16);
 m.run+=(Number(running)-m.run)*Math.min(1,dt*12);
 if(m.air&&!inAir)m.landing=1;m.air=inAir;m.landing=Math.max(0,m.landing-dt*5);
 if(emote!==m.emote){m.emote=emote;m.since=t;}
 let w=m.weight,rn=m.run;
 let moved=m.prevX===undefined?0:Math.hypot(g.position.x-m.prevX,g.position.z-m.prevZ);m.prevX=g.position.x;m.prevZ=g.position.z;
 // Advance only with real displacement, not while blocked or standing.
 let travel=Math.min(moved,.65),p=m.phase+=walk&&!inAir?travel*2*Math.PI/(1.32+rn*.48):0,gesture=t-m.since;
 let relax=Math.sin(t*2)*.018,step=Math.abs(Math.sin(p)),land=Math.sin(m.landing*Math.PI)*.13;
 let pose=(b,x=0,y=0,z=0)=>{if(b){let k=Math.min(1,dt*21);b.rotation.x+=(x-b.rotation.x)*k;b.rotation.y+=(y-b.rotation.y)*k;b.rotation.z+=(z-b.rotation.z)*k;}};
 u.body.position.y=relax*(1-w)+w*step*(.012+rn*.018)-land;
 let sx=rn*.24*w,sz=Math.sin(p)*.07*w,headX=-sx*.35;
 for(let i=0;i<2;i++){
  let sign=i===0?1:-1,ph=p+i*Math.PI,swing=Math.sin(ph),lift=Math.max(0,-swing);
  let thigh=w*swing*(.55+rn*.24),knee=w*lift*(.76+rn*.28),ankle=-w*lift*.27;
  let ar=-w*swing*(.62+rn*.39),az=sign*(1.24-w*.06),el=-.16-w*(.28+rn*.60)*(.5+.5*Math.cos(ph));
  if(dancing){thigh+=Math.sin(t*7+i*2.7)*.45;knee+=Math.max(0,Math.sin(t*7+i*2.7))*.65;ar=Math.sin(t*7+i*1.4)*.70;az=sign*(.45+Math.sin(t*6+i)*.65);el=-.48;sz=Math.sin(t*4)*.19;u.body.position.y=.14+.06*Math.abs(Math.sin(t*7))}
  if(inAir){thigh=-.56+sign*.14;knee=.88;ankle=-.24;ar=-.72;az=sign*.80;el=-.28;sx=.20;}
  if(land>0){thigh-=land*2;knee+=land*4;ar-=land;}
  if(emote==='wave'&&i===1){az=-.25;ar=-.22;el=-.7+Math.sin(gesture*14)*.35;}
  if(emote==='bow'){sx=.58*Math.min(1,gesture*4)*Math.max(.25,1-gesture*.15);headX=.25;ar=.12;}
  if(emote==='cheer'||emote==='cast'){az=sign*(-.72+.13*Math.sin(gesture*10));ar=-.76+.16*Math.cos(gesture*9);el=-.42;}
  if(emote==='sit'){thigh=-1.1;knee=1.24;ar=-.27;u.body.position.y=-.43+relax;sx=.12;}
  if(emote==='stretch'){az=sign*(-.95+.08*Math.sin(t*3));ar=-.4;el=-.05;sx=-.12;}
  pose(u.legs[i],thigh,0,sign*.025*w);pose(u.knees[i],knee);pose(u.feet?.[i],ankle);
  pose(u.arms[i],ar,0,az);pose(u.elbows[i],el,0,emote==='wave'&&i===1?-.75+Math.sin(gesture*14)*.34:0);
 }
 pose(u.spine,sx,Math.sin(p)*.11*w,sz);
 pose(u.head,headX+Math.sin(t*1.5)*.025,Math.sin(t*.9)*.05*(1-w),-sz*.4);
 }
 let tapTarget=null;const ray=new T.Raycaster(),floor=new T.Plane(new T.Vector3(0,1,0),0);
 function loop(ms){requestAnimationFrame(loop);let dt=Math.min((ms-last)/1000||.016,.05),t=ms/1000;last=ms;
 let mx=(keys.has('KeyD')||keys.has('ArrowRight')?1:0)-(keys.has('KeyA')||keys.has('ArrowLeft')?1:0)+move.x,mz=(keys.has('KeyS')||keys.has('ArrowDown')?1:0)-(keys.has('KeyW')||keys.has('ArrowUp')?1:0)+move.y;
 if(Math.hypot(mx,mz)>.1||paused||rideCar)tapTarget=null;else if(tapTarget){let dx=tapTarget.x-pos.x,dz=tapTarget.z-pos.z,d=Math.hypot(dx,dz);if(d<.35)tapTarget=null;else{mx=(dx*Math.cos(yaw)-dz*Math.sin(yaw))/d;mz=(dx*Math.sin(yaw)+dz*Math.cos(yaw))/d}}
 if(!paused&&!rideCar&&keys.has('Space')&&jumpY<=.001){jumpV=6.0;jumpY=.01}if(jumpY>0||jumpV>0){jumpV-=16.4*dt;jumpY=Math.max(0,jumpY+jumpV*dt);if(jumpY===0)jumpV=0}pos.y=.12+jumpY;
 if(emoteUntil&&t>emoteUntil&&['wave','bow','cheer','dance','stretch','spin'].includes(mode)){mode='';emoteUntil=0}if(t>hitUntil&&mode==='cast')mode='';

 let walking=!paused&&Math.hypot(mx,mz)>.1;if(rideCar){pos.x=rideCar.g.position.x;pos.z=rideCar.g.position.z;walking=false;player.visible=false}else player.visible=true;if(walking){let ox=pos.x,oz=pos.z;mode='';let l=Math.hypot(mx,mz);mx/=Math.max(l,1);mz/=Math.max(l,1);let dx=mx*Math.cos(yaw)+mz*Math.sin(yaw),dz=mz*Math.cos(yaw)-mx*Math.sin(yaw),speed=(keys.has('ShiftLeft')||keys.has('ShiftRight'))?6.4:3.6;let xx=T.MathUtils.clamp(pos.x+dx*speed*dt,-49,49),zz=T.MathUtils.clamp(pos.z+dz*speed*dt,-49,49);if(!blocked(xx,pos.z))pos.x=xx;if(!blocked(pos.x,zz))pos.z=zz;if(blocked(pos.x,pos.z)){for(let o of blockers){if(Math.abs(pos.x-o.x)<o.w&&Math.abs(pos.z-o.z)<o.d){let dx=o.w-Math.abs(pos.x-o.x),dz=o.d-Math.abs(pos.z-o.z);if(dx<dz)pos.x=o.x+(pos.x>=o.x?1:-1)*(o.w+.07);else pos.z=o.z+(pos.z>=o.z?1:-1)*(o.d+.07)}}}{let a=Math.atan2(dx,dz)-player.rotation.y;player.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*12)}walking=Math.hypot(pos.x-ox,pos.z-oz)>.0001}
 if(mode==='spin'&&!walking)player.rotation.y+=dt*5.5;animateChar(player,walking,t,mode==='dance',mode,walking&&(keys.has('ShiftLeft')||keys.has('ShiftRight')),jumpY>.05);for(let m of guardians){if(!m.hp&&t>m.respawn){m.hp=100;m.g.visible=true;m.fill.scale.x=1;m.fill.position.x=0}if(m.hp){m.body.position.y=.60+Math.sin(t*3+m.g.position.x)*.08;m.g.rotation.y=Math.atan2(pos.x-m.g.position.x,pos.z-m.g.position.z);m.bar.quaternion.copy(camera.quaternion).premultiply(m.g.quaternion.clone().invert())}}if(mode==='hit'){let arm=player.userData.arms[1];if(arm)arm.rotation.x=Math.sin(t*16)*1.3-1;if(t>lastSend+.8)mode=''}
 for(let c of crystals){c.o.position.y=c.y+Math.sin(t*1.5+c.off)*.17;c.o.rotation.y=t*.45+c.off}
 for(let i=spells.length-1;i>=0;i--){let a=spells[i];a.age+=dt;a.g.position.addScaledVector(a.dir,dt*10.5);a.g.rotation.z+=dt*4;a.g.scale.setScalar(1+a.age*.65);a.material.opacity=Math.max(0,1-a.age/1.0);if(a.age>1.05){scene.remove(a.g);a.g.traverse(o=>{if(o.geometry)o.geometry.dispose()});a.material.dispose();spells.splice(i,1)}}
 if(snowing){snow.position.set(pos.x,0,pos.z);for(let i=0;i<snowCount;i++){let k=i*3;snowPositions[k+1]-=dt*(1.25+rand(i)*1.3);snowPositions[k]+=.22*dt;if(snowPositions[k+1]<0)snowPositions[k+1]=20;if(snowPositions[k]>28)snowPositions[k]=-28}snowGeo.attributes.position.needsUpdate=true;}
 let closest=null,dist=Infinity;for(const d of interact){let dd=Math.hypot(d.x-pos.x,d.z-pos.z);if(dd<d.range&&dd<dist){closest=d;dist=dd}}
 const nearestNPCs=new Set([...npcs].sort((a,b)=>a.position.distanceToSquared(pos)-b.position.distanceToSquared(pos)).slice(0,18));for(let i=0;i<npcs.length;i++){let n=npcs[i],o=n.userData.origin;let dancing=i<5;let moved=0;let walk=!dancing&&Math.sin(t*.25+i)>-.15;let nx=o.x+Math.sin(t*.22+i)*1.3,nz=o.z+Math.cos(t*.22+i)*1.1;if(n.position.distanceTo(pos)<2.5&&!dancing){walk=false;let a=Math.atan2(pos.x-n.position.x,pos.z-n.position.z)-n.rotation.y;n.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*7)}else if(walk&&!blocked(nx,nz)){let dx=nx-n.position.x,dz=nz-n.position.z,L=Math.hypot(dx,dz);if(L>.015){let k=Math.min(1,dt*.85/L);n.position.x+=dx*k;n.position.z+=dz*k;moved=L*k;let a=Math.atan2(dx,dz)-n.rotation.y;n.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*8)}}n.visible=nearestNPCs.has(n)&&n.position.distanceTo(pos)<29;if(n.visible){if(!n.userData.loaded&&!n.userData.loading){n.userData.loading=true;loadAvatar(n,n.userData.avatar)}animateChar(n,moved>0.001,t+i,dancing)}let dd=n.position.distanceTo(pos);if(dd<2.9&&dd<dist){closest={id:'npc'+i,ko:n.userData.name,en:n.userData.name,th:n.userData.name,action:'npc',npc:i,x:n.position.x,z:n.position.z,avatar:n.userData.avatar};dist=dd}}
 for(let i=0;i<pets.length;i++){let g=pets[i],o=g.userData.origin;g.position.x=o.x+Math.sin(t*.5+i)*1.7;g.position.z=o.z+Math.cos(t*.5+i)*1.4;g.rotation.y=Math.atan2(Math.cos(t*.5+i),-Math.sin(t*.5+i));for(let j=0;j<g.userData.legs.length;j++)g.userData.legs[j].rotation.x=Math.sin(t*8+i+([0,3].includes(j)?0:Math.PI))*.54;g.userData.tail.rotation.z=Math.sin(t*6+i)*.4;let dd=g.position.distanceTo(pos);if(dd<1.8&&dd<dist){closest={id:'pet'+i,ko:'동물',en:'Pet',th:'สัตว์เลี้ยง',action:'pet',x:g.position.x,z:g.position.z};dist=dd}}
 for(const [i,car] of cars.entries()){const z0=i===0?-37:3,z1=51,x0=-43,x1=43,w=x1-x0,h=z1-z0,L=2*(w+h),offset=(i?L*.48:25),s=((t*2.2+offset)%L+L)%L;let x,z,a;if(s<w){x=x0+s;z=z0;a=Math.PI/2}else if(s<w+h){x=x1;z=z0+s-w;a=0}else if(s<2*w+h){x=x1-(s-w-h);z=z1;a=-Math.PI/2}else{x=x0;z=z1-(s-2*w-h);a=Math.PI}car.g.position.set(x,0,z);car.g.rotation.y=a;if(rideCar===car){pos.x=x;pos.z=z}}
 for(let i=0;i<cars.length;i++){let car=cars[i];let dd=car.g.position.distanceTo(pos);if((dd<4.5&&dd<dist)||rideCar===car){closest={id:'bus'+i,ko:rideCar?'버스에서 내리다':'버스에 타다',en:rideCar?'Get off bus':'Board bus',th:rideCar?'ลงรถเมล์':'ขึ้นรถเมล์',action:'bus',bus:i,x:car.g.position.x,z:car.g.position.z};dist=dd;if(rideCar)break}}near=closest;let code=near?.id||'';if(code!==lastNear){onNear(near);lastNear=code}
 for(let [id,r] of remotes){let ox=r.g.position.x,oz=r.g.position.z;r.g.position.lerp(r.target,.14);r.g.rotation.y=r.rot;animateChar(r.g,Math.hypot(r.g.position.x-ox,r.g.position.z-oz)>dt*.055,t,r.emote==='dance',r.emote)}
 let camDist=distance;for(let d=3;d<distance;d+=.45){let xx=pos.x+Math.sin(yaw)*d*Math.cos(pitch),zz=pos.z+Math.cos(yaw)*d*Math.cos(pitch);if(blocked(xx,zz)){camDist=Math.max(3.0,d-.6);break}}targetCam.set(pos.x+Math.sin(yaw)*camDist*Math.cos(pitch),pos.y+Math.sin(pitch)*camDist+1.8,pos.z+Math.cos(yaw)*camDist*Math.cos(pitch));camera.position.lerp(targetCam,.16);camera.lookAt(pos.x,pos.y+1.4,pos.z);
 sun.position.set(pos.x-30,50,pos.z+25);sun.target.position.copy(pos);renderer.render(scene,camera);
 }
 camera.position.set(0,8,18);requestAnimationFrame(loop);Promise.all(models).then(()=>onReady?.());
 const handleDown=e=>{if(e.target.matches('input,textarea,select')||paused)return;let k=e.code;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(k))e.preventDefault();keys.add(k)};
 window.addEventListener('keydown',handleDown);window.addEventListener('keyup',e=>keys.delete(e.code));window.addEventListener('blur',()=>keys.clear());
 canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,id:e.pointerId,sx:e.clientX,sy:e.clientY,button:e.button};tapTarget=null;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(!drag||paused)return;yaw-= (e.clientX-drag.x)*.007;pitch=T.MathUtils.clamp(pitch+(e.clientY-drag.y)*.006,.16,1.27);drag.x=e.clientX;drag.y=e.clientY});canvas.addEventListener('pointerup',e=>{if(drag&&drag.id===e.pointerId&&drag.button===0&&!paused&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<9){let r=canvas.getBoundingClientRect(),v=new T.Vector3();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);if(ray.ray.intersectPlane(floor,v)){v.x=T.MathUtils.clamp(v.x,-45,45);v.z=T.MathUtils.clamp(v.z,-45,45);if(!blocked(v.x,v.z))tapTarget=v}}drag=null});canvas.addEventListener('pointercancel',()=>drag=null);canvas.addEventListener('wheel',e=>{e.preventDefault();distance=T.MathUtils.clamp(distance+e.deltaY*.013,5,22)},{passive:false});
 return {player,near:()=>near,setPaused:v=>{paused=v;keys.clear();move.x=move.y=0},joystick:(x,y)=>{move.x=x;move.y=y},zoom:d=>distance=T.MathUtils.clamp(distance+d,5,22),rotate:d=>yaw+=d,
 ride:i=>{if(rideCar){pos.set(rideCar.g.position.x,.18,rideCar.g.position.z+4.2);rideCar=null;player.visible=true;return false}rideCar=cars[i];mode='';return true},teleport:d=>{rideCar=null;player.visible=true;pos.set(d.x,.18,d.z);jumpY=0;jumpV=0;mode='';camera.position.set(pos.x,pos.y+9,pos.z+12)},mode:m=>{mode=m;if(m==='stick'){holding=!holding;stickHand.visible=holding;mode=''}if(m==='hit')lastSend=last/1000},holding:()=>holding,night:()=>{night=!night;scene.background.set(night?'#18294a':'#99c7ec');scene.fog.color.set(night?'#283753':'#a9c9e2');sun.intensity=night?.55:2.6;hemi.intensity=night?1.05:1.75;return night},snow:()=>{snowing=!snowing;snow.visible=snowing;return snowing},jump:()=>{if(!paused&&!rideCar&&jumpY<=.001){jumpV=6;jumpY=.01}},cast,emote:m=>{mode=m;emoteUntil=last/1000+3.4},setOutfit:i=>{outfit=i%3;player.userData.loaded=false;loadAvatar(player,outfit)},
 screen:(id)=>{let g=id==='self'?player:typeof id==='number'?npcs[id]:remotes.get(id)?.g;if(!g)return null;let v=g.position.clone();v.y+=2.5;v.project(camera);return {x:(v.x*.5+.5)*canvas.clientWidth,y:(-.5*v.y+.5)*canvas.clientHeight,visible:v.z<1&&v.z>-1&&Math.abs(v.x)<1.2&&Math.abs(v.y)<1.2}}, 
 state:()=>({x:pos.x,z:pos.z,y:jumpY,r:player.rotation.y,moving:Math.hypot(move.x,move.y)>.1||[...keys].some(k=>['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)),avatar:outfit,emote:mode}),
 remote:(id,state)=>{if(!Number.isFinite(state.x)||!Number.isFinite(state.z)||Math.abs(state.x)>60||Math.abs(state.z)>60)return;if(!remotes.has(id)){let g=character('#73a39b','#4d393d',null,1,state.avatar||0);loadAvatar(g,state.avatar||0);g.position.set(state.x,.18,state.z);scene.add(g);remotes.set(id,{g,target:new T.Vector3()})}let r=remotes.get(id);r.target.set(state.x,.18+Math.max(0,Math.min(2,state.y||0)),state.z);r.rot=Number.isFinite(state.r)?state.r:0;r.moving=!!state.moving;r.emote=state.emote||'';if(Number.isInteger(state.avatar)&&state.avatar!==r.g.userData.avatar){r.g.userData.loaded=false;loadAvatar(r.g,state.avatar)}},removeRemote:id=>{let r=remotes.get(id);if(r){scene.remove(r.g);remotes.delete(id)}}};
}

