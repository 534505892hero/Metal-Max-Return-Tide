// Validate before changing the live run. Primary and backup slots retain the v9 envelope.
const Archive25=(()=>{
 const capacity=(u,base)=>base+(u.slot25==='扩容弹仓'?8:0)
 const count=n=>Number.isSafeInteger(n)&&n>=0
 function valid(d,lands,book,ammo,seCap25){
  const inside=(area,x,z)=>{
   if(!Number.isInteger(area)||!lands[area]||!Number.isFinite(x)||!Number.isFinite(z))return false
   if(area===0)return x>=0&&x<=24&&z>=0&&z<=15
   if(area===1)return x>=67&&x<=243&&z>=149&&z<=249
   const a=lands[area].raw
   return !!a&&x>=-.4&&x<a.w&&z>=-.4&&z<a.h
  }
  if(!inside(d.area,d.x,d.z)||!count(d.g)||![d.med,d.parts,d.win].every(count)||d.completed.some((id,i)=>book[i].id!==id))return false
  if(!d.visit.every(i=>count(i)&&lands[i])||!Object.values(d.jobs).every(v=>count(v)&&v<=3))return false
  if(d.tow&&(!d.team[d.tow.driver]||![...d.team,...d.spares][d.tow.car]||d.tow.driver===d.tow.car))return false
  const cars=[...d.team,...d.spares,...(d.encounter21?.party||[])]
  if(cars.some(u=>!u||!Array.isArray(u.kit)||u.kit.length<7||!u.kit.every(k=>typeof k==='string')||
    !count(u.sp)||!count(u.maxsp)||u.sp>u.maxsp||!count(u.shells)||u.shells>capacity(u,ammo)||
    u.se25!=null&&(!count(u.se25)||u.se25>16||u.kit[2]!=='empty'&&u.se25>seCap25(u))||u.park&&!inside(u.park.area,u.park.x,u.park.z)||
    u.salvo25!=null&&(!Array.isArray(u.salvo25)||u.salvo25.length>12)||
    u.faults&&!Object.values(u.faults).every(v=>count(v)&&v<=2)))return false
  if(![d.team,d.encounter21?.party].filter(Boolean).every(us=>us.every((u,i)=>count(u.lv)&&u.lv>=1&&u.lv<=99&&count(u.hp)&&u.hp<=u.maxhp&&u.maxhp>0&&count(u.pp)&&count(u.xp)&&
    (u.passenger25==null||i!==u.passenger25&&count(u.passenger25)&&us[u.passenger25]?.owned))))return false
  if(d.encounter21&&d.encounter21.orders.some(o=>!o||typeof o.a!=='string'||!Number.isInteger(o.i)||!d.team[o.i]))return false
  return true
 }
 function mirror(){
  let db
  const ready=new Promise(resolve=>{
   try{const req=indexedDB.open('return-tide.v25',1)
    req.onupgradeneeded=()=>req.result.createObjectStore('archive')
    req.onerror=req.onblocked=()=>resolve(false)
    req.onsuccess=()=>{db=req.result;resolve(true)}
   }catch{resolve(false)}
  })
  return {async put(k,v){if(!await ready)return false
    return new Promise(done=>{try{const tx=db.transaction('archive','readwrite');tx.oncomplete=()=>done(true);tx.onabort=tx.onerror=()=>done(false);tx.objectStore('archive').put(v,k)}catch{done(false)}})},
   async load(k){if(!await ready)return null
    return new Promise(done=>{try{const r=db.transaction('archive').objectStore('archive').get(k);r.onsuccess=()=>done(r.result);r.onerror=()=>done(null)}catch{done(null)}})}}
 }
 return {valid,mirror,capacity}
})()
