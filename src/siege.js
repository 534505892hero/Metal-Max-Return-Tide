// Static ruins sit behind the whole encounter. No lights, timers or extra passes per effect.
const siegeZones={
 south:['vault',0xff8330,1,'shell'],north:['mine',0xff4d16,4,'fire'],ape:['pier',0x75ffff,3,'surge'],
 alien:['vault',0xa7ff48,5,'acid'],king:['mill',0xffc843,2,'shell'],muscle:['ward',0xff3030,1,'shock'],
 mammoth:['ice',0x90eeff,4,'ice'],runner:['rift',0x75d9ff,3,'burst'],centipede:['rail',0xbdf353,6,'acid'],
 gomez:['dam',0xff6424,3,'shell'],dust:['scrap',0xffa83d,7,'shock'],founder:['mill',0x81faff,5,'surge'],
 rommel:['rift',0xff9214,1,'shell'],valdes:['prison',0x54dbff,4,'burst']
}
function siegeGround(b){
 const k=b.j.contract,[zone,hot]=siegeZones[k]||['vault',0xfe9126]
 if(view9.siege?.name!==k){
  view9.siege?.removeFromParent()
  const scene=view9.siege=foundry10('ground/'+k,(p,beam,path)=>{
   const rust=0x814529,iron=0x293339,stone=zone==='ice'?0xc7dfe9:zone==='rift'?0xac6031:0x514b42
   function box(c,x,y,z,w,h,l,a=0,lit=false){p('slab',c,x,y,z,w,h,l,0,0,a,lit)}
   function lamp(x,y,z,w){box(iron,x,y,z,w+.12,.135,.19);box(hot,x,y,z+.106,w,.065,.035,0,true)}
   const cave=['mine','rail','vault','prison'].includes(zone)
   for(const i of [-1,1]){
    const x=i*3.94
    for(let j=0;j<26;j++){
     const a=.5+.5*sin(j*34.45+i*5)
     const X=i*(2.35+j*.29)
     p('nut',j%2?stone:iron,X,a*.12,-a*.94,.81,.3+a*.59,.67,a,j,a*.41)
     for(let n=0;n<8;n++){
      const u=sin(n*17+j),v=cos(n*13+j),w=.11+.14*a
      p('nut',n%2?rust:stone,X+.3*u,.22+.13*v,.51+u*.45,w,w*.85,w*1.61,a,n,v)
     }
    }
    if(zone==='rift'||zone==='ice'||cave){
     for(let j=0;j<11;j++){
      const h=1.9+1.5*sin(j*57+i+1)
      for(let a=0;a<7;a++){
       const u=sin(a*13+j),v=cos(a+j)
       p('nut',a%3?stone:zone==='ice'?0x7099b2:zone==='rift'?0x904923:0x393538,x+i*(.47+j*.39+.18*u),h*(a+.5)*.13,-2-j*.15+v*.11,1.36+.36*u,h*.22,1.66,.08,j*.15,.07*i)
      }
      if(zone!=='rift')p('gem',j%2?hot:0x157788,x+i*j*.31,h*.54,-.83,.29,1.19,.35,.18,j,-i*.53,j%3===0)
     }
    }
    if(cave){
     for(let a=0;a<3;a++){
      box(rust,x+i*a*.26,1.85,0,.22,4.4,.38,-i*.15)
      box(iron,x+i*a*.26,1.06,.07,.28,2,.39,-i*.15)
     }
     beam(iron,[x,2.7,.13],[x*.52,4.25,.13],.34,'slab')
     if(zone==='prison')for(let n=0;n<22;n++)box(iron,x+i*n*.192,2,-.55,.077,4,.12)
     lamp(x*.91,2.58,.3,.6)
    }else if(['mill','ward','dam','scrap'].includes(zone)){
     for(let a=0;a<5;a++){
      const h=1.32+((a*3+(i+1))%5)*.43
      const X=x+i*(a*1.41-.61)
      box(stone,X,h/2,-1.2,1.51,h,1.7)
      for(let j=1;j<h/.36-1;j++){
       box(iron,X,j*.36,-.31,1.43,.21,.08)
       for(let n=-2;n<=2;n++)if((j*13+n*7+a)%6===0)lamp(X+.26*n,j*.36,-.26,.153)
      }
      if(zone==='mill'||zone==='dam'){
       p('bevel',iron,X,h,-1,.37,h*.74,.37)
       p('nut',rust,X,h*1.32,-1,.43,.19,.43)
       lamp(X,h*1.39,-.79,.21)
      }
     }
     if(zone==='ward'){box(hot,x,2.79,0,.55,.154,.07,0,true);box(hot,x,2.79,0,.154,.55,.07,0,true)}
     if(zone==='dam')for(let n=0;n<6;n++)box(0x76a7b7,x+i*n*.4,1.23,0,.32,2.67,.1)
     if(zone==='scrap')for(let n=0;n<26;n++)box(n%3?iron:rust,x+i*n*.16,.6+sin(n*31)*.7,.49,.64,1.16,.67,n*.8)
    }
    if(!cave){
     const X=x*.88,H=zone==='pier'?3.8:2.95
     for(const j of [-1,1])beam(iron,[X+j*.48,0,0],[X+j*.08,H,0],.09)
     for(let n=0;n<7;n++)beam(rust,[X-.45+.054*n,n*H/7,0],[X+.4-.054*n,(n+1)*H/7,0],.063)
     box(iron,X,H-.24,0,zone==='pier'?3.24:1.32,.18,.16,i*.062);lamp(X,H,0,.21)
     path(iron,[[X,H-.24,0],[X*1.48,H-1.23,-1],[X*2.31,H-.62,-2]],.047)
    }
   }
   // Silhouettes and service structures sit at a different depth from the flank props.
   if(zone==='rail'||zone==='mine'){
    for(let i of [-1,1]){
     for(let j=0;j<6;j++){
      const x=i*(2.8+.23*j),z=-.64*j
      beam(iron,[x,0,z],[x,3.68,z],.13)
      beam(iron,[-x,3.68,z],[x,3.68,z],.14)
      if(i===1)lamp(0,3.57,z,.77)
      if(zone==='rail')box(j%2?rust:iron,x,.62,z,1.07,.78,.6)
     }
    }
   }
   if(zone==='ice')for(let j=-20;j<=20;j++){
    const u=cos(j*17),x=j*.23
    p('gem',j%3?0x669aad:0x9cddea,x,.28+.28*u,-1.09,.47,1.38+.67*u,.43,.16,j,u*.43,j%4===0)
   }
   if(zone==='ward'||zone==='prison'||zone==='scrap'||zone==='mill'){
    for(const i of [-1,1])for(let n=0;n<7;n++){
     const X=i*(2.15+.234*n),h=1.25+.34*cos(3*n)
     if(zone==='prison'){
      box(iron,X,1.86,-1,.056,3.72,.08);box(rust,X,2.43,-1,.34,.12,.1)
     }else if(zone==='scrap'){
      p('tire',iron,X,h*.56,-.76,1,.87,.45,.33,n,n*.4)
      box(n%2?iron:rust,X,h*.32,-.3,.24,h,.36,n*.53)
     }else{
      p('rod',n%2?iron:stone,X,h*.58,-.61,.211,h,.21)
      p('pin',rust,X,h*.98,-.61,.247,.11,.247)
      lamp(X,h*1.1,-.61,.12)
     }
    }
   }
   if(cave){
    box(iron,0,4.27,0,9.6,.52,.58)
    for(let j=-8;j<=8;j++)box(j%2?0x191a16:0xe39429,.53*j,4.24,.33,.31,.32,.026,-.41)
    path(iron,[[-4,4,.12],[-2,3.32,.17],[1,4.1,.13],[2.8,3.52,0],[4,4,0]],.062)
    for(let n of [-1,0,1])lamp(n*2,3.97,.26,.93)
   }
  })
  scene.name=k;stage.add(scene)
 }
 const foes=view9.items.slice(3),rear=min(...foes.map(v=>v.z-v.size[0]*.5))
 const size=(combatCam.position.z-rear)*Math.tan(combatCam.fov*PI/360)*.225
 view9.siege.visible=true;view9.siege.scale.set(size*1.52,size,size)
 view9.siege.position.set(0,-.27*size,rear-1.48*size)
 stage.fog.density=0.33/(combatCam.position.z-rear)
 stage.fog.color.setHex(({ice:0xa9deeb,prison:0x40576b,ward:0x922723,rift:0xc79863,rail:0x37575f,mine:0x693927,dam:0x608a8d,mill:0x82412a})[zone]||0x695d4c)
 view9.rails.visible=false
 view9.floor.material.color.setHex(zone==='ice'?0xc5dfed:zone==='rift'?0xbf9e7b:zone==='prison'||zone==='dam'?0x66838a:0x86796e)
}
function siegeBurst(k,F,P,t,{at,puff,sprite,line},size){
 const def=siegeZones[k];if(!def||t<.06||t>=.81)return
 const [,tint,count,style]=def,travel=clamp((t-.105)/.215,0,1),age=(t-.32)/.49
 const a=size*.77,r=style==='shell'?1.4:1
 puff(F,(t-.09)/.47,a*1.46,0x42372e,style==='fire'||style==='shell',8)
 if(t<.32){
  const arc=sin(PI*travel),m=style==='shock'?1:count
  sprite(F,1,tint,a*(1+travel)*1.66,a*1.9,1-travel)
  for(let j=0;j<m;j++){
   const dir=j*PI*2/m
   const B=at(F).lerp(P,travel)
   B.x+=arc*a*cos(dir)*(m>1?1.2:0);B.y+=arc*a*(m>1?.64+sin(dir):.11)
   const A=at(B).lerp(F,.16)
   if(style==='surge'||style==='burst')line(A,B,.27*a,tint,.91)
   if(style==='shock'){sprite(B,1,tint,a*2.1,a*1.8,.88);continue}
   const w=r*a*(m===1?.87:.42)
   sprite(B,0,tint,w*2.5,w*2.5,.96)
   sprite(B,3,style==='shell'?0x28180f:tint,w,w,1,0,false)
   sprite(B,1,tint,w*1.18,w*1.18,1)
   sprite(B,0,0xfff3cd,w*.76,w*.76,.95)
   if(style==='fire'||style==='acid')puff(A,.31,w*1.57,tint,style==='fire',3)
  }
 }else{
  const q=1-age
  puff(P,age,2.7*r,style==='ice'?0xaad9eb:0x3d302a,style==='shell'||style==='fire',10)
  sprite(P,1,tint,1+age*9*r,.4+age*2.2,q*q)
  for(let j=0;j<count+3;j++){
   const h=6.28*j/(count+3),B=at(P,cos(h)*age*3*r,age*(1.8+sin(h)*2.47),sin(h)*age)
   line(at(B).lerp(P,.27),B,.09*r,tint,q)
  }
 }
}
