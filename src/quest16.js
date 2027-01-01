// Main expedition, independent from the Tide branch after the common opening.
// A password is public game knowledge. Reading its note and entering it are separate actions.
const qCodes16=['542397','195874','793266','519982']
const qSides16=['东南','西南','西北','东北']
const qTasks16=[
 ['police16',266,'解除西岗警卫 · 徒步'],['hell16',266,'打开地狱门'],['breach16',267,'炮击正门右侧裂缝'],
 ['note0',268,'读取东南口令'],['gun0',269,'拔除东南巨炮'],['gun1',269,'拔除西北巨炮'],
 ['note1',269,'取回染血手册'],['gun2',270,'拔除东北巨炮'],['gun3',270,'拔除西南巨炮'],
 ['note2',270,'读取西北口令'],['note3',274,'搜寻最后的便笺'],
 ...qSides16.map((d,i)=>['seal'+i,267,'输入'+d+'口令']),
 ['guard16',271,'穿越警戒回廊'],['on16',275,'恢复地库供电'],['noah16',273,'切断诺亚的指令'],['retired16',2,'回家与爸爸谈谈','garage']
]
function goal16(){
 const f=s.flags
 if(s.chapter<6&&!f.noah16&&!f.hell16)return null
 const task=qTasks16.find(([flag])=>(flag==='retired16'?!f.trueEnd16:!f[flag]&&!f.noah16)&&(!/^(gun|note)/.test(flag)||!qSides16.every((_,i)=>f['seal'+i])))
 return task?{title:task[2],map:task[1],point:task[3]||task[0]}:null
}
function retire16(){
 toast('')
 const lines=['你真打算收起猎人证了？','就算明天又有车队求救，也不再追着电台跑了？','手上再沾机油，可就得每天按点来开门了。还愿意？','最后问你一回。你想留在这儿，跟我一起修车？']
 sequence('home16',async()=>{
  const p=idPoint('garage')
  await cameraTo([p.x,.68,p.z],[1.5,2.3,3.8],.32)
  for(const text of lines)if(await say('爸爸',text,['是','我再想想'])){
   await say('爸爸','机油在门边。出门前记得看一眼油压。')
   await restoreCamera(.28);return
  }
  const victory=!!s.flags.noah16
  await fade(true,.44)
  await say('姐姐',victory?'昨晚，几百座城里同时熄了一盏蓝灯。今天早上，我们又听见鸟叫了。':'北边的电台还在响。可不管谁去应答，家里总算不再空着一把椅子。')
  await fade(false,.46)
  await say('爸爸','……那就把这头抬高。来，接住扳手。')
  s.flags.retired16=true;s.flags.trueEnd16=victory
  await restoreCamera(.26)
  return ()=>panel('猎人生涯　·　'+(victory?'熄灯后的清晨':'回家'),(victory?'地球救济中心已停止发布指令。运煤车的孩子把报纸贴在车库门口，头版印着你的名字。':'你把车停回老地方，卸下背包。大荒原还有未完成的事，车钥匙就挂在门边。')+'\n\n讨伐 '+[...huntKeys15].filter(k=>s.jobs[k]>=2).length+' / 11　胜场 '+s.win+'　足迹 '+s.visit.length+' 处\n'+(current()?'南边的城镇仍在等待回音。':'四镇的人们已能自行开闸。'),[['继续探索',cancel],['查看猎人生涯',radio25],['留下开修车铺',()=>{s.flags.garageEnd25=true;panel('晨光下的招牌','你把旧炮筒锯成两截，焊成了招牌的柱子。老爹笑你手艺粗，转身却把备用钥匙递了过来。今天，修车铺有了第二位师傅。',[['继续探索',cancel]])}]],true)
 })
}
function centerCombat16(){
 const oldAction=enemyAction6,oldTick=tick8,oldMechanical=mechanical8
 enemyAction6=function(b,e,m){
  if(!b.j.center16)return oldAction(b,e,m)
  if(!e.echo16)for(let n=1;n<(b.j.volley16||1);n++)b.pending.unshift({from:e.from,echo16:true})
  if(b.j.police16&&!e.echo16){
   const survivors=b.party.flatMap((u,i)=>u.hp?[i]:[])
   e.focus14=survivors.shift()
   for(let i of survivors)b.pending.push({from:e.from,focus14:i,echo16:true})
  }
  return false
 }
 tick8=function(b){
  oldTick(b)
  if(b.j.regen16)for(const m of b.enemies)if(m.hp)m.hp=min(m.cap,m.hp+(b.j.regen16===112?96+floor(Math.random()*33):b.j.regen16===10?8+floor(Math.random()*5):b.j.regen16))
 }
 mechanical8=function(m){return battle?.j.noah16?false:oldMechanical(m)}
}
function defense16(name,unit,hp,power,win,mods={},saved21){
 const group=Array.isArray(unit)?unit:[unit]
 fight({group,boss:name,hp,center16:true,onWin:win,...mods},saved21)
 if(saved21)return
 for(let [j,m] of battle.enemies.entries()){
  m.hp=m.cap=hp;m.damage=power;m.lv=10;m.def=mods.armor16||48
  m.name=name+(group.length>1?' · '+'甲乙'[j]:'')
  delete m.elite14
 }
 drawCombat()
}
function assault16(n=0,saved21){
 const stages=[
  ['电子防壁','mm_2d',690,66,2,0],
  ['守护魔像',['factory_guard','factory_guard'],750,68,1,10],
  ['诺亚 · 蓝核','core',1450,74,3,112],
  ['诺亚 · 红核','core',1620,66,3,112]
 ]
 const [name,key,hp,power,volley16,regen16]=stages[n]
 defense16(name,key,hp,power,()=>{
  if(n<3)return assault16(n+1)
  sequence('silence16',async()=>{
   await flash(.43);await shake(.4)
   s.flags.noah16=true
   await say('接收台','预定清除目标……零。远程连线已断。')
   await say('拉多的短波','这里是修车厂。听得到吗？家里的卷闸门没关。')

  })
 },{volley16,regen16,noah16:n>=2,armor16:n<2?54:79,assaultStage21:n},saved21)
 if(n>=2){
  const emblem=foundry10('center16/halo'+n,(p,line)=>{
   for(let j=0;j<16;j++){
    const a=j*PI/8
    p('gem',n===2?0x4fd8ff:0xff5438,3.15*sin(a),3.3+3.15*cos(a),-.35,.27,.7,.21,0,0,-a,true)
   }
  })
  battle.enemies[0].obj.add(emblem)
 }
}
function quest16(){
 centerCombat16()
 const radioDialogue={
  257:['货运员','冰墙在一楼中间。西边搭梯上二楼，沿车道开到东南角再下去。','冰墙还在，电梯终于能给我们运燃料了。',()=>s.jobs.mammoth>=2],
  258:['潜水工','有人说西面裂谷那东西会逃。先打坏它的驱动，再补一炮。','那只疾行兽的脚印还在。商队这回能赶上日出。',()=>s.jobs.runner>=2],
  259:['修路工','到东南地铁的下层，找一条竖着的裂缝。空着炮膛去可不行。','地铁通了。那边的测绘站还能收到北边信号。',()=>s.flags.wall15],
  260:['巡林员','沿东边的路走，别在林场入口生火。记得带消火栓。','地面塌了。底下那座工厂的库门还通着电。',()=>s.flags.fire15],
  261:['退役炮手','西岗步战，北门带车。去前换好主炮，攒够炮弹，中心机房要连打四场。','破开正门右侧的墙。巨炮装在三、四楼，一楼的四台终端各认一组密码。',()=>s.flags.hell16],
  262:['流浪技师','地狱门西岗只许行人。铁门用电脑开，巨炮的炮座在救济中心的楼上。','你听！北边有鸟在叫。',()=>s.flags.noah16]
 }
 for(const [id,[who,before,after,test]] of Object.entries(radioDialogue))if(lands[id]){
  site16(+id,'survivor16',who,16,12,()=>sequence('report'+id,()=>say(who,s.flags.noah16?'北方的警报停了。你家里人等了很久，回去看看吧。':test()?after:before)),'worker')
 }
 const oldDad=dad7,oldFather=talkFather
 dad7=function(){
  oldDad()
  const el=btn('商量隐退',retire16)
  $('opts').insertBefore(el,$('opts').lastChild)
 }
 talkFather=async function(){
  if(!s.team[0].hp||s.flags.fox_claimed)return oldFather()
  await speak('爸爸','05:16')
  return ()=>panel('爸爸 · 车库','放下猎人证，家里总有你的位置。',[['继续冒险',cancel],['商量隐退',retire16]])
 }
 const labels=['地狱门 · 西控制室','救济中心 · 1F 正门','救济中心 · 2F 值班室','救济中心 · 3F 炮台','救济中心 · 4F 炮台','救济中心 · B1 警戒回廊','救济中心 · B2 升降井','救济中心 · 诺亚核心','救济中心 · 5F 档案库','救济中心 · B3 应急电源']
 labels.forEach((name,j)=>{
  const i=266+j,a=makeDistrict15(i,district15[i]={name,type:'interior',out:false,foot:i===266})
  const color=i===273?0xb33226:i===275?0xc58d32:i===269||i===270?0x9a4d32:0x37677b
  const racks=[]
  for(const x of [8,20])for(const z of [6,15]){
   if(i===267&&z===15||i===273&&z===6)continue
   const len=2+(i%3)
   a.bulk15.push({x,z,w:.91,h:len/2+.1});racks.push([x,z,len])
  }
  a.scene.add(foundry10('rescue16/'+i,(p,line)=>{
   const b=(...args)=>p('slab',...args)
   for(let x of [12.7,15.3])for(let z=2;z<=20;z+=2)b(color,x,.014,z,.12,.028,1.66)
   for(let [x,z,len] of racks){
    b(0x273338,x,.72,z,1.55,1.46,len)
    b(color,x,1.53,z,1.69,.18,len+.14)
    for(let k=0;k<len;k++){
     const t=z-len/2+.5
     for(let v=0;v<5;v++)b(0x191e23,x-.49+v*.24,1.627,t+k,.118,.02,.72)
     for(let side of [-1,1])for(let y=0;y<3;y++)b(y===2?0x73e0da:0x828e91,x+side*.788,.3+y*.4,t+k,.03,.116,.53,0,0,0,y===2)
    }
   }
   for(let q=0;q<2;q++)for(let side of [-1,1])line(q?color:0x858782,[14+side*(11.9+q*.23),.125,2],[14+side*(11.9+q*.23),.125,20],.15)
   if(i===273)for(let n=0;n<24;n++){
    const r=n*PI/12
    b(n%3?0x21576b:0x5fcedc,14+4.5*sin(r),.061,7+4.5*cos(r),.84,.118,.219,0,r,0,n%3===0)
   }
  }))
 })
 const site=(i,id,name,x,z,handle15,skin,flag)=>{
  const a=lands[i],p={...point(id,name,x,z),handle15,radius15:.53}
  a.points.push(p)
  if(flag)p.when15=()=>!s.flags[flag]
  if(skin==='box'){treasure5(a,p);p.label15=name}
  else if(skin){
   const w=skin==='core'?4.8:skin==='mm_30'?2.65:1.68
   p.actor=fieldEnemy13(skin,w);p.actor.position.set(x,.03,z);a.scene.add(p.actor)
   p.h=w*.71+1;p.radius15=skin==='core'?1.05:.69
  }else{
   const g=p.actor=new T.Group();a.scene.add(g);g.position.set(x,0,z)
   block5(g,0x35404a,1.04,1.26,.72,0,.62,0)
   block5(g,0x181f22,.94,.66,.09,0,.89,.38)
   for(let j=0;j<3;j++)block5(g,j?0x6ad4c0:0xe7b96d,.7-j*.14,.06,.08,-.04-j*.065,1.08-j*.17,.4,true)
   block5(g,0x879497,.94,.1,.36,0,.48,.49)
  }
  return p
 }
 const set=(key,msg)=>{s.flags[key]=true;cancel();sync15();commit(msg)}
 detours16(site,set)
 const lock=k=>()=>!!s.flags[k]
 road16(261,4,3,266,14,20,'steps')
 road16(261,14,2,267,14,20,null,lock('hell16'),'先在西控制室打开地狱门')
 road16(267,24,3,268,24,20,'lift')
 road16(268,4,3,269,4,20,'lift')
 road16(269,14,3,270,14,20,'steps')
 road16(270,14,3,274,14,20,'lift')
 road16(267,14,6,271,14,20,'lift',()=>qSides16.every((_,j)=>s.flags['seal'+j]),'四组密码未全部解锁')
 road16(271,4,3,272,4,20,'steps',lock('guard16'),'西北方的守卫仍在执勤')
 road16(272,24,3,275,24,20,'steps')
 road16(272,14,5,273,14,20,'lift',lock('on16'),'先在 B3 送电')
 site(266,'police16','机械警卫',14,11,()=>defense16('机械警卫','factory_guard',425,57,()=>set('police16','警卫停机 · 操作北侧电脑'),{police16:true,winFlag21:'police16'}),'factory_guard','police16')
 site(266,'hell16','闸门控制',14,4,()=>s.flags.police16?panel('地狱门 · 西岗','主闸供电正常。',[['OPEN',()=>set('hell16','北门放行 · 取车前往地球救济中心')],['离开',cancel]]):toast('先解除机械警卫'))
 const a=lands[267]
 for(const [x,w,flag] of [[8.5,17],[19,4,'breach16'],[24.5,7]]){
  const mesh=block5(a.scene,flag?0x9b5738:0x434951,w,1.72,.83,x,.86,15)
  a.bulk15.push({x,z:15,w:w/2,h:.54,mesh,flag})
 }
 const breach=site(267,'breach16','墙面裂缝',19,15.75,()=>{
  const u=s.team.find(u=>u.ride&&u.kit[0]!=='empty'&&!broken(u,0)&&u.shells)
  if(!u)return toast('需要主炮可用的战车和一枚炮弹')
  panel('正门东侧 · 薄弱点','水泥下露出一截旧钢筋。',[['主炮破壁',()=>{
   if(s.flags.breach16||!u.shells)return cancel()
   sequence('center.breach',async()=>{u.shells--;fx4('cannon');await flash(.18);await shake(.31);s.flags.breach16=true})
  }],['离开',cancel]])
 },null,'breach16')
 breach.actor.removeFromParent()
 breach.actor=new T.Group();a.scene.add(breach.actor)
 for(let j=0;j<6;j++)block5(breach.actor,0x261c18,.102,.36,.06,19+.14*(j%2),.17+j*.25,15.43).rotation.z=j%2?.5:-.5
 site(267,'sun16','光学保险箱',4,3,()=>{
  if(s.flags.sun16)return toast('保险箱已空')
  const has=itemCount('太阳镜')
  if(!has){give('太阳镜');s.lenses=min(4,s.lenses+1)}
  set('sun16',has?'这枚镜片已经收录':'获得太阳镜片')
 },'box')
 for(const [j,[i,x,z]] of [[268,5,16],[269,14,9],[270,8,19],[274,19,9]].entries()){
  const id='note'+j
  site(i,id,j===3?'记录保险箱':j===1?'染血手册':'值班记录',x,z,()=>{
   if(!s.flags[id]&&j===1)give('染血手册')
   s.flags[id]=true;commit()
   panel(['值班记录','染血手册','炮手遗言','密码便笺'][j],['晶石接通后第七天，主机第一次反问我们，人类能否在不牺牲地球的前提下生存。','我们试过切断主电源。它叫炮手把枪对准了门口。只剩我一个人爬回值班室。','我把控制台的电缆剪了。炮还在转。它已经不需要炮手了。','如果有人看见这张纸，去一楼。从东南角起，顺时针输入四组密码。地下机房还有一条路。'][j]+'\n\n一层 · '+qSides16[j]+'　<b>'+qCodes16[j]+'</b>　已抄录',[['收起',cancel]])
  },j===3?'box':null)
  const seal='seal'+j
  site(267,seal,qSides16[j]+'终端',[21,7,7,21][j],[12,12,5,5][j],()=>{
   if(s.flags[seal])return toast('已通过校验')
   function change(v=''){
    panel(qSides16[j]+' · 门禁密码',v.padEnd(6,'_').split('').join('　')+'\n'+(s.flags[id]?'抄录　'+qCodes16[j]:'提示　查看 '+(j+2)+'F 的记录。'),[
     ...(s.flags[id]?[['输入抄录口令',()=>submitCode(qCodes16[j])]]:[]),
     ...Array.from('1234567890',d=>[d,()=>v.length<5?change(v+d):submitCode(v+d)]),['删除',()=>change(v.slice(0,-1))],['离开',cancel]])
   }
   function submitCode(v){
    if(v!==qCodes16[j]){change();toast('口令错误');return}
    set(seal,'认证通过 · '+qSides16.filter((_,t)=>s.flags['seal'+t]).length+' / 4')
   }
   change()
  })
 }
 for(const [j,[i,x,z]] of [[269,23,16],[269,4,5],[270,23,5],[270,4,16]].entries()){
  const id='gun'+j
  site(i,id,'自动巨炮',x,z,()=>defense16('自动巨炮','mm_30',525,63,()=>set(id,'炮座失效 · '+[0,1,2,3].filter(k=>s.flags['gun'+k]).length+' / 4'),{winFlag21:id}),'mm_30',id)
 }
 const stepBefore=step15
 step15=function(d){
  if(s.area===267&&!director.active&&!battle&&!s.flags.noah16){
   const left=[0,1,2,3].filter(j=>!s.flags['gun'+j]).length
   if(left&&(env.salvo16=(env.salvo16||0)+d)>=14){
    env.salvo16=0
    for(const u of crew())if(u.hp){if(u.ride)u.sp=max(0,u.sp-left*2);else u.hp=max(1,u.hp-left)}
    fx4('cannon');commit('高层炮击 · 剩 '+left+' 座巨炮，前往三四楼解除')
   }
  }
  return stepBefore(d)
 }
 site(271,'guard16','双重警戒',6,6,()=>defense16('地下守卫',['factory_guard','factory_guard'],370,64,()=>set('guard16','西北通道开放'),{winFlag21:'guard16'}),'factory_guard','guard16')
 site(275,'on16','应急开关',5,5,()=>panel('地下供电','重新接通二层升降井电源。',[['ON',()=>set('on16','B2 升降井通电')],['离开',cancel]]))
 site(272,'rest16','维修电源',7,10,()=>panel('检修平台','机房内无法补给。建议带足主炮弹药，为吉普装好主炮。',[['战车整备',garage],['离开',cancel]]))
 site(273,'noah16','核心接入点',14,7,()=>sequence('noah.contact',async()=>{
  await cameraTo([14,1.68,7],[0,2.1,6.4],.42)
  if(!s.flags.noah16){
   await say('救济中心','任务是让地球恢复生机。每次计算，最后留下的威胁都只有一种。')
   await say('诺亚','人类。')
   await say('接收台','地表仍有未登记的人群。系统准备再次执行清除程序。')
  }
  const stop=await say('控制台','连续四战，中途撤离要从防壁重新开始。蓝核和红核每轮修复 96–128，无法用铁弹卡膛。',['接入系统','离开'])
  await restoreCamera(.31)
  if(!stop)return ()=>assault16()
 }),'core')
}

// Secondary routes use the existing map-contact rules. No teleport into a locked branch.
function detours16(site,set){
 for(const [id,name,t,foot] of [
  [276,'科罗纳 · 二楼','interior',1],[277,'科罗纳 · 竖井','interior',1],[278,'科罗纳 · 21F','interior',1],[279,'科罗纳 · 3F 避难层','interior',1],
  [306,'伊尔镇','road'],[307,'汤村','grass'],[308,'东渡口','water'],[309,'东京塔 · B1 人偶库','interior',1]
 ]){
  const a=makeDistrict15(id,district15[id]={name,type:t,out:id>=306&&id<=308,foot})
  if(id===306||id===307){town16(a,id);const t=a.points.find(p=>p.id==='radio16');t.when15=()=>false}
  else{
   a.scene.add(foundry10('detour16/'+id,(p,line)=>{
    for(let j of [-1,1]){
     for(let z of [5,11,17]){
      const x=14+j*(id===308?10:6)
      p('slab',id===308?0x9d6639:0x394b50,x,.68,z,1.53,1.36,2.06)
      a.bulk15.push({x,z,w:.81,h:1.07})
      for(let k=0;k<4;k++)p('slab',k%2?0x2e343a:0xbb8b54,x,.19+k*.35,z,1.61,.07,2.12)
     }
     for(let k=0;k<10;k++)p('slab',0xc7883d,14+j*1.26,.025,2+k*2,.15,.035,1)
    }
    if(id===308){
     p('slab',0x31556b,14,.04,3,26,.08,5.5)
     for(let k=0;k<8;k++)p('slab',0x9f785a,14,.11,1.7+k*.64,3,.13,.58)
     for(let x of [10,18]){p('slab',0x25414c,x,.4,3,3.6,.76,2.5);p('slab',0xc0ae85,x,1.12,3,2.1,.8,1.67)}
    }
   }))
  }
 }
 districts17(site)
 road16(276,4,3,279,4,20,'steps')
 road16(276,23,4,277,23,20,'steps',()=>s.flags.chase16,'先和二楼的女孩交谈')
 road16(277,5,4,278,5,20,'lift',()=>s.flags.lift16,'先启动竖井供电')
 for(const [id,i,x,z,n,label] of [['watchA16',276,16,11,'莫莉','chase16'],['watchB16',278,11,15,'守塔人','roof16']]){
  const p=site16(i,id,n,x,z,()=>sequence(id,async()=>{
   await say(n,i===276?'那座桥没断。它被拉起来了。跟上我，别乘旧电梯！':'你从地底上来的？跟我到楼顶，我得让你亲眼看见。')
   await walkActor(p.actor,i===276?23:21,i===276?4:6,1.12)
   if(i===276){await tween(.32,t=>p.actor.position.y=-1.6*t);await say('竖井','下面传来一声闷响，接着是脚步声。')}
   s.flags[label]=true
  }),i===276?'girl':'worker')
  p.when15=()=>!s.flags[label]
 }
 site(277,'power16','电梯供电',16,7,()=>panel('应急供电','只有一趟直达二十一层的电梯。',[['ON',()=>set('lift16','直达梯已通电')],['取消',cancel]]))
 const girl=site16(277,'molly16','莫莉',13,9,()=>sequence('molly16',()=>say('莫莉',s.flags.lift16?'西北角的电梯有电了。':'电梯的配电箱在东面。你先上去，我守着开关。')),'girl')
 const roof=site16(278,'roofTop16','守塔人',21,6,()=>sequence('roof16',async()=>{
  if(s.flags.bridge16)return say('守塔人','原路回去。可走西边直达电梯，从弗里东面上桥。')
  if(await say('守塔人','松开缆绳，旧楼就会倒向河的对岸。让车队从东口通过，行吗？',['放下桥面','再等等']))return
  await shake(.33);await lower17();s.flags.bridge16=true
  await say('守塔人','伊尔镇的灯亮了。回弗里取车，沿主路向东开！')
 }),'worker')
 roof.when15=()=>s.flags.roof16
 site(279,'cache16b','避难物资',22,5,()=>{
  if(s.flags.cache16b)return toast('箱子已空')
  if(stock6('面具')>=99)return toast('请为面具留出位置')
  give(1500);give('面具');set('cache16b','获得 1500 G 和面具')
 },'box')
 const [bridge]=road16(257,26,11,306,4,11,null,()=>s.flags.bridge16,'科罗纳楼的升降桥还没放下')
 road16(306,14,3,307,14,20)
 road16(307,24,3,308,14,20)
 const [,returnGate]=road16(308,14,3,258,24,3,null,()=>s.flags.ferry16,'先解除码头封锁')
 returnGate.lock15=()=>s.flags.ferry16
 returnGate.hint15='东岸无人接船。先从弗里过桥到伊尔，经过汤村去渡口。'
 for(const [id,before,after] of [[306,'汤村的船被扣了。三个码头工人知道内情。','渡口恢复通航。'],[307,'恶霸堵了东渡口，盐和药都进不来。','药船到了。温泉旅店今天重新开门。']]){
  const p=lands[id].points.find(p=>p.id==='notice16')
  p.handle15=()=>sequence('dock16',()=>say('镇民',s.flags.ferry16?after:before))
 }
 for(const [j,[x,z,n,text]] of [[8,14,'水手','恶霸把守北边的跳板。'],[17,14,'领航员','他手底下还有三个打手。'],[20,8,'船长','替我们夺回栈桥，往返的船就能重新起航。']].entries()){
  site16(308,'crew16'+j,n,x,z,()=>sequence('crew16',async()=>{await say(n,s.flags.ferry16?'水道通了，祝一路平安。':text);s.flags['crew16'+j]=true}),'worker')
 }
 const thug=site16(308,'thug16','渡口恶霸',14,8,()=>{
  if(![0,1,2].every(j=>s.flags['crew16'+j]))return toast('先向码头的三位船员打听情况')
  defense16('码头恶霸',['gomezFoot','factory_guard','factory_guard','factory_guard'],230,43,()=>{
   set('ferry16','渡口开放 · 走上栈桥前往索鲁镇')
  },{winFlag21:'ferry16'})
  for(const m of battle.enemies.slice(1))m.name='雇佣打手'
  drawCombat()
 },'hunter')
 thug.when15=()=>!s.flags.ferry16
 const gate=lands[359].gates.find(g=>g.to===361)
 gate.lock15=()=>s.flags.dollStop16
 gate.hint15='守梯人偶在巡逻。先把红人偶推到它面前。'
 road16(265,23,16,309,14,20,'steps')
 site(309,'dollFind16','遗失的玩偶',14,5,()=>{
  if(s.flags.dollFind16)return toast('箱子已空')
  set('dollFind16','找到玛丽玩偶，交给塔里的老人')
 },'box')
 site16(360,'collector16','老人',19,12,()=>sequence('collector16',async()=>{
  if(s.flags.dollFind16&&!s.flags.dollVest16){
   if(stock6('背心')>=99)return say('老人','背心太占地方了。你腾个位置再来，我等你。')
   s.flags.dollVest16=true;give('背心');await say('老人','是她最喜欢的玩偶。给你我的背心，多谢了。')
  }
  await say('老人',s.flags.dollVest16?'下到二层，把红人偶往西推，西侧的检修梯就能用了。':'我孙女的玩偶掉进地库了。从塔基东南角下去，留神里面的怪物。')
 }),'worker')
 const doll=site16(359,'doll16','红人偶',10,9,()=>panel('红人偶','底座的滑轨通向西侧电梯。',[['向西推',()=>sequence('doll16',async()=>{
  await tween(.44,t=>doll.actor.position.x=10-3*t);s.flags.dollStop16=true
  await say('控制器','巡逻线路被阻断。瞭望层开放。')
 })],['向东推',()=>{cancel();toast('滑轨向东已经到头')}],['离开',cancel]]),'girl')
 doll.when15=()=>!s.flags.dollStop16
 const parked=site16(359,'blockedDoll16','红人偶',7,9,()=>toast('守梯人偶已经停下'),'girl')
 parked.when15=()=>s.flags.dollStop16
 const robot=site16(359,'keeper16','守梯人偶',6,8,()=>toast(s.flags.dollStop16?'通行许可':'巡逻占用电梯，请勿接近'),'robot')
}
