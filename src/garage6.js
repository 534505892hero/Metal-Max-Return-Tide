function recruit6(d,i){
 const u=d.team[i]
 if(u.joined)return
 u.joined=true;u.hp=u.maxhp;u.armor=i===1?{头部:'皮帽',身体:'布衣'}:{}
 if(i===1){d.items??={};d.items['花扳']=(d.items['花扳']||0)+1}
 train6(u,i)
}
function selectModel6(r,u){
 const key=u?.loan?'loan':u?.car==='M1'?'heavy':u?.kit?.[4]==='buggy'?'jeep':u?.kit?.[4]==='red'?'red':'standard'
 if(r.kind6===key)return
 r.models6??={}
 if(!r.models6[key]){
  const model=(key==='loan'?rigs[0].rentalCar:key==='jeep'?jeep6:rigs[0].normalCar).clone()
  if(key==='heavy'||key==='red'){
   model.material=model.material.clone();model.material.color.setHex(key==='red'?0xff7257:0xcdaa79)
   if(key==='heavy'){
    for(let d of [-1,1])block5(model,0x6c6147,.12,.15,.96,d*.38,.24,0)
    block5(model,0x968259,.72,.19,.48,0,.44,-.08)
   }
  }
  model.visible=true;r.models6[key]=model
 }
 r.car.removeFromParent();r.car=r.models6[key];r.kind6=key;env.scene.add(r.car)
}
let jeep6
function litters6(){
 jeep6=rigs[1].car.clone()
 for(let r of rigs){
  const g=r.litter=new T.Group()
  block5(g,0xc0ad80,.55,.065,1.27,0,.28,0)
  for(let d of [-1,1])block5(g,iron5,.05,.05,1.66,d*.29,.28,0)
  block5(g,0xf2ebd8,.43,.12,.33,0,.36,-.43)
  block5(g,0xb13f32,.24,.024,.07,0,.44,-.43);block5(g,0xb13f32,.07,.024,.24,0,.44,-.43)
 }
}
function park6(i){
 const u=s.team[i],r=rigs[i]
 if(!u.ride)return true
 if(onGate6(r.x,r.z))return false
 let p=!blocked(r.x,r.z)&&!env.gates.some(g=>inGate(g,r.x,r.z,.16))?[r.x,r.z]:null
 if(!p)return false
 u.park={area:s.area,x:p[0],z:p[1],dir:r.dir};u.ride=false
 if(blocked(s.x,s.z)){
  let spot=Space23.exit(u.park,(x,z)=>!blocked(x,z)&&!onGate6(x,z)&&Continuity.ray(r.x,r.z,x,z,(a,b)=>blocked(a,b,u.park),.02),fieldScale())
  if(!spot){u.park=null;u.ride=true;return false}
  ;[s.x,s.z]=spot
 }
 return true
}
function available6(u){
 return !!u?.owned&&!u.waiting&&!disabled(u)&&!u.loan&&(u.ride||!u.park||u.park.area===s.area&&dist(u.park)<2.25&&clearToCar23(u.park))
}
function seat6(i,j){
 let driver=s.team[i],car=fleet()[j]
 if(driver===car&&driver?.ride)return toast('已经在车内')
 if(!driver?.joined||!driver.hp||!available6(car)||driver.owned&&!available6(driver)||s.tow||s.team[0].loan||!mayDrive(s.area)||marchOnBridge()||env.noCars.has(cell6(s.x,s.z))||onGate6(s.x,s.z)||belts6[s.area]?.has(cell6(s.x,s.z)))return toast('请在开阔路面靠近两车，先解除牵引、归还借车或排除故障')
 const other=j<3&&car!==driver,old=driver.owned?depotCar(driver):null
 if(other&&!car.hp)return toast('先救治倒下的队员')
 if(j>=3&&old&&!old.park){
  let p=Continuity.safe(s.x,s.z,blocked,onGate6,2,1)
  if(!p)return toast('附近没有停车空间')
  old.park={area:s.area,x:p[0],z:p[1],dir:heading}
 }
 Object.assign(driver,snapshotCar(car),{ride:true,park:null,waiting:false})
 if(other)Object.assign(car,old?{...old,ride:true,park:null}:{...snapshotCar(createTeam()[j]),owned:false,ride:false,park:null,waiting:false})
 if(j>=3){if(old)s.spares[j-3]=old;else s.spares.splice(j-3,1)}
 cancel();assemble();moveArt(.016,false);fx4('41');commit(driver.name+' 乘上 '+driver.car)
}
function seats6(){seatMenu25()}
function accept6(p){
 if(s.flags.factory_claimed||s.tow||s.team[0].loan||!s.flags.factory_permit)return false
 const i=s.team.findIndex(u=>u.joined&&u.hp&&!u.owned)
 const u=s.team[i<0?0:i]
 if(!u.hp)return false
 if(u.owned){
  if(u.ride&&!park6(s.team.indexOf(u)))return false
  retainVehicle(u)
 }
 Object.assign(u,newChassis('02 号吉普',1,0),{ride:true,waiting:false,park:null})
 s.flags.factory_claimed=true;if(!s.flags['prize.factory']){s.flags['prize.factory']=true;for(const member of crew())member.pp+=5}p.off=true;p.actor.visible=false
 if(u===s.team[0]){s.x=p.x;s.z=p.z;settle6()}
 assemble();moveArt(.016,false);commit()
 return true
}
