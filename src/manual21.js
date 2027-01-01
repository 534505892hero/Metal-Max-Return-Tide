// A single navigation state for equipment, inventory and the two training sheets.
const bookTabs21=[['person','人物','人物档案'],['tank','战车','战车整备'],['bag','物品','物品库存'],['power','强度','小队强度'],['notes','见闻','旅途见闻'],['guide','指南','操作指南']]
const terminalBag21=()=>document.body.classList.contains('manual5')&&$('info').dataset.book==='bag'
function renderBook21(page,idx,sheet){
 const car=page==='tank',person=page==='person',agent=car||person||page==='power'
 if(!s.team[idx]?.joined)idx=0
 if(car&&!s.team[idx].owned&&s.team.some(v=>v.owned&&v.joined))idx=s.team.findIndex(v=>v.owned&&v.joined)
 const u=s.team[idx],actions=[],go=(t,i=idx,sub='gear')=>book5(t,i,sub)
 const button=(text,fn,cls='',extra='')=>'<button type="button" class="'+cls+'" data-op="'+(actions.push(fn)-1)+'" '+extra+'>'+text+'</button>'
 const tab=(label,fn,active,key)=>button(label,fn,active?'lit5':'','data-page="'+key+'" aria-pressed="'+active+'"')
 const title=bookTabs21.find(t=>t[0]===page)[2]
 const nav='<nav aria-label="整备分类">'+bookTabs21.map(([key,label])=>tab(label,()=>go(key),key===page,key)).join('')+'<b>'+s.g.toLocaleString('en-US')+' G</b></nav>'
 const roster=car?'<aside class="roster21">'+s.team.map((m,j)=>!m.joined||!m.owned?'':button(carLabel25(m)+'<small>'+m.name+'</small>',()=>go(page,j,'gear'),idx===j?'active5':'')).join('')+'</aside>':agent?'<aside class="roster21">'+s.team.map((m,j)=>!m.joined?'':button('<span>0'+(j+1)+'</span>'+m.name+'<small>Lv '+m.lv+'</small>',()=>go(page,j,sheet),idx===j?'active5':'','aria-pressed="'+(idx===j)+'"')).join('')+'</aside>':''
 const carExists=!car||u.owned
 let main=agent?'<div class="preview21">'+roster+(carExists?plate9(u,idx,car):'<div class="missing21">'+icon5('tank')+'<strong>暂无战车</strong></div>')+'</div>':''
 let body=''
 if(person){
  body+='<div class="sheets21">'+[['gear','装备'],['skills','技能培养'],['history','成长记录']].map(([key,t])=>tab(t,()=>go(page,idx,key),key===sheet,key)).join('')+'</div>'
  body+='<div class="pages21">'+(sheet==='gear'?loadout21(idx,button,false):'')+'</div>'
 }else if(car){
  body+=carExists?sheet==='compare'?button('返回单车',()=>go('tank',idx))+fleetGrid25(idx,button):loadout21(idx,button,true):'<div class="emptyBook21">该成员还没有配属战车。</div>'
 }else if(page==='power')body+=crewStrip25()+powerSheet21(idx)
 else if(page==='notes')body+=button('猎人电台',()=>radio25())+notesSheet21()
 else if(page==='guide')body+='<div class="guide21">'+guide21()+'</div>'
 else body+='<div class="items21"></div>'
 main+='<article class="folio21">'+body+'</article>'
 panel(title,'',[],true)
 document.body.classList.add('manual5')
 const info=$('info')
 delete info.dataset.picking
 info.dataset.book=page;info.dataset.sheet=sheet
 info.innerHTML=nav+'<div class="spread21 '+(agent?'two21':'')+'">'+main+'</div>'
 for(const el of info.querySelectorAll('[data-op]'))el.onclick=()=>{fx4('4f',.3);actions[+el.dataset.op]()}
 if(agent&&carExists){
  if(car)showCar9(u)
  else inspect13(idx)
 }
 if(person&&sheet==='gear')info.querySelector('.pages21').insertAdjacentHTML('beforeend','<details class="details25"><summary>车组状态与备武</summary>'+crewStrip25()+'</details>')
 if(person&&sheet==='skills')mountSkills21(info.querySelector('.pages21'),idx)
 if(person&&sheet==='history')mountHistory21(info.querySelector('.pages21'),idx)
 if(page==='bag')refreshBag21()
 info.querySelector('nav .lit5')?.focus({preventScroll:true})
}
function loadout21(idx,button,car){
 const u=s.team[idx],gear=equipment(u),kind=car?'tank':'person'
 let html='<div class="vitals21">'+(car?
  meter5('SP',u.sp,u.maxsp,'#ffbf64')+meter5('载重',gear.mass,gear.cap,'#98d4bc'):
  meter5('HP',u.hp,u.maxhp,'#98d4bc')+'<span>经验 <b>'+u.xp+'</b></span><span>技能点 <b>'+u.pp+'</b></span>')+'</div>'
 if(car)html+=tankHardware25(u,idx,button)
 if(!car){
 html+='<div class="slots5 gear21">'
 for(const [label,k,slot] of equipmentRows5(u,kind)){
  const name=cleanName(k)
  const detail=k==='empty'?'':describe(k).replace(name+'　','').replace(name+' · ','')
  html+=button(icon9(k)+'<span><small>'+label+'</small><b>'+name+'</b>'+(detail?'<small>'+detail+'</small>':'')+'</span>',()=>gearPick5(idx,kind,label,slot,k),k==='empty'?'isEmpty21':'','data-slot="'+label+'"')
 }
 html+='</div>'
 }
 if(car){
  html+='<div class="inline21">'+button('底盘工坊',()=>workshop25(idx))+button('乘降',()=>{cancel();mount(idx)})+button(s.tow?'解除牵引':'车辆牵引',()=>{cancel();towMenu()})+(s.team[1].joined?button('战地修理',()=>fieldRepair5(idx)):'')+'</div>'
 }else{
  const list=u.reserveGuns||[]
  html+='<div class="section21">备用武器　'+list.length+' / 2</div>'
  for(let k=list.length;k<2;k++)html+='<div class="reserve21">'+icon9('empty')+'备用 '+(k+1)+'　'+button('从库存选择',()=>reserve6(idx))+'</div>'
  for(const [n,k] of list.entries())html+='<div class="reserve21">'+icon9(k)+'<strong>备用 '+(n+1)+'　'+k+'</strong>'+button('换用',()=>reserveAction21(idx,n,true))+button('收回',()=>reserveAction21(idx,n,false))+'</div>'
 }
 const modules=Object.entries(car?u.modules8||{}:u.face8?{face8:u.face8}:{})
 if(modules.length)html+='<div class="section21">'+(car?'车载附件':'面部防护')+'</div><div class="slots5 gear21">'+modules.map(([slot,k])=>button(icon9(k)+'<span>'+k+' · 卸下<small>'+note8[k]+'</small></span>',()=>mount8(idx,slot,null))).join('')+'</div>'
 return html
}
function powerSheet21(i){
 const u=s.team[i],val=stats7(u,i),vehicle={...u,ride:true}
 const block=(title,rows)=>'<div class="section21">'+title+'</div><div class="metrics21">'+rows.map(([name,value])=>'<div><span>'+name+'</span><b>'+value+'</b></div>').join('')+'</div>'
 const attrs=keys=>keys.map(k=>[captions7[k],val[k]])
 return '<div class="vitals21">'+meter5('HP',u.hp,u.maxhp,'#9ae2bd')+'<span>'+(u.lv>=expTable.hp.length?'满级':'距升级 '+(expTable.exp[u.lv-1]-u.xp)+' EXP')+'</span></div>'+
 block('步战能力',attrs(['atk','def','strength','speed','vitality','intelligence']))+
 block('职业能力',[...attrs(ranks7),['战地修理',i===1?patch7(u)+' SP':'—']])+
 (u.owned?block('车战能力 · '+u.car,[['主炮威力',u.kit[0]==='empty'||broken(u,0)?'—':weapon(vehicle).power],['战车防御',protection(vehicle)],['装甲',u.sp+' / '+u.maxsp],['主炮弹药',u.shells+' / '+mainCapacity25(u)]]):'')
}
function notesSheet21(){
 // Personal memories are explicitly gated. Never read BOOK, routes or future objectives here.
 const memories=[['home_departed','离家，成为猎人'],['sister_towel_taken','姐姐的抽屉'],['fox_safe','红狼解围'],['fox_home','爸爸赠送修理包'],['cliff_joined','克里夫同行'],['mekki_ring_returned','送还结婚戒指'],['pobo_statue_unveiled','学校的谢礼'],['bar_story','奥多酒吧'],['cupboard_alien_defeated','衣柜异形'],['m1_bought','购入 M1']]
 const rows=memories.filter(([k])=>s.flags[k]).map(([,title])=>title)
 for(const j of [1,2])if(s.team[j].joined&&(j!==1||!s.flags.cliff_joined))rows.push(s.team[j].name+'同行')
 if(s.flags.mornings)rows.push('在家休息 '+s.flags.mornings+' 次')
 const list=arr=>'<div class="notes21">'+arr.map(title=>'<div>'+title+'</div>').join('')+'</div>'
 const places=[...new Set(s.visit.filter(n=>lands[n]).map(place))]
 return '<div class="section21">亲历事件</div>'+(rows.length?list(rows):'<div class="emptyHint21">还没有记录。</div>')+(places.length?'<div class="section21">到访地点</div>'+list(places):'')
}
// Item actions own only the floating layer. The original inventory stays mounted.
function itemPanel21(title,text,actions){
 if(!terminalBag21())return panel(title,text,actions)
 const info=$('info'),layer=$('target21')||document.createElement('div')
 layer.id='target21';layer.setAttribute('role','dialog');layer.setAttribute('aria-modal','true');layer.setAttribute('aria-label',title)
 layer.innerHTML='<div class="pop21"><div class="section21"></div><p>'+text+'</p></div>'
 const card=layer.firstElementChild
 card.firstElementChild.textContent=title
 if(!layer.isConnected){
  layer.origin=document.activeElement
  info.append(layer)
  info.querySelector('.spread21').inert=info.querySelector('nav').inert=true
 }
 for(const [name,fn] of actions){
  const button=btn(name,['返回','退出'].includes(name)?closeTarget21:()=>{info.dataset.picking='true';try{fn()}finally{delete info.dataset.picking;if(button.isConnected&&document.activeElement===document.body)button.focus({preventScroll:true})}})
  card.append(button)
 }
 layer.onclick=e=>{if(e.target===layer)closeTarget21()}
 card.querySelector('button')?.focus({preventScroll:true})
}
function closeTarget21(){
 const layer=$('target21')
 if(!layer)return
 const info=$('info')
 layer.remove()
 info.querySelector('.spread21').inert=info.querySelector('nav').inert=false
 if(layer.origin?.isConnected)layer.origin.focus({preventScroll:true})
}
function selectCrew21(title,fn,onlyCars){
 const rows=[]
 const healing=title.startsWith('回复药')||title.startsWith('修理包')
 for(const [i,u] of s.team.entries()){
  if(!u.joined||u.hp<=0||onlyCars&&!u.owned)continue
  if(healing&&(onlyCars?u.sp>=u.maxsp||disabled(u)||!nearby5(u):u.hp>=u.maxhp))continue
  const text=onlyCars?u.car+'　SP '+u.sp+' / '+u.maxsp:u.name+'　HP '+u.hp+' / '+u.maxhp
  rows.push([text,()=>fn(i)])
 }
 itemPanel21(title,rows.length?onlyCars?'选择战车':'选择队员':'没有可选的战车',[...rows,['返回',closeTarget21]])
}
function useBag21(k){
 if(k==='回复药'||k==='修理包'){
  const car=k==='修理包',n=car?60:50
  return pickCrew(k+'　+'+n+(car?' SP':' HP'),i=>{
   const m=s.team[i],amount=car?'parts':'med',f=car?'sp':'hp',cap=car?m.maxsp:m.maxhp
   if(!s[amount])return toast('物品已用完')
   if(!car&&!m.hp)return toast('队员已倒下')
   if(car&&(!nearby5(m)||disabled(m)))return toast('请确认车辆位置和车况')
   if(m[f]>=cap)return toast(car?'装甲已满':'生命已满')
   const delta=min(n,cap-m[f])
   m[f]+=delta;s[amount]--;fx4(car?'repair':'heal');commit((car?m.car:m.name)+' +'+delta+(car?' SP':' HP'));refreshBag21()
  },car)
 }
 if(s.loot[k]){
  const vehicle=carPart6(k)
  return pickCrew('装配 · '+k,i=>fit(i,k,vehicle?'tank':'person'),vehicle)
 }
 keys6(k)
}
function refreshBag21(){
 const info=$('info'),bag=info.querySelector('.items21'),pane=info.querySelector('.folio21')
 if(!bag)return
 closeTarget21()
 const previous=document.activeElement?.dataset.item,top=pane.scrollTop
 const html=[crewStrip25()+'<div class="inline21"><button id="batchHeal25">全队恢复</button></div>']
 const group=(name,stock)=>{
  const rows=Object.entries(stock).filter(([,q])=>q>0)
  if(!rows.length)return
  html.push('<div class="section21">'+name+'</div><div class="slots5 bag21">')
  for(const [k,n] of rows){
   const icon=k==='回复药'?icon5('plus'):k==='修理包'?icon5('tool'):k==='参丸'||Object.hasOwn(rackArt20,k)?sprite20(k):icon9(k)
   const desc=weaponNote25(k)|| (k==='回复药'?'一名队员恢复 50 HP':k==='修理包'?'车旁补充 60 SP，不能修复大破':goods[k]||note8[k]?explain7(k):'靠近对应地点调查或使用')
   html.push('<button data-item="'+k+'">'+icon+'<span>'+k+'　<b>× '+n+'</b><small>'+(['探雷器','探测仪'].includes(k)?s.flags[k]?'开启 · ':'关闭 · ':'')+desc+'</small></span></button>')
  }
  html.push('</div>')
 }
 group('随身物品',{'回复药':s.med,'修理包':s.parts,...s.items})
 group('人物装备',Object.fromEntries(Object.entries(s.loot).filter(([k])=>!carPart6(k))))
 group('战车装备',Object.fromEntries(Object.entries(s.loot).filter(([k])=>carPart6(k))))
 html.push(heldGear25())
 bag.innerHTML=html.join('')||'<div class="emptyBook21">目前没有可用物品。</div>'
 $('batchHeal25').onclick=batchHeal25
 const buttons=Array.from(bag.querySelectorAll('[data-item]'))
 for(const el of buttons)el.onclick=()=>{el.focus({preventScroll:true});fx4('4f',.3);useBag21(el.dataset.item)}
 if(previous)(buttons.find(el=>el.dataset.item===previous)||buttons[0])?.focus({preventScroll:true})
 pane.scrollTop=top
}
