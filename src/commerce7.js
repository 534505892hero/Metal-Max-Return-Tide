// Only explicit sellers. Old catch-all aliases gave ordinary NPCs an unrelated shop.
const vendors7=Object.fromEntries(Object.entries({...DB.shops.npcs,'121_0':DB.shops.extra['121_0'],'30_3':DB.shops.extra['30_3']})
 .map(([id,stock])=>[id,{stock,location:Number(id.split('_')[0])}]))
function vendor7(k){
 const row=edition22?.vendor(s.area,k)??shelves22?.get(s.area,k)
 return row&&env===lands[row.area]&&env.points.some(p=>contactKey(p)===k&&!p.off)?row:null
}
const role7=stock=>({gear:'人类装备商',tank:'战车零件商',items:'道具商',pharmacy:'药商',tools:'战车道具商',shells:'特殊炮弹商'})[stock.split(':')[0]]
function setupShops7(){
 for(let [i,a] of lands.entries())if(a){
  if([7,15,23,25,35].includes(i))a.points=a.points.filter(p=>p.id!=='shop'&&p.id!=='hub')
  for(const p of a.points){
   const r=vendors7[contactKey(p)]
   if(r?.location===i)p.name=i===121?'旅行商队':role7(r.stock)
  }
 }
}
function explain7(k){
 const v=goods[k]||{}
 if(hp6[k])return '服用后为一名存活队员恢复 '+(hp6[k]===9999?'全部生命':hp6[k]+' HP')+'。可在战斗或行囊中使用。'
 if(sp6[k])return '为一辆战车补充 '+(sp6[k]===9999?'全部装甲':sp6[k]+' SP')+'，无法修复大破零件。'
 if(ammo6[k])return (k==='穿甲弹'?'对机械威力再加 50%。':k==='酸瓶'?'腐蚀两轮，防御减半。':k==='火瓶'?'燃烧两轮。':'')+'步战投掷　威力 '+ammo6[k]+' · '+(pierce6(k)?'单体，穿透 75% 防御。':'爆炸波及邻近目标。')
 if(note8[k])return note8[k]
 if(k==='传真'||k==='传送器')return '驾驶战车传送到已到访的城镇。需先离桥并解除牵引，可重复使用。'
 if(v.type==='gear')return '步战威力 +'+(k==='激光炮'?lensPower(s.flags.laser_order):v.power)+' · '+aimText8(k)
 if(v.type==='armor')return '人类防具　'+v.slot+' · 防御 +'+v.defense+'，同部位只能穿一件。'
 if(v.type==='shells')return '战车特殊炮弹　'+(missile(k)?.effect||'安装到特殊弹槽后在战斗中发射。')
 if(v.type==='tank')return '战车'+partLabels[v.slot]+'　'+describe(k)+'。请在车旁装配。'
 return describe(k)
}
function compare7(k){
 const v=goods[k]
 if(!['gear','armor','tank'].includes(v.type))return ''
 const field=v.type==='armor'?'defense':v.capacity?'capacity':'power'
 return (v.type==='tank'?fleet().filter(u=>u.owned):crew()).map(u=>{
  const old=v.type==='tank'?u.kit[v.slot]:v.type==='armor'?u.armor[v.slot]:u.gun
  const value=old==='MOT1'?520:old==='激光炮'?lensPower(s.flags.laser_order):goods[old]?.[field]||0,delta=v[field]-value
  const fit=v.type==='tank'?equipment({...u,kit:u.kit.map((id,i)=>i===v.slot?k:id)}):null
  const change=fit?'　重量 '+fit.mass+'/'+fit.cap+(fit.mass>fit.cap?' <b class="loss25">超载</b>':'')+'　装甲上限 '+u.maxsp+' → '+fit.sp+(v.slot===3?'　'+describe(k):''):''
  return '<p>'+(u.name||u.car)+'　'+cleanName(old||'empty')+change+(v[field]!=null?'　'+({power:'基础威力',capacity:'载重',defense:'防御'})[field]+' '+value+' → '+v[field]+' <b class="'+(delta<0?'loss25':delta>0?'gain25':'')+'">'+(delta===0?'持平':(delta>0?'+':'')+delta)+'</b>':'')+'</p>'
 }).join('')
}
function storefront7(id,selling=false,selected=null,n=1,receipt=''){
 const seller=vendor7(id),npc=env.points.find(p=>contactKey(p)===id)
 if(!seller||!npc||!reach6(npc,false))return cancel()
 const items=seller.items.filter(k=>goods[k]?.price&&!goods[k].unique&&(!selling||stock6(k)>0))
 const k=items.includes(selected)?selected:items[0],v=goods[k],count=k?stock6(k):0
 const unit=t=>selling?max(1,floor(goods[t].price/2)):goods[t].price
 const locked=k&&!selling&&carPart6(k)&&!fleet().some(m=>m.owned&&!m.loan)
 const limit=k?quote22(seller,k,selling)?.max||0:0
 n=clamp(n,1,max(1,limit))
 const show=(key=k,num=1)=>storefront7(id,selling,key,num)
 panel(npc.name,'',[],true);document.body.classList.add('trading7')
 const info=$('info')
 info.innerHTML='<div class="trade7"><nav></nav><main><section></section><article></article></main><footer></footer></div>'
 const [tabs,list,detail,foot]=['nav','section','article','footer'].map(tag=>info.querySelector(tag))
 tabs.append(btn('购买',()=>storefront7(id),!selling),btn('出售',()=>storefront7(id,true),selling))
 tabs.insertAdjacentHTML('beforeend','<strong>'+s.g+' G</strong>')
 for(const t of items){
  const b=btn('',()=>show(t));b.dataset.sku=t;b.classList.toggle('chosen7',t===k)
  b.innerHTML=icon9(t)+'<span>'+t+'</span><small>'+(selling?'× '+stock6(t)+'　':'')+unit(t)+' G</small>'
  list.append(b)
 }
 if(k){
  detail.innerHTML='<small>持有 '+count+' / 99</small><h2>'+k+'</h2><p>'+explain7(k)+'</p>'+compare7(k)
  if(limit){
   const qty=document.createElement('div');qty.className='quantity7'
   qty.append(btn('−',()=>show(k,n-1)),document.createTextNode(n+' 件'),btn('＋',()=>show(k,n+1)),btn('最大',()=>show(k,limit)))
   qty.firstChild.disabled=n===1;qty.children[1].disabled=n===limit
   detail.append(qty)
   detail.insertAdjacentHTML('beforeend','<small>库存 '+count+' → '+(count+(selling?-n:n))+'　余额　'+(s.g+(selling?1:-1)*n*unit(k))+' G</small>')
   let confirm=btn((selling?'确认出售':'确认购买')+'　'+n*unit(k)+' G',()=>{
    if(!info.contains(confirm)||!env.points.includes(npc)||!reach6(npc,false)||vendor7(id)!==seller)return
    const live=quote22(seller,k,selling)
    if(!live||n>live.max||live.unit!==unit(k))return show(k)
    if(!deal6(k,n,selling))return show(k)
    toast('');fx4('confirm');storefront7(id,selling,k,1,(selling?'已出售':'已购买')+' '+k+' × '+n)
   },true)
   confirm.className+=' confirm7';detail.append(confirm)
  }else detail.insertAdjacentHTML('beforeend','<p>'+(locked?'需要先取得自有战车。':count>=99?'库存已满。':'还差 '+(unit(k)-s.g)+' G。')+'</p>')
 }else detail.textContent='没有本店可回收的闲置商品。'
 foot.append(document.createTextNode(receipt||'本店只回收本柜台经营的闲置物品。'))
 if(id==='15_0'||id==='15_1')foot.append(btn('交谈',()=>{
  if(!env.points.includes(npc)||!reach6(npc,false))return cancel()
  sequence('shop-talk.'+id,async()=>{
   await npcTalk(npc.name,id)
   return ()=>storefront7(id,selling,k,n,receipt)
  })
 }))
 foot.append(btn('离开',cancel))
 focusTrade24(list,detail)
}
function dad7(){
 const cars=fleet().map((u,i)=>({u,i})).filter(({u})=>u.owned&&atService(u))
 panel('爸爸 · 维修',cars.length?cars.map(({u})=>u.car+'　'+(faultText(u)||'部件完好')).join('\n'):'把车开回来，坏了就拖回来。',[
 ...cars.filter(({u})=>faultText(u)).map(({u,i})=>['免费维修 · '+u.car,()=>servicePart(i,dad7)]),['离开',cancel]])
}
