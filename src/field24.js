// Each logical tile has a centre and eight half-cell boundary vertices.
// Paint and elevate both sides of the shoreline from the movement mask.
function grade24(parts){
 for(const {x,z,n,m,Y} of parts)for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  const u=x+i*.5,v=z+j*.5,k=j*n+i
  let land=false,water=false,cliff=true,span=false
  for(let a=floor(u);a<=Math.ceil(u);a++)for(let b=floor(v);b<=Math.ceil(v);b++){
   const type=Expedition24.surface(tile(a,b))
   if(type==='water'||type==='bridge')water=true
   else land=true
   if(type!=='cliff')cliff=false
   if(type==='bridge')span=true
  }
  if(!land)Y[k]=min(Y[k],-.46)
  else if(water)Y[k]=span?.09:-.135
  else if(u>=142.5&&u<=146.5&&v>=241.5&&v<=244.5)Y[k]=.18
  else if(cliff)Y[k]=max(.74,Y[k])+.11*sin(u*3.37+v*1.88)+.055*cos(v*5.33+u*1.89)
  else Y[k]=clamp(Y[k],.049,.37)
 }
}
function paintBanks24(ctx,x0,z0,r){
 ctx.save();ctx.scale(r,r);ctx.translate(-x0,-z0);lanePaint25(ctx)
 for(let z=148;z<251;z++)for(let x=66;x<245;x++){
  const t=tile(x,z)
  if(t<3||t===12)continue
  if(t===9){
   ctx.fillStyle=z<178&&x<144?'#716d65a0':'#4e382d70'
   ctx.fillRect(x-.5,z-.5,1,1);continue
  }
  if(t===11){ctx.fillStyle='#b7915f72';ctx.fillRect(x-.5,z-.5,1,1)}
  for(let d=0;d<4;d++){
   const k=tile(x+[0,1,0,-1][d],z+[-1,0,1,0][d])
   if(k>2&&k!==9)continue
   ctx.save();ctx.translate(x,z);ctx.rotate(d*PI/2)
   const grad=ctx.createLinearGradient(0,-.5,0,-.13)
   grad.addColorStop(0,k===9?'#382819da':'#f4dfb8')
   grad.addColorStop(.34,k===9?'#54423087':'#cb995cdb')
   grad.addColorStop(1,'#9b753500');ctx.fillStyle=grad;ctx.fillRect(-.51,-.5,1.02,.38)
   ctx.restore()
  }
 }
 ctx.restore()
}
function nearBuilding24(x,z){
 return [...REG.links,[0,91,231],[0,106,176],[0,116,169],[0,200,152]].some(([,u,v])=>abs(x-u)<2.1&&abs(z-v+1)<2)
}
function landmark24(type,paint){
 return foundry10('landmark24/'+type+paint,(p,s)=>{
  const timber=0x654731,iron=0x423d36,shade=0x302f29,stone=0x948473,cream=0xe8c581
  const box=(color,x,y,z,w,h,d,rx=0)=>p('slab',color,x,y,z,w,h,d,rx)
  const lamp=(x,y,z,w,h)=>p('slab',0xffd485,x,y,z,w,h,.046,0,0,0,true)
  function windowAt(x,y,z){
   box(shade,x,y,z,.44,.49,.06);lamp(x,y,z+.026,.34,.39)
   box(timber,x,y,z+.06,.046,.45,.03);box(timber,x,y,z+.06,.39,.037,.03)
   box(cream,x,y-.24,z+.043,.51,.065,.124)
  }
  function cabin(x,y,z,scale){
   const b=(col,u,v,w,l,h,d,a=0)=>box(col,x+u*scale,y+v*scale,z+w*scale,l*scale,h*scale,d*scale,a)
   b(iron,0,.08,0,2.65,.23,1.83)
   for(let j=0;j<9;j++)b(j%2?0xb48855:0xc29663,0,.24+j*.14,0,2.5,.135,1.66)
   for(let side of [-1,1]){
    for(let i=0;i<7;i++)b(timber,0,1.49+i*.074,0,2.4,.09,1.62-i*.22)
    for(let k=0;k<17;k++)b(k%4===2?0x77453a:paint,(k-8)*.166,1.74,side*.534,.164,.118,1.32,side*.524)
    b(cream,0,1.405,side*1.108,2.89,.086,.094)
    b(timber,side*1.166,.81,.845,.125,1.34,.125)
    if(scale>.85)windowAt(x+side*.784*scale,y+.867*scale,z+.84*scale)
    else b(shade,side*.77,.85,.847,.4,.43,.043)
    b(timber,side*.432,.74,.882,.072,1.23,.078)
   }
   b(shade,0,.695,.843,.8,1.17,.075)
   for(let j=-2;j<=2;j++)b(j%2?0x70412a:0x865236,j*.121,.696,.905,.113,1.07,.065)
   b(iron,0,.35,.942,.63,.052,.05);b(iron,0,1.045,.942,.63,.052,.05)
   b(cream,.204,.694,.969,.068,.068,.07)
   b(iron,0,2.075,0,2.88,.11,.14)
   b(stone,.866,1.946,-.35,.293,.72,.28);b(iron,.866,2.307,-.35,.38,.11,.37)
   for(let j=0;j<3;j++)b(timber,0,.145-j*.055,1+j*.146,1.06,.082,.19)
  }
  function mast(x,h,z){
   s(iron,[x,0,z],[x,h,z],.075)
   box(iron,x,h-.23,z,.83,.066,.06)
   box(0xb43c29,x+.32,h-.55,z,.63,.31,.045)
   lamp(x,h,z,.122,.12)
  }
  if(type==='hut'||type==='seaside'){
   box(iron,0,-.19,0,2.69,.42,1.86)
   if(type==='seaside')for(let j=0;j<8;j++)box(j%2?0x946e48:0xa78054,.19*j,.025,1.36,.18,.11,.71)
   cabin(0,0,0,1);mast(-1.51,2.26,.24)
   for(let j=0;j<3;j++){
    const x=1.46+.37*(j%2),z=.55-.46*j
    p('rim',0x477477,x,.294,z,.37,.59,.37)
    for(let y of [.12,.46])p('rim',iron,x,y,z,.397,.055,.397)
   }
   return
  }
  if(type==='checkpoint'){
   for(const side of [-1,1]){
    box(stone,side*1.12,.53,.54,.92,1.24,.85)
    box(iron,side*1.12,1.23,.54,1.1,.17,1.02)
    box(iron,side*.77,1.02,.92,.21,2.05,.28)
    box(shade,side*1.19,.86,.976,.44,.27,.062)
    lamp(side*.77,1.6,1.07,.113,.19)
   }
   box(iron,0,1.98,.9,2.34,.33,.47)
   box(paint,0,2.07,.9,2.6,.14,.62)
   for(let i=-3;i<=3;i++)box(cream,i*.215,1.91,1.14,.11,.12,.044)
   return
  }
  if(type==='town'){
   cabin(-.72,0,-.58,.83);cabin(.75,0,-.29,.75)
   box(iron,0,-.325,0,3.95,1.39,2.54)
   for(const sign of [-1,1]){
    box(stone,sign*1.23,.521,1,1.48,1.13,.36)
    box(timber,sign*.62,.69,1.04,.239,1.38,.45)
    lamp(sign*.63,1.19,1.29,.11,.17)
    for(let j=0;j<6;j++)box(iron,sign*(.82+j*.21),.55,1.198,.104,.23,.04)
   }
   box(iron,0,1.41,1.05,1.86,.26,.49);box(paint,0,1.45,1.325,1.49,.19,.06)
   mast(1.56,2.7,.53);return
  }
  if(type==='cave'){
   for(const side of [-1,1]){
    for(let i=0;i<5;i++)p('nut',i%2?0x7a6653:0x998768,side*(.93+i*.1),.54-i*.049,-.45+i*.258,.96,1.63-i*.125,1,.32*i,.7*i,.16*side)
    box(timber,side*.603,.71,.706,.17,1.42,.18);lamp(side*.63,1.11,.827,.107,.152)
   }
   box(0x1e1a18,0,.65,.52,1.4,1.48,.24);box(timber,0,1.41,.68,1.76,.16,.24)
   p('nut',stone,0,1.524,-.14,2.44,.52,1.53,.13,.6,.04);return
  }
  if(type==='tent'){
   for(const side of [-1,1])p('slab',0xb18249,side*.72,.817,0,2.08,.103,2.4,0,0,side*-.821)
   box(timber,0,.75,1,.094,1.67,.12);mast(-1.49,2.24,.67)
   for(let j=0;j<4;j++)box(j%2?timber:0x958256,.61+j*.212,.21,.89-j*.23,.41,.41,.41)
   return
  }
  const ruin=type==='ruin',factory=type==='factory'
  const h=ruin?2.61:1.57
  box(iron,0,-.32,0,3.14,1.46,2.39)
  for(const side of [-1,1]){
   const y=ruin&&side===1?h*.68:h
   box(stone,side*.94,y/2+.19,0,1.035,y,1.96)
   box(iron,side*.94,y+.22,0,1.14,.123,2.1)
   for(let j=0;j<floor(y/.52);j++){
    box(shade,side*.94,.55+j*.54,1,.72,.297,.083)
    if(!ruin||j%3===1)lamp(side*.94,.55+j*.54,1.051,.51,.152)
   }
   if(ruin)for(let j=0;j<4;j++)p('pin',iron,side*(.59+j*.205),y+.474,.52,.039,.65,.039,0,0,.12*j)
  }
  box(shade,0,.77,0,.916,1.54,1.86)
  for(let j=0;j<8;j++)box(j%2?0x484f50:0x77776d,0,.32+j*.135,.971,.814,.123,.084)
  box(paint,0,1.45,1,1.55,.21,.24);lamp(0,1.47,1.14,.49,.062)
  if(factory)for(let x of [-.9,-.35]){
   p('rim',iron,x,1.76,-.53,.347,2.7,.347)
   for(let j=0;j<4;j++)p('rim',j%2?cream:paint,x,2.296+j*.21,-.53,.372,.211,.372)
  }
  if(type==='tower'){
   mast(.04,3.66,0)
   for(let sign of [-1,1])s(iron,[.76*sign,1.69,0],[0,3.46,0],.075)
   p('rim',0xd8cbb0,-.78,2.19,.3,1.02,.17,1.02,.9,.3,.17)
  }
 })
}
function landmarkType24(n){
 if([116,119].includes(n))return 'hut'
 if([137,140,153,244,245,254,253].includes(n))return 'cave'
 if([0,12,17,303,263,240,257,258,259,248,260,262].includes(n))return 'town'
 if([120,304,305,251].includes(n))return 'tent'
 if([113,230,233,264].includes(n))return 'tower'
 if([149,151,249].includes(n))return 'ruin'
 return 'factory'
}
function installField24(){
 for(const id of [1,256]){
  const a=lands[id],wild=id===1
  a.marks24=[]
  for(const g of a.gates){
   if([1,256].includes(g.to))continue
   const type=g.to===303&&g.id!=='land37'?'checkpoint':landmarkType24(g.to)
   const seaside=g.to===116,x=g.x
   const root=landmark24(seaside?'seaside':type,[0x995039,0x3c646c,0x9b5b38,0x7b452e][g.to%4])
   const size=seaside?.78:wild?(g.to===303?.82:1):1.12
   const z=g.z-(type==='cave'?.96:1.38)*size
   if(seaside){g.lx=x;g.lz=z}
   detailMark25(root,g,type)
   const y=seaside?.225:wild?landY(g.x,g.z):0
   root.position.set(x,y-.046,z);root.scale.setScalar(size)
   root.name='field24-'+g.to
   const list=[]
   root.traverse(m=>{if(m.isMesh)list.push([m,m.material])})
   a.scene.add(root);a.marks24.push({root,list,g,type})
   g.h=({town:2.77,checkpoint:2.46,hut:2.43,tower:3.43,ruin:3.1,cave:2.15,tent:2, factory:3.05}[type])*size
  }
 }
 dressRooms25()
 buildBatteries24()
}
const ghost24=new Map()
function fieldFrame24(dt){
 sunCycle25(dt)
 if(!env.marks24)return
 for(const m of env.marks24){
  const {x,z}=m.root.position
  const fade=s.z<z+.69&&s.z>z-3.35&&abs(x-s.x)<1.66
  if(m.fade===fade)continue
  m.fade=fade
  for(const [mesh,mat]of m.list){
   if(!fade){mesh.material=mat;continue}
   if(!ghost24.has(mat)){
    const q=mat.clone();q.opacity=.155;q.transparent=true;q.depthWrite=true;ghost24.set(mat,q)
   }
   mesh.material=ghost24.get(mat)
  }
 }
 if(s.area===1)updateSalvo24(dt)
}
// Real-time driving through a signposted approach. One fixed impact per shot; no forced transition.
const salvo24={active:false,units:[],shots:[]}
function buildBatteries24(){
 const area=lands[1],fx=new T.Group();area.scene.add(fx)
 salvo24.fx=fx;fx.visible=false
 const pt=area.points.find(p=>p.id==='battery')
 pt.h=3.82
 for(const [x,z]of [[106,174.67]]){
  const group=new T.Group(),gun=battery10(0),base=fort11()
  group.position.set(x,max(.3,landY(x,z)),z);group.add(gun,base)
  group.add(foundry10('platform24',(p)=>{
   p('slab',0x544b41,0,-.81,0,5.63,1.54,3.58)
   for(let side of [-1,1])for(let j=0;j<5;j++)p('slab',0x746b5d,side*(.67+j*.48),-.84,1.82,.455,1.5,.21)
  }))
  for(const i of [-1,1]){
   const pod=battery10(1);pod.scale.setScalar(.25);pod.position.set(i*2.37,.62,-.32);group.add(pod)
  }
  group.add(foundry10('abutment25',p=>{
   for(const side of [-1,1]){
    p('slab',0x4f4238,2.46*side,-.74,-.39,1.58,2.72,2.15)
    for(let j=0;j<5;j++)p('nut',j%2?0x68584f:0x857565,side*(2.85+.2*sin(j)),.1,-1.55+j*.65,.94,.67,1.04,.1,j,.34)
   }
  }))
  gun.scale.setScalar(.61);gun.position.y=.25;base.scale.set(.36,.48,.41)
  area.scene.add(group);salvo24.units.push({group,gun})
 }
 approach25(area)
 const material=(c)=>new T.MeshBasicMaterial({color:c,transparent:true,depthWrite:false})
 const geom=new T.IcosahedronGeometry(1,1),ring=new T.RingGeometry(.87,1,32)
 for(let i=0;i<3;i++){
  const ball=node(fx,geom,material(0xffdf83),0,0,0),shock=node(fx,ring,material(0xffc361),0,0,0)
  shock.rotation.x=-PI/2
  const cloud=[]
  for(let j=0;j<12;j++)cloud.push(node(fx,geom,material(j%3?0x625647:0xff8628),0,0,0))
  salvo24.shots.push({ball,shock,cloud})
 }
}
function stopSalvo24(){
 salvo24.active=false
 if(salvo24.fx)salvo24.fx.visible=false
}
function range25(x,z){
 return abs(x-106)<3.45&&z<=182&&z>=175.45||x>117.49&&x<123.52&&abs(z-169)<1.47
}
function checkLine25(){
 const q=salvo24,x=s.x,z=s.z
 if(q.east?x<118.46&&abs(z-169)<.56:z<176.58&&abs(x-106)<1.72){
  stopSalvo24();s.flags.avoidBattery=true;keys={}
  fight({story:q.ch,group:q.ch.enemy,boss:q.ch.boss,hp:1800,battery:true})
  return true
 }
 if(!range25(x,z)){
  stopSalvo24();delete s.flags.avoidBattery
  return true
 }
 return false
}
function startSalvo24(ch){
 const q=salvo24
 q.active=true;q.ch=ch;q.east=s.x>114;q.source=q.units[0];q.fx.visible=true
 const o=q.source.group.position
 q.source.gun.rotation.y=Math.atan2(s.x-o.x,s.z-o.z)
 volley25(q)
}
function volley25(q){
 q.time=0
 const dx=q.east?-1:0,dz=q.east?0:-1
 for(const [i,m]of q.shots.entries()){
  const push=[0,2.38,3.8][i],off=[0,-1.41,1.22][i]
  let x=s.x+dx*push-dz*off,z=s.z+dz*push+dx*off
  if(q.east){x=max(118.51,x);z=clamp(z,168.59,169.41)}
  else{x=clamp(x,102.9,109.1);z=max(176.7,z)}
  if(rock(x,z)){x=s.x;z=s.z}
  m.end=new V(x,max(.09,landY(x,z))+.084,z)
  m.ball.visible=m.shock.visible=m.fired=m.hit=false
  for(const p of m.cloud)p.visible=false
 }
}
function updateSalvo24(dt){
 const q=salvo24,dead=batteryDown21()
 if(dead!==q.dead){
  q.dead=dead
  for(const {gun,group}of q.units){
   gun.rotation.z=dead?.85:0;gun.position.y=dead?-.85:.25
   for(const pod of group.children.filter(g=>g.scale.x===.25)){pod.position.y=dead?.14:.62;pod.rotation.z=dead?.74:0}
  }
  q.line.visible=!dead;q.rubble.visible=dead
  for(const {gun}of q.units)if(dead)gun.rotation.y=.62
  const p=idPoint('battery');if(p){p.name=dead?'巨炮遗址':'巨炮阵地';p.el.textContent=p.name}
 }
 if(!q.active||!$("modal").hidden||checkLine25())return
 const t=q.time+=dt,o=q.source.group.position
 for(const [i,m]of q.shots.entries()){
  const a=t-.30*i,flight=i?.995:.814,b=a-flight,radius=i?.88:.72
  if(a<0)continue
  if(!m.fired){m.fired=true;fx4('shot',.74)}
  m.ball.visible=b<.225
  if(b<0){
   const f=a/flight
   m.ball.position.copy(o).lerp(m.end,f);m.ball.position.y+=1.93*(1-f)+(i?3.12:.25)*4*f*(1-f)
   m.ball.scale.setScalar(.126+.45*max(0,1-8*f));m.ball.material.opacity=1
   m.shock.visible=true;m.shock.position.copy(m.end);m.shock.scale.setScalar(radius);m.shock.material.opacity=.68+.25*cos(24*a)
   m.shock.material.color.setHex(i?0xffad36:0xff491d)
   for(let j=0;j<4;j++){
    const k=max(0,f-j*.016),p=m.cloud[j];p.visible=true;p.position.copy(o).lerp(m.end,k)
    p.position.y+=1.93*(1-k)+(i?3.12:.25)*4*k*(1-k);p.scale.setScalar(.09-j*.012);p.material.opacity=.65-j*.13
   }
   continue
  }
  if(!m.hit){
   m.hit=true;fx4('tank_hit',.86)
   let notices=[]
   for(const [j,u]of s.team.entries()){
    if(!u.joined||!u.hp||!u.ride||!rigs[j].car.visible||driver25(s.team,j)!==j)continue
    const pos=rigs[j].car.position
    if(hypot(pos.x-m.end.x,pos.z-m.end.z)>radius)continue
    const lost=min(u.sp,i?18:26)
    if(lost){u.sp-=lost;notices.push(u.car+' −'+lost+' SP')}
   }
   if(notices.length){refresh();toast(notices.join('　'))}
  }
  const f=clamp(b/.587,0,1)
  m.ball.position.copy(m.end);m.ball.scale.setScalar(.5+f*1.17);m.ball.material.opacity=max(0,1-b/.225)
  m.shock.scale.setScalar(.28+f*1.33);m.shock.material.opacity=1-f
  for(const [j,p]of m.cloud.entries()){
   const drift=f*(.48+(j%5)*.15),u=j*2.4
   p.visible=f<1;p.position.copy(m.end);p.position.x+=cos(u)*drift;p.position.z+=sin(u)*drift
   p.position.y+=.11+f*(1.05+.45*(j%4))
   p.scale.setScalar(.194+.46*f);p.material.opacity=(1-f)*.87
  }
  if(lens19.motion&&b<.22)cam.position.x+=.053*sin(b*103)*(1-b/.22)
 }
 if(t>3.35)volley25(q)
}
