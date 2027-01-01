Object.assign(goods,{
 '会心芯片':{type:'tank',slot:3,price:1800,mass:32,note:'会心率 +20%'},
 '追击芯片':{type:'tank',slot:3,price:2000,mass:44,note:'打中弱点时追加副炮扫射'},
 '拦截芯片':{type:'tank',slot:3,price:2200,mass:50,note:'24% 概率拦截攻击'},
 '副炮双发':{type:'tank',slot:3,unique:true,mass:44,note:'副炮连射两轮'},
 '冷冻炮':{type:'tank',slot:0,unique:true,mass:177,power:355,action:'laser',note:'猛犸的冷媒压缩机 · 单体冷冻伤害，可打断蜈蚣的扫尾。'},
 '轨道炮':{type:'tank',slot:0,unique:true,mass:243,power:585,action:'tesla',note:'瀑布基地的双轨加速炮 · 单体电磁伤害，可压制重甲机械。'},
 '重型炮':{type:'tank',slot:0,unique:true,mass:215,power:260,action:'cannon'},
 '触手鞭':{type:'gear',unique:true,power:96,action:'revolver'},
 '传送器':{type:'items',price:380}
})
const carPart6=k=>['tank','shells'].includes(goods[k]?.type)
const stock6=(k,d=s)=>k==='回复药'?d.med:k==='修理包'?d.parts:(d.loot[k]||d.items?.[k]||0)
function deal6(k,n,sell=false){
 const v=goods[k]
 if(!v||v.unique||!Number.isSafeInteger(n)||n<=0||!v.price)return false
 if(!sell&&carPart6(k)&&!fleet().some(m=>m.owned&&!m.loan))return false
 const amount=n*(sell?max(1,floor(v.price/2)):v.price)
 if(sell?stock6(k)<n:s.g<amount||stock6(k)+n>99)return false
 s.g+=sell?amount:-amount;give(k,sell?-n:n);if(sell&&!stock6(k)&&['探雷器','探测仪'].includes(k))delete s.flags[k];commit(sell?'已出售 '+k+' × '+n:'已购买 '+k+' × '+n);return true
}
function supply6(i,kind,n){
 const u=fleet()[i],armor=kind==='sp'
 if(!u?.owned||!atService(u)||disabled(u)||!armor&&(u.kit[0]==='empty'||broken(u,0)))return toast('车辆不在场、缺少主炮或需先维修')
 const add=Continuity.supply(u,s,kind,n,armor?u.maxsp:mainCapacity25(u),armor?10:1,armor?1:5)
 if(!add)return toast('补给已满或余额不足')
 commit(u.car+' +'+add+(armor?' SP':' 发'));garage()
}
function modify6(i,slot){
 const u=s.team[i],id=u.kit[slot],v=goods[id],old=u.mods?.[slot]||0
 if(u.loan||!atService(u)||!v||u.faults?.[slot])return toast('请先带回自有战车并排除故障')
 const candidates=[1,-1,0].map(delta=>{
  const next=delta?old+delta:0,copy=structuredClone(u)
  if(abs(next)>4||old===next)return []
  ;(copy.mods??={})[slot]=next
  const e=equipment(copy),value=round(v.power*(1+next*.12)),cost=delta?120+40*abs(old):0
  return [[(delta===1?'火力':delta?'轻量':'重置')+' · 威力 '+value+' / 重 '+e.mass+' · '+cost+' G',()=>{
   if(e.mass>e.cap)return toast('超出载重')
   pay(cost,d=>{let c=d.team[i];c.mods=copy.mods;c.maxsp=e.sp;c.sp=min(c.sp,e.sp)},()=>modify6(i,slot))
  }]]
 })
 panel(u.car+' · '+id,'当前威力 '+round(v.power*(1+old*.12))+'　总重 '+equipment(u).mass+' / '+equipment(u).cap+'　余额 '+s.g+' G\n改造随该武器位保留，更换武器前请重置。',[...candidates.flat(),['返回',upgradeGarage22]])
}
function keys6(k){
 if(note8[k])return use8(k)
 if(k==='传真'||k==='传送器')return warp6(k)
 const tank=!!sp6[k],val=hp6[k]||sp6[k]
 if(val)return pickCrew(k+' · '+val+(tank?' SP':' HP'),i=>{
  const u=s.team[i],f=tank?'sp':'hp',cap=tank?u.maxsp:u.maxhp
  if(!itemCount(k)||!u.hp||u[f]>=cap||tank&&(!nearby5(u)||disabled(u)))return toast('请检查对象、距离和库存')
  u[f]=min(cap,u[f]+val);give(k,-1);fx4(tank?'repair':'heal');commit();book5('bag',i)
 },tank)
 const note={结婚戒指:'一枚刻着名字的旧戒指。',万能钥匙:'靠近锁着的大门，面向门锁调查。',宝石镜:'归还戒指的谢礼。',毛巾:'姐姐抽屉里的纪念品。'}
 itemPanel21(k,note[k]||(ammo6[k]?'步战中选择道具，指定敌人后投掷。':lensSet.includes(k)?'镜片可以组合。':'随身物品，可在对应场景调查使用。'),[['返回',()=>book5('bag')]])
}
function warp6(k){
 const terminal=k==='时空隧道'
 if(!terminal&&(!itemCount(k)||!s.team[0].ride||disabled(s.team[0])||s.tow||marchOnBridge()))return toast('请在桥外驾驶战车，先解除牵引')
 const loc=terminal?[9,27,257,258,259,260,261,263,303]:[0,12,17,30,37,120,240,257,258,259,248,260,261]
 itemPanel21(k,'只可前往已到访的地点。停放的车留在原地。',[
 ...loc.filter(n=>n!==s.area&&s.visit.includes(n)).map(n=>[place(n),()=>{
  let gate=lands[n].gates.find(g=>g.to===1||g.to===256)||lands[n].gates[0]
  cancel();enter(n,gate.x,gate.z-1.2);fx4('door')
 }]),['返回',terminalBag21()?closeTarget21:cancel]])
}
// Reserve weapons and primary equipment share a single inventory picker.
function reserve6(i){
 book5('person',i)
 gearPick5(i,'person','武器',undefined,s.team[i].gun)
}
function carry21(i,k){
 const u=s.team[i],list=u.reserveGuns??=[]
 if(list.length>=2||!s.loot[k]||goods[k]?.type!=='gear')return
 list.push(k);s.loot[k]--;commit('已携带 '+k)
 book5('person',i)
}
function reserveAction21(i,n,swap){
 const u=s.team[i],list=u.reserveGuns,k=list[n]
 if(!k)return
 if(swap)[u.gun,list[n]]=[k,u.gun]
 else{
  if(stock6(k)>=99)return toast('库存已满')
  give(k);list.splice(n,1)
 }
 commit();book5('person',i)
}
