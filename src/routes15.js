// Paper warrants and the kill ledger deliberately have separate settlement times.
const district15={
 240:['罗克镇 · 北线公路','grass',1],241:['无敌医院 · 西病栋','interior',0,1],
 242:['弗里 · 中央楼一层','snow'],243:['弗里 · 二层车道','snow'],
 244:['索鲁西 · 裂谷商营','sand',1],245:['伊甸东南 · 地铁 B1','mine'],246:['废线 · 断层 B2','mine'],
 247:['瀑布下 · 拦水基地','water',1],248:['塔镇 · 圣波可','road',1],
 249:['有机废料场 · 分拣台','interior',0,1],250:['垃圾场 · 压实井底','mine',0,1],
 251:['卡拉 · 东林火场','grass',1],252:['焦土兵工厂 · 地下层','interior'],
 253:['地狱门西南 · 鸟形岩','sand',1],254:['地狱门西北 · 犬舍','mine',0,1],255:['洞底 · 水牢','mine',0,1]
}
for(const [id,[name,type,out,foot]] of Object.entries(district15))district15[id]={name,type,out,foot}
const trail15={
 north:['拉多镇西北矿洞，走到最底层。四个背罐的家伙同时出现。','四兄弟在铁轨上连成一线，一起拧开了背罐。',1000,440],
 ape:['波布东面，沿海堤向战车工厂前进。桥中央有五名蛙人掩护。','海水下面有六道暗流。先切断给首领输液的那五根管子。',3000,189],
 muscle:['罗克镇西北，无敌医院。停车后穿过病房，在手术区尽头找人。','你听见一辆救护车在怠速。拳手挡在车门前，点了点腕上的计时器。',5000,17,241],
 mammoth:['弗里中央楼。西翼搭货梯上二层，绕过冰墙，从东侧坡道下到隔离区。','履带把冰碴推到墙边。两根象牙之间，冷却管开始喷雾。',10000,1,242],
 runner:['索鲁镇西北的西部裂谷，商营以南的裂谷。沿裂缝巡行，发现后尽快截停。','商队以前只见过夜里的头灯，叫它“神秘人”。它冲到面前，你才看清四条机械腿和背上的推进器。',22000,500,244],
 centipede:['从北陆荒野到伊甸东南地铁遗址。到 B2 调查并炮击裂壁，在断层后巡查。','墙里传来密集的金属摩擦声，最后一节尾刃已越过车顶。',32000,1,246],
 gomez:['伊甸以西，绕过商营到瀑布基地。先看红狼的信号，再找匪首。','一面白旗升起来，重炮的三段装填指示灯却依次亮起。',50000,2500,247],
 dust:['塔镇东北垃圾场。徒步走上传送带，沿压实井底搜寻。','一只手从废铁下翻了出来。落下的第一拳，把墙上的压力表打到了底。',81500,5000,250],
 founder:['卡拉镇东。向守林人领取水囊，扑灭山火，走下兵工厂地窖巡查。','一排弹孔只在甲板上留下浅印。密封舱背后有个很小的心跳信号。',99800,3,252],
 rommel:['塔镇西北，地狱门西南的鸟形岩。在石翼以南巡行，备足铁弹。','沙丘在移动。炮塔的三组火控回路同时锁定了车队。',160000,5000,253],
 valdes:['地狱门西北洞穴。徒步打倒两只警卫犬，解锁铁栅，深入水牢。','水牢门口，帕鲁把断路器扣在掌心。妮娜示意你看他身后的拉索。',200000,1,255]
}
for(const [k,[line,story,money,gold,map]] of Object.entries(trail15)){
 const e=DB.ENEMIES[k]
 if(map)contracts[k]={map,name:e.name,boss:e.name,hp:e.hp,group:[k],money}
 else contracts[k].money=money
}
const extras15=['south','alien','king']
const depot15=['消火栓','火瓶','烟雾','穿甲弹','导弹','人参','喷雾剂','钢衣','火焰枪','火箭炮','炮弹·铁弹','炮弹·焰幕弹','暖风机','空调','165T型炮','180高炮','V48','PAGLL']
const loot15={ape:'副炮双发',mammoth:'冷冻炮',gomez:'轨道炮'}
function preview15(b){
 const k=b.j.contract
 if(s.jobs[k]>=2||!trail15[k])return ''
 const hint=loot15[k]?' · '+loot15[k]:k==='muscle'?' · 搜索停车场':k==='valdes'?' · 回到妮娜身边':''
 return '战利金 '+trail15[k][3]+' G'+hint
}
function win15(b){
 const k=b.j.contract
 if(s.jobs[k]>=2||!trail15[k])return
 if(!b.reward)s.g+=trail15[k][3]
 if(loot15[k])give(loot15[k])
 if(k==='gomez')return '基地沉寂了 · 回到红狼身边，领取战车'
 if(k==='muscle')return '停车场的救护车解锁了'
 return '通缉令已盖章 · 回办事处领取 '+contracts[k].money+' G'
}
function path15(k){
 const t=contracts[k].map
 if(s.area===300&&k==='north')return '绕过三组矿架，北侧两口竖井均通往 B4。'
 if(s.area===140&&k==='north')return s.x<19&&s.z>=18?'先从西侧楼梯（15，21）下去，再向北走。':'走中段楼梯（25，13）。东侧矿道已塌方。'
 if(s.area===141){
  if(s.x>18&&s.z>12)return '东侧矿道已塌方。回到（37，25），改走中段楼梯。'
  return k==='north'?'沿西墙绕向东北楼梯（25，7）。':'从中段楼梯（15，16）原路返回。'
 }
 if(s.area===242&&s.x<14&&k==='mammoth')return '西侧货梯（5，3）上二楼。'
 if(s.area===242&&s.x>14&&k!=='mammoth')return '先走东侧坡道（23，18）回二楼。'
 if(s.area===243)return k==='mammoth'?'东南坡道（23，18）下到隔离区。':'走西北货梯（5，3）返回西翼。'
 if(s.area===288&&s.z<=9&&s.z>6&&abs(s.x-14)<1.06&&!s.flags.belt16){
  sequence('belt16',async()=>{
   const x=s.x,z=s.z
   await tween(.62,t=>{s.x=blend(x,14,t);s.z=blend(z,3,t);moveArt(.02,false);follow(.5)})
   await fade(true,.21);s.area=289;s.x=22;s.z=17.66;s.flags.belt16=true
   return ()=>toast('抵达重装库。输送台已停止，返程可直接走坡道。')
  });return true
 }
 if(s.area===249&&k==='dust'&&!s.flags.belt15)return '踏上传送带（10，10），下降到压实井。'
 const route=Journey.regionGraph(lands,s.area,t)||[]
 return route.length?'下一处通道　'+place(route[0].to)+'（'+route[0].x+'，'+route[0].z+'）':'已在目标地区'
}
function board(desk=true,pg=0){
 if(desk&&pay24())return
 ledger24(pg)
}
function post15(){return board()}
function encounter15(k){
 if(battle||s.jobs[k]>=2)return false
 if(district15[s.area]?.foot&&driving5())return false
 const c=contracts[k]
 const begin=()=>fight({...c,contract:k})
 if(s.flags['intro15.'+k]){begin();return true}
 sequence('hunt15.'+k,async()=>{
  const a=env.points.find(p=>p.huntKey13===k)
  if(a&&s.area>=240)await cameraTo([a.x,.74,a.z],[2.2,2.8,4.7],.42)
  await say(c.boss,trail15[k][1])
  if(k==='valdes')s.flags.choice15=await say('帕鲁','要拿走我的赏金，还是要放她走？',['先救人','先缴械'])
  if(a&&s.area>=240)await restoreCamera(.28)
  s.flags['intro15.'+k]=true
  return begin
 })
 return true
}
function salvage15(red){
 const key=red?'wolfTaken15':'medTaken15',boss=red?'gomez':'muscle'
 if(s.flags[key])return toast('已交付车库')
 if(!(s.jobs[boss]>=2))return toast(red?'先解决戈麦斯':'车门锁着，钥匙在病栋深处')
 const u=newChassis(red?'红狼号':'救护车',red?2:1,480)
 u.kit=red?['165T型炮','15机关炮','ATM导弹','HAL900','red','empty','V48']:['55炮','格林炮','empty','HAL900','buggy','empty','SOL0']

 u.maxsp=u.sp=equipment(u).sp;u.ride=u.waiting=false;u.park=null
 s.spares.push(u);s.flags[key]=true
 if(!red)give('人参',2)
 commit()
 panel(u.car+' · 入库',red?'红狼把备用钥匙按进你的手掌。“车交给你。去水牢看看，她还在等消息。”':'后舱搜出两份人参。救护车已送往车库。',[['调度车辆',()=>fleetDesk(true)],['收起钥匙',cancel]])
}
function crack15(){
 const u=s.team.find(v=>v.ride&&!broken(v,0)&&v.kit[0]!=='empty'&&v.shells>0)
 if(!u)return toast('驾驶装有可用主炮的战车，至少带一枚炮弹')
 panel('岩壁裂纹','裂缝后的铁轨一直通往废线。',[['主炮破壁 · 消耗一枚',()=>{
  if(s.flags.wall15||!u.shells)return cancel()
  sequence('breach15',async()=>{u.shells--;fx4('cannon');await shake(.4);s.flags.wall15=true;sync15();await pause(.2)})
 }],['暂不射击',cancel]])
}
function step15(d){
 if(director.active||battle)return false
 if(s.area===288&&s.z<=9&&s.z>6&&abs(s.x-14)<1.06&&!s.flags.belt16){
  sequence('belt16',async()=>{
   const x=s.x,z=s.z
   await tween(.62,t=>{s.x=blend(x,14,t);s.z=blend(z,3,t);moveArt(.02,false);follow(.5)})
   await fade(true,.21);s.area=289;s.x=22;s.z=17.66;s.flags.belt16=true
   return ()=>toast('抵达重装库。输送台已停止，返程可直接走坡道。')
  });return true
 }
 if(s.area===249&&s.z<=7&&s.z>=4&&abs(s.x-10)<1.16){
  sequence('belt15',async()=>{
   const x=s.x,z=s.z
   await tween(.65,t=>{s.x=blend(x,10,t);s.z=blend(z,2,t);moveArt(.02,false);follow(.5)})
   await fade(true,.21);s.area=250;s.x=10;s.z=15;s.flags.belt15=true
   return ()=>toast('传送带把你送到了井底。西侧梯子可返回。')
  });return true
 }
 const a=env.zone15
 if(!a||s.jobs[a.k]>=2||!a.test(s.x,s.z)||env.gates.some(p=>dist(p)<1.48))return false
 if((env.travel15+=d)<a.next)return false
 env.travel15=0;a.next=3+Math.random()*(a.k==='runner'?16:6)
 return encounter15(a.k)
}
