// Animation profiles are keyed by resolved model identity, not a shared encounter ID.
// Each rig uses normalized coordinates inside its own fitted battle bounds, +Z facing.
const cast19=(()=>{
 const table=Object.create(null)
 function assign(id,form,kind,tint,mechanical=false){
  const n=['bug','mollusk','wing','jaw','tank','plant','claw','brute','coil','rotor','fish','fixed','hound','soft'].indexOf(form)
  for(const key of id.split(' '))table[key]={id:key,form,n,kind,tint,mechanical}
 }
 assign('ant','bug','stone',0xd2a370)
 assign('mm_26','bug','venom',0xc8ff4b)
 assign('mm_2c','bug','beam',0xffda44)
 assign('mm_47','bug','venom',0x8bea45)
 assign('mm_20','coil','bite',0xdf7451,true)
 assign('mm_1d','mollusk','bite',0xff7b64)
 assign('mm_24','mollusk','venom',0x8fea44)
 assign('wasp','wing','venom',0xb3f05f)
 assign('mm_22','wing','burst',0xffda6f)
 assign('mm_25','wing','claw',0x73cfff,true)
 assign('mm_34','wing','burst',0xf4422d)
 assign('slime','jaw','bite',0xffcb6a)
 assign('cupboard_alien','jaw','claw',0xd9f953)
 assign('mm_29','hound','shell',0xfca54d,true)
 assign('mm_1e','hound','shell',0xff6925,true)
 assign('dog','hound','shell',0xfd9938,true)
 assign('mm_27 mm_30 gomez rommel south','tank','shell',0xffab51,true)
 assign('mm_23 hopper','tank','shell',0xf6d087,true)
 assign('mm_2d','claw','rocket',0xff7236,true)
 assign('mm_2e','claw','fire',0xff5719,true)
 assign('mm_31','tank','fire',0xff5719,true)
 assign('mm_32 mm_33','claw','venom',0xaff346,true)
 assign('mm_37','tank','burst',0xfcd357,true)
 assign('mammoth','tank','ram',0x98eaff,true)
 assign('muscleCar runner hangar','tank','ram',0xffb758,true)
 assign('cactus_monster','plant','venom',0xbbe038)
 assign('mm_35','claw','beam',0x7fe9ff,true)
 assign('king','claw','claw',0xf5bc55,true)
 assign('mm_2b','claw','shell',0xff944d,true)
 assign('frogman water_ghost','brute','shell',0x7ee0ff)
 assign('mm_2f','brute','burst',0xf3c44c)
 assign('mm_1f','brute','fire',0xff6f1c)
 assign('fire_ape muscle gomezFoot dust','brute','ram',0xff9a4c)
 assign('founder','brute','ram',0xee6452)
 assign('valdes','brute','blade',0x8bf9ff)
 assign('centipede','coil','bite',0xa9f76b)
 assign('factory_eye','rotor','beam',0xff4362,true)
 assign('factory_guard','rotor','burst',0xffbb41,true)
 assign('factory_hypno','rotor','wave',0xb887ff,true)
 assign('sewer16','fish','bite',0x68dbff)
 assign('aerial','rotor','wave',0xf5c35c,true)
 assign('core factory','fixed','arc',0x65dcff,true)
 assign('dike','fixed','burst',0xffab62,true)
 assign('ferry','tank','wave',0x87daff,true)
 assign('battery0','fixed','shell',0xffb654,true)
 assign('battery1 battery2','fixed','rocket',0xff8844,true)
 assign('mm_38','soft','venom',0x9ddf47)
 assign('polytan','tank','fire',0xff662b,true)
 assign('vulcan','plant','shell',0xff9651)
 return table
})()
function faunaStyle19(m){
 return cast19[m?.obj?.userData?.id10]||cast19[m?.elite14]||cast19[m?.key]||cast19.factory_guard
}
// Keep the baked meshes and their original weathering shaders. The deformation operates
// once per vertex in the existing draw. Shared geometry and map models remain untouched.
const motionFauna19=(()=>{
 const variants=new WeakMap(),bound=new WeakMap()
 const shader=`
 uniform mat4 fitF19,invF19;
 uniform vec4 cycleF19,beatF19;
 vec3 articulate19(vec3 q){
  vec3 p=(fitF19*vec4(q,1.)).xyz;
  float mode=cycleF19.x,clock19=cycleF19.y,hurt=cycleF19.z,fall=cycleF19.w;
  float gather=beatF19.x,thrust=beatF19.y,kick=beatF19.z,breath=beatF19.w;
  float sx=sign(p.x),side=smoothstep(.15,.42,abs(p.x));
  float head=smoothstep(.09,.36,p.z),high=smoothstep(.26,.64,p.y),leg=1.-smoothstep(.09,.42,p.y);
  float bite=thrust-.48*gather,settle=1.-fall;
  if(mode<.5){
   // Antennal fan, closing mandibles and an alternating tripod.
   p.x+=sx*head*(.068*gather-.061*thrust+.008*breath);
   p.y+=head*(.075*gather-.042*thrust-.075*kick);
   p.z+=head*.063*bite;
   p.z+=side*leg*sx*sin(18.*p.z+clock19*4.)*(.012+.067*thrust)*settle;
   p.y+=side*leg*(.012+.153*fall);
  }else if(mode<1.5){
   // Foot is anchored while the soft head extends beyond the shell.
   p.z+=head*high*(.18*bite-.13*kick+.016*breath);
   p.y+=head*high*(.094*gather-.097*thrust-.064*hurt);
   p.x+=.031*head*high*sin(clock19+3.*p.y)*settle;
  }else if(mode<2.5){
   float flap=sin(clock19*5.)*settle;
   float angle=side*(.62*flap-.87*thrust-.94*fall);
   vec2 wing=vec2(abs(p.x)-.13,p.y-.57);
   p.x=sx*(.13+dot(wing,vec2(cos(angle),-sin(angle))));
   p.y=.57+dot(wing,vec2(sin(angle),cos(angle)));
  }else if(mode<3.5){
   p.y+=head*(smoothstep(.32,.52,p.y)-.46)*(.14*gather-.06*thrust);
   p.z+=high*(.118*bite+.008*breath);
   p.x+=sx*side*(.08*gather-.094*thrust);
  }else if(mode<4.5||abs(mode-11.)<.5){
   // Cannon barrel returns into the cradle while the tracks stay planted.
   float turret=smoothstep(.25,.43,p.y),barrel=turret*smoothstep(.08,.23,p.z);
   p.z-=barrel*.108*kick+turret*.026*hurt;
   p.y+=barrel*(.026*gather+.037*kick)-turret*(.029*hurt+.016*kick+.14*fall);
   p.x+=turret*(.004*breath+.061*fall);
  }else if(mode<5.5){
   p.z+=p.y*p.y*(.14*bite-.074*kick+.018*breath);
   p.x+=side*sx*(.04*gather-.051*thrust+.009*breath);
  }else if(mode<6.5){
   float arm=side*smoothstep(-.25,.15,p.z);
   p.x+=sx*arm*(.083*gather-.143*thrust);
   p.z+=arm*(.10*bite-.047*kick);
   p.y+=arm*(.101*gather-.035*thrust+.019*breath-.09*fall);
   p.z-=high*.055*kick;
   p.z+=leg*side*sx*.021*breath;
  }else if(mode<7.5){
   float arm=side*smoothstep(.07,.36,p.y)*(1.-smoothstep(.79,.95,p.y));
   p.z+=arm*(p.x<0.?.21:-.071)*bite-arm*.072*kick;
   p.y+=arm*(p.x<0.?.08:.033)*gather-arm*.11*fall;
   p.z+=high*(.062*bite-.052*hurt);
   p.x+=high*(.012*breath+.032*bite);
  }else if(mode<8.5){
   p.x+=(.04+.105*thrust)*sin(p.z*7.+clock19*2.)*settle;
   p.y+=head*(.114*gather-.045*thrust);
   p.z+=head*.104*bite;
  }else if(mode<9.5){
   p.z+=high*(.028*breath-.063*kick);
   p.y+=side*(.045*breath+.087*gather-.096*fall);
  }else if(mode<10.5){
   p.x+=sin(clock19*3.+p.z*6.)*(1.-head)*(.06+.105*thrust)*settle;
   p.y+=side*.07*breath+head*(smoothstep(.24,.41,p.y)-.44)*(.19*gather-.063*thrust);
  }else if(mode<12.5){
   p.z-=high*(.061*kick+.039*hurt);
   p.y-=high*(.048*gather+.043*kick+.13*fall);
   p.z+=leg*sx*sign(p.z)*.044*thrust;
  }else{
   p.x*=1.+.094*gather-.078*thrust+.125*hurt;
   p.y*=1.-.134*gather+.117*thrust-.164*hurt;
   p.z+=high*(.137*bite+.017*breath);
  }
  return (invF19*vec4(p,1.)).xyz;
 }`
 function bindMaterial(base,index){
  let map=variants.get(base)
  if(!map){map=new Map();variants.set(base,map)}
  if(map.has(index))return map.get(index)
  const mat=base.clone(),u={
   fitF19:{value:new T.Matrix4()},invF19:{value:new T.Matrix4()},
   cycleF19:{value:new T.Vector4()},beatF19:{value:new T.Vector4()}
  }
  const cache=base.customProgramCacheKey()
  mat.customProgramCacheKey=()=>cache+'/poseFauna19'
  mat.onBeforeCompile=(s,renderer)=>{
   base.onBeforeCompile(s,renderer)
   Object.assign(s.uniforms,u)
   s.vertexShader=shader+'\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed=articulate19(transformed);')
   s.fragmentShader='uniform vec4 cycleF19;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.65,.54,.22),.52*cycleF19.z);
    diffuseColor.rgb*=1.-.88*cycleF19.w;`)
  }
  const data={mat,u};map.set(index,data);return data
 }
 function rig(o,index,size){
  let r=bound.get(o);if(r)return r
  const joints=[]
  o.updateMatrixWorld(true)
  const inverse=new T.Matrix4().makeScale(1/size[1],1/size[2],1/size[0]).multiply(o.matrixWorld.clone().invert())
  let seq=0
  o.traverse(child=>{
   if(!child.isMesh)return
   const assign=m=>{
    const {mat,u}=bindMaterial(m,index*256+seq++)
    u.fitF19.value.multiplyMatrices(inverse,child.matrixWorld)
    u.invF19.value.copy(u.fitF19.value).invert()
    joints.push(u)
    return mat
   }
   child.material=Array.isArray(child.material)?child.material.map(assign):assign(child.material)
  })
  r={joints,base:o.children[0].scale.clone()}
  bound.set(o,r);return r
 }
 return {rig,bindMaterial}
})()
function warmFauna19(root){
 root.traverse(o=>{
  if(o.isMesh){
   const assign=m=>motionFauna19.bindMaterial(m,-1).mat
   o.material=Array.isArray(o.material)?o.material.map(assign):assign(o.material)
  }
 })
}
// Absolute curves. No carried transform across frames, death phases or replacement forms.
function easeF19(n){n=clamp(n,0,1);return n*n*(3-2*n)}
function pulseF19(t,a,b,c){return easeF19((t-a)/(b-a))*(1-easeF19((t-b)/(c-b)))}
function poseFauna19(o,m,i,a){
 const item=view9.items[i],d=item.size,h=d[2],l=d[0],body=o.children[0]
 if(!body)return
 const style=faunaStyle19(m),n=style.n,rig=motionFauna19.rig(o,i,d)
 const t=a.time,dead=a.dying&&t>=.32
 const fall=dead?easeF19((t-.34)/.43):0,hit=(a.hit||dead)?pulseF19(t,.312,.38,.59):0
 const mech=style.mechanical,fixed=n===11,wing=n===2,gun=n===4||fixed,hover=wing||o.userData.flight13
 const kind=a.kind||style.kind,close=kind==='claw'||kind==='bite'||kind==='ram'||kind==='blade'
 const fire=a.attacking&&(!dead||t<.35)
 const clock=(a.ms*.001*(n===2?6.4:n===0?4.8:n===1?2.1:3.5)+i*2.15)%(Math.PI*2)
 const breathe=sin(clock)*(1-fall)
 const gather=fire?pulseF19(t,0,close?.148:.073,close?.283:.147):0
 const drive=fire?pulseF19(t,close?.143:.048,close?.318:.107,close?.716:.385):0
 const kick=fire&&!close?pulseF19(t,.107,.164,.47)+(kind==='burst'?.58*pulseF19(t,.193,.244,.372):0):0
 const shock=hit*(1-fall)
 rig.kick=kick
 for(const u of rig.joints){
  u.cycleF19.value.set(n,clock,shock,fall)
  u.beatF19.value.set(gather,drive,kick,breathe)
 }
 let pitch=0,rock=0,yaw=0,advance=0,lift=0
 const swing=n===6||n===7||n===8
 if(!gun&&!mech){
  pitch=.015*breathe
  rock=.011*cos(clock)
  lift=.012*(1+breathe)
 }
 if(wing){pitch=.065*breathe;rock=.055*cos(clock);lift=.057*breathe}
 if(n===9){yaw=.136*breathe;lift=.033*(1+breathe)}
 if(n===10){yaw=.094*breathe;lift=.028*(1+breathe)}
 if(n===8)yaw=.063*breathe
 if(gun){yaw=fixed?.005*breathe:.009*breathe;pitch=.002*breathe}
 if(fire){
  if(close){
   const target=a.target
   if(target&&!fixed){
    const dx=target.x-item.x,dz=target.z-item.z,range=hypot(dx,dz)
    const gap=max(0,range-.48*(l+(target.size?.[0]||1)))
    // A giant does not cross the whole battlefield or fill the lens.
    const run=min(gap*.94,l>8?l*.31:gap)
    const turn=clamp(Math.atan2(dx,max(.02,dz))-o.rotation.y,-.63,.63)
    yaw+=turn*(gather*.78+drive)
    if(range>.01){o.position.x+=run*drive*dx/range;o.position.z+=run*drive*dz/range}
   }
   advance-=.088*gather
   pitch+=(gun?-.05:-.178)*gather+(gun?.044:.144)*drive
   if(swing){yaw+=.27*gather-.213*drive;rock+=.082*gather-.051*drive}
   if(style.id==='centipede'&&kind==='blade')yaw+=.42*gather-.52*drive
   if(style.id==='valdes')rock+=.19*gather-.16*drive
   if(wing)lift+=.36*gather-.094*drive
   else if(!gun&&n!==1)lift+=.13*pulseF19(t,.12,.249,.345)+.082*pulseF19(t,.365,.487,.668)
  }else{
   advance-=(fixed?.004:gun?.036:.055)*kick
   pitch+=(gun?.029:.129)*drive-(gun?.064:.139)*kick
   pitch-=(n===5||n===1?.206:.067)*gather
   rock+=(n===7?.062:wing?.137:.024)*drive
   if(n===0||n===7)lift+=.052*gather
   if(wing)lift+=.14*drive
   if(style.id==='mammoth'&&kind==='spread'){lift+=.12*gather-.059*drive;pitch+=.158*drive-.14*gather}
  }
 }
 const side=i%2?-1:1
 advance-=(fixed?.006:mech?.054:.132)*shock
 pitch-=(fixed?.025:mech?.071:.224)*shock
 rock+=side*(mech?.049:.117)*shock
 yaw+=(mech?.029:.084)*shock*sin(t*44)
 if(dead){
  if(mech){
   rock+=side*(fixed?.03:.22)*fall
   pitch+=.11*fall
   lift-=.28*fall
  }else{
   rock+=side*(n===7?1.12:wing?1.47:.94)*fall
   pitch+=.34*fall
   yaw+=side*.22*fall
   lift+=.084*sin(Math.PI*fall)
  }
  if(hover)o.position.y*=1-fall
 }
 body.rotation.set(pitch,yaw,rock,'YXZ')
 body.scale.copy(rig.base)
 // Preserve mass through the fall, then sink below the dust during the last frames.
 if(dead){
  const sink=easeF19((t-.634)/.18)
  body.scale.y*=1-(mech?.31:.43)*fall
  o.position.y-=h*sink*(mech?.79:1.05)
 }
 o.position.z+=advance*min(l,5)
 o.position.y+=min(h,4)*lift
 o.visible=!!m.hp||!!dead&&t<.806
}
// Normalized muzzle/hand/mandible locations, estimated from fitted silhouettes and
// front-most vertices. A custom skill socket (when present) takes precedence.
const portsF19={
 ant:[.07,.54,.437],cactus_monster:[0,.85,.17],cupboard_alien:[-.26,.59,.46],
 dog:[0,.837,.343],factory_eye:[0,.49,.32],factory_guard:[-.05,.38,.47],factory_hypno:[0,.26,.47],
 fire_ape:[-.34,.26,.44],frogman:[.22,.75,.5],hopper:[.014,.64,.5],
 mm_1d:[.02,.68,.46],mm_1e:[0,.61,.31],mm_1f:[.22,.75,.5],mm_20:[.14,.78,.48],
 mm_22:[0,.51,.5],mm_23:[0,.84,.49],mm_24:[.02,.68,.46],mm_25:[-.11,.47,.49],mm_26:[.066,.54,.44],
 mm_27:[0,.85,.5],mm_29:[0,.41,.4],mm_2b:[0,.59,.47],mm_2c:[.076,.54,.44],mm_2d:[.084,.88,.462],
 mm_2e:[-.39,.92,.476],mm_2f:[.22,.75,.5],mm_30:[0,.66,.5],mm_31:[.017,.79,.5],
 mm_32:[0,.78,.408],mm_33:[0,.78,.408],mm_34:[0,.48,.355],mm_35:[-.18,.69,.342],
 mm_37:[0,.78,.244],mm_38:[0,.42,.42],mm_47:[.065,.54,.44],polytan:[-.115,.66,.5],
 slime:[-.07,.5,.29],vulcan:[0,.748,.46],wasp:[.192,.546,.474],water_ghost:[-.32,.38,.5],
 muscle:[-.38,.6,.48],muscleCar:[0,.36,.46],mammoth:[0,.42,.46],runner:[.12,.47,.45],centipede:[0,.43,.48],
 gomez:[0,.5,.5],gomezFoot:[-.41,.66,.48],dust:[-.32,.51,.47],founder:[0,.51,.5],rommel:[0,.55,.5],valdes:[-.28,.57,.47],
 sewer16:[0,.31,.48],south:[-.21,.56,.5],king:[-.22,.57,.48],factory:[-.32,.75,.44],
 hangar:[0,.228,.43],aerial:[0,.61,.32],ferry:[0,.39,.48],dike:[-.29,.846,.49],core:[0,.582,.36],
 battery0:[0,.66,.5],battery1:[0,.666,.27],battery2:[0,.666,.27]
}
function faunaSocket19(m,i){
 const o=m.obj,body=o.children[0],d=view9.items[i].size,style=faunaStyle19(m)
 const port=o.userData.ports?.[0]
 if(port)return port.localToWorld(new V(0,0,port.userData.muzzle))
 const [x,y,z]=portsF19[style.id]
 const kick=motionFauna19.rig(o,i,d).kick||0
 const recoil=style.n===4||style.n===11?.108:style.n===12?.061:style.n===6?.055:style.n===7?.072:0
 const socket=new V(x*d[1],(y+(recoil===.108?.02:0)*kick)*d[2],(z-recoil*kick)*d[0])
 socket.applyQuaternion(body.quaternion)
 return o.localToWorld(socket)
}
