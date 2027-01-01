// Navigation fixes are applied once while constructing the areas. Coordinates and
// swept collisions use the same objects as the mini-map and the quest tracker.
function traversal17(){
 installPass21()
 const gate=(n,id)=>lands[n].gates.find(g=>g.id===id)
 // The bay and the side exit previously shared a live corner. Exclude it from
 // both contacts so that a diagonal approach cannot silently select the garage.
 gate(2,'bay').rx=.88
 gate(2,'sideExit').rx=.46
 // B2 alcoves: land on floor rather than letting the dynamic unstuck search
 // sweep around rock when other actors are near the ladder.
 gate(300,'up18').landing=[18.75,4.25]
 gate(300,'up9').landing=[9.25,15]
 // The three outdoor approaches to Odo were collapsed onto a single south gate.
 // Keep the old south exit first (the main quest uses it). The two other exits
 // now lead back to the corresponding entrances, with room for a following car.
 const a=lands[303]
 gate(1,'land37').name='奥多镇 · 南口'
 gate(303,'south16').name='沿海荒野 · 南口'
 for(let [entry,id,name,x,z,spawn,returnAt] of [
  ['land30','east17','东口',26,11,[24.35,11],[207.42,162]],
  ['land34','north17','西北口',2,11,[3.65,11],[202,157.55]]
 ]){
   const g=gate(1,entry)
   g.landing=spawn;g.name='奥多镇 · '+name
   const p={...point(id,'沿海荒野 · '+name,x,z,1.66),to:1,landing:returnAt,rx:.6,rz:.61}
   a.points.push(p);a.gates.push(p)
   const idx=a.scene.children.length
   marker15(a,x,z,0xffbc66)
   const portal=new T.Group()
   for(let o of a.scene.children.slice(idx)){o.position.x-=x;o.position.z-=z;portal.add(o)}
   portal.position.set(x,0,z);portal.rotation.y=PI/2;a.scene.add(portal)
 }
 // Reuse the bounds of the four sentry towers in the existing baked geometry.
 for(const i of [261,303])for(const x of [10,18])lands[i].bulk15.push({x,z:3,w:.71,h:.86})
 // Key physical floors independently of the area IDs. B3 and the 21st
 // storey were inserted after their neighbours, so ID ordering is unreliable.
 const levels={
   140:0,141:-1,142:-2,300:-3,143:-4,245:-1,246:-2,302:-1,
   249:0,250:-1,251:0,252:-1,290:-2,291:-3,254:0,255:-1,
   257:0,280:-1,281:-2,282:-3,283:-4,292:-1,258:0,284:-1,285:-2,
   260:0,286:1,287:-1,288:-2,289:-3,265:1,309:-1,
   271:-1,272:-2,275:-3,367:-4,340:1,276:2,279:3,277:0,278:21,
   359:2,360:3,361:4,362:2,363:3,364:4,365:5
 }
 for(let n=341;n<=357;n++)levels[n]=n-337
 for(let [index,level] of Object.entries(levels)){
  const area=lands[index]
  if(!area)continue
  for(const q of area.gates){
   if(levels[q.to]==null||q.id==='freight15')continue
   if(!q.rise23)continue
   const up=levels[q.to]>level
   q.rise23=up?1:-1
   const dest=[142,143,300].includes(q.to)?'B'+Math.abs(levels[q.to]):place(q.to)
   q.name=(up?'上楼梯 · ':'下楼梯 · ')+dest+(q.onFoot?' · 步行':'')
  }
 }
}
