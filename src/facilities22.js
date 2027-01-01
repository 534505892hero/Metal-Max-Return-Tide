// Regional fixtures that have their own scene or encounter. A town does not
// acquire a generic shop, inn, garage or reward merely because it has a map.
const socketNames22={27:'时空隧道',39:'楼顶天线',113:'过渡点',119:'摆渡人',120:'营地报务员',146:'交车台',148:'旧信箱',150:'遗留物资',152:'遗留物资',154:'封存库',232:'中枢终端',233:'候鸟电台'}
const cacheAreas22=new Set([148,150,152,153,154,230,231,233])
const stationRules22={capacity:DB['game.MAX_SHELLS'],plateUnit:10,platePrice:1,ammoPrice:5,patch:100}
const sidings22={144:[7,33],120:[8.15,3.8],119:[9.26,12],230:[4.4,16.5],231:[4.4,13.5],233:[11.35,11]}
const clerks22={2:['2_3',8.1,5.25],22:['22_0',4.32,9.71],32:['32_2',9.1,4.5]}
function stationFleet22(){
 return fleet().flatMap((u,i)=>{
  if(!u.owned)return []
  const driven=i<s.team.length&&u.joined&&!!u.hp&&!u.park
  const status=Station22.eligibility({
   towed:s.tow?.car===i,disabled:disabled(u),
   nearby:u.park?.area===s.area&&dist(u.park)<=2.25&&clearToCar23(u.park),
   occupied:driven&&u.ride,parkedByStaff:driven&&u.waiting&&!mayDrive(s.area)&&s.outside!=null
  })
  const reason={towed:'请先解除牵引',absent:'车辆不在站内',disabled:'停驶，请先修车',ready:''}[status]
  const armed=u.kit[0]!=='empty'&&!broken(u,0)
  return [{i,key:(u.serial||u.car)+'/'+i,car:u.car,ready:!reason,reason,armed,issue:u.kit[0]==='empty'?'未装主炮':'主炮大破 · 请先维修',sp:u.sp,maxsp:u.maxsp,shells:u.shells,capacity:mainCapacity25(u)}]
 })
}
function station22(p,receipt='',selected=null){
 const cars=stationFleet22()
 const order=(mode,index)=>Station22.ticket(stationFleet22(),mode,index,stationRules22)
 const actions=[],back=()=>station22(p,'',selected)
 function offer(title,mode,i){
  const bill=order(mode,i)
  if(!bill.lines.length)return
  actions.push([title+' · '+bill.cost+' G',()=>{
   if(s.g<bill.cost)return toast('还差 '+(bill.cost-s.g)+' G，未扣款')
   const summary=bill.lines.map(l=>cars.find(v=>v.i===l.i).car+'　'+[(l.addSP?'装甲 +'+l.addSP+' SP':''),(l.addAmmo?'主炮弹 +'+l.addAmmo+' 发':'')].filter(Boolean).join('　')+'　'+(Math.ceil(l.addSP/10)+5*l.addAmmo)+' G').join('\n')
   panel('补给确认',summary+'\nS-E 弹仓独立补给，本单不含 S-E。\n\n消费 '+bill.cost+' G　余额 '+s.g+' → '+(s.g-bill.cost)+' G',[
    ['确认补给',()=>{
     if(!env.points.includes(p)||p.off||!reach6(p,false))return cancel()
     try{
      const result=Station22.settle(bill,order(mode,i),s.g)
      const vehicles=fleet()
      for(const {i,sp,shells} of result.cars)Object.assign(vehicles[i],{sp,shells})
      s.g=result.balance
     }catch(e){station22(p,e.message);return}
     fx4('repair');commit();station22(p,'已完成补给　−'+bill.cost+' G')
    }],['取消',back]]);back25=back
  }])
 }
 if(selected===null)offer('全队补满 · 装甲和主炮','all',null)
 const present=cars.filter(c=>c.ready)
 for(const c of present){
  const special=extraAmmo25(c)
  if(special.n>0&&!broken(special.u,2)&&(selected==null||selected===c.i))actions.push([c.car+' · 补 S-E · 8 G / 发',()=>buySpecial25(p,c)])
  if(present.length>1&&selected===null){
   if(order('all',c.i).lines.length)actions.push([c.car+' · 单独补给',()=>station22(p,'',c.i)])
   continue
  }
  if(selected!==null&&selected!==c.i)continue
  const name=selected===null?'':c.car+' · '
  offer(name+'补满装甲','plate',c.i)
  if(c.maxsp-c.sp>100)offer(name+'补 100 SP','patch',c.i)
  if(c.maxsp-c.sp>10)offer(name+'补 10 SP','single',c.i)
  offer(name+'补满炮弹','ammo',c.i)
  if(c.capacity-c.shells>1)offer(name+'补 1 发','round',c.i)
 }
 const message=receipt||(!cars.length?'尚未取得战车，本站仅提供装甲与主炮弹药。':!cars.some(c=>c.ready)?'请将能行驶的战车开到站内，或停在身旁。':!actions.length?'在场车辆已补足可用物资。':'')
 panel('战车补给站','',[...actions,selected===null?['离开',cancel]:['返回',()=>station22(p)]],true)
 const buttons=[...$('opts').children]
 for(const el of buttons){
  const cost=el.textContent.match(/(\d+) G/)
  if(cost&&Number(cost[1])>s.g){el.disabled=true;el.classList.remove('hot');el.title='还差 '+(Number(cost[1])-s.g)+' G'}
 }
 const first=buttons.find(el=>!el.disabled);first?.classList.add('hot');aimMenu24(first)
 if(selected!=null)back25=()=>station22(p)
 $('info').innerHTML=stationPanel22(selected===null?cars:cars.filter(c=>c.i===selected),message)
}
function stationPanel22(cars,message){
 const meter=(label,n,limit,accent)=>'<div><small>'+label+'</small><b>'+n+' <em>/ '+limit+'</em></b><i style="--g:'+Math.round(100*clamp(n/limit,0,1))+'%;--c:'+accent+'"></i></div>'
 const serial=String(s.area).padStart(3,'0')
 const logo='<svg width="70" height="56" viewBox="0 0 70 56" aria-hidden="true"><path d="M8 45A28 28 0 1162 45" fill="none" stroke="#917451" stroke-width="4"/><path d="M16 42A21 21 0 1154 42" stroke="#ffbc56" stroke-width="6" stroke-dasharray="3.1 3" fill="none"/><path d="M31 33L52 17 38 39Z" fill="#fd6935"/><circle cx="35" cy="36" r="5" fill="#e1cdab"/><rect x="24" y="46" width="22" height="4" fill="#846e4a"/></svg>'
 return '<div class="depot22"><header>'+logo+'<div><strong>重装补给　/　'+serial+'</strong><small>装甲 10 SP / 1 G（不足 10 按 1 G）　 ·　主炮弹 5 G / 发</small></div><span>余额<b>'+s.g+' G</b></span></header>'+
  cars.map(c=>'<article><strong>'+c.car+(extraAmmo25(c).cap?'<small> S-E '+(extraAmmo25(c).cap-extraAmmo25(c).n)+' / '+extraAmmo25(c).cap+'</small>':'')+'</strong>'+(c.reason?'<em>'+c.reason+'</em>':meter('装甲 SP',c.sp,c.maxsp,'#ffbf54')+(c.armed?meter('主炮弹',c.shells,c.capacity,'#87d7b6'):'<em>'+c.issue+'</em>'))+'</article>').join('')+
  (message?'<footer>'+message+'</footer>':'')+'</div>'
}
function stationStyle22(){
 const style=document.createElement('style')
 style.textContent=`
 body:not(.manual5) #modal>section#wide:has(.depot22){width:min(748px,94vw)}
 #info .depot22{width:100%;font-size:15px;line-height:1.4;white-space:normal;color:#fff2d6;box-shadow:inset 0 0 16px #09080699;border:1px solid #816338;background:repeating-linear-gradient(0deg,#151613 0 2px,#181a17 2px 4px)}
 #info .depot22 header,#info .depot22 article{display:grid;align-items:center;grid-template-columns:1fr 1.55fr 1.55fr;gap:20px;padding:15px 19px;border-bottom:1px solid #8f704547}
 #info .depot22 header{padding:11px 17px;gap:12px;grid-template-columns:auto 1fr auto;background:linear-gradient(120deg,#813612b5,#442b19b5 50%,#130e09);border-bottom:1px solid #ae7235}
 #info .depot22 article:last-child{border-bottom:0}
 #info .depot22 article em{font-style:normal;font-weight:500;color:#cab997;grid-column:span 2}
 #info .depot22 strong{font-size:17px;color:#ffe0a5;letter-spacing:.04em}
 #info .depot22 b{font:bold 17px ui-monospace,monospace;float:right}
 #info .depot22 header small{display:block;margin-top:3px}
 #info .depot22 header span{text-align:right}
 #info .depot22 header b{display:block;float:none;color:#ffce70;font-size:22px}
 #info .depot22 i{display:block;clear:both;height:10px;background:repeating-linear-gradient(90deg,transparent 0 calc(5% - 2px),#171611 calc(5% - 2px) 5%),linear-gradient(90deg,var(--c) var(--g),#424036 var(--g));margin-top:9px;box-shadow:0 0 0 2px #0b0c09}
 #info .depot22 footer{padding:12px 18px;background:#22251a;color:#c8deba}
 @media(max-width:620px){
 #info .depot22 svg{display:none}
 #info .depot22 header{grid-template-columns:1fr auto;padding:9px}
 #info .depot22 article{grid-template-columns:1fr 1fr;gap:9px;padding:12px}
 #info .depot22 article strong{grid-column:span 2}
 #info .depot22 strong,#info .depot22 b{font-size:15px}
 #info .depot22 article small{display:block}
 #info .depot22 article b{float:none}
 }
 `
 document.head.appendChild(style)
}
// One shared hull batch and one instrument batch. No dynamic lights or idle updates.
function stationPump22(a,x,z,npc=false){
 const g=foundry10('depot22',(p,line,path)=>{
  const oil=0x171b1a,steel=0x515755,iron=0x343b3e,brass=0xce9855,red=0xac3821,paint=0xde5428,ivory=0xffdea0,safety=0xffb338
  const plate=(c,x,y,z,w,h,d,r=0,lit=false)=>p('slab',c,x,y,z,w,h,d,0,0,r,lit)
  plate(oil,0,.055,0,1.15,.12,.8)
  plate(steel,0,.14,0,1.08,.08,.78)
  plate(red,0,.76,0,.82,1.18,.55)
  plate(iron,0,.58,.28,.7,.61,.076)
  plate(oil,0,.59,.327,.61,.53,.028)
  for(let d of [-1,1]){
   const X=d*.39
   plate(steel,X,.79,.27,.08,1.26,.088)
   for(let y of [.27,.88,1.32])p('nut',brass,X,y,.317,.052,.052,.022,PI/2)
   p('rod',iron,d*.45,.72,-.075,.24,1.12,.24)
   for(let y of [.24,.84,1.16])p('rod',brass,d*.45,y,-.075,.266,.08,.266)
   p('bevel',steel,d*.45,1.31,-.075,.237,.129,.237)
   path(oil,[[X,1.15,.14],[d*.57,1.08,.19],[d*.646,.86,.24],[d*.64,.46,.23],[d*.546,.32,.25],[d*.46,.411,.28],[d*.46,.68,.25]],.068)
   plate(safety,d*.47,.754,.284,.09,.26,.1,-d*.25)
  }
  for(let i=0;i<6;i++)plate(steel,0,.4+i*.071,.357,.521,.031,.052)
  plate(steel,0,1.15,.283,.719,.476,.164)
  plate(oil,0,1.15,.344,.67,.42,.096)
  for(let [c,diam,z] of [[brass,.35,.404],[ivory,.29,.421]])p('rim',c,-.13,1.15,z,diam,diam,.037,PI/2)
  plate(red,-.105,1.189,.445,.019,.16,.008,-.62)
  p('nut',oil,-.13,1.15,.454,.049,.049,.02,PI/2)
  for(let i=0;i<6;i++)plate(i>3?paint:0x91e5bb,.181,1.014+i*.052,.397,.187,.034,.013,0,i<=3)
  plate(oil,0,1.413,0,.995,.1,.734)
  plate(paint,0,1.505,0,.951,.108,.711)
  plate(red,0,1.569,0,.9,.036,.65)
  plate(iron,-.14,1.599,.036,.398,.036,.508)
  for(let i=0;i<5;i++)plate(oil,-.14,1.622,-.112+i*.074,.323,.028,.036)
  p('rod',oil,.262,1.603,-.014,.278,.092,.278)
  p('rod',safety,.262,1.709,-.014,.211,.131,.211,0,0,0,true)
  p('bevel',ivory,.262,1.785,-.014,.206,.03,.206,0,0,0,true)
  for(let y of [.223,.89]){
   plate(oil,0,y,.351,.739,.084,.03)
   for(let i=0;i<6;i++)plate(safety,-.301+i*.118,y,.373,.057,.08,.012,-.38)
  }
 })
 const size=npc?.86:1
 g.scale.setScalar(size);g.position.set(x,.01,z);g.name='depot22';a.scene.add(g)
 a.obstacles.push({x,z,w:size*.55,h:size*.43,kind:'depot22'})
 return g
}
function installFacilities22(){
 stationStyle22()
 // The old observation post installer uses a temporary anchor during setup.
 const post=lands[113],stub=post.points.find(p=>p.id==='hub')
 stub?.actor?.removeFromParent()
 post.points=post.points.filter(p=>p!==stub);post.people=post.people.filter(p=>p!==stub)
 for(const [id,a] of lands.entries())if(a){
  const hub=a.points.find(p=>p.id==='hub')
  if(hub){
   if(id===27)hub.handle15=()=>warp6('时空隧道')
   else if(!hub.handle15)hub.handle15=()=>{
    if(current()?.map===id&&current().point===hub.id)return chapterTalk()
    if(id===232&&!current())return credits()
    const reply=({119:'今天水急，船先系在渡口。',120:'风一停，远方的电台就听得清了。',232:'指示灯正在闪烁。',233:'频段里只有沙沙的杂音。'})[id]
    sequence('radio22',()=>say(hub.name,reply))
   }
   if([119,120].includes(id)){
    hub.actor=makeActor('worker',hub.x,hub.z,a,1.08);a.people.push(hub)
   }else{
    const mesh=foundry10('relay22',(p,line)=>{
     p('slab',0x4a4433,0,.52,0,.72,1.03,.58)
     p('slab',0x142420,0,.87,.21,.65,.41,.29)
     p('slab',0x80d9b5,0,.87,.36,.5,.29,.02,0,0,0,true)
     for(let i=0;i<4;i++)p('slab',0x1e3d35,-.07,.79+i*.05,.38,.22+i*.032,.021,.01)
     for(let i=0;i<4;i++)p('slab',0xd4852b,-.2+i*.13,.53,.3,.08,.045,.08)
     line(0x534839,[-.26,.91,0],[-.26,1.55,0],.026)
    })
    mesh.position.set(hub.x,0,hub.z);a.scene.add(mesh);hub.actor=mesh
    a.obstacles.push({x:hub.x,z:hub.z,w:.4,h:.31,kind:'terminal22'})
   }
  }
  if(clerks22[id]){
   const [key,x,z]=clerks22[id],p=a.points.find(o=>o.id===key)
   p.name='战车补给员';p.station22=true;stationPump22(a,x,z,true)
   desks17[key]=p.name
   if(id===22)p.x=p.lx=p.actor.position.x=3.94
  }
  const counter=a.points.find(p=>p.id==='dispatch15')
  if(counter){
   counter.name="猎人办事处"
   const trader=a.points.find(p=>p.id==='merchant15')
   if(trader?.name==='战车补给')trader.name='军需商'
   site16(id,'repair22','战车修理',18.9,9.2,()=>garage(),'mechanic')
   site16(id,'rest22','休息处',3.15,9.2,()=>panel('休息处','休息一晚可以恢复在场队员的体力。',[
    ['休整 · 10 G',()=>crew().some(u=>u.hp&&u.hp<u.maxhp)?pay(10,d=>refill(d),cancel):toast('体力已满')],['离开',cancel]]),'nurse')
  }
  if(sidings22[id]||counter){
   const [x,z]=sidings22[id]||[17.1,9.05]
   const station=point('station22','战车补给站',x,z,1.85)
   station.actor=stationPump22(a,x,z);station.handle15=()=>station22(station)
   a.points.push(station)
  }
 }
}
