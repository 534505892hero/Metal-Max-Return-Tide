const lensSet=['光镜','宝石镜','太阳镜','眼镜']
function lensPower(order=[]){
 return order.join('/')==='光镜/眼镜/宝石镜/太阳镜'?500:order.at(-1)==='宝石镜'?300:380
}
function buildLaser(order){
 s.flags.laser_order=order.slice()
 if(!s.flags.laser){
  s.flags.laser=true;give('激光炮')
  if(s.items)for(const k of lensSet)delete s.items[k]
 }
}
async function lensBench(){
 const who='眼镜博士',old=s.flags.laser_order
 if(old){
  if(await say(who,line('10:58')+'\n'+old.join(' → ')+'　攻击 '+lensPower(old),['重新排','就这样']))return speak(who,'10:56')
 }else{
  await speak(who,'10:4B',{},false)
  if(s.lenses<4){await speak(who,'10:4D',{},false);return say(who,'手里有 '+s.lenses+' 枚镜片，还差 '+(4-s.lenses)+' 枚。')}
  if(await say(who,line('10:4E'),['交给他','再想想']))return speak(who,'10:4F')
  await speak(who,'10:51',{},false)
 }
 let left=lensSet.slice(),order=[]
 while(left.length){
  let i=await say(who,order.join(' → ')||line('F0:1D'),[...left,'取消'])
  if(i===left.length)return speak(who,old?'10:56':'10:4F')
  order.push(left.splice(i,1)[0])
 }
 buildLaser(order)
 await flash();const power=lensPower(order)
 await speak(who,({500:'F0:1E',380:'F0:1F',300:'F0:20'})[power],{},false)
 await say(who,(old?'重新调整完毕':'得到了【激光炮】！在 I 菜单选择队员装配。')+'\n'+order.join(' → ')+'　攻击 '+power)
 await speak(who,'10:56',{},false)
}
async function bidPrice(){
 let price=50000,unit=10000
 for(;;){
  const a=await say('卖车人',line('0B:9F')+'\n出价 '+price+' G　·　持有 '+s.g+' G',['出价','＋'+unit,'－'+unit,'更换位数','离开'],'0B:9F')
  if(a===4)return 0
  if(!a)return price
  if(a===3)unit=unit===1?10000:unit/10
  else price=clamp(price+(a===1?unit:-unit),0,999999)
 }
}
function arcadeScreen(){
 const wrap=document.createElement('div'),c=document.createElement('canvas')
 wrap.style.cssText='position:absolute;inset:0;display:grid;place-items:center;background:#041117ce;pointer-events:none'
 c.width=820;c.height=410;c.style.cssText='width:min(91vw,114vh,820px);box-shadow:0 0 0 3px #dfba72,0 16px 60px #000;border-radius:10px'
 wrap.append(c);$('stageUI').append(wrap);cut.clean.push(()=>wrap.remove())
 return [c.getContext('2d'),wrap]
}
async function frogRace(){
 const names=['路易','凯撒','沙皇','拿破仑'],colors=['#89b7ff','#93ea68','#ff7c60','#ffd84c']
 const form=choose([[1,2,3,4],[2,2,3,4],[1,3,3,5],[2,3,3,4],[1,2,4,5]]).slice()
 for(let i=3;i>0;i--){let j=floor(Math.random()*(i+1));[form[i],form[j]]=[form[j],form[i]]}
 const p=form.map(i=>[0,1,1.5,2.1,2.9,4][i]),total=p.reduce((a,b)=>a+b),odds=p.map(v=>floor(9*total/v)/10)
 const pick=await say('青蛙赛跑','请选择参赛选手。状态越好，获胜机会越大。',names.map((n,i)=>n+'　'+'★'.repeat(form[i])+' ×'+odds[i]).concat('离开'))
 if(pick===4)return
 const bets=[10,50,100,500,1000],bet=bets[await say('售票员',names[pick]+'　持有 '+s.g+' G',bets.map(v=>v+' G').concat('取消'))]
 if(!bet)return
 if(bet>s.g)return speak('售票员','06:29')
 s.g-=bet
 let roll=Math.random()*total,winner=p.findIndex(v=>(roll-=v)<0)
 const best=6.6+Math.random()*1.2,legs=p.map((v,i)=>({end:best+(i===winner?0:.16+Math.random()*1.54),hops:10+floor(Math.random()*5)}))
 const [g,wrap]=arcadeScreen()
 await tween(best+.55,f=>{
  g.fillStyle='#102d32';g.fillRect(0,0,820,410)
  g.font='bold 22px system-ui';g.fillStyle='#fae4ae';g.fillText('青蛙赛跑　/　'+names[pick]+'　'+bet+' G',22,37)
  for(let [i,l] of legs.entries()){
   const progress=min(1,f*(best+.55)/l.end),pos=progress*l.hops,u=pos%1,y=100+i*82
   const x=155+(floor(pos)+smooth(u))*593/l.hops
   g.fillStyle=i===pick?'#235856':'#1b4248';g.fillRect(10,y-40,800,76)
   g.fillStyle=colors[i];g.fillText(names[i],26,y+5);g.fillRect(746,y-40,3,76)
   g.save();g.translate(x,y-26*sin(PI*u))
   for(let [dx,dy,r] of [[-16,7,8],[3,1,15],[14,-10,8],[-1,-13,7]]){g.beginPath();g.arc(dx,dy,r,0,2*PI);g.fill()}
   g.fillStyle='#112421';g.fillRect(13,-13,5,6);g.fillRect(0,-16,4,5);g.restore()
  }
 })
 wrap.remove()
 let prize=pick===winner?floor(bet*odds[pick]):0;s.g+=prize
 await say('终点',names[winner]+' 胜出！'+(prize?'获得 '+prize+' G。':'下次再来吧。'))
}
