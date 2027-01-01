// World decoration is deterministic and never consumes the gameplay random stream.
function shoreWall25(x,z){
 const inside=(x,z)=>abs(x-144)<1.02&&z>242.02&&z<243.48
 return inside(x,z)&&(!inside(s.x,s.z)||abs(x-144)+abs(z-242.75)<abs(s.x-144)+abs(s.z-242.75))
}
function approach25(area){
 const strip=salvo24.line=foundry10('sightline25',p=>{
  for(let n=-6;n<=6;n++){
   const x=106+n*.51
   p('slab',0xd3924a,x,landY(x,182)+.024,182,.27,.02,.122)
  }
  for(const k of [-1,1]){
   for(let i=0;i<6;i++){
    const x=106+k*(3.25-.16*i),z=181.7-i*.96,y=landY(x,z)
    p('slab',0x5d4934,x,y+.32,z,.105,.77,.103)
    p('slab',0xffac41,x,y+.69,z,.19,.106,.17,0,0,0,true)
    p('nut',0x72503a,x,y,z,.58,.325,.45,.2,i,.15)
    for(let n=-1;n<2;n++)p('slab',0xe6bb64,106+k*(.26+n*.14),landY(106,z-.12)+.035,z+.11*n,.19,.04,.096,0,-.61*k)
   }
   for(const i of [-1,1]){
    const x=106+k*1.68
    p('slab',0x4b4035,x+i*.115,.65,176.5,.071,1.12,.083)
    p('slab',0xed6433,x+i*.115,1.18,176.5,.106,.14,.147,0,0,0,true)
   }
   for(let n=0;n<6;n++){
    const x=118.58+n*.87
    p('slab',n%2?0xe8b95d:0x574332,x,landY(x,169)+.045,169+.453*k,.69,.093,.076)
   }
  }
 })
 const scar=salvo24.rubble=foundry10('iron25',p=>{
  for(let j=0;j<43;j++){
   const x=106+sin(j*33)*3.45,z=175.65+cos(j*4)*.85
   p('nut',j%4===0?0x923719:0x312822,x,.21,z,.33,.39,.6,j,j*3,.37)
  }
 })
 scar.visible=false
 area.scene.add(strip,scar)
}
function detailMark25(root,g,type){
 const id=g.to,palette=[0x6e3f2a,0x536966,0x834038,0x98673b],shade=palette[id%4]
 const roof=foundry10('roof25/'+id+'/'+type,p=>{
  if(type==='seaside'){
   p('slab',0x7f3021,0,.068,1.5,.87,.041,.54)
   p('slab',0x5e4832,0,1.32,1.184,1.04,.066,.52,.13);return
  }
  if(type==='town'||type==='tower'||type==='factory'||type==='ruin'){
   const high=type==='ruin'?3.04:1.87
   const h=((id*7)%6)*.163
   const iron=0x3e3934
   if([0,17,240,259,233,249].includes(id)){
    const x=id%2?-1.1:1.06
    for(let j of [-1,1])p('slab',iron,x+.243*j,high+.42,-.63,.086,.94+h,.098)
    p('rim',shade,x,high+.81+h,-.63,.91,.74,.91)
    p('rim',0xddd0a5,x,high+.87+h,-.63,.94,.085,.94)
    p('cone',iron,x,high+1.34+h,-.63,1.08,.41,1.08)
   }else if([12,257,263,230,264].includes(id)){
    p('slab',0x55351c,-1,high+.64+h,0,.13,1.54+h,.13)
    p('rod',0xcfa966,-1,high+1.13+h,.22,.27,.28,.27,PI/2)
    for(let j=0;j<4;j++){
     const t=.48+PI*.5*j
     p('slab',0xbcb8a1,-1+.45*cos(t),high+1.13+h+.45*sin(t),.16,.77,.143,.056,0,0,t)
    }
   }else if([258,260,262,113].includes(id)){
    for(let i=0;i<2;i++)p('rim',0xb2ac94,1.04,.98+high+.42*i,-.51,.56-.13*i,1.91,.56-.13*i)
    p('cone',shade,1.04,2.44+high,-.51,.57,.48,.57)
   }else{
    for(let i=-1;i<=1;i++)for(let j=0;j<3;j++)p('slab',0x3e5563,.88+.314*i,high+.37+j*.104,-.26*j,.298,.067,.269,.38)
   }
  }
  if(type==='cave'){
   for(let j=0;j<2+id%4;j++)p('gem',id%2?0xa67232:0x258996,1.16-.16*j,1.4,-.49,.22,.51+.29*sin(j*4),.24,0,j,.14*j,j===1)
  }
 })
 root.add(roof)
}
function dressRooms25(){
 for(const a of lands)if(a)for(const p of a.gates||[]){
  p.name=p.name.replace(/\s*·\s*(步行|徒步)$/,'')
  if(a===lands[0]&&p.to===2)p.name=p.id==='side'?'修车厂 · 侧门':'老爹修车厂'
 }
 for(const id of [2,3,7,10,11,137,138,139,140,141,142,143,144,145,146]){
  const a=lands[id];if(!a)continue
  const geom=foundry10('dressing25/'+id,p=>{
   const brass=0xd69e4b,black=0x39312b,cream=0xddd6b9
   if(id===2||id===146){
    const car=a.points.find(q=>q.id==='jeep')
    const x=car?.x??6,z=car?.z??11
    for(let k of [-1,1]){
     for(let i=-5;i<=5;i++)p('slab',i%2?brass:black,x+k*.93,.029,z+i*.24,.18,.04,.21,0,.14*k)
     p('slab',cream,x,.028,z+k*1.35,2.04,.034,.062)
    }
    if(id===146){
     for(let n=0;n<2;n++){
      const u=x-.304+.612*n,v=z+.95
      for(const j of n?[0,1,2,4,5]:[0,2,3,4,5,6]){
       const vertical=j>=3
       p('slab',0xffc462,u+(vertical?(j%2?-.18:.18):0),.051,v+(vertical?j<5?-.21:.21:(j-1)*.42),vertical?.083:.421,.043,vertical?.39:.093,0,0,0,true)
      }
     }
    }
   }
   if(id===11){
    for(let j=0;j<5;j++){
     p('slab',j%2?0x704936:0x986a42,4.53,.812,10.84+j*.077,2.14,.043,.076)
    }
    for(let j=0;j<3;j++){
     p('slab',0x614732,3.84+j*.692,.46,11.21,.676,.51,.084)
     p('slab',brass,3.84+j*.692,.514,11.27,.233,.064,.069)
     p('slab',cream,3.86+j*.613,.85,11.03,.36,.024,.24,0,.19*j)
    }
   }
   if(id===7){
    for(let j=0;j<7;j++){
     p('slab',j%2?0x7d5333:0x8f623e,5,.764,3.63+j*.096,3.25,.055,.092)
    }
    for(let j=-1;j<=1;j++){
     p('slab',0xcdb793,5+j*.83,.801,3.97,.418,.016,.307,0,.31*j)
     p('slab',0x5c402b,5+j*.83,.818,3.97,.253,.02,.034,0,.31*j)
    }
   }
   if(id===10){
    for(const k of [-1,1]){
     p('slab',black,7+k*1.57,.97,8.1,.104,1.94,.117)
     p('slab',0x83ffb8,7+k*1.57,1.16,8.21,.084,1.35,.092,0,0,0,true)
     p('slab',0x83ffb8,7+k*1.57,1.78,8.21,.45,.093,.092,0,0,0,true)
    }
   }
   if(id===3)for(let i=0;i<4;i++)p('slab',0xb98b59,4+i*.42,.031,5.16,.358,.017,2.74,0,.127)
   if(id>=137&&id<=143){
    for(const g of a.gates){
     for(const side of [-1,1]){
      for(let j=0;j<7;j++)p('nut',j%2?0x564133:0x897258,g.x+side*(.97+.29*sin(j*11)),.067,g.z-.54+j*.15,.174,.28+.17*cos(j*3),.21,.4,j,.09)
      p('gem',0x4da391,g.x+side*.99,.39,g.z-.52,.11,.47,.17,0,side,.24,true)
     }
    }
    const {w,h,solid}=a.raw
    for(let z=1;z<h-1;z+=2)for(let x=1;x<w-1;x+=2){
     if(solid[x+z*w]!=='0'||(x*13+7*z)%4===0)continue
     p('nut',0x705039,x+.39*sin(x*77),.022,z+.36*cos(z*6),.28,.086,.17,.28,x,z*.06)
    }
   }
   if(id>=144){
    const {w,h}=a.raw
    for(const [key,path]of belts6[id]||[]){
     if(!path.length)continue
     const x=key%128,z=floor(key/128),[u,v]=path[0],b=Math.atan2(u-x,v-z)
     p('slab',black,x,.038,z,.83,.047,1,b*0,b)
     for(let j=-1;j<=1;j++)p('slab',j?0x676d66:0x4f514f,x+j*(u-x)*.34,.075,z+j*(v-z)*.34,.726,.038,.256,0,b)
     for(const d of [-1,1]){
      p('slab',brass,x+d*.14*cos(b),.099,z-d*.14*sin(b),.35,.024,.072,0,b-d*.63)
      p('slab',brass,x+d*.409*cos(b),.074,z-d*.409*sin(b),.055,.047,.89,0,b)
     }
    }
   }
  })
  a.scene.add(geom)
  if(id===3||id===10){
   const c=canvas(128),ctx=c.getContext('2d')
   const g=ctx.createRadialGradient(64,64,1,64,64,64)
   g.addColorStop(0,id===3?'#ffe2ac':'#9cecb9');g.addColorStop(1,'#fee78400')
   ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
   const material=new T.MeshBasicMaterial({map:ctex(c),transparent:true,depthWrite:false,opacity:.39,blending:T.AdditiveBlending})
   const h=node(a.scene,new T.PlaneGeometry(id===3?5.2:4.4,id===3?3:2.1),material,id===3?5.52:7,.12,id===3?6.45:8.53)
   h.rotation.x=-PI/2;a.worklight25=h
  }
  if(id>=144){
   const {w,h}=a.raw
   const pier=foundry10('dock25/'+id,p=>{
    for(const side of [-1,1]){
     for(let k=0;k<h;k+=2){
      const x=side<0?-1.02:w+.024
      p('slab',0x7d5940,x,.046,k,.746,.067,1.94)
      p('rim',0x443d34,x,.12,k,.27,1.05,.27)
      p('slab',0xf6cb89,x,.59,k,.17,.133,.17,0,0,0,true)
     }
    }
    for(let k=0;k<90;k++){
     const x=k%2?-2.46-k%13:w+1.67+k%17
     p('slab',0x557d8b,x,-.504,k%h,.473+.32*cos(3*k),.024,.072)
    }
   })
   a.scene.add(pier)
   const water=node(a.scene,new T.PlaneGeometry(w+42,h+42),new T.MeshLambertMaterial({color:0x397272,map:txt.pave}),w/2,-.59,h/2)
   water.rotation.x=-PI/2
   a.scene.background=new T.Color(0x396567)
  }
 }
}
function sunCycle25(dt){
 if(!started)return
 if(s.flags.hour===7&&s.flags.sky25!==7)s.flags.sky25=7
 if(walking&&s.flags.hour!==7){
  s.flags.sky25=((s.flags.sky25??9)+dt/21)%24
 }
 const hr=s.flags.hour===7?7:s.flags.sky25??9
 if(s.area===0&&!env.halos25){
  const glow=env.halos25=new T.Group()
  env.scene.add(glow)
  const tex=canvas(96),ctx=tex.getContext('2d')
  const g=ctx.createRadialGradient(48,48,0,48,48,48)
  g.addColorStop(0,'#ffdf8b');g.addColorStop(1,'#ff993300');ctx.fillStyle=g;ctx.fillRect(0,0,96,96)
  const m=new T.MeshBasicMaterial({map:ctex(tex),transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  const geo=new T.PlaneGeometry(2.4,1.86)
  for(const pt of env.gates.filter(g=>g.to!==1))node(glow,geo,m,pt.x,.066,pt.z+.22).rotation.x=-PI/2
 }
 if(env.halos25)env.halos25.visible=hr>=17||hr<7
 if(env.worklight25){
  const lamp=env.worklight25
  if(s.area===3){
   lamp.material.opacity=hr>17||hr<7?.42:.16
   lamp.position.x=hr>17||hr<7?7.42:4.33
  }else lamp.material.opacity=.28+.08*sin(globalTime*.003)
 }
 if(!env.sun25){
  env.sun25=env.scene.children.filter(c=>c.isDirectionalLight||c.isHemisphereLight).map(l=>[l,l.intensity])
 }
 if([0,1,2,3,10,12,17,120].includes(s.area)||district15[s.area]?.out){
  const d=clamp((abs(hr-12)-4)/3,0,1)
  for(const [l,i]of env.sun25){
   l.intensity=i*(1-d*(l.isDirectionalLight?.61:.28))
   if(l.userData.normal6)l.color.copy(l.userData.normal6).lerp(colorEven25,min(1,4*d*(1-d))*.69).lerp(colorNight25,d*.69)
  }
 }
 for(const [i,r]of rigs.entries())if(r.car.visible)damageLook25(r,s.team[i],globalTime)
}
const colorEven25=new T.Color(0xffbd7e),colorNight25=new T.Color(0x98baf7)
// One pooled exhaust per vehicle. Darken a broken gun locally, never another car's prototype.
const shades25=new WeakMap()
function damageLook25(r,u,ms){
 repaint25(r.car,u)
 const o=r.car,engine=u.faults?.[6]||0,barrel=u.faults?.[0]||0
 const gun=r.guns9?.[0],breach=u.sp<=0
 if(gun){
  if(barrel===2)gun.rotation.x=.35
  else if(gun.userData.failure25===2)gun.rotation.x=0
  if(barrel!==gun.userData.failure25){
   gun.userData.failure25=barrel
   gun.traverse(m=>{
    if(!m.isMesh||!m.material?.color)return
    if(barrel){
     if(!shades25.has(m.material)){
      const shade=m.material.clone();shade.color.multiplyScalar(.32)
      shades25.set(m.material,shade)
     }
     m.userData.unlit25??=m.material
     m.material=shades25.get(m.userData.unlit25)
    }else if(m.userData.unlit25)m.material=m.userData.unlit25
   })
  }
 }
 if(!breach&&!engine&&!r.plume25)return
 if(!r.plume25){
  const g=r.plume25=new T.Group()
  g.soot=foundry10('breach25',p=>{
   for(let k of [-1,1]){
    for(let j=0;j<3;j++)p('slab',0x29221d,k*.316,.224,.19-j*.095,.043,.092,.123,0,0,.16*k)
   }
  })
  g.add(g.soot)
  g.smog=[]
  for(let i=0;i<4;i++)g.smog.push(node(g,new T.IcosahedronGeometry(.08),new T.MeshBasicMaterial({color:i===3?0xff7e15:0x302e29,transparent:true,depthWrite:false}),0,0,0))
 }
 const g=r.plume25
 if(g.parent!==o)o.add(g)
 g.visible=!!(breach||engine);g.soot.visible=breach
 for(const [i,q]of g.smog.entries()){
  q.visible=!!engine
  if(!engine)continue
  const v=((ms||globalTime)*.00089+.244*i)%1
  q.position.set(.131+.047*sin(ms*.005+i),.246+.55*v,-.38-.098*v)
  q.scale.setScalar(i===3?.123:.48+.76*v);q.material.opacity=(1-v)*(.38+.32*engine)
 }
}
// Backplates use the current environment as their sole key. They are generated once per
// climate, combining the licensed landscape, daylight, graded atmosphere and silhouettes.
const plates25=new Map()
function theatre25(zone){
 if(plates25.has(zone))return plates25.get(zone)
 const inside=['mine','vault','prison','rail','mill','ward'].includes(zone)
 const img=inside?txt.mine.image:zone==='dam'||zone==='pier'?view9.sea.image:view9.sky.image
 if(!img?.width)return inside?txt.mine:view9.sky
 const c=canvas(1152,648),ctx=c.getContext('2d')
 ctx.drawImage(img,0,0,1152,648)
 if(inside){
  ctx.fillStyle=zone==='mine'?'#362119b4':zone==='ward'?'#334445b8':'#241d15b5';ctx.fillRect(0,0,1152,648)
  for(let k=0;k<4;k++){
   const x=65+319*k
   ctx.fillStyle='#18191ba1';ctx.fillRect(x,0,16,353)
   const halo=ctx.createRadialGradient(x,124,0,x,124,123)
   const light=zone==='mill'||zone==='ward'?'#70d6cd':'#ffb74a'
   halo.addColorStop(0,light+'56');halo.addColorStop(1,light+'00')
   ctx.fillStyle=halo;ctx.fillRect(x-123,1,246,246)
   ctx.fillStyle=light;ctx.fillRect(x-19,120,43,3)
  }
  if(zone==='rail'||zone==='mine')for(let i=0;i<30;i++){
   ctx.fillStyle=i%2?'#2a2520':'#393029'
   ctx.beginPath();ctx.moveTo(i*41,0);ctx.lineTo(i*41+57,0);ctx.lineTo(i*41+16,42+58*sin(i*6.9));ctx.fill()
  }
 }else{
  const tint={rift:'#e39d50a8',ice:'#caedff8b',scrap:'#77484193',dam:'#7c9fad55',pier:'#7ebcc84f'}[zone]||'#85799155'
  ctx.fillStyle=tint;ctx.fillRect(0,0,1152,648)
  if(zone==='rift'||zone==='ice'){
   for(let i=0;i<3;i++){
    ctx.fillStyle=(zone==='ice'?['#91abbf','#acc2cc','#cbd3d2']:['#a5754e','#bf8c5e','#dba868'])[i]
    ctx.beginPath();ctx.moveTo(0,648)
    for(let x=0;x<=1152;x+=4)ctx.lineTo(x,244+54*i+31*sin(x*.018+i)+14*sin(x*.011+i*3)+(zone==='ice'?16*sin(x*.14+i):0))
    ctx.lineTo(1152,648);ctx.fill()
   }
  }
 }
 const tex=ctex(c);plates25.set(zone,tex)
 return tex
}
function liveGun25(m,o,i,e,ms){
 const k=i-3,index=e&&e.from===i&&e.to<3?e.to:target25(battle,k),target=view9.items[driver25(battle.party,index??0)]||view9.items[0]
 const yaw=Math.atan2(target.x-o.position.x,target.z-o.position.z)
 o.rotation.y=yaw
 const active=!!m.hp,dead=!active
 const emitter=o.children[0]
 if(emitter&&active)emitter.rotation.x+=clamp(Math.atan2(o.position.y+(k?2.44:4.17)-target.size[2]*.55,hypot(target.x-o.position.x,target.z-o.position.z))*.56,-.13,.16)
 const rig=view9.redoubt25[k],raised=k?1.12:0
 rig.position.set(o.position.x,.49,o.position.z)
 rig.crushed.visible=dead
 rig.glow.visible=active&&(k!==0||battle.round%3!==1)
 rig.glow.scale.setScalar(.87+.16*sin(ms*.006))
 rig.glow.position.set(1.65*sin(yaw),raised+(k?2.5:4.24),1.65*cos(yaw))
 if(dead&&!rig.when)rig.when=ms
 if(!dead)rig.when=0
 const t=(ms-rig.when)/950
 const finish=dead&&i===3&&battle.phase==='end'&&!battle.loss
 rig.wave.visible=finish&&t<.8&&lens19.motion
 if(rig.wave.visible){
  rig.wave.scale.setScalar(2+12*t)
  rig.wave.material.opacity=max(0,.59-.76*t)
 }
 if(finish&&view9.fort.visible){
  view9.fort.rotation.z=lens19.motion?-.024*min(1,t*2):0
  view9.fort.position.y=-.43*min(1,t*2)
 }
 for(let j=0;j<rig.ash.length;j++){
  const a=rig.ash[j]
  a.visible=dead&&t<1;a.position.y=raised+.93+t*2.64+j*.235;a.material.opacity=.69*max(0,1-t)
 }
}
function redoubt25(){
 view9.redoubt25=[0,1,2].map(i=>{
  const g=new T.Group()
  stage.add(g)
  if(i)g.add(foundry10('silo25',p=>{
   p('slab',0x514637,0,.56,0,3.36,1.124,3.34)
   for(let n=-2;n<=2;n++)p('slab',0x372f26,n*.568,.49,1.71,.312,.713,.084)
  }))
  g.crushed=foundry10('ruin25/'+i,p=>{
   const y=i?1.15:0
   for(let j=0;j<22;j++)p('nut',j%3?0x2e2723:0x5e4b33,1.25*cos(38*j),y+.38,1.35*sin(j*23),1.13,.64,.87,.65,j,1.01)
   for(let j=-1;j<=1;j++)p('slab',0x272525,j*.47,y+.78,0,.41,1.42,.96,0,j*.43,.42)
  })
  g.add(g.crushed)
  g.glow=node(g,new T.SphereGeometry(.26,8,6),new T.MeshBasicMaterial({color:0xff9327}),0,0,0)
  g.ash=[]
  for(let j=0;j<4;j++)g.ash.push(node(g,new T.IcosahedronGeometry(.88+j*.1),new T.MeshBasicMaterial({color:j?0x392f29:0xff8e31,transparent:true,depthWrite:false}),cos(j*43),0,sin(j*3)))
  g.wave=node(g,new T.RingGeometry(.77,1,36),new T.MeshBasicMaterial({color:0xffb34f,transparent:true,depthWrite:false}),0,1.46,0)
  g.wave.rotation.x=-PI/2;g.wave.visible=false
  g.visible=false;return g
 })
}
// Baked lane paint follows the same UV space as the field, including the two approaches.
function lanePaint25(ctx){
 ctx.save()
 ctx.translate(106,176)
 ctx.beginPath();ctx.moveTo(-2.24,-.2);ctx.lineTo(2.24,-.2);ctx.lineTo(3.53,7.24);ctx.quadraticCurveTo(2.8,7.8,-2.51,7.48);ctx.closePath()
 ctx.clip()
 ctx.fillStyle='#665443ba';ctx.fillRect(-4,-1,8,10)
 for(let j=-1;j<=1;j+=2){
  ctx.strokeStyle='#ebc67b83';ctx.setLineDash([.47,.42]);ctx.lineWidth=.071;ctx.beginPath();ctx.moveTo(j*1.72,0);ctx.lineTo(j*2.54,8.3);ctx.stroke()
  for(let n=0;n<2;n++){
   ctx.strokeStyle='#34231789';ctx.lineWidth=.126;ctx.setLineDash([.071,.036]);ctx.beginPath();ctx.moveTo(j*(.48+n*.756),-.2)
   ctx.bezierCurveTo(.28+j*.4,3.7,1.72+j*(.49+n*.8),4,-1.19+j*(.54+n*1.21),8.2);ctx.stroke()
  }
 }
 for(let i=0;i<640;i++){
  const x=3.23*sin(i*31.21),z=.5+6.82*(.5+.5*cos(i*13.569))
  ctx.fillStyle=i%4?'#2b211a29':'#efd09a41';ctx.fillRect(x,z,.04+abs(cos(51*i))*.142,.096)
 }
 for(let i=0;i<6;i++){
  const x=1.83*sin(i*3.52),z=.64+i*1.18
  const fog=ctx.createRadialGradient(x,z,0,x,z,.56)
  fog.addColorStop(0,'#281d14e4');fog.addColorStop(.59,'#3b241674');fog.addColorStop(1,'#24171000')
  ctx.fillStyle=fog;ctx.fillRect(x-.6,z-.6,1.2,1.2)
 }
 ctx.restore()
}
function expandedCutaway25(group){
 group.traverse(o=>{
  if(!o.isMesh||!o.material)return
  const paint=o.material.onBeforeCompile
  o.material.onBeforeCompile=function(shader,renderer){
   paint.call(this,shader,renderer)
   shader.fragmentShader=shader.fragmentShader.replaceAll('vec2(1.75,1.36)','vec2(.69,.79)')
  }
  o.material.customProgramCacheKey=()=>'wide-bay-25'
 })
}
