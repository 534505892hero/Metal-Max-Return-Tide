// Only active for contracted hunts. Base stats are supplied by the campaign's enemy table.
// The reference patterns are documented in the accompanying combat test; numbers are tuned here.
const huntKeys15=new Set(['north','ape','muscle','mammoth','runner','centipede','gomez','dust','founder','rommel','valdes'])
const maneuvers15={
 muscle:['破门拳',null,'blade','烟雾降攻',null,'火焰破招'],
 muscleCar:['车内急救',null,'shell','击破车身'],
 mammoth:['极寒排气','ice','wave','暖风机抗冻',null,'火焰破招'],
 runner:['引擎脱离',null,'burst','首轮集火'],
 centipede:['节尾横扫',null,'blade','焰幕弹降防',null,'冷冻破招'],
 gomez:['舷炮连射',null,'shell','铁弹停火',null,'电磁破招'],
 gomezFoot:['截击重拳',null,'blade','烟雾降攻',null,'火焰破招'],
 dust:['压实重锤',null,'blade','防御',null,'火焰破招'],
 founder:['壳甲冲撞',null,'blade','焰幕弹降防',null,'火焰破招'],
 rommel:['主炮连射',null,'shell','铁弹断控',null,'电磁破招'],
 valdes:['断桥斩',null,'blade','防御',null,'火焰破招']
}
Object.assign(tells14,maneuvers15)
for(const k of huntKeys15)if(!find14[k])find14[k]=k
const brief15={
 muscle:'步战。生命剩余四分之一时躲进救护车一次。备好火瓶和烟雾，保留追击手段。',
 muscleCar:'只急救，不反击。车体剩余三成五时，拳手恢复满血下车。',
 mammoth:'奇数轮震地，偶数轮喷冷气，均波及全队。暖风机可降低冷冻伤害。火焰命中可打断排气。',
 runner:'不反击。第一轮末脱离，集中攻击。电磁命中或铁弹卡住驱动器可多争取一轮。',
 centipede:'先扫尾全队再追咬一人。焰幕弹能同时削弱攻防。预警轮用冷冻破招。',
 gomez:'炮塔每轮开火三次，铁弹可压制。破甲后车长会弃车作战。',
 gomezFoot:'弃车后改为单体贴身攻击。用火焰打断重拳。',
 dust:'单体重击。优先放烟雾降攻，预警时让被锁定者防御。',
 founder:'低攻，重甲，血少。焰幕弹、钢弹或穿甲弹能绕开装甲优势。',
 rommel:'每轮三炮。每枚铁弹切断一组火控回路，三枚可使其完全失去火力。',
 valdes:'全员步战。擅长单体劈砍，烟雾配合防御，留足治疗物资。'
}
// Queue the change between shots. Do not transfer jam, shields or the old mesh to the next phase.
function transition15(b){
 if(b.j.contract!=='muscle'&&b.j.contract!=='gomez')return false
 const m=b.enemies[0]
 let key,text
 if(m.key==='muscle'&&!b.rescued15&&m.hp<=m.cap*.25){
  b.rescued15=true;key='muscleCar';text='拳手翻进救护车，启动急救泵！'
 }else if(m.key==='muscleCar'&&m.hp<=m.cap*.35){
  key='muscle';text='车门被踹开了。拳手恢复满血，急救泵已耗尽！'
 }else if(m.key==='gomez'&&m.hp<=m.cap*.08){
  key='gomezFoot';text='炮塔卡死。匪首弃车，跳入近战！'
 }else return false
 const d=DB.ENEMIES[key]
 m.obj.removeFromParent()
 b.enemies[0]={...d,key,elite14:key,lv:m.lv,damage:d.atk,hp:d.hp,cap:d.hp,exp:m.exp,gold:m.gold,obj:new T.Group()}
 view9.signature='';b.lock14=null
 b.time=0;b.event={from:3,to:3,support:true,enemySkill:true};b.message=text
 drawCombat()
 return true
}
function escapeHunt15(b,m){
 // Treat an escaping target as a withdrawal, even if the player wears a pursuit chip.
 b.withdraw15=true;m.hp=0;m.escaped=true;b.reward=0;b.xp=0
 b.phase='end';b.message=m.name+' 冲出了火力网。悬赏仍有效，重新搜索该地带。'
 drawCombat()
}
function previewAttack15(b){
 if(!huntKeys15.has(b.j.contract))return ''
 const m=b.enemies[0]
 if(!m?.hp||!brief15[m.key])return ''
 if(m.key==='runner')return b.round>1?'最后一轮 · 全力截击':'本轮末脱离 · 电磁命中或铁弹可拖延一次'
 if(m.key==='rommel'&&m.lost15===3)return '火控回路全部失效 · 集中攻击'
 if(m.key==='muscleCar')return '车内急救 · 攻击车身迫使拳手下车'
 if(m.key==='mammoth')return b.round%2?'震地冲击 → 全队　焰幕弹削弱':'极寒排气 → 全队　暖风机 / 火焰破招'
 if(m.key==='centipede')return '节尾横扫 → 全队 · 追咬 → 单人　'+(b.round%3===2?'冷冻破招':'焰幕弹削弱')
 if(b.round%3===2)return ''
 if(m.key==='gomez')return '舷炮三连射 · 铁弹停火'
 if(m.key==='rommel')return '火控回路 '+(3-(m.lost15||0))+' / 3　·　铁弹可逐门拆除'
 return brief15[m.key].split('。').slice(0,2).join(' · ')
}
function defend15(b,m,e,text){
 b.message=m.name+' · '+text;e.support=e.enemySkill=true;e.to=e.from;drawCombat()
}
// Convert a boss action into queued impacts. Each party member gets one dodge, guard and status
// calculation per hit. Additional shots never recursively enqueue more attacks.
function pattern15(b,m,e){
 if(e.follow15){
  if(!b.party[e.focus14]?.hp){nextEvent();return true}
  return false
 }
 if(m.key==='runner'){
  if(b.round===1&&m.stall15)defend15(b,m,e,'驱动过载，再争取一轮！')
  else escapeHunt15(b,m)
  return true
 }
 if(m.key==='muscleCar'){defend15(b,m,e,'急救中 · 无法反击');return true}
 const living=b.party.flatMap((u,i)=>u.hp?[i]:[])
 if(m.key==='rommel'&&m.lost15===3){defend15(b,m,e,'火控回路损毁');return true}
 if(charge14(b,m,e)){drawCombat();return true}
 const salvo=[],push=(target,skill,scale)=>salvo.push({from:e.from,a:'enemy',follow15:true,focus14:target,skill14:skill,scale15:scale})
 if(m.key==='mammoth'){
  const skill=b.round%2?['震地冲击',null,'spread']:maneuvers15.mammoth
  for(const i of living)push(i,skill,b.round%2?.92:1.08)
 }else if(m.key==='centipede'){
  for(const i of living)push(i,maneuvers15.centipede,.88)
  push(choose(living),['追咬',null,'blade'],.83)
 }else if(m.key==='gomez'||m.key==='rommel'){
  const start=e.focus14==null?floor(Math.random()*living.length):living.indexOf(e.focus14)
  const n=3-(m.lost15||0)
  for(let j=0;j<n;j++)push(living[(start+j)%living.length],[maneuvers15[m.key][0]+' '+(j+1)+'/'+n,null,'shell'],.79)
 }else{
  e.skill14=maneuvers15[m.key]
  e.scale15=b.round%3===2?1.17:1
  return false
 }
 Object.assign(e,salvo.shift())
 b.pending.unshift(...salvo)
 return false
}
