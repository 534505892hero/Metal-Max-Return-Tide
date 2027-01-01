const note8={
 面具:'步战面部 · 毒系来袭伤害降低 25%，仍会中毒。',口罩:'步战面部 · 毒系伤害降低 45%，免疫中毒。',
 石蜡:'车体 · 抗酸蚀',暖风机:'温控 · 抗冰冻',冷风机:'温控 · 抗燃烧',空调:'温控 · 同时抗冰冻和燃烧',气扇:'通风 · 抗中毒',护屏:'屏蔽 · 抗电击',卡通兔:'饰品 · 抗催眠',
 迷彩条:'车身 · 驾驶时野外随机遇敌积累减少 40%，不叠加。',撞击板:'前甲 · 驾驶该车触雷只损失 4 SP，通常损失 20 SP。',
 花扳:'克里夫在场且存活时，在车旁修复一处小破。工具可重复使用。大破须回厂。',
 解药:'战斗中解除单人中毒。',灭火器:'战斗中扑灭一人或一车的火。',消火栓:'战斗中扑灭全队的火。',喷雾剂:'战斗中解除一名队员全部异常。',
 烟雾:'全体敌人攻击降低 30%，撤退率增加 20 个百分点，持续两轮。',醉药:'敌人停动一轮，首领及连续受控目标改为攻击降低 30%。',
 探雷器:'开关野外红色标记。探明后可安全靠近，按 E 排雷。',探测仪:'开关青色标记，洞内也有效。在信号旁按 E 挖掘物资。',游戏机:'记住信号顺序。每章首次通关，存活队员各得 1 PP。'
}
for(const id of ['石蜡','暖风机','冷风机','空调','气扇','护屏','卡通兔'])note8[id]+='，车载时免疫对应状态且该类伤害降低 45%。'
const slots8={面具:'face8',口罩:'face8',石蜡:'wax',暖风机:'climate',冷风机:'climate',空调:'climate',气扇:'vent',护屏:'shield',卡通兔:'charm',迷彩条:'paint',撞击板:'plate'}
function aimText8(k){
 const u={ride:false,gun:k}
 return wide8(u,'gun')?'普通攻击命中全体':splash8(u,'gun')?'普通攻击波及相邻目标':['火焰枪','火焰炮','飞龙火'].includes(k)?'单体火焰':'单体攻击'
}
function mount8(i,slot,k){
 const u=s.team[i],car=slot!=='face8'
 if(!u?.joined||car&&(!nearby5(u)||u.loan))return toast('请靠近自有战车')
 if(k&&slots8[k]!==slot||!EffectClock.equip(car?(u.modules8??={}):u,slot,k,s.items??={}))return toast('已装配或库存不足')
 fx4('confirm');commit(k?'已装配 '+k:'已放回行囊');book5(car?'tank':'person',i)
}
function wrench8(i){
 const u=s.team[i],options=[]
 if(!s.team[1].hp||!s.team[1].joined||!itemCount('花扳'))return toast('需要克里夫在场并持有花扳')
 if(!u||!nearby5(u)||u.loan)return toast('请靠近自有战车')
 for(const slot of faultSlots)if(u.faults?.[slot]===1)options.push([partLabels[slot]+' · 小破',()=>{
  if(!s.team[1].hp||!nearby5(u)||!itemCount('花扳')||u.faults?.[slot]!==1)return
  delete u.faults[slot];fx4('repair');commit('克里夫修好了'+partLabels[slot]);book5('tank',i)
 }])
 itemPanel21('花扳 · '+u.car,options.length?'选择一处小破。':'没有小破的部件。大破须回厂。',[...options,['返回',()=>book5('bag')]])
}
function arcade8(){
 const seq=Array.from({length:4},()=>choose(['红','黄','蓝'])),key='arcade.'+s.chapter
 let n=0,done=false
 function show(){
  itemPanel21('信号记忆　'+n+' / 4','依次还原刚才的信号。',[...['红','黄','蓝'].map(c=>[c,()=>{
   if(done)return
   if(c!==seq[n]){done=true;return itemPanel21('信号中断','正确顺序　'+seq.join(' · '),[['再试一次',arcade8],['返回',()=>book5('bag')]])}
   if(++n<4)return show()
   done=true;const reward=!s.flags[key]
   if(reward){for(const m of crew())if(m.hp)m.pp++;s.flags[key]=true;commit()}
   itemPanel21('信号接通',reward?'存活队员各获得 1 PP。':'本章奖励已领取。',[['再来一次',arcade8],['返回',()=>book5('bag')]])
  }]),['退出',()=>book5('bag')]])
 }
 itemPanel21('游戏机',seq.join(' · ')+'<br>'+note8.游戏机,[['记好了',show],['返回',()=>book5('bag')]])
}
function use8(k){
 if(!itemCount(k))return toast('物品不足')
 if(slots8[k])return pickCrew('装配 · '+k,i=>mount8(i,slots8[k],k),slots8[k]!=='face8')
 if(k==='花扳')return pickCrew('克里夫 · 检修',wrench8,true)
 if(k==='游戏机')return arcade8()
 if(['探雷器','探测仪'].includes(k)){
  s.flags[k]=!s.flags[k];if(terminalBag21())refreshBag21();else cancel();commit(k+(s.flags[k]?'已开启 · '+note8[k]:'已关闭'));return
 }
 itemPanel21(k,note8[k]+'<br>在战斗的道具栏中使用。',[['返回',()=>book5('bag')]])
}
function camouflage8(){
 for(let i=0;i<s.team.length;i++){
  const m=s.team[i]
  if(m.hp&&m.ride&&m.modules8?.paint==='迷彩条')return .6
 }
 return 1
}
const sites8=[[93,235],[90,211],[128,187],[97,234,'游戏机'],[90,205,'PAGL'],[105,178,'炮弹·钢弹'],[159,202,'灵丹']].map(([x,z,loot],i)=>({x,z,loot,key:'salvage.'+i,device:loot?'探测仪':'探雷器'}))
const seen8=p=>s.flags[p.device]&&itemCount(p.device)>0||sniff25(p)
const site8=()=>sites8.find(p=>(p.area??1)===s.area&&!s.flags[p.key]&&seen8(p)&&dist(p)<1.52&&Continuity.ray(s.x,s.z,p.x,p.z,blocked,.13))
function hint8(){
 const p=site8()
 return p?(p.loot?'E　挖掘物资':'E　解除地雷'):''
}
function scanUse8(){
 const p=site8()
 if(!p)return
 if(p.check&&!p.check())return toast(p.hint)
 if(p.handle16)return p.handle16()
 if(p.loot&&stock6(p.loot)>=99)return toast('行囊已满')
 s.flags[p.key]=true
 if(p.loot)give(p.loot);else s.g+=15
 fx4('confirm');commit(p.loot?'挖到了 '+p.loot+(typeof p.loot==='number'?' G':''):'地雷已拆除 · 废铁 +15 G')
}
function mineStep8(){
 if(![1,281,282,283].includes(s.area)||s.flags.探雷器&&itemCount('探雷器'))return false
 for(const p of sites8){
  if((p.area??1)!==s.area||p.loot||s.flags[p.key]||abs(s.x-p.x)>.44||dist(p)>.44)continue
  const m=s.team.find(u=>u.joined&&u.hp)
  if(!m)return false
  const f=m.ride?'sp':'hp',old=m[f]
  m[f]=max(m.ride?0:1,old-(m.ride?m.modules8?.plate?4:20:8));s.flags[p.key]=true
  fx4('tank_hit');commit('触雷 · '+m.name+' −'+(old-m[f])+' '+f.toUpperCase());return true
 }
 return false
}
function radar8(g,full,k){
 for(const p of sites8)if((p.area??1)===s.area&&!s.flags[p.key]&&seen8(p)){
  g.fillStyle=p.loot?'#34fcdc':'#ff5949';g.strokeStyle='#102128';g.lineWidth=2/k
  g.beginPath();g.arc(p.x,p.z,(full?10:6+2*sin(globalTime*.007))/k,0,2*PI);g.fill();g.stroke()
 }
}
