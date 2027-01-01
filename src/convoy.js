// Only the active area simulates NPCs. The interaction point follows the visible actor.
const townZones=new Set([0,12,17,30,34,37,120,221])
const posts=new Set(['11_2','15_5','22_4','30_4','2_0','3_1','5_1','9_0','10_1','116_0','116_1','116_2','117_0','113_3','17_2','26_5','13_1','138_0','139_0','147_0','146_3','152_0'])
function prepareLocals(){
 for(const a of lands.filter(Boolean)){
  a.locals=[]
  for(const p of a.points){
   const key=contactKey(p),row=DB.speakers[key]
   if(!row||desks17[key]||!p.actor||p.id==='8_3'||posts.has(key)||row.service||DB.shops.npcs[key]||DB.shops.extra[key]||p.id!==key)continue
   if(a===lands[1]||a===lands[139])continue
   p.base=[p.x,p.z,p.actor.position.y];p.wait=.9+Math.random()*3.7
   a.locals.push(p)
  }
 }
}
function canStroll(p,x,z){
 const [X,Z]=p.base,limit=townZones.has(s.area)?3:2
 if(abs(x-X)+abs(z-Z)>limit||blocked(x,z,p)||blocked((x+p.x)/2,(z+p.z)/2,p)||belts6[s.area]?.has(cell6(x,z)))return false
 if(env.gates.some(q=>inGate(q,x,z,.65)||hypot(q.x-x,q.z-z)<1.45))return false
 if(env.points.some(q=>q!==p&&!q.off&&(hypot(q.x-x,q.z-z)<.9||q.step&&hypot(q.step.x-x,q.step.z-z)<.9)))return false
 if(rigs.some(r=>r.hero.visible&&hypot(r.x-x,r.z-z)<1.13||r.car.visible&&r.car.parent===env.scene&&hypot(r.car.position.x-x,r.car.position.z-z)<1.56))return false
 if(x===X&&z===Z)return true
 return [blocked(x+1,z),blocked(x-1,z),blocked(x,z+1),blocked(x,z-1)].filter(Boolean).length<2
}
function stroll(dt){
 for(const p of env.locals){
  if(p.off)continue
  const o=p.actor
  if(p.step){
   const a=p.step,k=min(1,a.t+=dt/.48)
   p.x=p.lx=blend(a.ox,a.x,k);p.z=p.lz=blend(a.oz,a.z,k)
   strideActor(o,k,1);o.position.set(p.x,p.base[2],p.z)
   if(k===1){p.step=null;o.rotation.z=0}
  }else if((p.wait-=dt)<=0&&!walking){
   if(dist(p)<1.72){p.wait=.42;continue}
   p.wait=1.8+Math.random()*3.3
   const offset=floor(Math.random()*4)
   for(let j=0;j<4;j++){
    let d=(offset+j)%4,x=p.x+[1,0,-1,0][d],z=p.z+[0,1,0,-1][d]
    if(canStroll(p,x,z)){
     o.rotation.y=Math.atan2(x-p.x,z-p.z);p.step={x,z,ox:p.x,oz:p.z,t:0};break
    }
   }
  }
 }
}
function resolveLine(k,row){
 const f=s.flags,first=s.team[1].joined?s.team[1]:null
 let id=row.line
 const after=k==='3_1'?f.sister_greeted:k==='5_3'?f.inn_pot_moved:k.startsWith('146_')?f.factory_permit||f.factory_claimed:f.fox_claimed
 if(row.aboard&&s.team[0].ride)id=row.aboard
 else if(after&&row.after)id=row.after
 if(row.repeat&&talks6.has(k))id=row.repeat
 if(first&&row.partner)id=!first.hp&&row.partner_dead?row.partner_dead:row.partner
 if(row.dead&&!s.team[0].hp)id=row.dead
 if(row.paid&&s.jobs.north===3)id=row.paid
 if(row.defeated&&s.jobs.north>=2)id=row.defeated
 if(row.donated&&f.pobo_school_helped)id=row.donated
 return id
}
// Tow one parked vehicle at a time. Store indices only. Each vehicle still has a single owner.
let cable
function prepareCable(){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(15),3))
 cable=new T.Line(g,new T.LineBasicMaterial({color:0xffc76b}));cable.frustumCulled=false;cable.visible=false
}
function nearbyTow(){
 return fleet().flatMap((u,i)=>(i>=3||u.joined)&&u.owned&&!u.ride&&u.park?.area===s.area&&dist(u.park)<=3?[i]:[])
}
function towMenu(){
 if(marchOnBridge())return toast('桥面禁止挂接或停车')
 if(s.tow){
  const name=fleet()[s.tow.car].car
  return panel('牵引中　·　'+name,'把车辆带回修理厂，或在空地解开牵引索。',[['解开牵引索',()=>releaseTow()],['保持牵引',cancel]])
 }
 if(!mayDrive(s.area)||!s.team.some(u=>u.ride))return toast('请先在可行车区域驾驶一辆战车。')
 const list=nearbyTow()
 if(!list.length)return toast('把另一辆车停下，驾驶战车靠近三格以内，再按 T。')
 panel('牵引','选择要挂上牵引索的车辆。被牵引的车不能参战。',[...list.map(i=>[fleet()[i].car+'　'+(fleet()[i].sp?'停车':'装甲耗尽'),()=>{
  const u=fleet()[i],driver=s.team.findLastIndex(m=>m.ride)
  if(driver<0||!nearbyTow().includes(i))return cancel()
  s.tow={car:i,driver};u.park=null;u.waiting=false
  cancel();commit('正在牵引 '+u.car+'　·　T 解除')
 }]),['取消',cancel]])
}
function releaseTow(silent=false){
 if(!s.tow)return true
 if(!mayDrive(s.area)){toast('请回到室外再解开牵引索');return false}
 const i=s.tow.car,r=i>=3?spareRig(i):rigs[i],choices=[[r.car.position.x,r.car.position.z]]
 for(let j=0;j<32;j++)choices.push([s.x+sin(PI*j/8)*(j<16?1.8:2.75),s.z+cos(PI*j/8)*(j<16?1.8:2.75)])
 for(let [x,z] of choices){
  if(hypot(x-s.x,z-s.z)>8||hypot(x-s.x,z-s.z)<.9||blocked(x,z)||env.gates.some(p=>inGate(p,x,z,.3))||fleet().some((u,n)=>u.ride&&hypot(rigs[n].x-x,rigs[n].z-z)<1.2||u.park?.area===s.area&&hypot(u.park.x-x,u.park.z-z)<1.2))continue
  fleet()[i].park={area:s.area,x,z,dir:r.car.rotation.y}
  delete s.tow;cable.visible=false
  if(!silent){cancel();commit('已解除牵引，车辆已停好')}
  return true
 }
 toast('这里太窄，开到空地再解除牵引');return false
}
function renderTow(size){
 cable.visible=false
 if(!s.tow)return
 const {driver,car}=s.tow,r=car>=3?spareRig(car):rigs[car],tractor=rigs[driver]
 r.car.visible=false;r.sign.visible=false
 if(!s.team[driver].ride||!tractor.car.visible||!mayDrive(s.area))return
 let offset=0,prev=-1
 for(let [i,u] of s.team.entries())if(u.joined&&u.hp){
  if(prev>=0)offset+=size*(1-.12*bridgeBlend)*(.98+(u.ride?.44:0)+(s.team[prev].ride?.44:0))
  prev=i
 }
 let d=stride-offset-size*(1.99-.18*bridgeBlend),n=0
 while(n<trail.length-1&&trail[n].d>d)n++
 let a=trail[max(0,n-1)],b=trail[n],k=clamp((a.d-d)/(a.d-b.d||1),0,1)
 let x=blend(a.x,b.x,k),z=blend(a.z,b.z,k)
 const center=spanCenter(x,z);if(center)[x,z]=center
 if(rigs.some((v,i)=>i!==car&&s.team[i].ride&&hypot(x-v.x,z-v.z)<size*1.12))return
 const head=tractor.car.position,tail=r.car.position
 tail.set(x,alt(x,z)+.014,z);r.car.rotation.y=Math.atan2(a.x-b.x,a.z-b.z);r.car.scale.setScalar(size*1.38)
 if(cable.parent!==env.scene)env.scene.add(cable);r.car.visible=cable.visible=true
 const buf=cable.geometry.attributes.position
 for(let i=0;i<5;i++){const t=i/4;buf.setXYZ(i,blend(head.x,x,t),blend(head.y,tail.y,t)+size*(.46-.19*sin(t*PI)),blend(head.z,z,t))}
 buf.needsUpdate=true
}
