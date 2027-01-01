const shell8={
 水泥弹:['cement',.62,false,'炮弹','硬化两轮 · 敌方减速并减防 50%'],
 酸弹:['acid',.88,false,'毒气','腐蚀两轮 · 穿甲并减防 50%'],
 火焰弹:['fuel',1.25,true,'火焰','全体燃烧两轮'],
 冷气弹:['ice',1.08,true,'冷冻','全体冰冻一轮，首领降攻'],
 催泪弹:['tears',.46,true,'毒气','全体两轮 · 攻击有 55% 落空'],

 臭弹:['odor',.6,true,'毒气','全体 · 两轮攻击降低 30%'],
 流弹:['stray',1.15,false,'炮弹','目标及相邻敌人 · 115%'],
 榴弹:['burst',1.35,true,'炮弹','全体 · 135%'],
 炸弹:['bomb',1.65,false,'炮弹','单体 · 165%'],
 散弹:['scatter',1,true,'炮弹','全体 · 无视一半防御'],
 汽油弹:['fuel',1.1,true,'火焰','全体 · 燃烧两轮'],
 冰弹:['ice',1.1,false,'冷冻','单体 · 冰冻一轮，首领降攻'],
 焰幕弹:['smoke',.35,true,'火焰','全体 · 两轮攻降 30%、防减半'],
 催眠弹:['sleep',.45,true,'音波','全体 · 催眠一轮，首领降攻'],
 毒气弹:['gas',.65,true,'毒气','全体 · 中毒三轮'],
 铁弹:['iron',0,false,'炮弹','机械停火一轮，幽灵重坦每发拆一炮，巨炮与弹舱每轮 30% 停火'],
 钢弹:['heat',1.9,false,'炮弹','单体 · 190% 无视防御']
}
for(const [i,key] of ['水泥弹','酸弹','火焰弹','冷气弹','催泪弹'].entries())
 goods['炮弹·'+key]={type:'shells',price:30+15*i,note:shell8[key][4]}
DB['game.BATTERY_JAM_CHANCE']=.30
DB['game.SPECIAL_MISSILES'].sp_iron.hint='普通机械停火一轮，巨炮与导弹舱本战每轮 30% 停火，故障不叠加。'
function missile(k){
 const a=shell8[k?.split('·')[1]]
 if(a){const [id,power,area,attr,effect]=a;return {id,power,area,attr,effect}}
 return null
}
const marks8={tears:'泪',cement:'凝',confused:'乱',poison:'毒',burn:'燃',acid:'蚀',ice:'冻',sleep:'眠',shock:'电',weak:'弱',smoke:'烟',jam:'停火'}
const active8=(u,k)=>EffectClock.active(u,k,battle.round)
const badges8=u=>EffectClock.list(u,battle.round).map(k=>' '+marks8[k]+(u.marks[k]-battle.round+1)).join('')+(u.iron?(u.jamRound25===battle.round?' 本轮停火':' 故障'):'')+(u.lost15?' 剩炮'+(3-u.lost15):'')
const attack8={mm_34:'confused',mm_30:'confused',mm_24:'poison',mm_32:'poison',mm_33:'poison',mm_26:'acid',mm_1f:'burn',mm_2e:'burn',polytan:'burn',factory_hypno:'sleep',water_ghost:'ice',factory_eye:'shock',mm_25:'shock',mm_29:'ice',mm_38:'sleep'}
const wards8={石蜡:['acid'],空调:['ice','burn'],冷风机:['burn'],暖风机:['ice'],气扇:['poison'],护屏:['shock'],卡通兔:['sleep','confused'],口罩:['poison']}
function resist8(u,k){
 if(!k)return 1
 if(!u.ride)return u.face8==='面具'&&k==='poison'?.75:wards8[u.face8]?.includes(k)?.55:1
 const mods=u.modules8
 return mods&&Object.values(mods).some(v=>wards8[v]?.includes(k))?.55:1
}
const typed8=(u,e)=>e.loss>0&&(e.skill14?e.skill14[1]:battle.enemies[e.from-3].elite14?null:attack8[battle.enemies[e.from-3].key])
function afflict8(u,e){
 const k=typed8(u,e)
 if(!k)return
 const factor=resist8(u,k)
 if(factor<1)e.loss=max(1,round(e.loss*factor))
 if(factor===.55){battle.message+=' · 防护';return}
 if(!e.skill14&&battle.round%2===0)return
 if(EffectClock.apply(u,k,battle.round,k==='poison'?3:2,1))battle.message+=' · '+marks8[k]
}
const cures8={解药:['poison'],灭火器:['burn'],消火栓:['burn'],喷雾剂:['poison','burn','acid','ice','sleep','shock','confused']}
const offensive8=k=>!!ammo6[k]||k==='醉药'||k==='烟雾'
const affected8=(k,u)=>u?.hp>0&&cures8[k]?.some(id=>active8(u,id))
function cure8(b,k,i){
 return EffectClock.spend(b.items,k,k==='消火栓'?b.party:[b.party[i]],u=>affected8(k,u),u=>EffectClock.clear(u,cures8[k],b.round))
}
const reduced8=u=>(active8(u,'weak')||active8(u,'smoke')) ? .7 : 1
const power8=u=>active8(u,'sleep')?.5:active8(u,'ice')||active8(u,'shock')?.7:1
const armor8=u=>active8(u,'acid')||active8(u,'cement')||active8(u,'smoke')?.5:1
const escape8=j=>j.random&&!j.boss&&!j.contract&&!j.story&&battle?.party[0].lv>=Math.max(...battle.enemies.map(m=>m.lv))+8?1:min(1,chance6(j)+(battle?.cover>=battle?.round&&!j.duel ? .2 : 0))
function tick8(b){
 for(const m of [...b.party,...b.enemies]){
  if(!m.hp)continue
  const ally=!!m.joined,field=ally&&m.ride?'sp':'hp',cap=ally?(m.ride?m.maxsp:m.maxhp):m.cap
  const rate=(active8(m,'poison')?.04:0)+(active8(m,'burn')?.06:0)
  if(!rate)continue
  const n=min(ally?14:48,max(1,round(cap*rate)))
  m[field]=max(field==='sp'?0:1,m[field]-n)
 }
}
const wide8=(u,a,k)=>['mg','special'].includes(a)||a==='gun'&&!u.ride&&['回旋镖','机枪','排炮','触手鞭'].includes(u.gun)||k==='烟雾'
const splash8=(u,a,k)=>!!ammo6[k]&&!pierce6(k)||a==='gun'&&!u.ride&&['弹筒','火箭炮','迫击炮'].includes(u.gun)
const iron8='炮弹·铁弹'
const shellKey8=(u,b)=>u.kit[5]||'empty'
function mechanical8(m){
 if(brief15[m.key])return ['muscleCar','mammoth','runner','gomez','rommel'].includes(m.key)
 return battle.j.battery||['south','king','factory','dike','hangar','aerial','ferry','core'].includes(m.elite14)||/炮|坦克|机械|机器|装甲车|监视器|防御器|催眠器|中枢|战狗/.test(m.name)||['dog','hopper','factory_guard','factory_eye','factory_hypno','core'].includes(m.key)
}
function inflict8(m,e,i){
 const b=battle,id=e.ammo?.id,k=e.item
 if(id==='iron'){
  if(m.key==='rommel'){
   m.lost15=min(3,(m.lost15||0)+1)
   b.message=m.name+' · '+(m.lost15===3?'火控全部失效':'切断火控，剩余 '+(3-m.lost15))
  }else if(m.key==='runner'){
   if(b.round===1)m.stall15=true
   b.message=b.round===1?'驱动器卡滞 · 延迟脱离':'备用驱动已启动'
  }else if(b.j.battery){m.iron=true;b.message=m.name+' · 本战每轮 30% 停火'}
  else {EffectClock.apply(m,'jam',b.round,1);b.message=m.name+' · 本轮停火'}
  return true
 }
 let effect=({tears:'tears',cement:'cement',acid:'acid',ice:'ice',sleep:'sleep',gas:'poison',fuel:'burn',odor:'weak',smoke:'smoke'})[id]||({酸瓶:'acid',火瓶:'burn',烟雾:'weak',醉药:'sleep'})[k]
 if(k==='烟雾')b.cover=b.round+1
 if(effect){
  const control=['ice','sleep'].includes(effect)
  if(control&&(b.j.battery||b.j.duel||b.j.boss&&i===0||b.j.story&&i===0||m.stunUntil8>=b.round))effect='weak'
  else if(control)m.stunUntil8=b.round+1
  EffectClock.apply(m,effect,b.round,control?1:effect==='poison'?3:2)
  if(i===e.target)b.message+=' · '+marks8[effect]
 }
 return k==='烟雾'||k==='醉药'
}
function explainStatus8(u){
 const labels={confused:'混乱 35% 中断',poison:'中毒 −4%',burn:'燃烧 −6%',acid:'腐蚀 防御减半',ice:'冻伤 攻击−30%',sleep:'困倦 攻击减半',shock:'电击 攻击−30% / 22% 中断'}
 return EffectClock.list(u,battle.round).map(k=>labels[k]).join(' / ')
}
