// Event residents own an independent skeleton, but use the same body, clothes and gait as the party.
const recruitMotion=new WeakMap()
async function recruitActor(i,x,z,area){
 const a=await new GLTFLoader().parseAsync(bytes(CREW[i-1]).buffer,''),o=a.scene
 o.traverse(m=>{if(m.isMesh){m.material=material('crew_'+faces[i]);m.frustumCulled=false}})
 const mixer=new T.AnimationMixer(o),state={mixer}
 for(const clip of a.animations)state[clip.name]=mixer.clipAction(clip).play()
 state.Running.weight=0;mixer.update(.33);dress13(o,i);o.traverse(palette9)
 o.userData.recruit=i;recruitMotion.set(o,state)
 o.scale.setScalar(.94*1.63);o.position.set(x,.014,z);area.scene.add(o)
 return o
}
function recruitStride(o,t,d){
 const m=recruitMotion.get(o)
 if(!m)return false
 m.Running.weight=clamp((1-t)*9,0,1);m.Idle.weight=1-m.Running.weight
 m.mixer.setTime(t*d*.26)
 return true
}
function meetCliff(){
 if(s.area!==116||s.chapter!==2||s.flags.cliff_seen||!s.team.some(u=>u.ride&&u.hp&&u.owned))return false
 dispatchEventPoint(idPoint('cliff'));return true
}
async function greetAtGarage(p,local){
 const actor=p.actor,car=rigs[local].car,{x,z}=car.position
 const X=clamp(x,1.55,4.5),Z=clamp(z-1.47,14.9,16)
 await cameraTo([9,.6,6],[0,7.8,6.1],.36)
 await speak('克里夫','05:15')
 await walkActor(actor,10,10,.85)
 await cameraTo([6,.55,11],[0,7.6,6.1],.35)
 await walkActor(actor,X,10,1.24)
 await cameraTo([X,.45,Z],[0,6.5,5.7],.46)
 await walkActor(actor,X,Z,.88);await speak('克里夫','0F:0E')
 // Stay on the apron. Never relocate the car or send the mechanic through the shoreline.
 await walkActor(actor,X-1.02,Z+.22,.32);facing(actor,x,z);await pause(.21)
 await walkActor(actor,X+1.02,Z+.22,.54);facing(actor,x,z);await pause(.21)
 await walkActor(actor,3,14.9,.48);facing(actor,x,z)
 s.flags.cliff_seen=true;await restoreCamera(.42)
}
let parkingEscape=null
function escapeParking(){
 parkingEscape=null
 if(!blocked(s.x,s.z))return false
 for(const u of fleet())if(!u.ride&&u.park?.area===s.area&&!blocked(s.x,s.z,u.park)){
  parkingEscape=u.park;return true
 }
 return false
}
function escapeStep(x,z){
 const p=parkingEscape
 if(!p||!blocked(s.x,s.z)){parkingEscape=null;return blocked(x,z)}
 return hypot(x-p.x,z-p.z)<dist(p)-1e-7||blocked(x,z,p)
}
