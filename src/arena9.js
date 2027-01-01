const view9={b:null,signature:'',items:[],fx:[]}
function combatSetup9(){
 const loader=new T.TextureLoader()
 view9.sea=loader.load(COAST10);view9.sea.colorSpace=T.SRGBColorSpace
 view9.span=bridge10();stage.add(view9.span);view9.span.visible=false
 view9.sky=loader.load(HORIZON9);view9.sky.colorSpace=T.SRGBColorSpace
 const c=canvas(1024),ctx=c.getContext('2d')
 let r=19277;const roll=()=>((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296)
 ctx.fillStyle='#827e76';ctx.fillRect(0,0,1024,1024)
 for(let i=0;i<40500;i++){
  ctx.fillStyle=roll()<.53?'#1a1a2438':'#ffdba624'
  ctx.fillRect(roll()*1024,roll()*1024,1+roll()*6,1+roll()*2)
 }
 for(let i=0;i<65;i++){
  let x=roll()*1024,z=roll()*1024;ctx.beginPath();ctx.moveTo(x,z)
  for(let j=0;j<6;j++){x+=roll()*26-13;z+=roll()*26;ctx.lineTo(x,z)}
  ctx.strokeStyle='#211b2580';ctx.stroke()
 }
 for(let x of [94,930]){
  ctx.fillStyle='#c29f6e4a';ctx.fillRect(x,0,8,1024)
  for(let z=0;z<1024;z+=128)ctx.fillRect(x+14,z,6,39+roll()*42)
 }
 for(let n=0;n<1300;n++){
  const x=roll()*1024,y=roll()*1024,r=2+roll()*19
  ctx.fillStyle=n%2?'#3e393410':'#d3a57414';ctx.beginPath();ctx.ellipse(x,y,r*1.21,r*.34,roll()*PI,0,PI*2);ctx.fill()
 }
 const map=ctex(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(6,6)
 const floor=new T.Mesh(new T.PlaneGeometry(90,90),new T.MeshLambertMaterial({map,transparent:true,opacity:.74,depthWrite:false}))
 floor.material.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', 'diffuseColor.a*=1.0-smoothstep(7.0,max(14.0,fadeCenter*.60),length(vViewPosition)-fadeCenter);\n#include <opaque_fragment>')
  shader.fragmentShader='uniform float fadeCenter;\n'+shader.fragmentShader
  shader.uniforms.fadeCenter=view9.fadeCenter
 }
 view9.fadeCenter={value:14}
 floor.rotation.x=-PI/2;floor.position.y=-.04;floor.renderOrder=-5;stage.add(floor);view9.floor=floor
 stage.fog=new T.FogExp2(0xbcb4a4,.006)
 const edge=new T.DirectionalLight(0xffd4a5,.94);edge.position.set(-3,5,-7);stage.add(edge)
 const rails=mill9('arena-perimeter',p=>{
  for(let side of [-1,1])for(let n=0;n<7;n++){
   let z=-8+3*n,x=side*12.5
   p(dark9,.6,.78,2.74,x,.39,z)
   p(steel9,.54,.14,2.65,x,.82,z)
   for(let j=-2;j<=2;j++)p(n%3?rust9:brass9,.65,.35,.22,x,.48,z+j*.46,'',false,.52)
   if(n%3===0){p(dark9,.2,3,.2,x,1.5,z);p(glow9,.26,.44,.26,x,2.89,z,'',true)}
  }
 })
 stage.add(rails);view9.rails=rails
 redoubt25();view9.fort=fort11();stage.add(view9.fort);view9.fort.visible=false
 verge19();loadArsenal19();view9.emitter=plasma19()
 const back=new T.DirectionalLight(0xffefcf,.84);back.position.set(4,3,-1);stage.add(back)
}
function skin9(m,i,b){
 if(m.obj.userData.fitted9)return
 const id=resolve13(b.j,m.key,i-3)
 m.obj.removeFromParent()
 const o=fauna13(id),wrap=new T.Group(),inner=new T.Group(),d=dimensions9(b,m,i)
 o.userData.id10=id
 inner.add(o);wrap.add(inner);stage.add(wrap)
 let box=new T.Box3().setFromObject(o),span=box.getSize(new V()),center=box.getCenter(new V())
 o.position.set(-center.x,-box.min.y,-center.z)
 inner.scale.set(d[1]/max(span.x,.01),d[2]/max(span.y,.01),d[0]/max(span.z,.01))
 wrap.userData.id10=o.userData.id10;wrap.userData.flight13=['wasp','mm_25','mm_34','mm_22','factory_eye','factory_hypno'].includes(id)
 wrap.userData.fitted9=true;wrap.userData.transient=true;m.obj=wrap
}
function setupArena9(b){
 const sig=b.party.map(m=>[driver25(b.party,b.party.indexOf(m)),m.ride,m.joined,m.gun,...m.kit.slice(0,3)].join()).join('|')+'-'+b.enemies.length
 if(view9.b===b&&view9.signature===sig)return
 const fresh=view9.b!==b
 view9.b=b;view9.signature=sig
 const boss=!!(b.j.battery||b.j.contract||b.j.boss||b.j.duel)
 const entries=[...b.party,...b.enemies].map((m,i)=>({m,i,size:dimensions9(b,m,i),x:0,z:0}))
 let team=entries.slice(0,3).filter(p=>p.m.joined&&driver25(b.party,p.i)===p.i),foes=entries.slice(3)
 const span=max(...team.map(p=>p.size[0])),threat=max(...foes.map(p=>p.size[0]))
 const solo=team.length===1&&foes.length===1
 const angle=boss?0:solo?-60:foes.length>3?-47:-51
 let distance=boss?max(4.25,(span+threat)*.5+3):(span+threat)*.5+(solo?(team[0].m.ride?3.92:1.65):3.2+.55*(team.length+foes.length))
 function line(list,z,ally){
  let sorted=[]
  for(let j=0;j<list.length;j++)j%2?sorted.unshift(list[j]):sorted.push(list[j])
  const xs=Presentation.footprint(sorted.map(p=>p.size),ally?(boss&&list.length===2?4.2:1.32):.96)
  const offset=boss&&!ally&&list[0].i===3?xs[sorted.indexOf(list[0])]:0
  for(let [n,p] of sorted.entries()){
   p.x=xs[n]-offset;p.z=z+(ally&&p.i!==0?.68:!ally&&boss&&p.i!==3?-.93:0)
   const row=p.i<3?friendly[p.i]:hostile[p.i-3]
   row[0]=p.x;row[1]=p.z
  }
 }
 line(team,distance*.55,true)
 line(foes,-distance*.55,false)
 if(boss&&foes.length%2===0&&foes.length>2){
  const end=foes[foes.length-1]
  end.z-=1.15;hostile[end.i-3]=[end.x,end.z]
 }
 if(!boss)for(const p of [...team,...foes]){
  const off=p.x
  const turn=(p.i<3?19:abs(angle)-8)*PI/180
  p.x=cos(turn)*off;p.z+=sin(turn)*off
  const row=p.i<3?friendly[p.i]:hostile[p.i-3]
  row[0]=p.x;row[1]=p.z
 }
 if(!b.j.contract){
  const gap=view9.gap23=Space23.spacing(team,foes)
  for(const p of team){p.z+=gap.shift*.5;friendly[p.i][1]=p.z}
  for(const p of foes){p.z-=gap.shift*.5;hostile[p.i-3][1]=p.z}
 }
 for(const p of entries.slice(0,3)){
  const anchor=entries[driver25(b.party,p.i)]||p
  if(anchor!==p){p.x=anchor.x;p.z=anchor.z}
 }
 for(let {m,i} of foes)skin9(m,i,b)
 view9.items=entries;view9.angle=angle
 view9.boxes=[...team,...foes]
 for(let {m,i} of team)kit9(rigs[i],m,i)
 if(fresh){
  view9.verge.visible=false;stage.fog.density=.006;stage.fog.color.setHex(0xbcb4a4)
  view9.floor.scale.setScalar(1);view9.floor.position.z=0;view9.floor.material.map.repeat.set(6,6)
  view9.span.scale.setScalar(1);view9.rails.scale.setScalar(1);view9.rails.position.z=0
  const underground=s.area>=240?!district15[s.area].out:isMine()||indoor()
  const coast=b.j.contract==='ape'
  const zone=siegeZones[b.j.contract]?.[0]||([144,145,146].includes(s.area)?'mill':underground?'mine':'road')
  stage.background=zone==='road'?view9.sky:theatre25(zone)
  for(const r of view9.redoubt25){r.visible=!!b.j.battery;r.when=0}
  view9.floor.material.map.offset.set(0,0)
  view9.rails.visible=boss&&!underground&&!coast
  view9.fort.visible=!!b.j.battery
  if(b.j.battery){view9.fort.position.set(0,0,foes[0].z);view9.fort.rotation.z=0}
  view9.span.visible=coast;view9.floor.visible=!coast
  view9.floor.material.color.setHex(underground&&biome9(s.x,s.z)!=='snow'?0x7a9299:biome9(s.x,s.z)==='snow'?0xcbeaff:biome9(s.x,s.z)==='sand'?0xc6a59c:0xaca89f)
  if(zone==='rift'||zone==='ice'||zone==='scrap')view9.floor.material.color.setHex(zone==='rift'?0xeeb26f:zone==='ice'?0xd2e8ff:0xaa7455)
  view9.floor.material.opacity=underground?.79:1
  if(boss&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   $('combat').animate([{filter:'brightness(.76)'},{filter:'brightness(1)'}],{duration:260})
   $('notice').animate([{transform:'translateX(-50%) translateY(-8px)',opacity:.1},{transform:'translateX(-50%)',opacity:1}],{duration:320})
  }
  $('combat').classList.toggle('elite9',boss)
 }
}
// Keep squad size readable. Solve depths in metres for two formations on
// the same plane with an off-axis, level camera. Never shrink the model.
function giantFrame16(b,tall){
 const a=cam.aspect,foes=view9.items.slice(3),heroes=view9.items.slice(0,3).filter(v=>v.m.joined&&driver25(b.party,v.i)===v.i)
 const fov=50,F=2*Math.tan(fov*PI/360),horizon=tall?.382:clamp(.29+.012*foes[0].size[2],.396,.549)
 const giant=foes.filter(v=>quarry16(b,v.i)),guards=foes.filter(v=>!quarry16(b,v.i))
 const mid=tall?.5:.406,headspace=innerHeight<500?.194:.15
 const lead=max(...heroes.map(p=>p.size[0]))*.5
 const teamEdge=max(...heroes.map(p=>abs(p.x)+p.size[1]/2))
 const d=lead+max(heroes.some(p=>p.m.ride)?16.88:10.83,teamEdge/(F*a*(tall?.321:.311)))
 const y=(d-lead)*F*(tall?.631-horizon:.784-horizon)
 const order=giant.slice().sort((l,r)=>l.x-r.x)
 const line=Presentation.footprint(order.map(v=>v.size),2.8)
 const edge=max(...order.map((v,j)=>abs(line[j])+v.size[1]*.5))
 const front=max(d+max(4,lead+2),y/(F*((tall?.517:.639)-horizon)),edge/(F*a*(tall?.415:.345)),...giant.map(v=>{
  const maxY=v.size[2]-y+.1
  // Tall crests lie behind the nose on long hulls. Allow negative space
  // in the box corners but never clip them at the top of the viewport.
  const inset=(['mammoth','rommel','gomez','muscleCar','centipede','south','king'].includes(b.j.contract)||v.m.key==='muscleCar')?.32:.086
  return max(maxY/(F*(horizon-.04)),maxY/(F*(horizon-headspace))-inset*v.size[0])
 }))
 let length=0
 for(const v of heroes){v.z=v.i===0?-.24:0;friendly[v.i][1]=v.z}
 for(let j=0;j<order.length;j++){
  const v=order[j]
  v.x=line[j];v.z=d-front-v.size[0]*.5
  length=max(length,front+v.size[0])
 }
 for(let j=0;j<guards.length;j++){
  const v=guards[j],side=j%2?1:-1
  const gdepth=tall?max(d*1.77,42):guards.length===1?d+6:max(d+4,front*.52)
  const shift=guards.length===1?(tall?.32:.3):(tall?.191:.188)+(j>>1)*(tall?.103:.078)
  v.z=d-gdepth;v.x=side*F*a*gdepth*shift
 }
 view9.gap23=Space23.spacing(heroes,foes)
 // The giant and its escorts have independent sightlines. Double the clear
 // depth for each and preserve the escorts' horizontal screen angles.
 for(const v of foes){
  const gap=Space23.spacing(heroes,[v]),depth=d-v.z
  v.z-=gap.shift
  if(guards.includes(v))v.x*=(d-v.z)/depth
  length=max(length,d-v.z+v.size[0]*.5)
 }
 // Narrow the field while lifting the lens. Fit the whole opposing silhouette
 // above the player cards, then place the escorts on separate lines of sight.
 const D=d*2.75,eye=max(y*1.65,(D-lead)*(tall?.135:.197))
 const pitch=Math.atan(eye/(D+.38*(length-d))),targetY=eye-D*Math.tan(pitch)
 const bottom=tall?.635:.785,foot=Math.tan(Math.atan(eye/(D-lead))-pitch)
 const depth=(z,h)=>cos(pitch)*(D-z)+sin(pitch)*(eye-h)
 let aperture=F/2.72
 view9.clearance24=[]
 for(const v of giant){
  const r=Expedition24.retreat(heroes,v,d,false)
  v.z=r.z
  const h=v.size[2]+.16,z=v.z+v.size[0]*(h<eye?-.5:.5)
  const top=Math.tan(Math.atan((eye-h)/(D-z))-pitch)
  aperture=max(aperture,(foot-top)/(bottom-headspace),(abs(v.x)+v.size[1]*.52)/(a*(tall?.448:.351)*depth(v.z+v.size[0]*.5,h)))
  view9.clearance24.push([r.before,Expedition24.clearance(heroes,v)])
 }
 for(const v of guards){
  const prev=Expedition24.clearance(heroes,v)
  const slope=v.x/(F*(d-v.z))*aperture
  let lo=0,hi=2*prev+v.size[0]+20
  for(let i=0;i<19;i++){
   const m=.5*(lo+hi)
   if(Expedition24.clearance(heroes,v,slope*depth(v.z-m,0),v.z-m)<2*prev)lo=m
   else hi=m
  }
  v.z-=hi;v.x=slope*depth(v.z,0)
  view9.clearance24.push([prev,Expedition24.clearance(heroes,v)])
 }
 length=max(...foes.map(v=>D-v.z+v.size[0]*.5))
 for(const v of foes){hostile[v.i-3][0]=v.x;hostile[v.i-3][1]=v.z}
 const extent=max(length*1.45,74)
 view9.floor.scale.set(extent/80,extent/80,1)
 view9.floor.position.z=D-extent*.51
 view9.floor.material.map.repeat.set(extent/11,extent/11)
 view9.fadeCenter.value=length*.92
 view9.rails.scale.set(max(edge+2,13)/12,1.5,extent/20)
 view9.rails.position.z=D-.6*extent
 const bridge=view9.span
 if(bridge.visible){
  bridge.scale.set(max(1,(edge+2)/9, ...guards.map(v=>(abs(v.x)+1.7)/9)),1, max(1.5,extent/35))
  bridge.position.z=0
 }
 stage.fog.density=min(.0016,.145/length)
 const offset=bottom-foot/aperture
 combatCam.fov=2*Math.atan(aperture/2)*180/PI;combatCam.aspect=a;combatCam.far=extent*2.1
 combatCam.position.set(0,eye,D);combatCam.lookAt(0,targetY,0)
 combatCam.updateProjectionMatrix()
 combatCam.projectionMatrix.elements[8]=1-2*mid
 combatCam.projectionMatrix.elements[9]=2*offset-1
 combatCam.projectionMatrixInverse.copy(combatCam.projectionMatrix).invert();combatCam.updateMatrixWorld()
 view9.frame={distance:D,eye:[0,eye,D],target:[0,targetY,0],angle:0}
}
function focusArena9(){frame19();lens19.base()}
function frame19(){
 const b=battle;if(!b)return
 setupArena9(b)
 const tall=cam.aspect<1.14
 const sx=min(1,cam.aspect*941/1672),sy=min(1,1672/(941*cam.aspect))
 for(const map of [view9.sky,view9.sea]){map.repeat.set(sx,sy);map.offset.set((1-sx)*.5,(1-sy)*.55-(map===view9.sea?.174*sy:0))}
 if(view9.siege)view9.siege.visible=false
 if(b.j.contract){giantFrame16(b,tall);siegeGround(b);return}
 const q=Presentation.frame(view9.boxes,view9.angle,view9.angle?(b.enemies.length>3||b.party.filter(u=>u.joined).length>1?19:8):b.j.battery?14:b.j.contract==="ape"?12.5:15,cam.aspect,37,[tall?.872:view9.angle?.704:.72,tall?.521:b.j.battery?.638:.60])
 art19(q);view9.frame=q;view9.fadeCenter.value=q.distance-4
 if(view9.angle)stage.fog.density=min(.006,.17/q.distance)
 combatCam.fov=37;combatCam.aspect=cam.aspect;combatCam.far=max(130,q.distance*3)
 combatCam.position.fromArray(q.eye);combatCam.lookAt(...q.target)
 combatCam.updateProjectionMatrix()
 combatCam.projectionMatrix.elements[8]=tall?0:view9.angle?clamp(174/innerWidth,.166,.207):.134
 combatCam.projectionMatrix.elements[9]=tall?-.19:-.047
 combatCam.projectionMatrixInverse.copy(combatCam.projectionMatrix).invert();combatCam.updateMatrixWorld()
}
function point9(i,f=.58){
 const {x,z,size}=view9.items[i]
 return new V(x,size[2]*f,z)
}
function anchor9(i){
 const v=point9(i).project(combatCam)
 return {left:(1+v.x)*50+'%',top:(1-v.y)*50+'%'}
}
function target9(el,i){
 const p=view9.items[i],center=point9(i).project(combatCam),cap=point9(i,1).project(combatCam)
 const solo=view9.angle&&battle.enemies.length===1
 const h=max(36,min(innerHeight*(solo?.43:.25),abs(center.y-cap.y)*innerHeight*(solo?1.46:1.14)))
 const w=clamp(h*(solo?.75:1)*(view9.angle?max(p.size[1],p.size[0]):p.size[1])/p.size[2],36,innerWidth*(solo?.36:.175))
 // A projected target must never cover the centre of another live target.
 let width=w
 if(view9.angle&&battle.enemies.length>1){
  for(const j of live())if(j+3!==i){
   const n=point9(j+3).project(combatCam)
   if(abs(n.y-center.y)*innerHeight<h+2)width=min(width,abs(n.x-center.x)*innerWidth*.88)
  }
  el.style.minWidth=min(28,width)+'px'
 }
 Object.assign(el.style,anchor9(i),{width:width+'px',height:h+'px'})
 if(quarry16(battle,i)){
  const crest=point9(i,1);crest.z+=p.size[0]*.081
  const top=(1-crest.project(combatCam).y)*innerHeight*.5
  const lockCenter=(1-center.y)*innerHeight*.5
  const pad=max(innerHeight*.116+29,min(top-3,lockCenter-h*.5))
  el.style.setProperty('--quarry-label',Math.round(pad-lockCenter+h*.5)+'px')
 }
 el.setAttribute('aria-label',p.m.name+' '+p.m.hp)
}
function place9(m,i,dt,t,e,ms){
 const a=action19(i,e,t,ms)
 const {x,z,size:[l,w,h]}=view9.items[i],ally=i<3,r=rigs[i],o=ally?m.ride?r.car:r.hero:m.obj
 if(ally&&(!m.joined||driver25(battle.party,i)!==i)){r.hero.visible=r.car.visible=shadows[i].visible=false;return}
 if(ally){
  r.hand9.visible=!!m.hp;r.hero.visible=!m.ride&&(m.hp>0||a.dying);r.car.visible=m.ride&&(m.hp>0||a.dying)
  if(m.ride)o.scale.set(w/(o.userData.width12||.72),h/(o.userData.height12||.72),l)
  else{r.mixer.update(dt);o.scale.setScalar(h/r.height9)}
  o.rotation.y=PI+(view9.angle&&!m.ride?.32:0)
 }else{
  o.visible=!!m.hp||a.dying
  
  if(o.userData.id10&&!battle.j.battery)o.rotation.y=quarry16(battle,i)?0:view9.angle?clamp(-x*.036,-.12,.12):clamp(Math.atan2(-x,max(1,-z+3)),-.43,.43)
 }
 o.position.set(x,.015+(battle.j.battery&&!ally?(i>3?1.621:.501):ally?0:o.userData.flight13?.245+.074*sin(.004*ms+i):.003),z)
 if(ally&&m.ride){
  const turret=r.pivot9,aim=e&&e.from===i&&!e.support?e.to:3+battle.target,target=view9.items[aim]
  const a=target&&aim>=3?Math.atan2(x-target.x,z-target.z):0
  turret.rotation.y+=(a-turret.rotation.y)*(1-Math.exp(-dt*15))
 }
 if(ally)poseCrew19(o,r,m,i,a)
 else poseFauna19(o,m,i,a)
 aimEncounter(m,i,a,e)
 if(ally&&m.ride)damageLook25(r,m,ms)
 if(!ally&&battle.j.battery)liveGun25(m,o,i,e,ms)
 const sh=shadows[i];sh.visible=o.visible;sh.position.set(o.position.x,battle.j.battery&&!ally?(i>3?1.665:.545):.056,o.position.z);sh.scale.set(w*2.14,1,l*1.89)
}
const slot9=e=>e.a==='mg'?1:e.a==='special'?2:0
