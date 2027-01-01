const indoor=()=>s.area>=2,monsters={},roomSpec={
 // name, spawn, exit, service, walkable bounds
 2:['修车厂 1F',[6,12],[6,14],['garage','老爹 · 整备',7,10],[2,15,3,14]],
 3:['主角家 2F',[2,9],[1,9],['home','姐姐',7,9],[1,10,2,11]],
 4:['战车车库',[11,11],[11,13],['garage','检修台',9,5],[8,14,2,13]],
 5:['宿屋 1F',[8,13],[8,15],['inn','住店',5,8],[3,12,2,15]],
 6:['宿屋 2F',[9,6],[10,6],['inn','客房 · 休息',8,10],[1,10,2,11]],
 7:['猎人办事处',[5,7],[5,9],['office','悬赏柜台',5,3],[1,9,2,9]],
 8:['酒馆',[7,7],[7,9],['bar','酒保 · 打听',4,6],[1,11,2,9]],
 9:['装备屋',[2,7],[2,9],['shop','购买补给',3,5],[1,11,2,9]],
 10:['明奇研究所',[7,16],[7,18],['clinic','拜访居民',7,9],[1,15,2,18]],
 11:['终端小屋',[6,13],[6,15],['house','存档终端',4,11],[2,10,5,15]]
}
const roomDoors={garage:2,side:2,house:11,office:7,bar:8,inn:5,shop:9,clinic:10}
function point(id,name,x,z,h=1.6){return {id,name,x,z,lx:x,lz:z,h}}
async function buildRooms(){
 let loader=new T.TextureLoader(),textures={}
 const data=await new Response(new Blob([bytes(INTERIORS.raw)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 await Promise.all(Object.entries(INTERIORS.images).map(async([k,t])=>{
  let m=textures[k]=await loader.loadAsync('data:image/webp;base64,'+t)
  m.colorSpace=T.SRGBColorSpace;m.flipY=false;m.wrapS=m.wrapT=T.RepeatWrapping
 }))
 let at=0
 for(let [key,parts] of Object.entries(INTERIORS.meta)){
  let group=new T.Group()
  for(let [k,n,count] of parts){
   let src=new Int16Array(data,at,n*11),g=new T.BufferGeometry()
   for(let [name,offset,len,scale] of [['position',0,3,1024],['normal',3,3,32767],['uv',6,2,2048],['color',8,3,4096]]){
    const buf=new Float32Array(n*len)
    for(let i=0;i<n;i++)for(let j=0;j<len;j++)buf[len*i+j]=src[11*i+offset+j]/scale
    g.setAttribute(name,new T.BufferAttribute(buf,len))
   }
   at+=n*22;g.setIndex(new T.BufferAttribute(new Uint32Array(data.slice(at,at+count*4)),1));at+=count*4
   let mat=new T.MeshLambertMaterial({map:textures[k]||null,vertexColors:true,side:T.DoubleSide,alphaTest:.39})
   node(group,g,mat,0,0,0)
  }
  if(key.startsWith('0x')){monsters[key]=group;continue}
  const id=+key,raw=ROOMS[key],[name,spawn,exit,service,box]=roomSpec[id],a=lands[id]={room:id,name,raw,spawn,box,points:[point(...service),point('leave',id===3||id===6?'下楼':id===4?'返回修车厂':'出门',...exit,.95)]}
  let scene=a.scene=new T.Scene();a.blockers=[];a.obstacles=[]
  scene.background=new T.Color(0x182328)
  cutaway6(group,a);scene.add(group,new T.HemisphereLight(0xfff5e4,0xebc5b2,1.85))
  let light=new T.DirectionalLight(0xffe2b3,1.86)
  light.position.set(-7,15,7);scene.add(light)
  if(id===2)a.points.push(point('up','主角家 2F',2,10,1.05),point('bay','进入车库',13.5,5,1.12))
  if(id===2)a.points.push(point('sideExit','侧门出口',15,6,1))
  if(id===5)a.points.push(point('up','客房 2F',12,7,1.1))
  for(let p of a.points.slice(1))chevron(scene,p.x,.61,p.z)
  let soil=txt.dirt_path.clone();soil.wrapS=soil.wrapT=T.RepeatWrapping;soil.repeat.set(12,12);soil.needsUpdate=true
  node(scene,new T.PlaneGeometry(56,56),new T.MeshLambertMaterial({map:soil,color:0x65534a}),raw.w/2,-.095,raw.h/2).rotation.x=-PI/2
  if(id===4){
   prop(a,'mechanic',9,4.6,1.09,.5,0,'y')
   prop(a,'tank_wreck_weathered',13.55,3.78,2.48,-.6)
  }
  const floorTile=txt[id===2||id===4?'pave':'dirt_path'].clone();floorTile.wrapS=floorTile.wrapT=T.RepeatWrapping;floorTile.repeat.set(raw.w/2,raw.h/2);floorTile.needsUpdate=true
  let floorMesh=node(scene,new T.PlaneGeometry(box[1]-box[0]+1,box[3]-box[2]+1),new T.MeshLambertMaterial({color:0x886e57,map:floorTile}),(box[1]+box[0])/2,-.018,(box[2]+box[3])/2);floorMesh.rotation.x=-PI/2
 }
}
function indoorSolid(x,z){
 let [l,r,t,b]=env.box
 if(s.area===139&&!s.flags.fox_gate_open&&Math.abs(x-21)<1.5&&Math.abs(z-19)<.5)return true
 return x<l-.37||x>r+.37||z<t-.37||z>b+.37||env.raw.solid[round(x)+env.raw.w*round(z)]!=='0'
}
// The radar and the atlas are cut from the same north-up orthographic rendering.
function snapshotMap(a){
 const [x,z,w,h]=a.field?[155,199,181,105]:a.room?[(a.raw.w-1)/2,(a.raw.h-1)/2,a.raw.w+1,a.raw.h+1]:[11.5,7,27,18]
 const camera=new T.OrthographicCamera(-w/2,w/2,h/2,-h/2,.2,120)
 camera.up.set(0,0,-1);camera.position.set(x,64,z);camera.lookAt(x,0,z)
 let fog=a.scene.fog;a.scene.fog=null
 let c=canvas(round(w*(a.field?10:24)),round(h*(a.field?10:24)))
 gl.render(a.scene,camera);c.getContext('2d').drawImage(gl.domElement,0,0,c.width,c.height)
 a.scene.fog=fog;a.radar={c,x,z,w,h}
}
