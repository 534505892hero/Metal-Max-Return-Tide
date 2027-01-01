// Warm the two local sprite sheets alongside the scene load. The CSS remains
// the sole source of each image, and the shop still works if decoding is deferred.
function warmMachine20(){
 const art=[]
 for(const rule of $('machineArt20').sheet.cssRules){
  if(!['.face20','.stock20'].includes(rule.selectorText))continue
  const img=new Image()
  img.decoding='async'
  img.src=rule.style.backgroundImage.slice(5,-2)
  if(rule.selectorText==='.face20')document.documentElement.style.setProperty('--worn21','url("'+img.src+'")')
  art.push(img)
  img.decode().catch(()=>{})
 }
 return art
}
const machineArtCache20=warmMachine20()
// Inventory data and pricing remain in EVENTS.vendors. Only the projection of
// a completed purchase is animated. Cancelling playback cannot reroll a prize.
const rackArt20={'手雷':3,'火瓶':4,'花扳':5,'榴弹':6,'烟雾':7,'普通弹':8,'炮弹·榴弹':9,'炮弹·流弹':10,'炮弹·毒气弹':11,'炮弹·催眠弹':12,'炮弹·焰幕弹':13,'装甲片':14,'军号':15}
function sprite20(k,n=1){
 const id=k==='参丸'?(n===1?0:n===2?1:2):rackArt20[k]
 return '<i class="stock20" aria-hidden="true" style="background-position:'+(id%4*100/3)+'% '+(Math.floor(id/4)*100/3)+'%"></i>'
}
function product20(k,n){
 if(k==='参丸')return '每颗为一名队员恢复 '+hp6[k]+' HP'
 if(k==='装甲片'||k==='普通弹'){
  const u=s.team[0],armor=k==='装甲片',use=armor?u.maxsp-u.sp:mainCapacity25(u)-u.shells
  if(u.owned&&use>0&&use<n)return '只能补 '+use+(armor?' SP':' 发')+'，仍按整包收费'
  return '为当前战车补充 '+n+(armor?' SP 装甲':' 发主炮弹药')
 }
 if(k==='花扳')return '克里夫可用它修复一处小破，可重复使用'
 if(k==='烟雾')return '敌方攻击 −30%，撤退率 +20%，持续两轮'
 if(ammo6[k])return '投掷威力 '+ammo6[k]+(k==='火瓶'?'，附加两轮燃烧':'，波及相邻敌人')
 return missile(k)?.effect||explain7(k)
}
function stockLine20(k){
 const u=s.team[0]
 if(k==='装甲片'||k==='普通弹'){
  if(!u.owned)return '无战车'
  return k==='装甲片'?u.sp+' / '+u.maxsp+' SP':u.shells+' / '+mainCapacity25(u)+' 发'
 }
 return '持有 '+stock6(k)
}
function dispense20(v,g,lamp){
 // Precondition: vendingCheck5 has just accepted this slot.
 const car=s.team[0],k=g.item,n=g.count
 s.g-=g.price
 let count=n
 if(k==='装甲片'){count=min(n,car.maxsp-car.sp);car.sp+=count}
 else if(k==='普通弹'){count=min(n,mainCapacity25(car)-car.shells);car.shells+=count}
 else give(k,n)
 const steps=v.prize?24+choose([-3,-2,-1,-1,1,1,1,2,3,5,6,7,8,9,10,11]):0
 const stop=(lamp-steps+48)%16,won=!!v.prize&&stop%8===0,full=won&&stock6(v.prize)>=99
 if(won&&!full)give(v.prize)
 return {start:lamp,steps,stop,won,full,count}
}
function cabinet20(v,type){
 const root=document.createElement('div')
 root.id='vend20';root.dataset.kind=type;root.dataset.phase='ready'
 root.setAttribute('role','dialog')
 root.setAttribute('aria-modal','true')
 const types={items:'旅行补给',armor:'装甲补给',shells:'弹药补给'}
 root.setAttribute('aria-label','荒原补给站 · '+types[type])
 root.innerHTML=`
 <div class="shell20">
  <div class="face20" aria-hidden="true"></div>
  <div class="panel20">
   <header class="title20">
    <svg viewBox="0 0 108 64" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M0 10h29l4 12H10zM12 27h23l5 11H21zm95-17H78l-4 12h23zM95 27H72l-5 11h19zM31 7l23-6 22 6v18L65 49 54 61 41 49 31 25zm22 4-11 19h9l-2 16 16-23H55l7-12Z"/></svg>
    <strong>荒原补给站</strong><span class="serial20">MK-03</span>
    <div class="hatch20"></div><span class="type20">${types[type]}</span>
    <button id="exit20" aria-label="退出贩卖机">×</button>
   </header>
   <div class="bay20 frame20">${v.goods.map((g,i)=>`
    <button class="v20item${g.sold_out?' empty20':''}" type="button" aria-pressed="false">
     <span class="rack20"><span class="num20">${'ABCDEF'[i]}</span>${sprite20(g.item,g.count)}
      <span class="coil20"></span><i class="pilot20"></i></span>
     <span class="tag20"><span>${g.item.replace('炮弹·','')} <em>×${g.count}</em></span><b>${g.sold_out?'售罄':g.price+' G'}</b></span>
    </button>`).join('')}
   </div>
   <article class="dial20 frame20">
    <div class="tube20">
     <div class="money20"><span>余额</span><strong id="bal20"></strong></div>
     <div class="read20"><strong id="pick20"></strong><span id="held20"></span></div>
     <div id="desc20"></div>
    </div>
    <div class="bonus20">
     <div class="wheel20" aria-hidden="true">
      ${Array.from({length:16},(_,i)=>'<i class="'+(i%8?'':'star20')+'" style="--ang:'+((i-8)*22.5)+'deg">'+(i%8?'':'★')+'</i>').join('')}
      <div class="hub20">${sprite20(v.prize)}</div>
     </div>
     <div class="chance20"><div>幸运加赠</div><strong>${v.prize}</strong><span>停在金星即中奖</span></div>
    </div>
   </article>
   <div class="tray20 frame20">
    <div class="chute20"><div id="package20"></div><div class="flap20"><b></b><span id="receipt20" role="status">取物口</span><b></b></div></div>
   </div>
   <div class="pay20 frame20"><i class="slot20"></i>
    <button id="buy20"><span>投币购买</span><strong id="cost20"></strong></button>
    <button id="skip20" hidden>跳过演出　▷▷</button>
   </div>
  </div>
 </div>`
 return root
}
async function vending5(v,p){
 const root=cabinet20(v,p.val.split(':')[0])
 const slots=[...root.querySelectorAll('.v20item')],lamps=[...root.querySelectorAll('.wheel20>i')]
 const smallMotion=matchMedia('(prefers-reduced-motion: reduce)').matches
 const owner=cut
 $('stageUI').appendChild(root)
 let selected=0,lamp=8,bought=0,finish,skip=false,closeAfter=false,busy=false
 let wake=null
 const exit=()=>{if(busy){closeAfter=true;skip=true}else finish(-1)}
 function drawLamp(index){
  lamps[lamp].classList.remove('active20')
  lamps[index].classList.add('active20')
  lamp=index
 }
 function refresh(){
  const {item:k,count:n,price,sold_out}=precise25(v.goods[selected])
  $('bal20').textContent=s.g.toLocaleString('en-US')+' G'
  $('pick20').textContent=k.replace('炮弹·','')+' ×'+n
  $('held20').textContent=stockLine20(k)
  $('desc20').textContent=(n!==v.goods[selected].count?'按缺额计价 · ':'')+product20(k,n)
  $('cost20').textContent=sold_out?'售罄':price+' G'
  $('buy20').classList.toggle('low20',!!vendingCheck5(precise25(v.goods[selected])))
 }
 function notice(text,style=''){
  const el=$('receipt20')
  el.textContent=text;root.dataset.result=style
 }
 function select(i,sound=true){
  if(busy)return
  selected=i
  if(sound)fx4('tick',.34)
  slots.forEach((el,j)=>{
   el.classList.toggle('sel',j===i)
   el.setAttribute('aria-pressed',String(j===i))
  })
  refresh()
  if(sound)lamps[lamp].classList.remove('active20')
  const error=vendingCheck5(precise25(v.goods[i]))
  notice(error||'取物口',error?'error':'')
 }
 function confirm(){
  if(busy)return
  const err=vendingCheck5(precise25(v.goods[selected]))
  if(err){notice(err,'error');fx4('cancel');return}
  busy=true
  finish(selected)
 }
 owner.machineKey=k=>{
  if(k==='escape')return exit()
  if(busy){
   if([' ','enter','e','z'].includes(k))skip=true
   return
  }
  if(['enter','e',' ','z'].includes(k))return confirm()
  if(k==='tab')return select((selected+1)%slots.length)
  if(k==='arrowleft'||k==='a')select(selected%3?selected-1:selected)
  if(k==='arrowright'||k==='d')select(selected%3<2?selected+1:selected)
  if(k==='arrowup'||k==='w')select(selected>=3?selected-3:selected)
  if(k==='arrowdown'||k==='s')select(selected<3?selected+3:selected)
  if(/^[1-6]$/.test(k))select(+k-1)
 }
 owner.clean.push(()=>{if(wake!==null)cancelAnimationFrame(wake);delete owner.machineKey;root.remove()})
 $('exit20').onclick=exit
 $('skip20').onclick=()=>{skip=true}
 $('buy20').onclick=confirm
 slots.forEach((el,i)=>el.onclick=()=>select(i))
 select(0,false)
 // Absolute elapsed time keeps a slow frame from extending every light step.
 function play(receipt,g){
  const quick=bought>0,drop=quick?280:690,roll=quick?490:1730,bonus=quick?300:650
  const start=performance.now()
  let step=0,paid=false
  root.dataset.phase='drop'
  root.style.setProperty('--drop20',drop+'ms')
  $('package20').innerHTML=sprite20(g.item,g.count)
  return new Promise((resolve,reject)=>{
   function advance(ms){
    try{
     const elapsed=ms-start
     if(skip||smallMotion&&elapsed>=140){resolve();return}
     if(elapsed>=drop){
      if(root.dataset.phase==='drop'){
       root.dataset.phase='roll'
       notice('正在抽奖…')
      }
      const q=min(1,(elapsed-drop)/roll),n=Math.floor(receipt.steps*(1-(1-q)**1.65))
      if(n!==step){step=n;drawLamp((receipt.start+48-step)%16);fx4('tick',.25)}
      if(q>=1){
       if(!receipt.won||receipt.full){resolve();return}
       if(!paid){
        paid=true;root.dataset.phase='bonus'
        $('package20').innerHTML=sprite20(v.prize)
        root.style.setProperty('--drop20',bonus+'ms')
        fx4('win')
       }
       if(elapsed>=drop+roll+bonus){resolve();return}
      }
     }
     wake=requestAnimationFrame(advance)
    }catch(e){reject(e)}
   }
   wake=requestAnimationFrame(advance)
  })
 }
 for(;;){
  const index=await new Promise(resolve=>{finish=resolve})
  if(index<0)return
  const g=precise25(v.goods[index]),r=dispense20(v,g,lamp)
  const got=g.item.replace('炮弹·','')+' ×'+r.count
  $('buy20').hidden=true;$('skip20').hidden=false
  $('bal20').textContent=s.g.toLocaleString('en-US')+' G'
  lamps[lamp].classList.remove('active20')
  notice('出货中');fx4('coin')
  await play(r,g)
  wake=null
  if(closeAfter)return
  if(root.dataset.phase!=='bonus')fx4(r.won?'win':'lose',.45)
  drawLamp(r.stop)
  $('skip20').hidden=true;$('buy20').hidden=false
  root.dataset.phase='ready'
  notice(got+(r.won?(r.full?'　中奖 · 背包已满':'　★ 加赠 '+v.prize):'　未中奖'),r.won?'won':'done')
  refresh()
  bought++;busy=false;skip=false
 }
}
