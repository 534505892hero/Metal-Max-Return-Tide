const rebake=new URLSearchParams(location.search).has('bakeMaps')
const warmRooms=new Set([12,17,120,221])
async function warmRegions(){
 if(rebake)return
 await Promise.all(Object.entries(ATLAS).map(async([id,url])=>{
  const c=new Image();c.src=url;await c.decode()
  const a=lands[id],{w,h}=a.raw
  a.radar={c,x:(w-1)/2,z:(h-1)/2,w:w+1,h:h+1}
 }))
 await Promise.all([...warmRooms].map(areaDetail))
 for(let id of warmRooms){
  const a=lands[id],{w,h}=a.raw
  const cam=new T.OrthographicCamera(-w,w,h,-h,.1,140)
  cam.up.set(0,0,-1);cam.position.set(w/2,60,h/2);cam.lookAt(w/2,0,h/2)
  gl.render(a.scene,cam)
 }
}
const resident=new Map(),pending=new Map(),mapsTex={},extraBoss=['0x70','0x72','0x2b','0x29','0x37','0x47','0x35','0x34','0x22','0x1e','0x25','0x01','0x02','0x30','0x1d','0x32','factory_eye','factory_guard','factory_hypno','0x28','0x20','0x21','0x2c','0x0d','0x18','0x19','0x1a']
// Room geometry is fetched by a local classic script so file:// works offline.
function roomBlob25(id){
 if(!/^\d+$/.test(id)||!Object.hasOwn(ART.meta,id))throw Error('未知区域')
 return new Promise((resolve,reject)=>{
  const el=document.createElement('script')
  el.src='data/rooms/'+id+'.js'
  el.onload=()=>{const raw=ART.meta[id][1];ART.meta[id][1]=null;el.remove();resolve(raw)}
  el.onerror=()=>{el.remove();reject(Error('地图资源不可用 '+id))}
  document.head.append(el)
 })
}
async function loadMesh(k){
 let [parts,raw]=(CAST.meta[k]||ART.meta[k])
 if(raw===null)raw=await roomBlob25(k)
 const data=await new Response(new Blob([bytes(raw)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 let at=0,group=new T.Group()
 for(let [tex,n,m] of parts){
  let g=new T.BufferGeometry(),v=new Int16Array(data,at,n*11)
  for(let [name,off,len,scale] of [['position',0,3,512],['normal',3,3,32767],['uv',6,2,2048],['color',8,3,4096]]){
   let buf=new Float32Array(n*len)
   for(let i=0;i<n;i++)for(let j=0;j<len;j++)buf[len*i+j]=v[i*11+off+j]/scale
   g.setAttribute(name,new T.BufferAttribute(buf,len))
  }
  at+=n*22;g.setIndex(new T.BufferAttribute(new Uint32Array(data.slice(at,at+4*m)),1));at+=4*m
  node(group,g,new T.MeshLambertMaterial({map:mapsTex[tex]||null,vertexColors:true,side:T.DoubleSide,alphaTest:.42}),0,0,0)
 }
 return group
}
function fieldTowns(a){
 for(let [id,x,z,tx,tz] of REG.links){
  let n=REG.rooms[id].name,y=landY(x,z)
  a.points.push({...point('land'+id,n,x,z,2.4),to:id,landing:[tx,tz]})
  chevron(a.scene,x,y+.57,z+.44)
 }
 for(let [x,z] of REG.roads)node(a.scene,new T.BoxGeometry(1.03,.36,1.03),new T.MeshLambertMaterial({map:txt.pave}),x,-.044,z)
}
function buildOutpost(a,id){
 const raw=a.raw,w=raw.w,h=raw.h
 if(id>=230||id===219){
  let mat=new T.MeshStandardMaterial({color:id===231?0x807969:0x465968,map:txt.pave,metalness:.35,roughness:.6})
  let geo=new T.BoxGeometry(1,.97,1),m=new T.InstancedMesh(geo,mat,w*h),j=0
  for(let z=0;z<h;z++)for(let x=0;x<w;x++)if(raw.solid[z*w+x]==='1'){
   dummy.position.set(x,.43,z);dummy.rotation.set(0,0,0);dummy.scale.set(1,1,1);dummy.updateMatrix();m.setMatrixAt(j++,dummy.matrix)
  }
  m.count=j;a.scene.add(m)
  for(let z=1;z<h;z+=4){
   let color=id===232?0xff633c:0x50dbff
   for(let x of [1,w-2]){
    node(a.scene,new T.CylinderGeometry(.13,.23,1.75,8),new T.MeshStandardMaterial({color:0x57646c}),x,.82,z)
    node(a.scene,new T.CylinderGeometry(.17,.17,.42,8),new T.MeshBasicMaterial({color}),x,1.68,z)
   }
  }
  if(id>=230)industrial(a,id,w,h)
  if(id===232){
   let core=a.core=new T.Group();a.scene.add(core);core.position.set(11,1.68,11)
   for(let i=0;i<3;i++)node(core,new T.TorusGeometry(1.1+i*.21,.045,5,44),new T.MeshBasicMaterial({color:i===2?0x69ddee:0xffba56}),0,0,0).rotation.set(i,1+i,0)
   node(core,new T.IcosahedronGeometry(.83,1),new T.MeshStandardMaterial({color:0x3a5770,emissive:0x974b15,flatShading:true}),0,0,0)
   let light=new T.PointLight(0xff6638,30,5);light.position.y=.2;core.add(light)
  }
 }
}
function areaDetail(id){
 if(lands[id]?.authored22)return Promise.resolve()
 if(!ART.meta[id])return Promise.resolve()
 if(resident.has(id)){let v=resident.get(id);resident.delete(id);resident.set(id,v);return Promise.resolve()}
 if(pending.has(id))return pending.get(id)
 let task=loadMesh(id).then(group=>{
  const a=lands[id];group.traverse(palette9);cutaway6(group,a);if([144,145,146].includes(id))expandedCutaway25(group);a.scene.add(group);resident.set(id,group)
  if(rebake||!ATLAS[id]){
  if(a===env){for(let r of rigs)for(let o of [r.hero,r.car,r.sign,r.shadow,r.pointer])o.layers.set(1)}
  snapshotMap(a)
  if(a===env){for(let r of rigs)for(let o of [r.hero,r.car,r.sign,r.shadow,r.pointer])o.layers.set(0)}
  }
  pending.delete(id)
  for(let [k,v] of resident)if(resident.size>9&&lands[k]!==env&&!warmRooms.has(k)){
   lands[k].scene.remove(v);v.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})
   resident.delete(k)
  }
 }).catch(err=>{pending.delete(id);console.error(err)})
 pending.set(id,task);return task
}
async function buildRegions(){
 let loader=new T.TextureLoader()
 await Promise.all(Object.entries({...ART.images,...CAST.images}).map(async([k,b])=>{
  let t=mapsTex[k]=await loader.loadAsync('data:image/webp;base64,'+b)
  t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping
 }))
 await Promise.all(extraBoss.map(async k=>monsters[k]=await loadMesh(k)))
 for(let [key,raw] of Object.entries(REG.rooms)){
  let id=+key,{w,h}=raw,scene=new T.Scene()
  const a=lands[id]={scene,room:id,name:raw.name,raw,box:[0,w-1,0,h-1],points:[],blockers:[],obstacles:[],extended:true}
  let town=[12,17,120].includes(id)
  scene.background=new T.Color(id===231?0x385f71:town?0x666542:0x111b24)
  scene.add(new T.HemisphereLight(0xfff8ec,0xdac4a4,town?2.02:1.63))
  const sun=new T.DirectionalLight(0xffe3b5,2.26);sun.position.set(6,14,6);scene.add(sun)
  let map=txt[town?'dirt_path':id>=219?'pave':'cracked_earth'].clone()
  map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set((w+(town?36:0))/4,(h+(town?36:0))/4);map.needsUpdate=true
  node(scene,new T.PlaneGeometry(w+(town?36:0),h+(town?36:0)),new T.MeshLambertMaterial({map,color:town?0xdabe87:id>=219?0x758995:0x886857}),(w-1)/2,-.048,(h-1)/2).rotation.x=-PI/2
  buildOutpost(a,id)
  raw.doors.forEach((v,i)=>{
   a.points.push({...point('pass'+i,v.name,v.x,v.z,1.38),to:v.to,landing:v.land})
   chevron(scene,v.x,.71,v.z)
  })
  raw.sites.forEach(({kind,x,z})=>{
   const loot=kind==='cache'
   // Preserve named story markers, the teleport control, and the temporary
   // sockets consumed by pass and encounter setup. No generic town services.
   if(loot?!cacheAreas22.has(id):!socketNames22[id])return
   a.points.push(point(kind,loot?'物资箱':socketNames22[id],x,z,loot?.89:1.65))
   if(loot){
    a.crate=node(scene,new T.BoxGeometry(.59,.41,.48),new T.MeshStandardMaterial({color:0xffb541,map:txt.pave}),x,.22,z)
   }
  })

 }
}

// Additional locations are generated from the solid mask, with no extra collision.
function industrial(a,id,w,h){
 const sc=a.scene,brass=new T.MeshStandardMaterial({color:0xe09546,metalness:.36}),iron=new T.MeshStandardMaterial({color:0x334c58,roughness:.73})
 const light=new T.MeshBasicMaterial({color:id===232?0xff9656:0x79efff})
 const box=(x,y,z,u,v,b,m)=>node(sc,new T.BoxGeometry(u,v,b),m,x,y,z)
 const ring=(x,y,z,r,t,m)=>node(sc,new T.TorusGeometry(r,t,6,40),m,x,y,z)
 const post=(x,y,z,r,h,m)=>node(sc,new T.CylinderGeometry(r,r,h,14),m,x,y,z)
 const floor=(x,z,r,m)=>ring(x,.032,z,r,.038,m).rotation.x=PI/2
 sc.background=new T.Color(id===231?0x23506a:0x142631)
 if(id===232){
  post(11,.08,11,2,.15,iron)
  for(let r of [2,2.3,3.65])floor(11,11,r,r===2.3?brass:light)
  for(let x of [6,16])for(let z of [6,16]){
   post(x,1,z,.5,2,iron);post(x,1.95,z,.42,.23,light)
   box(x,.01,11,.11,.08,10,brass);box(11,.01,z,10,.08,.11,brass)
  }
  for(let z of [14,15,16,17])box(11,.023,z,1,.05,.07,light)
 }else if(id===230){
  a.rotors=[]
  for(let x of [6,13,20])for(let z of [8,13]){
   let wheel=new T.Group();sc.add(wheel);a.rotors.push(wheel);wheel.position.set(x,1.49,z);wheel.rotation.y=PI/2
   for(let k=0;k<4;k++)node(wheel,new T.BoxGeometry(1.6,.11,.14),brass,0,0,0).rotation.z=k*PI/4
   node(wheel,new T.TorusGeometry(.88,.095,6,26),iron,0,0,0)
   node(wheel,new T.SphereGeometry(.22,10,7),light,0,0,0)
  }
  for(let x of [6,13,20])for(let z of [4,11,17])if(a.raw.solid[x+w*z]==='1')post(x,.93,z,.3,1.8,brass)
 }else if(id===231){
  box(w/2,-.4,h/2,85,.2,68,new T.MeshStandardMaterial({color:0x23768b}))
  for(let x of [6,12,18,24]){
   let z=x%12===0?11.5:5.5
   box(x,.96,z,.82,.12,10,iron)
   for(let i=-4;i<=4;i++){box(x,1.05,z+i,.75,.08,.39,brass).rotation.y=.41}
   post(x,1,z,.48,2,iron);post(x,2,z,.39,.18,light)
  }
  for(let z of [-3,-2,h+2,h+3])box(w/2,-.27,z,w+10,.12,.03,light)
 }else{
  for(let x of [4,14]){
   post(x,1.6,6,.19,3.2,iron);post(x,3.3,6,.22,.25,light)
   for(let r of [.6,.94,1.25])ring(x,2.6,6,r,.051,brass).rotation.x=-.58
   post(x,.49,9,.6,1,brass)
  }
  for(let i=0;i<6;i++)box(6+i,.01,5,1,.05,.09,brass)
  floor(9,11,1.31,light)
 }
}

// Some shipped rooms contain only a collision grid. Build scenery from the
// final grid (after gate corrections), so the minimap and the walls agree.
function industrialShell25(a){
 const {solid,w,h}=a.raw, hangar=a.room===154, vault=a.room===150
 const stone=[],trim=[],lamps=[]
 const floorAt=(x,z)=>x>=0&&x<w&&z>=0&&z<h&&solid[x+w*z]==='0'
 for(let z=0;z<h;z++)for(let x=0;x<w;x++){
  const i=x+w*z
  if(floorAt(x,z)){
   if(hangar&&x===3&&z%2===0)for(const q of [-1,1])trim.push([x+.39*q,.002,z,.045,.012,.69,0xdca353])
   if(vault&&z%4===0&&x%3===1)trim.push([x,0,z,.23,.02,.23,0x665746])
   continue
  }
  const edge=floorAt(x,z+1), low=floorAt(x,z-1),side=floorAt(x-1,z)||floorAt(x+1,z)
  const y=low?.49:edge?1.48:side?.9:1.05
  const tone=hangar?0x465257:vault?0x796856:0x645e54
  stone.push([x,y*.5-.04,z,1,y,1,tone])
  trim.push([x,y-.02,z,.967,.07,.967,low?0x9a7953:0x383934])
  if(edge){
   trim.push([x,.19,z+.5,.995,.21,.06,0x353531],[x,1.18,z+.51,.99,.13,.055,hangar?0x95512b:0x574738])
   if(x%3===1||hangar){
    trim.push([x,1.125,z+.55,.7,.22,.12,0x282624])
    lamps.push([x,1.106,z+.62,.56,.075,.04,vault?0xb0ece8:0xffc269])
   }else trim.push([x+.38,.76,z+.49,.1,1.45,.14,0x905535])
  }
  if(side&&!low&&z%3===0)trim.push([x,y+.05,z,.93,.12,.16,0xc6843b])
 }
 const group=new T.Group();group.name='industrial-shell'
 for(const list of [stone,trim,lamps]){
  if(!list.length)continue
  const mat=list===lamps?new T.MeshBasicMaterial():new T.MeshLambertMaterial(list===stone?{map:txt.pave}:{})
  const inst=new T.InstancedMesh(new T.BoxGeometry(),mat,list.length)
  list.forEach(([x,y,z,w,h,d,c],j)=>{
   dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(0,0,0);dummy.updateMatrix()
   inst.setMatrixAt(j,dummy.matrix);inst.setColorAt(j,new T.Color(c))
  })
  group.add(inst)
 }
 a.scene.add(group)
 const floor=a.scene.children.find(o=>o.isMesh&&o.geometry.type==='PlaneGeometry')
 if(floor){floor.material.color.set(hangar?0x8d8577:0x9b8873);const tile=txt.pave.clone();tile.wrapS=tile.wrapT=T.RepeatWrapping;tile.repeat.set(w/4,h/4);tile.needsUpdate=true;floor.material.map=tile}
 a.radar=null
}
