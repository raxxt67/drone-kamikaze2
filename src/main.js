import * as T from 'three';
import {save,store} from './save.js';import {initAudio,motor,beep,burst} from './audio.js';import {buildWorld} from './world.js';import {createSoldiers} from './npc.js';
const $=id=>document.getElementById(id),V=(x,y,z)=>new T.Vector3(x,y,z);
const ren=new T.WebGLRenderer({antialias:true});document.body.prepend(ren.domElement);ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;
const scene=new T.Scene();scene.fog=new T.FogExp2(0xa9aa9f,.01);const cam=new T.PerspectiveCamera(70,1,.05,900);cam.rotation.order='YXZ';scene.add(cam);
const hemi=new T.HemisphereLight(0xcfdcef,0x5a5040,1.5);scene.add(hemi);const sun=new T.DirectionalLight(0xffe2b8,2.6);sun.position.set(40,60,25);Object.assign(sun.shadow.camera,{left:-45,right:45,top:45,bottom:-45,far:260});sun.shadow.bias=-.001;scene.add(sun);
const lamp=new T.PointLight(0xffc27a,6,9);lamp.position.set(0,2.6,.5);scene.add(lamp);
const dg=new T.BufferGeometry();dg.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:4500},(_,i)=>(Math.random()-.5)*(i%3==1?3:6)+(i%3==1?1.6:0)),3));
const dust=new T.Points(dg,new T.PointsMaterial({size:.008,color:0xffe8c0,transparent:true,opacity:.6}));scene.add(dust);
let W;try{W=await buildWorld(scene)}catch(e){document.body.textContent='Could not load textures or the 3D library. Serve the folder over http and check your connection.';throw e}
const d=W.drone,N=await createSoldiers(scene,W.h,W.solid,W.spots);cam.add(W.pov);scene.add(sun.target);let view=1;
function apply(){const Q={LOW:[.6,0,200,.35,10,.6],MEDIUM:[1,1024,600,.6,16,.8],HIGH:[1.5,2048,1000,.85,24,1],ULTRA:[2,4096,1500,1,32,1.2]},q=Q[save.quality]||Q.ULTRA;view=q[5];N.count(q[4]);for(const c of W.chunks)for(const m of c.meshes.slice(3))m.count=m.userData.n*q[3]|0;
 ren.setPixelRatio(Math.min(devicePixelRatio,q[0]));ren.setSize(innerWidth,innerHeight);ren.shadowMap.enabled=!!q[1];sun.shadow.mapSize.setScalar(q[1]||512);sun.shadow.map?.dispose();sun.shadow.map=null;dg.setDrawRange(0,q[2]);
 scene.traverse(o=>{if(o.material)o.material.needsUpdate=true});cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();W.setSky(save.sky)}
addEventListener('resize',apply);apply();
let paused=false,dmg=0,wob=0,spin=0,thrNow=0,clock=0,why='',alerted=0,state='menu',t=0,yaw=0,pitch=0,batt=100,flight=0,earned=0;const pos=V(0,1.7,-4.6),vel=V(0,0,0),keys={},sticks={};
function ui(){$('menu').hidden=state!='menu';$('panel').hidden=true;$('hud').hidden=$('jl').hidden=$('jr').hidden=state!='fly';$('back').hidden=state=='menu'||state=='intro';$('ns').hidden=state!='lost';
 const label={intro:'Skip intro',room:'Prepare drone',prep:'Activate drone'}[state];$('act').hidden=!label;$('act').textContent=label||'';if(paused)pauseMenu()}
function go(s){state=s;t=0;dmg=wob=0;if(s=='room'){scene.add(d);d.position.set(-1.6,1,-1.6);d.rotation.set(0,0,0);yaw=0;pitch=-.1}ui()}
const fade=f=>{$('fade').style.opacity=1;setTimeout(()=>{f();$('fade').style.opacity=0},550)};
const full=()=>document.documentElement.requestFullscreen?.().then(()=>screen.orientation.lock?.('landscape')).catch(()=>{});
$('play').onclick=()=>{initAudio();full();go(save.intro?'room':'intro')};
$('act').onclick=()=>{initAudio();full();if(state=='intro'){save.intro=true;store();go('room')}else if(state=='room'){cam.add(d);d.position.set(0,-.8,-.7);go('prep')}
 else if(state=='prep'){$('act').hidden=true;[880,1175,1568,2093].forEach((f,i)=>beep(f,i*.15));state='arm';t=0;setTimeout(()=>{if(state=='arm')fade(()=>{if(state!='arm')return;scene.add(d);pos.set(0,1.7,-4.6);vel.set(0,0,0);yaw=0;batt=100;flight=earned=0;go('fly')})},1300)}};
function pauseMenu(){show('<h1>Jeda</h1><button id="ps">Settings</button><button id="pm">Menu utama</button>');$('act').hidden=true;$('x').textContent='Lanjutkan';$('x').onclick=()=>{paused=false;ui()};$('ps').onclick=$('set').onclick;$('pm').onclick=()=>{paused=false;store();go('menu')}}
$('back').onclick=()=>{paused=true;motor(false);store();pauseMenu()};
document.onvisibilitychange=()=>{if(document.hidden&&state=='fly')$('back').onclick()};
$('exit').onclick=()=>{store();document.exitFullscreen?.().catch(()=>{});show('<h1>Saved</h1><p>You can close this tab now.</p>')};
function show(html){$('menu').hidden=true;const p=$('panel');p.hidden=false;p.innerHTML=html+'<button id="x">Back</button>';$('x').onclick=ui}
$('set').onclick=()=>{const R={master:[0,1,.05,'Master volume'],effects:[0,1,.05,'Effects volume'],ambience:[0,1,.05,'Ambience volume'],sens:[.3,2.5,.1,'Look and stick sensitivity'],fov:[70,130,5,'Drone field of view'],tilt:[0,45,5,'Camera angle'],shake:[0,2,.25,'Camera shake']};
 const sel=(k,a)=>`<select data-k="${k}">${a.map(v=>`<option ${save[k]==v?'selected':''}>${v}</option>`).join('')}</select>`;
 show('<h1>Settings</h1><label>Graphics'+sel('quality',['LOW','MEDIUM','HIGH','ULTRA'])+'</label><label>Waktu'+sel('time',['Siklus','Pagi','Siang','Senja','Malam'])+'</label><label>Sky'+sel('sky',['sky1','sky2','sky3','sky4'])+'</label>'+Object.entries(R).map(([k,[a,b,s,n]])=>`<label>${n}<input type="range" data-k="${k}" min="${a}" max="${b}" step="${s}" value="${save[k]}"></label>`).join('')+'<button id="replay">Replay intro</button>');
 $('panel').querySelectorAll('[data-k]').forEach(e=>e.onchange=()=>{save[e.dataset.k]=e.type=='range'?+e.value:e.value;store();apply();motor(false)});$('replay').onclick=()=>{paused=false;initAudio();go('intro')}};
const UP={motor:['Motors','Higher top speed'],battery:['Battery','Longer flights'],stability:['Flight controller','Quicker, steadier stops'],signal:['Receiver','Longer range'],frame:['Frame','Survives harder hits']};
function shop(){show(`<h1>Upgrades</h1><p>Credits: ${Math.floor(save.money)}</p>`+Object.entries(UP).map(([k,[n,desc]])=>{const l=save.up[k];return`<button data-u="${k}">${n}, level ${l}/3<br><small>${desc}. ${l<3?'Cost '+(l+1)*200:'Fully upgraded'}</small></button>`}).join(''));
 $('panel').querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{const k=b.dataset.u,l=save.up[k],c=(l+1)*200;if(l<3&&save.money>=c){save.money-=c;save.up[k]++;store();beep(1500);shop()}else beep(200)})}
$('up').onclick=shop;
onkeydown=e=>{keys[e.code]=true;if((e.code=='Escape'||e.code=='KeyP')&&state!='menu'&&state!='intro'){if(paused){paused=false;ui()}else $('back').onclick()}};onkeyup=e=>keys[e.code]=false;onblur=()=>{for(const k in keys)keys[k]=false};
const cv=ren.domElement;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);sticks[e.pointerId]={left:e.clientX<innerWidth/2,x0:e.clientX,y0:e.clientY,px:e.clientX,py:e.clientY,x:0,y:0}};
cv.onpointermove=e=>{const s=sticks[e.pointerId];if(!s)return;const c=v=>Math.max(-1,Math.min(1,v/70*save.sens));
 if(state=='room'||state=='prep'){yaw-=(e.clientX-s.px)*.004*save.sens;pitch=Math.max(-1.2,Math.min(1.2,pitch-(e.clientY-s.py)*.004*save.sens))}s.px=e.clientX;s.py=e.clientY;s.x=c(e.clientX-s.x0);s.y=c(e.clientY-s.y0)};
cv.onpointerup=cv.onpointercancel=e=>delete sticks[e.pointerId];
function lost(why,hit){const near=Math.max(.15,1-pos.length()/150);state='lost';t=0;motor(false);if(hit)burst(near,700,1.4);burst(.3,6000,.8);store();ui();$('ns').querySelector('b').innerHTML='NO SIGNAL<br><small>'+why+'</small>'}
function fail(w){if(state!='fly')return;why=w;state='fall';t=0;motor(false);beep(880,0,.2);beep(440,.25,.2);beep(880,.5,.2);$('hud').textContent='PERINGATAN: '+w}
const DAY=new T.Color(0xa9aa9f),NIGHT=new T.Color(0x0b1020),sfx=k=>{if(k=='step')burst(.06,350,.07);else if(k=='radio'){beep(900,0,.05);burst(.12,2600,.4);beep(700,.45,.05)}else{beep(660,0,.2);beep(520,.25,.2)}};
const path=new T.CatmullRomCurve3([V(60,35,40),V(25,16,-20),V(-8,9,-30),V(4,3,-14),V(0,1.9,-4),V(0,1.7,.8)]);
const nx=$('ns').querySelector('canvas').getContext('2d');let last=performance.now();
const axis=(a,b)=>(keys[a]?1:0)-(keys[b]?1:0);
ren.setAnimationLoop(now=>{const dt=Math.max(0,Math.min((now-last)/1000,.04));last=now;if(paused)return ren.render(scene,cam);t+=dt;
 let fov=70;
 if(state=='menu'){if(d.parent!=scene)scene.add(d);d.position.set(.4,1.4,-1);d.rotation.y=t*.3;cam.position.set(Math.sin(t*.15)*.4,1.7,1.3);cam.lookAt(-.3,1.35,-2)}
 else if(state=='intro'){const k=Math.max(0,Math.min(t/12,1)),a=Math.max(0,Math.min(1,(t-12)/2));cam.position.copy(path.getPointAt(k));cam.lookAt(0,1.7,6);if(a)cam.rotation.set(0,Math.PI*(1-a*a*(3-2*a)),0);if(Math.random()<dt*.3)burst(.25,120,2);if(a==1){save.intro=true;store();go('room')}}
 else if(state=='room'||state=='prep'||state=='arm'){cam.position.set(0,1.65+Math.sin(now/700)*.008,.8);cam.rotation.set(pitch,yaw,0);
  if(state!='room'){d.position.y+=(-.22-d.position.y)*dt*3;d.rotation.set(.5,Math.sin(t)*.8,0);if(state=='arm'){W.props.forEach(p=>p.rotation.y+=dt*40);motor(true,.05,0)}}}
 else if(state=='fly'){const s={lx:axis('KeyD','KeyA'),ly:axis('KeyW','KeyS'),rx:axis('ArrowRight','ArrowLeft'),ry:axis('ArrowUp','ArrowDown')};
  for(const k of Object.values(sticks))if(k.left){s.lx=k.x;s.ly=-k.y}else{s.rx=k.x;s.ry=-k.y}
  for(const[id,x,y]of[['jl',s.lx,s.ly],['jr',s.rx,s.ry]])$(id).firstChild.style.transform=`translate(${x*30}px,${-y*30}px)`;
  const U=save.up,max=14+U.motor*4;yaw-=s.lx*2.4*dt;
  const f=V(-Math.sin(yaw),0,-Math.cos(yaw)),r=V(-f.z,0,f.x);vel.addScaledVector(f,s.ry*max*1.1*dt).addScaledVector(r,s.rx*max*.9*dt);
  const drag=Math.exp(-(1+U.stability*.2)*dt);vel.x*=drag;vel.z*=drag;vel.y+=(s.ly*7-vel.y)*Math.min(1,dt*3);pos.addScaledVector(vel,dt);flight+=dt;
  const thr=Math.min(1,.35+Math.abs(s.ly)*.4+Math.hypot(s.rx,s.ry)*.35),speed=vel.length(),dist=pos.length();
  batt-=dt*(.35+thr*.5)/(1+U.battery*.35);const range=280+U.signal*60,sig=Math.max(0,100*(1-dist/range));
  earned+=speed*dt/5;save.money+=speed*dt/5;motor(true,thr,speed);thrNow=thr;
  const hit=W.hit(pos),gy=W.h(pos.x,pos.z),ground=pos.y<gy+.15,hard=5+U.frame*2;wob=Math.max(0,wob-dt);
  if((hit||ground)&&speed>hard)fail('Drone menabrak');
  else if(hit){pos.addScaledVector(vel,-dt);vel.multiplyScalar(-.3);burst(.15,2000,.15);if(speed>2.5){wob=1.5;if(++dmg>3)fail('Gangguan teknis')}}
  else if(ground){pos.y=gy+.15;vel.y=Math.max(0,vel.y);vel.x*=.9;vel.z*=.9}
  if(batt<=0)fail('Baterai habis');if(state=='fly'&&(sig<=0||pos.y>gy+90))lost('Sinyal terputus',false);
  const sh=save.shake*.0015*(1+thr*2);cam.position.copy(pos);cam.rotation.set(save.tilt*Math.PI/180-s.ry*.25+(Math.random()-.5)*sh,yaw,-s.rx*.4+(Math.random()-.5)*sh+Math.sin(t*23)*wob*.12);
  d.position.copy(pos);d.position.y=-50;fov=save.fov+speed*.3;
  $('hud').textContent=`● REC ${String(flight/60|0).padStart(2,'0')}:${String(flight%60|0).padStart(2,'0')}   BAT ${batt|0}%   SIG ${sig|0}%\nALT ${(pos.y-gy).toFixed(1)} m\nSPD ${(speed*3.6)|0} km/h\nDIST ${dist|0} m\nHDG ${(((-yaw*180/Math.PI)%360+360)%360)|0}°\nCREDITS +${earned|0}\n${alerted?'TERDETEKSI':wob?'TIDAK STABIL':'NORMAL'}`}
 else if(state=='fall'){const gy=W.h(pos.x,pos.z);vel.y-=9.8*dt;pos.addScaledVector(vel,dt);if(pos.y<gy+.15){pos.y=gy+.15;vel.set(0,0,0)}else{cam.rotation.z+=dt*5;cam.rotation.x-=dt*.8}cam.position.copy(pos);fov=save.fov;if(t>1.7)lost(why,true)}
 else if(state=='lost'){const im=nx.createImageData(160,90),a=Math.max(0,255-t*110);for(let i=0;i<im.data.length;i+=4){im.data[i]=im.data[i+1]=im.data[i+2]=Math.random()*a;im.data[i+3]=255}nx.putImageData(im,0,0);
  if(t>3){state='goggles';$('fade').style.opacity=1;setTimeout(()=>{$('fade').style.opacity=0;if(state!='goggles')return;go('room');beep(500)},600)}}
 const flying=state=='fly'||state=='fall',c=cam.position;W.pov.visible=flying;
 if(flying){spin=state=='fly'?25+thrNow*60:spin*Math.exp(-dt*3);W.povProps.forEach((p,i)=>p.rotation.y+=(i?spin:-spin)*dt);const v=Math.tan(cam.fov*Math.PI/360)*.22;W.povSides.forEach((g,i)=>g.position.set((i?1:-1)*v*cam.aspect*.84,-v*.6,-.22));W.povCenter.position.set(0,-v*.91,-.22)}
 clock+=dt;const tod={Pagi:.07,Siang:.25,Senja:.46,Malam:.75}[save.time]??(clock/480+.12)%1,el=Math.sin(tod*6.283),day=Math.max(0,Math.min(1,el*2.5+.3));
 sun.intensity=.25+2.4*Math.max(0,el);sun.color.setHSL(el>0?.09:.61,.7,el>0?.6+.25*el:.6);hemi.intensity=.3+1.2*day;scene.fog.color.copy(NIGHT).lerp(DAY,day);
 sun.position.set(c.x+Math.cos(tod*6.283)*60,c.y+15+Math.abs(el)*60,c.z+30);sun.target.position.copy(c);
 W.sky.position.copy(c);W.sky.material.color.setScalar(.05+.95*day);W.leafs.forEach(m=>m.emissiveIntensity=.02+.16*day);W.wind.value=now/1000;
 const indoor=Math.abs(c.x)<3&&Math.abs(c.z)<3&&c.y<3.2;ren.toneMappingExposure+=((indoor?1.5:1.5-.5*day)-ren.toneMappingExposure)*Math.min(1,dt*1.5);
 for(const k of W.chunks){const far=Math.hypot(c.x-k.x,c.z-k.z)-70,[tr,c1,c2,bu,gr,ro]=k.meshes;gr.visible=far<45*view;bu.visible=ro.visible=far<100*view;tr.visible=far<140*view;tr.castShadow=c1.castShadow=c2.castShadow=far<20;c1.visible=c2.visible=far<220*view}
 alerted=N.update(dt,now/1000,c,state=='fly'?pos:null,sfx);
 if(day>.7&&Math.random()<dt*.12){beep(3100+Math.random()*900,0,.05);beep(3600,.09,.04)}
 if(cam.fov!=fov){cam.fov=fov;cam.updateProjectionMatrix()}
 dust.rotation.y=Math.sin(now/9000)*.05;ren.render(scene,cam)});
addEventListener('pointerdown',initAudio);if(save.intro)ui();else go('intro');
