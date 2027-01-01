// Visual fixtures and collision use the same local coordinate system.
const finish5=new Map(),wood5=0x744636,iron5=0x293e4e,gold5=0xffac48
function block5(g,c,w,h,d,x,y,z,lit=false){
 const key=c+':'+lit
 if(!finish5.has(key))finish5.set(key,lit?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.61,metalness:c===gold5?.44:.12}))
 const o=node(g,box5,finish5.get(key),x,y,z);o.scale.set(w,h,d);return o
}
const box5=new T.BoxGeometry()
function treasure5(a,p){
 const g=new T.Group(),lid=new T.Group()
 a.scene.add(g);g.position.set(p.x,.024,p.z);p.actor=g;p.lid=lid
 g.add(lid);lid.position.set(0,.38,-.29)
 block5(g,iron5,.83,.086,.61,0,.045,0)
 block5(g,0x251c18,.72,.06,.5,0,.115,0)
 for(let d of [-1,1]){
  block5(g,wood5,.8,.29,.06,0,.222,d*.26)
  block5(g,wood5,.065,.3,.51,d*.371,.224,0)
  block5(g,gold5,.835,.038,.045,0,.35,d*.275)
  for(let x of [-.292,.292]){
   block5(g,iron5,.076,.333,.04,x,.204,d*.29)
   for(let y of [.11,.3])block5(g,gold5,.03,.029,.019,x,y,d*.316)
  }
 }
 for(let i=0;i<7;i++){
  let r=(i-3)*.4,z=.29+.27*sin(r),y=.04+.17*cos(r)
  block5(lid,i%2?0x764539:0xad5a2f,.8,y,.114,0,y/2,z)
  for(let x of [-.29,.29])block5(lid,iron5,.079,y+.019,.123,x,y/2,z)
 }
 block5(lid,gold5,.18,.159,.038,0,.015,.61)
 block5(lid,0x322829,.046,.066,.014,0,.02,.637)
 for(let x of [-.23,.23])block5(g,gold5,.106,.075,.088,x,.38,-.28)
 a.obstacles.push({x:p.x,z:p.z,w:.49,h:.39,kind:'chest'})
}
function openBox5(p,on){
 p.lid.rotation.x=on?-1.84:0
 p.name=on?'已开启':p.id==='cache'?(p.originalTitle||'物资箱'):'调查宝箱'
}
function stairs5(a,p){
 const g=new T.Group();g.position.set(p.x,.02,p.z);a.scene.add(g)
 const lift=p.id==="freight15"||p.id==="freight"||[149,150,216].includes(a.room)&&[149,150,216].includes(p.to)
 const up=p.id==='up'||([137,138,139,140,141,142,143,153,154].includes(a.room)?p.to<a.room:p.to>a.room)
 if(lift){
  p.lift23=true;g.userData.lift23=true
  block5(g,iron5,1.47,.07,1.22,0,.02,0)
  for(let i of [-1,1]){
   block5(g,0x536778,.15,1.85,.77,.69*i,.94,-.19)
   block5(g,0x779298,.59,1.74,.1,.31*i,.87,-.53)
   block5(g,0xb7eff1,.04,1.41,.04,.56*i,.94,-.454,true)
  }
  block5(g,iron5,1.54,.25,.89,0,1.94,-.19)
  block5(g,0xa0ffe6,.4,.082,.05,0,1.94,.27,true)
  p.name='电梯 · '+p.name
 }else{
  p.rise23=up?1:-1
  g.removeFromParent()
  p.name=(up?'上楼梯 · ':'下楼梯 · ')+p.name.replace(/^[上下]层 [↑↓]$/,'通道')
 }
}
function stakes5(a,x,z){
 const g=new T.Group();a.scene.add(g);g.position.set(x,a===lands[1]?landY(x,z):0,z)
 for(let d of [-1,1]){
  block5(g,wood5,.14,.72,.17,.43*d,.34,0)
  block5(g,0xf3c359,.159,.12,.186,.43*d,.56,0)
 }
 for(let y of [.14,.46])block5(g,0xa77345,.92,.094,.11,0,y,0)
 a.stakes.push([x,z])
}
// MK-03. Keep the original mesh pivot and pick radius. Three cached colourways,
// each composed of a weathered metal batch and a single unlit instrument batch.
function supplyCabinet20(point,area){
 const kind=point.val.split(':')[0],actor=point.actor
 const items=kind==='items',armor=kind==='armor'
 const paint=items?0xe29228:armor?0x758749:0xb34534
 const rim=items?0xffca59:armor?0xb0bd76:0xe3764d
 const ink=items?0x6e3b18:armor?0x38442c:0x592521
 const group=build11('kiosk20',items?'standard':armor?'ranger':'red',true,({p,panel,box,line,strip,louver,iron,steel,edge,black,bronze})=>{
  const slate=0x263039,tar=0x0b1218,ivory=0xffefcb,safety=0xffad32
  const bolt=(x,y,z)=>p('nut',edge,x,y,z,.029,.029,.014,PI/2)
  // Repaired side armour, old corner protectors, bolted feet and orange grab rails.
  panel(black,0,-.665,0,.79,.145,.603,.05)
  panel(ink,0,-.006,0,.802,1.274,.58,.032)
  panel(paint,0,-.008,.004,.815,1.211,.594,.027)
  for(const d of [-1,1]){
   box(iron,d*.376,-.01,.294,.052,1.21,.046)
   box(steel,d*.38,.267,.315,.025,.46,.024)
   for(const y of [-.53,.46]){
    box(slate,d*.4,y,-.061,.058,.106,.424)
    box(steel,d*.4,y+.035,-.061,.059,.018,.426)
   }
   line(0xb46521,[[d*.4,-.381,.178],[d*.447,-.313,.178],[d*.447,.296,.178],[d*.4,.354,.178]],.037)
   for(const y of [-.555,.503])bolt(d*.376,y,.326)
  }
  // Viewed from above: vent slats, welded lid, power cable, caged blue crystal.
  panel(iron,0,.592,0,.853,.123,.64,.041)
  panel(paint,0,.647,0,.835,.056,.605,.052)
  louver(-.136,.683,-.012,.369,.31,6)
  for(const z of [-.218,.206])box(rim,-.131,.677,z,.421,.016,.027)
  panel(slate,.217,.678,0,.226,.043,.405,.054)
  p('nut',steel,.217,.706,-.031,.179,.035,.179)
  p('nut',tar,.217,.722,-.031,.141,.018,.141)
  p('gem',0x33c9ff,.217,.763,-.031,.114,.102,.114,0,0,-.18,true)
  p('gem',0xacffff,.235,.77,.007,.066,.071,.074,0,0,.24,true)
  for(const d of [-1,1])box(steel,.217+.078*d,.723,-.022,.017,.062,.197)
  line(0x87451e,[[.217,.706,.082],[.211,.712,.218],[.06,.711,.233],[-.041,.687,.151]],.024)
  // Luminous crest and sign match the field supply, plating and ammunition cabinets.
  box(ink,0,.547,.304,.71,.146,.043)
  box(paint,0,.553,.328,.683,.118,.025)
  for(const d of [-1,1]){
   box(tar,d*.236,.556,.347,.205,.073,.02)
   strip(0xffaf30,d*.236,.556,.36,.177,.044,.013)
   strip(0xffec97,d*.236,.56,.368,.147,.017,.008)
  }
  if(items){
   strip(ivory,0,.555,.353,.131,.036,.015)
   strip(ivory,0,.555,.354,.042,.113,.016)
  }else if(armor){
   for(let n=0;n<2;n++)for(const d of [-1,1])box(ivory,d*.029,.54+n*.046,.355,.08,.023,.011,0,0,d*.39,true)
  }else{
   for(let n=-1;n<=1;n++)strip(ivory,n*.046,.552,.355,.026,n?.069:.099,.012)
  }
  // Recessed shop window: six product silhouettes, racks, a tinted specular edge.
  box(slate,-.091,.132,.315,.521,.69,.047)
  box(0x142932,-.091,.133,.342,.486,.633,.012)
  for(let r=0;r<2;r++){
   const y=-.025+.297*r
   for(let i=0;i<3;i++){
    const x=-.244+i*.152
    if(items){
     const c=[0xe09d41,0x94a56c,0x9b4433,0xd89e45,0xca7d39,0x748f53][r*3+i]
     p('pin',c,x,y,.362,.09,.14,.06)
     box(i===2?steel:ivory,x,y+.086,.36,.059,.042,.047)
     strip(i===2?0xff9a40:0xffedc7,x,y-.006,.39,.081,.047,.009)
    }else if(armor){
     for(let j=0;j<3;j++)box(j===2?0xaeb0a2:0x778587,x,y-.065+j*.069,.366,.124,.049,.041,.15)
     box(0xc79857,x,y,.39,.024,.198,.012)
    }else{
     p('pin',0xe5ac5b,x,y-.027,.366,.066,.137,.056)
     p('cone',i===1?0xd8dad6:0xd45232,x,y+.076,.366,.065,.07,.055)
     box(0xffce62,x,y-.079,.39,.071,.022,.012)
    }
   }
   box(steel,-.091,y-.131,.362,.478,.035,.067)
   strip(0x8fcbce,-.091,y+.127,.383,.433,.013,.009)
  }
  box(0x557880,-.323,.132,.384,.016,.595,.016)
  // CRT readout with scanline, coin acceptor and hardened keypad.
  box(ink,.255,.121,.317,.184,.69,.069)
  box(slate,.255,.148,.352,.168,.62,.043)
  box(black,.255,.325,.374,.151,.182,.024)
  strip(0x227160,.255,.33,.387,.127,.139,.008)
  for(let i=0;i<3;i++)strip(0x9dff9e,.249,.368-i*.037,.394,i===1?.057:.084,.013,.009)
  box(steel,.256,.139,.375,.098,.118,.035)
  box(tar,.256,.141,.394,.027,.088,.006)
  for(let i=0;i<6;i++)box(i===5?safety:edge,.224+.062*(i%2),.011-.065*floor(i/2),.378,.044,.043,.026)
  // Reinforced return hatch with hazard paint, uneven chips and exposed primer.
  box(iron,0,-.411,.312,.707,.344,.061)
  box(tar,0,-.408,.347,.615,.237,.019)
  box(0x394445,0,-.369,.364,.548,.128,.032,-.19)
  box(steel,0,-.542,.367,.654,.047,.073)
  box(tar,0,-.268,.356,.692,.067,.034)
  for(let i=0;i<7;i++)box(safety,(i-3)*.095,-.268,.378,.048,.065,.018,0,0,-.41)
  for(let i=0;i<10;i++)box(i%3?0x9c5f36:edge,i%2?.364:-.373,.41-i*.097,.329,i%3?.029:.016,i%4?.015:.044,.009,0,0,.21*i)
 })
 // Reuse the existing event object so the original line-of-sight margin is unchanged.
 const [body,lamps]=group.children
 actor.clear()
 actor.geometry=body.geometry;actor.material=body.material
 actor.add(lamps);actor.userData.mk20=kind
 point.h=1.98 // keep the label above the crystal in the normal overhead view
 area.obstacles.push({kind:'vendor',x:point.x,z:point.z,w:.48,h:.41})
}
// Several room meshes include old dummy dispensers half a tile behind the
// usable ones. Keep their footprint as a low power pack. Do not touch any
// vertex unless dimensions, part count and paint match the original cabinet.
function supplyPack20(group,area){
 const id=area.room
 if(![11,22,32,121,144].includes(id))return
 const size=id===144?.8:1
 const sites=EVENTS.actors.filter(r=>r[0]===id&&EVENTS.vendors[r[6]])
 const fitted=[]
 for(const row of sites){
  const x=row[7],z=row[8]-(id===32?.42:0)
  for(const node of group.children){
   if(!node.isMesh||node.material.map)continue
   const g=node.geometry,{position:v,color:c}=g.attributes,ids=[]
   let metal=0
   for(let i=0;i<v.count;i++){
    if(abs(v.getX(i)-x)>.438*size||abs(v.getZ(i)-z)>.43*size||v.getY(i)<0||v.getY(i)>1.39*size)continue
    ids.push(i);if(c.getX(i)===801/4096)metal++
   }
   if(ids.length!==1260||metal!==576)continue
   const index=g.index.array,mark=new Set(ids)
   let faces=0
   for(let i=0;i<index.length;i+=3){
    const n=Number(mark.has(index[i]))+Number(mark.has(index[i+1]))+Number(mark.has(index[i+2]))
    if(n>0&&n<3){faces=-1;break}
    if(n===3)faces++
   }
   if(faces!==980)continue
   for(const i of ids){
    const red=c.getX(i)*4096
    v.setY(i,v.getY(i)*.46)
    if(red===2064)c.setXYZ(i,.091,.105,.108)
    else if(red===801)c.setXYZ(i,.36,.154,.045)
    else c.setXYZ(i,.043,.057,.065)
   }
   fitted.push(row);break
  }
 }
 group.userData.packs20=fitted.length
 // The original glass is a separate quad per cabinet in these three rooms.
 if([11,22,121].includes(id)&&fitted.length===sites.length)for(const node of group.children){
  const g=node.geometry,v=g?.attributes?.position
  if(!node.material?.map||v?.count!==4*sites.length||g.index?.count!==6*sites.length)continue
  if(sites.every(row=>{
   let n=0
   for(let i=0;i<v.count;i++)if(abs(abs(v.getX(i)-row[7])-.36)<.003&&abs(v.getZ(i)-row[8]-.48)<.003&&abs(abs(v.getY(i)-.88)-.36)<.003)n++
   return n===4
  }))node.visible=false
 }
}
function install5(){
 for(const [i,a] of lands.entries())if(a){
  a.stakes=[]
  a.obstacles??=[]
  for(const p of a.points){
   if(i===6&&(p.id==='6_0'||p.id==='6_1')){
    p.x=p.lx=p.id==='6_0'?7.5:8
    p.z=p.lz=p.id==='6_0'?3:11
    p.actor.position.set(p.x,.01,p.z)
   }
   if(p.id==='cache'){
    if(a.crate)a.crate.removeFromParent()
    p.originalTitle=p.name;treasure5(a,p);a.crate=p.actor
   }
   if(p.id.startsWith('coin')&&p.actor){
    if(EVENTS.vendors[p.val])supplyCabinet20(p,a)
    else cabinet5(p,a)
   }
   if(p.id.startsWith('drawer')||['bed','pot','control','closet'].includes(p.id)){
    const bed=p.id==='bed'
    a.obstacles.push({kind:'prop',x:p.x,z:p.z,w:bed?.48:.4,h:bed?.74:.31})
   }
  }
  for(const [x,z] of atlas6[i]?.[1]||[])if(a.noCars.has(cell6(x,z))&&mayDrive(i)&&!a.gates.some(g=>inGate(g,x,z,.4)))stakes5(a,x,z)
  if(i===139)stakes5(a,25,25)
  for(const p of a.gates){
   if(i>=137&&i<=143&&p.to>1||i===2&&p.id==='up'||i===5&&p.id==='up'||[3,6].includes(i)&&p.id==='leave'||i>=12&&p.to>=12&&!townZones.has(i)&&!townZones.has(p.to)&&p.to<230&&i<230)stairs5(a,p)
   if((i===0||townZones.has(i))&&!mayDrive(p.to)&&p.to>1){
    p.onFoot=true
    stakes5(a,p.x,p.z+.41)
   }
  }
  if(i===1){
   const door=a.gates.find(p=>p.to===12)
   const lookout=a.gates.find(p=>p.to===113);if(lookout)stakes5(a,lookout.x,lookout.z+.58)
   if(door){door.onFoot=true;stakes5(a,door.x,door.z+.73)}
  }
 }
}
const driving5=()=>s.team.some(u=>u.joined&&u.ride)||!!s.tow
function propSolid5(x,z){
 if(s.area===1||!env||belts6[s.area]?.has(cell6(x,z)))return false
 if(env.obstacles.some(o=>o.kind&&abs(x-o.x)<o.w&&abs(z-o.z)<o.h))return true
 const mask=FURNITURE[s.area]
 return !!mask&&!env.gates.some(g=>inGate(g,x,z,.37))&&mask[round(x*4)+round(z*4)*env.raw.w*4]==='1'
}
function barrier5(x,z){
 return driving5()&&carBarrier7(x,z)
}
function carBarrier7(x,z){
 if(env.noCars?.has(cell6(x,z))||belts6[s.area]?.has(cell6(x,z)))return true
 if(s.area===139&&abs(x-25)<.7&&abs(z-25)<.32)return true
 return env.gates.some(g=>g.onFoot&&inGate(g,x,z,.035))
}
function caveGroup5(zone){
 const [profile,slots]=dungeonTable.zones[zone],data=dungeonTable.profiles[profile],group=[],cum=[]
 let total=0
 slots.forEach((id,i)=>{if(id&&!(i>=10&&(id==='1'&&s.jobs.north>=2||id==='2'&&(s.jobs.ape>=2||zone!=='3C'))))total+=data.weights[i];cum.push(total)})
 if(!total)return []
 let pick=floor(Math.random()*total),k=cum.findIndex(v=>v>pick)
 for(let m=0;m<3&&k>=0&&slots[k];m++){
  const id=slots[k]
  if(k>=10){group.push(...(dungeonTable.presets[id]||[]));break}
  const count=data.counts[k][floor(Math.random()*8)],mix=data.mix[k]
  for(let n=0;n<count;n++)group.push(id)
  if(group.length>=6||!mix.length||floor(Math.random()*256)>=mix[0])break
  k=mix[1+floor(Math.random()*4)]
 }
 return group.slice(0,6)
}
function caveStep5(d){
 const i=s.area,zone=dungeonTable.caves['rom_'+i]
 if(!zone||director.active||battle)return false
 const north=i>=140&&i<=143,ride=s.team[0].ride
 if(!north&&!ride&&s.team[0].hp<20)return false
 if(i===139&&s.x>=15.5&&s.x<33.5&&s.z>=14.5&&s.z<28.5||i===137&&s.z<4.5)return false
 if(env.gates.some(p=>dist(p)<(north||i===154?2:4))||env.points.some(p=>!p.to&&!p.off&&dist(p)<1.4))return false
 const c=s.cave??={}
 if(c.area!==i||c.ride!==ride)Object.assign(c,{area:i,ride,walk:0,step:i===143?16:0,chance:0,left:i===139&&!ride?22+floor(Math.random()*8):15+floor(Math.random()*7)})
 if((c.walk+=d)<1)return false
 c.walk-=1
 if(north){
  if(c.step<northRates.length&&Math.random()*256>=c.chance+1){c.chance=(c.chance+northRates[c.step++])&255;return false}
  c.step=c.chance=0
 }else if(--c.left>0)return false
 c.left=(ride?32:40)+floor(Math.random()*9)
 const group=caveGroup5(zone)
 if(!group.length)return false
 if(i===143&&group.filter(k=>k==='fire_ape').length===4)return encounter15('north')
 fight({random:true,group,zone});return true
}
let wolfBody5,wolfMixer5,wolfRest5,wolfRun5
async function wolfSetup5(){
 const gltf=await new GLTFLoader().parseAsync(bytes(WOLF_BODY).buffer,'')
 const body=gltf.scene,box=new T.Box3().setFromObject(body),height=box.max.y-box.min.y
 body.scale.multiplyScalar(1.62/height);body.position.y=-box.min.y*1.62/height
 wolfBody5=new T.Group();wolfBody5.add(body);wolfMixer5=new T.AnimationMixer(body)
 wolfRest5=wolfMixer5.clipAction(gltf.animations.find(c=>c.name==='Idle')).play()
 wolfRun5=wolfMixer5.clipAction(gltf.animations.find(c=>c.name==='Running')).play()
 wolfRun5.weight=0;body.traverse(o=>{if(o.isMesh){
  o.frustumCulled=false
  // The Android material uses the albedo texture alone. The GLB also carries a black vertex mask.
  o.material.vertexColors=false;o.material.needsUpdate=true
 }})
 wolfMixer5.update(.33);dress13(body,3);cape5(body);lands[139].scene.add(wolfBody5);wolfBody5.position.set(21,-90,21)
}
function redActor5(){
 wolfBody5.position.set(23,0,24);wolfBody5.visible=true;env.scene.add(wolfBody5)
 return temp(wolfBody5)
}
// One pleated cloth mesh. The collar tracks the animated neck and the hem lags the stride.
let mantle5,neck5
const collar5=new T.Vector3()
function cape5(body){
 neck5=body.getObjectByName('mixamorig_Neck')
 const pos=[],col=[],tri=[],c=new T.Color()
 for(let j=0;j<=14;j++)for(let i=0;i<=16;i++){
  const t=j/14,x=i/8-1,fold=cos(x*PI*3.5),k=j*17+i
  pos.push(x*(.265+t*.17),-.79*t+.042*t*t*fold,-.095-.18*t-.14*t*t-.052*fold*(.35+t)+x*x*.064)
  c.setHex(j===13||i===1||i===15?0xd49749:j===14?0x54131c:0xab1b24).multiplyScalar(.86+fold*.11)
  col.push(c.r,c.g,c.b)
  if(i&&j)tri.push(k-18,k-1,k,k-18,k,k-17)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(tri);g.computeVertexNormals()
 mantle5=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.95}));wolfBody5.add(mantle5)
}
function drape5(){
 if(!neck5)return
 neck5.getWorldPosition(collar5)
 wolfBody5.worldToLocal(collar5)
 mantle5.position.copy(collar5);mantle5.position.y+=.025
 mantle5.rotation.x=.04+wolfRun5.weight*(.29+.063*sin(wolfRun5.time*17))
}
