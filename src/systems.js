const goods=DB.shops.items,crew=()=>s.team.filter(u=>u.joined),current=()=>edition22?.questAt(s.chapter)??BOOK[s.chapter]
goods['激光炮']={type:'gear',power:380,action:'laser',unique:true}
const cleanName=k=>k==='empty'?'空槽':k==='MOT1'?'原装发动机':({mosquito:'蚊式',buggy:'沙狐',red:'赤焰'}[k]||k)
const expTable={exp:DB['game.FC_EXP'],hp:DB['game.FC_HP'],pp:DB['party_skills.LEVEL_PP']}
function equipment(u){
 let mass=0
 for(let [i,id] of u.kit.entries())mass+=round((goods[id]?.mass||0)*(1+(u.mods?.[i]||0)*.09))
 if(u.slot25==="轻量")mass=max(0,mass-30)
 const cap=round((goods[u.kit[6]]?.capacity||520)*(1+(u.mods?.[6]||0)*.12))
 return {mass,cap,sp:u.car==="02 号吉普"?max(80,580-round((mass-120)*.45)+cap-580):Math.min(1500,Math.max(80,Math.round(360+(cap-mass-120)*.45)))}
}
function weapon(u,act='gun',i=0){
 let id=u.ride?u.kit[act==='mg'?1:act==='special'?2:0]:u.gun,d=edition22?.item(id)||goods[id]||{}
 let power=(id==='激光炮'?lensPower(s.flags.laser_order):d.power||0)+(u.ride?u.tune*9:u.strength)
 if(u.ride)power=round(power*(1+(u.mods?.[act==='mg'?1:act==='special'?2:0]||0)*.12))
 if(!u.ride&&act==='mg')power=round(power*.52)

 return {id,power,attr:id==='冷冻炮'?'冷冻':id==='轨道炮'?'电磁':['火焰枪','火焰炮','飞龙火'].includes(id)?'火焰':DB['game.WEAPON_ATTRS'][DB['game.WEAPON_ATTR_MAP'][d.action]||'shell']?.name||'炮弹'}
}
function protection(u){
 return u.ride?(u.def||60)+u.tune*6+(u.slot25==="复合甲"?20:0):floor((u.vitality+u.speed)/2)+Object.values(u.armor).reduce((v,k)=>v+(goods[k]?.defense||0),0)
}
function createRun(){
 return {spares:[],nextSerial:0,area:0,x:11,z:12,chapter:0,g:50,med:3,parts:1,team:createTeam(),flags:{},completed:[],choices:{},jobs:{},win:0,loot:{},lenses:0,turbo:false,visit:[]}
}
function refill(d,all=false){
 for(let u of d.team)if(u.joined){
  if(u.hp)u.hp=u.maxhp
 }
}
function award(d,amount,pp){
 let gained=0
 for(let u of d.team)if(u.joined&&u.hp){gained+=grow7(d,d.team.indexOf(u),amount,pp,'战斗');u.pp+=pp;train6(u,d.team.indexOf(u))}
 return gained
}
function addUnit(d,i){
 let u=d.team[i];u.joined=u.owned=true;u.hp=u.maxhp;u.sp=u.maxsp=360;u.ride=mayDrive(d.area);u.waiting=!u.ride
 if(i){grow7(d,i,d.team[0].xp,10,'入队');u.pp+=10}
 if(i===2){u.kit[0]='75炮';u.kit[6]='SOL0'}
 u.maxsp=u.sp=equipment(u).sp
}
function mission(ch,choice=0){
 if(current()!==ch)return
 Journey.advance(s,BOOK,ch.id,(d,t)=>{
  if(t.choices)d.choices[t.id]=choice
  if(t.id==='wrench'&&d.team[0].gun==='弹弓')d.team[0].gun='弩'
  if(t.id==='hound'){if(d.team[0].owned)d.spares.push(depotCar(d.team[0]));Object.assign(d.team[0],snapshotCar(createTeam()[0]));addUnit(d,0);d.flags.fox_claimed=true}
  if(t.id==='mechanic'){recruit6(d,1);d.flags.cliff_joined=true}
  if(t.id==='fighter'){recruit6(d,2);d.flags.bar_story=3}
  if(t.id==='factory'){for(let k of ['尼克','ATM导弹','SOL0'])d.loot[k]=(d.loot[k]||0)+1}
  if(t.id==='lookout')d.flags.batteryDown21=true
  if(d.chapter>=6)for(const [i,u] of d.team.entries())if(u.joined&&u.hp)grow7(d,i,Math.round(80*(d.chapter-4)**2),0,'远征历练')
  if(t.id==='camp'){if(choice)d.parts+=5;else d.med+=6}
  if(t.id==='voices'){for(let k of ['雷电','炮弹·钢弹'])d.loot[k]=(d.loot[k]||0)+(k==='雷电'?1:6)}
  if(t.id==='tower'){if(choice)d.team.filter(u=>u.ride).forEach(u=>u.sp=max(0,u.sp-60));else d.g+=500}
  for(let [i,u] of d.team.entries())if(u.joined&&u.hp&&!(i===1&&t.id==="mechanic"||i===2&&t.id==="fighter")){grow7(d,i,15+8*d.chapter);train6(u,i)}
  if(t.id==='hound'){const car=d.team[0];car.sp=0;car.ride=true;car.faults={};car.park=null;car.waiting=false;car.kit[6]='MOT1';car.maxsp=equipment(car).sp}
 })
 commit()
 if(ch.id==='lookout'&&s.team[2].joined)return mission(BOOK[4])
 if(!current())return credits()
 panel('第 '+s.chapter+' 章完成　·　'+ch.title,ch.after+'\n\n<b>获得 '+ch.reward+' G</b>',[['继续旅程',cancel]])
}
function credits(){
 let a=s.choices.camp===0?'听过预警的人们早已在山顶等候。':'清障车开出的山路，连夜运出了最后一车人。'
 let b=s.choices.tower===0?'车队用手摇风箱撑过了停电的十七分钟。':'猎人们的车载电池并在一起，风井的灯一盏也没灭。'
 let end=s.choices.tide===0
 panel('终章　·　'+(end?'四镇共潮':'河流向东'),'<b>归潮篇完结　·　北境的电台仍在呼叫</b>\n\n'+a+b+'\n\n'+(end?'四把新钥匙被送往四个镇。从此，开闸前要先听到四个地方的人声。':'一周后，第一条新河绕过旧城。搁了半辈子的渡船，第一次不用绞盘就浮了起来。')+'\n\n老爹听完电报，默默把门口的修车牌翻到背面。那里写着「欢迎回家」。\n\n战斗胜利 '+s.win+' 次　到过 '+s.visit.length+' 张地图　找到 '+s.lenses+' 枚镜片。',[['继续自由探索',cancel]])
}
function chapterTalk(){
 const ch=current()
 panel('第 '+(s.chapter+1)+' 章　·　'+ch.title,'<b>'+ch.speaker+'</b>\n'+ch.text+(ch.enemy?'\n\n守敌　'+(ch.boss||'战狗'):''),
 [...(ch.choices||[ch.enemy?'迎战':'继续']).map((text,i)=>[text,()=>ch.enemy?fight({story:ch,group:ch.enemy,hp:ch.hp,boss:ch.boss}):mission(ch,i)]),['稍后再来',cancel]])
}
const contracts={
 south:{map:139,name:'南洞清障',boss:'履带炮塔',hp:260,group:['mm_27','mm_1e'],money:800},
 north:{map:143,name:'水怪四兄弟',boss:'水怪四兄弟',hp:DB.ENEMIES.fire_ape.hp,group:Array(4).fill('fire_ape'),money:1500},
 alien:{map:152,name:'衣柜怪谈',boss:'异形',hp:1500,group:['cupboard_alien'],money:3200},
 ape:{map:1,name:'东岸水鬼',boss:'水鬼',hp:DB.ENEMIES.water_ghost.hp,group:["water_ghost","frogman","frogman","frogman","frogman","frogman"],money:DB.ENEMIES.water_ghost.bounty},
 king:{map:150,name:'荒楼旧王',boss:'重装机蟹',hp:1050,group:['mm_35','mm_32'],money:2800}
}
function interact(p){
 if(p.handle15)return p.handle15(p)
 let id=s.area
 if(p.id==='battery')return current()?.id==='lookout'?battery6():toast('巨炮阵地')
 if(p.event)return dispatchEventPoint(p)
 if(current()?.map===id&&current().point===p.id)return chapterTalk()
 if(p.id==='tank')return toast(s.chapter>1?'蚊式已经入队':'在老爹修车厂领取线索')
 if(p.id==='cache'){
  const supply=({150:'钢盔',152:'PAG80',154:'灵丹',144:'PAG40',145:'手雷',146:'PAG80',153:'参丸',230:'急救箱',231:'PAGLL',233:'传送器'})[id]
  if(Journey.unlock(s,'cache'+id,d=>{if(supply){const inv=['tank','gear','armor','shells'].includes(goods[supply]?.type)?d.loot:(d.items??={});inv[supply]=(inv[supply]||0)+1}})){
   fx4("chest_open");commit(supply?'获得 '+supply:id===148?'旧信提到了麦基镇遗失的结婚戒指。':'空箱，只有积灰。')
  }else toast('已开启')
  return
 }
 if(p.line)return panel('当地居民',p.line.replaceAll('{主角}',s.team[0].name).replace(/\{[^}]*\}/g,'…'),[['道别',cancel]])
 if(p.id==='boss'||p.id==='hunt'){
  let k=Object.keys(contracts).find(k=>contracts[k].map===id),v=contracts[k]
  if(k==='north'&&!(s.jobs[k]>=2))return encounter15(k)
  if(!(s.jobs[k]>=2))return fight({...v,contract:k})
  return toast('目标已经击破')
 }
 if(p.id==='office')return board()
 if(p.id==='teleport')return warp6('时空隧道')
 if(p.id==='house')return saves(p)
 if(p.id==='shop')return toast('请与柜台后的店员交谈')
 if(p.id==='garage')return garage()
 if(p.id==='home')return sequence('home.rest',sleepAtHome)
 if(p.id==='inn')return sequence('overnight',()=>inn(id===14))
 if(id===232&&!current())return credits()
}
function pay(cost,change,next){
 try{Journey.trade(s,cost,change)}catch(e){return toast(e.message)}
 commit('交易完成　−'+cost+' G');next()
}
function pickCrew(title,fn,onlyCars=false){
 if(terminalBag21())return selectCrew21(title,fn,onlyCars)
 panel(title,'选择队员', [...s.team.flatMap((u,i)=>!u.joined||onlyCars&&!u.owned?[]:[[u.name+' · '+(onlyCars?u.car:roles[i]),()=>fn(i)]]),['返回',bag]])
}
function describe(k){
 const v=goods[k]
 if(k==='激光炮')return '激光炮　威力 '+lensPower(s.flags.laser_order)
 if(!v)return cleanName(k)
 if(v.note||v.slot===3)return k+' · '+(v.note||({尼克:'主炮双发',艾米:'超级武器双发',HAL900:'会心率 +5%'})[k]||'标准火控')+'　重 '+v.mass
 if(v.type==='items')return k+' · '+(hp6[k]?hp6[k]+' HP':sp6[k]?sp6[k]+' SP':ammo6[k]?'步战投掷':'随身道具')
 return k+'　'+(v.power?'威力 '+v.power:v.defense?'防御 '+v.defense:v.capacity?'载重 '+v.capacity:v.type==='tank'?(v.double?'双发':'标准火控'):missile(k)?.effect||'特殊弹')+(v.mass?'　重量 '+v.mass:'')
}
function fit(i,k,scope='person'){
 let v=goods[k]
 if(!v||!s.team[i]?.joined||!(scope==='person'?['gear','armor']:scope==='tank'?['tank','shells']:[]).includes(v.type))return toast('人物与战车只能装配各自的装备')
 if(scope==='tank'&&(!nearby5(s.team[i])||v.slot===4))return toast('先靠近战车，底盘不可拆换')
 if(s.team[i].loan&&!['gear','armor'].includes(v.type))return toast('租车不能改装')
 try{Journey.transaction(s,d=>{
  let u=d.team[i],old
  Journey.check(d.loot[k]>0,'库存不足')
  if(v.type==='gear'){old=u.gun;u.gun=k}
  else if(v.type==='armor'){old=u.armor[v.slot];u.armor[v.slot]=k}
  else{
   Journey.check(u.owned,'先取得战车')
   let slot=v.type==='shells'?5:v.slot;Journey.check(!u.mods?.[slot],'请先到车间重置改造');Journey.check(atService(u,d)&&!u.faults?.[slot],"请先召回或维修该零件");old=u.kit[slot];if(old==='MOT1')u.originalEngine8=true;u.kit[slot]=k
   if(+slot===2&&u.se25!=null)u.se25=min(u.se25,seCap25(u))
   let e=equipment(u);Journey.check(e.mass<=e.cap,'超重，先更换发动机')
   u.maxsp=e.sp;u.sp=min(u.sp,u.maxsp)
  }
  Journey.exchange(d.loot,k,old==='empty'||old==='MOT1'?null:old)
 })}catch(e){return toast(e.message)}
 fx4(scope==='tank'?'door_metal':'confirm',.34);commit('装配完成');book5(scope,i)
}
function outfit(i){book5('person',i)}
function garage(){
 const cars=fleet().filter(u=>u.owned)
 if(!cars.length)return panel('战车修理厂','请先把需要检修的战车带来。',[['离开',cancel]])
 const local=cars.filter(u=>atService(u))
 const lines=local.map(u=>u.car+'　'+(faultText(u)||'部件正常'))
 panel('战车修理厂',(lines.join('\n')||'没有战车进厂')+'\n可维修受损部件、调度或召回车辆。装甲和弹药请到补给站加装。',[
 ['车库调度 · 部件维修',()=>fleetDesk(true)],['离开',cancel]])
}
function upgradeGarage22(){
 const options=[]
 s.team.forEach((u,i)=>{
  if(!u.owned||u.loan||!atService(u)||disabled(u))return
  options.push([u.car+' · 底盘与涂装',()=>workshop25(i,upgradeGarage22)])
  u.kit.slice(0,3).forEach((k,j)=>{if(goods[k]?.power&&!u.faults?.[j])options.push([u.car+' · '+k,()=>modify6(i,j)])})
 })
 panel('战车改造工坊',options.length?'可调整火力或减轻重量。改造后需要先重置才能拆卸。':'请带上装有完好武器的自有战车。租车无法改造。',[...options,['离开',cancel]])
}
function skills(i=0){
 const u=s.team[i],text=[],options=[]
 function line(key,costs,name,show){
  const n=u[key],cost=DB['party_skills.'+costs][n]
  text.push(name+'　'+show(u)+(cost?'':' · 已满'))
  if(!cost)return
  options.push([name+' → '+show({...u,[key]:n+1})+'　'+cost+' PP',()=>{
   if(u.pp<cost)return toast('技能点不足')
   if(u[key]!==n)return
   u.pp-=cost;u[key]++;commit();skills(i)
  }])
 }
 for(let car of [false,true]){
  if(car&&i!==0)continue
  const name=car?'战车连击':'步战连击',level=car?2:skills6[i]
  if(u.lv<level){text.push(name+'　Lv '+level+' 解锁');continue}
  line(car?'carSkill':'skill','POWER_COST',name+' · 每击',v=>round(burst7({...v,ride:car})*100)+'%')
  line(car?'carCount':'count','COUNT_COST',name+' · 次数',v=>hits7({...v,ride:car})+' 次')
 }
 if(i===1)line('repair','REPAIR_COST','战地修理',v=>patch7(v)+' SP')
 panel(u.name+'　·　技能点 '+u.pp+' PP',text.join('\n')+'\n\n'+(i===1?'智力和修理等级提高战地修复量。':'步战按战斗等级加成。')+(i===0?'战车连击按驾驶等级加成，每击消耗一枚主炮弹。':''),[
 ...options,...crew().map(m=>[m.name,()=>skills(s.team.indexOf(m))]),['返回',()=>book5('person',i)]])
}
function bag(){book5('person',0)}
function applyRun25(d){
 pendingSave21=false;talks6.clear();s=d;started=true;$('cover').hidden=true
 if(s.chapter>0)s.flags.home_departed=true
 if(s.chapter>1)s.flags.fox_claimed=s.flags.fox_safe=true
 if(s.chapter>4)s.flags.bar_story=3
 if(!s.flags.home_departed&&s.area===3&&s.chapter===0&&s.x===2.73)return openingRestore()
 // A pre-24 save may have removed the formerly optional control module.
 for(const u of [...fleet(),...(s.encounter21?.party||[])]){
  if([22,25,30,32].includes(s.area)&&u.waiting&&u.owned&&u.hp&&!u.park&&!disabled(u)&&(!u.requiresArmor||u.sp>0)){u.ride=true;u.waiting=false}
  u.wear=0
  if(u.owned&&u.kit?.[3]==='empty')u.kit[3]='HAL900'
  if(disabled(u)&&u.ride){u.ride=false;u.park??={area:s.area,x:s.x,z:s.z,dir:0}}
 }
 migratePass21(s)
 enter(s.area,s.x,s.z)
 restoreFrame21()
}
function titleScreen(){
 started=false;keys={};$('cover').hidden=false
 const latest=latest21(),d=latest?.data
 $('resume').hidden=!d
 if(d){$('resume').textContent='继续旅程　·　'+place(d.area)+'　Lv '+d.team[0].lv;$('resume').onclick=()=>restore(d)}
 $('begin').onclick=()=>{
  const start=newStory
  if(!d)return start()
  $('cover').hidden=true
  panel('重新出发','已有手动存档和快速存档会保留。',[['确认开始',start],['返回',()=>{cancel();titleScreen()}]])
 }
 $('archives').onclick=()=>{$('cover').hidden=true;saves()}
}
function nearest(){return env.points.filter(p=>!p.off).reduce((p,q)=>dist(p)<dist(q)?p:q)}
