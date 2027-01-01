// Geometry catalog. Batches of machined parts share a single vertex-colour material.
const armory9={},cache9=new Map(),metal9=new T.MeshStandardMaterial({vertexColors:true,metalness:.28,roughness:.64}),light9=new T.MeshBasicMaterial({vertexColors:true})
metal9.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 milled;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n milled=position;')
 shader.fragmentShader='varying vec3 milled;\n'+shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  vec3 co=floor(milled*235.0);
  float grit=fract(sin(dot(co,vec3(2.142,52.22,37.27)))*4237.83);
  float wear=step(.957,grit)*smoothstep(.2,.6,abs(sin(milled.z*81.0)));
  diffuseColor.rgb=mix(diffuseColor.rgb*(.82+.22*grit),vec3(.55,.41,.24),.28*wear);
  diffuseColor.rgb*=.8+.2*smoothstep(.1,.48,milled.y);
 `)
}
const unit9=new T.BoxGeometry(1,1,1).toNonIndexed(),rod9=new T.CylinderGeometry(.5,.5,1,12).toNonIndexed()
const dark9=0x18232b,rust9=0xbd5e32,brass9=0xffac40,steel9=0x718086,glow9=0x64fff1
function mill9(key,build){
 if(cache9.has(key))return cache9.get(key).clone()
 const g=new T.Group(),sets=[[],[]],v=new V(),r=new T.Euler()
 function part(color,w,h,d,x,y,z,axis='',lit=false,tilt=0){
  const src=(axis?rod9:unit9).attributes.position,arr=sets[+lit],c=new T.Color(color)
  r.set(axis==='z'?PI/2:tilt,0,axis==='x'?PI/2:0)
  for(let i=0;i<src.count;i++){
   v.fromBufferAttribute(src,i)
   if(axis)v.applyEuler(r)
   v.set(v.x*w,v.y*h,v.z*d);if(!axis&&tilt)v.applyEuler(r)
   arr.push(v.x+x,v.y+y,v.z+z,c.r,c.g,c.b)
  }
 }
 build(part)
 sets.forEach((arr,i)=>{
  if(!arr.length)return
  const geo=new T.BufferGeometry(),buf=new T.InterleavedBuffer(new Float32Array(arr),6)
  geo.setAttribute('position',new T.InterleavedBufferAttribute(buf,3,0))
  geo.setAttribute('color',new T.InterleavedBufferAttribute(buf,3,3))
  geo.computeVertexNormals();g.add(new T.Mesh(geo,i?light9:metal9))
 })
 cache9.set(key,g);return g.clone()
}
function profile9(k){
 if(armory9[k])return armory9[k]
 const v=goods[k]||{},id=Object.keys(goods).indexOf(k)+1,tank=v.type==='tank'
 let kind=({flamethrower:'fire',tesla:'arc',laser:'beam',laser_gun:'beam',omega:'beam',sonar:'wave',mg:'burst',smg:'burst',rpg:'rocket',shell:'rocket',cannon:'shell',pump:'spread'})[v.action]||'slug'
 if(/刀|斧|鞭/.test(k))kind='blade'
 if(/火焰|飞龙/.test(k))kind='fire'
 if(/弩|弹弓|回旋/.test(k))kind='bow'
 const tint=({beam:0x6effff,fire:0xff692c,arc:0x8bafff,blade:0xaaffea,wave:0xde8aff,rocket:0xff9841,spread:0xffe78e,burst:0xffbf52,bow:0xc4eea8})[kind]||0xffcf82
 return armory9[k]={id,kind,tint,tank,paint:[0xe19649,0x567d82,0xa44e3d,0x809067,0x637299,0xc2b197][id%6],length:tank?(v.slot===0?.51+min(.33,(parseInt(k)||170)*.0016):.27+.022*(id%7)):.19+.018*(id%8),pulse:1+id%4,bores:kind==='burst'?2+id%3:kind==='rocket'?2+id%2:1}
}
function barrel9(k,low=false){
 if(!k||k==='empty')return new T.Group()
 return goods[k]?.type==='tank'?weapon11(k,low):gear13(k,low)
}
