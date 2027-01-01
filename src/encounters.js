const contactKey=p=>p.ref||p.id
async function attachCast(){
 await Promise.all(Object.keys(CAST.meta).map(async id=>{castModels[id.slice(5)]=await loadMesh(id)}))
 for(let [area,id,x,z,name,role,val] of EVENTS.actors){
  const a=lands[area],p={...point(id,name,x,z,1.48),event:true,val}
  a.points.push(p)
  if(id==='cliff'||id==='fighter')p.actor=await recruitActor(id==='cliff'?1:2,x,z,a)
  else if(role==='dog'){p.actor=fieldEnemy13('dog',1.38);a.scene.add(p.actor);p.actor.position.set(x,.012,z)}
  else if(role)p.actor=makeActor(role,x,z,a,1.04)
  else if(id.startsWith('box'))treasure5(a,p)
  else if(id==='locked')makeGate4(area,p,a)
  else if(id==='shutter'){p.actor=new T.Group();a.scene.add(p.actor);p.actor.position.set(21,0,19);for(let n=0;n<5;n++)node(p.actor,new T.BoxGeometry(3,.29,.16),new T.MeshStandardMaterial({color:0x496272}),0,n*.31+.16,0)}
  else if(id==='fox'||id==='M1'||id==='jeep'){
   const u=createTeam()[0]
   if(id==='M1')u.car='M1'
   if(id==='jeep')u.kit=['empty','格林炮','empty','HAL900','buggy']
   p.actor=vehicle9(u,true);p.actor.name='player_tank'
   if(id==='fox')p.actor.getObjectByName('gun1')?.removeFromParent()
   p.actor.position.set(x,.014,z);p.actor.scale.setScalar(1.38)
   a.scene.add(p.actor);a.blockers.push({o:p.actor,x,z,r:.71,h:1})
  }
  else if(id==='statue'){p.actor=makeActor('hunter',x,z,a,1.85);p.actor.traverse(o=>{if(o.isMesh)o.material=new T.MeshLambertMaterial({color:0xb5ac94})})}
  else if(id==='garden'){
   p.actor=new T.Group();a.scene.add(p.actor);p.actor.position.set(x,.04,z)
   for(let i=-2;i<=2;i++)node(p.actor,new T.BoxGeometry(1.23,.09,.16),new T.MeshLambertMaterial({color:0x98603d}),0,0,i*.21)
  }else if(id==='poster'||id==='portrait'){wallPoster24(a,p,area)}else if(id!=='bed'){
   const machine=id.startsWith('coin'),tall=machine||id==='closet'||id==='locked',trunk=id.startsWith('box'),drawer=id.startsWith('drawer')
   const h=tall?1.48:drawer?.27:.49
   p.actor=node(a.scene,new T.BoxGeometry(tall?.78:.61,h,tall?.6:.41),new T.MeshStandardMaterial({color:machine?0x377282:trunk?0xa25930:0x806044}),x,h/2,z)
   node(p.actor,new T.BoxGeometry(.41,.08,.05),new T.MeshBasicMaterial({color:machine?0x75e7ff:0xeebf62}),0,h*.14,tall?.32:.22)
  }
 }
 for(let [i,key,ref,role,name] of [[3,'home','3_1','girl','姐姐'],[2,'garage','2_0','mechanic','爸爸'],[5,'inn','5_1',null,'旅馆老板'],[10,'clinic','doctor',null,'治疗台'],[11,'house','journal',null,'记录终端']]){
  let a=lands[i],p=a.points.find(v=>v.id===key)
  Object.assign(p,{ref,event:true,name})
  if(role)p.actor=makeActor(role,p.x,p.z,a,1.09)
 }
 const t=lands[116].points.find(p=>p.id==='cliff');t.ref='116_2'
 const d=lands[139].points.find(p=>p.id==='139_0')
 d.name='警卫犬';installResidents17()
}
function syncCast(){
 syncPass21()
 syncRental18()
 if(s.area===3)keepsakes17()
 if(env.district15)sync15()
 for(const p of env.points)if(p.hunt13)p.hunt13.visible=!(s.jobs[p.huntKey13]>=2)
 if(foxMG){foxMG.visible=!s.flags.fox_mg_taken&&!s.flags.fox_claimed;foxMG.position.copy(foxMG.userData.dock11)}
 const f=s.flags
 for(let p of env.points)if(p.event){
  const k=contactKey(p)
  p.off=!!(k==='shutter'&&f.fox_gate_open||k==='jeep'&&f.factory_claimed||k==='statue'&&!f.pobo_school_helped||k==='fighter'&&s.team[2].joined||k==='M1'&&f.m1_bought||k==='116_2'&&s.chapter>2||k==='fox'&&s.chapter>=2||k==='139_0'&&s.chapter>=2||k==='locked'&&f['lock'+s.area])
  if(k==='139_0'&&f.fox_safe){p.name='登上蚊式';p.x=p.lx=21;p.z=p.lz=21}
  else if(k==='139_0'){p.name='警卫犬';p.x=p.lx=20;p.z=p.lz=23}
  if(p.actor){
   if(k==='116_2'){p.x=p.lx=p.actor.position.x=f.cliff_seen?3:10;p.z=p.lz=p.actor.position.z=f.cliff_seen?14.9:5}
   if(k==='fighter'){p.actor.rotation.z=f.bar_story===2&&!f.bar_stood?-1.4:0;p.actor.position.y=p.actor.rotation.z?.24:.02}
   if(k==='147_0'){p.originX??=p.x;p.x=p.lx=p.originX+(f.m1_bought?.92:0);p.actor.position.x=p.x}
   if(k==='9_0'){p.originX??=p.x;p.actor.position.x=p.x=p.lx=p.originX+(f.tunnel_elder_moved?.65:0)}
   if(k==='pot')p.actor.position.x=p.x+(f.inn_pot_moved?.7:0)
   if(k==='shutter')p.actor.children.forEach((o,i)=>o.position.y=.16+i*.31)
   p.actor.visible=k==='locked'||!p.off&&!(k==='139_0'&&f.fox_safe);if(k==='locked')gatePosition(p,p.off?1:0)
   if(k.startsWith('box'))openBox5(p,!!f['box.'+s.area+'.'+k])
  }
 }
}
function choosePoint(p){
 const matches=env.points.filter(q=>reach6(q)).sort((a,b)=>dist(a)-dist(b))
 if(matches.length>1&&dist(p)>.42){
  return panel('附近','选择要交谈的人或调查的物品。',matches.map((q,i)=>[q.name+'　'+q.x+','+q.z,()=>{cancel();interact(q)}]))
 }
 interact(p)
}
function openingRestore(){enter(3,2.73,9);return opening()}
function memories(){
 let items=Object.entries(s.items||{}).filter(([,v])=>v>0).map(([k,v])=>k+' × '+v)
 const notes=[['home_departed','离家，成为猎人'],['sister_towel_taken','姐姐的抽屉'],['fox_safe','红狼解围'],['fox_home','爸爸赠送修理包'],['cliff_joined','克里夫同行'],['mekki_ring_returned','送还结婚戒指'],['pobo_statue_unveiled','学校的谢礼'],['bar_story','奥多酒吧'],['cupboard_alien_defeated','衣柜异形'],['m1_bought','购入 M1']].filter(([k])=>s.flags[k]).map(v=>v[1])
 panel('行囊与见闻',(items.join('　')||'行囊还是空的')+'\n\n'+notes.join('　·　')+'\n在家休息 '+(s.flags.mornings||0)+' 次',[['返回',bag]])
}
const itemCount=k=>s.items?.[k]||0
function give(k,n=1){
 if(typeof k==='number'){s.g+=k;return}
 if(k==='回复药'||k==='恢复药')s.med+=n
 else if(k==='修理包')s.parts+=n
 else if(['tank','gear','armor','shells'].includes(goods[k]?.type))s.loot[k]=(s.loot[k]||0)+n
 else{(s.items??={})[k]=itemCount(k)+n}
}
async function npcTalk(who,k){
 const f=s.flags,row=DB.speakers[k]
 if([8,36].includes(s.area)&&!talks6.has('rumor25')&&!row?.intro){talks6.add('rumor25');return say(who,rumor25())}
 if(s.area===0&&s.chapter>=4&&!talks6.has('home25'+k)){talks6.add('home25'+k);return say(who,f.noah16?'昨天夜里，全镇的人第一次睡了个安稳觉。':'自从炮声停了，送菜的卡车又肯走北路了。')}
 if(!row)return say(who,'……')
 if(row.intro)await speak(who,row.intro)
 if(k==='17_2'&&f.pobo_statue_unveiled)return say(who,'看到十字路口的石像了吗？护目镜是我凿的，凿坏了三块石头呢！')
 const extra=lineAfter17(k),id=extra||resolveLine(k,row)
 talks6.add(k)
 if(k==='10_1'&&performance.now()-arrived<850)return speak(who,'05:2F')
 if(extra&&!DB.talk[id])return say(who,extra)
 if(id&&DB.talk[id])return speak(who,id,k==='117_0'&&!s.team[1].joined?{同伴1:'克里夫'}:{})
 if(!row.intro)return say(who,'……')
}
async function inn(mekki=false){
 let who='旅馆老板',price=20
 if(mekki){
  const i=await say(who,line('06:36'),['普通间 10 G / 人','上等间 30 G / 人','离开'])
  if(i===2)return
  price=crew().length*(i?30:10)
 }
 if(await say(who,line('06:0C')+'\n'+line('06:39',{数字:price}),['睡一觉 · '+price+' G','离开']))return
 if(s.g<price)return speak(who,'06:29')
 if(prefs6.whisper)await say(who,rumor25());await speak(who,'06:3C');await fade(true,.5)
 s.g-=price;for(let u of crew())if(u.hp)u.hp=u.maxhp
 s.flags.hour=7;await pause(1.75);await fade(false,.5)
 await say(who,line('05:3F')+'\n存活队员的体力已回满。')
}
async function medic(who,massage=false){
 if(massage){
  await speak(who,'06:0D')
  if(await say(who,line('06:5F'),['按摩 10 G','离开']))return
  if(s.g<10)return speak(who,'06:57')
  const i=await say(who,line('06:59'),[...crew().map(u=>u.name),'取消']),u=crew()[i]
  if(!u)return
  if(!u.hp)return say(who,'这位已经失去了生命迹象，快送去拉多找明奇博士。')
  s.g-=10;const numb=!!u.numb;u.numb=false;await flash()
  return speak(who,numb?'06:5D':'06:58',{主角:u.name})
 }
 if(await say(who,line('06:08'),['接受治疗','离开']))return
 if(crew().every(u=>!u.hp||u.hp===u.maxhp))return say(who,'检查过了，能活动的队员都很健康。')
 await flash();refill(s,false);return say(who,'治疗完成。存活队员的体力都恢复了。')
}
async function drawers(p){
 const o=p.actor,z=o.position.z
 await tween(.24,t=>o.position.z=z+.32*(1-(1-t)**3))
 if(p.id==='drawerC'&&!s.flags.sister_towel_taken){
  const towel=temp(node(env.scene,new T.BoxGeometry(.48,.13,.3),new T.MeshLambertMaterial({color:0xfde1e2}),p.x,.32,p.z+.28))
  await tween(.35,k=>towel.position.y=.32+.73*k)
  await say('调查','找到了姐姐的毛巾！')
  give('姐姐的毛巾');s.flags.sister_towel_taken=true;towel.visible=false
 }else await say('调查',p.id==='drawerA'?'衣服叠得整整齐齐。':p.id==='drawerB'?'里面放着几本旧笔记。':'抽屉里已经空了。')
 await tween(.2,t=>o.position.z=z+.32*(1-t))
}
async function chest(p){
 let key='box.'+s.area+'.'+p.id
 if(s.flags[key])return say('调查','箱子已经空了。')
 if(((p.val==='万能钥匙'&&s.area===152)||[153,216].includes(s.area))&&!s.flags['lock'+s.area])return say('调查','箱子在锁住的房间内。先向知情人打听钥匙。')
 fx4('chest_open');await tween(.38,k=>p.lid.rotation.x=-1.84*smooth(k))
 const txt=typeof p.val==='number'?p.val+' G':p.val
 await say('调查','找到了'+txt+'！');give(p.val);s.flags[key]=true
}
async function school(who){
 if(s.flags.pobo_school_helped)return say(who,line('06:6A')+(s.flags.pobo_statue_unveiled?'孩子们还在轮流擦那座石像呢。':'请到镇里的十字路口，孩子们有件礼物要送给你。'),[],'06:6A')
 if(await say(who,line('06:56'),['是','否'],'06:56'))return speak(who,'06:19')
 const left=max(1,530-(s.flags.donation||0))
 const i=await say(who,'修校舍还差 '+left+' G　持有 '+s.g+' G',['1 G','10 G','100 G','补足 '+left+' G','取消'])
 if(i===4)return speak(who,'06:19')
 const price=min(left,[1,10,100,left][i])
 if(price>s.g)return speak(who,'06:57')
 s.g-=price;s.flags.donation=(s.flags.donation||0)+price
 if(s.flags.donation>=530)s.flags.pobo_school_helped=true
 await speak(who,'06:31');await say(who,s.flags.pobo_school_helped?'筹齐 530 G 了！请你到镇里的十字路口来。':'又攒下 '+price+' G，还差 '+(530-s.flags.donation)+' G。')
}
async function unveil(){
 const o=idPoint('statue').actor
 if(!s.flags.pobo_statue_unveiled){
  const [x,z]=[o.position.x,o.position.z]
  const cloth=temp(node(env.scene,new T.BoxGeometry(1.3,2.5,1.2),new T.MeshLambertMaterial({color:0x922d31}),x,1.21,z))
  for(let i=-2;i<=2;i++)temp(makeActor(i?'pupil':'clerk_blue',x+i,z+2,env,.86)).rotation.y=Math.PI
  await cameraTo([x,1,z],[0,3.4,6.7],.58)
  await say('波布镇','老师和学生们早就等在十字路口了。大家扯住布角，数到三，一起往下拉。')
  await tween(.72,t=>{cloth.scale.y=1-.99*t;cloth.position.y=1.21*(1-t)})
  await flash();await say('玛利老师','屋顶补好了，桌椅也够坐了。孩子们说，要让每个进镇的人都认识'+s.team[0].name+'。')
  s.flags.pobo_statue_unveiled=true;await restoreCamera()
 }
 await say('铭牌',s.team[0].name+'\n路过此地，留下一间学校。\n波布学校全体师生 立')
}
function dispatchEventPoint(p){
 return sequence(contactKey(p),async()=>{
  if(p.actor&&DB.speakers[contactKey(p)])p.actor.rotation.y=Math.atan2(s.x-p.x,s.z-p.z)
  if(p.id==='home')return s.team[0].hp?sleepAtHome():npcTalk('姐姐','3_1')
  return sceneAction(p)
 })
}
async function garageDuel(p){
 if(s.flags.fox_claimed)return
 if(p.id==='139_0'&&!s.flags.fox_safe&&await say('警卫犬',line('05:97')+'\n要靠近它吗？',['上前','退开'],'05:97'))return speak('警卫犬','05:99')
 if(s.chapter===0){s.flags.skippedMiner=true;s.completed.push(BOOK[0].id);s.chapter=1;refresh()}
 if(!s.flags.fox_safe){
  s.flags.fox_seen=true;await interceptDog(p)
  return ()=>fight({duel:true,story:BOOK[1],group:['dog']})
 }
 if(s.tow)return say('蚊式','请先完成牵引，再来领取战车。')
 const hero=onStage()
 await walkActor(hero,21,21,.19);hero.visible=false
 const r=idPoint('fox').actor;r.position.set(21,0,21);r.scale.setScalar(1.35);r.visible=true
 fx4('41');await say('蚊式','发动机启动。副炮已被取走，装甲为 0 SP，可以直接驾驶。')
 s.x=21;s.z=21
 return ()=>mission(BOOK[1])
}
async function cliff(p){
 if(s.chapter<2){await speak('克里夫','05:20');await speak('克里夫','05:6B');return}
 if(s.chapter!==2)return
 const local=s.team.findIndex(m=>m.owned&&(m.ride||m.park?.area===116&&dist(m.park)<5))
 if(local<0)return speak('克里夫','05:6B')
 if(!s.flags.cliff_seen)await greetAtGarage(p,local)
 if(!s.flags.cliff_asked){
  if(await say('克里夫',line('05:5B'),['是','否'],'05:5B'))return speak('克里夫','05:5D')
  s.flags.cliff_asked=true;await speak('克里夫','05:5C')
 }
 await speak('克里夫','05:6E')
 if(await say('克里夫',line('05:5E'),['是','否'],'05:5E')){
  const id=s.flags.cliff_declined17?'05:61':'05:60';s.flags.cliff_declined17=true
  return speak('克里夫',id)
 }
 await speak('克里夫','05:5F')
 await walkActor(p.actor,s.x,s.z,.4)
 return ()=>mission(BOOK[2])
}
async function bar(p){
 if(s.team[2].joined)return
 const f=s.flags
 if(!f.bar_story){
  await film('bar_1')
  await fade(true,.16)
  const g=lands[34].gates.find(g=>g.to===36)
  enter(34,g.x,g.z+1.25)
  const girl=temp(await recruitActor(2,s.x+.83,s.z-1.1,env))
  await fade(false,.3);await walkActor(girl,s.x+.62,s.z,.42);await shake(.26)
  await speak('英格丽特','0F:18');await walkActor(girl,g.x,g.z,.55)
  f.bar_story=1;return
 }
 if(f.bar_story===1){
  await film('bar_2');await shake(.31)
  await tween(.41,t=>{p.actor.rotation.z=-t*1.4;p.actor.position.y=.24*t})
  await pause(.47);f.bar_story=2;return
 }
 if(!f.bar_stood){
  await tween(.68,t=>{p.actor.rotation.z=(t-1)*1.4;p.actor.position.y=.24*(1-t)})
  facing(p.actor,s.x,s.z);f.bar_stood=true
 }
 await speak('英格丽特','0E:34',{同伴2:s.team[2].name});fx4('levelup')
 await say('英格丽特','英格丽特加入了队伍！')
 if(s.chapter===4)return ()=>mission(BOOK[4])
 f.bar_story=3;recruit6(s,2)
}
async function talkFather(){
 if(!s.team[0].hp)return npcTalk('爸爸','2_0')
 if(!s.flags.fox_claimed)return speak('爸爸','05:16')
 if(!s.flags.fox_home){s.flags.fox_home=true;s.parts+=2;await say('爸爸','获得 修理包 ×2')}
 await speak('爸爸','10:26',{},false)
 return dad7
}
async function dig(p){
 if(s.team[0].ride)return say('白薯地','先下车再来耕地。')
 if(await say('白薯地',line('05:4D'),['是','否']))return
 const o=p.actor
 await tween(.65,t=>o.rotation.y=Math.sin(t*Math.PI)*.18)
 await speak('调查','05:4E')
 if(!itemCount('结婚戒指')&&!s.flags.mekki_ring_returned&&Math.random()<.25){
  await speak('调查','05:50');await flash(.25);give('结婚戒指');return say('调查','找到了结婚戒指！')
 }
 await speak('调查','05:4F')
}
async function returnRing(who){
 if(s.flags.mekki_ring_returned)return speak(who,'05:54')
 if(!itemCount('结婚戒指'))return speak(who,'05:40')
 if(await speak(who,'05:51'))return
 await speak(who,'05:53');give('结婚戒指',-1);give('宝石镜');s.flags.mekki_ring_returned=true
 s.lenses=min(4,s.lenses+1);await speak(who,'0E:81')
}
async function modelDeal(){
 if(s.team[0].loan)return say('卖车人','先归还出租战车。')
 if(s.flags.m1_bought)return speak('卖车人','0B:BF')
 if(!s.team[0].owned)return speak('卖车人','07:35')
 if(await say('卖车人',line('0B:9E'),['是','否'],'0B:9E'))return speak('卖车人','0B:A0')
 const offer=await bidPrice()
 if(!offer)return
 if(offer>s.g)return speak('卖车人','06:29')
 if(Math.random()>=(offer>=70000?1:offer>=60000?.08:offer>=50000?.05:0))return speak('卖车人','07:75')
 const m=idPoint('M1')
 s.g-=offer;s.flags.m1_bought=true
 s.spares.push({...newChassis('M1',0,830),ride:false,waiting:false,tune:6,park:{area:s.area,x:m.x,z:m.z,dir:0}})
 const seller=idPoint('147_0');if(seller?.actor)await walkActor(seller.actor,seller.x+.92,seller.z,.46)
 syncCast();moveArt(.016,false)
 await say('卖车人','M1 艾布拉姆斯已交付。')
}
async function useMachine(p){
 if(p.val==='frog')return frogRace()
 const v=EVENTS.vendors[p.val]
 if(!v)return say('售货机','这台机器暂时缺货。')
 return vending5(v,p)
}
async function sceneAction(p){
 const k=contactKey(p),who=p.name,f=s.flags,row=DB.speakers[k]
 if(k==='2_0')return talkFather()
 if(['8_0','21_0','36_0'].includes(k))return taproom17()
 if(k==='28_0')return decoration17()
 if(k==='25_6')return engine17()
 if(k==='33_1')return rental(!!s.team[0].loan)
 if(k==='35_0')return inn()
 if(k==='38_2')return medic(who,true)
 if(k==='24_0')return bountyNotice()
 if(k==='148_0'&&await speak(who,'0E:B5')!==0)return
 if(k==='32_0')return ()=>upgradeGarage22()
 if(['2_3','22_0','32_2'].includes(k))return ()=>station22(p)
 if(['22_2','25_7','32_1'].includes(k)){
  if(!fleet().some(u=>u.owned))return say(who,'把需要检修的战车带来，我才能检查零件。')
  return ()=>garage()
 }
 if(vendor7(k))return ()=>storefront7(k)
 if(k==='shutter')return say('车库北闸','厚重的卷闸门没有把手。电缆从门框通向车库里面。')
 if(k==='control')return s.z<19.5?say('车库电脑','请从车库内部操作。'):gateLift()
 if(k==='pot'){if(!f.inn_pot_moved){await walkActor(p.actor,p.x+.7,p.z,.34);f.inn_pot_moved=true}return say('调查','陶罐下面有一道浅浅的划痕。')}
 if(k==='jeep'){
  if(s.tow)return say('交车员','先解除牵引，再交接车辆。')
  if(!f.factory_permit)return say('交车员','这辆车要有社长的许可才能开走。')
  if(f.factory_claimed)return
  if(await say('交车员','接收 02 号吉普？原车保留，空闲队员优先驾驶。',['交车','暂时不用']))return
  if(!accept6(p))return say('交车员','请先归还借车并留出停车空间。')
  return say('交车员','吉普已启动。格林炮可用，空主炮槽，装甲 0 / 580。')
 }
 if(k==='poster'||k==='portrait')return ()=>warrant24(p.poster24)
 if(k==='11_1')return bountyNotice()
 if(k==='2_2')return deposit()
 if(k==='1_0'&&s.flags.hour===7&&s.flags.mornings)return speak(who,'05:3F')
 if(k==='bed')return say('床铺','回家休息，先跟姐姐打声招呼。')
 if(k.startsWith('drawer'))return drawers(p)
 if(k.startsWith('box'))return chest(p)
 if(k.startsWith('coin'))return useMachine(p)
 if(k==='garden')return dig(p)
 if(k==='13_1')return returnRing(who)
 if(k==='26_5')return school(who)
 if(k==='statue')return unveil()
 if(k==='138_0'){
  await npcTalk(who,k);f.fox_signal=true
  if(!s.chapter)return ()=>mission(BOOK[0])
  return
 }
 if(['139_0','fox'].includes(k))return garageDuel(p)
 if(k==='116_2')return cliff(p)
 if(k==='fighter')return bar(p)

 if(k==='10_0'||k==='doctor'||row?.service==='医')return s.flags.casualties?.length&&s.area===10?reviveScene():medic(s.area===10?'明奇博士':who)
 if(['5_2','14_1','20_1'].includes(k))return medic(who,true)
 if(k==='5_1'||row?.service==='宿')return inn(k==='14_0')
 if(k==='journal')return say('记录终端','请找旁边的记录员登记旅程。')
 if(row?.rom==='D000'||who==='记录员')return ()=>saves(p)
 if(k==='9_0'){
  if(f.tunnel_elder_moved)return speak(who,'05:2D')
  await npcTalk(who,k)
  await speak(who,'05:2C');await walkActor(p.actor,p.x+.65,p.z,.42);f.tunnel_elder_moved=true;return
 }
 if(k==='113_3'){
  if(northOpen21())return speak(who,'05:3E')
  if(await say(who,line('05:3B'),['是','否'],'05:3B'))return speak(who,'05:3D')
  if(!f.fox_claimed)return speak(who,'05:3C')
  f.lookout_open=true;return speak(who,'05:3E')
 }
 if(k==='146_3'){
  if(!f.factory_permit&&await speak('社长','0E:0B')===0)f.factory_permit=true
  if(f.factory_permit)return speak('社长','0E:0D')
  return
 }
 if(k==='conveyor')return say('工厂','传送带可以反复搭乘。请把战车留在止车桩外。')
 if(k==='M1'||k==='147_0')return s.tow?say('商人','请先解除牵引。'):modelDeal()
 if(k==='closet'){
  if(f.cupboard_alien_defeated)return say('衣柜','柜子里已经没有动静。')
  await speak('调查','05:74')
  await tween(.72,t=>p.actor.rotation.z=sin(t*36)*.12);p.actor.rotation.z=0;await shake(.24)
  return ()=>fight({...contracts.alien,contract:'alien'})
 }
 if(k==='152_0'){
  const giveKey=f.cupboard_alien_defeated&&!f.dock_key_given
  const lines=itemCount('万能钥匙')?['AA','A8','A9']:f.dock_key_given?['A7','A8','A9']:giveKey?['A6','A7','A9','A8']:['A5']
  for(const ref of lines)await speak(who,'0B:'+ref)
  if(giveKey){give('钥匙');f.dock_key_given=true;await say('调查',line('05:03',{物品:'钥匙'}))}
  return
 }
 if(k==='locked'){
  if(!itemCount('万能钥匙')&&!(s.area===152&&itemCount('钥匙')))return say('门锁','门锁着，推不动。')
  const master=itemCount('万能钥匙')
  if(!master)give('钥匙',-1)
  await say('门锁',master?'用万能钥匙打开了门锁。':'钥匙对上了。锁芯锈得厉害，拧开以后钥匙拔不出来了。')
  fx4('door_steel');await tween(.5,t=>gatePosition(p,smooth(t)))
  f['lock'+s.area]=true;return
 }
 if(k==='lens')return lensBench()
 if(k==='lockbox')return deposit()
 if(k==='224_1'||k==='224_2')return rental(k==='224_2')
 return npcTalk(who,k)
}
async function deposit(){
 const i=await say('保管员','已寄存 '+(s.bank||0)+' G',['寄存 100 G','取回 100 G','离开'])
 if(i===2)return
 if(i===0&&s.g<100||i===1&&!(s.bank>=100))return say('保管员','余额不足。')
 const amount=i?-100:100;s.g-=amount;s.bank=(s.bank||0)+amount
 await say('保管员','已寄存 '+s.bank+' G。')
}
async function rental(back){
 if(s.tow)return say('租车柜台','请先完成牵引。')
 const u=s.team[0]
 if(back){
  if(!u.loan)return say('还车柜台','没有待归还的吉普。')
  if(!atService(u)||disabled(u))return say('还车柜台','请先将借车停在店外，若停驶要先修好。')
  if(!await say('还车柜台','归还蓝色吉普，取回原车吗？',['归还','取消']))giveBack()
  return
 }
 if(!u.owned)return say('租车柜台','先取得自己的战车。')
 if(u.loan&&(!disabled(u)||s.firstLoanSlot!=null))return say('租车柜台','已借出吉普，请先到右侧柜台还车。')
 const lot=loanLot5()
 if(!lot)return say('租车柜台','门前车位已满，请先移车。')
 if(await say('租车柜台',u.loan?'仅限停驶救援。战斗奖金抽取一成，修好后两辆都要归还。':'蓝色吉普，配格林炮。战斗奖金抽取一成，不能改装。原车保留在备用位。',['租用','取消']))return
 rescueLoan(lot)
 await say('租车柜台',lot.area===0?'蓝色吉普停在帐篷右边的路上。靠近按 1 上车，回这里就能还车。':'吉普停在'+(lot.area===303?'奥多镇':'波布镇')+'店外道路（'+lot.x+'，'+lot.z+'）。出门找到蓝色车，靠近按 1 上车。')
}
function facing(o,x,z){o.rotation.y=Math.atan2(x-o.position.x,z-o.position.z)}
async function gateLift(){
 fx4('garage_shutter')
 if(s.flags.fox_gate_open)return say('车库电脑','北闸已开启。')
 const shutter=idPoint('shutter').actor
 await cameraTo([21,.48,19.4],[0,4.4,6],.45)
 await tween(1.33,t=>shutter.children.forEach((o,i)=>o.position.y=.16+i*.31+clamp((1.33*t-i*.2)/.53,0,1)*(1.54-i*.29)))
 await shake(.16);s.flags.fox_gate_open=true;shutter.visible=false
 await pause(.3);await restoreCamera(.45)
}
async function bountyNotice(){
 return ()=>board()
}
async function reviveScene(loss=false){
 const doc='明奇博士',ids=[...new Set(s.flags.casualties||[])]
 if(!ids.length)return medic(doc)
 if(!loss){
  const i=await say(doc,line('06:69'),[...ids.map(n=>s.team[n].name),'离开'])
  if(i===ids.length)return
  ids.splice(0,ids.length,ids[i])
 }
 await say(doc,'别碰那根线！上回接反了，病人醒了，冰箱却开始说话。')
 await resurrection7(ids)
 await say(doc,ids.map(i=>s.team[i].name).join('、')+'，听得见吗？很好！这回冰箱也没意见。')
 s.flags.casualties=s.flags.casualties.filter(i=>!ids.includes(i))
 await say(doc,line('06:67'),[],'06:67');await restoreCamera()
 if(loss)return ()=>{enter(0,11,12);toast('救援回镇，任务保留')}
}
const plantChecks={144:[[11,36,1,2],[11,21,1,2],[21,31,2,1],[25,26,1,1]],145:[[14,17,1,1],[9,23,2,1]]}
const belts={144:[[[14,36],[14,35],[26,35],[26,32],[25,32],[25,34]],[[25,23],[25,22],[16,22],[16,16],[30,16],[30,15]]],145:[[12,26],[11,29],[9,32]].map(([x,z])=>[[x,z],[18,z],[18,z+1]])}
function fieldEvent(){
 if(meetCliff())return true
 if(s.area===1&&roadEvent6())return true
 if(s.area===139&&s.chapter<=1&&!s.flags.fox_safe&&!s.team[0].ride&&round(s.x)>=19&&round(s.x)<=25&&round(s.z)>=20&&round(s.z)<=24){dispatchEventPoint(idPoint('fox'));return true}
 if(s.area===17&&s.flags.pobo_school_helped&&!s.flags.pobo_statue_unveiled&&dist(idPoint('statue'))<3){sequence('school.unveil',unveil);return true}
 if(!plantChecks[s.area])return false
 const col=round(s.x),row=round(s.z)
 for(const [x,z,w,h] of plantChecks[s.area]){
  const flag='alarm.'+s.area+'.'+x+'.'+z
  if(col<x||col>=x+w||row<z||row>=z+h||s.flags[flag])continue
  sequence(flag,async()=>{
   await shake(.31)
   return ()=>fight({factory:true,group:alarm6(x,z),winFlag21:flag,onWin:()=>{s.flags[flag]=true;commit('警戒解除')}})
  });return true
 }
 const path=belts6[s.area]?.get(cell6(col,row))
 if(!path||driving5())return false
 sequence('factory.belt',async()=>{
  for(let [u,v] of path){
   const a=s.x,b=s.z
   heading=Math.atan2(u-a,v-b)
   await tween(.115,t=>{const x=blend(a,u,t),z=blend(b,v,t);recordStep(hypot(x-s.x,z-s.z));s.x=x;s.z=z;moveArt(.015,false);follow(.4)})
  }
  settle6();assemble()
 })
 return true
}
function alarm6(x,z){
 return x===21||x===14?['factory_eye']:x===25?['factory_eye','factory_hypno','factory_guard','factory_guard']:['factory_eye','factory_eye','factory_guard','factory_guard']
}
