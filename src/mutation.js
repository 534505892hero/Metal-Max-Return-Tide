// One reusable crystal growth per species. Anchor each seam to a real surface;
// the normal skeletal/deformation pass animates it along with the host.
const mineralCache=new Map(),portsByModel=new Map()
function mineralize(id,host){
 const style=cast19[id]
 if(!style||/^battery|^factory|^core|^aerial|^dike/.test(id))return host
 let ore=mineralCache.get(id)
 if(!ore){
  const bounds=new T.Box3().setFromObject(host),d=bounds.getSize(new V()),m=bounds.getCenter(new V())
  const form=style.form,tall=['brute','claw','plant','jaw'].includes(form)
  const dorsal=['bug','wing','mollusk','coil','soft'].includes(form)
  const offset=tall?.245:dorsal?.09:.211,back=form==='bug'?-.239:tall?.022:-.16
  const n=id.split('').reduce((a,c)=>a+c.charCodeAt(0),0)
  const size=min(d.x,d.z,d.y*1.4)*(tall?.36:dorsal?.38:.258)
  const tone=style.kind==='venom'?[0x144936,0x56ec99,0xd2ffbd]:['fire','ram'].includes(style.kind)?[0x772e16,0xff8040,0xffed9e]:[0x083663,0x21bef1,0xacfcff]
  const ray=new T.Raycaster()
  ore=foundry10('vein/'+id,(part,shaft)=>{
   for(let sign of [-1,1]){
    let contact
    for(const f of [1,.74,.45,0]){
     ray.set(new V(m.x+sign*d.x*offset*f,bounds.max.y+.02,m.z+d.z*back*f),new V(0,-1,0))
     const hit=ray.intersectObject(host,true)[0]
     if(hit&&hit.point.y>bounds.min.y+d.y*.27){contact=hit.point;break}
    }
    if(!contact)continue
    let {x,y,z}=contact
    const r=size*(sign===(n%2?1:-1)?1:.68)
    part('nut',0x1b262a,x,y-r*.095,z,r*.72,r*.32,r*.72,.12,n,.12*sign)
    for(let j=-2;j<=2;j++){
     const h=r*(1-.31*abs(j)),dx=x+j*.127*r,dz=z+r*.072*(abs(j)-1)
     const q=new T.Quaternion().setFromEuler(new T.Euler(-.41-.145*j,n*.17,-sign*.38-j*.19))
     const Y=new V(0,1,0).applyQuaternion(q)
     function facet(pos,w,l,c,lit=false,side=0){
      const pt=new V(dx,y,dz).addScaledVector(Y,h*pos).add(new V(side*h,0,0).applyQuaternion(q))
      part('gem',c,pt.x,pt.y,pt.z,w*h,l*h,w*h,q,0,0,lit)
     }
     facet(.19,.42,.79,tone[0]);facet(.533,.29,.81,tone[1],true)
     facet(.84,.129,.337,tone[2],true);facet(.415,.053,.6,tone[2],true,-.124)
     facet(.5,.064,.716,tone[0],false,.103)
     if(j!==0)shaft(tone[1],[x,y+.012*r,z],[dx,y-.091*r,dz+r*.25],r*.026,'pin',true)
    }
   }
  })
  mineralCache.set(id,ore)
 }
 if(ore.children.length){const a=ore.clone();a.name='crystal-growth';host.add(a)}
 return host
}
// Isolate articulated barrels from the static castings; cache the bindings with each prototype.
function recordBarrel(id,x,y,z,d,l,c,heat){
 let group=portsByModel.get(id)
 if(!group){group=new T.Group();portsByModel.set(id,group)}
 const barrel=foundry10('11/sleeve/'+[d,l,c,heat].join('/'),(p,s)=>{
  const tube=(m,r,a,b)=>s(m,[0,0,l*a],[0,0,l*b],d*r,'rim')
  tube(0x262c2f,1,0,1);tube(c,1.48,0,.39);tube(0x657080,1.29,.4,.52);tube(c,1.1,.53,.82)
  for(let j=0;j<4;j++)tube(j===2?0xc2844f:0x211f20,1.53,.052+j*.087,.073+j*.087)
  tube(0x898787,1.27,.77,.81);tube(c,1.39,.855,.973);tube(0x897e76,1.35,.972,.998);tube(0x140e09,.89,.99,1.008)
  for(const i of [-1,1])for(let j=0;j<3;j++)p('slab',0x130f0e,i*d*.685,0,l*(.87+j*.038),d*.05,d*.38,.018*l)
  if(heat)p('pin',0xff7627,0,0,l*1.01,d*.61,d*.04,d*.61,PI/2,0,0,true)
 })
 barrel.name='sleeve';barrel.position.set(x,y,z);barrel.userData.muzzle=l*1.01;group.add(barrel)
}
function articulated(k,o){const g=portsByModel.get(k);if(g)o.add(g.clone());return o}
function alignBattery(o,goal){
 const ports=o.userData.ports??=[]
 if(!o.userData.bound){o.traverse(p=>{if(p.name==='sleeve')ports.push(p)});o.userData.bound=true}
 const local=new V()
 for(const p of ports){
  p.parent.worldToLocal(local.copy(goal)).sub(p.position)
  const [yaw,pitch]=Space23.bearing(local.x,local.y,local.z)
  p.rotation.set(pitch,yaw,0,'YXZ')
 }
}
function aimEncounter(m,i,a,e){
 if(!battle.j.contract||!m.hp||a.dying)return
 if(i<3){
  if(!m.joined||!m.ride)return
  const r=rigs[i],pivot=r.pivot9
  const j=a.attacking?e.to:3+battle.target
  const target=view9.items[j]?.m.hp&&j>=3?j:view9.items.find(v=>v.i>=3&&v.m.hp)?.i
  if(target==null)return
  const goal=point9(target,.51)
  const v=r.car.worldToLocal(goal.clone()).sub(pivot.position)
  pivot.rotation.y=Math.atan2(v.x,v.z)
  for(const gun of r.guns9)if(gun){
   const g=pivot.worldToLocal(goal.clone()).sub(gun.position)
   const [yaw,pitch]=Space23.bearing(g.x,g.y,g.z)
   gun.rotation.order='YXZ';gun.rotation.y=yaw;gun.rotation.x+=pitch
  }
 }else if(quarry16(battle,i)){
  const j=a.attacking&&e.to<3?e.to:battle.party.findIndex(q=>q.joined&&q.hp)
  if(j<0)return
  const v=point9(j,.54),o=m.obj
  o.rotation.y=Math.atan2(v.x-o.position.x,v.z-o.position.z)
  alignBattery(o,v)
 }
}
