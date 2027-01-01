// Visual event state stays out of gameplay objects (including follow-up shots).
const lens19={
 event:null,style:null,hits:[],deaths:[],projection:new T.Matrix4(),
 motion:!matchMedia('(prefers-reduced-motion: reduce)').matches,
 base(){this.projection.copy(combatCam.projectionMatrix)},
 reset(){this.event=null;this.hits.length=this.deaths.length=0;this.style=null;this.zoom=1},
 begin(e){
  if(e===this.event)return
  this.reset();this.event=e
  if(e)this.style=signature19(e)
 },
 sample(e,t){
  const m=combatCam.projectionMatrix.copy(this.projection).elements
  this.zoom=1
  if(!e||e.support||!this.motion)return
  const owner=battle.party[e.from],boss=quarry16(battle,e.from)
  const big=boss||e.skill14||e.a==='special'||owner?.ride&&slot9(e)===0&&!e.item
  const finish=this.deaths.includes(e.to)
  if(!big&&!finish)return
  const blend=smooth(clamp((t-.11)/.27,0,1))
  const push=big?smooth(clamp(t/.26,0,1))*(boss?.133:.095):0
  const punch=finish?.115*smooth(clamp((t-.32)/.17,0,1)):0
  const ease=1-smooth(clamp((t-.49)/.31,0,1))
  const z=this.zoom=1+(push+punch)*ease
  const aim=point9(e.from,.59).lerp(point9(e.to,.5),blend).project(combatCam)
  const shock=big?max(0,1-abs(t-.34)*10)*.008:0
  m[0]*=z;m[5]*=z
  m[8]+=(z-1)*(aim.x+m[8])+shock*sin(t*105)
  m[9]+=(z-1)*(aim.y+m[9])+shock*cos(t*137)
  combatCam.projectionMatrixInverse.copy(combatCam.projectionMatrix).invert()
 },
 land(e){
  const units=[...battle.party,...battle.enemies]
  const before=units.map(u=>[u.hp,u.sp,u.ride])
  e.applied=true;impact(e)
  units.forEach((u,i)=>{
   const [hp,sp,ride]=before[i]
   if(hp>u.hp||sp>u.sp||ride&&!u.ride||e.to===i&&!e.support&&e.loss!==0){
    this.hits.push(i)
    if(hp&&!u.hp)this.deaths.push(i)
   }
  })
 }
}
function renderBattle(dt,ms){
 const b=battle,e=b.phase==='play'?b.event:null
 if(combatCam.aspect!==cam.aspect||view9.items.length!==b.enemies.length+3)drawCombat()
 const t=b.time+=dt
 lens19.begin(e)
 if(e&&t>.32&&!e.applied)lens19.land(e)
 lens19.sample(e,t)
 for(const {m,i} of view9.items)place9(m,i,dt,t,e,ms)
 blast.intensity=0
 view9.emitter.perform(e,t,lens19.style,lens19.hits)
 gl.render(stage,combatCam)
 if(e&&t>(e.support?.52:.84))nextEvent()
}
function action19(i,e,t,ms){
 const self=e&&!e.support&&i===e.from
 return {attacking:!!self,hit:lens19.hits.includes(i),dying:lens19.deaths.includes(i),kind:self?lens19.style?.kind:'',action:self?e.a:'',weapon:self?lens19.style?.weapon:'',time:t,ms,target:self?view9.items[e.to]:null}
}
// Broken road shoulder, slag, tufts and crystal deposits. Two merged meshes, outside the playable strip.
function verge19(){
 let v=47
 const rng=()=>((v=Math.imul(v,1664525)+1013904223>>>0)/4294967296)
 const root=foundry10('roadside-19',p=>{
  for(let j=0;j<195;j++){
   const dx=rng()*21-10.5,dz=-3.35-rng()*2.14,size=.04+rng()**5*.45
   p('nut',j%2?0x554359:0x775447,dx,size*.09-.04,dz,size*1.41,size*.58,size,.4,rng()*5,.13)
   if(j%4===0)for(let i=0;i<7;i++)p('gem',i%2?0xc09458:0x604758,dx+(rng()-.5)*.25,.05,dz,.028,.18+rng()*.26,.04,.25,rng()*.41,rng()-.5)
  }
  for(const sign of [-1,1]){
   const x=sign*5.8,z=-4.1
   for(let j=0;j<3;j++){
    const dx=x+sign*j*1.38,y=.52-.13*j
    p('slab',0x423647,dx,y,z,.13,1.4,.18,.1,.09,-.14)
    p('slab',0xffab4f,dx,y+.5,z,.156,.09,.22,.1,.09,-.14,true)
    p('slab',0x504452,dx,y,z,1.49,.21,.11,0,0,-.1*sign)
    for(let i=-3;i<4;i++)p('slab',0xc28047,dx+.19*i,y-.018*sign*i,z+.06,.065,.21,.02,0,0,-.43)
   }
   for(let j=0;j<12;j++){
    const h=.27+rng()**2*1.3
    const dx=sign*(4.7+rng()*1.5),dz=-5.8+rng()*.65
    p('gem',j%2?0x4e2c81:0x334b80,dx,h*.32,dz,.24,h,.34,.1,j*.31,sign*.52*(rng()-.38))
    p('gem',0xb88eff,dx,h*.31,dz+.11,.019,h*.47,.05,.09,j*.31,sign*.06,true)
   }
  }
 })
 stage.add(root);root.visible=false;view9.verge=root
}
function art19(q){
 const v=view9.verge,day=stage.background===view9.sky
 v.visible=!!view9.angle&&day&&q.distance<13&&cam.aspect>.75
 if(v.visible){
  v.rotation.y=view9.angle*PI/180
  const r=clamp(q.distance*.148,.85,1.46);v.scale.set(r,r*.5,r*.66)
  v.position.set(q.target[0],0,q.target[2])
 }
}
