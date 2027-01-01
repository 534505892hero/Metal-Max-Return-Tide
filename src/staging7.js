// The same pair of leaves is reused on both sides. Outdoor routes, lifts and stairs bypass it.
let door7=null,frame7=null
function doorRoute7(area,p){
 if((area>=320&&area<=339)||(p.to>=320&&p.to<=339))return true;const outside=[0,12,17,120,116]
 return p.to!==1&&area!==1&&(outside.includes(area)||outside.includes(p.to)||area===2&&p.to===4||area===4&&p.to===2)
}
function leaves7(){
 const g=new T.Group(),panels=[]
 for(const d of [-1,1]){
  const leaf=new T.Group();panels.push(leaf);g.add(leaf)
  block5(leaf,0x354344,.62,1.38,.09,0,.69,0)
  block5(leaf,0x805033,.54,1.19,.1,0,.68,0)
  for(const y of [.25,1.11])block5(leaf,0x273437,.57,.077,.125,0,y,0)
  block5(leaf,0xffc268,.08,.165,.15,-d*.2,.64,0)
  block5(g,0x273538,.12,1.52,.19,d*.68,.76,0)
 }
 block5(g,0x263234,1.55,.12,.18,0,1.49,0)
 return {g,panels}
}
function through7(p,transfer){
 const from=s.area,{g,panels}=frame7??=leaves7()
 const place=(gate)=>{
  env.scene.add(g)
  g.rotation.y=gate.id==='sideExit'||gate.id==='side'?PI/2:0
  g.position.set(gate.x,.025,gate.z+(gate.id==='side'?0:s.area===0?-.22:.1))
  g.scale.set(mayDrive(gate.to)&&mayDrive(s.area)?1.66:1,1,1)
 }
 place(p);walking=false
 document.body.classList.add('passing7')
 let end=[p.x,p.z],body,base,walker
 const pick=()=>{
  for(const r of rigs)r.pointer.visible=false
  const i=s.team.findIndex(u=>u.joined&&u.hp)
  body=i<0?null:s.team[i].ride?rigs[i].car:rigs[i].hero
  base=body?.position.clone();walker=body===rigs[i]?.hero?rigs[i]:null
  if(i>=0){rigs[i].shadow.visible=false;rigs[i].Running.weight=body===rigs[i].hero?1:0;rigs[i].Idle.weight=1-rigs[i].Running.weight}
 }
 pick()
 const animate=Progression.passage(.30,.30,(t,passed)=>{
  const w=smooth(clamp((t-.07)*1.65,0,1))
  panels[0].position.x=-.31-.57*w;panels[1].position.x=.31+.57*w
  if(body){
   const k=smooth(max(0,(t-.4)/.6))
   body.position.x=blend(base.x,end[0],k);body.position.z=blend(base.z,end[1],k)
  }
 },()=>{
  transfer()
  const dest=env.gates.filter(q=>q.to===from).sort((a,b)=>dist(a)-dist(b))[0]
  if(dest){place(dest);end=[dest.x,dest.z];heading=Math.atan2(s.x-dest.x,s.z-dest.z);for(const r of rigs)r.dir=heading}else{g.removeFromParent();end=[s.x,s.z]}
  pick();if(body)body.rotation.y=heading
 },()=>{
  g.removeFromParent();door7=null;document.body.classList.remove('passing7')
  if(walker){walker.Running.weight=0;walker.Idle.weight=1}
  moveArt(.016,false)
 })
 door7=dt=>{walker?.mixer.update(dt);animate(dt)}
}
async function resurrection7(ids){
 const doctor=idPoint('10_0').actor,initial=doctor.rotation.clone()
 const scene=env.scene,glow=temp(new T.Group())
 scene.add(glow)
 const light=scene.children.find(o=>o.isDirectionalLight),old=light?.color.clone(),energy=light?.intensity
 const arcs=[]
 for(let j=0;j<4;j++)for(let a=0;a<7;a++)arcs.push(block5(glow,j%2?0x8adfff:0xe3ffff,.015,.015,.12,0,0,0,true))
 function pulse(w){
  glow.visible=w>.035
  if(light){light.color.copy(old).lerp(cyan,w);light.intensity=energy+2.3*w}
  doctor.rotation.set(initial.x-.15*w,1.3,initial.z+.1*w)
  if(!glow.visible)return
  let i=0
  for(let j=0;j<4;j++){
   const side=j%2?1:-1
   let prev=new V(6.83,1.27,8+side*.66)
   for(let a=1;a<=7;a++){
    const q=a/7,noise=sin(q*PI),mesh=arcs[i++]
    const pos=new V(6.83+q*(j<2?-.18:.5)+noise*(Math.random()-.5)*.22,1.27-.31*q+noise*(Math.random()-.5)*.27,8+side*.66*(1-q))
    mesh.position.copy(prev).lerp(pos,.5);mesh.lookAt(pos);mesh.scale.set(.009+.014*w,.009+.014*w,prev.distanceTo(pos)+.014);prev=pos
   }
  }
 }
 const cyan=new T.Color(0x7adfff)
 cut.clean.push(()=>{doctor.rotation.copy(initial);if(light){light.color.copy(old);light.intensity=energy}})
 onStage()
 for(const r of rigs){r.litter.visible=r.sign.visible=r.hero.visible=false}
 pulse(0)
 for(const [order,i] of ids.entries()){
  const r=rigs[i],hero=r.hero,unit=s.team[i],bones=[]
  hero.visible=true;hero.scale.setScalar(1.53)
  r.Running.weight=0;r.Idle.weight=1;r.mixer.update(.016)
  hero.traverse(b=>{if(b.isBone&&/(UpLeg|ForeArm|Spine1|Head)$/.test(b.name))bones.push([b,b.rotation.clone()])})
  const reset=()=>{for(const [b,rot] of bones)b.rotation.copy(rot)}
  cut.clean.push(reset)
  function pose(rise,shock=0,hop=0){
   const sit=rise*(1-hop),turn=smooth(rise)
   reset()
   for(const [b] of bones){
    if(b.name.endsWith('UpLeg'))b.rotation.x-=sit*1.34+shock*.16
    if(b.name.endsWith('Spine1'))b.rotation.x+=sit*.18-shock*.22
    if(b.name.endsWith('Head'))b.rotation.x+=.13*sit-.21*shock
    if(b.name.endsWith('ForeArm'))b.rotation.z+=(b.name.includes('Left')?1:-1)*shock*.36
   }
   hero.rotation.set((-PI/2+.05+.13*shock)*(1-rise)+.11*sin(hop*PI),(1-turn)*PI/2,0,'YXZ')
   const pivot=new V(0,.55,0).applyQuaternion(hero.quaternion)
   hero.position.set(7+.12*turn,.84+.115*shock+.08*sin(PI*rise),8+.39*turn)
   hero.position.lerp(new V(7.14,.56,9.08),hop).sub(pivot);hero.position.y+=.19*sin(hop*PI)
  }
  pose(0)
  await cameraTo([6.82,.81,8],[-2.05,3.0,4.54],order?.32:.72)
  if(!order)await say('明奇博士',line('06:65'),[],'06:65')
  for(let j=0;j<3;j++){
   fx4('repair',.34)
   await tween(.3,t=>{const w=t<.22?t/.22:((1-t)/.78)**2;pulse(w);pose(0,w)})
   pulse(0);await pause(j===2?.2:.105)
  }
  await tween(.72,t=>pose(smooth(t)))
  await pause(.17)
  await tween(.45,t=>pose(1,0,smooth(t)))
  reset();hero.rotation.set(0,0,0);unit.hp=unit.maxhp;fx4('heal')
  if(order<ids.length-1){await walkActor(hero,8.48,9.32,.45);hero.visible=false}
 }
}
