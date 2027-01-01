// Tactical display. Read-only prediction before resolution; use the authoritative queue afterwards.
;(()=>{
 const oldDraw=drawCombat,oldFocus=focusArena9,oldLand=lens19.land,oldRender=renderBattle
 const root=$('combat')
 const hud=document.createElement('div')
 hud.id='sequence26';hud.setAttribute('aria-label','行动顺位')
 const detail=document.createElement('div');detail.id='cost26'
 root.append(hud,detail)
 const el=(tag,txt,css)=>{let o=document.createElement(tag);o.textContent=txt;if(css)o.className=css;return o}
 const cannon=['巨炮','左舱','右舱']
 function orderOf(b) {
  const lines=[]
  if(b.phase==='play'){
   const events=[b.event,...b.pending].filter(Boolean)
   for(const e of events){
    const n=e.i??e.from
    if(lines.at(-1)===n||!(n<3?b.party[n]:b.enemies[n-3])?.hp)continue
    lines.push(n)
   }
   return lines
  }
  const members=b.party.flatMap((u,i)=>{
   if(!u.joined||!u.hp)return []
   const from=owner25(b,i),m=b.party[from]
   const action=b.orders.find(x=>x.i===i)?.a||(i===b.actor?(b.phase==='plan'?options()[b.idx]?.[2]:b.action):'gun')
   const k=action?.slice(5)
   const early=m.ride&&m.kit[3]==='HAL900'&&!broken(m,3)||['guard','repair','heal','fix','miss'].includes(action)||hp6[k]||sp6[k]||cures8[k]
   return [{i,rank:early?0:2,speed:m.speed}]
  })
  for(const i of live())members.push({i:i+3,rank:b.j.factory&&b.enemies[i].key==='factory_eye'?1:3,speed:0})
  return members.sort((a,c)=>a.rank-c.rank||c.speed-a.speed).map(x=>x.i)
 }
 function sequence(b){
  const play=b.phase==='play',order=orderOf(b)
  hud.replaceChildren(el('strong',play?'行动':'预计'))
  for(const [j,i] of order.entries()){
   let name=i<3?b.party[i].name:b.j.battery?cannon[i-3]:b.enemies[i-3].name
   if(i>=3&&b.enemies.filter(x=>x.name===name).length>1)name+='·'+(i-2)
   const on=play?j===0:i===b.actor
   const node=el('span',name,(on?'now26 ':'')+(i>=3?'hostile26':''))
   node.title=name;hud.append(node)
  }
  if(!play&&b.j.battery){
   const left=2-(b.round-1)%3
   $('notice').replaceChildren()
   for(const [i,m] of b.enemies.entries()){
    const disabled=m.iron||active8(m,'jam')||active8(m,'sleep')||active8(m,'ice')
    const note=!m.hp?'已毁':m.broken14===b.round?'已打断':(m.iron?'卡膛风险 ':disabled?'暂时停火 ':'')+(!i?(left?left+'轮后重击':'本轮重击'):'')+' → '+b.party[target25(b,i)].name
    const chip=el('span',cannon[i]+' '+note,!m.hp?'lost26':!i&&!left?'red26':'')
    $('notice').append(chip)
   }
  }
 }
 function coverage(b,u,key,ammo) {
  const k=key.startsWith('item:')?key.slice(5):null
  return splash8(u,key,k)||ammo?.id==='stray'?live().filter(i=>abs(i-b.target)<=1):wide8(u,key,k)||ammo?.area?live():[b.target]
 }
 function cost(b){
  const u=fighter25(b),aim=b.phase==='aim',plan=b.phase==='plan'
  if(!aim&&!plan)return
  let a=aim?b.action:options()[b.idx][2]
  let slot=b.slot25
  if(a.startsWith('chain:')){slot=a.slice(6);a='burst'}
  const offensive=['gun','mg','special','salvo','shell','burst'].includes(a)||a.startsWith('item:')&&offensive8(a.slice(5))
  let targets=new Set()
  if(offensive){
   const q=u.ride&&!a.startsWith('item:')?quote25(b,b.actor,a,slot,aim?b.salvoDraft25:null):null
   const ammo=a==='shell'?missile(shellKey8(u,b)):null
   const shots=q?.shots||[a]
   const coverageList=shots.map(k=>coverage(b,u,k,ammo))
   if(!q?.error)targets=new Set(coverageList.flat())
   const text=q?.error||(targets.size===1?'单体锁定':targets.size+' 个目标')+(b.j.battery&&targets.size===1?'  /  '+cannon[b.target]:'')
   detail.append(el('strong',text,q?.error?'red26':''))
   if(q&&!q.error){
    const r=reserve25(b,b.actor),label=[]
    if(q.gun)label.push('主炮 '+r.gun+' → '+(r.gun-q.gun))
    if(q.se)label.push('S-E '+r.se+' → '+(r.se-q.se))
    if(a==='shell')label.push('特殊弹 −1')
    if(!label.length)label.push('不耗弹')
    detail.append(el('span',label.join('　')))
    if(a==='salvo'){
     detail.append(el('small',shots.map((k,j)=>fireNames25[k]+'·'+coverageList[j].length+'目标').join(' / ')))
    }
   }
  }
  const ids=live()
  const markers=$('targets').querySelectorAll('button')
  markers.forEach((node,j)=>{
   const i=ids[j],m=b.enemies[i]
   if(!m)return
   const selected=targets.has(i)
   node.classList.toggle('lock',selected)
   node.classList.toggle('focus26',selected&&b.target===i)
   const twin=b.enemies.filter(x=>x.name===m.name).length>1
   const label=(b.j.battery?cannon[i]:m.name)+(twin?'·'+(i+1):'')+' '+m.hp+badges8(m)
   node.setAttribute('aria-label',label)
   node.replaceChildren()
   if(selected||badges8(m))node.append(el('span',label))
  })
  if(aim){
   const sorted=live().sort((i,j)=>point9(i+3).project(combatCam).x-point9(j+3).project(combatCam).x)
   $('quick25').querySelectorAll('button').forEach((node,j)=>{
    const i=sorted[j],m=b.enemies[i]
    if(!m)return
    node.disabled=!!targetIssue20(b,i)
    if(b.enemies.filter(x=>x.name===m.name).length>1)node.textContent=m.name+'·'+(i+1)+' '+m.hp
   })
  }
 }
 focusArena9=function(){
  oldFocus()
  allocate()
  if(!battle?.j.battery)return
  const p=combatCam.projectionMatrix.elements
  const zoom=cam.aspect>=1.4?1.14:cam.aspect>=1.14?1.06:1
  p[0]*=zoom;p[5]*=zoom
  combatCam.projectionMatrixInverse.copy(combatCam.projectionMatrix).invert()
  lens19.base()
 }
 drawCombat=function(){
  if(overlayBattle!==battle){
   overlayBattle=battle
   root.querySelectorAll('.damage26').forEach(n=>n.remove())
   $('effects').textContent=''
   resetTrails()
  }
  oldDraw()
  const b=battle
  detail.replaceChildren();hud.replaceChildren()
  if(!b||b.phase==='end')return
  sequence(b);cost(b)
  if(b.phase==='plan'){
   const list=$('wheel').querySelectorAll('button')
   for(const [i,button] of list.entries()){
    button.addEventListener('pointerenter',e=>{
     if(e.pointerType!=='mouse'||b!==battle||b.phase!=='plan'||!options()[i])return
     b.idx=i
     list.forEach((n,j)=>n.classList.toggle('sel',i===j))
     detail.replaceChildren();hud.replaceChildren()
     sequence(b);cost(b)
    })
   }
   const w=$('wheel'),n=list[b.idx]
   if(n&&w.scrollHeight>w.clientHeight+1)w.scrollTop=n.offsetTop-w.clientHeight/2+n.offsetHeight/2
  }
 }
 // Only the visual layer overlaps. Additional impact paths come from the same shot
 // and only if its range actually extends beyond the primary target.
 const trails=[],positions=new V()
 let lastBattle=null,lastEvent=null,overlayBattle=null,installed=null,delta=0
 function resetTrails(){
  for(const t of trails){t.mesh.visible=false;t.age=2}
 }
 // Allocate all 3D trace buffers during setup. Three generates object IDs
 // at construction time, which must not advance the RNG during a salvo.
 function allocate(){
  while(trails.length<16){
   const geo=new T.BufferGeometry(),pts=new Float32Array(25*3)
   geo.setAttribute('position',new T.BufferAttribute(pts,3))
   const mat=new T.LineBasicMaterial({transparent:true,depthWrite:false})
   const mesh=new T.Line(geo,mat);mesh.frustumCulled=false;mesh.visible=false
   stage.add(mesh);trails.push({mesh,pts,age:2})
  }
 }
 function pathFor(e,i,style){
  const trail=trails.find(a=>!a.mesh.visible)
  if(!trail)return
  const {mesh,pts}=trail
  const u=battle.party[e.from],gun=rigs[e.from].guns9[slot9(e)]
  const src=gun?gun.localToWorld(new V(0,0,profile9(u.kit[slot9(e)]).length)):point9(e.from)
  const dst=point9(i,.54)
  const energy=['arc','beam','wave','rail','ice'].includes(style.kind)
  const lift=energy?0:e.a==='mg'?.1:min(4,src.distanceTo(dst)*.19)
  for(let n=0;n<=24;n++){
   positions.copy(src).lerp(dst,n/24)
   positions.y+=lift*sin(PI*n/24)
   positions.toArray(pts,n*3)
  }
  mesh.geometry.attributes.position.needsUpdate=true
  mesh.material.color.setHex(energy?0x96eafb:e.a==='mg'?0xffb74b:0xffe3b8)
  mesh.visible=true;trail.age=0;trail.energy=energy;trail.e=e
 }
 function advance(b,e,dt){
  if(lastBattle!==b){resetTrails();lastBattle=b;lastEvent=null}
  if(!e||!lens19.motion){resetTrails();lastEvent=null;return}
  if(lastEvent!==e&&b.time>=.10){
   lastEvent=e
   if(e.from<3&&e.riding&&!e.support&&!e.item&&e.to>=3){
    const ids=wide8(b.party[e.from],e.a,e.item)||e.ammo?.area?live().map(i=>i+3):[e.to]
    for(const i of ids)pathFor(e,i,lens19.style)
   }
  }
  for(const t of trails){
   if(!t.mesh.visible)continue
   t.age=t.e===e?b.time:t.age+dt
   const progress=clamp((t.age-.10)/.22,0,1),life=clamp(1-(t.age-.32)/.82,0,1)
   t.mesh.geometry.setDrawRange(0,1+floor(progress*24))
   t.mesh.material.opacity=(t.age<.32?.84:.50)*life
   if(life===0)t.mesh.visible=false
  }
 }
 renderBattle=function(dt,ms){
  // Keep the original emission and damage order. Only shorten idle recovery
  // for consecutive, non-lethal allied attacks. No lookahead shots or damage.
  const b=battle,e=b.phase==='play'?b.event:null
  const emit=view9.emitter
  delta=dt
  if(emit!==installed){
   const perform=emit.perform
   installed=emit
   emit.perform=function(...args){
    perform.apply(this,args)
    advance(battle,args[0],delta)
    if(!lens19.motion)blast.intensity=0
    else blast.intensity=min(3.8,blast.intensity)
   }
  }
  oldRender(dt,ms)
  if(e&&battle===b&&b.phase==='play'&&e===b.event&&e.applied&&!e.support&&e.from<3&&
     !lens19.deaths.length&&b.time>.56&&b.pending[0]?.from<3&&
     ['gun','mg','special','burst'].includes(b.pending[0].a))nextEvent()
 }
 streak25=()=>{}
 lens19.land=function(e){
  const b=battle,units=[...b.party,...b.enemies],old=units.map(m=>m.hp+(m.ride?m.sp:0))
  oldLand.call(this,e)
  if(e.from>=3||e.support)return
  const ids=this.hits.filter(i=>i>=3&&old[i]>units[i].hp)
  if(!ids.length)return
  $('effects').getAnimations().forEach(a=>a.cancel())
  $('effects').textContent=''
  const ordered=ids.map(i=>({i,p:point9(i,.61).project(combatCam)})).sort((a,b)=>a.p.x-b.p.x)
  let right=-1,lane=0
  for(const {i,p} of ordered){
   const x=(1+p.x)*innerWidth*.5
   lane=x<right?lane+1:0;right=x+72
   const node=el('span','−'+(old[i]-units[i].hp),'damage26')
   node.style.left=clamp(x,35,innerWidth-35)+'px'
   node.style.top=clamp((1-p.y)*innerHeight*.5-30*lane,40,innerHeight-38)+'px'
   root.append(node)
   const ani=node.animate([{opacity:1,transform:'translate(-50%,-40%)'},{opacity:.87,offset:.6},{opacity:0,transform:'translate(-50%,'+(lens19.motion?'-132%':'-40%')+')'}],{duration:650/speed25()})
   ani.onfinish=ani.oncancel=()=>node.remove()
  }
 }
})()
