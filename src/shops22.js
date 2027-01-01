// New shelves in the northern extension are adaptations, separate from the local NPC lists.
// Each pair is [foot stock and equipment, vehicle parts and tools]. No chapter auto-unlock.
const districts22=[
 [['items:6','gear:6'],['tank:3','tools:3','shells:3','探测仪']],
 [['items:7','gear:7'],['tank:5','tools:5','shells:4']],
 [['items:9','gear:8'],['tank:6','tools:6','shells:5']],
 [['items:10','gear:10'],['tank:8','tools:8','shells:8']],
 [['items:11','gear:11'],['tank:9','tools:9','shells:9']],
 [['items:14','gear:12'],['tank:10','tools:11','shells:8']],
 [['items:5','gear:5'],['tank:2','tools:2','shells:2']],
 [['items:2','gear:2'],['tank:2','tools:2','shells:2']],
 [['items:8','gear:7'],['tank:4','tools:4','shells:4']],
 [['items:15','gear:7'],['tank:4','tools:3','shells:3']]
]
const outposts22={
 240:['items:5','gear:5','tank:2','tools:2','shells:2','火箭炮','165T型炮'],
 244:['items:7','tools:6','shells:5','追击芯片','拦截芯片','会心芯片'],
 248:['items:11','gear:9','tools:9','tank:7','shells:7','传送器'],
 304:['items:12','tools:12','卡通兔','追击芯片','会心芯片'],
 305:['items:13','tank:11','炮弹·冰弹','拦截芯片','传送器'],
 257:['PAG80','暖风机','护屏','炮弹·铁弹','MOT3','HAL900'],
 258:['PAGL','冷风机','气扇','炮弹·毒气弹','探测仪'],
 259:['PAGL','石蜡','护屏','炮弹·焰幕弹','探雷器'],
 260:['PAGLL','空调','灭火器','炮弹·冰弹','卡通兔'],
 261:['PAGLL','空调','迷彩条','炮弹·钢弹','传送器'],
 262:['PAGLL','撞击板','卡通兔','炮弹·焰幕弹'],
 263:['PAG40','气扇','暖风机','炮弹·铁弹'],
 303:['PAG40','石蜡','传真','炮弹·榴弹'],
 306:['PAG80','暖风机','护屏','炮弹·催眠弹'],
 307:['PAG80','冷风机','气扇','炮弹·流弹']
}
let shelves22
function installShops22(){
 const contents=keys=>[...new Set(keys.flatMap(k=>[...(DB.shops.stock[k]||[k]),...(/^shells:/.test(k)?['水泥弹','酸弹','火焰弹','冷气弹','催泪弹'].map(n=>'炮弹·'+n).filter(n=>goods[n]):[]),...(['tank:7','tank:9'].includes(k)?['尼克','ATM导弹','SOL0','追击芯片'].filter(n=>goods[n]):[])]))]
 const rows=[]
 for(const [id,{location:area,stock}] of Object.entries(vendors7)){
  rows.push({area,id,stock,source:DB.shops.npcs[id]?'local':'supplement',items:contents([stock])})
 }
 for(const [area,a] of lands.entries())if(a){
  const ids=new Set(a.points.map(contactKey))
  if(ids.has('merchant15')){
   const keys=outposts22[area]
   if(!keys)throw Error('Missing regional supplier '+area)
   rows.push({area,id:'merchant15',source:'extension',items:contents(keys)})
   const p=a.points.find(p=>p.id==='merchant15')
   if(p.name==='战车补给')p.name='车载物资商'
  }
  if(a.stock16&&ids.has('foot16')&&ids.has('parts16')){
   const [foot,parts]=districts22[(area-321)/2]
   a.stock16={foot16:contents(foot),parts16:contents(parts)}
   for(const [id,items] of Object.entries(a.stock16))rows.push({area,id,source:'extension',items})
  }
 }
 shelves22=ShopIndex22.compile(rows,goods)
}
function quote22(seller,k,selling){
 return ShopIndex22.quote(seller,k,{owned:stock6(k),price:goods[k]?.price,balance:s.g,selling,blocked:carPart6(k)&&!fleet().some(m=>m.owned&&!m.loan)})
}
