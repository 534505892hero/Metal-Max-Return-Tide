function cabinet5(p,a){
 a.obstacles.push({kind:'vendor',x:p.x,z:p.z,w:.48,h:.41})
 const g=p.actor
 block5(g,0x142630,.68,.59,.035,0,.274,.325)
 for(let r=0;r<2;r++)for(let i=0;i<4;i++){
  const x=(i-1.5)*.146,y=.18+.245*r
  block5(g,[0x8affa3,0xfaaa6a,0xcc7043,0x62cbf4][i],.101,.144,.07,x,y,.36)
  block5(g,0xffe2a5,.102,.04,.075,x,y,.36)
 }
 block5(g,0x172028,.49,.159,.058,-.049,-.465,.323)
 block5(g,0xcceebe,.15,.061,.035,.211,-.156,.34,true)
}
const nearby5=(u)=>u.owned&&!u.waiting&&s.tow?.car!==s.team.indexOf(u)&&(u.ride||u.park?.area===s.area&&dist(u.park)<=2.25||!u.park&&mayDrive(s.area))
function clerk5(p){
 return started&&p&&env.points.includes(p)&&dist(p)<=R.interact&&!director.active&&!battle&&(DB.speakers[contactKey(p)]?.rom==='D000'||p.name==='记录员')
}
function fieldRepair5(i){
 const u=s.team[i],m=s.team[1]
 if(!m.joined||!m.hp||!m.repair)return toast('需要能行动的机械师克里夫')
 if(!nearby5(u))return toast('请先回到战车旁')
 const gain=min(u.maxsp-u.sp,patch7(m))
 if(!gain)return toast('装甲已满')
 u.sp+=gain;fx4('repair');commit('克里夫修复 '+gain+' SP。受损零件需到修理厂处理。');book5('tank',i)
}
function manualKey5(e,k){
 if(!document.body.matches('.manual5,.trading7'))return false
 const layer=$('target21')
 if(!layer&&['a','d'].includes(k)&&document.querySelector('#info .model21')&&!document.body.classList.contains('picker9')){
  e.preventDefault();document.querySelector('[data-turn="'+(k==='a'?'-1':'1')+'"]')?.click();return true
 }
 if(layer&&k==='escape'){e.preventDefault();closeTarget21();return true}
 const scope=layer||(document.body.classList.contains('picker9')?$('opts'):$('wide'))
 const nodes=Array.from(scope.querySelectorAll('button:not(:disabled)')).filter(b=>b.id!=='x'&&b.getClientRects().length)
 if(!nodes.length)return false
 if(k==='tab'){e.preventDefault();nodes[(nodes.indexOf(document.activeElement)+nodes.length+(e.shiftKey?-1:1))%nodes.length].focus();return true}
 const d=['arrowright','arrowdown','d','s'].includes(k)?1:['arrowleft','arrowup','a','w'].includes(k)?-1:0
 if(d){e.preventDefault();nodes[(max(0,nodes.indexOf(document.activeElement))+nodes.length+d)%nodes.length].focus();return true}
 if(['enter',' ','e'].includes(k)){e.preventDefault();if(!e.repeat)(nodes.includes(document.activeElement)?document.activeElement:nodes[0]).click();return true}
 return false
}
const equipmentRows5=(u,type)=>type==='tank'?partLabels.map((v,i)=>[v,u.kit[i],i]):[['武器',u.gun],...Array.from(new Set(['头部','身体',...Object.values(goods).filter(a=>a.type==='armor').map(a=>a.slot)])).map(t=>[t,u.armor[t]||'empty'])]
const paths5={
 tank:'M3 13h18l2 3-2 4H3l-2-4z M6 13V9h3V6h7v3h3v4 M16 7h7 M5 16h14',
 gun:'M2 8h17v1h4v2H11l-2 2 1 5H6l-1-5-3 1z M12 11v3H9',
 gear:'M5 3l4 2h6l4-2 3 5-4 3v10H6V11L2 8z M9 5l3 4 3-4',
 bag:'M6 6h12l2 4v11H4V10z M9 6V3h6v3 M8 15h8v4H8z M5 11h14',
 plus:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
 tool:'M14 3l-1 5 3 3 5-2-1 5-5 1-8 7-4-4 8-8 1-5z'
}
function icon5(n){return '<svg class="i5" viewBox="0 0 24 24"><path d="'+paths5[n]+'"/></svg>'}
function meter5(label,value,cap,color){
 return '<div class="meter5">'+label+'<b>'+value+' / '+cap+'</b><div><i style="background:'+color+';width:'+clamp(100*value/max(1,cap),0,100)+'%"></i></div></div>'
}
function book5(page='person',idx=0,sheet='gear'){
 if(terminalBag21()&&$('info').dataset.picking){
  refreshBag21()
  return
 }
 renderBook21(page,idx,sheet)
}
function gearPick5(i,type,label,slot,old){
 const car=type==='tank',u=s.team[i],back=()=>{book5(type,i);document.querySelector('[data-slot="'+label+'"]')?.focus()}
 if(car&&u.mods?.[slot])return toast('请先重置该武器位的改造');if(car&&(u.loan||!nearby5(u)||slot===4||u.faults?.[slot]))return toast(u.loan?'租用车辆不可换装':slot===4?'底盘随车固定':'请靠近战车并先修好损坏部件')
 const ok=v=>car?v.type==='tank'&&v.slot===slot||v.type==='shells'&&slot===5:label==='武器'?v.type==='gear':v.type==='armor'&&v.slot===label
 const ids=Object.keys(s.loot).filter(k=>s.loot[k]&&goods[k]&&ok(goods[k])),opts=ids.map(k=>[describe(k)+' × '+s.loot[k],()=>fit(i,k,type)])
 if(car&&slot===6&&u.originalEngine8)opts.push(['换回原装发动机 · 载重 520',()=>{
  const next=equipment({...u,kit:[...u.kit.slice(0,6),'MOT1']})
  if(next.mass>next.cap||!nearby5(u))return toast('请检查载重和车辆位置')
  give(old);u.kit[6]='MOT1';u.originalEngine8=false;u.maxsp=next.sp;u.sp=min(u.sp,u.maxsp);commit('原装发动机已装回');back()
 }])
 if(old!=='empty'&&(car&&[1,2,5].includes(slot)||!car&&label!=='武器'))opts.push(['卸下 '+cleanName(old),()=>{
  if(car){u.kit[slot]='empty';u.maxsp=equipment(u).sp;u.sp=min(u.sp,u.maxsp)}else delete u.armor[label]
  s.loot[old]=(s.loot[old]||0)+1;commit('已放入装备库存');back()
 }])
 chooseGear9(i,type,label,slot,old,opts,ids,back)
}
function vendingCheck5(g){
 const u=s.team[0]
 if(g.sold_out)return '这个货位已售罄'
 if(g.price>s.g)return '还差 '+(g.price-s.g)+' G'
 if(g.item==='装甲片'||g.item==='普通弹'){
  if(!u.owned||!atService(u)||disabled(u))return '请先把能开的战车带到店里'
  if(g.item==='装甲片'?u.sp>=u.maxsp:u.shells>=mainCapacity25(u))return g.item==='装甲片'?'装甲已满':'弹舱已满'
 }else if(stock6(g.item)+g.count>99)return '背包装不下了'
 return ''
}
