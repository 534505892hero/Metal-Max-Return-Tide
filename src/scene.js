const gl=new T.WebGLRenderer({canvas:$('view'),antialias:true,powerPreference:'high-performance'}),cam=new T.PerspectiveCamera(MAP.camera.fov,1,.15,98)
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.shadowMap.autoUpdate=false
let seed=43
const rand=()=> (seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296,choose=a=>a[floor(rand()*a.length)],jitter=()=>rand()-.5
const txt={},geos={},mats={},lands=[],anim={},dummy=new T.Object3D()
function geometry(id){
 if(geos[id])return geos[id]
 let d=MODELS[id],g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(bytes(d.p).buffer),n=>d.bound*n/32767),3))
 g.setAttribute('normal',new T.BufferAttribute(new Int8Array(bytes(d.n).buffer),3,true))
 g.setAttribute('uv',new T.BufferAttribute(new Uint16Array(bytes(d.uv).buffer),2,true))
 g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(d.i).buffer),1));g.computeBoundingBox();g.computeBoundingSphere()
 return geos[id]=g
}
function material(id){
 if(!mats[id]){
  let rm=txt[id+'_r'],nm=txt[id+'_n']
  let m=new T.MeshStandardMaterial({map:txt[id+'_c'],metalness:rm?.45:0,roughness:rm?.94:.82})
  if(nm){m.normalMap=nm;m.normalScale.set(.66,-.66)}
  if(rm)m.roughnessMap=m.metalnessMap=rm
  mats[id]=m
 }
 return mats[id]
}
function node(parent,g,m,x,y,z){
 let o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o
}
function prop(a,id,x,z,w,ang=0,y=0,axis='x'){
 let g=geometry(id),o=node(a.scene,g,material(id),x,y,z),b=g.boundingBox
 o.scale.setScalar(w/(b.max[axis]-b.min[axis]));o.rotation.y=ang;o.name=id
 if((!id.startsWith('lado_')||a.field)&&w>1.1)a.blockers.push({o,x,z,r:Math.max(g.boundingBox.max.x,g.boundingBox.max.z)*o.scale.x,h:g.boundingBox.max.y*o.scale.x})
 return o
}
function canvas(w,h=w){let c=document.createElement('canvas');c.width=w;c.height=h;return c}
function ctex(c){let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function base(a,field){
 a.blockers=[];let scene=a.scene=new T.Scene()
 scene.background=new T.Color(field?0xcfdece:0xd9ddca)
 scene.fog=new T.FogExp2(field?0xd9d9c2:0xccc6a9,field?.019:.012)
 let sun=new T.DirectionalLight(MAP.light.sun_color,2.25)
 scene.add(new T.HemisphereLight(0xfff9fa,0xd6c6ac,1.52),sun,sun.target)
 let [x,z,d]=field?[92,232,25]:[11,7,17]
 sun.position.set(x-22,31,z+16);sun.target.position.set(x,0,z);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-d,right:d,top:d,bottom:-d,near:1,far:98})
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.018;sun.shadow.bias=-.00022
 a.field=field;a.batches={};a.shades=[];a.obstacles=[]
}
function tileMap(wild){
 // Blend tile albedo in map coordinates once, then sample the baked canvas in the renderer.
 const [x0,z0,w,h,r]=wild?[64.5,146.5,181,105,15]:[-8,-12,40,36,64]
 let c=canvas(w*r,h*r),ctx=c.getContext('2d'),data=ctx.createImageData(c.width,c.height)
 const ids=['sand','forest_floor','grass','meadow','rock','cracked_earth','dirt_path','pave','cliff_stone','road']
 const bitmaps=ids.map(id=>{let q=canvas(64),cc=q.getContext('2d');cc.drawImage(txt[id].image,0,0,64,64);return cc.getImageData(0,0,64,64).data})
 let typ=new Uint8Array((w+4)*(h+4))
 for(let j=-1;j<h+3;j++)for(let i=-1;i<w+3;i++){
  let x=floor(x0+i+.5),z=floor(z0+j+.5),t
  if(wild)t=[1,1,1,0,3,1,0,5,8,4,5,6,7][tile(x,z)]
  else{
   let k=townCell(x,z)
   t=({T:1,f:3,b:3,g:2,r:5,R:5,D:7,W:7,S:7,p:6,k:5,w:1,C:2})[k]??(k==='.'?6:3)
   if(z===12&&x>6&&x<17||x>=10&&x<=12&&z<12&&z>3||z===5&&x>=8&&x<=19)t=6
  }
  typ[i+1+(j+1)*(w+4)]=t
 }
 let a=data.data,o=0
 for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i++){
  let x=i/r,z=j/r,f=x+.04*sin(z*8)+.06*sin(x*5+z*4)+jitter()*.08,v=z+.07*sin(x*7+z)+jitter()*.08
  let b=floor(f),d=floor(v),u=clamp((f-b-.13)*1.35,0,1),l=clamp((v-d-.13)*1.35,0,1)
  u=u*u*(3-2*u);l=l*l*(3-2*l)
  let k=b+1+(d+1)*(w+4),t0=bitmaps[typ[k]],t1=bitmaps[typ[k+1]],t2=bitmaps[typ[k+w+4]],t3=bitmaps[typ[k+w+5]]
  let nx=x+.105*sin(x*2+z*2)+.05*cos(z*4.6)+jitter()*.024,nz=z+.085*sin(x*3+z*1.7)+.08*cos(x*3.4)+jitter()*.024
  let idx=((floor(nx*44)&63)+64*(floor(nz*44)&63))*4,idx2=((floor((z-x)*27)&63)+64*(floor((x+z)*27)&63))*4,m=.94+.051*sin(x*2+z*1.2)+.04*sin(z*2-x)+jitter()*.067
  for(let p=idx;p<idx+3;p++){
   let q=idx2+p-idx
   a[o++]=m*(((t0[p]*.59+t0[q]*.41)*(1-u)+(t1[p]*.59+t1[q]*.41)*u)*(1-l)+((t2[p]*.59+t2[q]*.41)*(1-u)+(t3[p]*.59+t3[q]*.41)*u)*l)
  }
  a[o++]=255
 }
 if(wild)for(let k=0;k<a.length;k+=4){
  let light=.35*a[k]+.46*a[k+1]+.19*a[k+2]
  a[k]=.65*a[k]+.35*light+5;a[k+1]=.59*a[k+1]+.39*light;a[k+2]=.63*a[k+2]+.29*light+6
 }
 if(wild)for(let j=0;j<r*32;j++)for(let i=0;i<r*80;i++){
  const x=x0+i/r,z=z0+j/r,idx=4*(j*c.width+i),t=tile(x,z)
  if(x>=144||z>=178||t<4||t===11||t===12)continue
  const factor=min(1,(144-x)*.44,(178-z)*.44),v=88+a[idx]*.54
  for(let n=0;n<3;n++)a[idx+n]=a[idx+n]*(1-factor)+(v+37*n)*factor
 }
 if(wild)for(let z=178;z<249;z++)for(let x=67;x<244;x++)if(shore9(x,z)){
  for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++){
   let idx=(round((x-x0)*r)+i+(round((z-z0)*r)+j)*c.width)*4
   let fade=.62*(1-max(0,(i*i+j*j-25)/85))
   for(let n=0;n<3;n++)a[idx+n]=a[idx+n]*(1-fade)+[42,145,162][n]*fade
  }
 }
 ctx.putImageData(data,0,0)
 if(wild)paintBanks24(ctx,x0,z0,r)
 ctx.save();ctx.scale(r,r);ctx.translate(-x0,-z0)
 if(!wild){
  for(let dir of [-1,1]){
   ctx.beginPath();ctx.moveTo(8.45+dir*.34,10.6);ctx.bezierCurveTo(8.9,14+dir*.33,14,11.9+dir*.34,15.5,12.9+dir*.34)
   ctx.quadraticCurveTo(16+dir*.37,13.45,16+dir*.37,17)
   ctx.lineWidth=.145;ctx.strokeStyle='#52331564';ctx.setLineDash([.045,.025]);ctx.stroke()
  }
  for(let i=0;i<6000;i++){let x=rand()*25,z=rand()*16;ctx.fillStyle=choose(['#73483235','#fff7c544','#65351226']);ctx.fillRect(x,z,rand()*.075,.031)}
 }else{
  ctx.strokeStyle='#4426169c';ctx.lineWidth=.267;ctx.lineCap='round';ctx.setLineDash([.11,.066])
  for(let trail of WORLD.trails)for(let off of [-.184,.184]){
   ctx.beginPath();for(let i=0;i<trail.length;i+=2){
    let a=Math.atan2(trail[i+3]-(trail[i-1]??trail[i+1]),trail[i+2]-(trail[i-2]??trail[i]))
    if(isFinite(a))ctx.lineTo(trail[i]-sin(a)*off,trail[i+1]+cos(a)*off)
   }ctx.stroke()
  }
 }
 ctx.restore()
 return {mat:new T.MeshStandardMaterial({map:ctex(c),roughness:1}),x0,z0,w,h}
}
function townCell(x,z){return x<0||x>=24||z<0||z>=15?'T':MAP.sem[x+z*24]}
function plant(a,id,x,z,h,y=0,shade=1){
 let b=a.batches[id]??=[]
 b.push([x,y,z,h,shade,rand()>.5?1:-1])
 if(h>.59)a.shades.push([x,y,z,h*.42])
}
function scatter(a){
 for(let [id,items] of Object.entries(a.batches)){
  const mat=new T.MeshLambertMaterial({map:txt[id],alphaTest:.42,side:T.DoubleSide})
  let geo=new T.PlaneGeometry(1,1);geo.translate(0,.5,0)
  let group=new T.InstancedMesh(geo,mat,items.length)
  for(let [i,[x,y,z,h,shade,side]] of items.entries()){
   dummy.position.set(x,y-.015,z);dummy.rotation.set(-.23,jitter()*.36,0)
   dummy.scale.set(side*h*txt[id].image.width/txt[id].image.height,h,1);dummy.updateMatrix()
   group.setMatrixAt(i,dummy.matrix);group.setColorAt(i,new T.Color(shade,shade,shade))
  }
  group.castShadow=id.startsWith('tree');group.receiveShadow=true;a.scene.add(group)
 }
 let shadows=new T.InstancedMesh(shadeGeo,shadeMat,a.shades.length)
 a.shades.forEach(([x,y,z,r],i)=>{dummy.position.set(x,y+.013,z);dummy.scale.set(r*2,1,r*1.44);dummy.rotation.set(0,0,0);dummy.updateMatrix();shadows.setMatrixAt(i,dummy.matrix)})
 shadows.renderOrder=1;a.scene.add(shadows)
}
const shadeGeo=new T.PlaneGeometry(1,1).rotateX(-PI/2)
let shadeMat
function buildTown(a){
 base(a,false)
 townGround(a);addTownGeometry(a)
 let water=new T.Shape()
 water.moveTo(15.7,8.25);water.bezierCurveTo(15.45,6.41,20.8,6.17,20.39,7.62);water.bezierCurveTo(19.7,8.66,21,10.1,19.44,10.39);water.bezierCurveTo(14.53,11.17,15.86,9,15.7,8.25)
 let pond=node(a.scene,new T.ShapeGeometry(water),new T.MeshStandardMaterial({color:0x518697,roughness:.24,side:T.DoubleSide}),0,.021,0)
 pond.castShadow=false;pond.rotation.x=PI/2
 let ripple=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({color:0xc3ede2,transparent:true,opacity:.38}),44)
 for(let j=0;j<44;j++){
  dummy.position.set(18+jitter()*3.45,.029,8.52+jitter()*2.68);dummy.rotation.set(0,0,0);dummy.scale.set(.035+rand()*.28,1,.008+rand()*.015);dummy.updateMatrix();ripple.setMatrixAt(j,dummy.matrix)
 }
 a.scene.add(ripple)
 let edge=water.getSpacedPoints(55)
 for(let [i,q] of edge.entries()){
  if(i%3===0)prop(a,'rock_big',q.x,q.y,.31+rand()*.26,rand()*PI,-.135)
  else plant(a,'reeds_green_1',q.x,q.y,.19+rand()*.39,.028)
 }
 scatter(a)
}
function buildField(a){
 base(a,true);townGate(a)
 const {mat,x0,z0,w,h}=tileMap(true)
 // Retain frost and lagoon colours through the amber key light.
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',` 
   vec3 albedo9=texture2D(map,vMapUv).rgb;
   float ice9=smoothstep(.06,.36,albedo9.b-albedo9.r)*smoothstep(.24,.52,albedo9.g);
   outgoingLight=mix(outgoingLight,vec3(.38,.74,1.)*(.43+.65*albedo9.g),ice9);
   #include <opaque_fragment>`)
 }
 for(let q of chunks){
  
  let {x,z,w:W,h:H,n,m,Y}=q,geo=new T.PlaneGeometry(W,H,n-1,m-1),I=[]
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
   let k=j*n+i,X=x+i*W/(n-1),Z=z+j*H/(m-1)
   geo.attributes.position.setXYZ(k,X,Y[k],Z);geo.attributes.uv.setXY(k,(X-x0)/w,1-(Z-z0)/h)
   if(j<m-1&&i<n-1)if(diagonal(q,i+j*(n-1)))I.push(k,k+n,k+1,k+1,k+n,k+n+1);else I.push(k,k+n+1,k+1,k,k+n,k+n+1)
  }
  geo.setIndex(I);geo.computeVertexNormals();node(a.scene,geo,mat,0,0,0)
 }
 let trees=[],meadow=[]
 let waterMap=canvas(256),wc=waterMap.getContext('2d');wc.fillStyle='#236783';wc.fillRect(0,0,256,256)
 for(let i=0;i<2800;i++){wc.fillStyle=choose(['#f4efc145','#14393826','#bdd5b833']);wc.fillRect(rand()*256,rand()*256,rand()*14,1+rand()*3)}
 let tex=ctex(waterMap);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(24,24)
 let ocean=node(a.scene,new T.PlaneGeometry(212,130),new T.MeshStandardMaterial({map:tex,roughness:.39}),155,-.135,199)
 ocean.rotation.x=-PI/2;ocean.castShadow=false
 for(let z=148;z<=250;z++)for(let x=66;x<=244;x++){
  let t=tile(x,z),y=landY(x,z);if(nearBuilding24(x,z)||abs(x-106)<3.71&&z>=176&&z<=183)continue
  if(t===5&&(x<112&&z>=206||rand()<.24)){
   trees.push([x+jitter()*.55,z+jitter()*.55])
  }
  if(t===4&&x>75&&x<110&&z>210){
   for(let j=0;j<16;j++){
    let u=x+jitter(),v=z+jitter()
    meadow.push([u,landY(u,v)-.031,v,.52+rand()*.51])
   }
  }
  if(t===4&&rand()<(x<112?.38:.04)){
   const u=x+.38*sin(43*x+z*32),v=z+.39*cos(33*x-z*15);plant(a,(x+z)%5?'flower_1':'pebbles_1',u,v,.13+rand()*.15,landY(u,v))
  }
  if(t===6&&rand()<.06)plant(a,'pebbles_1',x,z,.17,y)
 }
 let group={}
 for(let p of trees)if(!REG.links.some(([,x,z])=>abs(p[0]-x)<1.86&&p[1]>=z&&p[1]-z<4.25))(group[floor(p[0]/20)*32+floor(p[1]/20)]??=[]).push(p)
 for(let v of Object.values(group))groves(a,v);blades(a,meadow)
 // Draw a small number of exposed faces in one instanced call.
 let boulders=[]
 for(let z=215;z<249;z++)for(let x=77;x<105;x++){
  if(tile(x,z)!==9||rand()<.46||landY(x,z)<.95)continue
  if([tile(x+1,z),tile(x-1,z),tile(x,z-1),tile(x,z+1)].every(t=>t===9))continue
  boulders.push([x,z])
 }
 let rim=new T.InstancedMesh(geometry('rock_big'),material('rock_big'),boulders.length)
 for(let [i,[x,z]] of boulders.entries()){
  let k=.43+rand()*.68
  dummy.position.set(x,landY(x,z)-.32*k,z);dummy.rotation.set(jitter()*.51,rand()*6.28,jitter()*.5);dummy.scale.set(k,k*.92,k);dummy.updateMatrix();rim.setMatrixAt(i,dummy.matrix)
 }
 rim.receiveShadow=true;rim.castShadow=true;a.scene.add(rim)
 fieldTowns(a)
 for(let j of R.jobs)chevron(a.scene,j.x,landY(j.x,j.z)+.84,j.z+.55)
 for(let [id,x,z,r,rot] of [['watchtower',88,221.66,1.55,.2],['tank_wreck_weathered',97.7,242.6,1.34,.1],['lado_sign',88.5,233.66,.72,.26]]){
  let y=landY(x,z)
  prop(a,id,x,z,r,rot,y,id==='water_tower'||id==='watchtower'?'y':'x');a.shades.push([x,y,z,.88])
 }
 scatter(a)
}
async function assets(){
 const loader=new T.TextureLoader()
 let jobs=Object.entries(TEX).map(async([id,s])=>{
  if(id.startsWith('cliff_stack'))return
  const t=txt[id]=await loader.loadAsync('data:image/webp;base64,'+s)
  if(!/_[rn]$/.test(id))t.colorSpace=T.SRGBColorSpace
  if(/_[rnc]$/.test(id))t.flipY=false
  t.anisotropy=2
 })
 for(let [k,u] of Object.entries(BAKED.images))jobs.push(loader.loadAsync(u).then(t=>{
   txt[k]=t;t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping
 }))
 let actor=await new GLTFLoader().parseAsync(bytes(HERO).buffer,'')
 await Promise.all(jobs);await runtimeData()
 let c=canvas(64),ctx=c.getContext('2d'),grad=ctx.createRadialGradient(32,32,2,32,32,32)
 grad.addColorStop(0,'#291800b8');grad.addColorStop(.6,'#301b0052');grad.addColorStop(1,'#39270800');ctx.fillStyle=grad;ctx.fillRect(0,0,64,64)
 shadeMat=new T.MeshBasicMaterial({map:ctex(c),transparent:true,depthWrite:false})
 anim.shadow=new T.Mesh(shadeGeo,shadeMat);anim.shadow.renderOrder=2
 anim.hero=actor.scene;anim.hero.traverse(o=>{if(o.isMesh){o.material=material('hero');o.frustumCulled=false;o.receiveShadow=true}})
 anim.mixer=new T.AnimationMixer(anim.hero)
 for(let clip of actor.animations)anim[clip.name]=anim.mixer.clipAction(clip).play()
 anim.Running.weight=0
 anim.car=new T.Mesh(geometry('player_tank'),material('player_tank'));anim.car.receiveShadow=true
 anim.pointer=new T.Mesh(new T.RingGeometry(.324,.35,36).rotateX(-PI/2),new T.MeshBasicMaterial({color:0xffdb75,side:T.DoubleSide,depthTest:false,transparent:true,opacity:.9}))
 anim.pointer.renderOrder=4
}
