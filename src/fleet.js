const partLabels=['主炮','副炮','超级武器','C装置','底盘','特殊炮弹','发动机']
const faultSlots=[0,1,2,3,6,4]
const carFields=['se25','salvo25','badge25','slot25','finish25','car','sp','maxsp','shells','wear','tune','kit','park','ride','waiting','faults','loan','serial','requiresArmor','mods','def','modules8','originalEngine8']
const broken=(u,i)=>u?.faults?.[i]===2
const disabled=u=>!!u?.owned&&(broken(u,4)||broken(u,3)||u.kit[3]==='empty'||broken(u,6)||u.kit[6]==='empty')
const statusPart=(u,i)=>['','小破','大破'][u.faults?.[i]||0]
const faultText=u=>faultSlots.filter(i=>u.faults?.[i]).map(i=>partLabels[i]+statusPart(u,i)).join('、')
const fleet=(d=s)=>d.team.concat(d.spares||[])
const atService=(u,d=s)=>!u.park||u.park.area===d.area||d.area===2&&u.park.area===0||u.park.area===d.outside&&!mayDrive(d.area)
function hitHull(u,damage,slot,roll=floor(Math.random()*256)){
 if(slot==null){
  // Core systems sit under the armoured deck. A fresh SP layer absorbs the penetrating blow.
  const pool=[0,0,0,0,1,1,1,2,2,3,4,4,4,6].filter(i=>u.kit[i]!=='empty'&&!broken(u,i))
  slot=pool.length?choose(pool):4
  if(u.sp>0&&damage>=u.sp){u.sp=0;return '应急护板挡下一击'}
 }
 if(damage<=0||!u.ride)return ''
 const valid=!disabled(u)&&faultSlots.includes(slot)&&u.kit[slot]!=='empty'&&!broken(u,slot)
 const id=u.kit[slot],def=slot===4?u.def||60:goods[id]?.part_def??(id==='MOT1'?24:30)
 const prev=u.faults?.[slot]||0,next=Expedition24.strike(u.sp,damage,prev,def,roll)
 u.sp=next.sp
 if(!valid||next.state===prev)return ''
 u.faults??={};u.faults[slot]=next.state
 if(disabled(u)){u.ride=false;u.waiting=false}
 return partLabels[slot]+statusPart(u,slot)+(broken(u,slot)?' · '+partResult24[slot]:'')
}
function snapshotCar(u){
 const o={owned:true}
 for(const k of carFields)o[k]=structuredClone(u[k]??null)
 return o
}
function depotCar(u){
 const q=snapshotCar(u);q.ride=q.waiting=false
 return q
}
function newChassis(name,index,sp,loan=false){
 const u=createTeam()[index]
 Object.assign(u,{owned:true,car:name,serial:'extra-'+(s.nextSerial=(s.nextSerial||0)+1),loan,sp,maxsp:sp||360,faults:{},ride:!!sp&&mayDrive(s.area),waiting:!mayDrive(s.area)})
 if(name==='02 号吉普')Object.assign(u,{maxsp:580,sp:0,shells:0,def:50,kit:['empty','格林炮','empty','HAL900','buggy','empty','MOT3'],ride:mayDrive(s.area)})
 if(loan){u.kit=['empty','格林炮','empty','HAL900','buggy','empty','MOT3'];u.tune=3}
 return snapshotCar(u)
}
function retainVehicle(u){
 const old=depotCar(u)
 s.spares.push(old)
}
function swapReserve(n,i=0){
 const spare=s.spares[n],u=s.team[i]
 if(!spare||s.team[0].loan||!u?.joined||!u.owned||s.tow||u.loan||!atService(spare)||!atService(u)||disabled(spare))return toast('请先解除牵引、归还借车、召回或维修车辆')
 const old=depotCar(u);old.park=null
 s.spares[n]=old
 Object.assign(u,snapshotCar(spare),{park:null,waiting:!mayDrive(s.area),ride:mayDrive(s.area)&&!!u.hp})
 fx4('41');commit('换乘 '+u.car);fleetDesk()
}
function rescueLoan(lot){
 const u=s.team[0]
 if(!u.owned||s.tow||u.loan&&(!disabled(u)||s.firstLoanSlot!=null))return toast('请先取得车辆，解除牵引并归还旧借车')
 if(u.loan)s.firstLoanSlot=s.loanSlot
 retainVehicle(u)
 const back=s.spares.length-1
 Object.assign(u,newChassis(u.loan?'蓝色救援吉普二号':'蓝色救援吉普',1,600,true))
 s.loanSlot=back;u.park=lot;u.waiting=u.ride=false;fx4('41');commit(lot.area===0?'蓝色吉普已停在帐篷右侧。':'蓝色吉普已停在'+(lot.area===303?'奥多镇':'波布镇')+'店外。')
}
function giveBack(){
 const u=s.team[0],n=s.loanSlot,old=s.spares[n]
 if(!u.loan||s.tow||!old||!atService(u)||disabled(u))return toast('请先把借车带回，解开牵引并修好故障。')
 if(old.loan&&(disabled(old)||!atService(old)))return toast('请先把第一辆吉普带回修理厂修好。')
 Object.assign(u,snapshotCar(old),{waiting:!old.park&&!mayDrive(s.area),ride:!old.park&&mayDrive(s.area)&&!disabled(old)&&!!u.hp})
 s.spares.splice(n,1)
 if(u.loan){s.loanSlot=s.firstLoanSlot;delete s.firstLoanSlot}
 else delete s.loanSlot
 commit(u.loan?'已归还二号车，还需归还第一辆。':'已归还救援车')
}
function placePark(u){
 const p=u.park
 return p?place(p.area)+' ('+round(p.x)+','+round(p.z)+')':s.tow&&fleet()[s.tow.car]===u?'牵引中':u.ride?'驾驶中':u.waiting?'门外等候':'本地车位'
}
function recallVehicle(i){
 const u=fleet()[i]
 if(!u?.park||atService(u)||s.tow?.car===i)return toast('这辆车无需召回')
 if(s.g<500)return toast('召回需要 500 G，可到波布镇借吉普或用队友战车牵引。')
 s.g-=500;u.park=null;u.waiting=i<3&&!mayDrive(s.area);u.ride=false
 commit('已召回 '+u.car+'，零件需单独维修。');fx4('trade_coins');fleetDesk()
}
function servicePart(i,after=fleetDesk){
 const u=fleet()[i]
 if(!u?.owned||!atService(u))return toast('先牵引或召回车辆。')
 u.faults={};u.wear=0;delete u.requiresArmor
 if(s.tow?.car===i){delete s.tow;cable.visible=false;u.park=null;u.waiting=i<3&&!mayDrive(s.area)}
 fx4('repair');commit('已修好 '+u.car+'，装甲另补。');after()
}
function fleetDesk(only=false){
 const list=fleet(),opts=[]
 let info=[]
 for(let [i,u] of list.entries())if(u.owned){
  const tag=(i<3?u.name:'备用 '+(i-2))+' · '+carLabel25(u)
  info.push(tag+'　'+placePark(u)+'　SP '+u.sp+'/'+u.maxsp+'　'+(faultText(u)||'正常')+(disabled(u)?'　停驶':''))
  if(u.car==='05 野战坦克'&&u.kit[6]==='empty'&&atService(u)){
   opts.push(['装配 05 车架 · 尼克 + V24',()=>completeHull16(u,i)]);continue
  }
  if(faultText(u)&&atService(u))opts.push(['免费维修部件 · '+u.car,()=>servicePart(i)])
  if(u.park&&!atService(u))opts.push(['召回 · '+u.car,()=>panel('付费召回',tag+'　'+placePark(u)+'\n每辆 500 G，当前 '+s.g+' G。停驶车辆仍需维修。',[['确认召回',()=>recallVehicle(i)],['取消',fleetDesk]])])
  if(i>=3&&!s.team[0].loan)opts.push(['调度 · '+u.car,()=>panel('选择驾驶员','原战车转入备用位，装备和装甲随车保管。',[...s.team.flatMap((m,j)=>!m.joined?[]:m.owned?[[m.name+' · '+m.car,()=>swapReserve(i-3,j)]]:[[m.name+' · 徒步',()=>seat6(j,i)]]),['返回',fleetDesk]])])
 }
 panel('车库调度　·　'+s.g+' G',info.join('\n')+'\n底盘或发动机大破会停驶。修理厂免费修部件，装甲另补。',[...opts,['返回',only===true?cancel:garage]],true)
}
const spareVisual=[]
function spareRig(i){
 while(spareVisual.length<=i-3){
  const car=rigs[0].normalCar.clone(),sign=rigs[0].sign.clone()
  car.material=car.material.clone();car.material.color.setHex(0xbfc9db)
  spareVisual.push({car,sign})
 }
 return spareVisual[i-3]
}
function showReserve(size){
 for(let j=0;j<max(spareVisual.length,s.spares.length);j++){
  const u=s.spares[j],r=spareRig(j+3),p=u?.park
  if(u){
   const sig=chassis9(u)+'|'+u.kit.slice(0,3).join('|')
   if(r.sig9!==sig){r.car.removeFromParent();r.car=vehicle9(u,true);r.sig9=sig}
  }
  if(r.car.parent!==env.scene)env.scene.add(r.car,r.sign)
  r.sign.visible=false;r.car.visible=p?.area===s.area
  if(r.car.visible){
   r.car.position.set(p.x,alt(p.x,p.z)+.014,p.z);r.car.rotation.y=p.dir;r.car.scale.setScalar(size*1.38)
   r.sign.position.copy(r.car.position);r.sign.position.y+=.04;r.sign.scale.setScalar(size*2.2)
  }
 }
}
function droppedTow(){
 if(!s.tow)return
 let u=fleet()[s.tow.car]
 u.park={area:s.area,x:s.x,z:s.z,dir:heading};u.waiting=u.ride=false;delete s.tow;cable.visible=false
}
function loanLot5(){
 if(s.area===0)return lot18()
 if(s.area===33){
  const a=lands[303]
  for(let x of [4,6,8,10,12,14]){
   const z=7
   if(a.raw.solid[x+z*a.raw.w]==='0'&&!a.bulk15.some(v=>abs(v.x-x)<v.w+.7&&abs(v.z-z)<v.h+.7)&&!a.points.some(p=>hypot(x-p.x,z-p.z)<1.6)&&!fleet().some(m=>m.park?.area===303&&hypot(x-m.park.x,z-m.park.z)<1.6))return {area:303,x,z,dir:-PI/2}
  }
  return
 }
 const a=lands[17]
 for(const x of [26,23,20,17,14,11])if(a.raw.solid[x+12*a.raw.w]==='0'&&!fleet().some(m=>m.park?.area===17&&hypot(x-m.park.x,12-m.park.z)<1.4))return {area:17,x,z:12,dir:-PI/2}
}
