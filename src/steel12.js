// Worn surfaces. Bake data are deterministic geometry-local exposure and tileable material fields.
const metals12=[],parts12=new Map()
function finish12(geo,id){
 let oc=baked12[id],v=geo.attributes.color
 if(oc){
  const a=atob(oc)
  if(a.length===v.count)for(let j=0;j<a.length;j++){
   const t=.19+.81*a.charCodeAt(j)/255
   v.setXYZ(j,v.getX(j)*t,v.getY(j)*t,v.getZ(j)*t)
  }
 }
}
function surface12(simple,upper=false){
 const idx12=simple?1:upper?2:0
 if(metals12[idx12])return metals12[idx12]
 const m=new T.MeshStandardMaterial({roughness:.67,metalness:.23,vertexColors:true})
 m.userData.forge11=true
 m.customProgramCacheKey=()=>'weather12_'+idx12
 m.onBeforeCompile=s=>{
  if(!simple){
   if(!metals12.tile){
    const a=atob(baked12.field),bytes=Uint8Array.from(a,x=>x.charCodeAt(0))
    const map=new T.DataTexture(bytes,512,512)
    map.wrapS=map.wrapT=T.RepeatWrapping;map.generateMipmaps=true
    map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.needsUpdate=true
    metals12.tile=map
   }
   s.uniforms.salt12={value:metals12.tile}
  }
  const vary='varying vec3 hullPos; varying vec3 hullN;\n'
  const attr=simple?'':'varying vec4 trimDist;\n'
  s.vertexShader=vary+attr+(simple?'':'attribute vec4 edgeDist;\n')+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nhullPos=position;hullN=normal;'+(simple?'':'trimDist=edgeDist;'))
  s.fragmentShader=vary+attr+'uniform sampler2D salt12;\n'+s.fragmentShader.replace('#include <color_fragment>',simple?`#include <color_fragment>
  diffuseColor.rgb*=.79+.2*smoothstep(0.,.28,hullPos.y);
  `:`#include <color_fragment>
  vec3 nn=pow(abs(normalize(hullN)),vec3(6.));nn/=max(.001,dot(nn,vec3(1.)));
  vec3 po=hullPos*1.84+vec3(.37,.14,.58);
  vec4 coat=texture2D(salt12,po.zy)*nn.x+texture2D(salt12,po.xz)*nn.y+texture2D(salt12,po.xy)*nn.z;
  float rim=min(min(trimDist.x,trimDist.y),min(trimDist.z,trimDist.w));
  vec2 side=vec2(hullPos.z+.67*hullPos.x,hullPos.y+hullPos.z*.129);
  vec4 speck=texture2D(salt12,side*vec2(.86,1.43)+.58);
  vec4 raw=texture2D(salt12,vec2(hullPos.z+hullPos.x,hullPos.y+.27*hullPos.z)*.624);
  float pitting=(coat.r-.5)*1.6+(speck.a-.37)*.63;
  float edge12=1.-smoothstep(.0003,.0019+.0035*coat.a,rim);
  float wet=smoothstep(.52,.81,speck.b+.115*raw.r);
  vec3 paint=diffuseColor.rgb;
  float luma=dot(paint,vec3(.34,.53,.13));
  float oc=smoothstep(.002,.059,luma);
  float mud=${upper?"0.0":"1.0"}*(1.-smoothstep(.039,.204,hullPos.y+.083*(coat.g-.5)+.04*wet))*smoothstep(.22,.72,raw.g);
  float rust=smoothstep(.586,.772,raw.g+.33*(coat.g-.47)+pitting*.21+.14*wet);
  float scratch=smoothstep(.75,.93,coat.b+speck.a*.23)*smoothstep(.47,.71,raw.b);
  float chip=smoothstep(.56,.666,coat.a+.25*(raw.g-.48)+edge12*.188+.06*wet);
  float mark12=step(.34,luma);
  paint*=clamp(.781+pitting*.596+.34*raw.r-.18*wet,.25,1.62);
  paint=mix(paint,vec3(.14,.056,.024)*(.53+.81*coat.r),rust*.64);
  float skirt=${upper?"0.":"1."}*smoothstep(.296,.309,abs(hullPos.x))*(1.-smoothstep(.208,.238,hullPos.y+.019*(raw.r-.5)+.017*wet))*step(.126,hullPos.y);
  paint=mix(paint,vec3(.081,.065,.061)*(.67+raw.r*.73+pitting*.59),skirt*(.83-.34*rust));
  paint=mix(paint,vec3(.051,.042,.038),.65*chip);
  paint=mix(paint,vec3(.331,.259,.168)*(.24+.84*coat.r),mud*.45);
  paint=mix(paint,vec3(.51,.448,.369)*(.38+.94*raw.r),(.53*chip+.065*edge12+.4*scratch)*(.22+.78*oc));
  paint=mix(paint,vec3(.114,.059,.034),mark12*smoothstep(.513,.624,speck.a+.22*rust));
  float bounce=${upper?"0.0":"1.0"}*(1.-smoothstep(.15,.297,hullPos.y))*(.14+.86*oc);
  diffuseColor.rgb=paint+vec3(.051,.038,.023)*bounce;
  `)
  if(!simple)s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    roughnessFactor=clamp(.36+.29*coat.r+.09*rust-.16*chip+.11*mud,.27,.84);`).replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
    metalnessFactor=.18+chip*.32+.07*(1.-oc);`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    vec2 grain=vec2(dFdx(pitting),dFdy(pitting));normal=normalize(normal+vec3(grain*.27,0.));`).replace('#include <opaque_fragment>',`
    float fres=pow(1.-max(.0,dot(normal,normalize(vViewPosition))),3.);
    outgoingLight+=vec3(.091,.098,.105)*fres*(.39+.61*oc)+vec3(.053,.049,.046)*edge12*smoothstep(.32,.578,coat.a);
    #include <opaque_fragment>`)
 }
 return metals12[idx12]=m
}
const tar12=0x252527,rail12=0x47413c,polish12=0x958674,soil12=0x635242,rope12=0x987451
function track12(key,lod){
 const light=key==='standard',heavy=key==='heavy'||key==='bastion',near=!lod,low=lod===2
 const X=light?.237:heavy?.25:.226,W=light?.104:heavy?.141:.118,R=light?.066:heavy?.072:.0645,N=light?4:key==="bastion"?8:heavy?7:key==="ranger"?5:6
 return build11('running'+lod,key,low,({base,hi,shade,mark,black,iron,steel,edge,bronze,p,s,line,box,disk,loft,ring,panel,axis,tube})=>{
  const tread=0x493f37,dark=0x2e2926,sidewall=0x352f2b
  const pin=(x,y,z,d,t,c)=>p('pin',c,x,y,z,t,d,d,0,0,PI/2)
  // Each end wraps a sprocket. The upper span has a slight sag.
  const points=[]
  const put=(z,y)=>points.push([z,y])
  const end=.418,ey=light?.148:.132,rr=light?.071:.066
  const front=Math.asin((ey-.013-rr)/.11)
  for(let j=0;j<=10;j++){
   let a=-PI/2+front+(PI-front)*j/10;put(end+rr*cos(a),ey+rr*sin(a))
  }
  for(let j=1;j<9;j++)put(end*(1-j/5),ey+rr-.009*sin(j*PI/10))
  for(let j=0;j<=10;j++){
   let a=PI/2+(PI-front)*j/10;put(-end+rr*cos(a),ey+rr*sin(a))
  }
  put(-.308,.013);put(.308,.013);put(...points[0])
  const lens=[0]
  for(let i=1;i<points.length;i++)lens.push(lens[i-1]+hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]))
  const count=near?74:low?0:54,delta=lens.at(-1)/count
  function point(d){
   let j=1;while(j<lens.length-1&&lens[j]<d)j++
   let f=(d-lens[j-1])/(lens[j]-lens[j-1])
   return points[j-1].map((v,i)=>v+f*(points[j][i]-v))
  }
  for(let q of [-1,1]){
   const x=X*q,out=x+q*W*.5
   if(low)for(let j=1;j<points.length;j++){
    const [z,y]=points[j],[Z,Y]=points[j-1]
    box(tread,x,(y+Y)/2,(z+Z)/2,W,.021,hypot(z-Z,y-Y)+.004,-Math.atan2(y-Y,z-Z))
   }
   for(let j=0;j<count;j++){
    const [z,y]=point(j*delta),[Z,Y]=point((j+1)*delta),a=-Math.atan2(Y-y,Z-z)
    const pad=(c,dx,dy,dz,w,h,d)=>box(c,x+q*dx,(y+Y)*.5+cos(a)*dy-sin(a)*dz,(z+Z)*.5+sin(a)*dy+cos(a)*dz,w,h,d,a)
    pad(j%5===2?0x564b40:tread,0,0,0,W,.014,delta*.91)
    pad(0x927e69,0,-.008,0,W*.89,.006,.007)
    if(!near)continue
    pin(out,y,z,.007,.011,0x24201f)
    pad(0x38342f,W*.47,.0003,.003,.01,.015,.017)
    pad(0x706356,W*.48,-.006,-.004,.009,.006,.014)
    for(let side of [-1,1]){
     pad(rail12,side*W*.374,.001,-delta*.397,W*.148,.022,.013)
     pad(soil12,side*W*.404,-.006,delta*.227,W*.142,.011,.012)
    }
    pad(dark,0,.013,0,.013,.021,.018)
   }
   for(let i=-1;i<=N;i++){
    const tip=i===-1||i===N,z=tip?(i<0?-end:end):(i-(N-1)*.5)*(light?.173:key==="bastion"?.094:heavy?.112:key==="ranger"?.151:.127)
    let r=tip?rr-.01:key==="bastion"?.047:heavy?.055:key==="ranger"?.074:R,y=tip?ey:r+.023
    const ax=(t,d,h,c)=>p(low?'rod':'rim',c,x+q*t,y,z,h,d*r,d*r,0,0,PI/2)
    const e=W*.399
    ax(.001,2,W*.74,tip?tread:sidewall)
    ax(e,1.76,.009,tip?soil12:light?hi:0x886951)
    ax(e+.004,1.621,.006,shade)
    ax(e+.007,1.41,.007,base)
    ax(e+.011,.759,.01,shade)
    ax(e+.017,.521,.017,hi)
    ax(e+.026,.394,.008,shade)
    if(low)continue
    if(near){
     ax(e+.009,1.513,.006,soil12)
     // Pressed dished rim, with a separate bright lip and a recessed hub.
     if(!tip){
      // A rolled steel rim with a deep pressed dish and a narrow turned edge.
      if(!parts12.has('rim12')){
       const profile=[[.898,.01],[.898,.155],[.86,.194],[.836,.201],[.826,.17],[.792,.118],[.737,.08],[.413,.06],[.38,.113],[.34,.12]]
       parts12.set('rim12',new T.LatheGeometry(profile.map(t=>new T.Vector2(...t)),36))
       parts12.set('rimLip',new T.TorusGeometry(.864,.017,5,36))
      }
      p(parts12.get('rim12'),light?0x907449:0x6a5542,x+q*(e+.01),y,z,r,r,r,0,0,-q*PI/2)
      p(parts12.get('rimLip'),0xaa967c,x+q*(e+.01+.194*r),y,z,r,r,r,0,PI/2)
     }
     ax(e+.011,1.432,.004,tip?rail12:light?0x74603d:0x615445)
     ax(e+.013,.697,.004,shade)
     ax(e+.03,.255,.004,base)
    }
    for(let j=0;j<(tip?12:8);j++){
     const a=j*PI/(tip?6:4)
     if(tip){
      box(soil12,x+q*.013,y+cos(a)*r,z+sin(a)*r,.049,.015,.012,a)
      pin(x+q*(e+.012),y+cos(a)*r*.593,z+sin(a)*r*.593,.013,.006,dark)
     }else if(near)pin(x+q*(e+.018),y+cos(a)*r*.547,z+sin(a)*r*.547,.006,.009,polish12)
    }
    if(tip)continue
    s(shade,[x-q*.027,y,z],[x-q*.043,y+.046,z-.046],.027,'pin')
    if(light){
     const sx=x+q*.014,sz=z+.021
     disk(iron,sx,.19,sz,.014,.087,.014)
     disk(steel,sx,.168,sz,.014,.041,.014)
     // The lower seat bears on a bell crank pivoting behind the road wheel.
     s(shade,[sx,.158,sz],[x-q*.015,y+.023,z-.044],.023,'pin')
     s(soil12,[x-q*.015,y+.023,z-.044],[x,y,z],.029,'pin')
     axis(steel,sx,.157,sz,.037,.016)
     for(let h of [.163,.231]){
      disk(soil12,sx,h,sz,.051,.009,.051)
      disk(iron,sx,h+.005,sz,.037,.006,.037)
     }
     if(near){
      if(!parts12.has('coil')){
       let path=[]
       for(let t=0;t<=84;t++)path.push(new V(.019*cos(t*PI/9),t*.000737,.019*sin(t*PI/9)))
       parts12.set('coil',new T.TubeGeometry(new T.CatmullRomCurve3(path),84,.00315,6,false))
      }
      p(parts12.get('coil'),0xd1ab76,sx,.167,sz,1,1,1)
     }else for(let j=0;j<7;j++)disk(steel,sx,.175+j*.008,sz,.043,.006,.043)
     if(!(i%2)){
      box(0x88724c,out+q*.016,y,z+.086,.012,.026,.183)
      for(let d of [0,.173]){
       pin(out+q*.024,y,z+d,.039,.014,0xa4824e);pin(out+q*.032,y,z+d,.021,.01,soil12)
      }
     }
    }
   }
  }
 })
}
function yardTools12(tools,lod){
 const {p,s,line,box,panel,axis,tube,disk,base,hi,shade}=tools
 function rivet(x,y,z,k=0,r=.008){
  if(lod===2)return
  if(!k)p('nut',polish12,x,y,z,r,r*.6,r)
  else if(abs(k)===1)p('nut',polish12,x,y,z,r*.6,r,r,0,0,-k*PI/2)
  else p('nut',polish12,x,y,z,r,r,r*.6,k*PI/4)
 }
 function hose(c,nodes,d){
  if(lod===2)return
  if(lod)return line(c,nodes,d)
  const g=new T.TubeGeometry(new T.CatmullRomCurve3(nodes.map(a=>new V(...a))),nodes.length*4,d*.5,6,false)
  p(g,c,0,0,0,1,1,1)
 }
 function crate(q,x,y,z,w,h,d){
  const c=0x83603d
  // The canvas rounds over a packed core, with separate seam and cinch straps.
  p('oval',0x735032,x,y+.002,z,w*1.06,h*1.089,d*1.134)
  panel(0x61452d,x,y,z,w*.94,h*.91,d,.025,.019)
  p('oval',0x89673d,x,y+h*.297,z,w*1.072,h*.576,d*1.07)
  hose(0xad824c,[[x+.41*w*q,y+.022,z-.46*d],[x+.545*w*q,y+.013,z-.31*d],[x+.549*w*q,y+.011,z],[x+.545*w*q,y+.014,z+.32*d],[x+.41*w*q,y+.023,z+.463*d]],.004)
  for(let side of [-1,1]){
   const Z=z+side*d*.503
   p('oval',0x765533,x,y,Z,w*.773,h*.794,.023)
  }
  for(let t of [-1,1]){
   const Z=z+t*d*.284
   box(0x493326,x,y+h*.556,Z,w*.872,.005,.012)
   box(0x493326,x+q*w*.541,y,Z,.006,h,.012)
   box(0xaa855e,x+q*w*.577,y+h*.008,Z,.006,h*.22,.018)
   box(c,x+q*w*.591,y,Z,.003,.008,.012)
  }
 }
 return {rivet,hose,crate}
}
function deck12(key,lod){
 const light=key==='standard',heavy=key==='heavy',near=!lod,low=lod===2
 return build11('deck'+lod,key,low,o=>{
  const {base,hi,shade,mark,black,iron,steel,edge,bronze,p,s,line,box,disk,ring,loft,panel,axis,tube,strip,louver,bolt,rail}=o
  const {rivet,hose,crate}=yardTools12(o,lod)
  const W=light?.628:heavy?.66:.604,top=light?.337:heavy?.286:.255,lip=light?.247:.224
  loft(shade,[ring(0,.069,0,.332,.841,.021),ring(0,.168,.004,.389,.982,.03,base),ring(0,lip,-.019,.384,.907,.014)])
  panel(iron,0,lip-.012,-.039,W-.05,.009,.797,.027)
  if(light){
   loft(base,[ring(0,.161,.012,.394,.961,.023),ring(0,lip,-.017,.405,.904,.021),ring(0,top-.005,-.064,.362,.738,.014),ring(0,top,-.064,.358,.732,.016,hi)])
   for(let j=-4;j<=4;j++){
    rivet(j*.039,.167,.491,2,.011);rivet(j*.039,.314,.337,2)
   }
   // Short linked chain wrapped over the glacis, with transverse shoes.
   for(let i=-2;i<=2;i++){
    const x=i*.039
    box(0x493f36,x,.229,.464,.035,.015,.117,.934)
    box(0x2d2926,x,.236,.474,.012,.013,.082,.934)
    for(let q of [-1,1]){
     box(0x66564c,x+.009*q,.235,.473,.007,.011,.067,.934)
     axis(rail12,x,.229+.042*q,.464-.031*q,.039,.026)
     box(soil12,x+.012,.236+.035*q,.475-.028*q,.012,.017,.017,.934)
     box(0x2c211c,x-.006,.235+.024*q,.477-.019*q,.014,.013,.012,.934)
    }
   }
   for(let q of [-1,1]){
    axis(rail12,0,.229+q*.042,.464-q*.031,.233,.012)
    for(let k of [-1,1]){
     box(soil12,.107*k,.224+.042*q,.462-.031*q,.018,.027,.032,.934)
     axis(polish12,.118*k,.229+.042*q,.464-.031*q,.008,.013)
    }
   }
  }else{
   loft(base,[ring(0,.158,.006,W-.156,.99,.039),ring(0,top-.008,-.076,W-.12,.808,.04),ring(0,top,-.077,W-.132,.799,.035,hi)])
   for(let j=-4;j<=4;j++)rivet(.043*j,.174,.479,2)
   for(let q of [-1,1]){
    const x=q*.139
    box(shade,x,.205,.439,.048,.012,.059,.547)
    box(soil12,x,.215,.444,.031,.029,.021,.547)
    axis(polish12,x,.224,.45,.041,.012)
    hose(0x39302b,[[x-.013,.218,.453],[x-.015,.194,.478],[x,.185,.483],[x+.015,.194,.478],[x+.013,.218,.453]],.0085)
    box(rail12,.091*q,.192,.475,.028,.017,.013,.53)
    panel(base,.109*q,top+.004,.309,.094,.01,.073,.017)
    box(soil12,.108*q,top+.011,.28,.047,.009,.012)
    for(let k of [-1,1])rivet(.107*q+k*.033,top+.012,.333)
    for(let j=0;j<3;j++)box(shade,q*(.074+.028*j),.153,.491,.006,.026,.008)
   }
   for(let t of [-1,1])hose(t>0?0x786052:rail12,[[-.141,.202,.474],[-.095,.192,.478],[.004,.175,.493],[.093,.19,.48],[.141,.202,.473]].map(([x,y,z])=>[x,y+.003*t,z]),.006)
   panel(shade,0,top+.007,.304,.104,.027,.05)
   box(0x122025,0,top+.009,.333,.082,.012,.008)
   for(let i of [-1,1])box(steel,.052*i,top+.013,.311,.005,.025,.049)
  }
  for(let q of [-1,1]){
   const x=q*(W/2-.068)
   // Sheet-metal fenders folded over the idlers.
   box(base,x,lip,0,.146,.009,.855)
   box(hi,x+.071*q,lip-.005,0,.005,.019,.842)
   for(let f of [-1,1]){
    box(base,x,lip-.024,.465*f,.146,.01,.094,f*.551)
    box(hi,x+.071*q,lip-.028,.465*f,.005,.017,.093,f*.551)
    for(let dx of [-.05,.05])rivet(x+dx,lip-.024,.475*f)
   }
   const hook=q*.143
   for(let f of [-1,1]){
    const z=f*.479
    box(shade,hook,.129,z,.041,.057,.034)
    axis(soil12,hook,.137,z+f*.019,.055,.019)
    hose(0xb3a182,[[hook-.017,.139,z+f*.019],[hook-.017,.097,z+f*.03],[hook,.09,z+f*.037],[hook+.017,.097,z+f*.03],[hook+.017,.139,z+f*.019]],.011)
   }
   if(light){
    // Separate caged headlamps with fluted glass and a forged cage.
    const y=.306,z=.365
    disk(shade,x,.272,z,.036,.045,.036)
    tube(shade,x,y,z,.078,.052);tube(polish12,x,y,z+.023,.076,.015)
    p('oval',0xddbd87,x,y,z+.032,.062,.063,.019)
    tube(0xffda90,x,y,z+.037,.022,.01,true)
    if(!low){
     for(let f of [-1,1])p('tire',rail12,x,y,z+f*.029,.104,.104,.023)
     for(let i=-1;i<=1;i++){
      const a=i*.021,r=Math.sqrt(.041**2-a*a)
      hose(tar12,[[x-r,y+a,z-.037],[x-r,y+a,z+.031],[x-r*.73,y+a,z+.045],[x+r*.73,y+a,z+.045],[x+r,y+a,z+.031],[x+r,y+a,z-.036]],.004)
      hose(rail12,[[x+a,y-r,z+.031],[x+a,y-r*.8,z+.047],[x+a,y+r*.8,z+.047],[x+a,y+r,z+.031]],.0037)
     }
    }
    crate(q,x,.302,.004,.119,.101,.207)
    for(let k=0;k<4;k++){
     const dx=x+q*(k-1.8)*.015
     const nodes=[[dx,.273,.28],[dx,.258,.214],[dx,.269,.124],[dx,.307,.133],[dx,.299,.18],[dx,.273,.28]]
     if(!near){hose(rope12,nodes,.013);continue}
     let path=new T.CatmullRomCurve3(nodes.map(v=>new V(...v)),true)
     for(let j=0;j<2;j++){
      const pts=[]
      for(let i=0;i<=112;i++){
       let f=i/112,t=path.getPoint(f),a=f*PI*37+j*PI
       t.x+=.0032*cos(a);t.y+=.0032*sin(a);pts.push(t)
      }
      p(new T.TubeGeometry(new T.CatmullRomCurve3(pts),112,.004,5,false),j?0x775338:0xb68b5d,0,0,0,1,1,1)
     }
    }
    box(soil12,x,.294,.159,.073,.009,.014,-.19)
    box(rail12,x+q*.036,.279,.159,.006,.04,.013)
    panel(shade,x,.275,-.289,.118,.05,.24,.008)
    box(base,x,.304,-.285,.123,.009,.239)
    for(let j of [-1,1])box(rail12,x,.306,-.285+j*.088,.125,.011,.012)
    box(steel,x,.289,-.422,.067,.023,.133,-.19)
   }else{
    const count=heavy?7:6
    for(let j=0;j<count;j++){
     const d=.864/count,z=-.431+d*(j+.5),X=q*(W/2+.006),y=.186
     const c=j%3===1?new T.Color(base).multiplyScalar(.8):base
     const h=heavy?.124:.092
     if(heavy)box(c,X,y,z,.012,h,d-.0025)
     else{
      const drop=(j===0||j===count-1?.013:j%3===1?.004:0)
      const skirtZ=z-d*.5+.0015,tailZ=z+d*.5-.0015,bottom=y-h*.5+drop
      let row=[[bottom,skirtZ+.013],[bottom,tailZ-.009],[bottom+.008,tailZ],[y+h*.5,tailZ],[y+h*.5,skirtZ],[bottom+.012,skirtZ]]
      loft(c,[-1,1].map(r=>row.map(([Y,Z])=>[X+q*.006*r,Y,Z])))
      box(0x443a34,X,bottom,z,.013,.002,d-.024)
     }
     box(hi,X+q*.004,y+h/2,z,.008,.003,d-.003)
     if(heavy)box(shade,X,y-h/2,z,.013,.004,d-.003)
     if(!low)for(let f of [-1,1]){
      for(let g of [-1,1])rivet(X+q*.008,y+g*(h*.5-(j===0||j===count-1?.017:.011)),z+f*(d/2-.011),q,.006)
      box(soil12,X-q*.028,lip+.006,z+f*(d*.5-.019),.055,.009,.009)
     }
     if(heavy)panel(shade,X-q*.032,y+.007,z,.097,.108,d-.012,.019,.007,-.016)
    }
    // recessed road lights, tow loops, rear cooler bank
    box(shade,x,.223,.424,.069,.021,.048)
    for(let f of [-1,1])tube(f===1?0xffdf9c:0xb47b41,x+.014*f,.223,.45,.014,.005,f===1)
    hose(rail12,[[x-.036,.218,.445],[x-.035,.243,.436],[x+.035,.243,.436],[x+.036,.218,.445]],.005)
    for(let f of [-1,1])rail(q*.161,top-.005,.32+f*.045,.046)
    panel(base,q*.216,top+.006,-.369,.16,.059,.148,.014)
    louver(q*.216,top+.034,-.366,.136,.119,9)
    box(0x151619,q*.216,top+.006,-.451,.15,.054,.009,-.36)
    for(let t of [-1,1])box(soil12,q*.216+t*.074,top+.006,-.458,.006,.061,.012,-.36)
    for(let i=0;i<4;i++)box(0x50463b,q*.216,top-.013+i*.012,-.467+.004*i,.142,.006,.017,-.3)
    box(shade,q*.082,.185,-.492,.134,.081,.019)
    box(base,q*.081,.185,-.505,.123,.071,.011)
    for(let t of [-1,1])for(let k of [-1,1])rivet(q*.081+t*.054,.185+k*.026,-.512,-2,.006)
    box(iron,q*.144,.137,-.493,.046,.042,.024)
    rivet(q*.145,.132,-.51,-2,.014)

    if(heavy)crate(q,q*.214,top+.053,-.22,.122,.083,.122)
   }
   const y=light?.338:top
   louver(q*.082,y,-.338,.144,.131,9)
   tube(0x2b2320,q*.114,.189,-.486,.058,.085);tube(0x151413,q*.114,.189,-.531,.048,.008)
   tube(0x201c19,q*.114,.189,-.511,.063,.014)
   box(iron,q*.221,lip-.009,-.449,.071,.041,.041)
   strip(0xb5331b,q*.221,lip,-.472,.041,.013,.004)
   if(near){
    for(let j=0;j<12;j++)rivet(q*.164,y,-.385+j*.057)
    rail(q*.103,y,-.392,.084)
   }
  }
  disk(rail12,0,top+.004,.018,light?.341:.407,.024,light?.341:.407)
  disk(0x201d1a,0,top+.016,.018,light?.319:.388,.014,light?.319:.388)
 })
}
function turret12(key,lod){
 const small=key==='standard',heavy=key==='heavy',near=!lod,low=lod===2
 return build11('cupola'+lod,key,low,o=>{
  const {base,hi,shade,mark,black,iron,steel,edge,bronze,p,s,line,box,disk,ring,loft,panel,axis,tube,strip,louver,bolt,rail}=o
  const {rivet,hose,crate}=yardTools12(o,lod)
  const h=small?.129:heavy?.133:.102,w=small?.185:heavy?.283:.249
  // Folded front cheeks, sloping mantlet and asymmetric rear bustle.
  function contour(y,offset,paint){
   const nose=small?.158:heavy?.229:.221,end=small?-.157:heavy?-.328:-.269
   const half=small?.097:.125,X=w-offset
   const row=[[-half,nose-offset],[-X,small?.083:.082],[-X,end+.068],[-X+.047,end+offset],[X-.047,end+offset],[X,end+.068],[X,small?.083:.082],[half,nose-offset]].map(([x,z])=>[x,y,z])
   row.color=paint;return row
  }
  const off=small?.033:.039
  loft(shade,[contour(0,.015),contour(.018,0,shade),contour(h-.004,off,base),contour(h,off+.004,hi)])
  for(let q of [-1,1]){
   const xAt=y=>q*(w+.0012-(y-.018)*off/(h-.022))
   for(let j=0;j<(heavy?0:small?1:2);j++){
    const z=(small?.005:-.06)-j*.056
    const A=.022,B=h-.011,S=small?.021:.015
    const v=[[xAt(A),A,z+.046-S],[xAt(A),A,z+.046+S],[xAt(B),B,z-.029+S],[xAt(B),B,z-.029-S]]
    loft(0xeee2c5,[v.map(([x,y,z])=>[x-.0015*q,y,z]),v])
   }
   if(!low){
    for(let z of small?[-.084,.079]:[-.194,-.015,.079]){
     if(z===-.015)continue
     s(shade,[xAt(.018),.018,z],[xAt(h-.006),h-.006,z],.003,'pin')
     for(let a of [.025,h*.53,h-.014])rivet(xAt(a),a,z+.006,q,.0068)
    }
    for(let y of [.031,h-.018]){
     for(let j=0;j<3;j++){
      const k=.19+j*.282
      const x=q*((1-k)*(small?.097:.125)+k*abs(xAt(y)))
      const z=(1-k)*((small?.158:heavy?.229:.221)-(y-.018)*off/(h-.022))+k*.083
      rivet(x,y,z+.002,2,.007)
     }
    }
    rail(q*(small?.102:.166),h,small?-.012:-.124,.077)
    for(let j=0;j<6;j++)rivet(q*(small?.123:.185),h,small?-.084+j*.029:-.174+j*.043)
   }
   if(small){
    panel(shade,.152*q,.062,-.121,.096,.069,.103,.013)
    box(base,.157*q,.093,-.121,.097,.011,.091)
    for(let z of [-.144,-.099])box(soil12,.201*q,.066,z,.009,.053,.009)
   }else{
    for(let j=0;j<3;j++){
     const x=q*(.147+j*.022),y=.046+j*.012,z=.133-j*.023
     s(rail12,[x,y,z],[x+.04*q,y+.041,z+.052],.029)
     s(steel,[x+.033*q,y+.034,z+.043],[x+.04*q,y+.041,z+.052],.032)
     s(black,[x+.04*q,y+.041,z+.052],[x+.042*q,y+.043,z+.054],.023)
    }
    if(heavy){
     for(let j=0;j<3;j++){
      const z=-.142+j*.085
      box(shade,q*.255,.053,z,.048,.103,.075,0,0,q*.28)
      box(base,q*.279,.058,z,.009,.082,.069,0,0,q*.28)
      for(let f of [-1,1])rivet(.288*q,.044,z+.023*f,q)
     }
     panel(base,q*.138,.071,-.298,.183,.103,.105,.019)
     louver(q*.138,h,-.288,.146,.071,6)
    }
    hose(rail12,[[q*.196,.027,-.19],[q*.184,.056,-.172],[q*.178,.077,-.175],[q*.177,.083,-.197]],.006)
   }
  }
  if(!small){
   const z=heavy?-.313:-.252
   for(let q of [-1,1]){
    box(shade,.078*q,.056,z-.014,.136,.068,.031,-.27)
    box(base,.078*q,.055,z-.028,.127,.059,.012,-.27)
    for(let j of [-1,1]){
     rivet(q*.078+j*.053,.044,z-.039,-2,.007)
     box(rail12,q*.078+j*.037,.068,z-.04,.009,.028,.011,-.27)
    }
    hose(soil12,[[q*.048,.087,z-.041],[q*.046,.095,z-.062],[q*.11,.095,z-.062],[q*.11,.087,z-.041]],.005)
   }
  }
  // Breech surround, separate hatch rim, interior and raised lid.
  const gy=small?.064:.056,gz=small?.138:.193
  panel(shade,0,gy,gz,small?.142:.186,small?.111:.09,.084,.018,.008,-.017)
  tube(base,0,gy,gz+.036,small?.084:.097,.056)
  tube(rail12,0,gy,gz+.064,small?.058:.084,.009)
  const hx=small?.021:.022,hz=small?-.066:-.117,hr=small?.125:.108
  p('rim',shade,hx,h+.005,hz,hr+.021,.012,hr+.021)
  p('rim',hi,hx,h+.013,hz,hr,.007,hr)
  p('rim',black,hx,h+.016,hz,hr-.013,.004,hr-.013)
  axis(rail12,hx,h+.021,hz-hr*.44,.063,.019)
  const a=small?-.705:-.948,Y=h+.02-hr*.5*sin(a),Z=hz-hr*(.42+.5*cos(a))
  p('rim',base,hx,Y,Z,hr,.016,hr,a)
  p('rim',edge,hx,Y+.009*cos(a),Z+.009*sin(a),hr*.99,.005,hr*.99,a)
  p('rim',shade,hx,Y+.013*cos(a),Z+.013*sin(a),hr*.904,.004,hr*.904,a)
  p('rim',rail12,hx,Y-.009*cos(a),Z-.009*sin(a),hr*.916,.006,hr*.916,a)
  p('rim',shade,hx,Y-.013*cos(a),Z-.013*sin(a),hr*.814,.004,hr*.814,a)
  for(let q of [-1,1]){
   s(rail12,[hx+q*.022,h+.012,hz-.047],[hx+q*.022,Y-.013,Z+.012],.009,'pin')
   s(hi,[hx+q*.022,Y-.013,Z+.012],[hx+q*.022,Y-.01,Z-.006],.008,'pin')
  }
  axis(steel,hx,h+.026,hz-hr*.456,.08,.013)
  for(let q of [-1,1])box(iron,hx+q*.024,h+.022,hz-hr*.49,.011,.009,.039)
  panel(base,-.067,h+.008,.044,.07,.025,.048,.009)
  box(0x273539,-.067,h+.01,.07,.057,.012,.006)
  if(!small){
   disk(shade,-.109,h+.006,-.091,.109,.02,.109)
   disk(base,-.109,h+.016,-.091,.095,.009,.095)
   for(let q of [-1,1]){
    const X=q*.13,z=heavy?-.217:-.166
    disk(rail12,X,h+.009,z,.024,.036,.024)
    s(tar12,[X,h+.026,z],[X,h+(q>0?.174:.107),z-.015],.0024,'pin')
   }
  }
 })
}
function cannon12(k,low,key){
 const L=profile9(k).length,cal=k==='重型炮'?211:parseInt(k,10)||170
 return build11('cannon/'+k,key,low,({base,hi,shade,mark,black,iron,steel,edge,bronze,p,s,line,box,disk,ring,loft,panel,axis,tube})=>{
  const R=.015+cal*.000194,C=key==='standard'?0x997944:base
  const band=(c,start,end,d)=>tube(c,0,0,(start+end)*L*.5,d*R,L*(end-start))
  band(rail12,-.038,.08,1.56);band(C,.04,.257,1.31);band(C,.25,.989,1)
  band(hi,.061,.083,1.55);band(shade,.235,.261,1.36)
  if(cal>70){
   band(C,.398,.518,1.37)
   for(let z of [.387,.511]){band(shade,z,z+.018,1.44);band(hi,z,z+.006,1.46)}
   for(let z of [.302,.756])band(shade,z,z+.007,1.045)
  }
  if(k.includes('高炮')||cal>=175){
   band(iron,.862,.959,1.36)
   for(let j=0;j<3;j++)band(steel,.867+j*.033,.879+j*.033,1.41)
  }
  if(k==='轨道炮'||k==='冷冻炮'){
   const cold=k==='冷冻炮'
   for(let i of [-1,1]){
    if(cold)tube(steel,i*.037,0,L*.33,.033,.331)
    else box(steel,i*.041,0,L*.54,.017,.043,L*.87)
    for(let n=0;n<(cold?7:4);n++)box(cold?0x5fb7ca:bronze,i*(cold?.042:.054),0,L*(.216+n*(cold?.047:.194)),.028,.056,.013)
   }
   if(cold)for(let n=0;n<4;n++)band(iron,.67+n*.073,.692+n*.073,1.44)
  }
  if(k==='重型炮'){
   for(let q of [-1,1]){
    tube(rail12,q*R*.77,0,L*.222,.019,L*.411)
    tube(polish12,q*R*.77,0,L*.344,.013,L*.269)
   }
  }
  // Keep the original rest point, recoil travel and muzzle. Change the body behind the muzzle.
  const flak=k.includes('高炮'),heavy=k==='重型炮',tank=k.includes('T型'),smooth=k.includes('滑膛')
  const j=['45炮','55炮','75炮','80高炮','95炮','105加农炮','115T型炮','125加农炮','125T型炮','135加农炮','140高炮','155加农炮','160滑膛炮','165T型炮','175加农炮','180高炮','205加农炮','重型炮','冷冻炮','轨道炮'].indexOf(k)
  const sleeve=flak?steel:tank?iron:smooth?polish12:heavy?bronze:C
  // Trunnions, recuperator sleeves and mounting flange are part of the gun, including dismounted view.
  const width=.052+R*.87,H=.041+R*.76
  panel(iron,0,0,.018,width,H,.093,.011,.005)
  panel(flak?iron:C,0,.004,.027,width*.95,H*.97,.091,.011,.006)
  axis(iron,0,.002,.016,width+.019,H*.78)
  for(let q of [-1,1]){
   axis(steel,q*(width*.5+.009),.002,.016,.012,H*.52)
   if(!low)axis(black,q*(width*.5+.016),.002,.016,.004,H*.24)
  }
  if(cal>=75||j===1){
   const len=j===1?.169:flak?.298:tank?.297:heavy?.323:.218
   for(let q of [-1,1]){
    const x=q*width*.386
    tube(shade,x,-H*.25,L*len*.41,.014,len*L*.71)
    if(!low){
     tube(steel,x,-H*.25,L*len*.83,.009,.337*len*L)
     tube(iron,x,-H*.25,L*len*.698,.016,.008)
    }
    box(iron,q*width*.215,-.012,L*len,width*.447,.016,.013)
   }
  }
  band(shade,.11,.169,1.42)
  band(sleeve,.119,.164,1.46)
  if(!low){
   for(let q of [-1,1]){
    box(iron,q*R*.62,0,.136*L,R*.19,R*.53,.135*L)
    for(let z of [.089,.18])axis(polish12,q*R*.712,0,L*z,.23*R,.213*R)
   }
   for(let t=0;t<=j%3;t++)band(mark,.185+t*.014,.193+t*.014,1.318)
   if(cal<76){
    const z=j===0?.47:j===1?.527:.623
    band(iron,z,z+.04,1.09)
    band(steel,z+.032,z+.042,1.12)
   }
  }
  if(flak||heavy){
   for(let q of [-1,1]){
    tube(iron,q*R*.61,0,.898*L,.32*R,.122*L)
    if(!low)for(let z of [.861,.897,.933])
      box(0x111518,q*.723*R,0,z*L,.16*R,.54*R,.022*L)
   }
  }else if(tank){
   for(let q of [-1,1])tube(steel,q*.54*R,0,L*.578,.22*R,.303*L)
   band(iron,.681,.723,1.38)
   if(!low)for(let t=0;t<3;t++)band(bronze,.659+t*.018,.664+t*.018,1.405)
  }else if(smooth){
   band(steel,.534,.8,1.126)
   band(iron,.768,.816,1.187)
  }else if(cal>=95){
   const a=.56+.013*(j%4)
   band(sleeve,a,a+.102,1.22)
   if(!low)for(let t=0;t<3+j%4;t++)band(t===0?steel:shade,a+.016*t,a+.016*t+.009,1.24)
  }
  band(C,.948,.998,1.11);band(polish12,.991,1,1.132);band(0x161415,.999,1.001,.831)
 })
}
// Unit coordinates +Z bow, +Y up. Hardpoints measured from each turret race.
const mount17={
 medical: [.517,-.128,.067,.139,.088,.607,.568,.644],
 carrier: [.335,-.069,.103,.162,.103,.695,.566,.496],
 ranger:  [.262,.066,.138,.213,.135,.701,.596,.488],
 bastion: [.317,-.125,.167,.276,.174,.853,.702,.562]
}
function shell17(key,lod){
 const low=lod===2,near=!lod,med=key==='medical',apc=key==='carrier',field=key==='ranger',heavy=key==='bastion'
 return build11('deck17-'+lod,key,low,o=>{
  const {base,hi,shade,mark,black,iron,steel,edge,bronze,p,s,line,box,disk,ring,loft,panel,axis,tube,strip,louver,rail,stencil}=o
  const {rivet,hose,crate}=yardTools12(o,lod)
  const ink=0x202125,light=0xe8c396,glass=0x1e3a46
  const signs=[-1,1]
  const tiles=(x,y,z,w,d,n=7)=>{if(low)return box(iron,x,y,z,w,.009,d);louver(x,y,z,w,d,n)}
  function lamp(x,y,z){
   tube(iron,x,y,z,.05,.037);tube(steel,x,y,z+.017,.043,.008);tube(light,x,y,z+.022,.034,.006,true)
   if(!low)for(let i of signs)box(iron,x+i*.008,y,z+.026,.003,.034,.003)
  }
  function lug(x,y,z){
   box(shade,x,y,z,.031,.03,.028)
   if(!low)hose(steel,[[x-.012,y,z+.01],[x-.016,y-.033,z+.034],[x+.015,y-.033,z+.034],[x+.012,y,z+.01]],.009)
  }
  function tire(q,x,z,r,w){
   const y=r+.004,c=x*q
   const rim=(col,offset,d,t)=>axis(col,c+q*offset,y,z,t,d)
   axis(iron,0,y,z,x*2,.039)
   rim(ink,0,r*1.96,w*.92);rim(0x373432,w*.442,1.79*r,.016)
   rim(0x242527,w*.5,1.51*r,.011);rim(steel,w*.55,1.21*r,.013)
   rim(shade,w*.59,1.04*r,.012);rim(base,w*.63,.88*r,.014)
   rim(iron,w*.675,.53*r,.018);rim(edge,w*.76,.31*r,.012)
   if(low)return
   for(let j=0;j<10;j++){
    let a=j*PI/5
    p('pin',black,c+q*w*.703,y+.354*r*cos(a),z+.354*r*sin(a),.007,.013,.013,0,0,PI/2)
    if(near)rivet(c+q*w*.796,y+.204*r*cos(a),z+.204*r*sin(a),q,.0065)
   }
   const N=near?32:18
   for(let j=0;j<N;j++){
    for(let t of (near?signs:[0])){
     const a=(j+t*.134)*2*PI/N
     box(j%4===0?0x38342f:0x312e2c,c+t*w*.25,y+r*.972*cos(a),z+r*.972*sin(a),w*(near?.495:.98),.009,r*4.2/N,a,0,t*.064)
    }
   }
   line(iron,[[q*(x-.1),y+.012,z-.091],[q*(x-.055),y,z],[q*(x-.1),y+.012,z+.091]],.017)
  }
  if(med){
   // Rear field surgery box, short cab, split stretcher doors and steel access ladder.
   panel(iron,0,.155,0,.368,.115,.921,.035)
   panel(base,0,.233,.02,.468,.089,.91,.015)
   panel(shade,0,.358,-.19,.476,.272,.577,.025)
   panel(base,0,.363,-.19,.48,.246,.572,.019)
   panel(hi,0,.492,-.19,.49,.022,.584,.02)
   loft(base,[ring(0,.25,.226,.46,.262,.018),ring(0,.335,.214,.46,.269,.022),ring(0,.446,.174,.403,.184,.028)])
   panel(hi,0,.445,.177,.424,.222*.073,.214,.023)
   panel(base,0,.294,.405,.435,.072,.174,.026)
   panel(hi,0,.329,.414,.333,.012,.157,.015)
   box(iron,0,.264,.494,.26,.087,.016)
   for(let j=-5;j<=5;j++)box(steel,j*.021,.263,.504,.009,.078,.008)
   box(iron,0,.194,.497,.503,.043,.048)
   for(let q of signs){
    for(let z of [-.301,.327])tire(q,.207,z,.103,.082)
    box(mark,q*.241,.354,-.19,.008,.038,.581)
    for(let j=0;j<4;j++){
     let z=-.406+.139*j
     box(shade,q*.243,.43,z,.011,.068,.115)
     box(glass,q*.249,.43,z,.005,.056,.105)
     box(steel,q*.253,.438,z,.004,.005,.102)
     for(let dy of [.26,.469])rivet(q*.247,dy,z,q)
    }
    // Rescue chevrons on side service panel.
    box(hi,q*.248,.35,-.191,.007,.131,.144)
    for(let j of [-1,0,1])box(mark,q*.254,.35,-.191,.005,.103,.022,j*PI/3)
    box(hi,q*.257,.35,-.191,.005,.051,.009)
    box(iron,q*.098,.391,.307,.19,.129,.017,-.646)
    box(glass,q*.098,.391,.313,.171,.104,.016,-.646)
    line(black,[[q*.04,.348,.355],[q*.147,.379,.336]],.005)
    box(glass,q*.221,.382,.184,.017,.082,.128,0,0,q*.215)
    box(shade,q*.231,.274,.165,.008,.105,.148)
    box(base,q*.237,.277,.165,.01,.094,.138)
    box(steel,q*.245,.307,.127,.009,.01,.033)
    line(iron,[[q*.223,.38,.243],[q*.266,.379,.236],[q*.266,.38,.217]],.009)
    box(ink,q*.266,.382,.214,.035,.049,.012)
    box(iron,q*.24,.207,.001,.063,.017,.347)
    box(base,q*.23,.231,.324,.076,.026,.236)
    lamp(q*.167,.271,.489);lug(q*.155,.188,.522)
    box(iron,q*.087,.459,.185,.162,.023,.056)
    box(q>0?0xb12b22:0x336689,q*.116,.477,.185,.101,.026,.053)
    box(iron,q*.097,.362,-.48,.186,.237,.012)
    box(base,q*.097,.362,-.486,.177,.225,.007)
    box(glass,q*.097,.415,-.49,.135,.074,.006)
    box(mark,q*.097,.354,-.492,.18,.036,.006)
    for(let y of [.278,.402])box(steel,q*.19,y,-.491,.025,.032,.014)
    box(0x9c351e,q*.215,.252,-.487,.024,.063,.018)
    rail(q*.194,.506,-.21,.438)
   }
   box(iron,0,.186,-.478,.473,.033,.074)
   for(let q of signs)box(steel,.088+q*.058,.349,-.519,.01,.394,.012)
   for(let j=0;j<7;j++)box(steel,.088,.179+j*.059,-.519,.116,.008,.01)
   for(let y of [.21,.48])box(iron,.088,y,-.499,.129,.016,.05)
  }else if(apc){
   // Armoured 8×8, angled flotation prow, recessed vision blocks and external lockers.
   loft(shade,[ring(0,.083,-.007,.267,.786,.067),ring(0,.204,.007,.397,.942,.045)])
   loft(base,[ring(0,.194,0,.402,.903,.058),ring(0,.231,.009,.518,.984,.057),ring(0,.317,-.073,.388,.771,.026)])
   panel(hi,0,.319,-.072,.394,.014,.768,.022)
   for(let q of signs){
    for(let z of [-.343,-.143,.136,.339])tire(q,.218,z,.096,.087)
    panel(base,q*.23,.219,-.005,.096,.021,.898,.02)
    for(let j=0;j<6;j++){
     const z=-.376+.131*j
     box(j%2?base:shade,q*.243,.255,z,.026,.061,.125,0,0,q*.537)
     rivet(q*.253,.259,z+.044,q)
    }
    // Split forward windscreen with tilted hatches.
    panel(shade,q*.095,.325,.251,.153,.042,.121,.015)
    box(ink,q*.095,.331,.312,.142,.039,.016,.45)
    box(glass,q*.095,.331,.319,.118,.024,.012,.45)
    box(hi,q*.095,.356,.286,.154,.009,.068,-.26)
    box(mark,q*.142,.28,.399,.041,.006,.145,.424)
    lamp(q*.203,.264,.446)
    lug(q*.121,.193,.462)
    box(iron,q*.089,.234,-.472,.164,.168,.019)
    box(base,q*.089,.236,-.483,.155,.158,.011)
    box(black,q*.089,.268,-.491,.082,.022,.009)
    box(steel,q*.026,.229,-.494,.014,.041,.015)
    tiles(q*.077,.327,-.37,.133,.121)
    if(!low)crate(q,q*.203,.304,-.291,.088,.072,.197)
    hose(rope12,[[q*.177,.316,.064],[q*.216,.306,.104],[q*.221,.301,.244],[q*.218,.282,.338],[q*.195,.288,.347]],.01)
    rail(q*.161,.324,-.386,.112)
   }
   panel(iron,0,.202,.47,.269,.052,.079)
   axis(steel,0,.207,.501,.171,.029)
   for(let j=-5;j<=5;j++)axis(iron,j*.014,.207,.501,.007,.033)
   panel(shade,0,.337,.075,.201,.038,.099)
   for(let q of signs){
    box(shade,q*.26,.263,-.051,.036,.079,.122)
    stencil(q,q*.278,.263,-.051,4)
    box(iron,q*.164,.245,-.492,.033,.039,.015)
    box(0xc54e34,q*.164,.246,-.502,.026,.03,.011)
    if(!low){
     line(steel,[[q*.234,.27,.355],[q*.246,.273,.44],[q*.219,.293,.47],[q*.183,.291,.473],[q*.17,.246,.437]],.006)
     line(iron,[[q*.19,.163,-.45],[q*.19,.148,-.49],[q*.149,.148,-.508],[q*.143,.16,-.453]],.009)
    }
   }
  }else if(field){
   // Low cast hull with raised crew hatch, external fuel drums and log.
   loft(base,[ring(0,.064,-.01,.305,.799,.036),ring(0,.174,.013,.433,.965,.053),ring(0,.249,-.036,.396,.832,.027)])
   panel(base,0,.247,-.038,.421,.018,.838,.033)
   for(let q of signs){
    panel(base,q*.228,.218,.002,.131,.023,.946,.015)
    box(base,q*.23,.197,.464,.128,.018,.109,.659)
    box(mark,q*.23,.197,.465,.032,.019,.109,.659)
    tube(shade,q*.245,.278,-.306,.094,.288)
    tube(base,q*.245,.278,-.303,.09,.296)
    for(let z of [-.417,-.203]){
     tube(steel,q*.245,.278,z,.099,.014)
     box(iron,q*.245,.239,z,.112,.02,.014)
    }
    disk(iron,q*.245,.326,-.263,.022,.013,.022)
    for(let z of [-.072,.081,.229]){
     panel(shade,q*.246,.256,z,.088,.051,.136,.008)
     panel(base,q*.246,.282,z,.093,.01,.139,.008)
     rivet(q*.292,.262,z,q)
    }
    box(iron,q*.208,.229,-.475,.072,.045,.061)
    tube(ink,q*.208,.247,-.488,.038,.073)
    tiles(q*.094,.254,-.339,.163,.181,10)
    lug(q*.134,.163,.48)
    box(iron,q*.161,.236,.36,.034,.032,.046)
    lamp(q*.161,.252,.362)
    if(!low)line(iron,[[q*.192,.23,.336],[q*.189,.284,.367],[q*.133,.283,.367],[q*.131,.23,.337]],.007)
    for(let j of [.041,.151,.243])rivet(q*.235,.291,j,0)
    box(iron,q*.155,.225,-.459,.042,.032,.017)
    box(0xb33722,q*.155,.226,-.471,.03,.019,.011)
    for(let n=0;n<5;n++)box(rail12,q*(.021+n*.026),.22,.427,.023,.018,.104,.569)
   }
   axis(0x684529,0,.16,-.482,.547,.062)
   for(let q of signs)axis(steel,q*.175,.16,-.482,.022,.066)
   panel(hi,-.071,.262,.306,.133,.029,.102)
   box(ink,-.071,.273,.356,.095,.019,.014)
   hose(rope12,[[-.17,.191,.47],[-.113,.167,.5],[.109,.171,.498],[.168,.19,.467]],.009)
  }else if(heavy){
   // Wide slab-sided breaching tank. Paired deck fans, towing bar, stepped armour cassettes.
   loft(base,[ring(0,.068,-.006,.358,.794,.02),ring(0,.18,0,.434,.976,.047),ring(0,.305,-.055,.54,.825,.037)])
   panel(hi,0,.296,-.041,.564,.032,.861,.02)
   for(let q of signs){
    panel(shade,q*.256,.231,0,.159,.073,.922,.021)
    for(let j=0;j<7;j++){
     const z=-.398+j*.13
     box(iron,q*.32,.186,z,.034,.163,.123)
     box(j%2?base:shade,q*.34,.186,z,.023,.155,.117,0,0,q*.046)
     box(hi,q*.319,.262,z,.089,.012,.119)
     for(let t of signs){
      rivet(q*.352,.236,z+t*.039,q,.01)
      rivet(q*.356,.129,z+t*.039,q,.009)
     }
    }
    for(let j=0;j<3;j++)box(j===1?mark:base,q*.27,.244-j*.028,.425+j*.028,.146,.022,.044,.754)
    disk(black,q*.153,.314,-.381,.142,.012,.142)
    for(let j=-4;j<=4;j++)box(steel,q*.153+j*.013,.32,-.381,.006,.012,.124-abs(j)*.012)
    box(mark,q*.172,.254,.415,.033,.011,.115,.739)
    tiles(q*.164,.311,.219,.167,.139,8)
    lamp(q*.249,.295,.364);lug(q*.168,.157,.492)
    for(let j=0;j<2;j++){
     let x=q*(.115+j*.081)
     tube(iron,x,.226,-.464,.069,.094);tube(steel,x,.226,-.504,.063,.023);tube(black,x,.226,-.517,.049,.006)
    }
    rail(q*.245,.31,.211,.173)
    s(iron,[q*.183,.187,.454],[q*.171,.112,.509],.034)
    s(steel,[q*.171,.112,.509],[q*.172,.093,.527],.023)
   }
   box(iron,0,.101,.521,.561,.105,.028,-.239)
   box(steel,0,.061,.541,.585,.014,.025)
   for(let j=-6;j<=6;j++)box(j%4===0?mark:base,j*.042,.104,.537,.039,.083,.015,-.242)
   panel(base,0,.319,.204,.119,.058,.13,.018);box(ink,0,.333,.267,.092,.022,.01)
   box(iron,0,.21,-.48,.113,.092,.039)
   for(let q of signs){
    panel(shade,q*.254,.279,-.389,.077,.055,.128,.013)
    box(black,q*.257,.278,-.457,.052,.026,.012)
    box(0xc25333,q*.257,.278,-.465,.043,.018,.006)
    lug(q*.148,.152,-.494)
    if(!low)hose(rope12,[[q*.183,.212,.445],[q*.154,.208,.46],[q*.049,.169,.493],[0,.174,.493]],.009)
   }
  }
 })
}
function turret17(key,lod){
 const low=lod===2,[, ,top,z0]=mount17[key],med=key==='medical',apc=key==='carrier',field=key==='ranger',r=med?.087:apc?.115:field?.18:.215
 return build11('cupola17-'+lod,key,low,o=>{
  const {base,hi,shade,mark,black,iron,steel,edge,bronze,p,s,line,box,disk,ring,loft,panel,axis,tube,strip,louver,rail,stencil}=o
  const {rivet,hose,crate}=yardTools12(o,lod)
  disk(iron,0,-.009,0,r*1.82,.028,r*1.82)
  disk(steel,0,.003,0,r*1.72,.013,r*1.72)
  if(med){
   panel(shade,0,.033,.019,.184,.056,.228)
   box(mark,0,.055,.017,.19,.009,.157)
  }else if(apc){
   loft(base,[ring(0,0,0,.187,.252,.043),ring(0,.038,.005,.23,.31,.052),ring(0,top,-.011,.17,.208,.029)])
   for(let q of [-1,1]){
    box(mark,q*.106,.052,.01,.012,.038,.095,0,0,q*.386)
    for(let j=-1;j<=1;j++)p('rim',iron,q*.121,.076,-.076+j*.03,.022,.072,.022,.29,0,-q*.75)
   }
  }else if(field){
   p('oval',base,0,.058,-.01,.375,.166,.403)
   disk(hi,0,.125,-.033,.186,.013,.173)
   for(let q of [-1,1]){
    panel(shade,q*.142,.062,-.048,.013,.068,.168)
    for(let j=-1;j<=1;j++)box(mark,q*.189,.058,j*.026,.007,.049,.011,.3)
    if(!low)crate(q,q*.091,.058,-.188,.123,.077,.089)
    line(steel,[[q*.14,.093,-.096],[q*.202,.087,-.092],[q*.203,.083,.084],[q*.141,.082,.107]],.007)
   }
   tube(iron,.085,.069,.166,.055,.057);tube(steel,.085,.069,.194,.053,.007);tube(0xebbf73,.085,.069,.198,.044,.007,true)
   for(let j of [-1,0,1])box(iron,.085+.011*j,.069,.202,.002,.041,.003)
   for(let q of [-1,1])for(let j=0;j<3;j++){
    const a=(j+.57)*.41;disk(iron,q*.102*cos(a),.122,-.028-.102*sin(a),.018,.012,.018)
   }
  }else{
   loft(base,[ring(0,0,0,.357,.428,.061),ring(0,.048,.016,.425,.476,.068),ring(0,top,-.014,.382,.389,.049)])
   for(let q of [-1,1]){
    panel(shade,q*.122,.091,-.219,.133,.132,.129,.018)
    louver(q*.118,.16,-.218,.114,.096,6)
    for(let j=0;j<5;j++){
     const z=.127-.058*j
     box(j===3?mark:base,q*.209,.101,z,.031,.12,.054,0,0,q*.196)
     rivet(q*.22,.129,z,q,.009)
    }
    for(let j=0;j<3;j++){
     const x=q*(.084+j*.04)
     tube(iron,x,.087,.226,.036,.086)
     tube(black,x,.087,.27,.028,.005)
    }
    rail(q*.18,top-.017,-.082,.119)
    if(!low){
     for(let j=0;j<3;j++)box(iron,q*.122,.061+j*.027,-.283,.102,.014,.013)
     for(let j of [-1,1])rivet(q*.122+j*.041,.143,-.285,-2)
     line(steel,[[q*.176,.068,-.244],[q*.197,.085,-.293],[q*.195,.168,-.292],[q*.156,.172,-.234]],.008)
     box(black,q*.097,.167,.073,.081,.026,.082)
     box(hi,q*.097,.181,.073,.087,.009,.085)
     box(0x678788,q*.097,.17,.116,.058,.012,.006)
    }
   }
   panel(hi,0,.117,-.204,.099,.056,.14,.016)
   for(let x of [-.036,.036])tube(steel,x,.077,.194,.023,.165)
  }
  const y=med?.059:field?.067:apc?.057:.086
  tube(iron,0,y,z0-.044,.116,.107)
  tube(shade,0,y,z0,.09,.053)
  tube(steel,0,y,z0+.023,.069,.016)
  tube(black,0,y,z0+.031,.056,.008)
  if(!med){
   const x=apc?.018:-.042
   disk(iron,x,top,-.038,.104,.019,.104);disk(hi,x,top+.009,-.038,.093,.012,.093)
   box(base,x,top+.018,-.035,.046,.013,.058)
   box(black,x,top+.024,-.004,.042,.009,.011)
   if(!low)for(let j=0;j<10;j++)rivet(x+.039*sin(j*PI/5),top+.016,-.038+.039*cos(j*PI/5),0,.005)
   if(!apc){
    panel(iron,.068,top+.004,.026,.052,.027,.061)
    box(0xf1c66c,.068,top+.011,.058,.043,.014,.004)
    disk(steel,.052,top+.017,-.093,.024,.032,.024)
    line(black,[[.052,top+.017,-.093],[.052,top+.17,-.113]],.0033)
   }
  }
 })
}

function vehicle9(u,low=false,combat=false){
 const key=chassis9(u),small=key==='standard',heavy=key==='heavy',jeep=['jeep','loan'].includes(key)
 const lod=low?2:combat?1:0
 const cfg=mount17[key],hull=cfg?shell17(key,lod):jeep?trail11(key,low):deck12(key,lod),pivot=cfg?turret17(key,lod):jeep?new T.Group():turret12(key,lod)
 if(!jeep&&key!=='medical'&&key!=='carrier')hull.add(track12(key,lod))
 pivot.position.set(0,cfg?cfg[0]:jeep?.614:small?.355:heavy?.304:.273,cfg?cfg[1]:jeep?-.042:.018)
 pivot.name='pivot9';hull.add(pivot)
 const top=cfg?cfg[2]:jeep?0:small?.129:heavy?.133:.102
 for(let j=0;j<3;j++){
  let k=u.kit[j];if(!k||k==='empty')continue
  const gun=j?barrel9(k,low):cannon12(k,low,key)
  const x=(j===1?-1:j===2?1:0)*(cfg?cfg[4]:jeep?.114:small?.117:heavy?.157:.134)
  gun.position.set(x,j?top+(j===1?.043:.041):cfg?(key==="medical"?.059:key==="ranger"?.067:key==="carrier"?.057:.086):jeep?.066:small?.064:.056,j?(j===1?.003:-.054):cfg?cfg[3]:jeep?.087:small?.183:.241)
  gun.userData.restZ=gun.position.z;gun.name='gun'+j
  if(j)gun.scale.set(j===1?.49:.53,j===1?.51:.48,j===1?.658:.515)
  else if(jeep)gun.scale.set(.79,.79,.719)
  else gun.scale.z=cfg?cfg[5]:small?.68:heavy?.76:.674
  if(jeep||j)pivot.add(build11('saddle'+j,key,low,({disk,iron,steel,panel,shade})=>{
   const z=j===2?-.054:0
   disk(iron,x,top+.006,z,.049,.049,.049);disk(steel,x,top+.025,z,.032,.02,.032)
   if(!j)panel(shade,x,top+.04,z,.089,.079,.218)
  }))
  pivot.add(gun)
 }
 hull.traverse(o=>{if(o.isMesh&&!o.material.isMeshBasicMaterial){o.castShadow=!low;o.receiveShadow=true}})
 Object.assign(hull.userData,{key,width12:cfg?cfg[6]:jeep?.822:small?.627:heavy?.675:.614,height12:cfg?cfg[7]:jeep?.726:small?.556:heavy?.542:.488})
 return hull
}
// Mild perspective for the inspection camera. Reframe the model, retaining a physical ground plane.
function lens12(c,o,a,b,aspect,zoom){
 const look=new V(0,.237,.025),dist=3.07
 c.position.set(sin(a)*cos(b),sin(b),cos(a)*cos(b)).multiplyScalar(dist).add(look)
 c.lookAt(look);c.updateMatrixWorld(true);o.updateMatrixWorld(true)
 let l=100,r=-100,t=-100,d=100
 const mat=new T.Matrix4()
 o.traverse(g=>{
  if(!g.isMesh)return
  const e=mat.multiplyMatrices(c.matrixWorldInverse,g.matrixWorld).elements
  const p=g.geometry.attributes.position.data.array
  for(let i=0;i<p.length;i+=9){
   const x=p[i],y=p[i+1],z=p[i+2],k=-1/(x*e[2]+y*e[6]+z*e[10]+e[14])
   const u=(x*e[0]+y*e[4]+z*e[8]+e[12])*k,v=(x*e[1]+y*e[5]+z*e[9]+e[13])*k
   if(u<l)l=u;if(u>r)r=u;if(v<d)d=v;if(v>t)t=v
  }
 })
 const h=max((r-l)/aspect,t-d)*.585/zoom
 c.aspect=aspect;c.fov=Math.atan(h)*360/PI;c.updateProjectionMatrix()
 c.projectionMatrix.elements[8]=(r+l)/2/h/aspect
 c.projectionMatrix.elements[9]=(t+d)/2/h+(b<.5?.018:0)
 c.projectionMatrixInverse.copy(c.projectionMatrix).invert()
}
