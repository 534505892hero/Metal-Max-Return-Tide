let talks6=new Set(),transitions6=0
const belts6={},cell6=(x,z)=>round(x)+128*round(z)
function setup6(){
 for(const [n,routes] of Object.entries(belts)){
  const map=belts6[n]=new Map()
  for(let path of routes){
   let [x,z]=path[0],seq=[]
   for(let [a,b] of path.slice(1))while(a!==x||b!==z){
    seq.push([x,z]);x+=Math.sign(a-x);z+=Math.sign(b-z)
   }
   seq.push([x,z])
   seq.slice(0,-1).forEach(([x,z],i)=>map.set(cell6(x,z),seq.slice(i+1)))
  }
 }
 lands.forEach((a,i)=>{
  if(atlas6[i])a.name=atlas6[i][0]
  a.noCars=new Set((atlas6[i]?.[1]||[]).filter(([x,z])=>i!==0||x===19).map(([x,z])=>cell6(x,z)))
  a.people=a.points.filter(p=>p.actor&&(DB.speakers[contactKey(p)]||['fighter','M1','jeep','fox'].includes(p.id)))
  for(const p of a.points){
   if(i===7&&p.id==='7_0'){p.x=p.lx=p.actor.position.x=3.56;p.z=p.lz=p.actor.position.z=4.82}
   if(i===7&&p.id==='office'){p.name='装备与道具';p.id='shop'}
   if(i===9&&p.id==='shop'){p.name='时空隧道';p.id='teleport'}
   if(i===148&&p.id==='cache')p.name='旧信箱'
  }
 })
 const shift={145:{'3,14':[7,11],'4,14':[8,14],'3,15':[10,15],'4,15':[9,11]},153:{'6,15':[7,13],'6,6':[6,10]},154:{'12,12':[3,12],'12,5':[4,5],'2,18':[2,20]},216:{'35,13':[11,13],'1,34':[3,13],'12,25':[6,13],'23,12':[11,8],'13,35':[5,11],'23,34':[9,9],'34,25':[11,6]}}
 const bay=lands[146],lift={...point('freight','车辆升降台',11,13,1.35),to:144,landing:[7,35],rx:.49,rz:.49}
 bay.points.push(lift);bay.gates.push(lift)
 const field=lands[1]
 field.points.push(point('battery','巨炮阵地',106,176,2.2))
 for(const [id,rows] of Object.entries(edges6)){
  const a=lands[id]
  for(let [x,z,to,u,v] of rows){
   if(a.gates.some(g=>g.to===to&&g.x===x&&g.z===z)||+id===146&&x===4||+id===154&&z===20||+id===216&&to!==216)continue
   ;[x,z]=shift[id]?.[[x,z]]||[x,z];[u,v]=shift[to]?.[[u,v]]||[u,v]
   const g={...point('link'+a.gates.length,'通路',x,z,1.24),to,landing:[u,v],rx:.43,rz:.43}
   a.points.push(g);a.gates.push(g)
  }
 }
 lands.forEach((a,i)=>{
  for(const g of a.gates){
   g.name=g.to===i?'横向电梯':g.to===1?'沿海荒野':lands[g.to].name?.split(' · ').slice(-1)[0]||g.name
   if(i===37&&g.to===1){g.z=g.lz=18.12}
   if(g.id==='freight')g.name='车辆升降台 · 厂门'
   if(i===1&&[113].includes(g.to))g.onFoot=true
   if(i===17&&[22,25].includes(g.to))for(let dx=-1;dx<=1;dx++)a.noCars.delete(cell6(g.x+dx,g.z))
   if(i===0&&g.to===11)g.name='办事处与记录处'
  }
  if(i>=140&&i<=143)mineArt6(a,i)
 })
}
function clearToCar23(park){return Continuity.ray(s.x,s.z,park.x,park.z,(x,z)=>blocked(x,z,park),.36)}
const fieldScale=()=>s.area===1?.83:indoor()?.94:1.1
function occupy6(x,z,skip){
 const scale=fieldScale()
 for(const p of env.people)if(!p.off&&p!==skip&&p.actor.visible&&abs(p.x-x)<.34&&abs(p.z-z)<.34)return true
 for(const list of [s.team,s.spares])for(const u of list)if(u.park!==skip&&u.park?.area===s.area&&!u.ride&&Space23.parked(x,z,u.park,(mount17[chassis9(u)]?.[6]??(u.kit[4]==="buggy"?.822:.64))*1.38*scale,1.38*scale,.17))return true
 return false
}
const onGate6=(x,z)=>env.gates.some(g=>inGate(g,x,z,.06))
function settle6(transferred=false){
 // Ignore a parked vehicle only while escaping an overlapping legacy save.
 // A dialogue refresh can never send the player to the next free grid cell.
 parkingEscape=null
 if(!transferred&&escapeParking())return
 if(!blocked(s.x,s.z))return
 const a=Continuity.safe(s.x,s.z,blocked,onGate6)||Continuity.safe(s.x,s.z,blocked)
 if(a)[s.x,s.z]=a
}
function reach6(p,face=true,x=s.x,z=s.z){
 if(!p||p.off||p.to!=null)return false
 let d=hypot(p.x-x,p.z-z)
 if(d>R.interact||face&&d>.27&&((p.x-x)*sin(heading)+(p.z-z)*cos(heading))<.24*d)return false
 // Approaching a staffed counter from its service side can cross only that counter.
 const overDesk=p.counter22&&z>p.z&&abs(x-p.x)<.79
 return Continuity.ray(x,z,p.x,p.z,(u,v)=>blocked(u,v,p),overDesk?1.05:p.id==='shutter'?1.04:p.actor?.isGroup?.62:.51)
}
function mineArt6(a,id){
 const {w,h,solid}=a.raw
 const lights=a.scene.children.filter(o=>o.isDirectionalLight)
 lights.forEach(l=>l.color.setHex([0xb8e2ff,0xffca7b,0x74c8bf,0xb7bdff][id-140]))
 let placed=0
 for(let z=2;z<h-2&&placed<4;z++)for(let x=2;x<w-2&&placed<4;x++){
  if(solid[x+z*w]!=='0'||solid[x+(z-1)*w]!=='1'||(x+z*5+id)%11||a.points.some(p=>hypot(x-p.x,z-p.z)<2))continue
  const g=new T.Group();a.scene.add(g);g.position.set(x,0,z)
  if(placed++%2===0){
   block5(g,wood5,.14,1.49,.14,0,.61,-.58);block5(g,iron5,.48,.09,.13,.18,1.33,-.58)
   block5(g,0xffc367,.18,.23,.18,.32,1.16,-.58,true)
   for(let d of [-1,1])block5(g,iron5,.077,.04,1.3,d*.28,.02,.23)
   for(let n=0;n<4;n++)block5(g,wood5,.87,.02,.09,0,.008,n*.31-.2)
  }else{
   const o=node(g,new T.CircleGeometry(.58,14),new T.MeshStandardMaterial({color:0x368b9d,roughness:.14,metalness:.35}),0,.008,0)
   o.rotation.x=-PI/2;o.scale.y=.59
  }
 }
}
function cutaway6(group,a){
 supplyPack20(group,a)
 if(townZones.has(a.room))return
 const {w,h}=a.raw
 group.traverse(o=>{if(!o.isMesh)return
  o.material.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 roomPos;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nroomPos = (modelMatrix * vec4(transformed,1.)).xyz;')
   shader.uniforms.roomBounds={value:new T.Vector2(w-.49,h-.49)}
   shader.fragmentShader='uniform vec2 roomBounds; varying vec3 roomPos;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
    if(roomPos.x<-.51||roomPos.z<-.51||roomPos.x>roomBounds.x||roomPos.z>roomBounds.y) discard;
    vec2 d=roomPos.xz-cameraPosition.xz;
    d.y+=cameraPosition.y*.705;
    // Local camera looks .75 units north of the feet at height .44.
    // Expose only a small aperture over the projected silhouette when blocked.
    float depth = d.y + .052 - roomPos.y*.7076;
    if(roomPos.y>.37 && d.y>.72 && dot(vec2(d.x,depth)*vec2(1.75,1.36),vec2(d.x,depth)*vec2(1.75,1.36))<1.)discard;`)
  }
  o.material.customProgramCacheKey=()=>'local-cutaway-6'
 })
}
function morning6(){
 for(const o of env.scene.children)if(o.isDirectionalLight||o.isHemisphereLight){
  o.userData.normal6??=o.color.clone()
  o.color.copy(o.userData.normal6)
  if(s.flags.hour===7&&!isMine())o.color.multiply(new T.Color(0xffdfb1))
 }
}
