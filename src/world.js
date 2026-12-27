import * as T from 'three';
const names='terrain/grass terrain/asphalt terrain/concrete terrain/dirt materials/brick materials/concrete_wall materials/rusty_metal materials/wood materials/metal_plate props/crate props/rock vegetation/tree1 vegetation/tree2 vegetation/bush vegetation/grass_patch structures/fence drone/battery drone/camera decals/graffiti decals/warning decals/stripes decals/arrow skyboxes/sky1 skyboxes/sky2 skyboxes/sky3 skyboxes/sky4'.split(' ');
export async function buildWorld(scene){
 const L=new T.TextureLoader(),tx={},M={},solid=[];
 await Promise.all(names.map(async n=>{const t=await L.loadAsync(`./public/assets/textures/${n}.png`);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.anisotropy=8;const k=n.split('/')[1];tx[k]=t;
  M[k]=new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.6,roughness:/metal|battery/.test(k)?.55:.92,metalness:/metal/.test(k)?.5:0,alphaTest:/vegetation|fence|drone|decals/.test(n)?.5:0,side:T.DoubleSide})}));
 const dark=new T.MeshStandardMaterial({color:0x11130f,roughness:.3,metalness:.4});
 const add=(g,m,x,y,z,p=scene)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 function box(w,h,d,x,y,z,m,hit=true){const g=new T.BoxGeometry(w,h,d),u=g.attributes.uv,S=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  for(let i=0;i<24;i++)u.setXY(i,u.getX(i)*S[i>>2][0]/2,u.getY(i)*S[i>>2][1]/2);
  if(hit)solid.push(new T.Box3(new T.Vector3(x-w/2,y-h/2,z-d/2),new T.Vector3(x+w/2,y+h/2,z+d/2)));return add(g,typeof m=='string'?M[m]:m,x,y,z)}
 const card=(k,w,h,x,y,z,r=0)=>{const o=add(new T.PlaneGeometry(w,h),M[k],x,y,z);o.rotation.y=r;return o};
 let n=7;const R=(a=1,b=0)=>b+(n=n*16807%2147483647)/2147483647*(a-b);
 const spots=[[-5,-20],[2,-46],[-70,-125],[75,-135],[-150,40],[120,60],[-40,140],[160,-40]];
 const trail=[[14,-100],[-70,-125],[-170,-130],[-150,40],[-40,140],[60,170],[120,60],[160,-40],[75,-135],[14,-100]];
 const rx=z=>-110+Math.sin(z*.025)*18,sm=(a,b,v)=>{const k=Math.max(0,Math.min(1,(v-a)/(b-a)));return k*k*(3-2*k)};
 const h=(x,z)=>{const r=Math.abs(x-rx(z));return(Math.sin(x*.031)*Math.cos(z*.027)*4+Math.sin(x*.07+z*.05)*1.2+1.5)*sm(100,150,Math.hypot(x,z+35))*sm(6,22,r)-(1-sm(3,7,r))*.8};
 const gg=new T.PlaneGeometry(500,500,166,166);gg.rotateX(-Math.PI/2);const gp=gg.attributes.position,gu=gg.attributes.uv;
 for(let i=0;i<gp.count;i++){gp.setY(i,h(gp.getX(i),gp.getZ(i)));gu.setXY(i,gu.getX(i)*160,gu.getY(i)*160)}gg.computeVertexNormals();add(gg,M.grass,0,0,0).castShadow=false;
 function ribbon(pts,w,m,lift,flat){const p=[],u=[],ix=[];let v=0,d=0;
  for(let s=1;s<pts.length;s++){const[ax,az]=pts[s-1],[bx,bz]=pts[s],l=Math.hypot(bx-ax,bz-az),k=Math.ceil(l/3),nx=-(bz-az)/l*w/2,nz=(bx-ax)/l*w/2;
   for(let i=0;i<=k;i++,v+=2){for(const e of[1,-1]){const X=ax+(bx-ax)*i/k+nx*e,Z=az+(bz-az)*i/k+nz*e;p.push(X,flat??h(X,Z)+lift,Z);u.push(e>0?0:w/3,(d+l*i/k)/3)}if(i)ix.push(v-2,v,v-1,v-1,v,v+1)}d+=l}
  const g=new T.BufferGeometry();g.setIndex(ix);g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.computeVertexNormals();add(g,m,0,0,0).castShadow=false}
 ribbon([[14,70],[14,-150]],8,M.asphalt,.05);ribbon([[-90,-34],[90,-34]],7,M.asphalt,.06);ribbon(trail,3,M.dirt,.08);ribbon([[0,-4],[0,-20],[14,-30]],4,M.dirt,.03);
 ribbon(Array.from({length:51},(_,i)=>[rx(i*10-250),i*10-250]),11,new T.MeshStandardMaterial({color:0x24474d,roughness:.12,metalness:.6}),0,-.3);
 for(let z=40;z>-100;z-=14)card('arrow',1.2,1.6,14,.09,z).rotation.x=-Math.PI/2;
 // ruang operator, jendela menghadap -z
 box(6,.1,6,0,0,0,'concrete');box(6,.2,6,0,3.2,0,'concrete_wall');box(.3,3.2,6,-3,1.6,0,'brick');box(.3,3.2,6,3,1.6,0,'concrete_wall');box(6,3.2,.3,0,1.6,3,'concrete_wall');
 box(6,.9,.3,0,.45,-3,'brick');box(6,.5,.3,0,2.95,-3,'brick');box(1.6,1.8,.3,-2.2,1.8,-3,'brick');box(1.6,1.8,.3,2.2,1.8,-3,'brick');
 box(1.3,.08,.7,-1.6,.9,-1.6,'wood');for(const x of[-2.1,-1.1])box(.08,.9,.5,x,.45,-1.6,'wood');box(.8,.8,.8,2.3,.45,1.8,'crate');card('graffiti',1.3,1.3,-2.83,1.7,0,Math.PI/2);
 for(let i=0;i<60;i++)add(new T.DodecahedronGeometry(R(.12,.02)),M.concrete_wall,R(2.8,-2.8),.08,R(2.8,-2.8));
 const wm=['brick','concrete_wall','concrete','rusty_metal','wood'];
 [[-18,-18],[32,-14],[-26,-52],[0,-66],[32,-55],[-48,-20],[52,-34],[-12,-90],[34,-92],[-42,-84],[-30,14],[32,22],[60,-72],[-64,-58],[-190,110],[190,140],[150,-170],[-60,-200],[90,-210],[-200,-40]].forEach(([x,z],i)=>{
  const w=R(16,8),d=R(13,8),H=R(15,4),m=wm[i%5],g=h(x,z);box(w,H+2,d,x,g+H/2-1,z,m);
  for(let y=2;y<H-1;y+=3)for(let a=-w/2+1.5;a<w/2-1;a+=2.6){box(1.2,1.5,.1,x+a,g+y,z+d/2+.02,dark,false);box(1.2,1.5,.1,x+a,g+y,z-d/2-.02,dark,false)}
  for(let j=0;j<5;j++)box(R(2,.5),R(2.5,.3),.4,x+R(w/2,-w/2),g+H+.4,z+(j%2?d:-d)/2.1,m);
  for(let j=0;j<14;j++){const X=x+R(w,-w)*.7,Z=z+d/2+R(3);add(new T.DodecahedronGeometry(R(.7,.15)),M.concrete_wall,X,h(X,Z)+.2,Z).rotation.set(R(3),R(3),0)}});
 for(const[x,z,m]of[[14,-22,'rusty_metal'],[24,-44,'metal_plate'],[-13,-42,'rusty_metal']]){box(6,2.6,2.4,x+4,1.3,z,m);card('warning',.8,.8,x+4,1.5,z+1.22)}
 for(let i=0;i<24;i++){const x=R(12,8)*(i%2?1:-1),z=R(-8,-30);if(i%3==0)box(1,1,1,x,.5,z,'crate');else if(i%3==1)add(new T.CylinderGeometry(.4,.4,1.2,16),M.rusty_metal,x,.6,z);else add(new T.TorusGeometry(.45,.2,8,20),dark,x,.2,z).rotation.x=1.57}
 for(let x=-60;x<60;x+=4)card('fence',4,2,x,1,30);
 for(let z=30;z>-100;z-=20){box(.25,7,.25,19,3.5,z,'wood');box(2,.15,.15,19,6.7,z,'wood',false);card('stripes',2,.8,9.6,.4,z-6,1.57)}
 const canvas=new T.MeshStandardMaterial({color:0x4a5036,roughness:1});
 spots.slice(2).forEach(([x,z],i)=>{const y=h(x,z);
  for(const[a,b]of[[-10,2],[-9,-7]])add(new T.CylinderGeometry(.05,2,1.9,4),canvas,x+a,h(x+a,z+b)+.9,z+b).rotation.y=.785;
  for(let k=0;k<4;k++){add(new T.CylinderGeometry(.07,.07,.9,6),M.wood,x+1,y+.1,z+3).rotation.set(1.57,0,k*.785);box(.8,.8,.8,x+10,h(x+10,z+k)+.4,z+k*1.1,'crate')}
  const X=x+11,Z=z-11,Y=h(X,Z);
  if(i%2)box(9,5,6,X,Y+1.6,Z,'metal_plate');
  else{for(const a of[-1,1])for(const b of[-1,1])box(.2,4.6,.2,X+a,Y+1.9,Z+b,'wood');box(2.6,.15,2.6,X,Y+4.2,Z,'wood');box(2.6,.8,.1,X,Y+4.6,Z+1.25,'wood');box(3,.12,3,X,Y+6,Z,'rusty_metal');for(const a of[-1,1])box(.1,1.8,.1,X+a*1.2,Y+5.1,Z-1.2,'wood',false)}});
 // hutan: instanced per petak 100 m
 const wind={value:0},leafs=[];
 const leaf=k=>{const m=new T.MeshLambertMaterial({map:tx[k],alphaTest:.5,side:T.DoubleSide,emissive:0xffffff,emissiveMap:tx[k],emissiveIntensity:.18});
  m.onBeforeCompile=s=>{s.uniforms.uT=wind;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=sin(uT*1.7+instanceMatrix[3].x+instanceMatrix[3].z)*.035*(position.y+.5);')};leafs.push(m);return m};
 const cross=new T.BufferGeometry(),cp=[],cu=[],cn=[],ci=[];
 for(let k=0;k<3;k++){const c=Math.cos(k*1.047)/2,s=Math.sin(k*1.047)/2,b=k*4;cp.push(-c,-.5,-s,c,-.5,s,-c,.5,-s,c,.5,s);cu.push(0,0,1,0,0,1,1,1);for(let j=0;j<4;j++)cn.push(0,1,0);ci.push(b,b+1,b+2,b+2,b+1,b+3)}
 cross.setIndex(ci);[['position',cp,3],['uv',cu,2],['normal',cn,3]].forEach(([k,a,s])=>cross.setAttribute(k,new T.Float32BufferAttribute(a,s)));
 const trunkG=new T.CylinderGeometry(.12,.24,1,7),bark=new T.MeshStandardMaterial({map:tx.wood,color:0x6e5c48,roughness:1}),rockG=new T.DodecahedronGeometry(1);
 const mats=[bark,leaf('tree2'),leaf('tree1'),leaf('bush'),leaf('grass_patch'),M.rock],geos=[trunkG,cross,cross,cross,cross,rockG],o=new T.Object3D();
 const dseg=(x,z,[ax,az],[bx,bz])=>{const dx=bx-ax,dz=bz-az,k=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)));return Math.hypot(x-ax-dx*k,z-az-dz*k)};
 const free=(x,z,m)=>Math.hypot(x,z+4)>13&&!(Math.abs(x-14)<4+m&&z<70&&z>-150)&&!(Math.abs(z+34)<4+m&&Math.abs(x)<92)&&Math.abs(x-rx(z))>6+m&&!spots.some(([a,b])=>Math.hypot(x-a,z-b)<14)&&!trail.some((p,i)=>i&&dseg(x,z,trail[i-1],p)<1.5+m)&&!solid.some(b=>x>b.min.x-m&&x<b.max.x+m&&z>b.min.z-m&&z<b.max.z+m);
 const grid=new Map(),chunks=[],key=(x,z)=>((x+260)/8|0)*100+((z+260)/8|0);
 for(let cx=-250;cx<250;cx+=100)for(let cz=-250;cz<250;cz+=100){const L=[[],[],[],[],[],[]];
  for(let x=cx+3;x<cx+100;x+=6.2)for(let z=cz+3;z<cz+100;z+=6.2){const X=x+R(2.7,-2.7),Z=z+R(2.7,-2.7);if(R()>.65+.55*Math.sin(X*.021)*Math.cos(Z*.017)||!free(X,Z,2.5))continue;
   const H=R(14,4.5),y=h(X,Z),t=[X,Z,H*.025,y+H];L[0].push([X,y+H*.3-.1,Z,H/9,H*.6,R(6)]);L[R()<.7?1:2].push([X,y+H*.66,Z,H*.62,H*.68,R(3)]);
   for(const a of[-2,2])for(const b of[-2,2]){const k=key(X+a,Z+b);(grid.get(k)??grid.set(k,[]).get(k)).push(t)}}
  const sow=(i,count,m,f)=>{for(let j=0;j<count;j++){const X=cx+R(100),Z=cz+R(100);if(free(X,Z,m))L[i].push(f(X,h(X,Z),Z))}};
  sow(3,220,1,(x,y,z)=>{const s=R(2,.6);return[x,y+s*.4,z,s,s,R(3)]});sow(4,800,.5,(x,y,z)=>{const s=R(1.3,.4);return[x,y+s*.3,z,s*1.3,s*.7,R(3)]});sow(5,28,1,(x,y,z)=>{const s=R(.9,.2);return[x,y+s*.2,z,s,s*.7,R(3)]});
  chunks.push({x:cx+50,z:cz+50,meshes:L.map((list,i)=>{const m=new T.InstancedMesh(geos[i],mats[i],list.length);list.forEach(([x,y,z,w,H,r],j)=>{o.position.set(x,y,z);o.scale.set(w,H,w);o.rotation.y=r;o.updateMatrix();m.setMatrixAt(j,o.matrix)});m.userData.n=list.length;m.receiveShadow=true;m.computeBoundingSphere();scene.add(m);return m})})}
 const hit=p=>solid.some(b=>b.distanceToPoint(p)<.22)||(grid.get(key(p.x,p.z))??[]).some(([x,z,r,top])=>{const d=Math.hypot(p.x-x,p.z-z);return p.y<top&&(d<r+.2||d<r*5&&p.y>top-r*21)});
 const drone=new T.Group(),props=[];
 for(const r of[.785,-.785])add(new T.BoxGeometry(.5,.02,.035),dark,0,0,0,drone).rotation.y=r;
 for(const x of[-.177,.177])for(const z of[-.177,.177]){add(new T.CylinderGeometry(.035,.04,.055,16),M.metal_plate,x,.03,z,drone);const p=new T.Group();p.position.set(x,.068,z);for(let i=0;i<3;i++){const a=i*2.094;add(new T.BoxGeometry(.1,.004,.022),dark,Math.cos(a)*.05,0,-Math.sin(a)*.05,p).rotation.y=a}drone.add(p);props.push(p)}
 add(new T.BoxGeometry(.11,.025,.14),M.metal_plate,0,.02,0,drone);add(new T.BoxGeometry(.08,.05,.15),dark,0,.06,.01,drone);
 const lab=(k,x,y,z,w,h)=>add(new T.PlaneGeometry(w,h),M[k],x,y,z,drone);lab('battery',0,.087,.01,.1,.14).rotation.x=-1.57;lab('camera',0,.045,-.09,.06,.06).rotation.y=Math.PI;
 // bagian drone yang terlihat dari kamera FPV
 const pov=new T.Group(),povProps=[],povSides=[],povCenter=new T.Group();pov.add(povCenter);pov.visible=false;
 const rig=(g,m,x,y,z,p)=>{const q=add(g,m,x,y,z,p);q.castShadow=q.receiveShadow=false;return q};
 const disc=new T.MeshBasicMaterial({color:0x333333,transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false});
 for(const s of[-1,1]){const g=new T.Group();g.rotation.x=.22;pov.add(g);povSides.push(g);
  rig(new T.BoxGeometry(.24,.014,.022),dark,-s*.11,-.035,.015,g).rotation.set(0,s*.35,s*.28);rig(new T.CylinderGeometry(.02,.025,.034,14),M.metal_plate,0,-.014,0,g);
  const p=new T.Group();p.position.y=.01;g.add(p);povProps.push(p);for(let i=0;i<3;i++){const a=i*2.094;rig(new T.BoxGeometry(.074,.002,.014),dark,Math.cos(a)*.037,0,-Math.sin(a)*.037,p).rotation.y=a}rig(new T.CircleGeometry(.076,28),disc,0,0,0,p).rotation.x=-1.57}
 rig(new T.BoxGeometry(.075,.026,.045),dark,0,0,0,povCenter);rig(new T.BoxGeometry(.05,.006,.03),M.metal_plate,0,.016,0,povCenter);for(const x of[-.024,.024])rig(new T.CylinderGeometry(.006,.006,.008,10),M.camera,x,.022,0,povCenter);
 const sky=add(new T.SphereGeometry(400,32,16),new T.MeshBasicMaterial({side:T.BackSide,fog:false}),0,0,0);sky.castShadow=sky.receiveShadow=false;
 const setSky=k=>{const t=tx[k];t.repeat.set(8,2);sky.material.map=t;sky.material.needsUpdate=true};
 return{solid,drone,props,setSky,sky,hit,h,spots,chunks,wind,leafs,pov,povProps,povSides,povCenter}}
