let battle=null,stage,combatCam,bolt,blast,sparks=[],shadows=[]
const skins={ant:'0x01',slime:'0x18',dog:'0xdog',hopper:'0x23',vulcan:'0x1b',water_ghost:'0x29',fire_ape:'0x1a',frogman:'0x28',cupboard_alien:'0x70',wasp:'0x22',polytan:'0x1a',cactus_monster:'0x19',core:'0x72',mm_2d:'0x51',mm_2e:'0x1a',mm_31:'0x23',mm_33:'0x32',mm_24:'0x1d',mm_26:'0x01',mm_2f:'0x28',mm_38:'0x19',mm_1f:'0x1a'}
const rivalSkin=k=>skins[k]||k.replace('mm_','0x')
function encounter(d){
 if(s.area!==1)return caveStep5(d)
 return wild6(d)
}
const friendly=[[8.23,.52],[5.25,-1.96],[5.94,3.74]],hostile=[[-3.25,.8],[-8.95,-.9],[-5.65,4.3],[-3.4,-4.1],[-8.7,1.68],[-6.16,-1.84]]
function prepareBattle(){
 stage=new T.Scene();combatCam=new T.PerspectiveCamera(33,16/9,.1,100)
 combatCam.position.set(.2,6.78,21.24);combatCam.lookAt(.2,.55,-.6)
 stage.add(new T.HemisphereLight(0xddeaff,0xc9a280,1.39))
 const light=new T.DirectionalLight(0xffeed0,2.72);light.position.set(-4,8,4);stage.add(light)
 let rim=new T.DirectionalLight(0xe1edf1,1.28);rim.position.set(3,3,-5);stage.add(rim)
 for(let i=0;i<9;i++){
  let m=new T.Mesh(shadeGeo,shadeMat);m.visible=false;stage.add(m);shadows.push(m)
 }
 buildBattery6()
 for(let [id,o] of Object.entries(monsters)){
  let size=new T.Box3().setFromObject(o).getSize(new V())
  o.scale.setScalar((id==='0x72'?3.9:2.76)/max(size.x,size.z,size.y*1.15,.2))
  o.rotation.y=({'0x23':1.84,'0xdog':1.77,'0x1b':0,'0x1c':-.16,'0x51':-1.21,'0x27':1.4})[id]??(size.x>size.z?0:1.45)
  o.visible=false;stage.add(o)
 }
 bolt=node(stage,new T.SphereGeometry(.105,8,6),new T.MeshBasicMaterial({color:0xfff2b8}),0,0,0)
 blast=new T.PointLight(0xffbd47,0,6);stage.add(blast)
 let geo=new T.IcosahedronGeometry(1,0)
 for(let i=0;i<28;i++){
  let m=node(stage,geo,new T.MeshBasicMaterial({color:[0xffeb99,0xff7632,0xffbc38,0x605450][i%4],transparent:true}),0,0,0)
  m.visible=false;sparks.push(m)
 }
}
function warmBattle(){
 for(let r of rigs)stage.add(r.hero,r.car)
 // Load shared prototypes and mount buffers outside the first input frame.
 const warm=new T.Group()
 const ids=new Set([...Object.keys(DB.ENEMIES),...Object.keys(uniques13)])
 for(const k of ids){const root=fauna13(k);warmFauna19(root);warm.add(root)}
 for(const u of createTeam())warm.add(vehicle9(u,false,true),barrel9(u.gun))
 stage.add(warm);for(const o of view9.fx)o.visible=true
 const rect=gl.getViewport(new T.Vector4())
 gl.setViewport(0,0,48,48)
 for(let bg of [txt.mine,view9.sky]){stage.background=bg;gl.render(stage,combatCam)}
 gl.setViewport(rect)
 warm.removeFromParent();for(const o of view9.fx)o.visible=false
}
function fight(j,saved21){
 if(j.story?.id==='lookout')j.battery=true
 fx4('encounter',.4)
 if(battle)return
 cancel();toast('');setStage6(j)
 if(j.group.filter(k=>k==='fire_ape').length===4&&!j.story&&!(s.jobs.north>=2))j.contract='north'
 if(j.group.includes('water_ghost')&&!j.story&&!(s.jobs.ape>=2))j.contract='ape'
 if(j.group.includes('cupboard_alien')&&!(s.jobs.alien>=2))j.contract='alien'
 if(j.story?.id==='factory')j.factory=true
 let enemies=j.group.map((key,i)=>{
  const def=edition22?.enemy(key)||DB.ENEMIES[key]||{name:'中枢',hp:1880,atk:142,def:108,weak:'电磁',gold:800,exp:400}
  const obj=new T.Group()
  let hp=j.duel?max(240,24*weapon(s.team[0],'gun',0).power):!i&&j.hp?j.hp:def.hp
  if(j.battery)hp=i?420:1800
  return {...def,def:j.battery?(i?6:10):def.def,key,name:j.battery?['巨炮','左导弹舱','右导弹舱'][i]:!i&&j.boss||def.name,obj,hp,cap:hp,lv:j.random?max(1,floor(s.chapter*.55)):max(1,s.chapter-1),damage:j.battery?(i?22:41):j.story?.id==='hound'?31:j.boss&&!j.contract&&!i?max(def.atk,46+s.chapter*7):def.atk}
 })
 let b=battle={j,enemies,iron:s.loot[iron8]||0,items:structuredClone(s.items||{}),party:structuredClone(s.team),med:s.med,parts:s.parts,round:1,phase:'plan',actor:0,orders:[],idx:0,target:0,mode:'main',time:0}
 prepare14(b)
 if(saved21){
  const {enemies:stored,j:original,...fields}=saved21
  Object.assign(b,fields);b.auto25=false
  b.enemies=stored.map((m,i)=>({...m,obj:enemies[i].obj}))
 }
 for(let [i,r] of rigs.entries()){
  stage.add(r.hero,r.car);r.Idle.weight=1;r.Running.weight=0
  let u=b.party[i];r.hero.rotation.x=0;if(!saved21)u.vehicle=s.tow?.car!==i&&s.tow?.driver!==i&&u.owned&&(u.ride||(!u.park&&!u.waiting&&mayDrive(s.area))||(u.park?.area===s.area&&dist(u.park)<2.2))
 }
 stage.background=view9.sky
 document.body.classList.add('combat');$('combat').hidden=false
 $('effects').getAnimations().forEach(a=>a.cancel())
 fitBattle()
 if(saved21){drawCombat();return}
 if(j.duel){
  b.round=0;b.phase='play';b.pending=[{from:3}];nextEvent()
 }else plan(0)
}
const live=()=>battle.enemies.flatMap((u,i)=>u.hp?[i]:[])
function plan(i){
 let b=battle
 while(i<3&&!b.party[i].hp)i++
 if(i===3)return resolveRound()
 b.phase='plan';b.actor=i;b.idx=0;b.mode='main';b.page6=0;b.target=live()[0];b.idx=default25(b);if(b.auto25)return repeat25(b);drawCombat()
}
function options(){
 const b=battle,u=fighter25(b),main=weapon(u,'gun',b.actor),alt=weapon(u,'mg',b.actor)
 if(b.mode==='link')return [...['gun','mg','special'].map(k=>{
  const q=quote25(b,b.actor,'burst',k)
  return ['连击 · '+fireNames25[k],q.error||cleanName(u.kit[mount25[k]])+' ×'+q.shots.length+(q.se?' −'+q.se:q.gun?' −'+q.gun:''),'chain:'+k,'']
 }),['返回','','back','']]
 if(b.mode==='items')return kitMenu6(b,u)
 if(!u.ride){
  if(b.mode==='skills')return [...(chain6(u,b.actor)?[['连击','× '+(hits7(u)),'burst','单体 · 每击威力 '+round(burst7(u)*100)+'%']]:[]),['防御','减伤','guard','本回合防御'],...(u.reserveGuns.length?[['切换武器',u.reserveGuns[0],'swapgun','轮换到下一把武器，不消耗本回合']]:[]),...(b.actor===1&&b.party.some(v=>v.vehicle)?[['战地修理','机械师','repair','为附近战车恢复 '+patch7(u)+' SP']]:[]),['返回','Esc','back','返回步战']]
  
  if(!b.j.duel)return [['攻击',main.id,'gun',aimText8(main.id)+' · 威力 '+main.power],['防御','减伤 50%','guard','本回合减伤'],['技能','Tab','skills','步战技能'],['道具','','items','选择物品'],u.vehicle&&!disabled(u)?['乘车',u.car,'ride','登上身边的战车']:['状态','Lv '+u.lv,'inspect','生命 '+u.hp+' / '+u.maxhp+'　防御 '+protection(u)],['逃跑',escape8(b.j)===1?'必定脱离':'R','flee','成功率 '+round(escape8(b.j)*100)+'%'],...u.reserveGuns.map((gun,i)=>['备武 '+(i+1),gun,'take:'+i,''])]
 }
 if(b.j.duel&&b.mode==='main')return [['攻击',main.id,'gun','战狗装甲很厚，撑过两轮攻击'],['防御','减伤','guard','伤害降低一半'],['技能','Tab','skills','选择步战技能'],['道具','','items','使用回复药']]
 const stock=reserve25(b,b.actor),combo=quote25(b,b.actor,'salvo')
 if(b.mode==='skills')return [
  !chain6(u,b.actor)?['技能说明','未解锁','inspect',b.actor===0?'猎人达到 2 级可使用战车连击':'战车连击为猎人专属']:[u.ride?'连射':'连击','× '+(hits7(u)),'burst','每击威力 '+round(burst7(u)*100)+'% · '+(u.ride?'消耗 '+(hits7(u))+' 枚炮弹':'步战连击')],
  ['防御','减伤 50%','guard','本回合伤害减半'],
  ['S-E',statusPart(u,2)||(u.kit[2]==='empty'?'空槽':cleanName(u.kit[2])+(quote25(b,b.actor,'special').shots.length===2?' ×2':'')+' '+stock.se+' / −'+quote25(b,b.actor,'special').se),'special','独立弹仓 · 全体打击'],
  b.actor!==1?['检查部件','车况','inspect',faultText(u)||'没有损坏的部件']:['战地修理','机械师','repair','修复 '+patch7(u)+' 点装甲，不消耗道具'],
  ['特殊炮弹',cleanName(shellKey8(u,b)),'shell',(missile(shellKey8(u,b))?.effect||'尚未装填')+' · 消耗一枚'],
  ['齐射',combo.error||combo.shots.map(k=>fireNames25[k]).join('·')+' −'+(combo.gun+combo.se),'salvo','齐射预览'],
  ['返回','Esc','back','返回武器选择']]
 return [
  [u.ride?'主炮':'攻击',u.ride?(statusPart(u,0)||(u.kit[0]==='empty'?'空槽':cleanName(main.id)+(quote25(b,b.actor,'gun').gun===2?' ×2':'')+' · '+stock.gun)):main.id,'gun',main.attr+' · 威力 '+main.power+(u.ride?' · 余 '+u.shells:' · 步战')],
  [u.ride?'副炮':'扫射',u.ride?(statusPart(u,1)||cleanName(alt.id)+(quote25(b,b.actor,'mg').shots.length===2?' ×2':'')):'多目标','mg','全体攻击 · 威力 '+alt.power+' · 弹药 ∞'],
  ['技能','Tab','skills','选择本回合的战斗技能'],
  ['道具','','items','战地补给 · 回复药 × '+b.med+'　修理包 × '+b.parts],
  ['乘降',owner25(b,b.actor)!==b.actor?'同乘':u.ride?'下车 · 步战':'上车 · 装甲','ride',u.car+' · '+(u.ride?'转为步战':'登车作战')+' · 不耗行动'],
  ['逃跑',escape8(b.j)===1?'必定脱离':'R','flee','战术撤退 · 成功率 '+round(escape8(b.j)*100)+'%'],['防御','减伤 50%','guard','本回合伤害减半']]
}
function chooseOrder(k){
 const b=battle;if(b.phase!=='plan')return
 const u=fighter25(b),row=options()[k]
 if(!row)return
 b.idx=k;let a=row[2];delete b.slot25;delete b.salvoDraft25
 if(a.startsWith('take:')){
  const i=Number(a.slice(5))
  ;[u.gun,u.reserveGuns[i]]=[u.reserveGuns[i],u.gun]
  b.idx=0;a='gun'
 }
 if(a==='burst'&&u.ride){b.mode='link';b.idx=0;return drawCombat()}
 if(a.startsWith('chain:')){b.slot25=a.slice(6);a='burst'}
 if(a==='swapgun'){u.reserveGuns.push(u.gun);u.gun=u.reserveGuns.shift();b.mode='main';b.idx=0;return drawCombat()}
 if(a==='next'){b.page6++;b.idx=0;return drawCombat()}
 if(a.startsWith('item:')){
  let key=a.slice(5)
  if((b.items[key]||0)<=b.orders.filter(o=>o.a===a).length)return toast('物品不足')
  b.action=a;return enterTarget25(b,!offensive8(key))
 }
 if(a==='inspect')return toast(u.name+' · '+row[3]);if(a==='back')return backOrder()
 if(a==='skills'||a==='items'){b.page6=0;b.mode=a;b.idx=0;return drawCombat()}
 if(a==='ride'){
  if(owner25(b,b.actor)!==b.actor||b.party.some((m,i)=>i!==b.actor&&owner25(b,i)===b.actor))return toast('多人同乘中，请先在编队分车')
  if(s.tow?.driver===b.actor&&!disabled(u))return toast('牵引中，暂时不可下车')
  if(!u.ride&&(!u.vehicle||disabled(u)||u.requiresArmor&&!u.sp))return toast('战车不在附近或需要维修')
  u.ride=!u.ride;b.idx=default25(b);return drawCombat()
 }
 if(a==='flee'){
  if(b.j.duel)return toast('先撑过警卫犬的袭击')
  if(Math.random()<escape8(b.j))return leaveBattle('撤离成功')
  b.orders.push({i:b.actor,a:'miss',target:b.actor});b.message='撤离失败';return plan(b.actor+1)
 }
 if(u.ride&&['gun','burst','shell','mg','special','salvo'].includes(a)){
  const bill=quote25(b,b.actor,a,b.slot25)
  if(bill.error)return toast(bill.error+' · '+advice25(b,b.actor))
  if(a==='salvo')b.salvoDraft25=bill.shots.slice()
 }
 if(a==='repair'&&(b.actor!==1||!u.hp))return toast('需要机械师操作')
 b.action=a
 if(a==='guard')return submit(b.actor)
 if(a==='heal'||a==='fix'||a==='repair'){
  if(a!=='repair'&&(a==='heal'?b.med:b.parts)<=b.orders.filter(o=>o.a===a).length)return toast('补给不足')
  return enterTarget25(b,true)
 }
 return enterTarget25(b,false)
}
// Reuse submission rules so directional targeting skips unusable recipients.
function targetIssue20(b,i){
 if(b.phase==='aim'&&b.action==='shell'&&shellKey8(fighter25(b),b)===iron8){
  const m=b.enemies[i]
  const planned=b.orders.filter(o=>o.a==='shell'&&o.target===i&&o.shellKey===iron8).length
  if(!mechanical8(m)||m.iron||planned>=(m.key==='rommel'?3-(m.lost15||0):1))return '请选择尚未卡膛的机械目标'
 }
 if(b.phase==='ally'){
  const u=b.party[i]
  const k=b.action.slice(5)
  if(cures8[k]&&!(k==='消火栓'?b.party.some(m=>affected8(k,m)):affected8(k,u)))return '没有可解除的状态'
  if(hp6[k]&&(!u.hp||u.hp>=u.maxhp)||sp6[k]&&(!u.hp||!u.vehicle||u.sp>=u.maxsp||disabled(u)))return '目标无需补给或不可用'
  if((sp6[k]||['fix','repair'].includes(b.action))&&owner25(b,i)!==i)return '请选同车驾驶员'
  if(!u.joined||(!u.hp&&['fix','repair'].includes(b.action))||['fix','repair'].includes(b.action)&&(!u.vehicle||disabled(u)||u.sp===u.maxsp)||b.action==='heal'&&(!u.hp||u.hp===u.maxhp))return '请选择需要补给的目标'
 }
}
function submit(target=battle.target){
 const b=battle,issue=targetIssue20(b,target)
 if(issue)return toast(issue)
 // A rejected tap must leave the keyboard cursor at the displayed target.
 b.target=target
 const u=fighter25(b),a=b.action
 const bill25=u.ride&&['gun','mg','special','shell','burst','salvo'].includes(a)?quote25(b,b.actor,a,b.slot25,b.salvoDraft25):null
 if(bill25?.error)return toast(bill25.error)
 b.orders.push({i:b.actor,a,target,riding25:u.ride,bill25,slot25:b.slot25,shellKey:a==='shell'?shellKey8(u,b):null});plan(b.actor+1)
}
function backOrder(){
 let b=battle
 if(b.phase==='end')return leaveBattle()
 if(b.phase==='play')return
 if(b.phase!=='plan'){b.phase='plan';b.target=live()[0];return drawCombat()}
 if(b.mode!=='main'){b.mode=b.mode==='link'?'skills':'main';b.idx=b.mode==='main'?default25(b):0;return drawCombat()}
 if(b.orders.length)return plan(b.orders.pop().i)

 b.idx=default25(b);drawCombat()
}
const cardOrder20=b=>[1,0,2].filter(i=>b.party[i].joined)
function moveAim20(b,d,horizontal){
 // Read the same projected centres used by target9, never reorder battle.enemies.
 const ids=b.phase==='ally'?cardOrder20(b):live()
 if(horizontal&&b.phase==='aim'){
  const x=[]
  for(const i of ids)x[i]=point9(i+3).project(combatCam).x
  ids.sort((a,c)=>x[a]-x[c])
 }
 const start=ids.indexOf(b.target)
 for(let n=1;n<ids.length;n++){
  const index=start+n*d
  // Never jump from the outermost target to the opposite side. Up/down still cycles.
  if(horizontal&&(index<0||index>=ids.length))break
  const i=ids[(index+ids.length)%ids.length]
  if(!targetIssue20(b,i)){b.target=i;return true}
 }
 return false
}
function battleKey(k,e){
 let b=battle;if(e.repeat)return
 if((k==='y'||b.auto25&&k==='escape')&&b.phase!=='end')return toggleAuto25(b)
 if(k==='escape'||k==='backspace')return backOrder()
 if(b.phase==='play')return
 if(['enter',' ','z','e'].includes(k))return b.phase==='end'?leaveBattle():b.phase==='plan'?chooseOrder(b.idx):submit()
 if(b.phase==='end')return
 if(b.phase==='plan'){
  if(k==='t'&&b.mode==='main')return repeat25(b)
  if(k==='r'&&b.j.duel)return toast('先撑过警卫犬的袭击');if(k==='tab'||k==='r'){b.mode='main';return chooseOrder(k==='r'?5:2)}
  if(/^[1-9]$/.test(k))return chooseOrder(Number(k)-1)
 }
 let d=['w','a','arrowleft','arrowup'].includes(k)?-1:['d','s','arrowright','arrowdown'].includes(k)?1:0
 if(!d)return
 if(b.phase==='plan'){let n=options().length;b.idx=(b.idx+d+n)%n}
 else if(!moveAim20(b,d,['a','d','arrowleft','arrowright'].includes(k)))return
 drawCombat()
}
function fitBattle(){focusArena9()}
function drawCombat(){
 focusArena9()
 const b=battle,playing=b.phase==='play',end=b.phase==='end',planMode=b.phase==='plan',ally=b.phase==='ally'
 const u=fighter25(b),opts=options(),active=playing?(b.event?.i??b.event?.from):b.actor
 if(!opts[b.idx])b.idx=0
 $('round').textContent=b.j.duel?(b.round?'车库　·　坚守 '+b.round+' / 2':'车库　·　突袭'):'ROUND '+String(b.round).padStart(2,'0')+(b.j.battery||b.round%3?'':' · 重击预警')
 $('combat').dataset.phase=b.phase
 $('notice').textContent=playing?b.message:end?'':warning25(b)
 $('cards').replaceChildren(...cardOrder20(b).map(i=>{
  let m=fighter25(b,i),card=document.createElement('article')
  card.className=(active===i?'active':'')+(ally&&b.target===i?' recipient18':'')
  if(active===i)card.setAttribute('aria-current','true')
  let bar=(key,n,total)=>'<div class="'+key+'">'+key.toUpperCase()+'<u><em style="width:'+n*100/total+'%"></em></u>'+n+'</div>'
  card.innerHTML=(badges8(m)?'<div class="mark8">'+badges8(m)+'</div>':'')+avatar(i)+'<aside><header>'+m.name+'<small>'+(m.ride?(owner25(b,i)!==i?'同乘':m.car)+' · 主'+m.shells+(m.kit[2]!=='empty'?' S'+(m.se25??seCap25(m)):''):'徒步')+'</small></header>'+bar('hp',m.hp,m.maxhp)+(m.ride?bar('sp',m.sp,m.maxsp):'')+'</aside>'
  const queued=b.orders.find(o=>o.i===i)
  const note=[queued?.a==='guard'?'防御':queued?'已下令':i===active?'':m.hp?'待命':'倒下',m.ride&&(m.sp<m.maxsp*.25?'装甲危急':Object.values(m.faults||{}).includes(2)?'大破':Object.values(m.faults||{}).includes(1)?'小破':'')].filter(Boolean).join(' · ')
  if(note){const mark=document.createElement('span');mark.className='flag25'+(/危急|大破|倒下/.test(note)?' urgent25':'');mark.textContent=note;card.append(mark)}
  if(ally){card.style.cursor='pointer';card.onclick=()=>submit(i)}
  return card
 }))
 $('wheel').replaceChildren();$('targets').replaceChildren()
 footer25(b)
 $('combat').classList.toggle('brief25',!!(end&&b.j.random&&!b.j.story&&!b.j.contract&&!b.j.boss&&!b.loss))
 if(end){
  receipt18(b)
  if(b.rent25){const label=$('wheel').querySelector('main div:nth-child(2) small');if(label)label.textContent='金币 · 已扣租金 '+b.rent25}
  return
 }
 marks25(b,playing)
 if(playing)return
 if(planMode){
  opts.forEach(([name,tag,key],i)=>cmd18(name,tag,key,()=>chooseOrder(i),b.idx===i))
  if(b.orders.length&&b.mode==='main')cmd18('撤回上一步','','back',backOrder)
 }else{
  // Keep both choices in the normal command grid. Legacy #confirmAim offsets overlap Cancel.
  cmd18(ally?'确认使用':'确认攻击',ally?b.party[b.target].name:'','ok',()=>submit(),true)
  cmd18('取消','','back',backOrder)
 }
 if(ally)return
 const mode=planMode?opts[b.idx][2]:b.action,ammo=mode==='shell'&&missile(shellKey8(u,b)),all=wide8(u,mode,mode.slice(5))||ammo?.area,near=splash8(u,mode,mode.slice(5))||ammo?.id==='stray'
 for(let i of live()){
  let m=b.enemies[i],o=btn('',()=>{
   if(planMode){
    const a=opts[b.idx][2]
    if(!(['gun','mg','special','shell','salvo','burst'].includes(a)||a.startsWith('take:')||a.startsWith('chain:')||a.startsWith('item:')&&offensive8(a.slice(5))))return
    chooseOrder(b.idx)
    if(b.phase==='aim'&&!targetIssue20(b,i)){b.target=i;drawCombat()}
   }else if(b.phase==='aim')submit(i)
  })
  target9(o,i+3)
  if(i===b.target||all||near&&abs(i-b.target)<=1||badges8(m)){o.className=i===b.target||all||near&&abs(i-b.target)<=1?'lock':'marked8';o.innerHTML='<span>'+m.name+'　'+m.hp+badges8(m)+'</span>'}
  $('targets').append(o)
 }
}
function resolveRound(){
 let b=battle;b.phase='play'
 b.previous25=b.orders.map(o=>({...o,actorKey25:factor25(b,o.i,o)}))
 b.pending=[...b.orders.flatMap(o=>orderEvents25(b,o)),...live().map(i=>({from:i+3,a:'enemy'}))]
 const rank=e=>e.from<3&&e.riding&&b.party[e.from].kit[3]==='HAL900'&&!broken(b.party[e.from],3)?0:['heal','fix','repair','guard','miss'].includes(e.a)||hp6[e.item]||sp6[e.item]||cures8[e.item]?0:e.from<3?2:b.j.factory&&b.enemies[e.from-3].key==='factory_eye'?1:3
 b.pending.sort((a,c)=>rank(a)-rank(c)||(a.from<3&&c.from<3?b.party[c.from].speed-b.party[a.from].speed:0))
 nextEvent()
}
function nextEvent(){
 const b=battle
 if(transition15(b))return
 if(!live().length||!b.party.some(u=>u.hp))return finish()
 if(!b.j.duel&&b.pending[0]?.from>=3&&b.dogRound25!==b.round){
  b.dogRound25=b.round
  const note=typeof dog25==='function'&&dog25(b)
  if(note){b.time=0;b.event={from:0,to:0,support:true,enemySkill:true};b.message=note;return drawCombat()}
 }
 let e=b.pending.shift()
 if(!e){if(b.j.duel&&b.round===2)return finish();tick8(b);b.round++;b.orders=[];return plan(0)}
 b.event=e;b.time=0
 let u=b.party[e.from]
 if(e.from>=3){
  let enemy=b.enemies[e.from-3]
  if(!enemy.hp)return nextEvent()
  if(enemy.key==='runner'&&b.round===1&&b.party.some(t=>t.hp&&t.ride&&!broken(t,3)&&t.kit[3]==='追击芯片')){
   enemy.stall15=true;e.support=e.enemySkill=true;e.to=e.from;b.message='追击芯片 · 拦截成功，再争取一轮';return drawCombat()
  }
  if(enemy.key!=='runner'&&(active8(enemy,'jam')||active8(enemy,'ice')||active8(enemy,'sleep')||enemy.iron&&Math.random()<.30)){
   if(enemy.iron)enemy.jamRound25=b.round
   e.support=e.enemySkill=true;e.to=e.from;b.message=enemy.name+' · '+(enemy.iron?'卡膛':badges8(enemy))+' · 停止行动';return drawCombat()
  }
  if(huntKeys15.has(b.j.contract)&&e.from===3&&brief15[enemy.key]){
   if(pattern15(b,enemy,e))return
  }else if(charge14(b,enemy,e)||(!e.skill14&&enemyAction6(b,e,enemy)))return drawCombat()
  const weighted=b.party.flatMap((m,i)=>!m.hp||owner25(b,i)!==i?[]:m.ride?[i,i]:[i])
  if(b.j.battery)e.focus14=target25(b,e.from-3)
  e.target=owner25(b,e.focus14??choose(weighted))
  if(!b.party[e.target]?.hp)return nextEvent()
  let guard=b.orders.some(o=>owner25(b,o.i)===e.target&&o.a==='guard')
  if(active8(enemy,'cement')&&b.round%2===0){e.support=e.enemySkill=true;e.to=e.from;b.message=enemy.name+' · 凝固，行动延迟';return drawCombat()}
  const target=b.party[e.target],heavy=enemy.aimed||e.bomb||!b.j.battery&&!b.j.duel&&b.round%3===0;enemy.aimed=false
  let raw=Journey.damage(DB,round(enemy.damage*reduced8(enemy)*(e.scale15??(e.skill14?1.16:heavy?1.25:1))),floor(protection(target)*armor8(target)),enemy.lv,aptitude7(target),floor(Math.random()*256))
  e.loss=max(1,round(raw*(guard?.5:1)));e.to=e.target
  if(active8(enemy,'tears')&&Math.random()<.55){e.loss=0;b.message='泪雾遮蔽 · 落空';return drawCombat()}
  if(target.ride&&!broken(target,3)&&target.kit[3]==='HAL900'&&Math.random()<.08){e.loss=0;b.message='HAL900 · 规避';return drawCombat()}
  if(target.ride&&target.kit[2]==='截击'&&!broken(target,2)&&e.from>3&&b.j.battery&&(target.se25??seCap25(target))>=1&&Math.random()<.55){
   target.se25=(target.se25??seCap25(target))-1;e.loss=0;b.message='迎击导弹 · S-E −1';return drawCombat()
  }
  if(target.ride&&target.kit[3]==='拦截芯片'&&!broken(target,3)&&Math.random()<.24){e.loss=0;b.message='拦截成功';return drawCombat()}
  b.message=e.skill14?enemy.name+' · '+e.skill14[0]+' → '+target.name:e.bomb?'自爆！':b.j.duel&&!b.round?'战狗的背炮瞄准了'+target.name+'！':enemy.name+'  还击  ·  '+b.party[e.target].name
 }else if(!u.hp||!b.party[e.i].hp)return nextEvent()
 else if(e.a==='miss'||cures8[e.item]||hp6[e.item]||sp6[e.item]){
  e.to=e.target;e.support=true;b.message=u.name+' · '+(e.item||'撤离失败')
 }else if(e.a==='heal'||e.a==='fix'||e.a==='repair'||e.a==='guard'){
  e.to=e.a==='guard'?e.from:e.target;e.support=true
  fx4(e.a==='heal'?'heal':e.a==='guard'?'confirm':'repair',.36);b.message=u.name+'  ·  '+({heal:'回复药',repair:'战地修理',fix:'修理包',guard:'防御'})[e.a]
 }else{
  if(e.riding&&!u.ride&&!e.item)return nextEvent()
  const caster=b.party[e.i]
  if(active8(caster,'shock')&&Math.random()<.22||active8(caster,'confused')&&Math.random()<.35){
   e.support=e.enemySkill=true;e.to=e.from;b.message=caster.name+' · 干扰中断';return drawCombat()
  }
  e.attack=round(e.attack*power8(caster))
  if(e.ammo?.id==='iron'&&(!b.enemies[e.target].hp||b.enemies[e.target].iron||!mechanical8(b.enemies[e.target])||b.enemies[e.target].lost15===3))return nextEvent()
  if(u.ride&&broken(u,({gun:0,burst:0,shell:0,mg:1,special:2})[e.a]))return nextEvent()
  if(e.seCost&&(u.se25??seCap25(u))<e.seCost)return nextEvent()
  e.target=Continuity.launch(e.ticket,e.target,live(),u,e.cost,wide8(u,e.a,e.item)||e.ammo?.area)
  if(e.target<0)return nextEvent()
  if(e.seCost)u.se25=(u.se25??seCap25(u))-e.seCost
  if(e.ammo){
   if(u.kit[5]==='empty'&&b.iron>0)b.iron--
   else u.kit[5]='empty'
  }
  if(e.item)b.items[e.item]--
  e.to=3+e.target
  const voice25=e.a==='special'?(/雷电|电光|激光/.test(u.kit[2])?'laser':'missile'):e.a==='mg'?'shot':u.ride?'custom_11_cannon_fire':'shot'
  fx4(voice25,.42);b.message=caster.name+'  ·  '+(e.item||e.shellKey|| (e.a==='burst'?'连击 · '+weapon(u,e.a,e.from).id:weapon(u,e.a,e.from).id))
 }
 drawCombat()
}
function impact(e){
 let b=battle,dmg=0
 if(e.enemySkill)return
 streak25(e)
 if(e.bomb)b.enemies[e.from-3].hp=0
 if(cures8[e.item]){
  b.message+=cure8(b,e.item,e.to)?' · 状态已解除':' · 未消耗'
  return drawCombat()
 }
 if(hp6[e.item]||sp6[e.item]){
  const m=b.party[e.to],hp=!!hp6[e.item],field=hp?'hp':'sp'
  const add=min((hp?m.maxhp:m.maxsp)-m[field],hp6[e.item]||sp6[e.item])
  if(add>0&&m.hp&&(hp||m.vehicle&&!disabled(m))&&b.items[e.item]>0){m[field]+=add;b.message+=' +'+add+' '+field.toUpperCase();b.items[e.item]--;fx4(hp?'heal':'repair')}
  return drawCombat()
 }
 if(e.from>=3){
  let u=b.party[e.to]
  assistGuard25(u,e,b);afflict8(u,e);dmg=e.loss
  if(u.ride){

   const beforeArmor=u.sp,fault=hitHull(u,e.loss)
   if(beforeArmor>0&&!u.sp)b.message+=' · 装甲耗尽'
   if(!u.ride)for(const m of b.party)if(m.passenger25===e.to)delete m.passenger25
   if(fault){b.message+='　'+fault;fx4('sound_shield_break')}
   else fx4('tank_hit',.44)
  }else{Journey.hurt(u,e.loss);fx4('hit_flesh',.42)}

 }else if(e.a==='heal'||e.a==='fix'||e.a==='repair'){
  let m=b.party[e.to]
  if(!m.hp||e.a!=='heal'&&(!m.vehicle||disabled(m)))return drawCombat()
  if(e.a==='heal'){dmg=-min(50,m.maxhp-m.hp);if(dmg)b.med--;m.hp-=dmg}
  else{dmg=-min(e.a==='repair'?patch7(b.party[e.from]):60,m.maxsp-m.sp);if(dmg&&e.a==='fix')b.parts--;m.sp-=dmg}
 }else if(!e.support){
  const actor=b.party[e.from]
  for(let i of splash8(actor,e.a,e.item)||e.ammo?.id==='stray'?live().filter(i=>abs(i-e.target)<=1):e.ammo?.area||wide8(actor,e.a,e.item)?live():[e.target]){
   let foe=b.enemies[i],m=b.party[e.from],crit=e.ammo?.id==='heat'||Math.random()<.07+(m.ride&&!broken(m,3)?({HAL900:.05,会心芯片:.20}[m.kit[3]]||0):0)
   if(inflict8(foe,e,i))continue
   let weak=!!foe.weak?.includes(e.attr),resist=!!foe.resist?.includes(e.attr)
   let amount=Journey.damage(DB,mechanical8(foe)&&!m.ride?round(e.attack*(e.item==='穿甲弹'||e.attr==='电磁'?1.55:e.item==='手雷'||e.item==='导弹'?1.25:1)):e.attack,['heat','acid'].includes(e.ammo?.id)?0:floor(foe.def*(pierce6(e.item)?.25:e.ammo?.id==='scatter'?.5:1)*(foe.hidden>=b.round?2:1)*armor8(foe)),aptitude7(fighter25(b,e.i)),foe.lv,floor(Math.random()*256))
   if(b.j.story?.id==='heart'&&i===0&&b.enemies.slice(1).some(e=>e.hp)){amount*=.2;b.message='护卫屏障 · 先击破两翼'}
   amount=max(1,round(amount*(weak?1.5:resist?.65:1)*(crit&&e.ammo?.id!=='heat'?1.6:1)))
   if(weak&&m.ride&&m.kit[3]==='追击芯片'&&!broken(m,3)&&!broken(m,1)&&m.kit[1]!=='empty'&&!e.ticket.chase){
    e.ticket.chase=true;b.pending.unshift({...e,applied:false,collateral:null,a:'mg',cost:0,seCost:0,attr:weapon(m,'mg').attr,attack:weapon(m,'mg').power,ammo:null,item:null,shellKey:null});b.message+=' · 追击'
   }
   if(i!==e.target)(e.collateral??=[]).push(i+3)
   foe.hp=max(0,foe.hp-amount)
   if(b.j.battery&&i===0&&!foe.hp)b.enemies.forEach(v=>v.hp=0)
   if(foe.key==='runner'&&weak&&b.round===1)foe.stall15=true
   break14(b,foe,e,weak)
   if(i===e.target){dmg=amount;if(weak||crit)b.message+=crit?' · 会心':' · 弱点'}
  }
 }
 if(b.j.duel)b.enemies[0].hp=max(1,b.enemies[0].hp)
 if(dmg){
  let m=$('effects');Object.assign(m.style,anchor9(e.to))
  m.textContent=dmg<0?'+'+(-dmg):'−'+dmg;m.style.color=dmg<0?'#72ffc0':'#fff4be'
  m.animate([{opacity:1,transform:'translate(-50%,-45%) scale(1.2)'},{opacity:0,transform:'translate(-50%,-126%)'}],{duration:580})
 }
 drawCombat()
}
function finish(){
 let b=battle;b.auto25=false;b.phase='end';b.loss=!b.party.some(u=>u.hp);fx4(b.loss?'lose':'73')
 b.reward=b.j.random&&!huntKeys15.has(b.j.contract)?b.enemies.reduce((sum,m)=>sum+(m.gold??5),0):0
 if(!b.loss&&typeof registerKills25==='function')registerKills25(b)
 b.rent25=!b.loss&&b.party.some(u=>u.ride&&u.loan)&&b.reward>0?max(1,floor(b.reward*.10)):0
 b.reward-=b.rent25
 b.xp=b.enemies.reduce((sum,m)=>sum+(m.exp??10),0)
 b.message=b.j.duel&&!b.loss?'轰鸣声从车库深处传来……':b.loss?'全队战败 · 救援抵达':'胜利　经验 +'+b.xp+(b.reward?'　+'+b.reward+' G':b.j.contract?'　返回办事处领奖':'　目标已清除')
 if(!b.loss&&huntKeys15.has(b.j.contract)&&!(s.jobs[b.j.contract]>=2)){
  const reward15=preview15(b)
  if(reward15)b.message+='　'+reward15
 }
 const key14=b.j.battery?'coastal_battery':find14[b.j.contract]
 if(!b.loss&&prize14[key14]&&!s.flags['prize.'+key14])b.message+='　战利品 · '+prize14[key14]
 drawCombat()
}
function leaveBattle(msg){
 let b=battle;if(!b)return
 for(let e of b.enemies){e.obj.visible=false;if(e.obj.userData.transient)e.obj.removeFromParent()}
 if(s.loot[iron8])s.loot[iron8]=b.iron;s.items=b.items;s.med=b.med;s.parts=b.parts
 b.party.forEach((m,i)=>{
  if(!m.joined)return
  if(!m.ride&&s.tow?.driver===i)m.vehicle=true
  if(m.ride)m.park=null
  else if(m.vehicle&&!m.park)m.park={area:s.area,x:rigs[i].x,z:rigs[i].z,dir:rigs[i].dir}
  if(!m.hp){if(m.owned&&!m.park&&s.tow?.car!==i&&!m.waiting)m.park={area:s.area,x:rigs[i].x,z:rigs[i].z,dir:rigs[i].dir};m.ride=false;m.waiting=false;if(!(s.flags.casualties??=[]).includes(i))s.flags.casualties.push(i)}
  delete m.marks;delete m.immunity;delete m.vehicle
 })
 resetCrew19();lens19.reset();blast.intensity=0;view9.emitter.perform(null)
 for(const m of shadows)m.visible=false
 view9.span.visible=false;view9.rails.visible=false;view9.floor.visible=true;view9.b=null;view9.items=[];view9.boxes=[]
 s.team=b.party;battle=null;document.body.classList.remove('combat');$('combat').hidden=true
 if(b.loss){
  droppedTow()
  for(let m of crew()){m.ride=false;m.waiting=m.owned&&!m.park&&!disabled(m)}
  enter(10,7,9);return sequence('doctor.revival',()=>reviveScene(true))
 }
 if(s.tow&&!s.team[s.tow.driver].ride){let u=fleet()[s.tow.car];u.park={area:s.area,x:s.x,z:s.z,dir:heading};delete s.tow}
 for(let r of rigs)env.scene.add(r.hero,r.car)
 settle6();assemble();moveArt(.016,false)
 if(b.withdraw15)return commit('目标逃脱 · 悬赏仍有效')
 if(b.phase==='end'){
  s.win++;s.g+=b.reward
  award(s,b.xp,award6(b))
  if(b.j.contract&&!(s.jobs[b.j.contract]>=2)){
   if(huntKeys15.has(b.j.contract)){
    const feedback15=win15(b)
    if(typeof feedback15==='string')msg=feedback15
   }
   s.jobs[b.j.contract]=2
   for(const p of env.points)if(p.huntKey13===b.j.contract){p.off=true;p.hunt13.visible=false;if(p.el)p.el.hidden=true}
  }
  if(b.j.contract==='alien')s.flags.cupboard_alien_defeated=true
  if(b.j.duel)return wolfRescue()
  if(b.j.story)return mission(b.j.story)
  if(b.j.onWin)return b.j.onWin()
 }
 commit(msg)
}
