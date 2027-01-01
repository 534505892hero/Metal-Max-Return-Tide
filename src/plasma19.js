// Two reusable camera-facing ribbon/sprite batches. Distances are in world metres.
function plasma19(){
 const sheet=canvas(512,256),ctx=sheet.getContext('2d')
 let state=801122
 const random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 function spot(x,y,r,stops){
  const g=ctx.createRadialGradient(x,y,0,x,y,r)
  for(const [t,a] of stops)g.addColorStop(t,'rgba(255,255,255,'+a+')')
  ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
 }
 for(let k=0;k<8;k++){
  ctx.save();ctx.translate(k%4*128+64,(k>>2)*128+64);ctx.beginPath();ctx.rect(-62,-62,124,124);ctx.clip()
  if(k===0)spot(0,0,62,[[0,1],[.18,.76],[.36,.38],[.7,.09],[1,0]])
  if(k===1)spot(0,0,60,[[0,0],[.72,0],[.87,.52],[.91,1],[.95,.14],[1,0]])
  if(k===2){
   for(let j=0;j<110;j++){
    const a=random()*2*PI,r=random()**.65*38
    spot(r*cos(a),r*sin(a),8+random()*22,[[0,.4],[.64,.12],[1,0]])
   }
  }
  if(k===3)spot(0,0,61,[[0,1],[.75,1],[1,0]])
  if(k===4){
   ctx.fillStyle='white'
   for(let j=0;j<17;j++){
    ctx.rotate(2.4);ctx.beginPath();ctx.moveTo(-10,-4);ctx.lineTo(25+random()*36,0);ctx.lineTo(-8,6);ctx.fill()
   }
   spot(0,0,55,[[0,1],[1,0]])
  }
  if(k===5||k===6){
   ctx.fillStyle='white';ctx.beginPath();ctx.moveTo(-62,0)
   ctx.lineTo(k===5?28:-31,-53);ctx.lineTo(61,0);ctx.lineTo(-41,40);ctx.fill()
  }
  if(k===7){
   ctx.fillStyle='white';ctx.beginPath();ctx.moveTo(56,-53);ctx.bezierCurveTo(-83,-55,-93,52,36,57);ctx.bezierCurveTo(-54,28,-41,-29,56,-53);ctx.fill()
  }
  ctx.restore()
 }
 const texture=ctex(sheet);texture.anisotropy=1
 function batch(add,limit){
  const g=new T.BufferGeometry(),p=new Float32Array(limit*12),c=new Float32Array(limit*16),uv=new Float32Array(limit*8),ind=[]
  for(let j=0;j<4*limit;j+=4)ind.push(j,j+1,j+2,j,j+2,j+3)
  for(const [name,arr,n] of [['position',p,3],['color',c,4],['uv',uv,2]])g.setAttribute(name,new T.BufferAttribute(arr,n).setUsage(T.DynamicDrawUsage))
  g.setIndex(ind)
  const o=new T.Mesh(g,new T.MeshBasicMaterial({map:texture,vertexColors:true,transparent:true,blending:add?T.AdditiveBlending:T.NormalBlending,depthWrite:false,fog:false,side:T.DoubleSide,forceSinglePass:true}))
  o.frustumCulled=false;o.renderOrder=add?32:31;o.visible=false;stage.add(o);view9.fx.push(o)
  return {g,o,c,p,uv,limit,n:0}
 }
 const glow=batch(true,256),solid=batch(false,144),rgb=new T.Color(),h=new V(),v=new V(),dir=new V(),normal=new V()
 const batches=[glow,solid],lo=()=>prefs6.pixels===1
 function start(){
  for(const q of batches)q.n=0
  normal.setFromMatrixColumn(combatCam.matrixWorld,2)
 }
 function send(){
  for(const q of batches){
   q.o.visible=q.n>0;q.g.setDrawRange(0,q.n*6)
   if(q.n)for(const a of Object.values(q.g.attributes)){
    a.clearUpdateRanges();a.addUpdateRange(0,q.n*a.itemSize*4);a.needsUpdate=true
   }
  }
 }
 function quad(q,x,y,z,tile,color,alpha){
  if(alpha<=.005||q.n>=q.limit)return
  const n=q.n++,u=(tile%4)*.25+.004,w=1-(tile>>2)*.5-.008
  rgb.setHex(color)
  for(let j=0;j<4;j++){
   const a=j===0||j===3?-1:1,b=j<2?-1:1,i=n*4+j
   q.p[i*3]=x+a*h.x+b*v.x;q.p[i*3+1]=y+a*h.y+b*v.y;q.p[i*3+2]=z+a*h.z+b*v.z
   q.c[i*4]=rgb.r;q.c[i*4+1]=rgb.g;q.c[i*4+2]=rgb.b;q.c[i*4+3]=alpha
   q.uv[i*2]=u+(a>0?.242:0);q.uv[i*2+1]=w-(b<0?.484:0)
  }
 }
 function sprite(x,tile,c,width,height=width,opacity=1,angle=0,add=true){
  const m=combatCam.matrixWorld.elements,a=cos(angle),b=sin(angle)
  h.set(a*m[0]+b*m[4],a*m[1]+b*m[5],a*m[2]+b*m[6]).multiplyScalar(width*.5)
  v.set(a*m[4]-b*m[0],a*m[5]-b*m[1],a*m[6]-b*m[2]).multiplyScalar(height*.5)
  quad(add?glow:solid,x.x,x.y,x.z,tile,c,opacity)
 }
 function line(a,b,w,c,alpha=1,add=true,tile=3){
  h.subVectors(b,a).multiplyScalar(.52);v.crossVectors(normal,h).normalize().multiplyScalar(.5*w)
  quad(add?glow:solid,(a.x+b.x)*.5,(a.y+b.y)*.5,(a.z+b.z)*.5,tile,c,alpha)
 }
 const vec=Array.from({length:480},()=>new V())
 let cursor=0
 function at(o,dx=0,dy=0,dz=0){const q=vec[cursor++%vec.length];return q.set(o.x+dx,o.y+dy,o.z+dz)}
 function puff(O,q,S,tint,fire=false,n=6){
  if(q<0||q>=1)return
  for(let i=0;i<n;i+=lo()?2:1){
   const d=q*(1+.13*(i%3)),w=S*(.28+.83*q)*(1+(i%4)*.14)
   const p=at(O,S*d*cos(i*8)*.72,S*d*(i%3*.41+.25),S*d*sin(i*8)*.7)
   sprite(p,2,tint,w,w*.91,(1-q)*.74,i*1.3+q,false)
   if(fire&&q<.59)sprite(p,0,0xff561a,w*1.62,w*1.49,(1-q/.59)*.9)
  }
 }
 function flight(F,P,style,t,e,radius){
  const {kind:k,tint:c,weight,count,curve=0}=style
  const S=weight*min(radius,1.41),f=clamp((t-.11)/.21,0,1),q=t-.11
  dir.subVectors(P,F);const dist=dir.length();dir.normalize()
  function path(n,lift=0,side=0){
   const b=at(F).lerp(P,n);b.y+=lift
   b.x+=dir.z*side;b.z-=dir.x*side
   return b
  }
  const close=['bite','claw','ram','blade','axe','whip'].includes(k)
  const energy=['beam','arc','wave','ice','rail'].includes(k)
  if(t<.11){
   if(energy||k==='fire')sprite(F,0,c,.88*S*t/.11)
   return
  }
  if(close){
   if(t>.51)return
   const a=min(1,(t-.11)*9,(.51-t)*7)
   if(k==='whip'){
    let prev=F
    for(let j=1;j<=18;j++){
     const z=j/18,b=path(z*f,.45*sin(z*8-t*19)*sin(PI*z),.32*sin(z*10)*sin(PI*z))
     line(prev,b,.09-z*.059,0x913969,a,false);line(prev,b,.028,c,a);prev=b
    }
   }
   if(k==='ram')puff(F,(t-.11)/.4,.85*S,0xb89877)
   else for(let j=0;j<(k==='claw'?3:k==='bite'?2:k==='blade'?count:1);j++){
    const b=path(.4+.6*f,.17*j,.095*j),r=S*(.55+1.35*f)
    sprite(b,7,c,r*.81,r,a*.89,k==='bite'?(j?1.57:-1.57):k==='axe'?-.18:.94+f*1.78+j*.26)
   }
   return
  }
  const shot=['shell','sabot','flak','burst','pistol','rifle','spread','slug'].includes(k)
  if(shot){
   const power=clamp(1-q/.16,0,1),x=(k==='burst'?max(power,.72*max(0,sin(q*154))):power)*Number(t<.33)
   if(x>0){
    sprite(F,4,0xffd067,S*x*1.08,S*x,x,t*41)
    sprite(F,0,c,S*x*2.29,S*x*2.1,.84)
    sprite(F,0,0xfff3d1,S*2,S*.21,x*.94)
   }
   if(k!=='pistol'&&k!=='burst')puff(F,q/.54,S*.63,0x8a7769,false,4)
   if(e.from<3&&battle.party[e.from].ride&&['shell','sabot','flak'].includes(k)){
    const o=point9(e.from,.04)
    for(let j of [-1,1])puff(at(o,j*1.02),q/.66,S*.95,0xba9974,false,4)
   }
  }
  if(t>.415&&!(k==='disc'&&t<.55))return
  const fade=clamp((.415-t)*11,0,1)
  if(k==='beam'||k==='rail'){
   const n=k==='rail'?1:count
   for(let j=0;j<n;j++){
    const b=path(0,(j-(n-1)/2)*.093)
    line(b,P,.27*S,c,.37*fade);line(b,P,.09*S,c,fade);line(b,P,.034*S,0xffffff,fade)
   }
   if(k==='rail')for(let j=0;j<5;j++)sprite(path((j+f)*.17),1,c,.21*S,.48*S,fade*.68,.25)
   sprite(F,0,0xffffff,S*.52,S*.52,fade);return
  }
  if(k==='arc'){
   for(let n=0;n<min(4,count);n++){
    let prev=F
    for(let j=1;j<=13;j++){
     const z=j/13,phase=floor(t*28)*1.68+j*56.41+n*3.7,d=sin(z*PI)*S*.31
     const b=path(z,d*sin(phase*4.18),d*cos(phase))
     line(prev,b,.116*S,c,.55*fade);line(prev,b,.023*S,0xeafaff,fade);prev=b
    }
   }
   return
  }
  if(k==='wave'){
   for(let j=0;j<count;j++){
    const z=f-j*.12;if(z<0)continue
    const r=S*(.32+1.85*z),b=path(z)
    sprite(b,1,c,r*.48,r,fade*.9,.31);sprite(b,0,c,r*.65,r,.52*fade,.31)
   }
   return
  }
  if(k==='fire'||k==='smoke'||k==='venom'||k==='ice'){
   for(let j=0;j<23;j+=lo()?2:1){
    const z=f*(1-j/24),d=.025+z*S*.33,a=j*4.92+t*17,b=path(z,d*sin(a)+z*.1,d*cos(a)),w=S*(.14+.65*z)
    if(k==='ice')sprite(b,5,c,w*.94,w*.26,fade,a,false)
    else sprite(b,2,j%3?c:0xffcf83,w*1.2,w,fade*.9,a,false)
    sprite(b,0,k==='fire'&&j%3?0xffb723:c,w*1.48,w*1.32,fade*.57)
   }
   return
  }
  if(k==='disc'){
   const ret=t>.32,g=ret?1-(t-.32)/.23:f
   const b=path(g,sin(g*PI)*(ret?-.38:.67))
   sprite(b,7,c,.68,.55,1,t*41,false);sprite(b,1,c,.52,.21,.72,t*15);return
  }
  const lob=['mortar','rocket','grenade','sling','stone'].includes(k)
  const n=['spread','burst','flak','rocket'].includes(k)?count:1
  for(let j=0;j<n;j++){
   const spread=k==='spread'||k==='flak',u=spread?f:clamp((f-j*.59/n)/(1-j*.59/n),0,1)
   if(u<=0&&j)continue
   const offset=j-(n-1)*.5
   const arc=(k==='mortar'?.41:curve||.126)*min(6,dist)
   const pos=z=>path(z,lob?sin(PI*z)*(arc+.23*offset):spread?z*.135*offset:.04*sin(j*62)*z,spread?z*.22*sin(j*9):offset*.26*sin(z*PI))
   const B=pos(u),A=pos(max(0,u-(k==='rifle'?.72:k==='sabot'?.64:.27)))
   if(lob){
    const rocket=k==='rocket'||k==='mortar'
    for(let n=1;n<=(rocket?10:4);n++){
     const z=u-n*.024;if(z<0)break
     const b=pos(z)
     sprite(b,rocket?2:0,rocket?0xd8c6ab:c,S*.028*(n+2),S*.023*(n+2),(.72-n*.059)*fade,n*4,!rocket)
    }
    if(rocket){line(pos(max(0,u-.104)),B,.122*S,0x382331,fade,false);sprite(pos(max(0,u-.086)),0,c,.46*S,.43*S,fade)}
    else sprite(B,k==='stone'?6:3,0x553a2c,S*.17,S*.18,fade,t*19,false)
   }else if(k==='bow'){
    line(A,B,.035,0x39251e,fade,false);sprite(B,5,0xc8e7db,.19,.082,fade,0,false)
   }else{
    line(A,B,(k==='burst'?.086:.14)*S,c,fade*.8)
    line(A,B,.038*S,0xfff9de,fade)
    if(k==='sabot'||k==='rifle'&&count>1)line(F,B,.028*S,0xffcd80,fade*.73)
   }
   sprite(B,0,c,S*.32,S*.29,fade*.8)
  }
 }
 function impactFX(p,style,age,metal,dead,S,major){
  const k=style.kind,ice=k==='ice',energy=['arc','wave','beam','rail','venom','ice'].includes(k)
  const c=energy?style.tint:metal?0xffac45:style.tint
  const q=age/.48,z=max(0,1-q*2.6),r=S*(dead||major?1.2:.84)
  const explosion=metal&&dead||['rocket','mortar','shell','flak','grenade'].includes(k)
  if(explosion||dead)puff(p,q,r*1.22,explosion?0x47354a:0xa98a7b,explosion)
  if(dead&&!metal){
   const a=at(p,0,-p.y+.08,0)
   puff(a,max(0,(q-.28)*1.6),r*1.24,0xad937a)
   sprite(a,1,0xffdb99,r*3*q,r*.59*q,(1-q)*.62)
  }
  if(z>0){
   sprite(p,0,c,r*2.2,r*2,z)
   sprite(p,4,0xffedc0,r*1.12*z,r*1.12*z,.94,.61)
   if(major||energy||dead)sprite(p,1,c,r*(.34+q*3.78),r*(.34+q*3.78),z*.98)
   if(metal)sprite(p,0,0xffecad,3*r,.14*r,z)
  }
  for(let j=0;j<(major||dead?22:10);j+=lo()?2:1){
   const t=q*(1+(j%7)/6)
   if(t>=1)continue
   const a=j*2.39996,range=r*(.55+.32*(j%5)),dy=(.28+sin(a)*.68)*range,dx=cos(a)*range,dz=sin(j*9)*range
   const pos=f=>at(p,dx*f,dy*f+S*f*(1-f),dz*f)
   const b=pos(t)
   if(b.y<0)continue
   if(ice||dead&&metal&&j%3===1)sprite(b,6,ice?0x95ffff:0x332331,.29*r*(1-t),r*.13*(1-t),1-t*.62,a+t*6,false)
   if(!metal&&!energy&&j%2===0)sprite(b,5,0xe7733b,.18*r,.069*r,1-t,a,false)
   else line(pos(max(0,t-.13)),b,.04*r,c,1-t)
  }
 }
 function perform(e,t,spec,hits){
  start()
  if(!e){send();return}
  if(e.support){
   if(!e.enemySkill&&e.a!=='miss'){
    const b=point9(e.to,.38),q=t/.52,s=view9.items[e.to].size[2]*.61
    sprite(b,1,e.a==='guard'?0x6fbfff:0x57ffca,s*(.6+q),s*(.6+q),.58*sin(PI*q))
   }
   send();return
  }
  const m=battle.party[e.from],src=view9.items[e.from],dst=view9.items[e.to],gun=m&&(m.ride?rigs[e.from].guns9[slot9(e)]:rigs[e.from].hand9)
  let F=point9(e.from,.59),P=point9(e.to,.54)
  if(gun&&!e.item)F=gun.localToWorld(new V(0,0,profile9(m.ride?m.kit[slot9(e)]:m.gun).length))
  else if(!m){
   const root=src.m.obj,host=root.children[0]?.children[0],socket=e.skill14?.[4]
   F=root.userData.ports?.length?faunaSocket19(src.m,e.from):socket&&host?host.localToWorld(new V(...socket)):typeof faunaSocket19==='function'?faunaSocket19(src.m,e.from):at(root.position,0,src.size[2]*.56,src.size[0]*.41)
  }
  const s1=quarry16(battle,e.from)?clamp(src.size[2]/5,1.6,4):1
  const s2=quarry16(battle,e.to)?clamp(dst.size[2]/5,1.6,4):1
  function contact(i){
   const u=view9.items[i],v=point9(i,.53)
   if(u.m.obj?.userData.flight13)v.y+=.25
   const front=at(F).sub(v);front.y=0
   v.addScaledVector(front.normalize(),min(u.size[0]*.36,F.distanceTo(v)*.32))
   if(quarry16(battle,i))v.z=u.z+u.size[0]*.504
   return v.addScaledVector(normal,min(.38,u.size[1]*.16))
  }
  P=contact(e.to)
  const scale=max(.84,min(1.92,view9.frame.distance*.103))
  if(quarry16(battle,e.from))siegeBurst(battle.j.contract,F,P,t,{at,puff,sprite,line},s1)
  flight(F,P,spec,t,e,scale*s1)
  const light=blast
  light.color.setHex(spec.tint);if(light.color.b>light.color.g*1.4&&light.color.r>light.color.g*1.3)light.color.setHex(0xffedcf);light.position.copy(t<.29?F:P)
  light.intensity=(t<.29?3*max(0,1-abs(t-.125)*15):4.2*max(0,1-abs(t-.345)*6))*(spec.weight||1)
  for(const i of hits){
   const o=view9.items[i],dead=o.m.hp<=0,mech=i<3?o.m.ride:faunaStyle19(o.m).mechanical
   const b=i===e.to?P:contact(i)
   impactFX(b,spec,t-.32,mech,dead,(i===e.to?scale*s2:min(1.25,scale))*(.67+.22*spec.weight),i===e.to&&(s2>1||spec.weight>1.24))
  }
  send()
 }
 return {perform,start,send,batches}
}
