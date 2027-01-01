// Visual signatures. No random rolls, balance parameters or attribution of hits live here.
let arsenal19
function loadArsenal19(){
 const rows=Object.create(null)
 function add(k,kind,color,weight=1,count=1,curve=0){
  rows[k]={weapon:k,kind,tint:color,weight,count,curve}
 }
 for(const [k,c] of Object.entries(goods))if(c.type==='tank'&&c.slot===0){
  const bore=parseInt(k)||190
  const flak=k.includes('高炮'),pierce=/T型|滑膛/.test(k)
  add(k,flak?'flak':pierce?'sabot':'shell',flak?0xff8e3b:pierce?0xffefac:bore>=160?0xff6825:0xffb147,.74+bore/138,flak?3:1,k.includes('加农')?.12:0)
 }
 const groups=[
 ['burst',0xffb643,.58,['07机关炮','09机关炮','11机关炮','15机关炮','18机关炮','25机关炮']],
 ['flak',0xff6531,.67,['09火炮','11火炮','20火炮']],
 ['fire',0xff5026,.93,['喷火','汽弹','火狼','火神','火龙']],
 ['arc',0x8886ff,.82,['电光','雷电','雷神','闪电']],
 ['rocket',0xff8626,1.06,['ATM导弹','弹炮','LI旋炮','拉卡','福特','气旋','台风']]
 ]
 for(const [kind,c,w,names] of groups)names.forEach((k,i)=>add(k,kind,c+i*0x0909,w+i*.12,kind==='burst'?3+i:kind==='rocket'?1+i%4:2+i,.23+.085*i))
 add('格林炮','burst',0xff602a,1.12,10)
 add('巨炮','mortar',0xff8d25,2.33,1,.4)
 add('激光','beam',0x18edff,.95)
 add('截击','beam',0xff5084,1.24,3)
 add('冷冻炮','ice',0x53e9ff,1.54,7)
 add('轨道炮','rail',0x55abff,1.83)
 add('弹弓','sling',0xffc980,.53,1,.14)
 add('弩','bow',0xb3ffcc,.75)
 add('回旋镖','disc',0xffda60,.86,1,.31)
 add('触手鞭','whip',0xf46daf,1.06)
 add('钢刀','blade',0xb7efff,.89)
 add('军刀','blade',0x53d3ff,1.13,2)
 add('宝刀','blade',0xffce48,1.34,3)
 add('战斧','axe',0xff8739,1.19)
 add('短枪','pistol',0xffc37b,.62)
 add('长枪','rifle',0xffe19b,.85)
 add('来福枪','rifle',0xff9549,1.11,2)
 add('机枪','burst',0xffc138,.75,5)
 add('火枪','spread',0xffb861,.72,6)
 add('排炮','spread',0xff7027,1.09,9)
 add('火焰枪','fire',0xff5a1d,.81,3)
 add('火焰炮','fire',0xff8428,1.13,5)
 add('飞龙火','fire',0xff3c0e,1.24,7)
 add('声纳枪','wave',0x33e0e5,.84,3)
 add('音波枪','wave',0xda70ff,1.14,5)
 add('中子炮','rail',0xd983ff,1.4)
 add('激光炮','beam',0xfa3fbd,1.35,2)
 add('弹筒','rocket',0xffb650,.87,1,.12)
 add('火箭炮','rocket',0xff7232,1.26,1,.21)
 add('穿甲炮','sabot',0xffd974,1.24)
 add('迫击炮','mortar',0xffa34a,1.25,1,.44)
 arsenal19=rows
}
const payload19={odor:['venom',0xcfe252],stray:['flak',0xff932d],burst:['shell',0xff702e],bomb:['mortar',0xff611f],scatter:['spread',0xffd184],fuel:['fire',0xff4a17],ice:['ice',0x53d8ff],smoke:['smoke',0xfa6932],sleep:['wave',0xda82ff],gas:['venom',0x93ef32],iron:['stone',0x9cc7df],heat:['sabot',0xffefab]}
function signature19(e){
 const m=battle.party[e.from]
 if(e.support)return {weapon:e.a,kind:'support',tint:0x80ffcb,weight:1,count:1}
 if(!m){
  const who=battle.enemies[e.from-3],spec=faunaStyle19(who),skill=e.skill14
  return {weapon:skill?.[0]||who.name,kind:skill?.[2]||spec.kind,tint:tint14[skill?.[1]]||spec.tint||0xffbb64,weight:quarry16(battle,e.from)?2:1,count:4,curve:.16}
 }
 const k=e.item||e.shellKey||weapon(m,e.a,e.from).id
 if(arsenal19[k])return arsenal19[k]
 const [kind,tint]=payload19[e.ammo?.id]||(/火瓶/.test(k)?['fire',0xff571c]:/烟雾/.test(k)?['smoke',0xe9d7b9]:/酸瓶/.test(k)?['venom',0x95db1d]:/导弹/.test(k)?['rocket',0xffaa40]:['grenade',0xffb84c])
 return {weapon:k,kind,tint,weight:1.1,count:5,curve:.29}
}
