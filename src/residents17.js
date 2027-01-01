// Service rules for the southern campaign. Original new responses are keyed by story state.
const desks17={
 '2_3':'战车补给员','5_1':'旅馆老板','6_4':'夜班伙计','8_0':'酒保','21_0':'酒保','36_0':'酒保','24_0':'悬赏接待','11_1':'悬赏接待',
 '25_6':'引擎技师','28_0':'装饰店店员','32_0':'改装技师','32_1':'修理师','32_2':'战车补给员','35_1':'住客','37_5':'商厦顾客','37_6':'本地居民','33_1':'租车员','35_0':'旅店主人','38_2':'按摩师','38_3':'卡查鲁','146_3':'社长','113_3':'关卡守卫','152_0':'楼管','13_1':'失主'
}
function installResidents17(){
 // Alias 'inn' was an invisible duplicate counter several steps away from the real innkeeper.
 lands[5].points=lands[5].points.filter(p=>p.id!=='inn')
 for(const a of lands.filter(Boolean))for(const p of a.points){
  const key=contactKey(p)
  if(desks17[key])p.name=desks17[key]
  if(p.id==='hub'&&a===lands[28]){p.name='装饰样本';p.handle15=()=>sequence('preview17',()=>decoration17())}
 }
}
function keepsakes17(){
 const a=lands[3]
 if(!a.wall17){
  const g=a.wall17=new T.Group();a.scene.add(g)
  const plank=(c,x,y,w,h)=>block5(g,c,w,h,.045,x,y,1.76)
  plank(0x6d412e,5.9,1.23,1.1,.8)
  const glass=(c,x,y,w,h)=>block5(g,c,w,h,.025,x,y,1.80)
  glass(0xc18e53,5.9,1.23,.98,.68);glass(0x406675,5.9,1.23,.88,.58)
  const mark=(c,x,y,w,h)=>block5(g,c,w,h,.026,x,y,1.83)
  mark(0xf1b460,6.1,1.37,.14,.14);mark(0xc68359,5.9,1.02,.88,.15);mark(0xd5ae64,5.85,1.12,.48,.105)
  mark(0xd5ae64,5.83,1.22,.24,.12);mark(0xd5ae64,6,1.23,.28,.035)
  for(let i=0;i<4;i++)mark(0x202c2b,5.68+i*.11,1.066,.085,.061)
 }
 a.wall17.visible=!!s.flags.print17
}
async function decoration17(){
 if(s.flags.print17)return say('装饰店店员','《落日里的第一辆车》已经送到拉多。挂在你家二楼，床头那面墙上。')
 if(await say('装饰店店员',line('07:44')+'\n手工版画《落日里的第一辆车》，送货到家。',['买画 · 80 G','先不买'],'07:44'))return speak('装饰店店员','07:46')
 if(s.g<80)return speak('装饰店店员','06:29')
 s.g-=80;s.flags.print17=true;keepsakes17()
 await say('装饰店店员','收下 80 G。我让人给你送回拉多，等你回家就挂好了。')
}
async function taproom17(){
 const f=s.flags,tab=await say('酒保',line('10:59')+'\n凉茶能恢复每位在场队员 12 HP。',['一壶凉茶 · 5 G','打听消息','改天再来'],'10:59')
 if(tab===2)return
 if(tab===1){
  const news={
   8:s.jobs.north>=2?'背罐子的那四个没了。去镇里的办事处核对赏金吧。':f.fox_claimed?'北矿底层有四个家伙，别把弹药全砸在一个身上。':'镇南山洞有人找车。车库门从外面打不开，进去留心靠墙的电脑。',
   21:!s.team[1].joined?'找会修车的孩子？带辆车去西南海边，别把车停在门外。':f.factory_claimed?'吉普没主炮也能打。想装新炮，先让镇上的引擎师傅算一算重量。':'海堤东边的工厂有辆吉普。拿到社长的许可，再去找交车员。',
   36:s.team[2].joined?'你们去北陆，先往西北去罗克，医院里得靠手里的家伙。':f.bar_story?'红头发那位还在。等她缓一缓，再过去搭把手。':'角落里那位女战士一个人进来的。对她说话客气点。'
  }
  return say('酒保',news[s.area])
 }
 if(s.g<5)return speak('酒保','06:29')
 let sum=0
 for(let u of crew())if(u.hp){const n=min(12,max(0,u.maxhp-u.hp));sum+=n;u.hp+=n}
 if(!sum)return say('酒保','大家都精神得很。白水我请，这壶茶的钱你留着。')
 s.g-=5;fx4('confirm');return say('酒保','凉茶上桌。合计恢复 '+sum+' HP，收您 5 G。')
}
async function engine17(){
 const who='引擎技师'
 if(await say(who,line('07:00')+'\n每级增加基础载重的 12%，引擎自重增加 9%。换引擎前可免费还原。',['看看方案','离开'],'07:00'))return speak(who,'07:01')
 const cars=crew().filter(u=>u.owned&&!u.loan&&atService(u)&&!u.faults?.[6]&&u.kit[6]!=='empty')
 if(!cars.length)return say(who,'把装有完好发动机的自家车开到店外，我才好动工。')
 const i=await say(who,'想改哪一辆？',[...cars.map(u=>u.car+' · '+cleanName(u.kit[6])),'取消'])
 const u=cars[i];if(!u)return
 const old=u.mods?.[6]||0,cur=equipment(u),changes=[...(old<3?[old+1]:[]),...(old?[0]:[])]
 const opts=changes.map(level=>{
  const mods={...u.mods,6:level},calc=equipment({...u,mods})
  return {level,mods,calc,cost:level?180*level:0}
 })
 const pick=await say(who,'持有 '+s.g+' G。当前总重 '+cur.mass+' / 载重 '+cur.cap+'。还原会移除超过上限的装甲。',[...opts.map(v=>(v.level?'强化 +'+v.level:'还原')+'　'+v.calc.mass+' / '+v.calc.cap+'　'+v.cost+' G'),'取消'])
 const v=opts[pick];if(!v)return
 if(v.calc.mass>v.calc.cap)return say(who,'载重不够，先卸掉一些重装备。')
 if(v.cost>s.g)return speak(who,'06:29')
 u.mods=v.mods;u.maxsp=v.calc.sp;u.sp=min(u.maxsp,u.sp);s.g-=v.cost;fx4('repair')
 await say(who,u.car+' 载重 '+cur.cap+' → '+v.calc.cap+'。装甲上限 '+u.maxsp+'，余额 '+s.g+' G。')
}
function lineAfter17(k){
 const f=s.flags,j=s.jobs,c=s.team[1],g=s.team[2]
 switch(k){
  case '1_0':if(f.hour===7&&f.mornings)return '05:3F';break
  case '6_1':if(f.inn_pot_moved)return '还是让你给挪了。楼下那道划痕，老板罚我擦了三遍！';break
  case '6_4':return f.fox_claimed?'有车的客人楼下登记，别把炮弹带进客房。':'脚步轻些，西边的老猎人刚睡下。楼下能住店，也能找按摩师治麻木。'
  case '8_1':case '8_2':if(f.fox_safe)return f.noah16?'旧收音机里再没听到那个声音。窗外安静得我都有点不惯了。':'你在南洞见过那辆红车？他连名字都没留就走了吧。';break
  case '12_0':case '13_2':if(f.mekki_ring_returned)return k==='12_0'?'沟里的水都排出去了，今年能多收两筐白薯。':'捡到戒指的就是你？老两口今天又牵着手来地里了。';break
  case '19_0':if(c.joined)return c.hp?'你们总算把小少爷带回来了。进屋去吧。':'快去找拉多的明奇博士！我来通知他父母。';break
  case '21_1':if(f.factory_claimed)return '工厂的吉普开出来了？没装甲可不行。东边路上还有埋伏。';break
  case '24_1':if(j.north>=2)return '05:32';break
  case '26_0':case '26_1':case '26_2':case '26_3':case '26_4':if(f.pobo_school_helped)return {
   '26_0':'下雨时终于能把书摊开了！原先得一手端盆一手写字。',
   '26_1':'后排添了新桌子，放学后我能带弟弟来念书了。',
   '26_2':'我擦了好久的黑板。今天可没打瞌睡！',
   '26_3':'老师说，造机器也该想想谁来关掉它。你在北方见过那台机器吗？',
   '26_4':'这回我也学着算了一笔账。零钱凑在一起，原来真能补好屋顶。'
  }[k];break
  case '31_1':case '36_1':case '36_2':case '36_4':case '36_5':if(g.joined)return !g.hp?'那位女战士受了伤？快去拉多找明奇。':k==='36_1'?'桌腿刚补好。这回你们坐靠窗那桌吧。':'红头发的女战士一进门，那几个人就把椅子让了出来。';break
  case '38_3':if(talks6.has(k)||f.metChief17)return '0E:52';f.metChief17=true;break
  case '113_0':if(northOpen21())return '栏杆已经抬起来了。过桥别停车，整队一口气开过去。';break
  case '119_0':case '119_1':if(s.chapter<4)return '东面的炮口还在转。车上有穿甲弹就装好再走。';break
  case '142_0':if(j.north>=2)return '好几天没响警报了！矿工们终于能把轨道修到最底层了。';break
  case '147_1':if(f.m1_bought)return '那辆车真让你买走了！腾不出驾驶员，记得去车库调度。';break
  case '150_0':if(j.king>=2)return '楼板不再震了。原来不是地震，是那只机蟹。';break
 }
}
