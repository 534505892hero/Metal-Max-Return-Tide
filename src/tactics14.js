// Narrative identities, NOT shared encounter IDs. Only run for authored hunts and set pieces.
// Name, effect, FX, counter, weapon socket (model coordinates), fallback tactic.
const tells14={
 south:['双联穿击',null,'burst','铁弹停火',[.159,.47,.814],'电磁破甲'],
 fire_ape:['背罐喷焰','burn','fire','冷风机防燃',[-.929,.512,.776],'先打点火手'],
 cupboard_alien:['毒腺喷吐','poison','wave','口罩防毒',[0,.872,.751],'火焰破招'],
 water_ghost:['深潜冻流','ice','beam','暖风机抗冻',[-.674,.778,1.26],'火焰破招'],
 king:['剪甲突刺','acid','blade','石蜡防蚀',[-.722,.836,1.693],'火焰破招'],
 factory:['感应电弧','shock','arc','护屏绝缘'],
 hangar:['铲刃冲撞',null,'blade','铁弹停火'],
 aerial:['麻醉蜂群','sleep','spread','卡通兔防眠'],
 ferry:['锈水冲击','acid','wave','石蜡防蚀'],
 dike:['双肩压制',null,'burst','铁弹停火'],
 core:['潮汐放电','shock','arc','护屏绝缘'],
 battery0:['要塞重炮',null,'shell','铁弹干扰']
}
const find14={south:'south',north:'fire_ape',alien:'cupboard_alien',ape:'water_ghost',king:'king'}
const prize14={south:'炮弹·焰幕弹',cupboard_alien:'触手鞭',king:'炮弹·钢弹',coastal_battery:'重型炮'}
const tint14={burn:0xff662b,poison:0xb7dd55,ice:0x69dbff,acid:0xf4d254,shock:0x5fcbff,sleep:0xb592f1}
function prepare14(b){
 if(b.j.duel||!(b.j.contract||b.j.battery||b.j.story||b.j.boss))return
 for(const [j,m] of b.enemies.entries()){
  const id=resolve13(b.j,m.key,j)
  if(!tells14[id])continue
  m.elite14=id
  if(id==='fire_ape')m.name='水怪·'+'甲乙丙丁'[j]
 }
}
function windup14(b){
 if(b.j.duel)return null
 if(b.j.battery&&b.round%3!==0)return null
 const form=b.enemies[0]?.key
 if(form==='runner'||form==='muscleCar'||(form==='rommel'&&b.enemies[0].lost15===3))return null
 if(!b.j.battery&&(form==='mammoth'?b.round%2!==0:b.round%3!==2))return null
 const actor=b.j.contract==='north'?floor(b.round/3)%4:0
 const m=b.enemies[actor]
 if(!m?.hp||!m.elite14)return null
 if(b.lock14?.round===b.round)return b.lock14.target.hp?b.lock14:null
 const id=m.elite14,skill=tells14[id]
 const party=b.party.filter(v=>v.hp)
 if(!party.length)return null
 const target=b.j.battery?b.party[target25(b,0)]:party[(floor(b.round/3)+actor)%party.length]
 return b.lock14={m,skill,target,round:b.round}
}
function alert14(b){
 const text=previewAttack15(b)
 if(text)return text
 const a=windup14(b)
 if(!a)return ''
 return a.m.name+' · '+a.skill[0]+' → '+a.target.name+'　'+(a.target.ride||a.m.elite14==='cupboard_alien'?a.skill[3]:'防御')+' / '+(a.skill[5]||'烟雾削弱')
}
function charge14(b,m,e){
 const a=windup14(b)
 if(!a||a.m!==m){
  if(b.lock14?.round===b.round&&b.lock14.m===m&&!b.lock14.target.hp){
   e.support=e.enemySkill=true;e.to=e.from;b.message=m.name+' · 失去锁定';return true
  }
  return false
 }
 if(m.broken14===b.round){
  e.support=e.enemySkill=true;e.to=e.from;b.message=m.name+' · '+a.skill[0]+' 被打断'
  return true
 }
 e.skill14=a.skill;e.focus14=b.party.indexOf(a.target)
 return false
}
function break14(b,m,e,weak){
 if(!weak||windup14(b)?.m!==m||m.broken14===b.round)return
 m.broken14=b.round;b.message+=' · 破招'
}
function info14(k){
 if(brief15[k])return brief15[k]
 const t=tells14[k]
 if(!t)return ''
 return '第 2 轮起每 3 轮发动「'+t[0]+'」。'+t[3]+'，也可防御。'+(k==='fire_ape'?'四兄弟依次点火。':'')+(k==='water_ghost'?'蛙人在偶数轮共享一次补给。先清护卫或破招可阻止回复。':'')+(prize14[k]?'首胜获得'+prize14[k]+'。':'')
}
