// GarageDuel / FoxReveal. All effects are pooled and pre-rendered on the loading screen.
let redHull,redCannon,redShadow,dust=[],tracer,foxMG
function prepareRescue(){
 redHull=castModels.wolf.clone()
 redCannon=redHull.children[1]
 for(let [i,m] of redHull.children.entries())if(i)m.material.color.setHex(i===1?0x633237:0x553432)
 redShadow=anim.shadow.clone();redShadow.scale.set(3.7,1,2.1)
 tracer=node(stage,new T.BoxGeometry(.1,.105,1.54),new T.MeshBasicMaterial({color:0xffe775}),0,.8,1)
 const dg=new T.IcosahedronGeometry(1,0)
 for(let i=0;i<18;i++)dust.push(node(stage,dg,new T.MeshBasicMaterial({color:i%2?0x8f7965:0x54463e,transparent:true,depthWrite:false}),0,1,0))
 foxMG=barrel9('07机关炮',true)
 const demo=createTeam()[0];demo.kit[1]='07机关炮';const dock=vehicle9(demo,true).getObjectByName('gun1')
 foxMG.scale.copy(dock.scale).multiplyScalar(1.38)
 foxMG.userData.dock11=dock.getWorldPosition(new V()).multiplyScalar(1.38).add(new V(21,.014,21))
 foxMG.position.copy(foxMG.userData.dock11);lands[139].scene.add(foxMG)
 stage.add(redHull,redShadow);redHull.scale.setScalar(4.13)
}
function stowEffects(){
 for(const o of [redHull,redShadow,tracer,...dust,...sparks])o.visible=false
 redCannon.position.z=0;blast.intensity=0;bolt.visible=false
}
function puff(parent,x,z,f,r=1,y=.11){
 for(let [i,o] of dust.entries()){
  if(o.parent!==parent)parent.add(o)
  const k=(f-i%5*.048)*1.25,a=i*2.4
  o.visible=k>=0&&k<1
  if(!o.visible)continue
  o.position.set(x+cos(a)*r*k,y+r*k*(.45+i%3*.2),z+sin(a)*r*k)
  o.scale.setScalar(r*(.11+.28*k));o.material.opacity=.55*(1-k)
 }
}
async function interceptDog(p){
 const dog=idPoint('139_0').actor,base=dog.position.clone()
 cut.clean.push(()=>{dog.position.copy(base);stowEffects()})
 const d=hypot(s.x-20,s.z-23),x=s.x+(d?(20-s.x)/d:0),z=s.z+(d?(23-s.z)/d:1)
 await cameraTo([(x+20)/2,.52,(z+23)/2],[1.2,3.6,5.6],.38)
 facing(dog,s.x,s.z)

 const travel=max(.17,hypot(x-20,z-23)/4.6)
 await tween(travel+.17,k=>{
  const t=k*(travel+.17),u=t<travel?t/(travel+.085):1-(1-k)**2*(travel+.17)**2/.34/(travel+.085)
  dog.position.set(blend(20,x,u),.02+.075*abs(sin(PI*4*u)),blend(23,z,u))
  if(t>travel)puff(env.scene,x,z,(t-travel)*2,.76)
 })
 await tween(.34,k=>puff(env.scene,x,z,.34+k*.67,.76))
 await speak('警卫犬','05:98')
}
async function counterShot(){
 fx4('wolf_approach')
 const car=redHull,dog=fieldEnemy13('dog',2.5),hero=rigs[0].hero
 dog.rotation.y=1.41;stage.add(dog);cut.clean.push(()=>dog.removeFromParent())
 const old=hero.rotation.z,base=dog.rotation.y
 cut.clean.push(()=>{stowEffects();hero.rotation.z=old;dog.rotation.y=base;dog.visible=false;shadows[0].visible=shadows[3].visible=false})
 stage.add(hero,car,redShadow)
 hero.visible=dog.visible=car.visible=redShadow.visible=true
 hero.position.set(7.9,0,.6);hero.rotation.z=-.28;hero.scale.setScalar(2.16)
 dog.position.set(-3.25,0,.8)
 car.scale.setScalar(4.13);car.rotation.y=-1.39
 for(let [i,x,z] of [[0,7.9,.6],[3,-3.25,.8]]){shadows[i].visible=true;shadows[i].position.set(x,.02,z)}
 cut.scene=stage;cut.camera=combatCam;cut.beat='approach'
 await tween(3.72,k=>{
  let t=k*3.72,h=max(0,t-2.87),u=(t-.5*h*h/.85)/(3.72-.425)
  car.position.set(blend(17,7.88,u),0,blend(-1.95,-1.03,u))
  car.rotation.y=blend(-1.47,-1.405,smooth(h/.85))
  redShadow.position.set(car.position.x,.03,car.position.z)
  if(t>2.87)puff(stage,9.7,-1.4,h/.85,1.5)
 })
 await pause(.38)
 const muzzle=car.localToWorld(new V(0,.28,.73)),hit=dog.position.clone().add(new V(.29,1.12,.09))
 tracer.position.copy(muzzle);tracer.lookAt(hit);tracer.visible=true;cut.beat='fire'
 fx4('1b');await tween(.22,k=>{
  redCannon.position.z=-.074*sin(PI*k)
  tracer.position.lerpVectors(muzzle,hit,k);blast.position.copy(tracer.position);blast.intensity=18*(1-k)
 })
 tracer.visible=false;cut.beat='impact'
 const cp=combatCam.position.clone()
 cut.clean.push(()=>combatCam.position.copy(cp))
 fx4('1c');await tween(1.06,k=>{
  const j=min(1,k*10),a=max(0,1-k*2)**2
  dog.position.x=-3.25-.39*j;dog.visible=shadows[3].visible=j<1
  blast.intensity=65*a;combatCam.position.set(cp.x+sin(72*k)*.12*a,cp.y+sin(90*k)*.15*a,cp.z)
  puff(stage,hit.x,hit.z,k,2.45,.55)
  for(let [i,o] of sparks.entries()){
   const f=k*(1.2+i%4*.17),ang=i*2.4
   o.visible=f<1;o.material.opacity=1-f*f;o.scale.setScalar((1-f)*(.13+i%4*.1))
   o.position.set(hit.x+cos(ang)*f*2.73,.72+f*(3+i%7)-9*f*f,hit.z+sin(ang)*f*2)
  }
 })
 await fade(true,.24);stowEffects();dog.visible=false;shadows[0].visible=shadows[3].visible=false
 cut.scene=null;cut.camera=null;hero.rotation.z=0
}
async function exitWolf(car,hero){
 const lane=new T.CatmullRomCurve3([[23.6,22.63],[24.15,23.9],[26.1,25.4],[28.15,26.02],[31,26.46],[40,26.46]].map(([x,z])=>new V(x,0,z)))
 const dir=t=>{let a=lane.getTangentAt(t);return Math.atan2(a.x,a.z)}
 cut.beat='turn'
 await tween(1.32,k=>{car.rotation.y=dir(0)-PI*(1-smooth(k))})
 const length=lane.getLength(),duration=length/4.35+.42
 cut.beat='departure'
 await tween(duration,k=>{
  let t=k*duration,r=min(.84,t),u=min(1,4.35*(.5*r*r/.84+t-r)/length)
  car.position.copy(lane.getPointAt(u));car.rotation.y=dir(u)
  if(t>1.05)hero.rotation.y=.785
  if(t<1)puff(env.scene,23.6,22.63,t,.95)
  else for(let o of dust)o.visible=false
 })
 car.visible=false
}
function wolfRescue(){
 return sequence('wolf.rescue',async()=>{
  await counterShot()
  const dog=idPoint('139_0').actor
  dog.visible=false;s.x=25;s.z=22;heading=-PI/2;assemble();moveArt(.016,false)
  const hero=onStage(),car=redHull
  env.scene.add(car);car.visible=true;car.scale.setScalar(2.45);car.position.set(23.6,0,22.63);car.rotation.y=-2.74
  cam.position.set(21.3,5.6,29.8);cam.lookAt(23,.5,22.4)
  cut.beat='meet'
  await fade(false,.32);await pause(.24)
  const wolf=redActor5()
  await walkActor(wolf,22,23,.46);wolf.rotation.y=PI/2;hero.rotation.y=-PI/2;await pause(.68)
  await speak('红狼','0F:08');await speak('红狼','0F:0B')
  await walkActor(wolf,22,22,.29);await walkActor(wolf,22,21,.29);wolf.rotation.y=-PI/2
  cut.beat='detach'
  await cameraTo([21.7,.56,21],[2.8,3.18,3.9],.42)
  await tween(.35,k=>{foxMG.position.y=foxMG.userData.dock11.y+.23*smooth(k);foxMG.position.x=foxMG.userData.dock11.x+.33*k})
  foxMG.visible=false;s.flags.fox_mg_taken=true
  facing(wolf,s.x,s.z)
  await say('红狼','别光盯着炮。车还能换，同伴可没第二个。')
  s.flags.wolfWords25=true
  await speak('红狼','0F:0C');await speak('红狼','0F:0D')
  await cameraTo([24,.25,23],[0,7,7.2],.55)
  for(let [x,z] of [[22,22],[22,23],[23,24]])await walkActor(wolf,x,z,.28)
  wolf.visible=false;await exitWolf(car,hero)
  s.flags.fox_safe=true;hero.rotation.y=heading=-PI/2
  await restoreCamera()
  return ()=>toast('警报解除。走近蚊式按 E 登车。')
 })
}
