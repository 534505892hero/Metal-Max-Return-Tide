const templates=[]
async function runtimeData(){
 let buffer=await new Response(new Blob([bytes(BAKED.pack)]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 let offset=0
 for(let [key,id,n,count] of BAKED.blocks){
  let v=new Int16Array(buffer,offset,n*11),pos=new Float32Array(n*3),normal=new Float32Array(n*3),uv=new Float32Array(n*2),color=new Float32Array(n*3)
  for(let i=0;i<n;i++){
   for(let j=0;j<3;j++){
    pos[3*i+j]=v[i*11+j]/640
    normal[3*i+j]=v[i*11+3+j]/32767
    color[3*i+j]=v[i*11+8+j]/4096
   }
   uv[i*2]=v[i*11+6]/16384;uv[i*2+1]=v[i*11+7]/16384
  }
  let g=new T.BufferGeometry()
  offset+=n*22
  for(let [key,data,size] of [['position',pos,3],['normal',normal,3],['uv',uv,2],['color',color,3]])g.setAttribute(key,new T.BufferAttribute(data,size))
  g.setIndex(new T.BufferAttribute(new Uint32Array(buffer.slice(offset,offset+count*4)),1));offset+=count*4
  let foliage=key==='tx1',m=new T.MeshLambertMaterial({map:txt[key]||null,vertexColors:true,side:T.DoubleSide,alphaTest:foliage?.42:0})
  if(key==='tx5')m.emissive.setRGB(.043,.038,.03);if(foliage)m.color.setRGB(.79,.81,.79)
  templates.push({key,id,g,m})
 }
}
function addTownGeometry(a){
 let groups=[]
 for(let i=0;i<8;i++){let g=new T.Group();groups.push(g);a.scene.add(g)}
 for(let {key,id,g,m} of templates)node(groups[id],g,m,0,0,0)
 for(let [x,z] of [[8,11.23],[10,10.55],[3,7.24],[7,5.24],[13,3.25],[16,3.25],[19,3.25],[4,10.25]])chevron(a.scene,x,.55,z)
 let pts=[['garage',8,9.77,3.08,2.68],['bar',6.65,4.21,2.15,1.61],['office',2.65,6.21,2.08,1.6],['house',3.65,9.24,2.05,1.61],['inn',12.65,2.22,2.18,1.66],['shop',16.35,2.22,2.14,1.66],['clinic',19.35,2.22,2.05,1.66]]
 for(let [i,[k,x,z,w,d]] of pts.entries()){
  a.obstacles.push({x,z,w:w*.475,h:d*.459,k,o:groups[i+1]})
  a.shades.push([x,0,z,w*.92])
 }
 let stems=new Int16Array(bytes(BAKED.stems).buffer),pts2=[]
 for(let i=0;i<stems.length;i+=3)pts2.push([stems[i]/300,0,stems[i+1]/300,stems[i+2]/300])
 blades(a,pts2)
}
function blades(a,points){
 let pos=[],idx=[],col=[]
 for(let i=0;i<6;i++){
  let x=jitter()*.32,z=jitter()*.27,h=.23+rand()*.22,w=.02+rand()*.032,k=i*3
  pos.push(x-w,0,z,x+w,0,z,x+jitter()*.23,h,z+jitter()*.14)
  col.push(.35,.34,.19,.36,.34,.22,1,.96,.66);idx.push(k,k+1,k+2)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals()
 let mesh=new T.InstancedMesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),points.length)
 points.forEach(([x,y,z,s],i)=>{
  dummy.position.set(x,y,z);dummy.scale.set(1,s,1);dummy.rotation.set(0,jitter()*1.9,0);dummy.updateMatrix()
  mesh.setMatrixAt(i,dummy.matrix)
  let k=rand()*.36+.53,b=sin(x*2+z*3)*.085
  mesh.setColorAt(i,new T.Color(k*(.77+b),k*.83,k*.47))
 })
 a.scene.add(mesh)
}
function townGround(a){
 const c=canvas(2048,1536),ctx=c.getContext('2d')
 let maps=['layout_mask','tracks'].map(k=>{let i=txt[k].image,t=canvas(i.width,i.height).getContext('2d');t.drawImage(i,0,0);return t.getImageData(0,0,i.width,i.height)})
 function sample(m,x,y){
  if(x<0||x>=m.width-1||y<0||y>=m.height-1)return 0
  let u=x%1,v=y%1,n=(floor(y)*m.width+floor(x))*4,d=m.data,k=n+m.width*4
  return ((d[n]*(1-u)+d[n+4]*u)*(1-v)+(d[k]*(1-u)+d[k+4]*u)*v)/255
 }
 let img=ctx.createImageData(c.width,c.height),d=img.data,k=0
 for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i++){
  let x=i/48-9,z=j/48-11
  let n=sin(x*3+z*2)*cos(x*1.4-z*1.85)+sin(x*8-z)*cos(z*7+x)*.42
  let q=sample(maps[0],x+.1*n,z-.1*n)
  let v=clamp((q-.14)*1.38+n*.16+jitter()*.16,0,1)
  if(z>13)v=max(v,clamp(1-(z-17)/4,0,1))
  let tr=sample(maps[1],(x+1)*48,(z+1)*48),f=1+n*.043+jitter()*.09-tr*.32
  d[k++]=(135+71*v)*f;d[k++]=(140+37*v)*f;d[k++]=(80+60*v)*f;d[k++]=255
 }
 ctx.putImageData(img,0,0)
 for(let j=0;j<7800;j++){ctx.fillStyle=choose(['#462d1c3d','#4226181e','#fff6dc56']);ctx.fillRect(rand()*2048,rand()*1536,rand()*3.2+.3,rand()*2)}
 let o=node(a.scene,new T.PlaneGeometry(c.width/48,c.height/48),new T.MeshLambertMaterial({map:ctex(c)}),c.width/96-9,0,c.height/96-11)
 o.rotation.x=-PI/2;o.castShadow=false
 let fade=canvas(256),q=fade.getContext('2d');q.fillStyle='#a5a17f';q.fillRect(0,0,256,256)
 for(let i=0;i<12500;i++){q.fillStyle=choose(['#756e5227','#dfc69238','#58472c2a']);q.fillRect(rand()*256,rand()*256,rand()*8,rand()*6)}
 let map=ctex(fade);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(9,9)
 let far=node(a.scene,new T.PlaneGeometry(146,140),new T.MeshLambertMaterial({map}),10,-.07,8)
 far.rotation.x=-PI/2;far.castShadow=false
}
function townGate(a){
 let gate=new T.Group();a.scene.add(gate)
 for(let {key,id,g,m} of templates)if(id===1)node(gate,g,m,-8,0,-11)
 chevron(gate,0,.61,.25);gate.position.set(91,landY(91,231),231.12);gate.scale.setScalar(.81)
 a.blockers.push({o:gate,x:91,z:231,r:1.2,h:1.5})
}
function groves(a,trees){
 // Reuse a single exported crown geometry for the nearby forest.
 let src=templates.find(q=>q.key==='tx1'&&!q.id)
 let attr=src.g.attributes.position.array,indices=src.g.index.array.slice(0,1218)
 let g=new T.BufferGeometry(),pts=new Float32Array(3*indices.length),uv=new Float32Array(2*indices.length),nr=new Float32Array(3*indices.length)
 indices.forEach((i,k)=>{
  for(let j=0;j<3;j++){pts[3*k+j]=attr[3*i+j];nr[3*k+j]=src.g.attributes.normal.array[3*i+j]}
  for(let j=0;j<2;j++)uv[2*k+j]=src.g.attributes.uv.array[2*i+j]
 })
 g.setAttribute('position',new T.BufferAttribute(pts,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('normal',new T.BufferAttribute(nr,3));g.center()
 const crowns=new T.InstancedMesh(g,new T.MeshLambertMaterial({map:txt.tx1,side:T.DoubleSide,alphaTest:.4}),trees.length)
 const trunks=new T.InstancedMesh(new T.CylinderGeometry(.058,.089,.75,5),new T.MeshLambertMaterial({color:0x614530}),trees.length)
 trees.forEach(([x,z],i)=>{
  let h=landY(x,z),r=.48+rand()*.36
  dummy.scale.setScalar(r);dummy.position.set(x,h+r*.99,z);dummy.rotation.set(0,rand()*6,0);dummy.updateMatrix();crowns.setMatrixAt(i,dummy.matrix)
  crowns.setColorAt(i,new T.Color(.31+rand()*.29,.31+rand()*.22,.06))
  dummy.position.y=h+.32*r;dummy.updateMatrix();trunks.setMatrixAt(i,dummy.matrix)
  a.shades.push([x,h,z,r*.94])
 })
 crowns.castShadow=true;crowns.receiveShadow=true;a.scene.add(crowns,trunks)
}
function chevron(parent,x,y,z){
 let c=canvas(128),q=c.getContext('2d')
 for(let e of [15,60]){
  q.beginPath();q.moveTo(12,e);q.lineTo(64,e+26);q.lineTo(116,e);q.strokeStyle='#3e230b';q.lineWidth=36;q.stroke()
  q.strokeStyle='#ffda86';q.lineWidth=20;q.stroke()
 }
 let o=node(parent,new T.PlaneGeometry(.48,.48),new T.MeshBasicMaterial({map:ctex(c),transparent:true,alphaTest:.1}),x,y,z)
 o.castShadow=false
}
