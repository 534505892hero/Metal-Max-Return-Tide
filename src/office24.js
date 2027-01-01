// Only reveal the hunting region. Clues, combat AI and loot tables remain private.
const regions24={
 north:'拉多镇西北的矿区',ape:'波布镇以东的海岸',muscle:'罗克镇西北一带',mammoth:'弗里镇内',
 runner:'索鲁镇西北荒野',centipede:'伊甸镇东南一带',gomez:'伊甸以西的瀑布附近',dust:'塔镇东北的废料场',
 founder:'卡拉镇东边的林区',rommel:'地狱门西南沙地',valdes:'地狱门西北一带',
 south:'拉多镇南边的洞窟',alien:'东岸的废墟楼群',king:'东岸的废墟楼群'
}
const partResult24=['主炮停用','副炮停用','特殊武器停用','控制失灵，停驶','底盘破裂，弃车','','引擎熄火，停驶']
function partBar24(u,i){
 if(!faultSlots.includes(i)||u.kit[i]==='empty')return ''
 const n=2-(u.faults?.[i]||0)
 return '<small class="dur24" style="--life:'+n*50+'%;--paint:'+['#ee6242','#e69544','#9ab597'][n]+'"><i></i>'+(n?'耐久 '+n+'/2':partResult24[i])+'</small>'
}
function pay24(){
 const rates=Object.fromEntries(Object.keys(regions24).map(k=>[k,contracts[k].money]))
 const result=Expedition24.cash(s.jobs,rates)
 if(!result.total)return false
 const before=s.g;s.g+=result.total
 if(result.keys.includes('gomez')&&s.flags.wolfWords25){s.flags.wolfLegacy25=true;fx4('wolf_approach',.33)}
 commit()
 panel('赏金结清','',[['收好赏金',cancel],['查看通缉令',()=>ledger24(extras15.includes(result.keys[0])?2:0)]])
 $('modal').dataset.award='paid'
 $('info').innerHTML='<div class="pay24"><div class="insignia24">★</div><strong>+ '+result.total.toLocaleString('en-US')+' G</strong><aside>持有　'+before+' → '+s.g+' G</aside><div class="awards24">'+result.keys.map(k=>'<div><b>'+contracts[k].boss+'</b><span>'+rates[k]+' G</span></div>').join('')+'</div></div>'
 if(s.flags.wolfWords25&&result.keys.includes('gomez'))$('info').firstChild.append('收据背面有一行褪色的字。车还能换，同伴可没第二个。')
 fx4('win',.82)
 const box=$('info').firstElementChild
 setTimeout(()=>{if(box.isConnected&&!$('modal').hidden)fx4('trade_coins',.73)},390)
 return true
}
function ledger24(pg=0){
 const keys=pg===2?extras15:[...huntKeys15].slice(pg*6,pg*6+6)
 const tabs=['北线前篇','北线后篇','地方委托']
 panel('通缉令　/　'+tabs[pg],'',[
  ...keys.map(k=>[(s.jobs[k]>=2?status25(k)+'　':'')+contracts[k].boss+'　'+contracts[k].money+' G',()=>warrant24(k,()=>ledger24(pg))]),
  ...tabs.flatMap((n,i)=>pg===i?[]:[[n,()=>ledger24(i)]]),['离开',cancel]],true)
}
const prints24=new Map()
function posterImage24(k){
 if(prints24.has(k))return prints24.get(k)
 const v=viewer13(),r=v.renderer,scene=new T.Scene(),c=new T.OrthographicCamera(-1.38,1.38,1,-1,.01,16)
 const o=fauna13(resolve13({contract:k},contracts[k].group[0],0))
 const key=new T.DirectionalLight(0xffedce,3.15);key.position.set(3,5,4)
 scene.add(o,key,new T.HemisphereLight(0xe3edff,0xf6c9ac,1.74))
 o.rotation.y=-.48;o.rotation.x=.16
 const bb=new T.Box3().setFromObject(o,true),mid=bb.getCenter(new V()),d=bb.getSize(new V())
 const fit=min(2.48/d.x,1.78/d.y,7/d.z)
 o.scale.multiplyScalar(fit);o.position.sub(mid).multiplyScalar(fit)
 c.position.set(0,0,7)
 const im=canvas(828,600),ctx=im.getContext('2d')
 r.setSize(828,600,false);r.render(scene,c)
 ctx.drawImage(r.domElement,0,0)
 prints24.set(k,im);return im
}
function warrant24(k,back=cancel){
 const c=contracts[k],down=s.jobs[k]>=2
 panel('猎人办事处','',[[back===cancel?'离开':'返回名单',back]])
 $('modal').dataset.award='poster'
 s.flags['read25'+k]=true;back25=back
 $('info').innerHTML='<div class="paper24 '+(down?'down24':'')+'"><small>★　W A N T E D　★</small><h2>'+c.boss+'</h2><figure></figure><b>'+c.money.toLocaleString('en-US')+' G</b><div>出没地　'+regions24[k]+'</div><p>'+lore25[k]+'</p>'+(down?'<em>已击破 · '+status25(k)+'</em>':'')+'</div>'
 $('info').querySelector('figure').append(posterImage24(k))
}
function wallPoster24(a,p,id){
 p.poster24=[7,11].includes(id)?'north':'ape'
 p.name='通缉令 · '+contracts[p.poster24].boss
 const o=p.actor=new T.Group();a.scene.add(o)
 // Attach to the rear partition at the interaction point. No floor crate.
 o.position.set(p.x,0,p.z-.43)
 const panel=(color,x,y,z,w,h,d)=>node(o,new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color}),x,y,z)
 for(let i=-3;i<=3;i++)panel(i%2?0x624531:0x72503a,i*.29,1.14,-.11,.283,2.28,.14)
 for(let i of [-1,1])panel(0x493a2b,i*.97,1.16,-.064,.118,2.34,.198)
 panel(0x352b23,0,2.27,-.06,2.22,.14,.26)
 const paper=canvas(256,320),ctx=paper.getContext('2d')
 ctx.fillStyle='#e5c185';ctx.fillRect(0,0,256,320)
 ctx.strokeStyle='#64381e';ctx.lineWidth=6;ctx.strokeRect(7,7,242,306)
 ctx.textAlign='center';ctx.fillStyle='#381d14';ctx.font='900 41px serif';ctx.fillText('WANTED',128,58)
 ctx.font='900 34px serif';ctx.fillText(contracts[p.poster24].money+' G',128,287)
 const t=new T.CanvasTexture(paper);t.colorSpace=T.SRGBColorSpace
 p.sheet24={paper,ctx,t}
 node(o,new T.PlaneGeometry(1.17,1.46),new T.MeshLambertMaterial({map:t}),0,1.33,.014)
 for(let x of [-.51,.51])for(let y of [.68,1.97])panel(0x42352a,x,y,.038,.057,.057,.05)
 p.stamp24=new T.Group();o.add(p.stamp24)
 for(let sign of [-1,1])node(p.stamp24,new T.BoxGeometry(1.32,.10,.036),new T.MeshBasicMaterial({color:0xa42513}),0,1.34,.052).rotation.z=sign*.83
 p.stamp24.visible=false;p.h=2.53
}
function syncWarrants24(){
 for(const p of env.points){
  if(p.hunt13){
   const gone=s.jobs[p.huntKey13]>=2
   p.off=gone||!!(p.when15&&!p.when15());p.hunt13.visible=!p.off
   if(p.off&&p.el)p.el.hidden=true
  }
  if(p.poster24){
   const done=s.jobs[p.poster24]>=2
   p.stamp24.visible=done;p.name=(done?'已击破 · ':'通缉令 · ')+contracts[p.poster24].boss
   const q=p.sheet24
   if(!q.painted){q.ctx.drawImage(posterImage24(p.poster24),12,77,232,169);q.t.needsUpdate=true;q.painted=true}
  }
 }
}
function aimMenu24(b){
 if(!b)return
 b.focus({preventScroll:true});b.scrollIntoView({block:'nearest',inline:'nearest'})
}
let tradeCursor24=''
function focusTrade24(list,detail){
 const focus=tradeCursor24;tradeCursor24=''
 const el=focus&&detail.querySelector(focus)
 aimMenu24(el&&!el.disabled?el:list.querySelector('.chosen7')||$('info').querySelector('nav button.hot'))
}
function menuKeys24(e,k){
 if(document.body.matches('.manual5,.picker9')||$('target21')||$('modal').querySelector('.vending20'))return false
 const trade=document.body.classList.contains('trading7'),root=trade?$('info'):$('opts')
 if(!root||!root.querySelector('button')||!['arrowleft','arrowright','arrowup','arrowdown','a','d','w','s','e',' ','enter','tab'].includes(k))return false
 const nodes=[...root.querySelectorAll('button:not(:disabled)')].filter(b=>b.getClientRects().length)
 if(!nodes.length)return false
 e.preventDefault()
 const cur=document.activeElement,i=nodes.indexOf(cur)
 if(['e',' ','enter'].includes(k)){
  if(!e.repeat){
   const b=nodes[max(0,i)]
   if(trade&&b.dataset.sku&&b.classList.contains('chosen7')){const confirm=root.querySelector('.confirm7');if(confirm)aimMenu24(confirm);else toast('当前条件下无法交易，请核对余额、库存或车辆')}
   else{
    if(trade&&b.closest('.quantity7'))tradeCursor24='.quantity7 button:nth-of-type('+([...b.parentElement.children].indexOf(b)+1)+')'
    b.click();tradeCursor24=''
   }
  }
  return true
 }
 const prev=['arrowleft','arrowup','a','w'].includes(k)||k==='tab'&&e.shiftKey
 const next=(i+nodes.length+(prev?-1:1))%nodes.length
 if(trade&&k!=='tab'){
  const horizontal=['arrowleft','arrowright','a','d'].includes(k)
  if(cur.dataset.sku){
   if(horizontal)aimMenu24(prev?root.querySelector('nav button.hot'):root.querySelector('.quantity7 button:enabled,.confirm7')||nodes.at(-1))
   else if(nodes[next].dataset.sku)nodes[next].click()
   else aimMenu24(prev?root.querySelector('nav button.hot'):nodes[next])
   return true
  }
  if(cur.closest('article')&&horizontal&&prev&&!cur.previousElementSibling?.matches('button:enabled')){aimMenu24(root.querySelector('.chosen7'));return true}
 }
 aimMenu24(i<0?nodes[prev?nodes.length-1:0]:nodes[next]);return true
}
