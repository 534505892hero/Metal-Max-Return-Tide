// Extra floors use the same point, collision and movement system as the main districts.
const floors17=['接待大厅','旧邮局','避难层','备品间','诊疗室','洽谈室','广播间','燃料层','员工宿舍','卷宗库','信号站','应急工房','净水层','病房','配电站','天井','种子库','无线电房','风机层','灯塔机房','系缆台']
const marks17=[0xe09b45,0x75b6ae,0xcc714b,0x7490ba,0x73984e]
function room17(id,name,level,style=0,foot=true){
 const a=makeDistrict15(id,district15[id]={name,type:'interior',foot,out:0})
 const tint=marks17[level%5],steel=0x334449,wood=0x895639
 a.scene.add(foundry10('annex17/'+id,(p,line)=>{
  const b=(...v)=>p('slab',...v)
  for(let x of [1,27]){
   b(tint,x,.81,11,.16,.23,19)
   for(let z=3;z<20;z+=4){
    b(steel,x,1.08,z,.33,2,.66)
    b(0xf0cc86,x,2.16,z,.37,.22,.6,0,0,0,true)
   }
  }
  for(let z=1;z<22;z+=2)b(tint,14,.018,z,.15,.021,.88)
  for(let side of [-1,1]){
   const x=14+side*6,z=side<0?6+level%3:14-level%3
   const vertical=level%2===0,dx=vertical?1.8:5.4,dz=vertical?4.6:1.6
   a.bulk15.push({x,z,w:dx/2+.15,h:dz/2+.15})
   b(steel,x,.2,z,dx,.4,dz)
   for(let j=-1;j<=1;j++){
    const X=x+(vertical?0:j*1.7),Z=z+(vertical?j*1.46:0)
    switch(style){
     case 0:
      b(wood,X,.76,Z,1.53,.82,1.37)
      for(let r of [-1,1])b(steel,X+r*.5,.8,Z,.094,.89,1.42)
      b(0xe1c8a2,X,1.18,Z,.63,.034,.43);break
     case 1:
      b(0x9ea593,X,.5,Z,1.55,.35,1.39);b(0xe9dcbb,X-.45,.76,Z,.46,.18,1.16)
      b(tint,X+.33,.72,Z,.91,.14,1.38);break
     case 2:
      b(steel,X,1,Z,1.47,1.64,1.18)
      for(let k=0;k<5;k++)b(k===0?tint:0x162428,X,1.55-k*.21,Z+.61,1.24,.124,.065,0,0,0,k===0)
      b(0xd8b463,X+.49,1.52,Z+.66,.083,.056,.056,0,0,0,true);break
     case 3:
      p('rod',tint,X,1.03,Z,1.18,1.46,1.18)
      for(let y of [.51,1.57])p('rod',steel,X,y,Z,1.24,.14,1.24)
      p('rod',steel,X,1.8,Z,.58,.19,.58);break
     default:
      b(wood,X,.62,Z,1.61,.59,1.27)
      for(let h=-1;h<=1;h++)p('bolt',h?0x657633:0x829846,X+h*.39,1.08,Z,.73,.81,.87)
    }
   }
   for(let z of [4,18])b(tint,14+side*4,.028,z,4,.025,.11)
  }
  // Floor numerals are cut into the central lane, visible without a new text texture.
  const digits=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg']
  const num=String(level)
  for(let [j,c] of [...num].entries())for(let [i,[X,Z,w,d]] of [[0,-1,1,.15],[.5,-.5,.15,1],[.5,.5,.15,1],[0,1,1,.15],[-.5,.5,.15,1],[-.5,-.5,.15,1],[0,0,1,.15]].entries()){
   if(digits[c].includes('abcdefg'[i]))b(tint,14+X+(j-(num.length-1)/2)*1.6,.035,14+Z,w,.025,d)
  }
 }))
 return a
}
function districts17(site){
 const floor=f=>[340,276,279,...Array.from({length:17},(_,i)=>341+i),278][f-1]
 for(let f=1;f<=20;f++){
  const i=floor(f)
  if(!lands[i])room17(i,'科罗纳 · '+f+'F '+floors17[f-1],f,[0,2,1,3,4,1,2][f%7])
 }
 road16(257,19,3,340,14,20,'steps')
 road16(340,14,3,276,14,20,'steps')
 for(let f=3;f<=20;f++){
  const x=f===20?10:f%2?24:4
  const pair=road16(floor(f),x,3,floor(f+1),x,20,'steps',f===20?()=>s.flags.lift16:null,'塔顶防火门断电，先回二楼东侧竖井送电')
  if(f===20){pair[1].name='返回 20F'}
 }
 // The stair path is optional. Once available, the shaft remains a shortcut.
 const notes=[
  [1,'来访簿','二楼东侧，莫莉在等人。左边是通往高层的安全梯。竖井送电后，可从井底直接上顶楼。'],
  [4,'双印凭条','一份物资，盖了两个红印。守库的人用铅笔写着「有一份要送到病房」。'],
  [7,'气象电报','东岸起雾。十一层留有一组旧信号，十八层的发报机还活着。'],
  [9,'下铺的纸条','妹妹，你要是先醒来就往上走。我把一盆豆苗藏在十七层。'],
  [11,'引航频率','三短，一长。灯塔机房收到过同样的呼号。'],
  [14,'查房单','最后一位病人今天下楼了。请把四层的存货留给后来的人。'],
  [17,'豌豆苗','叶背别着一枚铜扣。两个人的名字刻在同一面，背面写着「去东港」。'],
  [18,'发报机','耳机里有人在数拍子。'],
  [20,'雾灯继电器','继电器铜片完好。西边直梯另有供电，二楼能下到配电竖井。']
 ]
 for(let [f,label,body] of notes)site(floor(f),'memo17_'+f,label,18,6,()=>{
  const F=s.flags,flag='memo17_'+f
  if(f===18&&!F.memo17_11)return toast('没有引航频率 · 先在 11F 调谐')
  if(f===20&&!F.memo17_18)return toast('缺少回电 · 先到 18F 发送呼号')
  panel(label,body+(F[flag]?'\n已收录。':''),[[f===18?'发送三短一长':f===20?'点亮航灯':'抄录',()=>{
   F[flag]=true
   if(f===20)F.beacon17=true
   cancel();commit(f===20?'东渡口传来一声长笛。找船长听听消息。':f===18?'收到回电，去 20F 点亮航灯':'已记录')
  }],['离开',cancel]])
 })
 for(const [f,item] of [[5,'参丸'],[6,250],[8,'修理包'],[10,420],[12,'钢靴'],[13,'喷雾剂'],[15,'烟雾'],[16,610],[19,'人参']]){
  const key='supplies17_'+f
  site(floor(f),key,'应急箱',21,6,()=>{
   if(s.flags[key])return toast('箱子已空')
   if(typeof item==='string'&&stock6(item)>=99)return toast('行囊已满')
   give(item);s.flags[key]=true;fx4('chest_open');sync15();commit('取得 '+item+(typeof item==='number'?' G':''))
  },'box')
 }
 site16(340,'keeper17','值班员',11,10,()=>sequence('tower17',()=>say('值班员',s.flags.beacon17?'你听，隔岸的汽笛回了一声。船长在东渡口等你。':s.flags.bridge16?'桥放下了。楼梯还在，十一、十八、二十层的旧航灯线路值得查查。':'东梯井通往配电间。下去送电，就能直达楼顶。要找旧物资，走二层西北角。')),'clerk')
 room17(359,'东京塔 · 2F 人偶廊',2,2)
 room17(360,'东京塔 · 3F 休息室',3,1)
 room17(361,'东京塔 · 4F 检修台',4,3)
 road16(265,6,4,359,14,20,'steps')
 road16(359,24,3,360,24,20,'steps')
 road16(359,6,4,361,6,20,'steps')
 road16(361,21,4,301,14,20,'lift')
 site16(361,'relay17','检修员',12,10,()=>sequence('relay17',()=>say('检修员',s.flags.survey16?'测绘图收在地图里，随时能查。':'电梯在东北角。到五层找测绘员，要记得带回他的图。')),'worker')
}
// A small three-dimensional river set is shared by the two crossings. No video downloads.
let river17
function stageRiver17(bridge){
 if(!river17){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.1,120)
  scene.background=new T.Color(0xc9d8d9);scene.fog=new T.Fog(0xc9d8d9,18,48)
  scene.add(new T.HemisphereLight(0xfff4df,0x91aabe,1.74))
  const sun=new T.DirectionalLight(0xffdda6,2.36);sun.position.set(6,12,-4);scene.add(sun)
  const left=new T.Group(),right=new T.Group(),barge=new T.Group()
  scene.add(left,right,barge);left.position.set(-6,.53,0);right.position.set(6,.53,0)
  scene.add(foundry10('river17',(p,line)=>{
   const b=(...v)=>p('slab',...v)
   b(0x346475,0,-.21,0,90,.4,90)
   for(let j=0;j<96;j++)b(j%2?0x568795:0x497c85,5.67*sin(j*7),0,-21+32*(j/96),.43+.49*(1+cos(j*3)),.03,.062)
   for(let n of [-1,1]){
    b(0x897b5f,n*19,.02,0,26,.73,60)
    b(0x444946,n*14,.435,0,16,.14,4.2)
    for(let j=-8;j<9;j++){
     b(0x514d42,n*6.3,.22,2.15*j,.69,.72,2.09)
     if(abs(j)>1){
      const h=1+abs(1.61*sin(j))
      p('bolt',j%2?0x75714c:0x576143,n*(7.2+1.38*abs(cos(j))),h*.62,j*2,2.5,2*h,3)
      b(0x574431,n*9.35,h,j*2,.32,h*2,.32)
      p('bolt',0x635e38,n*9.35,h*2,j*2,2.72,3.4,2.72)
     }
    }
    for(let z of [-2.1,2.1]){
     b(0x343f40,n*6.3,2,z,.55,3.91,.58)
     for(let k=0;k<6;k++)b(k%2?0xb98935:0x343f40,n*6.3,.79+.33*k,z,.57,.32,.6)
     b(0xffbc52,n*6.3,4,z,.44,.35,.44,0,0,0,true)
    }
   }
   for(let i=-10;i<=10;i++)p('bolt',0x65665a,3*i,.3,-24+sin(i)*4,7,4+6*abs(sin(i*4)),6)
  }))
  for(const [g,d] of [[left,1],[right,-1]]){
   g.add(foundry10('leaf17/'+d,(p)=>{
    p('slab',0x534d41,d*3,0,0,6,.19,4)
    for(let j=0;j<15;j++)p('slab',j%3?0x77746b:0x918370,d*(.2+j*.4),.11,0,.378,.091,3.87)
    for(let z of [-1.92,1.92]){
     for(let j=0;j<6;j++)p('slab',0x813f2a,d*(j+.5),.49,z,.117,.84,.128)
     p('slab',0x974a2f,d*3,.86,z,6,.13,.14)
     p('slab',0x3f4139,d*3,-.12,z,6,.4,.17)
    }
   }))
  }
  barge.add(foundry10('ferry17',(p,line)=>{
   const b=(...v)=>p('slab',...v)
   b(0x282e31,0,.19,0,5.78,.59,3.27);b(0xa44a31,0,.4,0,5.86,.18,3.33)
   for(let j=-8;j<=8;j++)b(0x9c734e,j*.333,.54,0,.32,.15,3.26)
   b(0xf4cca0,-1.9,1.17,-.65,1.28,1.22,1.31);b(0x30545a,-1.9,1.43,-.65,1.32,.44,1.38)
   b(0x404b4e,-1.9,1.88,-.65,1.53,.15,1.65);p('rod',0x3a4346,-2.48,2.17,-.93,.3,1.41,.3)
   for(let n of [-1,1])for(let j=-2;j<=2;j++){
    p('rim',0x202529,j,.49,n*1.68,.63,.63,.18,PI/2)
    p('rim',0x454544,j,.49,n*1.69,.37,.37,.21,PI/2)
    p('rim',0x202321,j,.49,n*1.7,.29,.29,.23,PI/2)
    line(0xbfa47a,[j-.08,.69,n*1.78],[j,.75,n*1.45],.038)
   }
   for(let i of [-1,1]){
    for(let j=0;j<9;j++)b(j%2?0x272d2e:0xd19539,2.83*i,.63,.34*(j-4),.12,.04,.34)
    for(let j of [-2.7,-1,1,2.7])p('rod',0x4c5250,j,.94,i*1.52,.058,.77,.058)
    line(0x794533,[-2.7,1.31,i*1.52],[2.7,1.31,i*1.52],.052)
   }
   b(0xfdc35c,-1.92,2.02,-.58,.21,.18,.21,0,0,0,true)
   b(0x3e4444,-1.91,1.29,.021,.092,1.02,.037)
   for(let j of [-1,1])b(0xc5dbd2,-1.91+j*.41,1.49,.022,.35,.067,.035)
   line(0x282826,[-1.8,1.84,-.9],[-1.8,3.48,-.9],.04);b(0xe14a28,-2.13,3.26,-.9,.68,.35,.054)
  }))
  river17={scene,camera,barge,left,right}
 }
 const r=river17
 r.left.visible=r.right.visible=bridge;r.barge.visible=!bridge
 r.camera.aspect=innerWidth/innerHeight;r.camera.updateProjectionMatrix()
 cut.scene=r.scene;cut.camera=r.camera
 return r
}
async function lower17(){
 await fade(true,.13)
 const r=stageRiver17(true)
 r.left.rotation.z=1.26;r.right.rotation.z=-1.26
 r.camera.position.set(6,7,16*max(1,1.43/r.camera.aspect));r.camera.lookAt(0,2,0)
 await fade(false,.18)
 await tween(1.62,t=>{r.left.rotation.z=1.26*(1-smooth(t));r.right.rotation.z=-r.left.rotation.z;r.camera.lookAt(0,2-1.6*t,0)})
 fx4('door');await pause(.38);await fade(true,.16);delete cut.scene;delete cut.camera;await fade(false,.18)
}
function crossing17(gate){
 sequence('cross17',async()=>{
  await fade(true,.13)
  const r=stageRiver17(false),dir=s.area===308?1:-1,ride=rigs.find((v,i)=>s.team[i]?.ride)
  const leader=ride||rigs.find((v,i)=>s.team[i]?.joined&&s.team[i].hp)||rigs[0]
  // Reparent the complete skeleton for the trip. A shallow clone still follows its bones on shore.
  const model=ride?ride.car:leader.hero,home=model.parent,pos=model.position.clone(),rot=model.rotation.clone(),scale=model.scale.clone(),visible=model.visible
  cut.clean.push(()=>{home.add(model);model.position.copy(pos);model.rotation.copy(rot);model.scale.copy(scale);model.visible=visible})
  r.barge.add(model);model.visible=true;model.position.set(.53,.631,0);model.rotation.set(0,PI/2,0)
  if(ride){
   model.scale.setScalar(1)
   const extent=new T.Box3().setFromObject(model).getSize(new V())
   model.scale.setScalar(min(3.26/max(extent.x,extent.z,.1),2.6))
  }else model.scale.setScalar(1.85)
  r.barge.rotation.y=dir===1?0:PI
  const show=t=>{
   const x=dir*blend(-3.08,3.08,smooth(t))
   r.barge.position.set(x,.039*sin(t*15),0);r.barge.rotation.z=.017*sin(t*12)
   r.camera.position.set(x*.68+3.3,4.6,9.4*max(1,1.31/r.camera.aspect));r.camera.lookAt(x*.82,.69,0)
  }
  show(0);await fade(false,.16);await tween(s.flags.crossed17?.82:1.95,show);await fade(true,.18)
  s.flags.crossed17=true
  return ()=>transfer7(gate)
 })
}
function heights17(){
 feedback17()
 for(const [i,to] of [[308,258],[258,308]]){
  const g=lands[i].gates.find(p=>p.to===to);g.ferry17=true;g.name='轮渡 · '+place(to)
 }
 const captain=lands[308].points.find(p=>p.id==='crew162'),prior=captain.handle15
 captain.handle15=()=>{
  if(!s.flags.beacon17)return prior()
  return sequence('horn17',async()=>{
   const f=s.flags;f.crew162=true
   if(!f.ferry16)return say('船长','雾灯亮了！还有一件事，帮我把栈桥那伙人赶下去。')
   if(f.horn17)return say('船长','今夜货舱满了。那对兄妹也在船上，靠岸就能回家。')
   if(await say('船长','你修好了雾灯。这趟船的运费分你一份。',['收下运费','下次再来']))return
   f.horn17=true;give(1800);await say('船长','1800 G，点清。去桥边听听，我替那对兄妹鸣过笛了。')
  })
 }
 for(const [i,label] of [[362,'2F 清洗槽'],[363,'3F 压缩线'],[364,'4F 油料库'],[365,'5F 回收实验室']]){
  room17(i,'有机废料场 · '+label,i-360,i===363?2:3)
  road16(i===362?249:i-1,i%2?4:18,3,i,i%2?4:18,20,'steps')
 }
 for(const [i,title,body] of [[362,'清洗班长','升降机停在井底。分拣台的黄黑履带还在转，上去就能下井。'],[363,'拣料人','别靠窗，井底那家伙听得见金属响声。试试用烟雾遮住它的眼。'],[364,'库管员','上层的研究员留了几瓶试剂。别拿明火靠近油桶。']]){
  site16(i,'shift17',title,19,7,()=>sequence('shift17',()=>say(title,s.jobs.dust>=2?'压实井总算安静了。有人回车间复工，明天我也去。':body)),'worker')
 }
 const chem=goods['浓缩甲基']?'浓缩甲基':'烟雾'
 const chest=site16(365,'solvent17','密封箱',18,6,()=>{
  if(s.flags.solvent17)return toast('封条已经拆过')
  if(stock6(chem)>96)return toast('至少腾出三个位置')
  give(chem,3);s.flags.solvent17=true;sync15();commit('取得 '+chem+' × 3')
 });chest.radius15=.5;chest.label15=chest.name;treasure5(lands[365],chest)
 room17(366,'救济中心 · 避险病区',6,1,false)
 room17(367,'救济中心 · 沉降泵站',4,3,false)
 road16(274,24,3,366,24,20,'steps')
 road16(275,4,3,367,4,20,'steps')
 site16(366,'records17','病区看护',18,6,()=>sequence('records17',async()=>{
  const f=s.flags
  if(f.record17)return say('病区看护',f.warn17?'水泵转了。地下的病人今晚可以用上净水。':'拿我的工牌去应急电源旁边的泵站，别忘了先通电。')
  if(await say('病区看护','楼下还有人在等干净的水。你肯去应急电源西面的泵站吗？',['接过工牌','先看看别处']))return
  f.record17=true;await say('病区看护','贴着蓝漆管走。那个老泵工只认工牌，不认人。')
 }),'nurse')
 site16(367,'pump17','老泵工',18,6,()=>sequence('pump17',async()=>{
  const f=s.flags
  if(f.warn17)return say('老泵工','水压正常。楼上的人说，谢谢。')
  if(!f.record17||!f.on16)return say('老泵工',!f.record17?'缺病区的工牌，档案库东边的病区有人值班。':'先去隔壁的配电室送电。')
  if(await say('老泵工','管道里全是锈。先排污再送水，还是直接送水？',['排污再送水','直接送水','再等等'])!==0)return say('老泵工','得先把管道冲干净。再想想吧。')
  if(stock6('喷雾剂')>=99)return say('老泵工','腾个位置吧，药瓶得带上去。')
  await shake(.32);f.warn17=true;give('喷雾剂');await say('老泵工','阀门开了。带一瓶喷雾剂走吧，给你的队友用。')
 }),'worker')
}

// Town services have their own purpose. Returning after a handover uses the same flags as the garage.
function feedback17(){
 const at=(i,k)=>lands[i].points.find(p=>p.id===k)
 for(const [i,role] of [[306,'桥务员'],[307,'报务员']]){
  const q=at(i,'radio16');q.name=role;delete q.when15
  q.handle15=()=>sequence('dispatch17',()=>say(role,i===306?
   (s.flags.beacon17?'昨晚塔尖的灯一直亮着，过河的人再不用摸黑了。':'科罗纳十一层留着雾灯频率。去十八层发报，再上二十层合闸。'):
   (s.flags.ferry16?s.flags.horn17?'船长留了回信。兄妹俩在对岸安顿下来了。':'船开了。雾灯亮着的话，船长会留一份运费给你。':'三个人轮流守着码头。水手在西，领航员在中间，船长最靠北。')))
 }
 at(328,'assist16').handle15=()=>sequence('aid17',async()=>{
  const who='急救员'
  if(await say(who,'伤员可以在这里免费包扎。失去生命体征的同伴，请送回拉多。',['治疗伤员','先不用']))return
  const lost=crew().reduce((n,u)=>n+(u.hp?u.maxhp-u.hp:0),0)
  if(lost){await flash(.22);refill(s,false)}
  await say(who,lost?'处理完了。全队恢复 '+lost+' HP。':'检查过了，能行动的人都没有受伤。')
 })
 const callbacks=[
  [240,'nurse15',()=>s.flags.medTaken15,'多亏你把车开出来。药品放在车尾的担架下面，出车前记得备好。'],
  [240,'ice15',()=>s.jobs.mammoth>=2,'冰库的货梯在动了。下一站是东海岸，五号车缺两样零件。'],
  [244,'scout15',()=>s.jobs.runner>=2,'昨夜没有白光。往东南下地铁，带足炮弹。'],
  [248,'well15',()=>s.jobs.dust>=2,'总算可以重新开工。五楼有间旧实验室，想去就从分拣台东侧上楼。'],
  [253,'bird15',()=>s.jobs.rommel>=2,'沙地上的旧车辙快被风填平了。那支车队今天平平安安过去了。'],
  [257,'notice16',()=>s.flags.hull16_5,'海边那副车架有了去处。这里的打捞商还收旧零件。'],
  [258,'notice16',()=>s.flags.drain16,s=>s.flags.hull16_4?'排水工说夜里听见了发动机，装甲车又上路了。':s.flags.fish16?'井下的水清了。去镇中央找守车人拿钥匙。':'水退了。下到集污池，留意那条大鱼。'],
  [259,'notice16',()=>s.flags.survey16,'塔上又有人发图了。北陆测绘图也标了沿路营地。'],
  [260,'notice16',()=>s.flags.fire15,'山火灭了。别把旧地窖和西北库房搞混，重型坦克在西北。'],
  [261,'notice16',()=>s.flags.hell16,s=>s.flags.noah16?'北门值夜的人回来了。这次轮到你回家了。':'闸门开了。进中心时记得留一发主炮弹。'],
  [262,'notice16',()=>s.flags.noah16,'河面上照不见警报灯了。天一亮，我们就把小船推下水。'],
  [263,'notice16',()=>s.flags.m1_bought,'旧楼门口那块卖车牌子摘下来了。下次经过，别忘了检查重炮的弹数。'],
  [303,'notice16',()=>s.team[2].joined,'酒馆里给英格丽特留了座。向北去沿海荒野（200，152），路口通往北陆。'],
  [258,'watch16',()=>s.flags.permit16&&!s.flags.hull16_4,'钥匙在你手里，车就在身后。去车旁确认接收。']
 ]
 for(const [i,key,done,line] of callbacks){
  const q=at(i,key),original=q.handle15
  q.handle15=p=>done()?sequence('after17',()=>say(key==='notice16'?'向导':q.name,typeof line==='function'?line(s):line)):original(p)
 }
 // Old anonymous contacts used the same unrelated four-lens hint indoors.
 const locals=[
  [13,'梳妆台','绒布盒上还留着一圈浅浅的压痕。','mekki_ring_returned','戒指回到了绒布盒里。'],
  [16,'出库单','装备在一楼结账。楼上架子后的旧箱子很久没人碰过。'],
  [18,'窗边望远镜','沿着海岸看过去，旧工厂东边冒着黑烟。','factory_claimed','厂门外有一行新轮印。'],
  [19,'邻居','学校在镇里。孩子们正在为院里的纪念像攒钱。','pobo_statue_unveiled','今天孩子们第一次在雕像下面合了影。'],
  [21,'酒馆留言簿','有人在页脚画了张去海边找机械师的地图。','cliff_joined','克里夫留了言，说他总算坐上了战车。'],
  [26,'捐款簿','孩子们在为校门前的雕像筹款，找教室里的老师就好。','pobo_statue_unveiled','捐款一栏已经结清。校门外，孩子们的名字刻在石座上。'],
  [29,'大宅管家','上层的客人爱清静。楼梯就在屋内。'],
  [31,'休息室留言','一楼调车，改造要找车间师傅。要是车子停在荒野，先把地图位置记下来。'],
  [36,'酒桌','桌上有人用刀尖刻了道分数线。酒保擦了三遍也擦不掉。','bar_stood','倒下的椅子扶正了。桌底还粘着一枚压扁的瓶盖。'],
  [38,'按摩价目板','双手发麻，找按摩师。请先下车，10 G 一位。'],
  [39,'楼顶天线','远处有断续的呼号，听起来像在数潮汐。'],
  [117,'帆布包','一卷旧扳手，一张机械师学徒的合照。','cliff_joined','照片背面写着「出门在外，记得照顾好朋友的车」。'],
  [121,'价签','商队就地收购，卖之前先确认行囊里的余量。'],
  [145,'工艺图','三楼签字，交车台验收。空车出厂，第一次补装甲别忘了。','factory_claimed','本批次交接完毕，货梯恢复通行。'],
  [146,'交车台','先把车间清出来，再找社长签字。','factory_claimed','许可已核销。要下楼，走车辆升降台。'],
  [147,'旧车广告','车主留了口信，现金交易，报价可以商量。','m1_bought','广告上盖了个红章。已售。'],
  [148,'积灰的信笺','信封的邮戳来自麦基镇。字迹被水洇开了一半。'],
  [149,'墙上箭头','内部通道尽头是上层。铁门另一侧有人值班。'],
  [151,'楼梯告示','楼上夜间常有撞柜门的声音。','cupboard_alien_defeated','门上新贴了一张纸条。楼上已经安全。'],
  [153,'门卫本','地下遗迹的锁得用钥匙打开。','lock153','锁芯已经撤下，门可以反复通行。'],
  [154,'地下记录仪','指针不停地晃动。信号来自白塔的方向。'],
  [216,'守门日志','钥匙交接处在通道里。','lock216','通道已经解除封锁。'],
  [219,'帐篷告示','这里是商队内帐。采购时记得给返程留下补给。'],
  [222,'阁楼相册','这张全家福里，远处的波布镇还有一大片菜畦。']
 ]
 for(const [id,who,before,flag,after] of locals){
  const q=at(id,'hub');if(!q||q.handle15)continue
  q.name=who
  q.handle15=()=>current()?.map===id&&current().point==='hub'?chapterTalk():sequence('local17',()=>say(who,flag&&s.flags[flag]?after:before))
 }
}
