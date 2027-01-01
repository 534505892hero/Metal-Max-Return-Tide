// Choreography in model space (+Z forward). All channels are sampled from the
// action clock, never accumulated into the authored idle or the simulation.
const crewMotion19=(()=>{
 const bindings=new WeakMap(),d=new V(),axis=new V(),u=new V(),v=new V()
 const goal=new V(),elbow=new V(),origin=new V(),tmp=new V(),tip=new V()
 const inv=new T.Matrix4(),joint=new T.Matrix4(),q=new T.Quaternion(),baseQ=new T.Quaternion(),euler=new T.Euler()
 const ramp=(t,a,b)=>smooth(clamp((t-a)/(b-a),0,1))
 function capture(hero){
  const b={},original=new Map(),fingers=[]
  hero.traverse(n=>{
   if(!n.isBone)return
   const id=n.name.replace('mixamorig_','')
   if(/Hand(Index|Middle|Ring|Pinky)[23]$/.test(id)){
    fingers.push(n);original.set(n,n.quaternion.clone());return
   }
   if(!/^(Spine2?|Head|Neck|(?:Left|Right)(?:Arm|ForeArm|Hand|UpLeg|Leg|Foot))$/.test(id))return
   b[id]=n;original.set(n,n.quaternion.clone())
  })
  const bind={b,original,fingers};bindings.set(hero,bind)
  return bind
 }
 function restore(bind){
  for(const [node,rest] of bind.original)node.quaternion.copy(rest)
 }
 function relative(parent){
  parent.updateWorldMatrix(true,false)
  return joint.multiplyMatrices(inv,parent.matrixWorld)
 }
 function rotate(b,x,y,z){
  baseQ.setFromRotationMatrix(relative(b.parent).extractRotation(joint))
  q.setFromEuler(euler.set(x,y,z,'YXZ')).multiply(baseQ)
  b.quaternion.premultiply(q.premultiply(baseQ.invert()))
 }
 function point(b,child,to){
  u.copy(child.position).applyQuaternion(b.quaternion).normalize()
  v.copy(to).applyMatrix4(relative(b.parent).invert()).sub(b.position).normalize()
  b.quaternion.premultiply(q.setFromUnitVectors(u,v))
 }
 // Analytic two-link IK. Pole vectors keep the elbows out of the receiver
 // and the knees pointing forwards. Clamp to each character's actual reach.
 function limb(upper,lower,end,px,py,pz){
  relative(upper.parent)
  origin.copy(upper.position).applyMatrix4(joint)
  const k=joint.getMaxScaleOnAxis(),A=lower.position.length()*k,B=end.position.length()*k
  d.subVectors(goal,origin)
  const len=clamp(d.length(),abs(A-B)+.0002,(A+B)*.997)
  d.normalize();goal.copy(origin).addScaledVector(d,len)
  axis.set(px,py,pz);axis.addScaledVector(d,-axis.dot(d)).normalize()
  const along=(A*A+len*len-B*B)/(2*len)
  elbow.copy(origin).addScaledVector(d,along).addScaledVector(axis,Math.sqrt(max(0,A*A-along*along)))
  point(upper,lower,elbow);point(lower,end,goal)
 }
 function foot(b,side,sign,z,step){
  const thigh=b[side+'UpLeg'],shin=b[side+'Leg'],ankle=b[side+'Foot']
  relative(ankle.parent)
  const height=tmp.copy(ankle.position).applyMatrix4(joint).y
  baseQ.setFromRotationMatrix(joint.extractRotation(joint)).multiply(ankle.quaternion)
  goal.set(sign*.056,height+.012+step,z)
  limb(thigh,shin,ankle,.21*sign,0,1)
  ankle.quaternion.copy(q.setFromRotationMatrix(relative(ankle.parent).extractRotation(joint)).invert().multiply(baseQ))
 }
 function shock(t,attack,kind){
  if(!attack||t<.11)return 0
  const rapid=kind==='burst'||kind==='flak',steady=['beam','wave','fire','arc','ice'].includes(kind)
  let delta=t-.11
  if(rapid)delta-=min(3,floor(delta/.067))*.067
  if(steady)return ramp(delta,0,.036)*(1-ramp(delta,.16,.29))*(.36+.056*sin(delta*100))
  return ramp(delta,0,rapid?.018:.044)*(1-ramp(delta,rapid?.018:.044,rapid?.08:.245))
 }
 function armored(o,r,a,t,kick,hurt,fall){
  const key=o.userData.key,main=a.action!=='special'&&a.action!=='mg'
  const light=['jeep','medical','carrier','loan'].includes(key),heavy=['red','bastion','heavy'].includes(key)
  const suspension=light?1.27:heavy?.79:1
  const slot=main?0:a.action==='mg'?1:2
  const caliber=parseInt(a.weapon)||130
  const pull=kick*(slot===0?.79+caliber*.0022:slot===1?.32:.51)
  const settle=a.attacking?ramp(t,.15,.235)*(1-ramp(t,.235,.51)):0
  const pitch=(-.051*pull+.018*settle-.038*hurt)*suspension
  o.rotation.set(pitch+.042*fall,PI,(.037*hurt+.012*pull*(slot===2?-1:1))*suspension+.076*fall,'YXZ')
  o.position.y+=abs(pitch)*max(.6,o.scale.z*.34)-.095*fall
  o.position.z+=.16*pull*suspension+.18*hurt
  const turret=r.pivot9
  turret.rotation.order='YXZ'
  if(a.attacking&&a.target){
   const yaw=Math.atan2(o.position.x-a.target.x,o.position.z-a.target.z)
   turret.rotation.y=yaw
  }
  turret.rotation.x=.012*pull+.18*fall
  turret.rotation.z=.026*hurt-.07*fall
  for(let j=0;j<3;j++){
   const g=r.guns9[j];if(!g)continue
   const force=j===slot?kick:0
   g.position.z=g.userData.restZ-force*(j===0?.089:j===1?.023:.034)
   g.rotation.x=(a.attacking&&j===slot&&['rocket','mortar'].includes(a.kind)?-.25*ramp(t,0,.11)*(1-ramp(t,.35,.61)):0)-.036*force+.13*fall
  }
 }
 function person(o,r,m,i,a,t,kick,hurt,fall){
  const bind=bindings.get(o)||capture(o),b=bind.b
  restore(bind)
  const weapon=m.gun,kind=a.kind,attack=a.attacking
  const axe=weapon==='战斧',whip=weapon==='触手鞭'
  const melee=axe||whip||['军刀','钢刀','宝刀'].includes(weapon)
  const sling=weapon==='弹弓',disc=weapon==='回旋镖',pistol=weapon==='短枪'
  const ready=attack?ramp(t,0,.109)*(1-ramp(t,.38,.67)):0
  const draw=attack&&sling?ready*(1-ramp(t,.108,.17)):0
  const cut=attack&&(melee||disc)?ramp(t,disc?.044:axe?.176:whip?.105:.147,disc?.156:axe?.452:whip?.48:.445)*(1-ramp(t,.35,.64)):0
  const wind=melee||disc?ready*(1-cut):0
  const brace=i===1?1.14:i===2?.84:1
  const fire=melee||disc||sling?0:kick*brace*(kind==='spread'?1.24:kind==='rail'?1.32:kind==='burst'?.57:1)
  const phase=a.ms*.003+i*1.7,sway=sin(phase)
  const sink=.013+.012*ready+.017*hurt+.054*fall
  const roll=.021*sway+.175*hurt+.12*fall
  const reach=melee?ramp(t,.08,.307)*(1-ramp(t,.376,.695))*Number(attack):0
  const target=a.target
  const aim=target?clamp(Math.atan2(-target.x+view9.items[i].x,view9.items[i].z-target.z),-.84,.84):0
  const facing=view9.angle?.32:0
  const yaw=PI+facing+(aim-facing)*ready*.75
  o.rotation.set(-fall*1.48,yaw,fall*.19,'YXZ')
  o.position.y+=-sink*o.scale.y+.36*fall
  o.position.z+=hurt*.15+fire*.072-.68*fall
  if(target&&reach){
   d.set(target.x-o.position.x,0,target.z-o.position.z)
   const travel=max(0,d.length()-target.size[0]*.39-(whip?1.32:.74))
   o.position.addScaledVector(d.normalize(),travel*reach)
  }
  o.updateWorldMatrix(true,false);inv.copy(o.matrixWorld).invert()
  const twist=wind*(axe?.31:.64)-cut*(axe?.25:.57)-.19*draw
  rotate(b.Spine,.048+ready*.117-.21*fire-.29*hurt+.39*fall,twist,roll)
  rotate(b.Head,-.032-.09*ready-.135*hurt+.27*fall,-.14-.6*twist,.022*sway-roll*.62)
  const stride=attack&&melee?sin(PI*reach)*.045:0
  foot(b,'Left',1,.028+.029*ready,sink-.012+stride)
  foot(b,'Right',-1,-.026-.026*ready,sink-.012)
  // The weapon follows the shooting hand; the support wrist reaches for
  // the fore-end or the sling band. The output socket is also used by FX.
  const hand=r.hand9,one=melee||disc||pistol
  const lift=min(1,ready+.05*fire)
  const pitch=axe?.42-2.12*wind+.74*cut:whip?.47-1.57*wind+.34*cut:
   melee?.53-1.8*wind+.27*cut:disc?.36-.66*wind:
   .51*(1-lift)-fire*(pistol?.52:.255)-(kind==='mortar'?.47*lift:0)
  hand.rotation.set(pitch+.55*fall-.37*hurt,axe?-.3*wind+.22*cut:melee||disc?-1.22*wind+.96*cut:(aim-facing)*.23*ready,melee?-.42*wind+.16*cut:sling?-.43+.36*lift:0,'YXZ')
  const lead=sling?'Left':'Right',support=sling?'Right':'Left',sign=sling?1:-1
  const side=one?.084+.041*wind-.11*cut:.052-.021*lift
  goal.set(sign*side,.268+.003*sway+lift*(melee?.087:.049)-.068*cut-.05*fall+.024*hurt,.062+.026*lift-(axe?.03:.063)*wind-.032*fire-.052*hurt)
  limb(b[lead+'Arm'],b[lead+'ForeArm'],b[lead+'Hand'],sign*.7,-1,-.23)
  hand.position.copy(goal)
  tip.set(0,melee||disc||sling?0:.021,sling?-.018:melee?-.004:.009).applyQuaternion(hand.quaternion)
  hand.position.add(tip)
  if(one)goal.set(.085+.025*wind,.238+.066*lift-.047*fall,.046-.051*cut)
  else if(sling)goal.set(-.048,.268+.058*lift,.079-.101*draw)
  else goal.set(.039,.268+.05*lift-.018*fire,.122-.021*fire)
  limb(b[support+'Arm'],b[support+'ForeArm'],b[support+'Hand'],-sign*.73,-1,-.18)
  const curl=(1-fall)*(.43+.22*ready)
  for(const finger of bind.fingers)finger.rotateX(curl*(finger.name.endsWith('2')?.8:1.32))
  if(disc&&attack&&t>.11&&t<.55)hand.visible=false
  if(fall>.52)hand.visible=false
 }
 function pose(o,r,m,i,a){
  const t=a.time,kick=shock(t,a.attacking,a.kind)
  const hit=a.hit||a.dying
  const hurt=hit?ramp(t,.32,.381)*(1-ramp(t,.381,.651)):0
  const fall=a.dying?ramp(t,.39,.753):0
  if(m.ride)armored(o,r,a,t,kick,hurt,fall)
  else person(o,r,m,i,a,t,kick,hurt,fall)
 }
 function reset(){
  for(const r of rigs){
   const bind=bindings.get(r.hero)
   if(bind){restore(bind);bindings.delete(r.hero)}
   r.hero.rotation.set(0,r.hero.rotation.y,0,'YXZ')
   r.car.rotation.set(0,r.car.rotation.y,0,'YXZ')
   r.pivot9?.rotation.set(0,0,0)
   for(const g of r.guns9||[])if(g){g.position.z=g.userData.restZ;g.rotation.x=g.rotation.y=0}
   if(r.hand9){r.hand9.visible=false;r.hand9.position.set(-.121,.272,.061);r.hand9.rotation.set(.44,0,0)}
  }
 }
 return {pose,reset}
})()
const poseCrew19=crewMotion19.pose,resetCrew19=crewMotion19.reset
