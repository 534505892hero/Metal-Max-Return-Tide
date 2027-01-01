// Build vertical passages only after destination, vehicle rules and floor numbers
// have been resolved. The same model is shared across all matching landings.
function installLandings23(){
 const caves=new Set([137,138,139,140,141,142,143,300,254,255,280,281,282,283,292])
 const homes=new Set([2,3,5,6,15,16,29,222,116,117])
 const shop=new Set([37,38,39])
 lands.forEach((a,id)=>{
  for(const p of a.gates){
   if(p.lift23){p.surface23='lift';continue}
   if(!p.rise23&&!(shop.has(id)&&shop.has(p.to)))continue
   const vehicle=mayDrive(id)&&mayDrive(p.to)&&!p.onFoot
   const terrain=caves.has(id)||caves.has(p.to)?'rock':homes.has(id)&&homes.has(p.to)?'house':'works'
   const kind=p.surface23=Space23.route({terrain,vehicle,lift:shop.has(id)&&shop.has(p.to)})
   let up=(p.rise23||Math.sign(p.to-id))>0
   if((id===37||id===38||id===39)&&shop.has(p.to))up=p.to>id
   const ramp=kind==='rock'||kind==='road'
   const label=kind==='lift'?'货梯':ramp?(up?'上坡':'下坡'):(up?'上楼梯':'下楼梯')
   const room=p.name.replace(/^[上下]楼梯 · /,'').replace(/ · (步行|徒步)$/,'')
   p.name=label+' · '+room+(p.onFoot?' · 步行':'')
   p.rise23=up?1:-1
   const g=passageMesh23(kind,up,vehicle)
   g.position.set(p.x,.02,p.z)
   g.userData={stairs:p.rise23,kind,vehicle}
   a.scene.add(g)
  }
  if(a.rockWall23)clearRocks23(a)
 })
}
function clearRocks23(a){
 // Keep the wall's outer face and trim only the stones crossing the ramp.
 const wall=a.rockWall23,mat=new T.Matrix4(),bounds=new T.Box3()
 const gates=a.gates.filter(p=>p.surface23==='rock')
 a.trims23=0
 for(let i=0;i<wall.count;i++){
  wall.getMatrixAt(i,mat)
  const x=mat.elements[12],z=mat.elements[14]
  for(const g of gates){
   const dx=x-g.x,dz=z-g.z
   if(abs(dx)>2.3||abs(dz)>2.3)continue
   bounds.copy(wall.geometry.boundingBox).applyMatrix4(mat)
   if(bounds.min.x>=g.x+.85||bounds.max.x<=g.x-.85||bounds.min.z>=g.z+.98||bounds.max.z<=g.z-.98)continue
   const side=abs(dx)>=abs(dz)
   if(side)mat.elements[12]+=dx>0?g.x+.85-bounds.min.x:g.x-.85-bounds.max.x
   else mat.elements[14]+=dz>0?g.z+.98-bounds.min.z:g.z-.98-bounds.max.z
   wall.setMatrixAt(i,mat);a.trims23++
  }
 }
 wall.instanceMatrix.needsUpdate=true;wall.computeBoundingSphere()
}
function passageMesh23(kind,up,vehicle){
 return foundry10('passage23/'+kind+'/'+up+'/'+vehicle,part=>{
  const box=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>part('slab',c,x,y,z,w,h,d,rx,ry,rz)
  if(kind==='lift'){
   box(0x3e403b,0,.04,0,1.56,.09,1.45)
   for(let i=-1;i<=1;i++)box(0x827864,i*.438,1,-.66,.42,1.94,.12)
   for(const x of [-.74,.74]){
    box(0x524a3b,x,1.04,-.45,.14,2.08,.56)
    box(0x302d29,x,.85,-.13,.18,.31,.09)
    box(0xc78837,x,.9,-.078,.08,.087,.032)
   }
   box(0x34312e,0,2,-.45,1.64,.18,.56)
   for(let n=-3;n<=3;n++)box(0xbb8a49,n*.206,2,-.164,.105,.123,.024,0,0,-.45)
   return
  }
  if(kind==='wood'||kind==='steel'){
   const wood=kind==='wood',support=wood?0x583c2a:0x40413b,edge=wood?0xb6824b:0x9e8768
   const step=wood?[0x86562f,0x98643e,0x895d3a]:[0x62645c,0x70716b,0x64655f]
   const rise=up?.131:.062,sign=up?1:-1
   box(0x29251e,0,.014,0,1.24,.048,1.52)
   for(let i=0;i<7;i++){
    const z=(3-i)*.209*sign,h=.092+i*rise
    box(support,0,h*.5,z,1.07,h,.212)
    for(const t of [-1,1])box(step[(i+(t+1)/2)%3],0,h,z+t*.055,1.13,.062,.104)
    box(edge,0,h-.02,z+.104*sign,1.13,.055,.025)
    for(const x of [-.455,.455])part('pin',0x302e25,x,h+.032,z,.032,.007,.032)
   }
   for(const x of [-.574,.574]){
    for(let i of [0,3,6]){
     const z=(3-i)*.209*sign,h=.092+i*rise+.43
     box(support,x,h*.5,z,.084,h,.089);box(edge,x,h,z,.11,.061,.109)
    }
    box(wood?0x734928:0x514b3d,x,.529+3*rise,0,.099,.078,Math.hypot(1.43,6.84*rise),sign*Math.atan(rise/.209))
   }
   return
  }
  const rocky=kind==='rock',W=vehicle?1.69:1.28
  const slope=up?.32:.115,tilt=Math.atan(slope)
  const y=z=>.049+(.92-z)*slope
  // One continuous grade. Track impressions, fine aggregate and verge rocks
  // sit on the grade; no risers or luminous strips on a tank route.
  box(rocky?0x75644e:0x766d5b,0,y(0)-.344,0,W,.68,1.98,tilt)
  let seed=1422,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const stone=rocky?new T.DodecahedronGeometry(.5):null
  if(rocky){
   if(!stone.index)stone.setIndex(Array.from({length:stone.attributes.position.count},(_,i)=>i))
   // Broken shoulders and loose scree continue the rock cut down to the floor.
   for(let j=0;j<38;j++){
    const x=(rand()-.5)*W*1.34,z=.68+rand()*.54
    part(stone,j%2?0x756348:0x8c7458,x,.009,z,.09+rand()*.16,.022+rand()*.06,.11+rand()*.13,0,rand()*3)
   }
   for(let i=0;i<6;i++){
    const x=(i-2.5)*W/5,z=-.9-rand()*.105
    part(stone,up?0x76614b:0x493d2a,x,y(z)*.39,z,.44,y(z)*1.2,.48,.08,rand()*2)
   }
  }
  for(let j=0;j<58;j++){
   const z=rand()*1.82-.91,x=(rand()-.5)*W*.92
   box(j%3?0x685941:0x918368,x,y(z)+.021,z,.03+rand()*.115,.011,.025+rand()*.046,tilt,0)
  }
  for(const side of [-1,1]){
   const x=side*W*.489
   if(rocky){
    for(let i=0;i<10;i++){
     const z=i*.194-.87,h=(.24+rand()*.23)*(up?.73:1.24)
     const X=x+side*rand()*.16
     part(stone,[0x85775a,0x695e45,0x97805d,0x615037][i%4],X,y(z)+h*.07,z,.32+rand()*.25,h*1.24,.29+rand()*.26,.34,rand()*3,.44*side)
     part(stone,0x706347,X+side*.069,y(z)*.42,z,.43+rand()*.19,y(z)*1.36,.56,.18,rand()*3)
     if(i%2)part(stone,0x8a794e,X,y(z)+h*.34,z,.224,.129,.27,.2,rand()*3)
     part(stone,0x9c896a,x-side*.134,y(z)+.027,z,.094,.082,.11)
    }
   }else box(0x48443a,x,y(0)+.066,0,.115,.15,1.94,tilt)
   if(vehicle){
    const X=side*.436
    box(0x504430,X,y(0)+.028,0,.236,.013,1.85,tilt)
    for(let j=0;j<15;j++){
     const z=.84-j*.12
     box(rocky?0x665741:0x665f51,X,y(z)+.04,z,.223,.01,.046,tilt)
    }
   }
  }
  stone?.dispose()
  if(!up){
   for(let j=0;j<5;j++)box([0x463e30,0x382f24,0x2b261e,0x231e1a,0x191816][j],0,y(-.46-.096*j)+.05,-.46-.096*j,W-.19,.021,.104,tilt)
  }
 })
}
