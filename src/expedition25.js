const speed25=()=>s.speed25|| (s.turbo?2:1)
function control25(e,k){
 if(k==='escape'&&back25){e.preventDefault();if(!e.repeat)back25();return true}
 if(k==='escape'&&e.target.type==='range'){e.preventDefault();cancel();return true}
 if(!e.target.closest?.('#target21')&&$('target21'))return false
 if(document.body.matches('.manual5,.picker9,.trading7')||$('modal').querySelector('.vending20'))return false
 const extras=$('info').querySelector('.archive21,.range6,.actions25')
 if(!extras)return false
 if(e.target.type==='range'&&/^arrow/.test(k))return false
 const nodes=Array.from($('modal').querySelectorAll('#info button:enabled,#opts button:enabled,#info input[type=range]')).filter(el=>el.getClientRects().length)
 if(!nodes.length)return false
 const i=nodes.indexOf(document.activeElement)
 if(['tab','arrowleft','arrowright','arrowup','arrowdown','a','w','s','d'].includes(k)){
  e.preventDefault()
  const step=e.shiftKey||['arrowleft','arrowup','w','a'].includes(k)?-1:1
  aimMenu24(nodes[(i+step+nodes.length)%nodes.length]);return true
 }
 if(['e',' ','enter'].includes(k)){e.preventDefault();if(!e.repeat&&i>=0)nodes[i].click();return true}
 return false
}
function accessibility25(){
 document.body.classList.toggle('big25',!!prefs6.big)
 document.body.classList.toggle('contrast25',!!prefs6.contrast)
 document.body.classList.toggle('quiet25',!!prefs6.quiet)
 if(typeof lens19!=='undefined')lens19.motion=!prefs6.quiet&&!matchMedia('(prefers-reduced-motion: reduce)').matches
}
function start25(){
 accessibility25();scatter25()
 $('salvage25').onclick=()=>{
  try{const copy=started&&canSave21()?snapshot21():null,d=copy&&validSave21(copy)?copy:latest21()?.data
   if(d)download21(d);else toast('尚无可导出的进度')
  }catch{const d=latest21()?.data;if(d)download21(d)}
 }
 if(storageProblem25)$('cover').querySelector('p').textContent='浏览器存储不可用，离开前请导出进度。'
 addEventListener('error',e=>{if(e.error)$('fault25').hidden=false})
 addEventListener('unhandledrejection',e=>{if(e.reason?.name!=='AbortError')$('fault25').hidden=false})
 addEventListener('visibilitychange',()=>{if(document.hidden)keys={}})
 addEventListener('keydown',e=>{if(!e.repeat&&e.key.toLowerCase()==='k'&&started&&!battle&&!director.active&&!door7&&!salvo24.active&&$('modal').hidden&&!e.metaKey&&!e.ctrlKey)radio25()})
}
const lore25={north:'矿工听见山腹传来四重脚步，支撑梁上全是新凿的弹孔。',ape:'退潮时拖船也失了踪，礁石上留下五指深痕。',muscle:'拦路收税的拳手，连护送队的引擎也被他拆走。',mammoth:'冷库里常有象鸣，巡夜人再不肯独自上工。',runner:'悬赏贴了几个月，只找回一双烧焦的鞋。',centipede:'铁道莫名塌陷，枕木底下有成排的刮痕。',gomez:'拦下运药的车队，还夺走一辆红色战车。',dust:'废料场的压机连夜运转，拆车工全跑光了。',founder:'伐木场机器失控后，林间多了一串焦黑的车辙。',rommel:'风暴之后，沙地下传来履带的轰鸣。',valdes:'夜哨只发出半句警报，随后整条防线都熄了火。',south:'车库入口屡遭封锁，运油的司机不敢再来。',alien:'楼上的窗户每晚亮三次，拾荒者再也没下楼。',king:'搜救队最后的电文里，只有翅膀撞击铁皮的声音。'}
function radio25(){
 const read=Object.keys(regions24).filter(k=>s.flags['read25'+k]||s.jobs[k]>=2),count=read.filter(k=>s.jobs[k]>=2).length
 const ops=[['通缉剪报 · '+read.length,()=>panel('通缉剪报','只记录亲眼看过的告示和已讨伐的目标。',[...read.map(k=>[contracts[k].boss+' · '+status25(k),()=>warrant24(k,radio25)]),['返回',radio25]],true)],
 ['荒野图鉴',guidebook25],['战犬 · '+(s.flags.dog25?(s.flags.stay25?'留守':'同行'):'寻访'),kennel25],['导出车队战报',share25],
 ['风闻 · '+(prefs6.whisper?'开启':'关闭'),()=>{prefs6.whisper=!prefs6.whisper;update6();radio25()}],['返回',cancel]]
 panel('猎人电台', (count>=11?'荒野传奇':count>=5?'老练猎人':count?'追猎者':'见习猎人')+'　·　讨伐 '+count+'　·　到过 '+s.visit.length+' 处'+(prefs6.whisper?'\n\n'+rumor25():'')+(s.flags.trueEnd16?'\n家里还有一盏灯，山外还有 '+(14-count)+' 张未销的通缉令。':''),ops)
}
const status25=k=>s.jobs[k]===3?'已领赏':s.jobs[k]===2?'待领奖':'出没中'
function rumor25(){return s.flags.noah16?'老爹今晚还在等你回来。':s.chapter>=6?'北陆的电台还在响。想打听，去听听地狱门一带的风声。':s.chapter>=4?'海上工厂的流水线好像又启动了。':s.chapter>=2?'有人在海边看见了一个浑身机油的年轻人。':'酒馆的司机说，南边旧车库里还留着一辆战车。'}
function guidebook25(){
 panel('荒野图鉴','',[['返回',radio25]],true)
 const cards=[...fleet().filter(u=>u.owned).map(u=>[u.badge25||u.car,cleanName(u.kit[0])+'　'+u.sp+' SP']),...Object.entries(s.bestiary25||{}).map(([k,n])=>[k,'遭遇 '+n+' 次'])]
 $('info').innerHTML='<div class="grid25"></div>'
 for(const [name,txt] of cards){let a=document.createElement('article'),b=document.createElement('strong');b.textContent=name;a.append(b,txt);$('info').firstChild.append(a)}
 if(!cards.length)$('info').textContent='打过第一仗或取得战车后，见闻会留在这里。'
 back25=radio25
}
function kennel25(){
 const dog=s.flags.dog25
 panel('巡路犬 · 炭球',dog?'每回合在第一名敌人出手前追咬，随领队成长。徒步时能嗅出身旁的埋藏物，剧情对决时守在场外。':s.area===0?'修车厂门前，一条黑背犬正叼着老爹的扳手。它看了看你，又看了看通往镇外的路。':'拉多镇的修车厂外常有一条流浪犬。回镇后从电台呼唤它。',[
 ...(dog?[[s.flags.stay25?'召回队伍':'回家留守',()=>{s.flags.stay25=!s.flags.stay25;kennel25()}],['犬具 · 武器与护甲',dogGear25]]:s.area===0?[['接过扳手，带它出发',()=>{s.flags.dog25=true;fx4('hop');kennel25()}]]:[]),['返回',radio25]])
 back25=radio25
}
function dog25(b){
 if(!s.flags.dog25||s.flags.stay25||b.j.duel)return ''
 const m=b.enemies.find(m=>m.hp>1&&!m.escaped)
 if(!m)return ''
 const dmg=min(m.hp-1,4+b.party[0].lv*2+(s.flags.dogFang25===1?6:0))
 m.hp-=dmg;fx4('hit_flesh',.26)
 return '炭球追咬 '+m.name+' −'+dmg
}
function share25(){
 const c=canvas(1040,620),g=c.getContext('2d')
 g.fillStyle='#191b18';g.fillRect(0,0,1040,620);g.fillStyle='#e2a652';g.fillRect(0,0,1040,9)
 g.font='bold 42px system-ui';g.fillText('归潮　/　猎人战报',44,82)
 g.font='24px system-ui';g.fillStyle='#efe7ce';g.fillText(place(s.area)+'　·　胜场 '+s.win+'　·　'+Math.floor((s.seconds25||0)/60)+' 分钟',44,135)
 crew().forEach((u,i)=>{g.fillText(u.name+'　Lv '+u.lv+'　'+(u.owned?(u.badge25||u.car)+'　'+u.sp+' SP　'+u.kit.slice(0,3).map(cleanName).join(' / '):cleanName(u.gun)),44,215+i*62,945)})
 g.fillStyle='#e2a652';g.fillText('已讨伐',44,443)
 const list=Object.keys(regions24).filter(k=>s.jobs[k]>=2).map(k=>contracts[k].boss)
 for(let i=0;i<3;i++)g.fillText(list.slice(i*5,i*5+5).join('　'),44,490+i*42,940)
 const a=document.createElement('a');a.href=c.toDataURL();a.download='归潮-猎人战报.png';a.click()
}
let watch25=0
function frame25(dt){
 companion25();watch25+=dt
 if(watch25<.55||!started)return
 watch25=0
 if(s.flags.dog25&&!s.flags.stay25&&!s.team.some(u=>u.ride)&&walking&&floor(globalTime/550)%13===0)fx4('hop',.10)
}
function registerKills25(b){
 if(b.loss)return
 s.bestiary25??={}
 for(const m of b.enemies)if(!m.escaped)s.bestiary25[m.name]=(s.bestiary25[m.name]||0)+1
}
function townList25(){
 const names=[0,12,17,30,37,120,240,257,258,259,248,260,261].filter(n=>s.visit.includes(n))
 const device=['传真','传送器'].find(k=>itemCount(k))
 panel('到访城镇',names.map(i=>{
  const pts=lands[i].points.concat(...lands[i].gates.filter(p=>s.visit.includes(p.to)).map(p=>lands[p.to].points))
  const labels=pts.map(p=>p.name).join(' ')
  return place(i)+'　'+['修理','维修','改造','宿屋','旅馆','办事处','补给','商店'].filter(k=>labels.includes(k)).join(' · ')
 }).join('\n')||'尚未到过城镇。',[
 ...(device?[[device+' · 选择目的地',()=>warp6(device)]]:[]),['返回',atlas]],true);back25=atlas
}
function extraAmmo25(c){
 const u=fleet()[c.i],cap=seCap25(u),n=Math.max(0,cap-(u.se25??cap))
 return {u,n,cap}
}
function buySpecial25(p,c){
 const {u,n,cap}=extraAmmo25(c),qty=min(n,floor(s.g/8)),cost=8*qty
 if(qty<1)return toast('需要 8 G 才能补充一发')
 panel('S-E 独立补给',c.car+'　'+(cap-n)+' → '+(cap-n+qty)+' 发　·　'+cost+' G',[
 ['确认补给',()=>{
  if(!env.points.includes(p)||p.off||!reach6(p,false)||u!==fleet()[c.i]||s.g<cost||!stationFleet22().some(t=>t.i===c.i&&t.ready)||extraAmmo25(c).n!==n||broken(u,2))return station22(p,'车况已变，未扣款')
  s.g-=cost;u.se25=cap-n+qty;fx4('repair');commit();station22(p,'已补充 '+qty+' 发 S-E 弹药')
 }],['取消',()=>station22(p)]])
 back25=()=>station22(p)
}
function precise25(g){
 if(!['普通弹','装甲片'].includes(g.item))return g
 const u=s.team[0],diff=g.item==='普通弹'?mainCapacity25(u)-u.shells:u.maxsp-u.sp
 if(!u.owned||diff<=0||diff>=g.count)return g
 return {...g,count:diff,price:Math.ceil(g.price*diff/g.count)}
}
// A stable, terrain-filtered distribution. Changing town state never rerolls buried loot.
function scatter25(){
 const supply=['参丸','修理包','手雷','火瓶','灵丹','PAG80','钢盔','炮弹·铁弹','花扳','导弹','雷电','SOL0','拦截芯片']
 for(const area of [1,256]){
  const a=lands[area],north=area===256
  let count=0
  for(let i=0;i<1400&&count<16;i++){
   const x=north?5+(37*i)%121:73+(43*i)%160,z=north?5+(23*i)%86:155+(27*i)%89
   if(north?a.raw.solid[x+z*a.raw.w]!=='0':rock(x,z))continue
   if(a.points.concat(a.gates).some(p=>hypot(x-p.x,z-p.z)<3)||sites8.some(p=>(p.area??1)===area&&hypot(x-p.x,z-p.z)<6))continue
   const loot=supply[(count*7+(north?4:0))%(north?supply.length:10)]
   if(!goods[loot]&&!['参丸','修理包'].includes(loot))continue
   sites8.push({x,z,area,loot,key:'buried25.'+area+'.'+x+'.'+z,device:'探测仪'});count++
  }
 }
}
let nextPing25=0,signal25='',dogActor25,packScene25
function fieldLife25(ms){
 signal25=''
 if(![1,256].includes(s.area))return
 if(s.flags.探测仪&&itemCount('探测仪')){
  let d=Infinity
  for(const p of sites8)if((p.area??1)===s.area&&p.loot&&!s.flags[p.key])d=min(d,dist(p))
  if(d<8){
   signal25='金属信号　'+'▮'.repeat(4-floor(d/2))
   if(ms>=nextPing25){fx4('blip',.18);nextPing25=ms+260+d*92}
  }
 }
 if(!signal25&&s.flags.dog25&&sites8.some(p=>p.area===s.area&&!s.flags[p.key]&&sniff25(p)))signal25='炭球嗅到了埋藏物'
 const event=s.convoy25
 if(event&&event.area===s.area&&dist(event)<2.45)signal25='E　'+(event.kind?'路边救援':'过路商队')
}
function wander25(distance){
 if(![1,256].includes(s.area)||salvo24.active||!s.flags.fox_claimed)return
 s.road25=(s.road25||0)+distance
 if(s.road25<130)return
 s.road25=128
 const n=(s.miles25||0)+1
 for(const offset of [1.7,-1.7,1.1,-1.1]){
  const x=s.x+offset,z=s.z
  if(blocked(x,z)||env.gates.some(g=>hypot(g.x-x,g.z-z)<4))continue
  s.road25=0;s.miles25=n;s.convoy25={x,z,area:s.area,kind:n%2};break
 }
}
function roadside25(){
 const p=s.convoy25
 if(!p||p.area!==s.area||dist(p)>=2.45)return false
 const rescue=!!p.kind
 panel(rescue?'荒原救援车':'过路商队',rescue?'司机从工具箱里翻出一包急救物资。':'商人摊开防水布，底下只剩两个药包。',[
 [rescue?'收下修理包':'20 G 购买参丸 ×2',()=>{
  const k=rescue?'修理包':'参丸',n=rescue?1:2
  if(p!==s.convoy25||p.area!==s.area||dist(p)>=2.45)return cancel()
  if(!rescue&&s.g<20||stock6(k)+n>99)return toast('余额或背包空间不足')
  if(!rescue)s.g-=20
  give(k,n);delete s.convoy25;cancel();fx4('shop_purchase');commit('得到'+k+' ×'+n)
 }],['离开',cancel]])
 return true
}
function companion25(){
 const show=s.flags.dog25&&!s.flags.stay25&&!s.team.some(u=>u.ride)&&[0,1,256].includes(s.area)
 if(show&&!dogActor25){dogActor25=fieldEnemy13('dog',.82);dogActor25.name='炭球'}
 if(dogActor25){
  dogActor25.visible=!!show
  if(show){
   const x=s.x-.83*sin(heading)-.34*cos(heading),z=s.z-.83*cos(heading)+.34*sin(heading)
   if(dogActor25.parent!==env.scene||dist(dogActor25.position)>3){env.scene.add(dogActor25);dogActor25.position.set(s.x,alt(s.x,s.z),s.z)}
   const a=dogActor25.position
   if(!blocked(x,z)){a.x+=(x-a.x)*.17;a.z+=(z-a.z)*.17}
   if(hypot(s.x-a.x,s.z-a.z)>2){a.x=s.x;a.z=s.z}
   a.y=alt(a.x,a.z)+.016+(walking?abs(sin(globalTime*.016))*.055:0)
   dogActor25.rotation.y=heading
  }
 }
 if(packScene25)packScene25.visible=false
 const p=s.convoy25
 if(p&&s.area===p.area&&dist(p)<22){
  if(!packScene25){const u=createTeam()[1];u.loan=true;packScene25=vehicle9(u,true);packScene25.scale.setScalar(.79)}
  if(packScene25.parent!==env.scene)env.scene.add(packScene25)
  packScene25.visible=true;packScene25.position.set(p.x,alt(p.x,p.z)+.03,p.z);packScene25.rotation.y=1.68
 }
}

// Localize money when a menu changes. Leave controls, editable fields and story lines alone.
{
 const format25=new Intl.NumberFormat('en-US')
 function price25(n){
  if(n.nodeType===3){
   if(!n.data.includes('G')||n.parentElement?.closest('textarea,script,style,[contenteditable]'))return
   const text=n.data.replace(/\b(\d[\d,]*)[ \u00a0]*G(?![A-Za-z])/g,(_,v)=>format25.format(Number(v.replaceAll(',','')))+' G')
   if(text!==n.data)n.data=text
  }else if(n.nodeType===1){
   const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT)
   while(w.nextNode())price25(w.currentNode)
  }
 }
 const watchPrice25=new MutationObserver(changes=>{
  for(const c of changes)if(c.type==='characterData')price25(c.target);else for(const child of c.addedNodes)price25(child)
 })
 for(const node of [$('info'),$('opts')])watchPrice25.observe(node,{subtree:true,childList:true,characterData:true})
}

function dogGear25(){
 const f=s.flags
 const gear=[['dogFang25','犬用钨齿','追咬伤害 +6',90],['dogGuard25','护卫背甲','保护徒步领队，每击分担至多 3 点伤害',140]]
 panel('炭球 · 犬具','持有 '+s.g+' G　·　犬具专用，卸下后保留。\n'+gear.map(([id,name,desc])=>name+'　'+desc+'　'+(f[id]===1?'已装配':f[id]===2?'已卸下':'尚未制作')).join('\n'),[
 ...gear.map(([id,name,desc,cost])=>[(f[id]===1?'卸下 ':f[id]===2?'装配 ':'制作并装配 ')+name+(f[id]?'':'　'+cost+' G'),()=>{
   if(!f[id]){
    if(s.g<cost)return toast('还差 '+(cost-s.g)+' G')
    panel('制作犬具',name+'　'+desc+'\n'+s.g+' G → '+(s.g-cost)+' G',[
     ['确认制作',()=>{
      if(s.flags!==f||f[id]||!f.dog25||s.g<cost)return dogGear25()
      s.g-=cost;f[id]=1;fx4('repair',.35);commit();dogGear25()
     }],['取消',dogGear25]])
    back25=dogGear25;return
   }
   f[id]=f[id]===1?2:1;fx4('confirm',.3);commit();dogGear25()
 }]),['返回',kennel25]])
 back25=kennel25
}
function assistGuard25(u,e,b){
 if(e.to!==0||u.ride||b.j.duel||!s.flags.dog25||s.flags.stay25||s.flags.dogGuard25!==1)return
 const guard=Math.min(3,Math.floor(e.loss*.25))
 if(guard>0){e.loss-=guard;b.message+=' · 炭球掩护 '+guard}
}
function sniff25(p){
 return p.key?.startsWith('buried25.')&&s.flags.dog25&&!s.flags.stay25&&!s.team.some(u=>u.ride)&&dist(p)<3.8
}
