// North continent. Coordinates are campaign coordinates, shared by the floor, collision mask and both map views.
const northPorts16=[
 [1,106,89,'奥多南路'],[240,89,73,'罗克镇'],[257,116,53,'弗里镇'],[258,88,47,'索鲁镇'],[259,61,61,'伊甸镇'],
 [248,45,76,'塔镇'],[260,16,60,'卡拉镇'],[261,39,23,'地狱门'],[262,13,28,'阳关村'],
 [244,79,39,'西部裂谷'],[245,69,71,'地铁遗址'],[247,52,65,'瀑布基地'],[249,56,48,'废料场'],
 [251,26,58,'东林火场'],[253,33,38,'鸟形岩'],[254,28,13,'水牢洞穴'],[264,9,51,'光学研究所'],[304,17,16,'北关营地'],[305,75,82,'南漠商队']
]
const northRoads16=[[1,240],[240,257],[240,258],[257,258],[258,244],[258,259],[259,245],[259,247],[247,248],[248,249],[249,259],[248,251],[251,260],[260,264],[260,262],[262,261],[261,253],[253,248],[261,254],[258,249],[262,304],[305,240],[305,245]]
function road16(i,x,z,j,u,v,kind,lock,hint){
 function gate(n,x,z,t,U,V,test){
  const a=lands[n],p={...point('route'+t,place(t),x,z,1.83),rx:.56,rz:.57,to:t,landing:[U,V],lock15:test,hint15:hint}
  if(n===256)p.name=northPorts16.find(r=>r[0]===t)?.[3]||p.name
  if(t===256)p.name='北陆荒野'
  if(kind==='lift')p.id='freight15'
  if(kind==='steps'||kind==='lift')stairs5(a,p)
  else if(kind!=='door')marker15(a,x,z)
  if(mayDrive(n)&&!mayDrive(t)){p.onFoot=true;stakes5(a,x,z+.5);p.name+=' · 步行'}
  a.points.push(p);a.gates.push(p);return p
 }
 const dz=(n,z)=>n===256?1.54:n===1&&z<180?1.43:z<(lands[n].raw?.h||23)/2?1.34:-1.34
 return [gate(i,x,z,j,u,v+dz(j,v),lock),gate(j,u,v,i,x,z+dz(i,z))]
}
function site16(n,k,title,x,z,fn,role){
 const a=lands[n],p={...point(k,title,x,z,1.48),handle15:fn}
 if(role){p.actor=makeActor(role,x,z,a,1.1);p.radius15=.36}
 a.points.push(p);return p
}
function north16(){
 const w=132,h=98,scene=new T.Scene(),id=256,name='北陆荒野'
 district15[id]={name,out:1,type:'grass'}
 const a=lands[id]={room:id,scene,name,district15:true,points:[],gates:[],people:[],stakes:[],noCars:new Set(),box:[1,w-2,1,h-2],obstacles:[],blockers:[],bulk15:[],raw:{w,h}}
 scene.background=new T.Color(0x9cc1bf)
 scene.add(new T.HemisphereLight(0xfff7e7,0x7a655b,1.87))
 const sun=new T.DirectionalLight(0xffecd5,2.01);sun.position.set(-5,9,3);scene.add(sun)
 let seed=9131
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const c=canvas(w*14,h*14),g=c.getContext('2d'),mask=[],rock=[],trees=[],types=a.types16=[]
 g.scale(14,14);g.translate(.5,.5)
 const route=northRoads16.map(pair=>pair.map(t=>northPorts16.find(q=>q[0]===t).slice(1,3)))
 const segment=(x,z,[[u,v],[X,Z]])=>{const dx=X-u,dz=Z-v,t=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz),0,1);return hypot(x-u-t*dx,z-v-t*dz)}
 const bridges=a.bridges16=new Set()
 for(let z=0;z<h;z++)for(let x=0;x<w;x++){
  const gap=min(...route.map(seg=>segment(x,z,seg))),field=hypot(x-17,z-16)<6||hypot(x-75,z-82)<6||northPorts16.some(([,u,v])=>hypot(u-x,v-z)<6.8)
  const river=abs(x-(70+5*sin(z*.16)))<1.7||abs(z-50-3*sin(x*.23))<1.32&&x<44
  const ridge=abs(sin(x*.17+z*.13)+.6*cos(z*.29-x*.13)+.82*sin(x*.09-z*.24))>1.41
  const road=gap<1.58,edge=x<2||x>w-3||z<2||z>h-3
  const sea=edge||!road&&!field&&(river||z<8+3*cos(x*.21)||x>124+3*sin(z*.21)||z>90+4*sin(x*.12))
  const hill=!sea&&!field&&gap>2.5&&ridge
  const snow=x>97&&z<63+4*sin(x*.41),dry=z<44||x>63&&z>68
  const type=sea?'water':hill?'mine':road?'road':snow?'snow':dry?'sand':'grass'
  types.push(type);mask.push(sea||hill?'1':'0')
  if(hill)rock.push([x,z,.71+1.7*rnd()])
  let color=({water:'#35798a',mine:'#786b59',road:'#857a68',snow:'#dce4de',sand:'#d5ad72',grass:'#8e9e5d'})[type]
  if(road)color=snow?'#dce4de':dry?'#d5ad72':'#8e9e5d'
  g.fillStyle=color;g.fillRect(x-.51,z-.51,1.03,1.03)
  if(road&&river&&!field){bridges.add(x+w*z);g.fillStyle='#544534';g.fillRect(x-.51,z-.51,1.03,1.03)}
  if(!sea&&!hill&&!field&&gap>3.4&&rnd()<(dry?.023:.119)){
   trees.push([x,z,.76+.57*rnd()]);mask[mask.length-1]='1'
   g.fillStyle='#43532f';g.beginPath();g.arc(x,z,.52,0,7);g.fill()
  }
  for(let b=0;b<12;b++){
   g.fillStyle=rnd()<.5?'#3725151c':'#fff7cc26'
   g.fillRect(x+rnd()-.5,z+rnd()-.5,.04+rnd()*(sea?.58:.22),.042+rnd()*.074)
  }
 }
 // Soften the biome seams, then draw a continuous graded road over the passable swath.
 const blur=canvas(c.width,c.height),bg=blur.getContext('2d')
 bg.filter='blur(6px)';bg.drawImage(c,0,0)
 g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=.81;g.drawImage(blur,0,0);g.restore()
 g.lineCap='round'
 for(const [width,clr] of [[3.25,'#554d3f45'],[2.86,'#a08d74'],[2.52,'#70695c']]){
  for(const [[x,z],[u,v]] of route){
   g.beginPath();g.moveTo(x,z);g.lineTo(u,v);g.strokeStyle=clr;g.lineWidth=width;g.stroke()
  }
 }
 for(let j=0;j<77000;j++){
  const x=rnd()*w,z=rnd()*h
  g.fillStyle=j%3?'#51351822':'#ffedb832';g.fillRect(x,z,rnd()*.23+.045,rnd()*.12+.025)
 }
 for(const [x,z,r] of rock.concat(trees)){
  g.fillStyle='#2f231935';g.beginPath();g.ellipse(x+.24,z-.16,.72,.47,0,0,7);g.fill()
 }
 for(const n of bridges){
  const x=n%w,z=Math.floor(n/w)
  g.fillStyle='#674a33';g.fillRect(x-.5,z-.5,1,1)
  for(let k=0;k<5;k++){g.fillStyle=k%2?'#bd9367':'#ac7f55';g.fillRect(x-.5+k*.2,z-.5,.168,1)}
 }
 for(const [[x,z],[u,v]] of route){
  g.beginPath();g.moveTo(x,z);g.lineTo(u,v);g.strokeStyle='#d5bd8c';g.lineWidth=.09;g.setLineDash([.7,1.1]);g.stroke()
 }
 a.raw.solid=mask.join('')
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 node(scene,new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:tex}),65.5,-.025,48.5).rotation.x=-PI/2
 a.radar={c,x:65.5,z:48.5,w,h}
 function instances(list,geo,mat,scale){
  const batch=new T.InstancedMesh(geo,mat,list.length)
  list.forEach(([x,z,r],i)=>{
   const [dx,dy,dz,y]=scale(r);dummy.position.set(x,y,z);dummy.rotation.set(0,6*r,0);dummy.scale.set(dx,dy,dz);dummy.updateMatrix();batch.setMatrixAt(i,dummy.matrix)
  })
  scene.add(batch)
 }
 const rg=geometry('rock_big'),size=rg.boundingBox.getSize(new V())
 instances(rock,rg,material('rock_big'),r=>[1.51/size.x,r/size.y,1.56/size.z,-.19])
 instances(trees,new T.CylinderGeometry(.075,.112,1,6),new T.MeshLambertMaterial({color:0x59422d}),r=>[1,r,1,r*.5])
 instances(trees,new T.IcosahedronGeometry(.55,0),new T.MeshLambertMaterial({color:0x586e37}),r=>[r,r*1.32,r,r*1.14])

}
function world16(){
 north16()
 for(const [id,name,type,out=1,foot=0] of [
  [257,'弗里镇','snow'],[258,'索鲁镇','sand'],[259,'伊甸镇','grass'],[260,'卡拉镇','grass'],[261,'地狱门','road'],[262,'阳关村','sand'],[263,'帕特港','water'],[264,'卡拉 · 光学研究所','interior',0,1],[265,'东京塔 · 基座','interior',0],
  [300,'拉多北矿洞 · B3','mine',0],[301,'东京塔 · 5F 瞭望层','interior',0,1],[302,'地铁 · 隧道东段','mine',0],
  [303,'奥多镇','road'],[304,'北关 · 流动营地','sand'],[305,'南漠 · 商队营地','sand']
 ]){
  const a=makeDistrict15(id,district15[id]={name,type,out,foot})
  if(out&&id!==304&&id!==305)town16(a,id)
 }
 for(const [j,x,z] of northPorts16){
  if(j===1)road16(1,200,152,256,x,z)
  else road16(256,x,z,j,14,20)
 }
 road16(257,14,3,242,6,20)
 // Group the original street doors behind a single traversable town map.
 function street(t,n,x){
  const entrance=lands[1].gates.find(g=>g.to===n),door=lands[n].gates.find(g=>g.to===1)
  Object.assign(entrance,{to:t,landing:[14,18.56],name:place(t),onFoot:false})
  Object.assign(door,{to:t,landing:[x,4.35],name:place(t)})
  const a=lands[t],p={...point('street'+n,place(n),x,3,1.89),to:n,landing:[door.x,door.z],rx:.6,rz:.61}
  if(!mayDrive(n)&&!(t===303&&n===30)){p.onFoot=true;stakes5(a,x,3.5);p.name+=' · 徒步'}
  a.points.push(p);a.gates.push(p);marker15(a,x,3)
  if(!a.gates.some(g=>g.to===1)){
   const out={...point('south16','沿海荒野',14,20,1.68),to:1,landing:[entrance.x,entrance.z+1.3],rx:.6,rz:.61}
   a.points.push(out);a.gates.push(out);marker15(a,14,20)
  }
 }
 street(263,147,14)
 street(303,37,24);street(303,30,4);street(303,34,14)
 road16(246,24,3,302,14,20,'steps',()=>s.flags.wall15,'先击穿地铁裂壁')
 road16(302,24,3,265,14,20,'steps')
 


 for(const id of [304,305]){
  const a=lands[id]
  for(const x of [7,21]){
   const tent=node(a.scene,new T.ConeGeometry(3.1,3,7),new T.MeshLambertMaterial({color:id===304?0x6f8063:0xb08050}),x,1.54,7)
   a.bulk15.push({x,z:7,w:2.2,h:2.13,mesh:tent})
   block5(a.scene,0x48392b,1.18,1.4,.36,x,.68,9)
  }
  site16(id,'merchant15','旅行商队',7,10.22,()=>storefront7('merchant15'),'trader')
  site16(id,'camp16','野营医护',21,10.22,()=>panel('帐篷营地','包扎伤口，补足队员体力。',[['休息 · 10 G',()=>pay(10,d=>refill(d),cancel)],['告辞',cancel]]),'nurse')
 }
 site16(264,'lensDoctor','眼镜博士',14,7,()=>sequence('lens16',lensBench),'doctor')
 site16(301,'atlas16','测绘员',14,6,()=>{
  if(!s.flags.survey16){s.flags.survey16=true;fx4('chest_open');commit('取得北陆测绘图 · 可从地图查阅')}
  else atlasNorth16()
 },'worker')
 for(const id of [264,265,301])for(let x of [6,12,16,22]){
  if(id===265&&x===6)continue
  const a=lands[id],mesh=block5(a.scene,0x34454b,2.1,1.17,1.12,x,.58,5)
  block5(a.scene,0x6bcbce,1.52,.67,.08,x,.73,5.59,true)
  a.bulk15.push({x,z:5,w:1.12,h:.65,mesh})
 }
 // Insert the missing gallery between the two old shafts and the deepest chamber.
 lands[143].name='拉多北矿洞 · B4'
 for(const g of lands[142].gates.filter(g=>g.to===143)){
  g.to=300;g.landing=[g.x,18.56]
  const x=g.x
  const up={...point('up'+x,'B2',x,20),to:142,rx:.57,rz:.57,landing:[x,g.z+(g.z<10?1.25:-1.25)]}
  lands[300].points.push(up);lands[300].gates.push(up);stairs5(lands[300],up)
 }
 for(const g of lands[143].gates){
  g.to=300;g.landing=[g.x,4.32]
  const down={...point('down'+g.x,'B4',g.x,3),to:143,rx:.57,rz:.57,landing:[g.x,g.z+(g.z<10?1.28:-1.28)]}
  lands[300].points.push(down);lands[300].gates.push(down);stairs5(lands[300],down)
 }
 for(const n of [302,300]){
  const a=lands[n]
  for(let j=0;j<3;j++){
   const x=j%2?18:10,z=7+4*j,mesh=block5(a.scene,0x504949,19,1.24,.88,x,.62,z)
   a.bulk15.push({x,z,w:9.53,h:.51,mesh})
   for(let h=-8;h<=8;h+=4)block5(a.scene,0xbd893d,.19,1.37,1.02,x+h,.683,z)
  }
 }
 site16(300,'shift16','矿工',23,17,()=>sequence('pit16',()=>say('矿工','在第三层沿旧矿架来回绕。四兄弟的脚印通往下一层，窄道另一边也能下来。')),'worker')
}
const stocks16={}
function town16(a,id){
 const colors=[0x904331,0x546866,0x7a6e46,0x65483d,0x49556a,0x805346,0x3c6867]
 a.scene.add(foundry10('town16/'+id,(p,s)=>{
  const b=(...args)=>p('slab',...args)
  for(const [x,z] of [[7,7],[21,7],[6,16],[22,16]]){
   const metal=colors[(id+x)%7],w=4.9
   const mesh=block5(a.scene,id===257?0xb7c3ca:0xbc9c74,w,1.67,2.83,x,.835,z)
   a.bulk15.push({x,z,w:2.52,h:1.46,mesh})
   b(0x392f2b,x,1.68,z,5.19,.18,3.13)
   for(let i=-8;i<=8;i++)b(id===257?0xe2e4da:metal,x+i*.30,1.84,z,.291,.15,3.23,0,0,.025)
   b(0x343733,x,.67,z+1.42,1.08,1.38,.12)
   b(0x8b623d,x,.66,z+1.51,.87,1.23,.08)
   b(0x463931,x,1.46,z+1.72,1.46,.122,.71)
   for(let j of [-1,1]){
    b(0x463e37,x+j*1.53,.94,z+1.44,1.18,.92,.08)
    for(let r of [-1,1])b(0xeeb45a,x+j*1.53+r*.253,.94,z+1.49,.44,.74,.048)
    b(0x544537,x+j*2.32,.84,z+1.43,.155,1.68,.17)
   }
   b(0x635851,x+1.43,2.06,z-.46,.51,.88,.51)
   b(0x2f3333,x+1.43,2.54,z-.46,.64,.14,.64)
   if(id===263||id===258)for(let j=-3;j<=3;j++)b(j%2?0xd3b180:metal,x+j*.38,1.55,z+1.86,.38,.09,.99,.12)
  }
  if(id===261||id===303)for(let x of [10,18]){
   b(0x4a504f,x,1.81,3,1.23,3.62,1.44)
   for(let j=0;j<6;j++)b(j%2?0x252831:0xdd9441,x,1+j*.29,3.74,1.26,.29,.08)
   b(0xfbd282,x,3.75,3,.7,.46,.71)
  }
  if(id===260||id===259)for(let x of [3,25])for(let z of [10,13]){
   s(0x614736,[x,0,z],[x,1.28,z],.18)
   for(let j=0;j<4;j++)p('bolt',j%2?0x576f32:0x8b933c,x+.37*sin(j*1.57),1.4+j*.16,z+.37*cos(j*1.57),1.22,1.15,1.21)
   a.bulk15.push({x,z,w:.3,h:.3})
  }
 }))
 const clue=({257:'镇北中央楼有两条车道。走西边货梯上楼，东南角有个斜坡。东边的旧车缺件，备好发动机和控制装置。',258:'镇西北下水道的排水闸一直关着。想看清水底藏着什么，先放水。',259:'东南方有一条废线。开车轰开地底裂壁，隧道的另一头能上东京塔。往西去，瀑布下有匪窝。',260:'东边烧起山火了。塔镇卖消火栓。西北的兵工厂和火场下的不是同一座。',261:'西岗有一道防线。徒步通过哨所，去找控制机，开门以后记得回来把车开上。',262:'这里没有传真站。返程沿河向东，路过两座黑色哨塔就是地狱门。',263:'往北走到旧楼。商人急着出手那辆车，别急着答应他的第一口价。',303:'从北门去酒馆。出镇后往北开到（200，152），穿过关口就是北陆。'})[id]
 site16(id,'notice16','本地情报',8.51,18.21,()=>sequence('notice16',()=>say('向导',clue)),'worker')
 site16(id,'dispatch15','猎人办事处',5.1,9.17,post15,'clerk')
 site16(id,'save15','记录员',10,9.17,saves,'clerk_blue')
 site16(id,'merchant15','战车补给',23,9.22,()=>storefront7('merchant15'),'trader')
 rooms16(id)
 if(id!==262)site16(id,'radio16','时空隧道',24.6,18.22,()=>warp6('时空隧道'),'guard')
}
function travel16(d){
 if(![256,300,302,309,362,363,364,365].includes(s.area)||env.gates.some(p=>dist(p)<3)||battle||director.active)return false
 if(!Journey.encounter(s,d,24,43))return false
 const group=s.area!==256?['ant','ant','mm_1e']:s.z<40?['mm_2b','mm_22']:s.x<60?['mm_25','mm_24']:['mm_1e','wasp']
 fight({random:true,group});return true
}
function atlasNorth16(){
 const prev=env
 panel('东京塔 · 北陆测绘图','路标表示已测绘的入口，不能直接传送。',[['本地地图',atlas]],true)
 const c=canvas(1080,785);c.id='atlas';$('info').prepend(c)
 env=lands[256];try{mapDraw(c,true)}finally{env=prev}
}
// Distinct indoor stops. Vehicles stay outside the side doors. Each vendor is tied to the active room.
function rooms16(town){
 const n=[257,258,259,260,261,262,263,303,306,307].indexOf(town)
 if(n<0)return
 const themes=['暖炉旅社','水泵修理铺','地下旅社','林场宿舍','前线救护站','河边客栈','水手旅馆','车手宿舍','冰桥旅馆','温泉浴场']
 for(let j=0;j<2;j++){
  const i=320+n*2+j,name=place(town)+' · '+(j?(n===5?'荒原军械铺':'装备屋'):themes[n]),a=makeDistrict15(i,district15[i]={name,type:'interior',out:0,foot:1})
  const x=j?22:6
  const [gate]=road16(town,x,17.76,i,14,20,'door')
  gate.name=(j?'装备屋':themes[n])+' · 徒步'
  gate.landing=[14,18.46];a.gates[0].landing=[x,19.22]
  const wood=n%3===0?0x77563c:0x566363
  const mesh=(x,z,w,h,d,c)=>{
   let o=block5(a.scene,c,w,h,d,x,h/2,z);a.bulk15.push({x,z,w:w/2+.075,h:d/2+.08,mesh:o})
  }
  a.scene.add(foundry10('service16/'+i,(p,l)=>{
   const b=(...a)=>p('slab',...a)
   for(const xx of [6,22]){
    mesh(xx,6,6,2.42,1,wood)
    for(let y of [.3,1,1.7]){
     b(0x292d2f,xx,y,6.56,5.85,.64,.08)
     for(let k=0;k<8;k++)b([0x82654a,0xd0ac70,0x485b4b,0x936249][(k+i)%4],xx-2.48+k*.7,y,6.61,.61,.53,.34)
    }
    mesh(xx,10,6,.85,1.1,wood)
    b(0xbc9169,xx,.89,10,6.08,.084,1.2)
    for(let k=0;k<4;k++)b(0x2f393f,xx-2.51+.25*k,.958,10,.16,.08,.72)
    if(!j)for(let z of [14,17]){
     mesh(xx,z,4,.47,1.94,0x423933)
     b(n===4?0xcddeca:0x748d87,xx,.51,z,3.93,.12,1.9)
     b(0xe7d8b3,xx-1.42,.64,z,.79,.21,1.66)
    }
    else for(let z of [14,17]){
     mesh(xx,z,4,.66,1.53,wood)
     for(let k=-2;k<=2;k++){
      b(0x303a46,xx+k*.68,.86,z,.61,.41,1.33)
      b(0xbf9857,xx+k*.68,.925,z+.47,.64,.49,.108)
     }
    }
   }
   b(0x633934,14,.04,13,4,.025,12)
   for(let x of [12.19,15.81])b(0xc09953,x,.055,13,.094,.022,12)
  }))
  if(j){
   const late=[260,261,262].includes(town)
   a.stock16={foot16:['人参','参丸','喷雾剂','烟雾','火瓶','钢衣','火焰枪','火箭炮','导弹','消火栓'],parts16:['暖风机','冷风机','空调','PAGLL','炮弹·铁弹','炮弹·焰幕弹','V48','165T型炮',...(late?['180高炮','205加农炮']:[])]}
   site16(i,'foot16','徒步装备',9.6,10.63,()=>storefront7('foot16'),'trader')
   site16(i,'parts16','车载装备',18.4,10.63,()=>storefront7('parts16'),'worker')
  }else{
   site16(i,'rest16',n===9?'温泉接待':'值班店主',9.65,10.54,()=>sequence('rest16',()=>inn(true)),'nurse')
   site16(i,'assist16',n===1?'修理师':n===4?'急救员':'记录员',18.34,10.54,n===1?()=>garage():n===4?()=>sequence('aid16',()=>medic('急救员')):saves,'clerk_blue')
  }
 }
}
