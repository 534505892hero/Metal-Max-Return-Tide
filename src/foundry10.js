// Preview art. Local +Z is forward. Merge the static parts of each moving group once.
const foundry10=(()=>{
 const prototypes=new Map(),templates=new Map()
 const surface=new T.MeshStandardMaterial({vertexColors:true,roughness:.69,metalness:.19})
 surface.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 patina;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npatina=position;')
  s.fragmentShader='varying vec3 patina;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 cell=floor(patina*196.);
   float dust=fract(sin(dot(cell,vec3(17.22,42.17,68.552)))*316.73);
   float scuff=fract(sin(dot(floor(patina*vec3(83.,161.,48.)),vec3(27.1,11.7,64.8)))*1850.);
   diffuseColor.rgb*=.83+.2*dust+.12*scuff;
   diffuseColor.rgb=mix(diffuseColor.rgb, vec3(.39,.32,.235),.31*step(.958,scuff)*step(.61,dust));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.246,.16),smoothstep(.974,1.,dust)*.19);
  `)
 }
 const flash=new T.MeshBasicMaterial({vertexColors:true})
 surface.userData.forge11=flash.userData.forge11=true
 function mesh(id,make){
  if(prototypes.has(id))return prototypes.get(id).clone()
  const cuts=id.startsWith('11/')&&!id.endsWith('/L')?[]:null
  const root=new T.Group(),out=[[],[]],indexes=[[],[]],q=new T.Quaternion(),v=new V(),normal=new V(),up=new V(0,1,0)
  function part(type,c,x,y,z,w,h,d,a=0,b=0,r=0,lit=false){
   if(typeof type==="string"&&!templates.has(type))templates.set(type,({
    nut:()=>new T.CylinderGeometry(.41,.5,1,6),pin:()=>new T.CylinderGeometry(.5,.5,1,6),slab:()=>new T.BoxGeometry(),oval:()=>new T.SphereGeometry(.5,14,10),
    bolt:()=>new T.SphereGeometry(.5,7,5),rod:()=>new T.CylinderGeometry(.5,.5,1,12),
    rim:()=>new T.CylinderGeometry(.5,.5,1,24),cone:()=>new T.CylinderGeometry(0,.5,1,9),
    bevel:()=>new T.CylinderGeometry(.39,.5,1,12),tire:()=>new T.TorusGeometry(.4,.1,7,24),
    gem:()=>new T.CylinderGeometry(.08,.5,1,5)})[type]())
   if(!a?.isQuaternion&&['rod','rim','cone','nut','pin'].includes(type)){
    if(abs(r)===PI/2)[w,h]=[h,w]
    if(typeof a==='number'&&abs(a)>1&&abs(a)<1.7)[h,d]=[d,h]
   }
   const g=typeof type==='string'?templates.get(type):type,p=g.attributes.position,n=g.attributes.normal,t=new T.Color(c)
   if(a?.isQuaternion)q.copy(a);else q.setFromEuler(new T.Euler(a,b,r,'YXZ'))
   const array=out[+lit],idx=indexes[+lit],base=array.length/9
   for(let j=0;j<p.count;j++){
    v.fromBufferAttribute(p,j)
    if(cuts&&!lit){
     if(type==='slab'){
      const a=abs(n.getX(j))>.5,b=abs(n.getZ(j))>.5
      const u=a?v.z:v.x,U=a?d:w,t=b?v.y:a?v.y:v.z,H=b||a?h:d
      cuts.push((u+.5)*U,(.5-u)*U,(t+.5)*H,(.5-t)*H)
     }else if(['rod','rim','pin','nut'].includes(type)&&abs(n.getY(j))<.5)cuts.push((v.y+.5)*h,(.5-v.y)*h,1,1)
     else cuts.push(1,1,1,1)
    }
    v.set(v.x*w,v.y*h,v.z*d).applyQuaternion(q)
    normal.fromBufferAttribute(n,j);normal.set(normal.x/w,normal.y/h,normal.z/d).normalize().applyQuaternion(q)
    const l=.79+.21*clamp((v.y+y)*3.8,0,1)
    array.push(x+v.x,y+v.y,z+v.z,normal.x,normal.y,normal.z,t.r*l,t.g*l,t.b*l)
   }
   for(let k=0;k<g.index.count;k++)idx.push(g.index.array[k]+base)
  }
  function shaft(c,A,B,d,type='rod',lit=false){
   const dir=new V(...B).sub(new V(...A)),len=dir.length()
   part(type,c,(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2,d,len,d,new T.Quaternion().setFromUnitVectors(up,dir.normalize()),0,0,lit)
  }
  function path(c,nodes,d){
   for(let i=1;i<nodes.length;i++)shaft(c,nodes[i-1],nodes[i],Array.isArray(d)?d[i-1]:d)
  }
  // Convex cross-sections. Bake ambient occlusion into the lower vertices.
  function loft(c,rings){
   const center=new V()
   let n=0
   for(const ring of rings)for(const v of ring){center.add(new V(...v));n++}
   center.divideScalar(n)
   function face(points,col,g){
    const a=new V(...points[0]),b=new V(...points[1]),d=new V(...points[2])
    const normal=b.sub(a).cross(d.sub(a)).normalize(),reverse=normal.dot(a.sub(center))<0
    if(reverse)normal.negate()
    const start=out[0].length/9,t=new T.Color(col)
    points.forEach(([x,y,z],i)=>{
     if(cuts){
      for(let j=0;j<4;j++){
       const u=points[j],w=points[(j+1)%points.length]
       if(points.length>4){cuts.push(1);continue}
       const r=new V(...w).sub(new V(...u)).normalize()
       cuts.push(r.cross(new V(x-u[0],y-u[1],z-u[2])).length())
      }
     }
     const l=(g&&i<2?.76:1)*(.91+.09*normal.y)
     out[0].push(x,y,z,normal.x,normal.y,normal.z,t.r*l,t.g*l,t.b*l)
     if(i>1)indexes[0].push(start,start+i-(reverse?0:1),start+i-(reverse?1:0))
    })
   }
   face(rings[0],c,false)
   for(let j=1;j<rings.length;j++){
    const a=rings[j-1],b=rings[j]
    a.forEach((u,i)=>{const k=(i+1)%a.length;face([u,a[k],b[k],b[i]],b.color??c,j===1)})
   }
   face(rings[rings.length-1],c,false)
  }
  make(part,shaft,path,loft)
  for(let j=0;j<2;j++){
   if(!out[j].length)continue
   const geo=new T.BufferGeometry(),arr=new T.InterleavedBuffer(new Float32Array(out[j]),9)
   for(const [i,n] of ['position','normal','color'].entries())geo.setAttribute(n,new T.InterleavedBufferAttribute(arr,3,i*3))
   geo.setIndex(indexes[j]);geo.computeBoundingSphere()
   geo.userData.batch=id
   const isVehicle=/^11\/(fauna|fort|running|carriage|deck|cupola|cannon|rally|trim|gun|saddle)/.test(id)
   if(isVehicle&&!j){
    if(cuts){
     if(cuts.length!==arr.count*4)throw Error('rim data '+id)
     geo.setAttribute('edgeDist',new T.Float32BufferAttribute(cuts,4))
    }
    finish12(geo,id)
   }
   root.add(new T.Mesh(geo,j?flash:isVehicle?surface12(id.endsWith('/L'),/fauna|fort|cupola|gun|cannon|saddle/.test(id)):surface))
  }
  prototypes.set(id,root);return root.clone()
 }
 return mesh
})()
function ant10(key='ant'){
 const [c,d,m,h,ice]=({
  ant:[0x823527,0x351e1a,0x634137,0xab6846,0x51caff],
  mm_26:[0x52653c,0x27362b,0x45534a,0x9eae44,0xb8ff42],
  mm_2c:[0xbe7324,0x4e3922,0x7a5629,0xf4cc67,0xffab36],
  mm_47:[0x464f5a,0x182028,0x2b3544,0xa74429,0xff5423]})[key]
 return foundry10('worker'+key,(p,s,line)=>{
  for(let q of [-1,1]){
   if(key==='mm_26')p('oval',0x9dbb31,q*.193,.58,-.604,.19,.257,.238)
   if(key==='mm_2c')s(h,[q*.144,.561,.415],[q*.197,.821,.61],.133,'cone')
   if(key==='mm_47'){
    p('bevel',m,0,.586,.368,.574,.133,.526)
    s(m,[q*.188,.503,.234],[q*.199,.547,.732],.089)
    s(h,[q*.188,.54,.599],[q*.199,.547,.69],.102)
   }
  }
  p('oval',c,0,.402,.369,.498,.441,.455)
  p('oval',0x623025,0,.374,-.015,.387,.403,.514)
  p('oval',d,0,.37,-.298,.142,.141,.263)
  p('oval',0x482622,0,.434,-.553,.527,.501,.641)
  for(let k of [-1,1]){
   p('oval',0x1b1719,k*.187,.46,.487,.138,.166,.115)
   p('bolt',0xfcc37e,k*.206,.496,.527,.038,.039,.039)
   line(c,[[k*.102,.559,.461],[k*.168,.747,.607],[k*.291,.798,.771],[k*.342,.743,.843]],[.033,.021,.012])
   line(d,[[k*.117,.305,.523],[k*.211,.26,.684],[k*.138,.276,.807]],[.084,.053])
   s(iron10,[k*.139,.277,.795],[k*.023,.318,.856],.062,'cone')
   for(let j=0;j<3;j++){
    const z=.143-.151*j,x=k*(j===1?.548:.449),u=.34-.378*j
    let start=[k*.1,.327,z],mid=[k*.252,.302,z*1.36],knee=[x*.81,.57-j*.034,u],foot=[x*1.25,.033,u*1.49]
    s(m,start,mid,.087);s(c,mid,knee,.071,'bevel')
    p('bolt',h,...knee,.076,.082,.072)
    s(k===1&&j===1?0xbe8c43:d,knee,foot,.053,'bevel')
    s(d,foot,[foot[0]+.049*k,0,foot[2]+.067],.041,'cone')
   }
   for(let i=0;i<3;i++)s(ice,[.104*k,.443,-.448-.085*i],[k*(.164-.023*i),.77+.05*i,-.466-.117*i],.099,'gem',true)
   line(0x379ec4,[[.211*k,.532,-.402],[.26*k,.473,-.58],[.2*k,.485,-.747]],.021)
  }
  for(const z of [-.468,-.622])p('tire',m,0,.434,z,.527,.498,.128)
 })
}
const iron10=0x8d8280
function diver10(big){
 const scale=big?0x315973:0x576438,skin=big?0x538aa0:0x9c9953,vest=big?0xb24f22:0x605739,
 suit=0x252a33,brass=0xbf8954,fin=0xac372d,steel=0x53565c
 return foundry10(big?'piranha':'escort',(p,s,line)=>{
  p('oval',suit,0,1.139,-.102,.76,.557,.51)
  p('oval',vest,0,1.533,-.067,.968,.915,.566,.133)
  p('oval',suit,0,1.511,.184,.366,.653,.119)
  p('rod',0x644532,0,1.252,0,.862,.131,.586)
  p('slab',brass,0,1.246,.299,.17,.1,.042)
  for(let side of [-1,1]){
   p('slab',0x815338,side*.304,1.501,.171,.172,.276,.129,0,side*.35)
   for(let j=0;j<3;j++)p('rod',0xd39d54,side*(.218+j*.059),1.48,.258,.048,.164,.061)
  }
  p('oval',scale,0,2.046,.238,big?.952:1.019,big?.772:.55,.91)
  p('oval',skin,0,1.949,.462,.803,.415,.614)
  p('oval',suit,0,1.981,.628,.671,big?.247:.067,.326)
  if(big){
   for(let i=-4;i<=4;i++)for(let k of [-1,1]){
    let x=i*.065,y=1.984+k*(.108-.004*i*i)
    s(0xf1dfb3,[x,y,.763-.0028*i*i],[x,y-k*.084,.8-.003*i*i],.068,'cone')
   }
   for(let i=0;i<6;i++)s(fin,[0,2.31,.397-i*.093],[0,2.753-i*.038,.246-i*.096],.145,'gem')
   for(let k of [-1,1]){
    for(let i=0;i<3;i++){
     s(0x1352a5,[k*.312,2.075-i*.076,.447],[k*.489,2.162-i*.069,.349],.089,'gem')
     s(0x63e7ff,[k*.337,2.094-i*.079,.469],[k*.496,2.142-i*.069,.369],.036,'gem',true)
    }
    s(0x593f2d,[k*.176,2.393,.49],[k*.479,2.201,.081],.065)
   }
   p('rod',brass,0,2.366,.484,.335,.335,.096,1.04)
   p('rod',0x18394c,0,2.394,.534,.275,.275,.068,1.04)
  }
  for(let k of [-1,1]){
   p('oval',brass,k*.28,2.144,.536,.255,.251,.197)
   p('oval',big?0xff9227:0x225065,k*.28,2.145,.582,.221,.204,.174)
   p('oval',0x102531,k*.251,2.147,.642,.109,.157,.081)
   p('bolt',0xf6f5ea,k*.229,2.189,.692,.04,.039,.028,0,0,0,true)
   if(big){
    p('oval',scale,k*.229,2.244,.581,.471,.132,.211,0,0,k*.32)
    for(let i=0;i<3;i++){
     s(fin,[k*.298,2.098-i*.085,.204],[k*.648,2.346-i*.167,.011],.155,'gem')
     p('bolt',0x37bcff,k*.403,2.048-i*.06,.414,.091,.039,.131,0,0,.2,true)
    }
   }
   p('rod',k===1?0x9c4429:0x818481,k*.278,1.826,-.437,.31,1.008,.31,-.17)
   for(let y of [1.56,2.11])p('rod',suit,k*.278,y,-.437-.17*(y-1.83),.325,.084,.325,-.17)
   p('oval',brass,k*.278,2.31,-.522,.29,.189,.274)
   line(suit,[[k*.278,2.36,-.51],[k*.562,2.406,-.157],[k*.646,2.053,.136],[k*.479,1.898,.381],[k*.386,1.947,.456]],.079)
   const knee=[k*.593,.773,.321],foot=[k*.663,.145,-.002]
   s(suit,[k*.166,1.139,-.076],knee,.413,'bevel');p('oval',steel,...knee,.329,.315,.317)
   s(scale,knee,foot,.24,'bevel')
   p('oval',skin,k*.718,.093,.199,.398,.176,.603)
   for(let j=0;j<3;j++)p('oval',brass,k*.647,.277+j*.053,.055,.262,.039,.244)
   p('slab',0x583c30,k*.333,1.195,.153,.163,.229,.146,0,k*.36)
   p('bolt',brass,k*.344,1.201,.232,.054,.054,.04)
   p('oval',suit,k*.633,1.605,.049,.349,.167,.338,0,0,k*.643)
   s(0x4e2b25,[k*.39,1.792,.227],[k*.193,1.248,.243],.066)
   for(let i=-1;i<=1;i++)s(scale,[k*.708,.107,.249],[k*.793+.188*i,.035,.611-.051*abs(i)],.117,'cone')
   const elbow=[k*.799,1.409,.103],hand=[k*.867,1.048,.546]
   p('oval',scale,k*.455,1.731,.021,.428,.402,.402)
   s(suit,[k*.421,1.739,.056],elbow,.295,'bevel')
   s(scale,elbow,hand,.234,'bevel');p('oval',skin,...hand,.243,.248,.273)
   if(k===-1||!big){
    let a=[k*.749,1.389,.074],z=[k*1.123,.786,1.054]
    s(vest,a,z,.162)
    for(let j=0;j<3;j++){
     const n=.696+j*.109
     s(0x473637,a.map((t,i)=>t+(z[i]-t)*n),a.map((t,i)=>t+(z[i]-t)*(n+.032)),.201)
    }
    s(steel,z,[k*1.246,.63,1.366],.087)
    s(iron10,[k*1.246,.63,1.366],[k*1.372,.497,1.631],.162,'cone')
   }else{
    s(brass,hand,[1.021,.925,.617],.092)
    s(iron10,[1.021,.925,.617],[1.45,.829,.816],.159,'cone')
   }
  }
 })
}
function battery10(i){
 return foundry10('11/fort'+i,(p,s,line)=>{
  const a=0x4b535a,b=0x272e35,c=0x8b7760,r=0x975332
  p('bevel',0x80796b,0,.55,0,5.9,1.1,5.9)
  p('rim',b,0,1.164,0,4.87,.212,4.87)
  p('rim',r,0,1.34,0,4.5,.162,4.5)
  for(let j=0;j<24;j++){
   const x=2.39*sin(j*PI/12),z=2.39*cos(j*PI/12)
   p('rod',b,x,1.28,z,.045,.459,.045)
   s(c,[x,1.48,z],[2.39*sin((j+1)*PI/12),1.48,2.39*cos((j+1)*PI/12)],.043)
  }
  for(let k of [-1,1]){
   // Armoured trunnions, inspection walkway and rangefinder.
   for(let j=0;j<3;j++){
    p('slab',j===1?0x535f69:a,k*1.547,2.31+j*.541,1.244,.78,.497,.192,-.14)
    for(let q of [-1,1])p('rod',c,k*1.547+q*.255,2.31+j*.541,1.351,.08,.08,.072,PI/2)
   }
   p('slab',b,k*1.215,3.93,-.71,.68,.454,1.18)
   for(let j=0;j<5;j++)p('slab',c,k*1.215,4.18,-1.093+j*.196,.536,.053,.074)
   p('slab',0xffac36,k*1.215,3.969,-.105,.43,.084,.069,0,0,0,true)
   if(!i){
    s(b,[k*1.19,3.88,-1.435],[k*1.19,4.711,-1.435],.079)
    p('bolt',0xe73716,k*1.19,4.719,-1.435,.124,.134,.124,0,0,0,true)
    for(let j=0;j<6;j++)p('slab',j%2?c:b,k*.604,2.916,2.795+j*.247,.122,.224,.083)
   }
  }
  p('slab',a,0,2.51,-.19,3.39,2.21,2.98)
  p('slab',a,0,3.53,-.63,3.21,.7,2.43)
  for(let k of [-1,1]){
   p('slab',b,1.43*k,2.69,.101,.82,2.46,2.12)
   p('rod',c,1.78*k,2.63,.872,.49,1.03,1.03,0,0,PI/2)
   s(c,[1.7*k,1.521,1.37],[1.78*k,2.73,.799],.27)
   for(let n=0;n<5;n++)p('slab',n%2?0xe1a33d:b,k*1.462-.224+n*.112,1.871,1.195,.112,.361,.083,0,0,-.36)
  }
  for(let j=-3;j<=3;j++){
   p('slab',b,j*.367,1.887,1.321,.29,.56,.091)
   for(let n=0;n<4;n++)p('slab',a,j*.367,1.709+n*.11,1.371,.289,.045,.083)
  }
  for(let j=-3;j<=3;j++)p('slab',b,j*.459,.5,2.628-abs(j)*.125,.109,.949,.105,-.231)
  if(i){
   const side=i===1?-1:1
   s(b,[side*1.514,3.87,-.892],[side*1.654,5.014,-.83],.068)
   p('bolt',r,side*1.654,5.014,-.83,.191,.191,.191,0,0,0,true)
   for(let n=0;n<i;n++)p('slab',0xfac674,side*1.571+(n-.5)*.177,2.913,1.365,.114,.421,.051,0,0,-.25)
   for(let x of [-.59,.59])for(let y of [2.09,3.16]){
    p('rim',c,x,y,1.463,.95,.95,.7,PI/2)
    p('rim',b,x,y,1.821,.81,.81,.046,PI/2)
    p('cone',r,x,y,2.017,.622,.622,.47,PI/2)
   }
  }else{
   for(let [z,h,d] of [[1.8,1.7,1.9],[3.395,2.3,1.202],[4.97,1.76,.905],[5.88,.47,1.03],[6.13,.05,.787]])p('rim',z>6?0x181618:z>5?c:a,0,2.57+.106*z,z,d,d,h,1.465)
   for(let n=-1;n<=1;n++)p('slab',0x64baff,n*.48,3.78,1.243,.28,.58,.331,-.47,0,0,true)
   p('slab',b,0,3.676,.886,2.3,1.16,.626,-.47)
   for(let n=0;n<8;n++)p('rim',n%2?b:c,0,2.738+n*.014,1.342+n*.157,1.996,1.996,.065,1.465)
  }
 })
}
function bridge10(){
 return foundry10('iron causeway 16',(p,s,line)=>{
  const rust=0x844d38,iron=0x44393a,rail=0x726868
  for(let k of [-1,1]){
   for(let j=-4;j<=1;j++){
    const z=6*j,x=k*9.8
    p('slab',rust,x,.84,z,.31,1.76,.39)
    p('slab',iron,x,.25,z,.53,.5,.53)
    for(let h of [.64,1.41])p('slab',rust,x,h,z+3,.142,.141,6.2)
    if(j<=-1){
     p('slab',rust,x,4,z,.381,8,.4)
     for(let h of [1.6,4,7.53])p('slab',iron,x,h,z,.51,.38,.52)
     p('slab',rust,x,7.75,z+3,.33,.33,6.18)
     p('slab',iron,k*8.51,7.76,z,2.63,.33,.35)
     s(rust,[x,1.52,z],[x,7.7,z+6],.32)
     s(rust,[x,5.452,z],[k*6,7.73,z],.36)
    }
   }
   for(let x of [.85,8.99]){
    p('slab',iron,k*x,.001,-6,.135,.065,36)
    p('slab',rail,k*x,.037,-6,.083,.026,36)
   }
  }
  for(let i=0;i<47;i++){
   let z=11.5-.76*i
   p('slab',i%4===0?0x47494a:0x504e4f,0,-.117,z,19.62,.189,.752)
   for(let k of [-1,1]){
    p('slab',iron,1.02*k,-.014,z,.37,.04,.124)
    p('slab',rust,k*7.68,-.012,z,.16,.031,.739)
    for(let j=0;j<3;j++)p('slab',iron,k*(2.7+j*2.18),-.011,z,.054,.022,.752)
    if(i%5<3)p('slab',0xcbac73,k*6.56,-.012,z,.105,.024,.725)
    if(i%3===0)for(let x of [2.67,4.88,7.12])p('rod',rail,k*x,.001,z,.095,.024,.095)
   }
  }
 })
}
function pack10(i){
 return foundry10('fieldbag'+i,(p,s,line)=>{
  const c=[0x795132,0x976432,0x603f32][i],b=0x462b20
  p('oval',b,0,.273,-.074,.174,.207,.108)
  p('slab',c,0,.268,-.094,.143,.14,.091)
  p('oval',c,0,.297,-.121,.162,.077,.064)
  p('rod',0x887355,0,.351,-.092,.17,.051,.051,0,0,PI/2)
  for(let k of [-1,1]){
   p('slab',b,k*.043,.318,-.144,.012,.099,.018)
   p('bolt',0xc49b5a,k*.043,.281,-.154,.023,.021,.014)
   p('oval',b,k*.081,.259,-.086,.045,.093,.071)
  }
  // Equipment carried on the rig, no replacement of skinning or walk clips.
  if(i===1){
   p('slab',0x485961,0,.268,-.151,.131,.083,.039)
   for(let k of [-1,1])p('slab',0xed9b3e,k*.039,.269,-.172,.019,.068,.01)
   s(0x786953,[-.091,.187,-.132],[-.108,.376,-.13],.024)
   p('tire',0x918a73,-.107,.37,-.136,.063,.063,.063)
  }
  if(i===2){
   line(0x8a3026,[[-.092,.37,-.082],[0,.365,-.11],[.102,.352,-.079]],.045)
   for(let k=-2;k<=2;k++){
    s(0xba7940,[k*.026,.216,-.161],[k*.026,.29,-.161],.021)
    s(0x292e38,[k*.026,.240,-.161],[k*.026,.261,-.161],.022)
   }
  }
  if(i===0){
   p('oval',0x163b86,0,.389,-.026,.22,.065,.167)
   line(0x214899,[[.045,.396,-.1],[.099,.371,-.144],[.146,.291,-.202],[.134,.251,-.222]],[.056,.049,.035])
  }
 })
}
