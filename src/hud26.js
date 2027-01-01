// One interaction model for the expedition bar, mouse, touch and keyboard.
;(()=>{
const oldBind=bind, oldUse=use, oldRefresh=refresh
const nearPanel=document.createElement('div')
nearPanel.id='contact26'
nearPanel.className='hud'
nearPanel.innerHTML='<button id="take26"></button><button id="next26" aria-label="切换附近对象"></button>'
const guidance=document.createElement('button')
guidance.id='route26';guidance.className='hud'
guidance.title='收起 / 展开当前目标'
document.body.append(nearPanel,guidance)
let pinned,previous,scene,choices=[],focusAt=-1,collapsed=false,lastSample=-Infinity,lastRoute='',waypoint,goal
function text(n,str){if(n.textContent!==str)n.textContent=str}
function roaming(){return started&&!director.active&&!door7&&!battle&&!salvo24.active&&$('modal').hidden&&$('cover').hidden}
function available(){
 const ranked=[]
 for(const p of env.points){
  if(p.to!=null||p.off)continue
  const d=dist(p)
  if(d>R.interact||!reach6(p))continue
  const facing=((p.x-s.x)*sin(heading)+(p.z-s.z)*cos(heading))/max(.05,d)
  ranked.push({p,cost:d-facing*.23-(p===previous?.14:0)})
 }
 return ranked.sort((a,b)=>a.cost-b.cost).map(a=>a.p)
}
function caption(p){
 const label=p.el?.textContent||p.name
 return label==='交谈'?'交谈':label
}
function highlight(list){
 choices=list
 if(!list.includes(pinned))pinned=null
 previous=pinned||list[0];focusAt=list.indexOf(previous)
 nearPanel.hidden=!previous
 if(!previous)return
 const count=list.length
 text($('take26'),caption(previous))
 $('next26').hidden=count<2
 if(count>1)text($('next26'),(focusAt+1)+' / '+count+'  ›')
}
function cycle(){const a=available();if(a.length>1){pinned=a[(a.indexOf(previous)+1)%a.length];highlight(a);lastSample=-Infinity}}
function use26(p){
 if(!roaming())return
 if(!p||!reach6(p))return toast("请靠近并面向目标")
 keys={};pinned=null;return interact(p)
}
use=function(){
 if(!roaming())return
 const a=available()
 if(pinned&&a.includes(pinned))return use26(pinned)
 if(a.length>1)return oldUse()
 return a.length?use26(a[0]):oldUse()
}
function target(){
 const q=current()||goal16()
 if(!q||!lands[q.map]){goal='';waypoint=null;return}
 const sig=[s.area,q.map,q.point,q.title].join('|')
 if(sig===lastRoute)return
 lastRoute=sig
 const local=q.map===s.area
 waypoint=local?env.points.find(p=>p.id===q.point):Journey.regionGraph(lands,s.area,q.map)?.[0]
 goal=q.title+(local?'': ' · '+(waypoint?.name||place(q.map)))
}
function track(){
 target()
 guidance.hidden=!goal
 if(!goal)return
 const q=waypoint
 let dir=''
 if(q&&!q.off){
  const n=round(Math.atan2(q.x-s.x,s.z-q.z)*4/Math.PI)
  dir=dist(q)<.8?'◎':'↑↗→↘↓↙←↖'[(n+8)%8]
 }
 text(guidance,collapsed?'◇ 目标':dir+'  '+goal)
 guidance.setAttribute('aria-expanded',String(!collapsed))
}
refresh=function(){lastSample=-Infinity;lastRoute='';return oldRefresh()}
labels=function(){
 if(!roaming()){nearPanel.hidden=guidance.hidden=true;return}
 if(scene!==env){scene=env;lastRoute='';pinned=previous=null;lastSample=-Infinity}
 if(globalTime-lastSample<48)return
 lastSample=globalTime
 highlight(available());track()
 const doors=env.points.filter(p=>p.to!=null&&!p.off&&dist(p)<(env.field?4.2:2.35)).sort((a,b)=>dist(a)-dist(b))
 const nearestDoor=previous?null:doors[0]
 for(const p of env.points){
  const el=p.el
  if(!el)continue
  const near=choices.includes(p),active=near&&p===previous
  const gate=p===nearestDoor
  const landmark=!p.off&&p===waypoint&&dist(p)<(env.field?7:4)
  if(!gate&&!near&&!landmark){el.hidden=true;continue}
  const v=new V(p.lx,alt(p.lx,p.lz)+p.h,p.lz).project(cam)
  const x=round((1+v.x)*innerWidth/2),y=round((1-v.y)*innerHeight/2)
  el.hidden=abs(v.x)>.975||v.z>1||y<44||y>innerHeight-61||x<160&&y<90||x>innerWidth-129&&y<147
  if(el.hidden)continue
  if(gate)text(el,p.name.replace(/\s*·\s*步行$/,''))
  const mode=active?'focus26' :near?'alt26':landmark?'goal26':'gate26'
  if(el.className!==mode)el.className=mode
  el.style.left=clamp(x,gate?88:22,innerWidth-(gate?88:22))+'px';el.style.top=y+'px'
  el.onclick=near?()=>use26(p):null
  el.setAttribute('aria-label',p.name)
 }
}
const commands=[
 ['use','e','互动',()=>use()],['car','v','乘降',()=>mount()],['atlasBtn','m','地图',()=>atlas()],
 ['bag','i','整备',()=>bag()],['seats21','j','编队',()=>seats6()],['help','o','设置',()=>settings6()],
 ['quickSave21','f6','保存',()=>quickSave21()]
]
bind=function(){
 oldBind()
 for(const [id,k,title,act] of commands){
  const b=$(id)
  b.innerHTML='<kbd>'+k.toUpperCase()+'</kbd>'+title
  b.setAttribute('aria-keyshortcuts',k.toUpperCase())
  b.onclick=()=>{if(roaming()){b.blur();act()}}
 }
 $('take26').onclick=()=>use26(previous)
 $('next26').onclick=cycle
 guidance.onclick=()=>{collapsed=!collapsed;guidance.blur();track()}
 const original=window.onkeydown
 window.onkeydown=e=>{
  const key=e.key.toLowerCase()
  if(roaming()&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
   const cmd=commands.find(c=>c[1]===key)
   if(cmd||key==='tab'&&choices.length>1){
    e.preventDefault();if(!e.repeat)(cmd?cmd[3]():cycle());return
   }
  }
  return original(e)
 }
 $('x').setAttribute('aria-label','返回')
 $('modal').setAttribute('role','dialog');$('modal').setAttribute('aria-modal','true')
 $('modal').setAttribute('aria-labelledby','head')
 const c=$('cover').querySelector('main')
 c.querySelector(':scope>small').textContent='WASTELAND   /   26   灯火'
 c.querySelector('p').innerHTML='拉多镇，清晨。修车厂的卷闸门刚刚升起。'
 $('cover').insertAdjacentHTML('beforeend','<div id="rig26"></div><div id="serial26">LADO　/　01　　<span>按 N 切换声音</span></div>')
 const keyrow=document.createElement('div')
 keyrow.id='keyrow26'
 keyrow.innerHTML='<kbd>↑ ↓</kbd>选择　<kbd>Enter</kbd>确认　<kbd>Esc</kbd>返回'
 $('modal').firstElementChild.append(keyrow)
}
const guide=guide21
guide21=()=>guide().replace('M 查看地图。','M 查看地图，O 设置。附近有多个人物时，Tab 切换后按 E，或直接点亮起的标记。右上角箭头指向下一出口或本地目标。')
})()
// Carry the sky, industrial silhouette and edge paint across the bridge cut.
;(()=>{
 const prepare=setupArena9
 let cached,road
 function canyon(){
  if(cached)return cached
  const c=canvas(1536,864),g=c.getContext('2d')
  if(!view9.sky.image?.width)return view9.sky
  g.filter='saturate(0.48) contrast(0.72) blur(2px)'
  g.drawImage(view9.sky.image,0,0,c.width,c.height)
  g.filter='none'
  let fog=g.createLinearGradient(0,0,0,700)
  fog.addColorStop(0,'#8a868860');fog.addColorStop(.36,'#f4bd7aaa');fog.addColorStop(.6,'#dab587bb');fog.addColorStop(1,'#3e5556ee')
  g.fillStyle=fog;g.fillRect(0,0,1536,864)
  for(const x of [75,1370]){
   g.save();g.translate(x,298);g.strokeStyle='#3d383572';g.lineWidth=4
   g.beginPath()
   for(const side of [-1,1]){
    g.moveTo(side*35,114);g.lineTo(0,-164)
    for(let j=0;j<7;j++){
     g.moveTo(side*(j+1)*4,-145+36*j);g.lineTo(-side*(j+2)*4,-109+36*j)
    }
   }
   for(const z of [-129,-98]){
    g.moveTo(-57,z);g.lineTo(57,z);g.lineTo(0,z-19);g.closePath()
    for(const dir of [-1,1]){
     g.moveTo(57*dir,z);g.quadraticCurveTo(240*dir,z+85,590*dir,z+77)
    }
   }
   g.stroke();g.restore()
  }
  return cached=ctex(c)
 }
 setupArena9=function(b){
  const fresh=view9.b!==b
  prepare(b)
  if(!fresh)return
  if(road)road.visible=false
  if(!b.j.battery)return
  stage.background=canyon()
  if(!road){
   road=mill9('bridge-lane26',p=>{
    for(const side of [-1,1]){
     for(let i=0;i<14;i++){
      const z=-7+i*1.22
      p(brass9,.072,.009,.76,side*6.5,-.018,z)
      p(dark9,.09,.01,1.19,side*6.69,-.019,z)
      if(i%3===2)for(let j=0;j<4;j++)p(i%2?brass9:steel9,.45,.012,.09,side*(6.15-.52*j),-.014,z)
     }
    }
   })
   stage.add(road)
  }
  road.visible=true
 }
})()
