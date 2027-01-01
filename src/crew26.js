// The matrix holds only indices. Vehicle state is committed by the existing
// parking and assignment validator after all edits have been staged.
;(()=>{
const elem=(kind,cls,text)=>{
 const n=document.createElement(kind)
 if(cls)n.className=cls
 if(text!==undefined)n.textContent=text
 return n
}
function seatBlock(v){
 if(v.loan)return '租赁锁定'
 if(disabled(v))return '停驶'
 if(v.requiresArmor&&!v.sp)return '缺装甲'
 if(v.waiting)return '门外等候'
 if(v.park&&v.park.area!==s.area)return '异地停车'
 if(!available6(v))return '请靠近车辆'
 return ''
}
seatMenu25=function(plan=s.team.map(currentSeat25)){
 panel('乘降编队','',[],true)
 const info=$('info'),opts=$('opts'),cars=fleet(),base=s.team.map(currentSeat25)
 const crewRows=s.team.map((u,i)=>i).filter(i=>s.team[i].joined)
 const indices=[-1,...cars.map((_,j)=>j).filter(j=>cars[j].owned)]
 const board=elem('div','crBoard26'),track=elem('div','crTrack26'),grid=elem('div','crGrid26')
 const ledger=elem('div','crLedger26'),hint=elem('div','crHint26')
 let swap=false
 info.replaceChildren(board)
 const summary=elem('div','crSummary26')
 board.append(summary,track,ledger,hint)
 track.append(grid)
 grid.style.setProperty('--cols',indices.length)
 const matrix=[]
 grid.append(elem('div','crHead26 crName26','队员 / 车辆'))
 for(const j of indices){
  const v=cars[j],c=elem('div','crHead26')
  if(j===-1)c.append(elem('b','','徒步'),elem('small','','离车行动'))
  else {
   const reason=seatBlock(v)
   const detail=reason||[v.shells===0&&v.kit[0]!=='empty'?'主炮空仓':'',v.kit[2]!=='empty'&&(v.se25??seCap25(v))<seCost25(v)?'S-E 空仓':'',faultText(v)?'受损':''].filter(Boolean).join(' · ')
   c.append(elem('b','',carLabel25(v)),elem('small',detail?'crWarn26':'',detail||'SP '+v.sp+' / '+v.maxsp),elem('small','',v.park?.area===s.area?'距此 '+dist(v.park).toFixed(1)+' 格':placePark(v)))
  }
  grid.append(c)
 }
 for(const i of crewRows){
  const u=s.team[i],n=elem('div','crName26')
  n.innerHTML=avatar(i)
  const src=n.firstElementChild;$("stats").append(src);src.style.setProperty("background",getComputedStyle(src).background,"important");n.append(src)
  const label=elem('div')
  label.append(elem('b','',u.name),elem('small','',u.hp?'HP '+u.hp:'倒下'))
  n.append(label);grid.append(n)
  for(const j of indices){
   const b=elem('button','crCell26')
   b.dataset.crew=i;b.dataset.seat=j
   b.onclick=()=>{
    if(!b.isConnected||b.disabled)return
    const other=plan.indexOf(j)
    if(swap&&j>=0&&other!==i&&other>=0)plan[other]=plan[i]
    plan[i]=j
    update()
   }
   grid.append(b);matrix.push({i,j,b})
  }
 }
 const act=(id,t,fn)=>{const n=btn(t,fn);n.id=id;opts.append(n);return n}
 const toggle=act('crToggle26','',()=>{swap=!swap;update()})
 const walk=act('crExit26','全员下车',()=>{plan.fill(-1);update()})
 const undo=act('crUndo26','撤销调整',()=>{plan=base.slice();update()})
 act('crCancel26','返回游戏',cancel)
 const apply=act('crApply26','确认编队',()=>{
  if(!apply.isConnected||apply.disabled||$('modal').hidden)return
  if(cars.some((v,i)=>fleet()[i]!==v))return toast('车队已更新，请重新编队')
  applySeats25(plan.slice())
  if(!$('modal').hidden)hint.textContent=$('toast').textContent
 })
 function update(){
  const changed=crewRows.filter(i=>base[i]!==plan[i]).length
  summary.replaceChildren(elem('b','',changed?changed+' 人待调整':'当前编队'),elem('span','',new Set(plan.filter(j=>j>=0)).size+' 辆出动   /   '+crewRows.filter(i=>plan[i]<0).length+' 人徒步'))
  let blocked=''
  if(s.tow)blocked='请先解除牵引'
  else if(s.team.some(u=>u.loan))blocked='请先归还租车'
  else if(!mayDrive(s.area))blocked='请到可行车区域调整'
  else if(plan.some((j,i)=>j>=0&&(seatBlock(cars[j])||s.team[i].hp<=0)))blocked='请先将不可用车辆的乘员转为徒步'
  for(const {i,j,b} of matrix){
   const active=plan[i]===j,first=plan.indexOf(j),used=j>=0&&first!==i&&first!==-1
   b.disabled=!s.team[i].hp||j>=0&&!!seatBlock(cars[j])
   b.setAttribute('aria-pressed',active)
   b.classList.toggle('crChange26',active&&j!==base[i])
   b.textContent=b.disabled?(active?'不可用':'—'):active?(j===-1?'✓ 徒步':used?'同乘':'驾驶'):j<0?'下车':used?(swap?'互换':first<i?'同乘':'接管'):'选择'
   b.setAttribute('aria-label',s.team[i].name+' '+(j<0?'徒步':carLabel25(cars[j]))+' '+b.textContent)
  }
  toggle.textContent=swap?'换位模式 · 切至同乘':'同乘模式 · 切至换位'
  toggle.disabled=crewRows.length<2||indices.length<2
  walk.disabled=plan.every(x=>x<0)
  undo.disabled=!changed;apply.disabled=!changed||!!blocked
  ledger.replaceChildren(...crewRows.map(i=>{
   const row=elem('div'),name=j=>j<0?'徒步':carLabel25(cars[j])
   row.append(elem('small','',s.team[i].name),elem('span','',name(base[i])+(base[i]!==plan[i]?' → '+name(plan[i]):'')))
   return row
  }))
  hint.textContent=blocked||(indices.length===1?'尚未取得战车。':swap?'点选被占用的车辆，与驾驶员交换位置。':'同车时队列靠前者驾驶，其余同乘。选择完成后再确认。')
 }
 update()
 const first=matrix.find(x=>!x.b.disabled&&x.j===plan[x.i])?.b
 ;(first||$('crCancel26')).focus()
}
const previousControl=control25
control25=function(e,k){
 if(document.body.classList.contains('picker9')&&['a','d'].includes(k)){
  e.preventDefault();document.querySelector('[data-turn="'+(k==='a'?'-1':'1')+'"]')?.click()
  return true
 }
 const root=$('info').querySelector('.crBoard26')
 if(!root||$('modal').hidden||k==='escape')return previousControl(e,k)
 const nodes=[...$('wide').querySelectorAll('.crCell26:enabled,#opts button:enabled')]
 const b=document.activeElement,idx=nodes.indexOf(b)
 if(['enter',' ','e'].includes(k)){e.preventDefault();if(!e.repeat&&idx>=0)b.click();return true}
 if(!['arrowup','arrowdown','arrowleft','arrowright','tab','a','s','d','w'].includes(k))return false
 e.preventDefault()
 const delta=e.shiftKey||['a','w','arrowup','arrowleft'].includes(k)?-1:1
 let next=nodes[(idx+delta+nodes.length)%nodes.length]
 if(b.dataset.crew&&['arrowup','arrowdown','w','s'].includes(k)){
  const lane=nodes.filter(n=>n.dataset.seat===b.dataset.seat)
  next=lane[lane.indexOf(b)+delta]||nodes.find(n=>!n.dataset.crew)||next
 }
 next.focus();next.scrollIntoView({block:'nearest',inline:'nearest'})
 return true
}
// Keep the existing model mount, inventory validation and one-shot commit path.
const pick=chooseGear9
chooseGear9=function(i,type,label,slot,old,opts,ids,back){
 pick(i,type,label,slot,old,opts,ids,back)
 const box=$('opts'),diff=box.querySelector('.diff9'),car=type==='tank'
 if(!diff)return
 const candidates=[...box.querySelectorAll('[data-gear]')]
 const plate=$('info').querySelector('.plate9')
 const badge=elem('div','crBadge26')
 if(candidates.length)plate?.append(badge)
 const paint=k=>{
  badge.textContent='试装　/　'+cleanName(k)
  for(const row of diff.querySelectorAll('div span')){
   const m=row.textContent.match(/^(-?\d+) → (-?\d+)$/)
   if(!m)continue
   const d=+m[2]-m[1]
   row.append(elem('strong','',d>0?'+'+d:d<0?'−'+(-d):'＝'))
  }
  if(car&&slot<3){
   const u=structuredClone(s.team[i]),a=protection({...u,ride:true})
   u.kit[slot]=k
   const b=protection({...u,ride:true}),d=b-a
   const n=elem('div','', '防御'),x=elem('span',d>0?'up9':d<0?'down9':'',a+' → '+b)
   x.append(elem('strong','',d>0?'+'+d:d<0?'−'+(-d):'＝'));n.append(x);diff.append(n)
  }
  const limit=car?equipment({...s.team[i],kit:s.team[i].kit.map((v,j)=>j===slot?k:v)}):null
  if(limit&&limit.mass>limit.cap&&diff.querySelector('b.down9'))diff.querySelector('b.down9').textContent='超重 '+(limit.mass-limit.cap)+' kg，无法装配'
 }
 for(const b of candidates){
  const select=b.onclick
  b.onclick=()=>{if(b.isConnected&&!b.classList.contains('chosen9')){select();paint(b.dataset.gear)}}
 }
 if(candidates.length)paint(candidates[0].dataset.gear)
 const header=box.querySelector(':scope > .compare25')
 const rack=elem('div','crRack26')
 if(header)rack.append(header)
 for(const b of candidates)rack.append(b)
 if(candidates.length)box.prepend(rack)
 const actions=elem('div','crControls26')
 const backBtn=box.lastElementChild
 for(const b of [$('apply9'),$('stow21'),backBtn])actions.append(b)
 // Esc in the game expects the last child to be clickable.
 actions.onclick=e=>{if(e.target===actions&&!e.detail)backBtn.click()}
 box.append(actions)
 if(candidates.length)candidates[0].focus({preventScroll:true})
}
})()
