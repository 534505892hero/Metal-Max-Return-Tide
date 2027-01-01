// The frontier is a connected branch off the north road. Each area uses the same movement,
// contact, camera, vehicle, radar and save system as the rest of the campaign.
const terrain15={sand:0xd0a476,grass:0xb7b887,interior:0x91897b,road:0xa69b89,water:0x88958e,mine:0x927968,snow:0xe1f6ff}
function wall15(x,z,skip){
 for(const p of env.points)if(p!==skip&&!p.off&&p.radius15&&hypot(p.x-x,p.z-z)<p.radius15)return true
 return env.bulk15.some(v=>(!v.flag||!s.flags[v.flag])&&abs(x-v.x)<v.w&&abs(z-v.z)<v.h)
}
function sync15(){
 for(const v of env.bulk15)if(v.flag)v.mesh.visible=!s.flags[v.flag]
 for(const p of env.points){
  if(p.when15){p.off=!p.when15();if(p.actor)p.actor.visible=!p.off}
  if(p.lid){openBox5(p,!!s.flags[p.id]);if(!s.flags[p.id])p.name=p.label15}
 }
}
function apron15(a,x,z,w,d,color,y=.012){
 const o=block5(a.scene,color,w,.021,d,x,y,z);return o
}
function marker15(a,x,z,c=0xeca33c){
 const y=a===lands[1]?landY(x,z):0
 for(let i of [-1,1]){
  block5(a.scene,0x3c3d38,.12,1.48,.12,x+i*.966,y+.705,z)
  block5(a.scene,c,.183,.29,.174,x+i*.966,y+1.28,z,true)
  for(let j=0;j<3;j++)block5(a.scene,c,.137,.116,.145,x+i*.966,y+.196+j*.325,z)
 }
 block5(a.scene,0x343938,2.14,.19,.146,x,y+1.59,z)
 for(let j=-2;j<=2;j++)block5(a.scene,c,.127,.156,.16,x+j*.299,y+1.59,z+.016).rotation.z=-.37
}
function makeDistrict15(id,spec){
 const {type,out,name}=spec,w=29,h=23,scene=new T.Scene()
 const a=lands[id]={room:id,scene,name,district15:true,points:[],gates:[],people:[],stakes:[],noCars:new Set(),box:[1,27,1,21],obstacles:[],blockers:[],bulk15:[],raw:{w,h,solid:'0'.repeat(w*h)}}
 scene.background=new T.Color(out?0x504a3e:0x141c22)
 scene.add(new T.HemisphereLight(type==='snow'?0xe1f5ff:0xfff5e2,0x937663,out?1.85:1.26))
 const sun=new T.DirectionalLight(type==='snow'?0xbcd8ff:out?0xffe7bf:0xc7e0fa,out?2:1.66)
 sun.position.set(-4,8,5);scene.add(sun)
 const tex=txt[type==='road'||type==='interior'?'pave':type==='mine'?'cracked_earth':'dirt_path'].clone()
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(6,5);tex.needsUpdate=true
 node(scene,new T.PlaneGeometry(w+1,h+1),new T.MeshLambertMaterial({map:tex,color:terrain15[type]}),14,-.018,11).rotation.x=-PI/2
 const rockiness=type==='mine'||out
 const rim=new T.InstancedMesh(geometry('rock_big'),material('rock_big'),112)
 const size=rim.geometry.boundingBox.getSize(new V())
 let n=0
 for(let x=0;x<w;x++)for(let z=0;z<h;z++)if(x===0||x===28||z===0||z===22){
  if(!rockiness)continue
  dummy.position.set(x,-.25,z);dummy.rotation.set(0,x*14+z*7,0)
  dummy.scale.set(1.57/size.x,(.81+.64*abs(sin(x*15+z*8)))/size.y,1.58/size.z);dummy.updateMatrix();rim.setMatrixAt(n++,dummy.matrix)
 }
 rim.count=n;if(n)scene.add(rim)
 const bulk=(x,z,W,D,H,c,flag)=>{
  const b=block5(scene,c,W,H,D,x,H/2,z)
  a.bulk15.push({x,z,w:W/2+.15,h:D/2+.15,flag,mesh:b})
  return b
 }
 const stone=0x64564d,iron=0x3c4b4e,rust=0x904729,ivory=0xc4b492
 const art=foundry10('district15/'+id,(p,s)=>{
  const b=(...args)=>p('slab',...args)
  if(out){
   b(0x746e60,14,.005,11,3.65,.028,22)
   b(0x746e60,14,.006,11,28,.028,3.3)
   for(let j=1;j<27;j+=2){
    if(abs(j-14)>2)b(ivory,j,.022,11,.93,.009,.061)
    if(j<22&&abs(j-11)>2)b(ivory,14,.022,j,.063,.009,.83)
   }
   for(let x of [1,27])for(let z of [4,9,14,19]){
    s(iron,[x,0,z],[x,2.62,z],.081);b(iron,x,2.5,z,.9,.07,.071)
    if(z<19)for(let i of [-1,1])s(0x332929,[x+i*.33,2.5,z],[x+i*.33,2.5,z+5],.021)
   }
  }else{
   for(let j of [-1,1]){
    b(iron,14,.544,11-j*11,29,1.117,.86);b(iron,14+14*j,.521,11,.77,1.044,22)
    for(let z=1;z<=21;z+=3){
     b(stone,14+13.72*j,.712,z,.47,1.491,.48)
     b(0xfc9251,14+13.49*j,1.241,z,.066,.17,.253,0,0,0,true)
    }
    for(let l=0;l<2;l++)s(l?rust:iron,[14+13.237*j,1.443-l*.21,.23],[14+13.237*j,1.443-l*.21,21.63],.174)
    for(let x=1;x<28;x+=2)b(0xb89344,x,.014,11+10.3*j,.19,.025,.486,0,-.46)
   }
  }
  function building(x,z,metal){
   bulk(x,z,5,2.8,1.29,metal)
   b(0x443d37,x,1.325,z,5.35,.18,3.03)
   for(let j=0;j<15;j++)b(rust,x-2.32+j*.33,1.45,z,.307,.076,3.07)
   for(let j of [-1,1]){
    b(iron,x+1.47*j,.853,z+1.419,1.29,.58,.081)
    for(let u of [-1,1])b(0xe5bb77,x+1.47*j+.285*u,.866,z+1.47,.506,.47,.05)
   }
   b(iron,x,.591,z+1.422,.933,1.18,.04)
   p('rod',iron,x+1.62,1.78,z-.78,.153,1.42,.153)
   b(0xd4bb85,x+.69,1.627,z+.34,1.28,.35,.94)
   for(let j=-2;j<3;j++)b(iron,x+.69+.184*j,1.807,z+.35,.092,.012,.704)
  }
  if([240,244,248,251].includes(id)){
   building(7.5,7,0xc19d77);building(21,7,0x917763)
   for(let z of [14,16,18])for(let x of [2,26]){
    s(0x5b4636,[x,0,z],[x,1.166,z],.147)
    for(let j=0;j<4;j++)p('bolt',type==='sand'?0xa18845:j%2?0x687731:0x6f8c40,x+.349*sin(j*1.57),1.055+j*.173,z+.328*cos(j*1.57),1.174,1.033,1.26)
   }
  }
  if(id===241){
   for(let i of [4,9,19,24])for(let z of [7,12,17]){
    bulk(i,z,2,1,.47,iron);b(0xcac6ae,i,.517,z,2.11,.193,1.059)
    b(0xeee1ba,i-.682,.658,z,.54,.196,.875)
    b(0x63766a,i+.436,.648,z,1.08,.089,1.09)
    for(let j of [-1,1])b(iron,i-1,.496,z+j*.488,.064,1.017,.056)
   }
   for(let j of [0,1])b(0xdc492f,14,.953,.451,j?.18:.962,j?.973:.181,.051)
  }
  if(id===242||id===243){
   if(id===242)bulk(14,11,.747,22,1.336,0x596577)
   for(let x of [4,11,17,25])for(let z of [7,14]){
    bulk(x,z,1.33,1.33,1.433,0x73858a)
    for(let j=0;j<5;j++)p('gem',j%2?0xc4dce1:0x88b5c7,x+.46*sin(j*2),1.394,z+.467*cos(j*2),.679,1.04+.886*abs(sin(j)),.651,.37*cos(j),0,-.366*sin(j))
   }
   for(let j=0;j<12;j++)b(0xb1cad1,19+j*.41,.022,18, .37,.034,2.24)
  }
  if(id===244){
   for(let j=0;j<21;j++)b(0x372e29,4+j,.008,16.4+.53*sin(j*.67),1.16,.039,.32+.22*sin(j),0,-.29*cos(j*.67))
  }
  if(id===245||id===246){
   for(let j of [-1,1])b(iron,14+j*.66,.079,11,.088,.105,21)
   for(let z=1;z<22;z++)b(0x69513c,14,.021,z,1.976,.088,.241)
   if(id===246){
    for(let x of [6,22])bulk(x,10,13,1,1.06,stone)
    bulk(14,10,3,1,1.27,0x9f7b5a,'wall15')
    for(let j=0;j<7;j++){
     const o=block5(scene,0x382d24,.096,.268,.057,14+.132*(j%2),.208+j*.17,10.52)
     o.rotation.z=j%2?.52:-.52;a.bulk15.push({x:14,z:10,w:0,h:0,flag:'wall15',mesh:o})
    }
   }
  }
  if(id===247){
   bulk(14,2,16,2.5,1.37,0x417486)
   for(let j=0;j<43;j++)b(j%3?0x89bcc1:0xc0e1da,7+j*.341,1.611,2.951+.189*sin(j),.358,3.244+.46*cos(j),.316)
   for(let x of [4,24])for(let z of [7,15])bulk(x,z,2.6,3,1.2,iron)
  }
  if([249,250,252].includes(id)){
   for(let x of [5,22])for(let z of [4,10,17]){
    bulk(x,z,3.61,2.51,.31,iron)
    for(let j=0;j<11;j++)p(j%3?'rim':'slab',[rust,stone,iron][j%3],x+1.211*sin(j*4),.533+.08*(j%6),z+.72*cos(j*9),.736,1.186,.714,.938*j,.236*j,.996)
   }
   if(id===249)for(let j=0;j<31;j++)s(j%4?iron:0xeeb54b,[8.81,.107,2+j*.284],[11.19,.107,2+j*.284],.258)
  }
  if(id===251){
   for(let i=0;i<7;i++){
    const fire=block5(scene,i%2?0xe55020:0xfc9e21,.341,1.05+.86*abs(sin(i)),.667,20+i*.34,.586,4.35,true)
    fire.rotation.z=.192*cos(i);a.bulk15.push({x:21,z:4.35,w:1,h:.32,flag:'fire15',mesh:fire})
   }
  }
  if(id===253){
   for(let j=-6;j<=6;j++){
    const x=14+j*1.381,z=6-.525*abs(j)
    bulk(x,z,1.32,1.927,1.051,stone)
    p('bolt',0x78644d,x,.989,z,2.188,1.394+1.638*(1-abs(j)/7),2.619)
   }
   p('gem',rust,14,1.89,7.166,1.842,2.41,1.238,1.32)
  }
  if(id===254){
   for(let x of [5,19])bulk(x,7,10,1,1.08,stone)
   for(let x=10;x<=14;x+=.35)bulk(x,7,.131,.165,1.92,iron,'bars15')
   bulk(26,7,5,1,1.08,stone)
  }
  if(id===255)for(let j=0;j<9;j++)b(steel15(),20+.61*j,1.004,4,.15,2.01,.121)
  function steel15(){return 0x49545b}
 })
 scene.add(art)
 return a
}
function frontier15(){
 for(const [id,spec] of Object.entries(district15))makeDistrict15(+id,spec)
 const gate=(i,x,z,t,u,v,kind,lock,hint)=>{
  const a=lands[i],p={...point('route'+t,place(t).split(' · ').at(-1),x,z,1.88),rx:.53,rz:.56,to:t,landing:[u,v],lock15:lock,hint15:hint}
  a.points.push(p);a.gates.push(p)
  if(kind==='lift'){p.id='freight15';stairs5(a,p)}
  else if(kind==='steps')stairs5(a,p)
  else marker15(a,x,z)
  if(mayDrive(i)&&!mayDrive(t)){
   p.onFoot=true;stakes5(a,x,z+.47);p.name+=' · 步行'
  }
  return p
 }
 function road(i,x,z,j,u,v,kind,lock,hint){
  gate(i,x,z,j,u,v+1.28*(v<11?1:-1),kind,lock,hint)
  gate(j,u,v,i,x,z+1.28*(z<11?1:-1),kind)
 }
 road(240,4,3,241,14,20)
 road(242,5,3,243,5,3,'lift')
 road(243,23,18,242,23,18,'steps')
 road(245,14,2,246,14,20,'steps')
 road(249,3,16,250,3,16,'steps',()=>s.flags.belt15,'升降梯需要从井底启动，先踏上传送带')
 road(251,21,3,252,14,20,'steps',()=>s.flags.fire15,'先找到守林人，用水囊扑灭山火')
 road(254,5,3,255,14,20,'steps',()=>s.flags.bars15,'铁门未开')
 function site(i,id,name,x,z,fn,role,when){
  const a=lands[i],p={...point(id,name,x,z),handle15:fn,when15:when}
  if(role){p.actor=makeActor(role,x,z,a,1.12);p.radius15=.37}
  a.points.push(p);return p
 }
 const story=(i,id,n,x,z,role,text)=>site(i,id,n,x,z,()=>sequence('msg.'+id,()=>say(n,text())),role)
 for(let i of [240,244,248]){
  site(i,'dispatch15','悬赏柜台',7.5,9.32,post15,'clerk')
  site(i,'save15','记录员',10.2,9.32,saves,'clerk_blue')
  site(i,'merchant15','北线军需商',21,9.32,()=>storefront7('merchant15'),'trader')
 }
 story(240,'nurse15','值班护士',5,14,'nurse',()=>s.jobs.muscle>=2?'停车场还有辆能开的救护车，别忘取钥匙。':'无敌医院在西北，门很窄。拳手会钻进救护车给自己急救，留点火力等他下车。')
 story(240,'ice15','货运司机',21,14,'worker',()=> '东边中央楼的一层已经冻死了。从西边货梯上去，绕到二楼东南的斜坡下去。')
 story(244,'scout15','巡轨人',18,13,'miner',()=> '脚下这条裂谷偶尔闪过白光，别让它跑了。东南的地铁断了，带一门能开火的主炮去。')
 story(248,'well15','倒班工人',19,14,'worker',()=> '东北的分拣线把我送到井底，还好西面有个梯子。先用烟雾，再接近那堆会动的废铁。')
 story(253,'bird15','荒原哨兵',18,17,'hunter',()=> '石翼南面有三道履带印。三枚铁弹切断三组火控回路。西北犬舍有两只守卫，开门器就在洞口的箱里。')
 function enemy(i,k,x,z,w,fn,when){
  const a=lands[i],p=site(i,'target15',contracts[k]?.boss||'警卫犬',x,z,fn||(()=>encounter15(k)),null,when||(()=>!(s.jobs[k]>=2)))
  p.actor=fieldEnemy13(k,w);p.actor.position.set(x,.036,z);a.scene.add(p.actor);p.h=w*.49+1.09;p.radius15=.51
  if(k!=='dog'){p.huntKey13=k;p.hunt13=p.actor}
  return p
 }
 function car(i,x,z,red){
  const p=site(i,'car15',red?'红狼号':'救护车',x,z,()=>red?wolf15():salvage15(false),null,()=>!s.flags[red?'wolfTaken15':'medTaken15'])
  const u=createTeam()[red?2:1]
  u.kit=red?['165T型炮','15机关炮','ATM导弹','HAL900','red','empty','V48']:['55炮','格林炮','empty','HAL900','buggy','empty','SOL0']
  u.car=red?'红狼号':'救护车';p.actor=vehicle9(u,true)
  const b=new T.Box3().setFromObject(p.actor),span=b.getSize(new V()),c=b.getCenter(new V()),r=2.14/max(span.x,span.z)
  p.actor.scale.setScalar(r);p.actor.position.set(x-c.x*r,.04-b.min.y*r,z-c.z*r);p.radius15=.59;lands[i].scene.add(p.actor)
 }
 enemy(241,'muscle',14,4.5,1.99)
 car(241,21,19,false)
 enemy(242,'mammoth',21,6,3.49)
 function patrol(i,k,test){
  const a=lands[i];a.zone15={k,test,next:k==='runner'?6:2.64}
 }
 patrol(244,'runner',(x,z)=>z>13&&z<19.3&&x>3&&x<24)
 patrol(246,'centipede',(x,z)=>z<9&&s.flags.wall15)
 site(246,'crack15','调查裂壁',14,10.86,crack15,null,()=>!s.flags.wall15)
 function wolf15(){
  if(s.jobs.gomez>=2)return salvage15(true)
  sequence('radio.wolf',async()=>{
   await cameraTo([10,1,10],[3,3,5],.37)
   await say('红狼',s.jobs.valdes>=2?'妮娜还活着？那我得先活着走出这里。':'他们用妮娜的呼号引我下山。电台在复读，炮塔却是热的。')
   await say('红狼','我的右履带断了。绕到水闸那头，别站在三门炮的中间！')
   s.flags.wolfWarn15=true;await restoreCamera(.28)
  })
 }
 site(247,'wolf15','红狼',10,10,wolf15,'hunter',()=>!s.flags.wolfTaken15)
 car(247,8.3,9,true)
 enemy(247,'gomez',16,6,3.07,()=>s.flags.wolfWarn15?encounter15('gomez'):wolf15())
 patrol(250,'dust',(x,z)=>x>7&&z<14)
 site(251,'ranger15','守林人',8,10,()=>sequence('forest',async()=>{
  await say('守林人',s.flags.fire15?'你把那道防火沟救回来了。':'背上这只高压水囊。东面火线后有条往下的坡道，地下的怪物连主炮都打不动。')
  if(!s.flags.fire15)s.flags.water15=true
 }),'ranger')
 site(251,'burn15','山火',21,5.01,()=>{
  if(!s.flags.water15&&!itemCount("消火栓"))return toast('向西侧的守林人领取高压水囊')
  sequence('extinguish',async()=>{
   await cameraTo([21,.6,4],[0,3,4],.34)
   const flame=env.bulk15.filter(o=>o.flag==='fire15')
   await tween(.66,t=>flame.forEach(o=>{o.mesh.scale.y=1-t;o.mesh.position.y=.52*(1-t)}))
   if(!s.flags.water15&&itemCount("消火栓"))s.items["消火栓"]--;s.flags.water15=false;s.flags.fire15=true
   await say('克里夫','火灭了。地面有一道旧货运坡，通向兵工厂。')
  })
 },null,()=>!s.flags.fire15)
 patrol(252,'founder',(x,z)=>z<14)
 patrol(253,'rommel',(x,z)=>z>=8&&z<16&&x>4&&x<24)
 function chest(i,id,x,z,label,grant,when){
  const a=lands[i],p=site(i,id,label,x,z,()=>{
   if(s.flags[id])return toast('已经取走')
   if(when&&!when())return toast('尚未解锁')
   s.flags[id]=true;grant();fx4('chest_open');commit(label)
  })
  treasure5(a,p);p.label15=label;return p
 }
 chest(242,'ivory15',25,3,'象牙折价 · 1150 G',()=>give(1150),()=>s.jobs.mammoth>=2)
 chest(250,'stash15',16,5,'废品箱 · 穿甲弹 × 4',()=>give('穿甲弹',4))
 site(252,'console15','库门终端',9,8,()=>panel('兵工厂控制室','光学库　'+(s.flags.optics15?'已解锁':'已封闭'),[['OPEN',()=>{s.flags.optics15=true;cancel();commit('地下二层光学库已解锁')}],['关闭',cancel]]),'robot')
 // Light lens moved to B2 in discovery16.js.
 chest(254,'key15',6,17,'获得电子开门器',()=>{})
 const dog=()=>fight({boss:'守门犬',group:['dog','dog'],hp:226,winFlag21:'dogs15',onWin:()=>{s.flags.dogs15=true;commit('警卫已解除')}})
 for(let x of [10.7,13.3])enemy(254,'dog',x,11,1.577,dog,()=>!s.flags.dogs15)
 site(254,'lock15','铁栅门',12,7.79,()=>{
  if(!s.flags.dogs15)return toast('警卫犬还在看守铁栅')
  if(!s.flags.key15)return toast('开门器在入口西侧的箱子里')
  sequence('unlock15',async()=>{
   fx4('door')
   const bars=env.bulk15.filter(o=>o.flag==='bars15')
   await tween(.46,t=>bars.forEach(o=>o.mesh.position.y=.96-2*t));s.flags.bars15=true
  })
 },null,()=>!s.flags.bars15)
 enemy(255,'valdes',14,6,1.84)
 site(255,'nina15','妮娜',22,6,()=>sequence('nina',async()=>{
  const x=s.jobs.gomez>=2
  await say('妮娜',s.flags.choice15===0?'你先把我从吊索上放了下来。我记得。':'拉索松开的时候，我以为自己听错了。')
  await say('妮娜',x?(s.flags.wolfTaken15?'我认得那台引擎。把车开回去吧，我会沿信标回家。':'他还在瀑布下等你。别让他一个人守着那辆车。'):'红狼还在去瀑布的路上。告诉他，别相信那道求救信号。')
  s.flags.nina15=true
 }),'girl',()=>s.jobs.valdes>=2)
}
