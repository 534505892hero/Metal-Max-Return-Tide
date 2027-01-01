const styled9=new WeakSet()
function palette9(o){
 if(!o.isMesh)return
 for(let m of Array.isArray(o.material)?o.material:[o.material]){
  if(!m||m.userData.forge11||styled9.has(m)||m===light9||m===metal9||m.transparent&&!m.alphaTest||!m.color)continue
  styled9.add(m)
  if(!m.isMeshBasicMaterial&&m.roughness)m.roughness=.72
  // Preserve local albedo. Recover living greens without tinting skin or ground.
  const old=m.onBeforeCompile
  m.onBeforeCompile=function(shader,renderer){
   old.call(this,shader,renderer)
   shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec3 raw9=diffuseColor.rgb;
    float l9=dot(raw9,vec3(.285,.59,.125));
    float moss9=smoothstep(.004,.105,raw9.g-max(raw9.r*.78,raw9.b));
    vec3 greenery=vec3(.62,1.05,.35)*l9;
    diffuseColor.rgb=max(vec3(.006,.009,.012),mix(raw9*vec3(1.02,1.,.92),greenery,moss9*.6));
   `)
  }
  m.customProgramCacheKey=()=> 'metal9-'+old.toString()
 }
}
function fittings9(a,id){
 const wild=id===1
 a.scene.traverse(o=>{
  palette9(o)
  if(o.isHemisphereLight){o.color.setHex(0xe7f2ff);o.groundColor.setHex(0xb1a187)}
  if(o.isDirectionalLight)o.color.setHex(0xffe3ba)
 })
 if(wild)a.scene.background.setHex(0xe8a377)
 if(a.scene.fog)a.scene.fog.color.setHex(wild?0xc8af97:0x546775)
 const accents=mill9('room9-'+id,p=>{
  const gate=(x,y,z,w,h,j)=>{
   for(let i of [-1,1]){
    const X=x+i*w
    p(dark9,.091,h,.105,X,y+h*.5,z)
    p(steel9,.156,.096,.15,X,y+h,z)
    p(j%3?0x56fff7:0xff863e,.114,.067,.119,X,y+h+.08,z,'',true)
    p(j%3?0x28efff:0xff783b,.074,h*.56,.121,X,y+h*.62,z,'',true)
    p(j%3?glow9:brass9,.045,h*.47,.083,X,y+h*.65,z,'',true)
    for(let n=0;n<3;n++)p(n%2?dark9:brass9,.115,.085,.115,X,y+.09+n*.085,z)
   }
   for(let n=0;n<5;n++)p(j%3?0x66e5dc:0xffb456,.106,.015,.035,x+.14*(n-2),y+.038,z+.065,'',true)
  }
  if(id===0)for(let [j,b] of a.obstacles.entries()){
   let {x,z,h,w}=b
   if(!Number.isFinite(w+h))continue
   // Small timber fascia, canvas awnings and chimney caps stay inside the existing footprint.
   const c=[0x875236,0x7e3928,0x4a615d,0x987343,0x486145,0xa76936,0x7e463e][j]
   const y=j===0?1.78:1.48
   if(j!==0){
    for(let n=0;n<10;n++){
     const X=x+(n-4.5)*w*.177
     p(n%2?0xd4b88a:c,w*.178,.036,.357,X,1.11,z+h-.029,'',false,.28)
     p(n%2?0xd4b88a:c,w*.178,.082,.028,X,1.023,z+h+.13)
    }
    p(0x715846,.205,.512,.22,x+w*.59,y+.086,z-h*.26)
    p(0x493e34,.246,.072,.253,x+w*.59,y+.351,z-h*.26)
   }
   for(let k of [-1,1]){
    p(0x48352a,.073,.945,.079,x+w*.826*k,.485,z+h)
    p(0x613a24,.121,.189,.117,x+w*.826*k,.83,z+h+.063)
    p(0xffd69b,.095,.115,.125,x+w*.826*k,.829,z+h+.072,'',true)
   }
  }
  for(const [j,g] of a.gates.entries()){
   let x=g.x,z=g.z,y=wild?landY(x,z):0
   if(id===0||g.surface23)continue
   if(id>=230||id>=137&&id<=143)gate(x,y,z,.49,.64,j)
   else for(let k of [-1,1]){
    p(0x6e5841,.09,wild?.95:.36,.09,x+k*(wild?.81:.47),y+(wild?.47:.18),z)
    p(0xffd797,.114,.096,.114,x+k*(wild?.81:.47),y+(wild?.95:.38),z,'',true)
   }
  }
  if(id>=230)for(const pt of a.points){
   if(!/coin|computer|terminal|record|shutter|locked|stairs|lift/.test(pt.id))continue
   p(0x51e5e5,.31,.041,.057,pt.x,.85,pt.z+.22,'',true)
  }
  if(wild){
   for(let z=150;z<248;z+=4)for(let x=68;x<241;x+=4){
    const t=tile(x,z)
    if(![5,4,3].includes(t)||nearBuilding24(x,z))continue
    const y=landY(x,z),h=.7+abs(sin(x*2+z))*.75
    if(t===5){
     p(0x482f2c,.085,h,.093,x,y+h*.5,z)
     for(let j=0;j<4;j++)p(j%2?0x677243:0x80533c,.13,.13,.74,x,y+h*(.47+j*.16),z,'',false,j%2?.7:-.7)
    }else if((x+z)%12===2&&y<.43&&[tile(x-1,z),tile(x+1,z),tile(x,z-1),tile(x,z+1)].includes(11)){
     p(steel9,.21,1.85,.21,x,y+.925,z)
     p(rust9,.65,.12,.32,x,y+1.64,z)
     p(brass9,.13,.19,.14,x,y+1.94,z,'',true)
    }
   }
  }
 })
 a.scene.add(accents)
}
function kit9(r,u,i){
 const key=chassis9(u),sig=key+u.car+(battle?'|fight|':'|')+u.kit[0]+'|'+u.kit[1]+'|'+u.kit[2]
 if(r.key9!==sig){
  const old=r.car,host=old.parent||env?.scene
  r.car=vehicle9(u,!battle,true);r.car.position.copy(old.position);r.car.rotation.copy(old.rotation);r.car.visible=old.visible
  old.removeFromParent();host?.add(r.car)
  r.key9=sig;r.kind6=key;r.jeep9=key==='jeep'||key==='loan'
  r.pivot9=r.car.getObjectByName('pivot9');r.guns9=[0,1,2].map(j=>r.car.getObjectByName('gun'+j))
 }
 if(r.armed9!==u.gun){
  r.hand9?.removeFromParent()
  r.hand9=barrel9(u.gun);r.hand9.position.set(-.121,.272,.061);r.hand9.rotation.x=.44
  r.hand9.visible=false;r.hero.add(r.hand9);r.armed9=u.gun
 }
}
function outfit9(){
 for(const [i,r] of rigs.entries()){
  const h=r.hero;h.updateMatrixWorld(true)
  r.height9=new T.Box3().setFromObject(h).getSize(new V()).y/h.scale.y
  r.mixer.update(.33);dress13(h,i)
  h.traverse(palette9)
 }
 for(const a of lands)if(a?.scene&&!a.district15)fittings9(a,lands.indexOf(a))
 for(const m of [...Object.values(monsters),...batteryUnits6])m.traverse(palette9)
}
function shore9(x,z){
 const t=tile(x,z)
 if(t<4||t>8||z<178)return false
 for(let i=0;i<4;i++){
  const v=tile(x+(i===0?1:i===1?-1:0),z+(i===2?1:i===3?-1:0))
  if(v===1||v===2||v===3)return true
 }
 return false
}
function biome9(x,z){
 if(s.area===256)return env.types16[round(z)*132+round(x)]||"road"
 if(s.area>=240)return district15[s.area].type
 if(s.area===0)return 'road'
 if(s.area!==1)return isMine()?'mine':'interior'
 const t=tile(x,z)
 if(t===11||t===12)return 'road'
 if(t<3)return 'water'
 if(t===3)return 'sand'
 if(z<178&&x<144)return 'snow'
 return t===6||t===7?'sand':t===4||t===5?'grass':'road'
}
const marksPool9=Presentation.pool(144),dustPool9=Presentation.pool(64)
function tracks9(){
 for(const [pool,air] of [[marksPool9,false],[dustPool9,true]]){
  const geo=new T.PlaneGeometry(1,1),attr=new T.InstancedBufferAttribute(new Float32Array(pool.data.length*3),3)
  geo.setAttribute('params',attr)
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-1,
   vertexShader:`attribute vec3 params;varying vec3 effect;varying vec2 st;void main(){effect=params;st=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 effect;varying vec2 st;void main(){
    float kind=effect.y;float dist=length(st-.5);float fade=effect.x;
    vec3 c=vec3(.072,.059,.061);
    float a=1.-smoothstep(.36,.48,abs(st.x-.5));
    if(effect.z>.5){a*=.54+.46*step(.21,fract(st.y*3.+abs(st.x-.5)*.87));}
    else {a=1.-smoothstep(.38,.5,dist);a*=step(.04,abs(st.y-.36));}
    if(kind==1.){c=mix(vec3(.24,.41,.55),vec3(.91,.98,1.),smoothstep(.23,.41,abs(st.x-.5)));}
    if(kind==2.){c=vec3(.82,.53,.26);a=1.-smoothstep(.04,.5,dist);}
    if(kind==3.)c=vec3(.15,.24,.17);
    if(kind==4.){c=vec3(.65,.91,.99);a=1.-smoothstep(.02,.065,abs(dist-.34));}
    if(kind==5.){c=vec3(.58,.52,.45);a=1.-smoothstep(.04,.48,dist);}
    gl_FragColor=vec4(c,a*fade);
   }`})
  pool.mesh=new T.InstancedMesh(geo,m,pool.data.length);pool.mesh.frustumCulled=false;pool.mesh.renderOrder=3;pool.mesh.count=0;pool.attr=attr;pool.air=air
 }
}
function trailFrame9(dt){
 const state=biome9(s.x,s.z)
 if(trailFrame9.scene!==env.scene){
  trailFrame9.scene=env.scene
  for(const pool of [marksPool9,dustPool9]){pool.clear();env.scene.add(pool.mesh)}
  for(const r of rigs)r.trace9=null
 }
 for(let i=0;i<3;i++){
  const r=rigs[i],u=s.team[i],car=u.ride,o=car?r.car:r.hero
  if(!walking||!u.hp||!o.visible||state==='interior'){r.trace9=null;continue}
  let {x,z}=o.position,a=o.rotation.y
  const t=r.trace9
  if(t&&hypot(x-t.x,z-t.z)<(car?.135:.226))continue
  r.trace9={x,z,side:t?-t.side:1}
  const surface=biome9(x,z),kind={snow:1,sand:2,grass:3,water:4,mine:5,road:0}[surface]
  if(kind==null)continue
  for(let side of car?[-1,1]:[r.trace9.side]){
   const space=(car?.271:.083)*side,back=car?.38:.019,X=x+cos(a)*space-sin(a)*back,Z=z-sin(a)*space-cos(a)*back
   const air=kind===2||kind===5,life=air?.63:kind===4?.87:kind===1?5:3.35
   Object.assign((air?dustPool9:marksPool9).take(),{x:X,z:Z,a,y:alt(X,Z)+.042,life,ttl:life,kind,car,side})
  }
 }
 for(const pool of [marksPool9,dustPool9]){
  let i=0
  for(const t of pool.data){
   if(t.ttl<=0)continue
   t.ttl-=dt
   const f=max(0,t.ttl/t.life),g=1-f
   dummy.position.set(t.x,t.y,t.z)
   if(pool.air){
    dummy.position.y+=.096+g*.34;dummy.position.x+=g*.15*t.side
    dummy.quaternion.copy(cam.quaternion);dummy.scale.setScalar((.21+g*.52)*(t.car?1:.57))
   }else{
    dummy.rotation.set(-PI/2,t.a,0,'YXZ')
    if(t.kind===4)dummy.scale.setScalar(.16+.48*g)
    else dummy.scale.set(t.car?.159:.089,t.car?.188:.143,1)
   }
   dummy.updateMatrix();pool.mesh.setMatrixAt(i,dummy.matrix);pool.attr.setXYZ(i,min(1,f*1.8)*(pool.air?.44:.74),t.kind,Number(t.car));i++
  }
  pool.mesh.count=i
  if(i){pool.attr.needsUpdate=true;pool.mesh.instanceMatrix.needsUpdate=true}
 }
}
