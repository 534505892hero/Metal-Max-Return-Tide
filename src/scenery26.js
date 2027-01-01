// Isolated presentation layer; missions and hit rolls remain with their original owners.
;(()=>{
 const previousFrame=fieldFrame24,oldInteract=interact,baseArt=moveArt,baseMap=mapDraw
 const shape=new WeakMap(),noon=new T.Color(0xffdda0),midnight=new T.Color(0x6688cd)
 let lens=0,sceneSeen,flare,caution
 const smoothstep=x=>(x=clamp(x,0,1),x*x*(3-2*x))
 function lamp(parent,x,y,z,w,h,col,opacity=.7,roll=0){
  if(!flare){
   const c=canvas(128),ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
   for(const [at,v] of [[0,1],[.25,.62],[.54,.24],[.86,.038],[1,0]])g.addColorStop(at,'rgba(255,255,255,'+v+')')
   ctx.fillStyle=g;ctx.fillRect(0,0,128,128);flare=ctex(c)
  }
  const o=node(parent,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:col,transparent:true,map:flare,depthWrite:false,opacity,blending:T.AdditiveBlending}),x,y,z)
  o.rotation.order='YXZ';o.rotation.set(-PI/2,roll,0)
  o.castShadow=o.receiveShadow=false
  return o
 }
 function buildScene(a,id){
  const fx={glows:[],boxes:[],links:[],lamps:new T.Group(),lights:a.sun25.map(([l,i])=>[l,i,l.color.clone()])}
  shape.set(a,fx)
  fx.grass=a.scene.children.filter(m=>m.isInstancedMesh&&m.material?.isMeshBasicMaterial&&m.geometry?.attributes?.position?.count===18)
  const g=fx.lamps
  a.scene.add(g)
  if(id===0||townZones.has(id)||district15[id]?.out){
   const site=a.gates.filter(v=>v.to!==1&&v.to!==256).slice(0,12)
   for(let v of site){
    const big=v.id==='garage',warm=v.id==='inn'||v.id==='bar'
    const l=lamp(g,v.x,.073,v.z+.69,big?5.55:3.8,big?4.3:2.74,warm?0xff973b:0xffaf56,.73)
    fx.glows.push([l,big?.88:.6,v])
   }
   fx.focus=foundry10('doorEdge26',p=>{
    for(const sign of [-1,1]){
     p('slab',0xffce7e,sign*.49,.109,.38,.32,.025,.049,0,0,0,true)
     p('slab',0xffce7e,sign*.64,.109,.24,.042,.025,.32,0,0,0,true)
    }
   })
   a.scene.add(fx.focus)
   if(id===0){
    g.add(foundry10('canopies26',p=>{
     for(const [x,z,w,col]of [[8,11,1.08,0xffd579],[7,5,.61,0xff9959],[13,3,.56,0xf6a66b],[4,10,.54,0xffd182]]){
      for(const k of [-1,1]){
       p('slab',0x37291d,x+w*k,.72,z,.074,1.44,.075)
       p('slab',col,x+w*k,1.32,z,.093,.26,.108,0,0,0,true)
      }
      p('slab',0x392717,x,1.49,z,w*2+.19,.09,.15)
      p('slab',col,x,1.456,z+.08,w*1.72,.039,.068,0,0,0,true)
     }
    }))
   }
  }else if(id>=137&&id<=143){
   for(const po of a.points){
    if(/^box/.test(po.id)){
     const l=lamp(g,po.x,.11,po.z+.19,5.2,3.9,0x54e7ff,.76)
     fx.boxes.push([l,'box.'+id+'.'+contactKey(po)])
    }
   }
   for(const po of a.points.filter(o=>/^[0-9]+_/.test(o.id)))lamp(g,po.x,.13,po.z+.46,4.1,3.3,0xffa551,.48)
   for(const po of a.gates){
    lamp(g,po.x,.084,po.z,5.2,3.3,0x3ed4ff,.92)
    lamp(g,po.x,.09,po.z+.31,1.4,2.1,0x96ffff,.64)
   }
   g.add(foundry10('seam26/'+id,p=>{
    for(const po of a.gates)for(let k of [-1,1])for(let n=0;n<4;n++)
     p('gem',n===0?0x8befff:0x64b2c4,po.x+k*(1+.12*n),.12,po.z-.75+n*.34,.18,.64-.092*n,.17,0,.32*n,.21*k,n===0)
   }))
  }else if(id>=144&&id<=146){
   for(const q of a.gates)lamp(g,q.x,.105,q.z,3.3,2.36,0x66e7ed,.54)
   if(id===146)lamp(g,6.5,.13,14,6,4,0xffb956,.67)
   for(const [key,route] of belts6[id]||[]){
    if(!route.length)continue
    const x=key%128,z=floor(key/128),[u,v]=route[0],d=hypot(u-x,v-z)
    if(!d)continue
    fx.links.push([x,z,(u-x)/d,(v-z)/d])
   }
   if(fx.links.length){
    const track=fx.track=new T.InstancedMesh(new T.BoxGeometry(.57,.025,.056),new T.MeshBasicMaterial({color:0xffe4a1}),fx.links.length)
    track.frustumCulled=false;fx.form=new T.Object3D()
    g.add(track)
   }
  }else if(id===2){
   for(const [x,z,w,h,col]of [[6,11,5,5,0xffbc72],[6,6,6,3.7,0xffd075],[13,5,4,3,0x93daff],[6,14,1.95,3.2,0xffeaac]])lamp(g,x,.095,z,w,h,col,.6)
   g.add(foundry10('apron26',p=>{
    for(const side of [-1,1])for(let i=0;i<13;i++){
     const z=13.9-i*.58
     p('slab',0x33291c,6+side*.68,.032,z,.19,.017,.49,0,sin(i*.52)*.045)
     p('slab',i%3?0xb39855:0x3c3227,6+side*1.06,.046,z,.047,.014,.53)
    }
    for(let i=0;i<5;i++)p('slab',0xdaa660,5.2+.4*i,.066,6.13,.28,.017,.05)
   }))
  }
  if(id===1){
   fx.blackout=[]
   salvo24.units[0].group.traverse(m=>{
    if(!m.isMesh||!m.material.isMeshBasicMaterial)return
    fx.blackout.push(m)
   })
   fx.parapet=foundry10('parapet26',p=>{
    for(const side of [-1,1]){
     for(let n=0;n<5;n++){
      const x=106+side*(3.15-.16*n),z=181.22-.96*n
      const h=landY(x,z)
      p('slab',0x62543e,x,h+.355,z,.075,.11,.98,0,.165*side)
      p('slab',0x2f2a25,x,h+.208,z,.065,.082,.98,0,.165*side)
     }
    }
   })
   g.add(fx.parapet)
   fx.cinders=foundry10('ruin26',p=>{
    for(let i=0;i<46;i++){
     const t=i*2.399,r=.9+1.57*(i%13)/13
     p('nut',i%4?0x302b28:0x674930,106+cos(t)*r,.36+.14*sin(i*15),175.38+sin(t)*r*.64,.57,.51+.65*(i%7)/7,.48,t,.71*i,.36)
    }
    for(let k of [-1,1])p('slab',0x1b2221,106+k*1.78,.81,175.05,.21,1.64,.62,.2,k*.5,k*.53)
   })
   g.add(fx.cinders)
   fx.soot=[]
   for(let n=0;n<4;n++){
    const m=lamp(g,106,1,175,2.4,2.5,0x342e28,.73);m.rotation.x=0;m.material.blending=T.NormalBlending;fx.soot.push(m)
   }
  }
  return fx
 }
 function lighting(dt){
  const id=s.area,fx=shape.get(env)||buildScene(env,id)
  const hr=s.flags.hour===7?7:s.flags.sky25??9
  const dark=smoothstep((abs(hr-12)-4)/3.8)
  if(env.halos25)env.halos25.visible=false
  for(const m of fx.grass)m.material.color.setRGB(1-.92*dark,1-.9*dark,1-.72*dark)
  if(fx.glows.length){
   fx.lamps.visible=dark>.02
   let near,range=2.5
   for(const [o,x,v]of fx.glows){
    const d=dist(v)
    o.material.opacity=dark*x
    if(d<range&&!v.off){near=v;range=d}
   }
   fx.focus.visible=!!near
   if(near)fx.focus.position.set(near.x,0,near.z)
  }
  if(id>=137&&id<=143){
   for(const [l,base,origin]of fx.lights){
    l.intensity=base*(l.isDirectionalLight?.49:.35)
    l.color.copy(origin).lerp(midnight,.6)
   }
   for(const [o,key]of fx.boxes)o.visible=!s.flags[key]
  }else if(id===2||id>=144&&id<=146){
   for(const [l,base,origin]of fx.lights){
    l.intensity=base*(l.isDirectionalLight?.8:.56)
    l.color.copy(origin).lerp(id===2?noon:midnight,.24)
   }
   if(fx.track){
    const m=fx.form,u=lens19.motion?(globalTime*.0013)%1-.5:.32
    fx.links.forEach(([x,z,dx,dz],i)=>{
     m.position.set(x+dx*u,.134,z+dz*u);m.rotation.y=Math.atan2(dx,dz)
     m.updateMatrix();fx.track.setMatrixAt(i,m.matrix)
    })
    fx.track.instanceMatrix.needsUpdate=true
   }
  }else if(fx.glows.length||id===1||id===256){
   for(const [l,base,origin]of fx.lights){
    l.intensity=base*(1-dark*(l.isDirectionalLight?.77:.69))
    l.color.copy(origin).lerp(noon,2.4*dark*(1-dark)).lerp(midnight,dark*.89)
   }
  }
  if(id!==1)return
  const down=batteryDown21()
  fx.cinders.visible=down
  for(const m of fx.blackout)m.visible=!down
  if(down){
   const gun=salvo24.units[0].gun
   gun.rotation.y=1.34
  }
  for(const [i,m] of fx.soot.entries()){
   m.visible=down&&abs(s.x-106)<15&&abs(s.z-175)<12
   if(!m.visible)continue
   const w=lens19.motion?(globalTime*.00027+i*.25)%1:i*.25
   m.material.opacity=.64*sin(w*PI)
   m.position.set(106+.31+w*.77,.87+w*2.94,175.51)
   m.scale.setScalar(.49+w)
  }
 }
 function approachCamera(dt){
  const q=salvo24,active=s.area===1&&q.active,near=s.area===1&&s.z>=176&&s.z<186&&abs(s.x-106)<4.5
  if(!caution){
   caution=document.createElement('button')
   caution.id='line26';caution.hidden=true
   caution.onclick=()=>{q.overview26=!q.overview26}
   document.body.append(caution)
  }
  caution.hidden=!active
  if(active){
   const label='炮击区　避开落点 · '+(q.east?'向西':'向北')+'接敌'+(q.east||!lens19.motion?'':q.overview26?'　切近景':'　切俯视')
   if(caution.textContent!==label)caution.textContent=label
  }else if(!near)q.overview26=false
  if(sceneSeen!==env||!lens19.motion){lens=0;sceneSeen=env}
  const target=near&&!q.overview26&&lens19.motion?smoothstep((186-s.z)/3.85)*smoothstep((4.5-abs(s.x-106))/1.3):0
  lens+=(target-lens)*(1-Math.exp(-dt*6))
  if(lens<.002||s.area!==1)return
  const ratio=max(1,.85/cam.aspect),rise=smoothstep((180-s.z)/3)
  const anchor=new V(106+(s.x-106)*.52,4.15+rise*1.2,s.z+ratio*9.2)
  cam.position.lerp(anchor,lens)
  const point=new V(106+(s.x-106)*.4,1.12+rise*.67,176.62)
  cam.lookAt(focus.clone().lerp(point,lens));cam.updateMatrixWorld()
 }
 const stop=stopSalvo24
 stopSalvo24=function(){stop();if(caution)caution.hidden=true}
 fieldFrame24=function(dt){
  previousFrame(dt)
  if(!started||battle)return
  lighting(dt);approachCamera(dt)
 }
 interact=function(p){
  if(p.id==='battery'&&batteryDown21())return toast('巨炮遗址 · 炮膛已经冷透，北路恢复通行。')
  return oldInteract(p)
 }
 baseMap26()
 function baseMap26(){
  mapDraw=function(c,full){
   const result=baseMap(c,full)
   if(!full||!result||env!==lands[s.area])return result
   const ctx=c.getContext('2d'),{X,Z,k}=result
   ctx.save()
   ctx.textAlign='center';ctx.font='bold 19px system-ui'
   fleet().forEach((u,i)=>{
    if(u.park?.area!==s.area)return
    const x=c.width/2+(u.park.x-X)*k,z=c.height/2+(u.park.z-Z)*k
    ctx.fillStyle=['#f7bd57','#83e2ff','#ff977d'][i%3];ctx.fillRect(x-13,z-13,26,26)
    ctx.fillStyle='#12191a';ctx.fillText(String(i+1),x,z+7)
   })
   ctx.restore();return result
  }
 }
 // A single-lane reversal backs the column along its existing track.
 // Inserting a fresh outbound breadcrumb on every reverse step would fold
 // the track on itself and make all three vehicles drive through each other.
 const record=recordStep
 recordStep=function(distance){
  const a=trail[0],b=trail[1]
  if(!b||s.area!==1||s.tow||!s.team[0].ride||!s.team.slice(1).some(u=>u.joined&&u.ride))return record(distance)
  const dx=s.x-a.x,dz=s.z-a.z,len=hypot(dx,dz)
  if(len<.0001||len>.24||dx*(b.x-a.x)+dz*(b.z-a.z)<len*hypot(b.x-a.x,b.z-a.z)*.92)return record(distance)
  const target=a.d-len
  while(trail.length>1&&trail[0].d>target-.015)trail.shift()
  const gap=hypot(s.x-trail[0].x,s.z-trail[0].z)
  if(trail.length===1&&gap<.01)return record(distance)
  stride+=distance
  const offset=stride-gap-trail[0].d
  for(const pt of trail)pt.d+=offset
  trail.unshift({x:s.x,z:s.z,d:stride})
  let tail=trail.at(-1)
  for(let n=0;n<60&&stride-tail.d<5.4;n++){
   const v=trail.at(-2),th=Math.atan2(tail.x-v.x,tail.z-v.z)
   let next
   for(const turn of [0,.25,-.25,.6,-.6,1.1,-1.1]){
    const x=tail.x+.08*sin(th+turn),z=tail.z+.08*cos(th+turn)
    if(!blocked(x,z)){next={x,z,d:tail.d-.08};break}
   }
   if(!next)break
   trail.push(next);tail=next
  }
 }
 // Keep corners from compressing the actual distance between tracked hulls.
 moveArt=function(dt,walk){
  baseArt(dt,walk)
  if(!started||battle||!s.team[1]?.joined||s.tow)return
  const placed=[]
  for(const [i,r] of rigs.entries()){
   const member=s.team[i]
   if(!r.car.visible||!member.hp||!member.ride||driver25(s.team,i)!==i)continue
   const space=r.car.scale.x*1.03
   const clear=(x,z)=>placed.every(v=>hypot(x-v.x,z-v.z)>=space)
   let p=r.car.position
   if(!clear(p.x,p.z)){
    for(const a of trail){
     if(a.d>r.followD||r.followD-a.d>3.7)continue
     const [x,z]=spanCenter(a.x,a.z)||[a.x,a.z]
     if(!clear(x,z)||blocked(x,z))continue
     r.x=a.x;r.z=a.z;r.followD=a.d
     p.set(x,alt(x,z)+.014,z);r.shadow.position.set(x,p.y+.019,z)
     break
    }
   }
   placed.push(p)
  }
 }
})()
