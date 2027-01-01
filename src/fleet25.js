// A crew assignment stores a link, never a second copy of another vehicle's inventory.
const mainCapacity25=u=>Archive25.capacity(u,DB['game.MAX_SHELLS'])
function driver25(team,i){
 const u=team[i],j=u?.passenger25,v=team[j]
 return Number.isInteger(j)&&j!==i&&u.joined&&u.hp>0&&!u.ride&&v?.joined&&v.hp>0&&v.ride&&v.owned&&!disabled(v)?j:i
}
function carLabel25(u){
 const nick=typeof u?.badge25==='string'?u.badge25.replace(/[^\p{L}\p{N} _-]/gu,'').slice(0,8):''
 return nick?nick+' · '+u.car:u.car
}
const currentSeat25=(u,i)=>u.ride?i:driver25(s.team,i)!==i?driver25(s.team,i):-1
function seatMenu25(plan=s.team.map(currentSeat25),focus=0){
 const cars=fleet(),rows=[],summary=[]
 for(const [i,u] of s.team.entries()){
  if(!u.joined)continue
  const j=plan[i],v=cars[j],label=u.name+'　'+(u.hp<=0?'倒下 · 请先救治':!v?'徒步':carLabel25(v)+(plan.indexOf(j)!==i?' · 同乘':' · 驾驶'))
  if(u.hp<=0||!cars.some(available6))summary.push(label)
  else rows.push([label,()=>{
   const set=n=>{plan[i]=n;seatMenu25(plan,i)}
   const options=cars.flatMap((m,k)=>k!==j&&available6(m)&&(!m.requiresArmor||m.sp)?[[carLabel25(m)+'　'+(plan.includes(k)?'同乘 · '+s.team[plan.indexOf(k)].name:placePark(m)),()=>set(k)]]:[])
   if(j>=0)options.push(['下车 · 徒步',()=>set(-1)])
   panel('编队　/　'+u.name,'同车的乘员分别行动，共享装甲、炮弹和 S-E 弹仓。确认整队之前随时可以撤销。',[...options,['返回',()=>seatMenu25(plan,i)]])
  }])
 }
 const riding=s.team.some(u=>u.ride),pending=s.team.some((u,i)=>currentSeat25(u,i)!==plan[i])
 if(riding&&plan.some(j=>j!==-1))rows.push(['全员下车',()=>seatMenu25([-1,-1,-1])])
 if(pending)rows.push(['确认编队',()=>applySeats25(plan)],['撤销调整',()=>seatMenu25()])
 const labels=cars.filter(v=>v.owned).map(v=>carLabel25(v)+'　'+placePark(v)+(disabled(v)?' · 停驶':''))
 panel('乘降编队',[...labels,...summary,pending?'尚未执行 · 退出将放弃调整':!labels.length?'尚未取得战车。':'选择队员来调整座位。'].join('\n'),[...rows,['返回游戏',cancel]])
 $('opts').children[focus]?.focus()
}
function applySeats25(plan){
 if(!mayDrive(s.area)||s.tow||s.team.some(u=>u.loan)||marchOnBridge()||env.noCars.has(cell6(s.x,s.z))||onGate6(s.x,s.z)||belts6[s.area]?.has(cell6(s.x,s.z))||carBarrier7(s.x,s.z))return toast('请在开阔道路调整，先解除牵引或归还租车')
 const cars=fleet(),drivers=new Map(),old=s.team.map(currentSeat25)
 if(!Array.isArray(plan)||plan.length!==3||plan.every((j,i)=>j===old[i]))return toast('没有调整座位')
 for(const [i,j] of plan.entries()){
  if(j===-1)continue
  if(!Number.isInteger(j)||!s.team[i].joined||s.team[i].hp<=0||!available6(cars[j])||cars[j].requiresArmor&&!cars[j].sp)return toast('车况、位置或队员状态已经改变')
  if(!drivers.has(j))drivers.set(j,i)
 }
 const next=structuredClone(s.team),all=cars.map(v=>v.owned?snapshotCar(v):null)
 const parking=all.map(v=>v?.park).filter(p=>p?.area===s.area)
 const free=(x,z)=>!blocked(x,z)&&!onGate6(x,z)&&!carBarrier7(x,z)&&parking.every(p=>hypot(x-p.x,z-p.z)>1.65)&&hypot(x-s.x,z-s.z)>1.5
 // Validate every parking space against gates, buildings and existing parked cars first.
 for(let j=0;j<3;j++){
  const v=all[j]
  if(!v?.ride||drivers.has(j))continue
  let spot=null
  for(const radius of [2,3,4]){
   for(const delta of [PI/2,-PI/2,PI,0,2.35,-2.35,.78,-.78]){
    const x=s.x+sin(heading+delta)*radius,z=s.z+cos(heading+delta)*radius
    if(free(x,z)&&Continuity.ray(s.x,s.z,x,z,blocked,.08)){spot={area:s.area,x,z,dir:heading};break}
   }
   if(spot)break
  }
  if(!spot)return toast('停车位不足，请换到开阔路面')
  parking.push(spot);v.park=spot;v.ride=false
 }
 for(const [i,u] of next.entries()){
  delete u.passenger25
  if(plan[i]>=0&&drivers.get(plan[i])!==i)u.passenger25=drivers.get(plan[i])
  if(plan[i]>=0&&drivers.get(plan[i])===i){
   if(u.owned&&plan[i]!==i&&!drivers.has(i)&&!available6(cars[i]))return toast('换车前请先回到原车附近')
   Object.assign(u,all[plan[i]],{ride:true,park:null,waiting:false})
  }else if(drivers.has(i)){
   Object.assign(u,snapshotCar(createTeam()[i]),{owned:false,ride:false,park:null,waiting:false})
  }else if(all[i])Object.assign(u,all[i])
 }
 const spares=all.filter((v,j)=>v&&!drivers.has(j)&&(j>=3||plan[j]>=0&&drivers.get(plan[j])===j))
 s.spares=spares;s.team=next;cancel();assemble();moveArt(.016,false);fx4('41');commit('编队已确认')
}
const paintTable25={'原厂':0,'沙漠黄':0xe1a147,'铁锈红':0xc52e16,'橄榄绿':0x749249,'海军蓝':0x255f93}
const paintCache25=new WeakMap()
function repaint25(obj,u){
 const color=paintTable25[u.finish25]
 if(!Number.isInteger(color)||!color||obj.userData.finish25===color)return
 obj.userData.finish25=color
 obj.traverse(node=>{
  if(!node.isMesh||!node.material?.color||node.material.isMeshBasicMaterial)return
  const original=node.material,cache=paintCache25.get(original)||new Map()
  if(!cache.has(color)){
   const m=original.clone();m.color.lerp(new T.Color(color),.62);cache.set(color,m);paintCache25.set(original,cache)
  }
  node.material=cache.get(color)
 })
}
function workshop25(i,back=()=>book5('tank',i)){
 const u=s.team[i]
 if(!u?.owned||u.loan||!atService(u)||s.tow)return toast('请先解除牵引，带自有战车来整备')
 const again=()=>workshop25(i,back)
 const set=(key,value)=>{u[key]=value;rigs[i].key9=null;commit();again()}
 const rows=[
  ['更换车名',()=>{const v=prompt('车名 · 最多八个汉字或字母数字，留空恢复车型',u.badge25||'');if(v===null)return;if(!/^[\p{L}\p{N} _-]{0,8}$/u.test(v))return toast('请输入八字以内的车名');set('badge25',v.trim())}],
  ['涂装 · '+(u.finish25||'原厂'),()=>panel('涂装',carLabel25(u),[...Object.keys(paintTable25).map(t=>[t,()=>set('finish25',t)]),['返回',again]])]
 ]
 for(const [k,v] of [['扩容弹仓','主炮容量 +8 发'],['拓展','增开齐射位 +1'],['复合甲','防御 +20'],['轻量','总重 −30'],['原厂','恢复标准车体']]){
  if((u.slot25||'原厂')===k)continue
  const charge=k==='原厂'?0:180
  const e=equipment({...u,slot25:k})
  rows.push([k+' · '+v+'　'+charge+' G',()=>panel('确认底盘改造',v+'　改造后载重 '+e.mass+'/'+e.cap+'　装甲上限 '+e.sp+'　现有超额装甲将移除。',[
   ['取消',again],['确认 · '+charge+' G',()=>{
    const limit=mainCapacity25({...u,slot25:k})
    if(u.shells>limit)return toast('请先消耗 '+(u.shells-limit)+' 发主炮弹，调整后最多可携带 '+limit+' 发')
    if(s.g<charge||e.mass>e.cap||u!==s.team[i])return toast('余额不足、超重或车辆已变更')
    s.g-=charge;u.maxsp=e.sp;u.sp=min(u.sp,e.sp);set('slot25',k)
   }]
  ])])
 }
 panel('底盘工坊　/　'+carLabel25(u),'当前方案　'+(u.slot25||'原厂')+'　余额 '+s.g+' G\n改造互斥。更换方案将移除原有效果。',[...rows,['返回',back]])
}
const labelsFleet25=['主炮','副炮','S-E'],keysFleet25=['gun','mg','special']
function salvoEdit25(i,list){
 const u=s.team[i],cap=salvoCap25(u)
 const draft=list||salvo25(u).slice(0,cap)
 const valid=k=>u.kit[keysFleet25.indexOf(k)]!=='empty'&&!broken(u,keysFleet25.indexOf(k))
 const rows=keysFleet25.flatMap((k,j)=>valid(k)&&draft.length<cap&&draft.filter(v=>v===k).length<2?[[labelsFleet25[j]+' · '+cleanName(u.kit[j]),()=>salvoEdit25(i,[...draft,k])]]:[])
 if(draft.length)rows.push(['移除末位',()=>salvoEdit25(i,draft.slice(0,-1))],['清空',()=>salvoEdit25(i,[])])
 if(draft.length>1&&draft.every(valid))rows.push(['保存齐射顺序',()=>{u.salvo25=draft.slice();commit('齐射顺序已保存');book5('tank',i)}])
 panel('全门发射　/　'+draft.length+' / '+cap,draft.map((k,n)=>(n+1)+'　'+labelsFleet25[keysFleet25.indexOf(k)]+' · '+(valid(k)?cleanName(u.kit[keysFleet25.indexOf(k)]):'不可用')).join('\n')+'\n主炮 '+draft.filter(k=>k==='gun').length+' / '+u.shells+'　S-E '+draft.filter(k=>k==='special').length*seCost25(u)+' / '+(u.se25??seCap25(u)),[...rows,['取消',()=>book5('tank',i)]])
}
function crewStrip25(){
 return '<div class="strip25">'+s.team.flatMap((m,j)=>{
  if(!m.joined)return []
  const c=s.team[driver25(s.team,j)]
  return ['<div><b>'+m.name+'</b>　HP '+m.hp+'/'+m.maxhp+' · '+(c.owned?(c===m?'':'同乘 ')+carLabel25(c)+'　SP '+c.sp+'/'+c.maxsp:'徒步')+'<br>'+[m.gun,...m.reserveGuns].join(' · ')+(c.owned?'　'+placePark(c):'')+'</div>']
 }).join('')+'</div>'
}
function fleetGrid25(idx,button){
 let cards=''
 for(const [j,v] of fleet().entries()){
  if(!v.owned)continue
  const rows=[['改造',v.slot25||'原厂'],['车况',faultText(v)||'正常'],['SP',v.sp+'/'+v.maxsp],['主炮',v.shells+'/'+mainCapacity25(v)+' 发'],['S-E',min(v.se25??seCap25(v),seCap25(v))+' 发'],...faultSlots.map(k=>[partLabels[k],cleanName(v.kit[k])+(statusPart(v,k)||'')])]
  cards+='<section><h3>'+carLabel25(v)+'</h3><small>'+(v.name||'备用')+'　'+placePark(v)+'</small>'+rows.map(([k,val])=>'<div><small>'+k+'</small><b>'+val+'</b></div>').join('')+(j<3?button('查看装备',()=>book5('tank',j)):'')+'</section>'
 }
 return '<p class="emptyHint21">近车可牵引 · 异地停车请到车库调度召回。</p><div class="fleetGrid25">'+cards+'</div>'
}
function shotStat25(u,j){
 if(u.kit[j]==='empty'||j>2)return ''
 const charge=j===0?1:j===2?seCost25(u):0,n=j===0?u.shells:j===2?min(u.se25??seCap25(u),seCap25(u)):Infinity
 const linked=['尼克','副炮双发','艾米'][j]===u.kit[3]
 const desc=linked?(broken(u,3)?'芯片失效':n<charge*2?'弹少 · 不连发':'×2'):''
 return '威力 '+weapon({...u,ride:true},keysFleet25[j]).power+desc+(charge?' · '+charge+' 发/击':'')
}
function tankHardware25(u,idx,button){
 const gear=equipment(u),w={...u,ride:true}
 const hardware=faultSlots.map(slot=>{
  const k=u.kit[slot],name=slot===4?u.car:cleanName(k),label=slot===2?'S-E':partLabels[slot]
  const mass=round((goods[k]?.mass||0)*(1+(u.mods?.[slot]||0)*.09))
  const detail=statusPart(u,slot)||shotStat25(u,slot)||({3:goods[k]?.note||({HAL900:'会心 +5%',尼克:'主炮双发',艾米:'S-E 双发'}[k]||'火控系统'),4:u.slot25||'原厂',6:'推力 '+gear.cap}[slot]||'')
  const title='重量 '+mass+' · 占总重 '+round(100*mass/max(1,gear.mass))+'%　'+detail+'　'+weaponNote25(k)
  return button(icon9(slot===4?'chassis-'+chassis9(u):k)+'<span><small>'+label+'　'+(mass?mass+' kg':k==='empty'?'未装配':'计入底重')+'</small><b>'+name+'</b><small>'+detail+'</small>'+partBar24(u,slot)+'</span>',()=>slot===4?workshop25(idx):gearPick5(idx,'tank',label,slot,k),k==='empty'?'isEmpty21':'','title="'+title+'" data-slot="'+label+'"')
 }).join('')
 return '<div class="gauge25">'+placePark(u)+'　'+(disabled(u)?'停驶':'可行驶')+'　余量 '+(gear.cap-gear.mass)+' kg　防御 '+protection(w)+'　S-E '+min(u.se25??seCap25(u),seCap25(u))+'/'+seCap25(u)+'</div><div class="gear21 hardware25">'+hardware+'</div><div class="inline21 cartridge25">'+button('主炮 '+u.shells+'/'+mainCapacity25(u)+' 发 · 特殊弹 / '+cleanName(u.kit[5]),()=>gearPick5(idx,'tank',partLabels[5],5,u.kit[5]),'','data-slot="特殊炮弹"')+button('编辑齐射 · '+salvo25(u).length+'/'+salvoCap25(u),()=>salvoEdit25(idx))+button('全队对比',()=>book5('tank',idx,'compare'))+'</div>'
}
function batchPlan25(){
 let supply={med:s.med,parts:s.parts},list=[]
 for(const [kind,field,amount] of [['med','hp',50],['parts','sp',60]]){
  const targets=s.team.filter(m=>m.joined&&m.hp>0&&(field==='hp'||nearby5(m)&&!disabled(m))).sort((a,b)=>a[field]/max(1,a['max'+field])-b[field]/max(1,b['max'+field]))
  for(const m of targets){
   const deficit=m['max'+field]-m[field],count=min(supply[kind],Math.ceil(deficit/amount))
   if(count>0){supply[kind]-=count;list.push({m,kind,field,count,gain:min(count*amount,deficit)})}
  }
 }
 return list
}
function batchHeal25(){
 const list=batchPlan25()
 if(!list.length)return toast('无需恢复或暂无合适的物品')
 const describe=rows=>rows.map(({m,field,count,gain})=>(field==='hp'?m.name+' · 回复药':carLabel25(m)+' · 修理包')+' × '+count+'　+'+gain+' '+field.toUpperCase()).join('<br>')
 itemPanel21('全队恢复',describe(list),[['确认使用',()=>{
  const next=batchPlan25()
  if(!terminalBag21()||describe(next)!==describe(list))return closeTarget21()
  for(const {m,kind,count,field,gain} of next){s[kind]-=count;m[field]+=gain}
  commit('恢复完毕');fx4('heal');refreshBag21()
 }],['返回',closeTarget21]])
}
function heldGear25(){
 const lines=[]
 for(const m of crew()){
  const personal=[['武器',m.gun],...(m.reserveGuns||[]).map((k,i)=>['备用 '+(i+1),k]),...Object.entries(m.armor)]
  for(const [slot,k] of personal)if(k&&k!=='empty')lines.push([k,m.name+' · '+slot])
 }
 for(const v of fleet())if(v.owned)v.kit.forEach((k,j)=>{if(k!=='empty'&&j!==4)lines.push([k,carLabel25(v)+' · '+partLabels[j]])})
 return '<div class="section21">随身与装车中</div><div class="notes21">'+lines.map(([k,t])=>'<div>'+icon9(k)+'<span>'+cleanName(k)+'<small>　'+t+'</small></span></div>').join('')+'</div>'
}
function weaponNote25(k){
 const g=goods[k]
 if(!g||!(g.type==='gear'||g.type==='tank'&&g.slot<3))return ''
 const mounted=g.type==='tank',effect=k==='截击'?' · 巨炮导弹迎击 55%，每次消耗 1 发 S-E':''
 const scope=mounted?g.slot===0?'单体':'全体':aimText8(k)
 const damage=profile9(k).kind==='blade'?'斩击':!mounted&&['弓','枪','弹弓'].includes(k)?'物理':DB['game.WEAPON_ATTRS'][DB['game.WEAPON_ATTR_MAP'][g.action]||'shell']?.name||'物理'
 return scope+'　'+damage+(mounted?'　'+(g.mass||0)+' kg':'')+effect
}
