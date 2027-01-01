const roles=['猎人','机械师','士兵'],faces=['hero','mechanic','fighter'],rigs=[]
let trail=[],stride=0
const partyNames22=['雷班纳','克里夫','英格丽特']
function createTeam(){return partyNames22.map((name,i)=>({...birth7(i),name:edition22?.actor.get(i)?.name??name,lv:1,xp:0,pp:0,skill:0,count:0,reserveGuns:[],repair:1,hp:i?0:80,joined:!i,maxhp:80,sp:0,maxsp:i?280:DB['game.FIRST_TANK'].maxsp,shells:DB['game.FIRST_TANK'].shells,ride:false,owned:false,car:[DB['game.FIRST_TANK'].name,'沙狐','赤焰'][i],park:null,kit:i===0?[...DB['game.TANK_DEFAULT']]:['45炮','07机关炮','empty','HAL900',['mosquito','buggy','red'][i],'empty','MOT3'],gun:['弹弓','弩','短枪'][i],armor:{身体:'布衣'},wear:0,tune:0}))}
const avatar=i=>'<i class="portrait port'+i+' artFace9"></i>'
async function makeParty(){
 anim.car.material=anim.car.material.clone();anim.hullColor=anim.car.material.color.clone()
 rigs.push(anim)
 for(let i=1;i<3;i++){
  let a=await new GLTFLoader().parseAsync(bytes(CREW[i-1]).buffer,''),hero=a.scene
  hero.traverse(o=>{if(o.isMesh){o.material=material('crew_'+faces[i]);o.frustumCulled=false}})
  let mixer=new T.AnimationMixer(hero),car=anim.car.clone()
  car.material=car.material.clone();car.material.color.setHex(i===1?0x8ccaff:0xff805d)
  if(i===1){
   const model=monsters['0xfox'];delete monsters['0xfox']
   car=new T.Group();model.scale.setScalar(.268);car.add(model)
  }
  let r={hero,mixer,car,shadow:anim.shadow.clone(),pointer:anim.pointer.clone()}
  for(let clip of a.animations)r[clip.name]=mixer.clipAction(clip).play()
  r.Running.weight=0;rigs.push(r)
 }
 const lead=rigs[0];lead.normalCar=lead.car;lead.rentalCar=rigs[1].car.clone()
 lead.rentalCar.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.color.setHex(0x569eff);o.material.emissive?.setHex(0x083369)}})
 for(let [i,r] of rigs.entries()){
  r.pointer.material=r.pointer.material.clone();r.pointer.material.color.setHex([0xffcc66,0x63e9ff,0xff9177][i])
  r.sign=new T.Mesh(new T.RingGeometry(.35,.39,28).rotateX(-PI/2),r.pointer.material)
 }
}
function assemble(){
 trail=[{x:s.x,z:s.z,d:0}]
 stride=0
 for(let i=0;i<rigs.length;i++){
  const r=rigs[i]
  for(let o of [r.hero,r.car,r.shadow,r.pointer,r.sign,r.litter])env.scene.add(o)
  r.formed=false;r.stepOut=null;r.dir=heading;r.x=s.x;r.z=s.z
 }
 // A short clear line behind the leader. In a doorway the remaining units emerge in order.
 let best=[]
 for(let a of [heading+PI,PI/2,-PI/2,PI,0]){
  let list=[]
  for(let j=1;j<=93;j++){
   let x=s.x+sin(a)*.09*j,z=s.z+cos(a)*.09*j
   if(blocked(x,z)||env.gates.some(p=>!inGate(p,s.x,s.z)&&inGate(p,x,z)))break
   list.push({x,z,d:-j*.09})
  }
  if(list.length>best.length)best=list
 }
 trail.push(...best)
}
function recordStep(d){
 stride+=d
 if(stride-trail[0].d>.042)trail.unshift({x:s.x,z:s.z,d:stride})
 while(trail.length>2&&stride-trail[trail.length-2].d>9)trail.pop()
}
let bridgeBlend=0
function moveArt(dt,walk){
 bridgeBlend+=((marchOnBridge()?1:0)-bridgeBlend)*(1-Math.exp(-dt*9))
 const size=s.area===1?.83:indoor()?.94:1.1
 let offset=0,k=0,previous=-1
 const order=rigs.map((_,i)=>i).sort((a,b)=>Number(!s.team[a].hp)-Number(!s.team[b].hp))
 for(const i of order){
  const r=rigs[i];r.litter.visible=false
  let u=s.team[i],moving=walk
  if(r.tint25!==u.finish25){r.key9=null;r.tint25=u.finish25}
  kit9(r,u,i);repaint25(r.car,u);r.pivot9.rotation.y=0;for(let j=0;j<3;j++)if(r.guns9[j])r.guns9[j].position.z=r.guns9[j].userData.restZ
  r.hand9.visible=false;if(u.hp)r.hero.rotation.x=0
  if(!u.joined){r.car.visible=r.hero.visible=r.shadow.visible=r.pointer.visible=r.sign.visible=false;continue}
  if(driver25(s.team,i)!==i){
   r.hero.visible=r.shadow.visible=r.pointer.visible=r.sign.visible=false
   r.car.visible=u.park?.area===s.area
   if(r.car.visible){const p=u.park;r.car.position.set(p.x,alt(p.x,p.z)+.014,p.z);r.car.rotation.y=p.dir;r.car.scale.setScalar(size*1.38)}
   continue
  }
  if(previous<0){r.followD=null;r.x=s.x;r.z=s.z;r.dir=heading}
  else{
   offset+=size*(1-.12*bridgeBlend)*(.98+(u.ride?.44:0)+(s.team[previous].ride?.44:0))
   // Limit formation changes along the recorded path, including rapid simulation ticks.
   // The rendering clock alone cannot be used to reconstruct distance travelled.
   let d=stride-offset
   if(r.formed&&r.followD!=null){
    const budget=max(0,stride-r.atStride)+dt*R.walk*1.6
    d=clamp(d,r.followD-budget,r.followD+budget)
   }
   r.followD=d;r.atStride=stride
   while(k<trail.length-1&&trail[k].d>d)k++
   let a=trail[max(0,k-1)],b=trail[k],t=clamp((a.d-d)/(a.d-b.d||1),0,1)
   let x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t
   moving=walk&&hypot(r.x-x,r.z-z)>.0001
   if(moving)r.dir=Math.atan2(x-r.x,z-r.z)
   r.x=x;r.z=z
  }
  r.formed=true;previous=i;let visible=offset===0||stride-trail.at(-1).d>=offset-.18
  if(!u.hp){
   r.litter.visible=r.hero.visible=visible;r.shadow.visible=r.pointer.visible=r.sign.visible=false
   r.litter.position.set(r.x,alt(r.x,r.z)+.03,r.z);r.litter.rotation.y=r.dir
   r.hero.rotation.set(-PI/2,r.dir,0,'YXZ');r.hero.position.set(r.x+.57*sin(r.dir),alt(r.x,r.z)+.44,r.z+.57*cos(r.dir));r.hero.scale.setScalar(1.17)
   r.car.visible=u.park?.area===s.area
   if(r.car.visible){r.car.position.set(u.park.x,alt(u.park.x,u.park.z),u.park.z);r.car.scale.setScalar(size*1.38)}
   continue
  }
  let parked=u.park?.area===s.area&&!u.ride
  r.hero.visible=visible&&!u.ride;r.car.visible=visible&&u.ride||parked
  r.shadow.visible=visible;r.pointer.visible=visible&&!u.ride;r.sign.visible=false
  if(parked){
   let p=u.park;r.car.position.set(p.x,alt(p.x,p.z)+.014,p.z);r.car.scale.setScalar(size*1.38);r.car.rotation.y=p.dir
   r.sign.position.copy(r.car.position);r.sign.position.y+=.03;r.sign.scale.setScalar(size*2.15)
  }
  if(!visible)continue
  if(!u.ride){
   r.mixer.update(dt);r.Running.weight+=(Number(moving)-r.Running.weight)*(1-Math.exp(-dt*19));r.Idle.weight=1-r.Running.weight
  }
  let [x,z]=spanCenter(r.x,r.z)||[r.x,r.z]
  if(r.stepOut&&r.stepOut.env===env&&!u.ride){
   const goal={x,z},p=Space23.approach(r.stepOut,goal,dt*6.8)
   if(p===goal)r.stepOut=null
   else{x=r.stepOut.x=p.x;z=r.stepOut.z=p.z;r.Running.weight=1;r.Idle.weight=0}
  }else r.stepOut=null
  let y=alt(x,z),body=u.ride?r.car:r.hero
  body.position.set(x,y+.014,z);body.scale.setScalar(size*(u.ride?1.38:1.63))
  body.rotation.y+=Math.atan2(sin(r.dir-body.rotation.y),cos(r.dir-body.rotation.y))*(1-Math.exp(-dt*21))
  r.shadow.position.set(x,y+.033,z);r.shadow.scale.set(size*(u.ride?1.52:.8),1,size*(u.ride?1.64:.61))
  r.pointer.position.set(x,y+.03,z);r.pointer.scale.setScalar(size*(u.ride?2.15:1))
 }
 showReserve(size);renderTow(size)
}
function mount(i=0){
 if(marchOnBridge())return toast('请先通过桥面')
 if(driver25(s.team,i)!==i){
  delete s.team[i].passenger25;assemble();commit(s.team[i].name+' 下车');return
 }
 if(disabled(s.team[i]))return toast('停驶 · 可借波布镇吉普按 T 牵引，或到修车厂付费召回。')
 if(!mayDrive(s.area))return toast('室内请步行')
 let u=s.team[i],r=rigs[i]
 if(!u.joined||!u.owned)return toast("尚未取得战车")
 if(!u.hp)return toast('请先到明奇研究所复活')
 if(s.tow?.car===i)return toast('先按 T 解开牵引索')
 if(s.tow?.driver===i&&!releaseTow(true))return
 if(u.ride){
  if(!park6(i))return toast('车门被挡住，请移至开阔处')
  for(const p of s.team)if(p.passenger25===i)delete p.passenger25
  if(i===s.team.findIndex(v=>v.joined&&v.hp))r.stepOut={x:u.park.x,z:u.park.z,env}
 }else{
  if(!u.sp&&u.requiresArmor)return toast('请先修理装甲')
  if(u.park&&(u.park.area!==s.area||min(dist(u.park),hypot(r.x-u.park.x,r.z-u.park.z))>2.2))
   return toast(u.car+' 停在'+place(u.park.area)+' '+round(u.park.x)+','+round(u.park.z)+'，靠近后乘车')
  if(u.park&&!clearToCar23(u.park))return toast('请绕到战车旁')
  if(carBarrier7(s.x,s.z))return toast('先走出止车桩范围')
  if(u.park&&i===s.team.findIndex(v=>v.joined&&v.hp)){
   s.x=u.park.x;s.z=u.park.z;heading=u.park.dir||0;r.car.rotation.y=heading
   r.stepOut=null;recordStep(hypot(s.x-r.x,s.z-r.z))
  }
  fx4('41');u.ride=true;u.park=null;delete u.requiresArmor
 }
 commit(u.name+(u.ride?' 乘上':' 离开')+u.car)
}
