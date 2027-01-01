// Each order belongs to a person. A shot is charged to the car only on launch.
const mount25={gun:0,mg:1,special:2,shell:0}
const fireNames25={gun:'主',mg:'副',special:'S-E'}
const costTable25={喷火:1,电光:1,汽弹:1,雷电:1,火狼:1,火神:1,截击:1,巨炮:3,气旋:3}
function seCap25(u){return !u?.kit?.[2]||u.kit[2]==='empty'?0:seCost25(u)===1?16:seCost25(u)===2?12:8}
function seCost25(u){return costTable25[u.kit[2]]||2}
function salvoCap25(u){
 return min(6,3+Number(!broken(u,3)&&['尼克','艾米','拦截芯片','追击芯片','会心芯片','副炮双发'].includes(u.kit[3]))+Number(u.driving_lv>=20)+Number(u.slot25==='拓展'))
}
function weaponReady25(u,k){return !!u.kit[mount25[k]]&&u.kit[mount25[k]]!=='empty'&&!broken(u,mount25[k])}
function salvo25(u){
 const set=Array.isArray(u.salvo25)?u.salvo25:['gun','mg','special'].filter(k=>weaponReady25(u,k))
 return set.slice(0,salvoCap25(u)).filter(k=>['gun','mg','special'].includes(k))
}
function owner25(b,i){return driver25(b.party,i)}
function fighter25(b,i=b.actor){
 const rider=b.party[i],driver=owner25(b,i)
 if(i===driver)return rider
 const car=b.party[driver]
 return {...rider,ride:car.ride,vehicle:car.vehicle,car:car.car,kit:car.kit,slot25:car.slot25,sp:car.sp,maxsp:car.maxsp,shells:car.shells,se25:car.se25,tune:car.tune,mods:car.mods,faults:car.faults,salvo25:car.salvo25}
}
function reserve25(b,i){
 const driver=owner25(b,i),u=b.party[driver]
 const balance={gun:u.shells,se:Math.min(u.se25??seCap25(u),seCap25(u)),shell:false}
 for(const o of b.orders)if(owner25(b,o.i)===driver){
  const bill=o.bill25
  balance.gun-=bill?.gun??(o.a==='gun'?1:o.a==='burst'?hits7(fighter25(b,o.i)):0)
  balance.se-=bill?.se??(o.a==='special'?seCost25(u):0)
  if(o.a==='shell')balance.shell=true
 }
 return balance
}
function quote25(b,i,a,slot='gun',custom){
 const u=fighter25(b,i),bal=reserve25(b,i)
 const shots=a==='salvo'?(custom||salvo25(u)):a==='burst'?Array(hits7(u)).fill(slot):[a]
 const gun=shots.filter(k=>k==='gun').length,se=shots.filter(k=>k==='special').length*seCost25(u)
 const chip=!broken(u,3)&&({尼克:'gun',艾米:'special',副炮双发:'mg'})[u.kit[3]]===a
 const times=chip&&bal.gun>=gun*2&&bal.se>=se*2?2:1
 const blocked=shots.find(k=>!weaponReady25(u,k))
 const error=a==='salvo'&&(shots.length>salvoCap25(u)||shots.some(k=>!['gun','mg','special'].includes(k)||shots.filter(l=>l===k).length>2))?'齐射配置有变':(!shots.length||a==='salvo'&&shots.length<2)?'请先在整备设置齐射':blocked?partLabels[mount25[blocked]]+(broken(u,mount25[blocked])?'大破':'空槽'):a==='shell'&&(bal.shell||u.kit[5]==='empty'||!missile(u.kit[5]))?'没有已装填的特殊炮弹':bal.gun<gun?'主炮余弹不足':bal.se<se?'S-E 余弹不足':''
 return {shots:times===2?[a,a]:shots,gun:gun*times,se:se*times,error}
}
function advice25(b,i){
 const u=fighter25(b,i),r=reserve25(b,i)
 if(weaponReady25(u,'mg'))return '可用副炮'
 if(weaponReady25(u,'gun')&&r.gun>0)return '可用主炮'
 if(weaponReady25(u,'special')&&r.se>=seCost25(u))return '可用 S-E'
 return '请防御或撤离'
}
function default25(b){
 const u=fighter25(b)
 if(!u.ride)return 0
 if(!quote25(b,b.actor,'gun').error)return 0
 if(!quote25(b,b.actor,'mg').error)return 1
 return 6
}
// No timers or synthetic inputs. The repeat gate runs only at the start of a decision phase.
function ordinary25(b){
 return !!(b.j.random&&!b.j.contract&&!b.j.story&&!b.j.boss&&!b.j.duel&&!b.j.battery&&!b.j.factory)
}
function toggleAuto25(b){
 if(b.auto25){
  b.auto25=false;footer25(b)
  toast('已暂停自动战斗 · 当前轮照常结算')
  return
 }
 if(!ordinary25(b))return toast('强敌与剧情战需要手动下令')
 if(b.phase!=='plan'||b.mode!=='main'||b.orders.length)return toast('请在本轮开始时开启自动战斗')
 b.auto25=true
 repeat25(b)
}
function factor25(b,i,row){
 const u=fighter25(b,i)
 return [owner25(b,i),u.ride?u.car:u.gun,u.ride?u.kit.slice(0,4).join('/'):'',row.a==='burst'?hits7(u):0].join('|')
}
function repeat25(b){
 const old=b.previous25,auto=b.auto25
 function stop(reason){
  b.auto25=false
  drawCombat()
  toast((auto?'自动暂停':'重复停止')+' · '+reason)
 }
 if(b.phase!=='plan'||b.orders.length||b.mode!=='main'||b.j.duel)return stop('请手动下令')
 if(auto&&!ordinary25(b))return stop('请亲自应战')
 if(!old&&!auto)return stop('先手动下令一轮，再从首人重复')
 if(old&&!old.some(o=>o.a!=='guard')&&auto)return stop('全员防御，需重新下令')
 const next=[]
 for(const [i,m] of b.party.entries()){
  if(!m.joined)continue
  const unit=fighter25(b,i)
  const halt=why=>stop(m.name+' '+why)
  if(m.hp<=m.maxhp*.25||unit.ride&&unit.sp<=unit.maxsp*.25)return halt('濒危')
  const row=old?old.find(o=>o.i===i):{i,a:'gun',riding25:unit.ride,target:live()[0]}
  if(!row||row.riding25!==unit.ride||!['gun','mg','burst','special','guard','salvo'].includes(row.a))return halt('需重新下令')
  if(row.actorKey25&&row.actorKey25!==factor25(b,i,row))return halt('乘员或武器有变化')
  if(row.a==='burst'&&!chain6(unit,i))return halt('连击不可用')
  const order={...row,target:row.a==='guard'?i:b.enemies[row.target]?.hp?row.target:live()[0]}
  if(unit.ride&&row.a!=='guard'){
   const quote=quote25({...b,orders:next},i,row.a,row.slot25)
   if(quote.error||old&&quote.shots.join('|')!==row.bill25?.shots?.join('|'))return halt(quote.error||'弹量变化')
   order.bill25=quote
  }
  next.push(order)
 }
 b.orders=next;resolveRound()
}
function tempo25(b){
 const e=b?.event
 if(!e||b.phase!=='play'||e.support||e.from>=3)return 1
 return e.a==='special'?.85:e.a==='mg'||!e.riding?1.5:1
}
function target25(b,index){
 const all=b.party.flatMap((u,i)=>u.hp&&owner25(b,i)===i?[i]:[])
 return all[(b.round+index-1)%all.length]??0
}
function orderEvents25(b,o){
 const u=fighter25(b,o.i),driver=owner25(b,o.i)
 const mounted=u.ride&&['gun','mg','burst','shell','special','salvo'].includes(o.a)
 const list=mounted?(o.bill25||quote25(b,o.i,o.a,o.slot25)).shots:Array(o.a==='burst'?hits7(u):1).fill(o.a)
 const ticket={}
 return list.map(k=>{
  const a=o.a==='burst'&&k==='gun'?'burst':k
  const w=weapon(u,k,o.i),item=o.a.startsWith('item:')?o.a.slice(5):null
  const ammo=o.a==='shell'?missile(o.shellKey):null
  let attack=ammo6[item]||(o.a==='burst'?round(w.power*burst7(u)):w.power)
  if(ammo)attack=round(attack*ammo.power)
  return {...o,a,from:mounted?driver:o.i,riding:u.ride,attack,attr:ammo?.attr||(item?({火瓶:'火焰',酸瓶:'毒气'})[item]||'炮弹':w.attr),ammo,item,ticket:o.a==='salvo'?{}:ticket,cost:mounted&&k==='gun'?1:0,seCost:mounted&&k==='special'?seCost25(u):0}
 })
}
function warning25(b){
 if(!b.j.battery)return alert14(b)
 const countdown=2-(b.round-1)%3
 return b.enemies.flatMap((m,i)=>m.hp?[(i?'左右'[i-1]+'舱':countdown?'巨炮 '+countdown+' 轮':'巨炮蓄力')+' → '+b.party[target25(b,i)].name+(m.iron?'〔故障〕':'')]:[]).join('　')
}
function eligible25(b,i){return b.party[i]?.joined&&!targetIssue20(b,i)}
function enterTarget25(b,ally){
 b.phase=ally?'ally':'aim'
 const ids=ally?[b.actor,...cardOrder20(b)]:live()
 b.target=ids.find(i=>ally?eligible25(b,i):!targetIssue20(b,i))
 if(b.target==null){b.phase='plan';b.target=live()[0];toast(ally?'没有可用的队员或车辆':'没有可用的目标')}
 return drawCombat()
}
function footer25(b){
 let box=$('quick25')
 if(!box){box=document.createElement('div');box.id='quick25';$('combat').append(box)}
 box.replaceChildren()
 if(b.auto25&&b.phase!=='end')box.append(btn('暂停自动 · Y',()=>toggleAuto25(b)))
 else if(b.phase==='plan'&&b.mode==='main'&&!b.orders.length&&ordinary25(b))box.append(btn('自动战斗 · Y',()=>toggleAuto25(b)))
 if(b.phase==='plan'&&b.mode==='main'&&b.previous25&&!b.orders.length&&!b.j.duel)box.append(btn('重复上轮 · T',()=>repeat25(b)))
 if(b.phase==='aim'){
  const ids=live().sort((i,j)=>point9(i+3).project(combatCam).x-point9(j+3).project(combatCam).x)
  for(const i of ids){
   const el=btn('',()=>{b.target=i;drawCombat()})
   el.textContent=b.enemies[i].name+' '+b.enemies[i].hp
   el.classList.toggle('active',b.target===i)
   box.append(el)
  }
  if(b.action==='burst'&&fighter25(b).ride){
   const bill=quote25(b,b.actor,'burst',b.slot25),u=fighter25(b)
   const note=document.createElement('span')
   note.textContent=cleanName(u.kit[mount25[b.slot25||'gun']])+' ×'+bill.shots.length+'　'+(bill.se?'S-E −'+bill.se:bill.gun?'主炮 −'+bill.gun:'弹药 ∞')
   box.append(note)
  }
  if(b.action==='salvo'){
   const bill=quote25(b,b.actor,'salvo','gun',b.salvoDraft25),u=fighter25(b)
   const text=document.createElement('span')
   text.textContent=bill.shots.map(k=>cleanName(u.kit[mount25[k]])).join(' → ')+'　主炮 −'+bill.gun+' / S-E −'+bill.se
   box.append(text)
  }
 }
}

// Fade the last trajectory while the next character starts acting. Never delay game time.
function streak25(e){
 if(!lens19.motion||e.from>=3||e.to<3||e.support||!battle.pending.some(a=>a.from<3&&!a.support))return
 const x=point9(e.from,.67).project(combatCam),y=point9(e.to,.55).project(combatCam)
 const w=innerWidth/2,h=innerHeight/2,dx=(y.x-x.x)*w,dy=(x.y-y.y)*h
 const arc=document.createElement('i')
 arc.className='wake25'
 const tint=e.a==='special'?'#b0e3ec':e.a==='mg'?'#ffbf65':'#eee5c6'
 Object.assign(arc.style,{left:(1+x.x)*w+'px',top:(1-x.y)*h+'px',width:Math.hypot(dx,dy)+'px',transform:'rotate('+Math.atan2(dy,dx)+'rad)',color:tint})
 $('combat').append(arc)
 const fade=arc.animate([{opacity:.7},{opacity:0}],{duration:720/speed25(),fill:'forwards'})
 fade.onfinish=fade.oncancel=()=>arc.remove()
}
function marks25(b,playing){
 for(const [i,m] of b.party.entries()){
  if(!m.hp||m.ride||owner25(b,i)!==i)continue
  const a=b.orders.find(o=>o.i===i)?.a,tag=a==='guard'?'防御':a==='repair'?'抢修':b.party.some(z=>z.hp&&z.ride)?'后排掩护':''
  if(!tag||playing&&b.event?.to===i)continue
  const p=document.createElement('span')
  p.className='posture25'
  Object.assign(p.style,anchor9(i));p.textContent=tag
  $('targets').append(p)
 }
}
