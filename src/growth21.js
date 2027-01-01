// Level reports and the crew log share a single set of figures captured by
// Progression.advance. Neither reading a report nor replaying it mutates stats.
const insignia21={
 maxhp:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',
 strength:'M4 18v-7l2-3 3 1 1-5h5l2 3h3v7l-5 6H7ZM9 9l6 1 2-3m-7 8 2-5',
 intelligence:'M9 19h6M10 22h4M8 16v-2a7 7 0 1 1 8 0v2ZM12 16v-6m-3-1 3 2 3-2',
 speed:'M2 18 9 6h5L7 18ZM12 18l7-12h3l-7 12Z',
 vitality:'M2 12h5l2-7 5 14 3-7h5',
 combat_lv:'M3 3l5 1 12 13-3 3L4 8Zm10 14 4-4m1 5 3 3M14 7l3-3 4-1-1 5-3 3M3 21l7-7m-4 0 4 4',
 repair_lv:'M21 9a6 6 0 0 1-8 6l-7 7-4-4 7-7a6 6 0 0 1 7-8l-4 4 4 4 5-5Z',
 repairSP:'M2 9h6V3h5v6h5v5h-5v6H8v-6H2Zm15 10 5-5m-5 5h5v-5',
 driving_lv:'M4 12h15l3 4-3 4H5l-3-4Zm3 0V8h8v4M9 8V5h4v3m2 1h7M7 16h1m3 0h1m3 0h1',
 atk:'M3 8h15v3h4v3H10l-1 6H5l1-6H3Zm6 6h5v3h-4m-4-9V5h8v3',
 def:'M12 2 3 6v6q1 6 9 10 8-4 9-10V6Zm0 5v10',
 pp:'M14 2 4 13h7l-1 9 10-12h-7Z'
}
function growIcon21(k){
 return '<svg aria-hidden="true" class="g21ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+insignia21[k]+'"/></svg>'
}
const medal21='<svg class="g21medal" aria-hidden="true" viewBox="0 0 100 100"><path fill="#241c10" stroke="#ffc367" stroke-width="3" d="M50 3 91 21v50L50 97 9 71V21Z"/><path fill="#493520" stroke="#9f733d" d="M50 8 86 24v44L50 91 14 68V24Z"/><path fill="#211c16" d="M50 9 84 25v42L50 89Z"/><g stroke="#2c180c" stroke-width="2"><path fill="#ffce69" d="M18 37 50 17l32 20v14L50 32 18 51Z"/><path fill="#ffad40" d="M18 56 50 37l32 19v13L50 51 18 69Z"/><path fill="#ed8a34" d="m35 67 15-10 15 10-15 11Z"/></g><path d="M18 37 50 17l32 20M18 56 50 37l32 19" fill="none" stroke="#fff4be" stroke-width="2"/></svg>'
function equation21([k,old,now]){
 const delta=now-old
 const size=(String(old)+Math.abs(delta)+now).length>=9?' long21':''
 return '<div class="g21entry" data-stat="'+k+'"><div class="g21label">'+growIcon21(k)+captions7[k]+'</div><div class="g21sum'+size+'"><span>'+old+'</span><span>'+(delta<0?'−':'+')+Math.abs(delta)+'</span> → <b>'+now+'</b></div></div>'
}
function grade21(notice,r,log){
 const bonus=r===notice.rows.at(-1)&&notice.bonus
 const extra=bonus?'<div class="g21bonus">'+bonus.source+'另获 <b>+'+bonus.amount+' PP</b>　结余 '+bonus.after+' PP</div>':''
 const unlocked=r.unlocked.map(k=>'<div class="g21unlock">'+growIcon21(k==='战地修理'?'repair_lv':k==='战车连击'?'driving_lv':'combat_lv')+'新技能 <b>'+k+'</b></div>').join('')
 const level='<div class="g21rank"><span>Lv '+r.from+'</span> → <b>'+r.to+'</b></div>'
 const label='<div class="g21who"><b>'+notice.name+'</b><span>'+roles[notice.i]+'</span></div>'
 return '<div class="growth7 g21rankbox">'+
   '<div class="g21banner">'+(log?'':medal21)+label+'<i></i>'+level+'</div>'+
   '<div class="g21grid">'+r.changes.map(equation21).join('')+'</div>'+
   (unlocked||extra?'<div class="g21foot">'+unlocked+extra+'</div>':'')+'</div>'
}
function record7(list,back){
 const blocks=list.flatMap(n=>n.rows.map(r=>grade21(n,r,false)))
 panel(back?'成长记录':'等级提升','',[['继续',back||cancel]],true)
 if(blocks.length>1)$('tag').textContent=new Set(list.map(n=>n.i)).size+' 名队员　/　共升级 '+blocks.length+' 次'
 const sum=list.map(n=>{const tally={};for(const r of n.rows)for(const [k,a,b] of r.changes)tally[k]=(tally[k]||0)+b-a
  return n.name+'　'+Object.entries(tally).map(([k,v])=>captions7[k]+' '+(v>=0?'+':'')+v).join('　')}).join('<br>')
 $('info').innerHTML='<div class="level21">'+(blocks.length>1?'<div class="station25">累计成长　'+sum+'</div>':'')+(blocks.join('')||'尚未升级。')+'</div>'
 $('info').scrollTop=0
}
function mountHistory21(host,i){
 const blocks=(s.history||[]).filter(n=>n.i===i).flatMap(n=>n.rows.slice().reverse().map(r=>grade21(n,r,true)))
 host.innerHTML='<div class="g21history">'+(blocks.join('')||'<div class="g21blank">'+medal21+'<b>尚无成长记录</b>升级后可在这里查看属性变化和新技能。</div>')+'</div>'
}
// All offers use the same tables and effect functions as combat. Recompute
// costs on click, and never spend PP on a stale or detached offer.
function skillBoards21(u,i){
 const result=[]
 function offer(key,kind,label,show){
  const rank=u[key],price=DB['party_skills.'+kind+'_COST'][rank]||0
  const costs=DB['party_skills.'+kind+'_COST'],levels=[]
  let total=0
  for(let n=1;n<=costs.length;n++){
   if(n>rank)total+=costs[n-1]||0
   levels.push('Lv '+n+'　'+show({...u,[key]:n})+'　'+(n===rank?'当前':n<rank?'已学':'累计 '+total+' PP'))
  }
  return {key,rank,price,label,levels,now:show(u),next:price?show({...u,[key]:rank+1}):''}
 }
 for(const ride of i===0?[true,false]:[false]){
  const level=ride?2:skills6[i]
  result.push({
   title:ride?'战车连击':'步战连击',icon:ride?'driving_lv':'combat_lv',
   detail:ride?'驾驶等级提高每击威力，弹耗取决于所选武器。':'战斗等级提高步战连击的每击威力。',
   level,rows:u.lv<level?[]:[
    offer(ride?'carSkill':'skill','POWER','每击威力',v=>round(100*burst7({...v,ride}))+'%'),
    offer(ride?'carCount':'count','COUNT','连击次数',v=>hits7({...v,ride})+' 次')
   ]
  })
 }
 if(i===1)result.unshift({title:'战地修理',icon:'repair_lv',detail:'智力和修理等级提高修复量，无需修理包。',level:1,
  rows:[offer('repair','REPAIR','修复装甲',v=>patch7(v)+' SP')]})
 return result
}
function mountSkills21(host,i,feedback=''){
 const u=s.team[i],plans=skillBoards21(u,i)
 const panel=document.createElement('div')
 panel.className='g21study'
 panel.innerHTML='<div class="g21points">'+growIcon21('pp')+'技能点 <b>'+u.pp+' PP</b></div><div role="status" class="g21message"></div>'
 const hint=panel.querySelector('.g21message')
 hint.textContent=feedback
 for(const plan of plans){
  const group=document.createElement('div')
  group.className='g21training'
  group.innerHTML='<div class="g21name">'+growIcon21(plan.icon)+plan.title+(plan.rows.length?'':'<b>Lv '+plan.level+' 解锁</b>')+'</div><div class="g21detail">'+plan.detail+'</div>'
  for(const offer of plan.rows){
   const row=document.createElement('div')
   row.className='g21cost'
   row.innerHTML='<span>'+offer.label+'</span><b>'+offer.now+(offer.next?' → <em>'+offer.next+'</em>':'')+'</b>'
   if(offer.price){
    const button=document.createElement('button')
    button.dataset.study=offer.key
    button.textContent='提升 '+offer.price+' PP'
    button.setAttribute('aria-label',plan.title+' '+offer.label+' 提升 '+offer.price+' PP')
    button.setAttribute('aria-disabled',String(u.pp<offer.price))
    if(u.pp<offer.price)button.title='还差 '+(offer.price-u.pp)+' PP'
    button.onclick=()=>{
     if(!panel.isConnected||u!==s.team[i]||u[offer.key]!==offer.rank)return
     const current=skillBoards21(u,i).flatMap(p=>p.rows).find(r=>r.key===offer.key)
     if(!current?.price||current.price!==offer.price)return
     if(u.pp<current.price){
      hint.textContent='技能点不足，还差 '+(current.price-u.pp)+' PP'
      fx4('cancel');return
     }
     const focused=button===document.activeElement
     u.pp-=current.price;u[offer.key]++;commit();fx4('74')
     mountSkills21(host,i,plan.title+' · '+offer.label+'已提升至 '+current.next)
     if(focused)(host.querySelector('[data-study="'+offer.key+'"]')||host.querySelector('[data-study]'))?.focus({preventScroll:true})
    }
    row.append(button)
   }else row.innerHTML+='<span class="g21max">已满级</span>'
   const detail=document.createElement('details')
   detail.className='details25'
   detail.innerHTML='<summary>'+offer.label+' · 全部等级</summary>'+offer.levels.map(t=>'<div>'+t+'</div>').join('')
   group.append(row,detail)
  }
  panel.append(group)
 }
 const summary=document.createElement('details')
 summary.className='details25'
 summary.innerHTML='<summary>全队技能与点数</summary>'
 for(const [j,m] of s.team.entries())if(m.joined){
  const item=document.createElement('section')
  item.textContent=m.name+' · '+m.pp+' PP　'+skillBoards21(m,j).map(q=>q.title+' '+(!q.rows.length?'未解锁':q.rows.every(r=>!r.price)?'已满':q.rows.some(r=>r.price&&r.price<=m.pp)?'可升':'点数不足')+' '+q.rows.map(r=>r.rank).join('/')).join('　')
  item.append(btn('查看',()=>book5('person',j,'skills')))
  summary.append(item)
 }
 panel.prepend(summary)
 if(i===1)for(const [j,m] of s.team.entries())if(m.owned){
  const gain=nearby5(m)&&!disabled(m)&&u.hp>0?max(0,min(m.maxsp-m.sp,patch7(u))):0
  const action=btn(carLabel25(m)+' '+m.sp+'/'+m.maxsp+' SP · 修复 +'+gain,()=>fieldRepair5(j))
  action.disabled=!gain;panel.append(action)
 }
 const [title,desc]=[['狙击','乘车连击每击倍率 +14%'],['抢修','战地修理 +45 SP'],['强袭','步战连击每击倍率 +14%']][i]
 const spec=document.createElement('div')
 spec.className='g21training'
 spec.textContent='职业精通 · '+title+'　'+desc
 if(u.specialty25)spec.append('　已习得')
 else{
  const gain=btn('Lv 10 · 80 PP',()=>{
   if(!panel.isConnected||s.team[i]!==u||u.specialty25||u.lv<10||u.pp<80)return
   u.pp-=80;u.specialty25=title;commit();mountSkills21(host,i,'已习得 '+title)
  })
  gain.disabled=u.lv<10||u.pp<80;spec.append(gain)
 }
 panel.append(spec)
 host.replaceChildren(panel)
}
