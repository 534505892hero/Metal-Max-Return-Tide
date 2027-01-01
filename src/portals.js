// Gates are independent of cameras, input device and interaction targets.
const isMine=(n=s.area)=>n>=137&&n<155||n>=230
function buildCaves(){
 for(const [key,raw] of Object.entries(CAVES)){
  const id=Number(key),{w,h}=raw,points=[],scene=new T.Scene(),north=id>=140
  let a=lands[id]={room:id,name:raw.name,raw,points,scene,box:[0,w-1,0,h-1],blockers:[],obstacles:[]}
  scene.background=new T.Color(0x191815)
  scene.add(new T.HemisphereLight(0xfff1da,0x776458,1.55))
  const sun=new T.DirectionalLight(north?0xd4f2ff:0xffcb90,2.2)
  sun.position.set(4,10,6);scene.add(sun)
  const map=txt[north?'dirt_path':'cracked_earth'].clone()
  map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(w/5,h/5);map.needsUpdate=true
  node(scene,new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map,color:north?0x726b6c:0x976d54}),(w-1)/2,-.035,(h-1)/2).rotation.x=-PI/2
  if(id===139){
   const cells=Array.from(raw.solid)
   for(let x=20;x<=22;x++)for(let z=15;z<20;z++)cells[x+z*w]='0'
   raw.solid=cells.join('')
  }
  let wall=new T.InstancedMesh(geometry('rock_big'),material('rock_big'),w*h),count=0
  let bounds=wall.geometry.boundingBox.getSize(new V())
  for(let z=0;z<h;z++)for(let x=0;x<w;x++){
   if(raw.solid[x+w*z]==='0')continue
   dummy.position.set(x,-.23,z);dummy.rotation.set(0,rand()*PI,0);dummy.scale.set(1.58/bounds.x,(.83+rand()*.54)/bounds.y,1.65/bounds.z);dummy.updateMatrix()
   wall.setMatrixAt(count++,dummy.matrix)
  }
  wall.count=count;a.rockWall23=wall;scene.add(wall)
  let ds=raw.doors.slice()
  if(id===137)ds.push({x:12,y:1,dest:0})
  if(id===143)ds.push({x:9,y:16,dest:142,dx:9,dy:16})
  for(let d of ds){
   const p=point('pass'+points.length,!d.dest?'返回荒野':d.dest>id?'下层 ↓':'上层 ↑',d.x,d.y,1.16)
   p.to=d.dest||1;p.landing=d.dest?[d.dx,d.dy]:north?[89,224]:[99,244];points.push(p)
   if(!d.dest)chevron(scene,p.x,.62,p.z)
   if(d.dest)continue
   const light=new T.PointLight(0xffaa51,5,3.8);light.position.set(p.x,1.65,p.z);scene.add(light)
  }
  if(id===139||id===143){
   const j=R.jobs[+north],p=point('boss',j.title,...(north?[2,18]:[42,4]),1.45)
   p.job=j.id;points.push(p)
  }
 }
}
function linkGates(){
 for(let a of lands.filter(Boolean)){
  a.gates=[]
  const link=(id,to,x,z,rx=.57,rz=.57)=>{
   const p=a.points.find(p=>p.id===id)
   Object.assign(p,{to,landing:[x,z],rx,rz});a.gates.push(p)
  }
  if(a===lands[0]){
   for(let [id,r] of Object.entries(roomDoors))link(id,r,...(id==='side'?[13.6,6.35]:roomSpec[r][1]),.81,.65)
   link('out',1,91,232.5,.96,.45)
  }else if(a.field){
   link('back',0,12.15,12.53,.91,.78)
   link('south',137,12,2,.83,.8);link('north',140,35,14,.83,.8)
   for(let p of a.points.slice(3))link(p.id,p.to,...p.landing,.74,.74)
  }else if(a.room>=12){
   for(let p of a.points)if(p.to)link(p.id,p.to,...p.landing)
  }else{
   let n=a.room
   if(n===2){link('up',3,1,9);link('bay',4,11,11,1.06,.57);link('sideExit',0,11.15,10)}
   if(n===5)link('up',6,10,6)
   if(n===3)link('leave',2,3.1,10)
   else if(n===4)link('leave',2,13.5,6.35)
   else if(n===6)link('leave',5,11,7)
   else{
    let t=lands[0].points.find(q=>roomDoors[q.id]===n)
    link('leave',0,t.x,t.z+1.05,.7,.6)
   }
  }
 }
}
const mayDrive=n=>n>=240?!district15[n]?.foot:n<3||[4,12,17,22,25,30,32,37,38,39,116,119,120,219,221].includes(n)||n>=137&&n<155||n>=230
let gateLock=null
function inGate(p,x,z,margin=0){
 return Journey.inside(p,x,z,margin)
}
function crossPortal(){
 if(gateLock&&inGate(gateLock,s.x,s.z,s.area===1?.32:.11))return false
 const contact=Journey.contact(env.gates,gateLock,s,p=>p.to<230||p.to>232||s.chapter>=p.to-219)
 gateLock=contact.lock
 if(contact.denied){toast('前方闸门尚未接通，先完成沿线主线');return true}
 if(contact.gate){
  if(contact.gate.lock15&&!contact.gate.lock15()){gateLock=contact.gate;toast(contact.gate.hint15);return true}
  if(contact.gate.id==='freight'&&!s.flags.factory_claimed){gateLock=contact.gate;toast('领取吉普后开放车辆升降台');return true}
  if(contact.gate.onFoot&&driving5())return false
  const p=contact.gate;fx4('door',.48)
  if(p.ferry17){crossing17(p);return true}
  if(doorRoute7(s.area,p)){through7(p,()=>transfer7(p));return true}
  return transfer7(p)
 }
 return false
}
function transfer7(p){
  if(mayDrive(s.area)&&!mayDrive(p.to)){
   s.outside=s.area
   for(let u of s.team)if(u.ride){u.ride=false;u.waiting=true}
  }else if(!mayDrive(s.area)&&mayDrive(p.to)){
   for(let u of s.team)if(u.waiting){
    u.ride=!disabled(u)&&(u.sp>0||!u.requiresArmor)&&!!u.hp;u.waiting=false
    if(!u.ride)u.park={area:p.to,x:p.landing[0],z:p.landing[1],dir:heading}
   }
   if(s.tow&&!s.team[s.tow.driver].ride){fleet()[s.tow.car].park={area:p.to,x:p.landing[0],z:p.landing[1],dir:heading};delete s.tow}
  }
  const held=keys,dir=heading
  const origin=s.area
  enter(p.to,...p.landing)
  const arrival=env.gates.find(g=>g.to===origin&&inGate(g,s.x,s.z,.38))
  if(arrival)gateLock=arrival
  if(!door7)meetCliff()
  if(p.id==='back'||p.id==='out'){keys=held;heading=dir}
  return true
}

// Field gates use the walkable grid, including woods beside the paved road.
// Their latches are independent. A parked or towed Mosquito still counts.
const northOpen21=()=>!!(s.flags.fox_claimed&&s.flags.lookout_open)
const batteryDown21=()=>!!(s.flags.batteryDown21||s.chapter>=4)
const farBank21=[258,244,259,245,247,248,249,251,260,262,261,253,254,264,304,305]
function migratePass21(d){
 const f=d.flags
 if(f.passVersion21)return
 // Respect progress already made in older editions. Previously visited
 // crossings are grandfathered without completing any encounter or quest.
 if(d.chapter>=4)f.batteryDown21=true
 f.lookout_open=!!(f.fox_claimed&&(f.lookout_open||f.batteryDown21||d.visit.some(n=>[12,17,116,144].includes(n))))
 const known=farBank21.filter(n=>d.visit.includes(n)||d.area===n)
 if(known.length&&!(f.bridge16&&f.ferry16))f.knownBank21=known
 if(d.area===113&&inGate(lands[113].gates.find(p=>p.to===1),d.x,d.z,.12)){
  d.x=4;d.z=8
 }
 f.passVersion21=1
}
function roadLatch21(x,z){
 if(s.area!==1)return 0
 const u=round(x),v=round(z)
 if(v===200&&u>=85&&u<=87&&!northOpen21())return 1
 if(u===92&&v>=202&&v<=206&&!northOpen21())return 2
 if(u===117&&v===169&&!batteryDown21())return 3
 return 0
}
function sealedRoad21(x,z){
 // An older save can be beyond a closed pass. Permit withdrawal towards
 // Lado, but never forward progress on the restricted square.
 switch(roadLatch21(x,z)){
  case 1:return !(s.z<200.5&&z>s.z&&z-s.z<.2)
  case 2:return !(s.x>=91.5&&x<s.x&&s.x-x<.2)
  case 3:return !(s.x<117.5&&x>s.x&&x-s.x<.2)
 }
 return false
}
let lastRoadHint21=-Infinity
function passHint21(dx,dz){
 if(s.area!==1)return false
 const id=roadLatch21(s.x+dx*.14,s.z+dz*.14)
 if(!id)return false
 if(performance.now()-lastRoadHint21>2350){
  lastRoadHint21=performance.now()
  toast(id===3?(current()?.id==='lookout'?'巨炮封锁桥头，驾驶战车迎战':'巨炮封锁桥头，请先去波布镇南的海边小屋'):
    s.flags.fox_claimed?'北关未放行，到巨炮观测站找关卡守卫':'北关封闭，先取得自己的战车')
 }
 return true
}
function installPass21(){
 const a=lands[1],room=lands[113]
 // The previous landing was the exit trigger itself. Stand inside the hall
 // with an unobstructed approach to the guard, including while NPCs stroll.
 const move=(p,obj,x,z)=>{
  p.x=p.lx=x;p.z=p.lz=z
  if(obj){obj.position.x=x;obj.position.z=z}
 }
 const hub=room.points.find(p=>p.id==='hub')
 const desk=room.scene.children.find(o=>o.name==='inn'&&o.position.x===hub.x&&o.position.z===hub.z)
 desk?.removeFromParent()
 move(hub,null,1,8.5)
 hub.actor=makeActor('worker',hub.x,hub.z,room,1.04)
 room.people.push(hub)
 const guest=room.points.find(p=>p.id==='113_1')
 move(guest,guest.actor,6.4,8.6)
 const watch=room.points.find(p=>p.id==='113_0')
 move(watch,watch.actor,2,9.5)
 a.gates.find(g=>g.to===140).landing=[35,12.75]
 // Only change the paired outdoor thresholds. Each offset was checked on
 // the collision mask on both sides. Cave stairs have their own landings.
 for(const [n,dx,dz] of [[113,0,1.72],[12,0,1.58],[17,0,1.58],[116,1.28,0],[119,0,1.22],[120,0,1.58],[144,-1.42,0],[149,0,1.55],[151,0,1.25],[153,0,1.25],[230,0,1.52],[233,0,1.52]]){
  const door=a.gates.find(g=>g.to===n),exit=lands[n].gates.find(g=>g.to===1)
  door.landing=[exit.x,exit.z-(n===113?4:1.25)]
  exit.landing=[door.x+dx,door.z+dz]
 }
 // The northern hub otherwise offers a shortcut around both the drawbridge
 // and the eastern ferry. The return gates always remain available.
 for(const g of lands[256].gates)if(farBank21.includes(g.to)){
  g.lock15=()=>!!(s.flags.bridge16&&s.flags.ferry16||s.flags.knownBank21?.includes(g.to))
  g.hint15='对岸道路未通。先在弗里放下升降桥，再从伊尔经汤村去东渡口。'
 }
 a.booms21=[]
 for(const [id,x,z,length,yaw] of [[1,86,200,3,PI/2],[2,92,204,5,0],[3,117,169,1,0]]){
  const boom=foundry10('signal21/'+id,part=>{
   const b=(...args)=>part('slab',...args)
   for(let i=0;i<length;i++){
    const d=i-(length-1)/2,y=landY(x+(yaw?d:0),z+(yaw?0:d))
    b(0x313833,0,y+.45,d,.154,.23,1.01)
    b(0x5c5143,0,y+.165,d,.102,.092,1.01)
    for(let j=-1;j<=1;j++)b(0xe4aa38,0,y+.45,d+j*.325,.16,.211,.156,.35)
    for(const j of i===length-1?[-.47,.47]:[-.47]){
     b(0x493f39,0,y+.322,d+j,.19,1.03,.17)
     b(0x232d32,0,y+.85,d+j,.22,.089,.19)
     b(0xff412a,0,y+.94,d+j,.145,.13,.12,0,0,0,true)
    }
   }
  })
  boom.position.set(x,0,z);boom.rotation.y=yaw;a.scene.add(boom);a.booms21.push(boom)
 }
}
function syncPass21(){
 s.flags.passVersion21=1
 if(s.area===1&&env.booms21)env.booms21.forEach((g,i)=>g.visible=!(i===2?batteryDown21():northOpen21()))
}
