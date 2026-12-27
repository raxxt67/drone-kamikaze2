import * as T from 'three';
const U=['olive','camo','beige','black','camo2'],PA=['olive','camo','black','tan','dark'],V=['olive','tan','black'],PK=['olive','tan','camo'],HE=['olive','tan','camo','black','camo2','mixed'],GL=['black','camo','olive'],BT=['black','tan','olive'];
const FILES=['hands/neck_skin','hands/hands_skin','head/head_back','hair/hair_black','eyes/eyes_brown','pouches/pouch','balaclavas/balaclava_black','balaclavas/neck_gaiter','knee_pads/knee_pad','belts/tactical_belt',...U.flatMap(n=>[`uniforms/uniform_${n}`,`uniforms/uniform_${n}_fabric`]),...PA.map(n=>`pants/pants_${n}`),...V.map(n=>`tactical_vests/vest_${n}`),...PK.map(n=>`backpacks/backpack_${n}`),...HE.map(n=>`helmets/helmet_${n}`),...GL.map(n=>`gloves/gloves_${n}`),...BT.map(n=>`boots/boots_${n}`)];
export async function createSoldiers(scene,h,solid,spots){
 const L=new T.TextureLoader(),X={},M={};
 await Promise.all(FILES.map(async f=>{const t=await L.loadAsync(`./public/assets/characters/soldier/textures/${f}.png`);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.MirroredRepeatWrapping;X[f]=t}));
 const mat=(f,r=.9,cut=0)=>M[f]??=new T.MeshStandardMaterial({map:X[f],bumpMap:X[f],bumpScale:.5,roughness:r,alphaTest:cut,side:T.DoubleSide});
 const proj=g=>{g.computeBoundingBox();const{min:a,max:b}=g.boundingBox,p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)-a.x)/(b.x-a.x),(p.getY(i)-a.y)/(b.y-a.y));return g};
 const lathe=(a,s,from=0,len=6.2832)=>{const g=new T.LatheGeometry(a.map(([r,y])=>new T.Vector2(r,y)),18,from,len);g.scale(1,1,s);return g};
 const cap=(r,l)=>new T.CapsuleGeometry(r,l,3,10),ball=(r,p=0,pl=6.2832,t=0,tl=3.1416)=>{const g=new T.SphereGeometry(r,18,12,p,pl,t,tl);g.scale(1,1.18,1.03);return g};
 const body=[[.15,0],[.155,.12],[.178,.3],[.2,.43],[.17,.52],[.06,.57]];
 const G={front:proj(lathe(body,.66,-1.5708,3.1416)),rear:lathe(body,.66,1.5708,3.1416),vest:proj(lathe([[.17,.06],[.19,.3],[.212,.42],[.19,.51]],.76)),
  pack:proj(new T.BoxGeometry(.3,.38,.13)),pelvis:ball(.13),belt:new T.CylinderGeometry(.162,.162,.055,18,1,true).scale(1,1,.72),pouch:new T.BoxGeometry(.08,.1,.045),neck:new T.CylinderGeometry(.055,.065,.12,12),
  face:proj(ball(.11,0,3.1416)),back:proj(ball(.11,3.1416,3.1416)),eye:new T.SphereGeometry(.012,10,8),iris:new T.CircleGeometry(.0065,12),nose:cap(.011,.024),ear:new T.SphereGeometry(.022,8,6).scale(.4,1.3,.9),
  helmet:new T.SphereGeometry(.134,18,10,0,6.2832,0,1.62),rim:new T.TorusGeometry(.133,.008,6,24).rotateX(1.5708),strap:new T.TorusGeometry(.115,.006,4,20,3.1416).rotateZ(3.1416),
  low:ball(.117,0,6.2832,1.63,1.5),top:ball(.117,0,6.2832,0,1.22),nape:ball(.117,3.1416,3.1416,1.2,.45),hair:ball(.115,0,6.2832,0,1.15),
  upper:cap(.052,.22),fore:cap(.042,.2),palm:new T.BoxGeometry(.075,.08,.032),finger:cap(.0085,.045),thigh:cap(.078,.32),shin:cap(.058,.32),knee:proj(new T.BoxGeometry(.1,.13,.05)),boot:cap(.058,.12).rotateX(1.5708)};
 const white=new T.MeshStandardMaterial({color:0xd8d2cc,roughness:.3});
 const faces=[0,1,2,3,4,5].map(i=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.drawImage(X['hands/neck_skin'].image,0,0,256,256);g.fillStyle=`rgba(${i%2?'80,45,25':'255,225,200'},${.05+i*.03})`;g.fillRect(0,0,256,256);g.lineCap='round';
  const line=(col,w,a,b,x,y,e,f)=>{g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(x,y,e,f);g.stroke()};
  for(const x of[84,172]){line('#2c1d14',6+i%3,x-22,97,x,87+i,x+22,96);line('#5a3a2c',3,x-16,113,x,102,x+16,113)}
  line('#9a6650',4,120,115,113,148,128,153);line('#8a4a44',5+i%3,101,182,128,177+i*2,155,182);line('#b8776a',4,110,191,128,197,146,191);
  if(i%2){g.fillStyle='rgba(35,25,18,.35)';for(let k=0;k<900;k++){const x=60+Math.random()*136,y=165+Math.random()*80;if(Math.abs(y-186)>10)g.fillRect(x,y,2,2)}}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:t,roughness:.75})});
 const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o};
 const joint=(p,x,y,z)=>{const j=new T.Group();j.position.set(x,y,z);p.add(j);return j};
 function build(i){const root=new T.Group(),detail=[],skin=mat('hands/neck_skin',.7),cloth=mat(`uniforms/uniform_${U[i%5]}_fabric`),leg=mat(`pants/pants_${PA[(i*2)%5]}`),glove=i%5==4?mat('hands/hands_skin',.7):mat(`gloves/gloves_${GL[i%3]}`,.7),cover=i%4;
  const hips=joint(root,0,.95,0),spine=joint(hips,0,0,0);add(hips,G.pelvis,leg).scale.set(1.15,.65,.8);
  add(spine,G.front,mat(`uniforms/uniform_${U[i%5]}`));add(spine,G.rear,cloth);add(spine,G.vest,mat(`tactical_vests/vest_${V[i%3]}`,.85,.5));add(hips,G.belt,mat('belts/tactical_belt',.6),0,.04,0);
  if(i%3!=1)add(spine,G.pack,mat(`backpacks/backpack_${PK[i%3]}`,.9,.5),0,.3,-.21);
  for(const x of[-.09,0,.09])detail.push(add(spine,G.pouch,mat('pouches/pouch'),x,.14,.165));
  const neck=joint(spine,0,.55,0);add(neck,G.neck,cover==2?mat('balaclavas/neck_gaiter'):skin,0,.04,0);const head=joint(neck,0,.16,0);
  add(head,G.face,faces[i%6]);add(head,G.back,mat('head/head_back'));
  for(const s of[-1,1]){detail.push(add(head,G.eye,white,s*.038,.015,.096),add(head,G.iris,mat('eyes/eyes_brown',.3,.5),s*.038,.015,.1085),add(head,G.ear,skin,s*.11,0,0))}
  add(head,G.nose,skin,0,-.012,.11).rotation.x=-.3;
  if(cover==1){const b=mat('balaclavas/balaclava_black');add(head,G.low,b);add(head,G.top,b);add(head,G.nape,b)}
  if(cover==2)add(head,G.low,mat('balaclavas/neck_gaiter'));
  if(i%7==3)add(head,G.hair,mat('hair/hair_black'),0,.006,-.006).rotation.x=-.3;
  else{const m=mat(`helmets/helmet_${HE[i%6]}`,.65);add(head,G.helmet,m,0,.05,-.006);add(head,G.rim,m,0,.044,-.006);add(head,G.strap,mat('gloves/gloves_black'),0,.015,.025)}
  const arms=[],legs=[];
  for(const s of[-1,1]){const a=joint(spine,s*.23,.47,0),e=joint(a,0,-.29,0),w=joint(e,0,-.27,0);add(a,G.upper,cloth,0,-.13,0);add(e,G.fore,cloth,0,-.12,0);add(w,G.palm,glove,0,-.035,0);
   for(let f=0;f<4;f++)detail.push(add(w,G.finger,glove,(f-1.5)*.019,-.1,0));detail.push(add(w,G.finger,glove,-s*.048,-.045,.012));arms.push([a,e,s]);
   const t=joint(hips,s*.095,-.04,0),k=joint(t,0,-.44,0);add(t,G.thigh,leg,0,-.21,0);add(k,G.shin,leg,0,-.2,0);detail.push(add(k,G.knee,mat('knee_pads/knee_pad',.8,.5),0,-.03,.065));add(k,G.boot,mat(`boots/boots_${BT[i%3]}`,.65),0,-.42,.04);legs.push([t,k,s])}
  scene.add(root);return{root,hips,spine,neck,arms,legs,detail}}
 const blocked=(x,z)=>solid.some(b=>b.max.y>1&&b.min.y<1.5&&x>b.min.x-.3&&x<b.max.x+.3&&z>b.min.z-.3&&z<b.max.z+.3);
 const S=Array.from({length:32},(_,i)=>{const c=i%8,m=i>>3,[cx,cz]=spots[c],role=(c%2?['look','patrol','sit','sit']:['guard','patrol','talk','talk'])[m];
  const home=[[cx,cz+5],[cx-7,cz-7],[cx-.7,cz-2],[cx+.7,cz-2]][m],n=build(i);n.root.position.set(home[0],h(...home),home[1]);
  return Object.assign(n,{i,role,home,way:[[cx-7,cz-7],[cx+7,cz-7],[cx+7,cz+7],[cx-7,cz+7]],w:0,alert:0,caller:false,cov:null,on:true,near:true,yaw:m==2?1.57:m==3?-1.57:i*1.7,step:0})});
 let radioAt=0,alarmAt=0;
 const update=(dt,t,eye,drone,sfx)=>{const k=Math.min(1,dt*9);let count=0;const set=(j,x,y=0,z=0)=>{j.rotation.x+=(x-j.rotation.x)*k;j.rotation.y+=(y-j.rotation.y)*k;j.rotation.z+=(z-j.rotation.z)*k};
  for(const n of S){const r=n.root,p=r.position,far=p.distanceTo(eye);r.visible=n.on&&far<110;if(!n.on)continue;
   const dd=drone?p.distanceTo(drone):999;
   if(drone){const a=Math.atan2(drone.x-p.x,drone.z-p.z);if(dd<16||(dd<45&&Math.cos(a-r.rotation.y)>.4)){if(n.alert<=0&&t>radioAt){radioAt=t+7;n.caller=true;sfx('radio');for(const o of S)if(o.on&&o.root.position.distanceTo(p)<30)o.alert=Math.max(o.alert,5)}n.alert=6}}
   if(n.alert>0){n.alert-=dt;count++}else{n.caller=false;n.cov=null}
   let mode=n.role;if(n.alert>0){mode=dd<11?'cover':n.cov?'cover':n.caller?'radio':'watch'}
   let goal=null,speed=0;
   if(mode=='cover'){if(!n.cov){const ax=p.x-(drone?drone.x:p.x-1),az=p.z-(drone?drone.z:p.z),l=Math.hypot(ax,az)||1;const b=solid.find(b=>b.max.y>2&&Math.hypot((b.min.x+b.max.x)/2-p.x,(b.min.z+b.max.z)/2-p.z)<20);
      n.cov=b?[(b.min.x+b.max.x)/2+ax/l*((b.max.x-b.min.x)/2+1),(b.min.z+b.max.z)/2+az/l*((b.max.z-b.min.z)/2+1)]:[p.x+ax/l*8,p.z+az/l*8];if(t>alarmAt){alarmAt=t+9;sfx('alarm')}}goal=n.cov}
   else if(mode=='patrol')goal=n.way[n.w];else if(n.alert<=0&&Math.hypot(n.home[0]-p.x,n.home[1]-p.z)>.5)goal=n.home;
   let yaw=n.yaw+(mode=='look'?Math.sin(t*.25+n.i)*1.3:0);
   if(goal){const dx=goal[0]-p.x,dz=goal[1]-p.z,l=Math.hypot(dx,dz);if(l>.4){speed=mode=='cover'?3.2:1.1;yaw=Math.atan2(dx,dz);const x=p.x+dx/l*speed*dt,z=p.z+dz/l*speed*dt;if(!blocked(x,z))p.set(x,h(x,z),z);else{speed=0;if(mode=='patrol')n.w=(n.w+1)%4}}else if(mode=='patrol')n.w=(n.w+1)%4}
   if(!speed&&n.alert>0&&drone)yaw=Math.atan2(drone.x-p.x,drone.z-p.z);
   r.rotation.y+=Math.atan2(Math.sin(yaw-r.rotation.y),Math.cos(yaw-r.rotation.y))*Math.min(1,dt*6);
   const near=far<22;if(near!=n.near){n.near=near;for(const o of n.detail)o.visible=near}
   if(far>75)continue;
   const q=t+n.i*1.37,c=q*(speed>2?11:6),sit=mode=='sit'&&!speed,duck=mode=='cover'&&!speed;
   n.hips.position.y+=((sit?.5:duck?.55:.95+(speed?Math.abs(Math.cos(c))*.03:0))-n.hips.position.y)*k;
   set(n.spine,duck?.5:speed?.07:Math.sin(q*1.6)*.02,speed?0:Math.sin(q*.37)*.12);
   set(n.neck,mode=='watch'&&drone?-Math.min(.8,Math.atan2(drone.y-p.y-1.6,dd)):mode=='talk'?Math.sin(q*2.3)*.08:sit?.12:0,n.alert>0||speed?0:Math.sin(q*.6)*.55);
   n.legs.forEach(([th,kn,s])=>{const ph=c+(s>0?3.1416:0);set(th,speed?Math.sin(ph)*(speed>2?.8:.45):sit?-1.5:duck?(s>0?-1.4:-.6):0,0,s*.03);set(kn,speed?Math.max(0,-Math.cos(ph))*1.1:sit?1.5:duck?(s>0?2.1:1.9):.03)});
   n.arms.forEach(([a,e,s])=>{let x=speed?-Math.sin(c+(s>0?3.1416:0))*.4:sit?-.45:0,el=speed?-.35:sit?-.8:-.18,z=s*.09;
    if(duck){x=-2.3;el=-1.7}else if(s<0&&!speed){if(mode=='radio'){x=-.55;el=-2.35}else if(mode=='watch'&&n.i%3==0){x=-1.9;el=-.1}else if(mode=='talk'){x=-.25-Math.max(0,Math.sin(q*1.1))*.55;el=-.9-Math.sin(q*3.1)*.3}}
    set(a,x,0,z);set(e,el)});
   if(speed&&far<15){const f=c/3.1416|0;if(f!=n.step){n.step=f;sfx('step')}}}
  return count};
 return{update,count:v=>S.forEach((n,i)=>n.on=i<v)}}
