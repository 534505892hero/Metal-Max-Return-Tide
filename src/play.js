let s=createRun(),started=false
const townPoints=[['garage','老爹修车厂',8,11,8.48,9.61,2.47],['office','猎人办事处',3,7,2.65,6.28,1.78],['bar','酒馆',7,5,6.65,4.28,1.94],['inn','宿屋',13,3,12.65,2.26,1.85],['shop','装备屋',16,3,16.35,2.26,1.86],['clinic','民房',19,3,19.35,2.26,1.8],['house','记录处',4,10,3.65,9.28,1.98],['side','侧门',10,10,10,10,.86],['out','出镇',12.15,14,11.04,14,.04]]
const fieldPoints=[['back','拉多镇',91,231,91,231,2.12],...R.jobs.map(j=>[j.id,j.label,j.x,j.z,j.x,j.z,1.32])]
for(let list of [townPoints,fieldPoints])lands.push({points:list.map(([id,name,x,z,lx,lz,h])=>({id,name,x,z,lx,lz,h}))})
const alt=(x,z)=>s.area===1?landY(x,z):0,dist=p=>hypot(p.x-s.x,p.z-s.z)
let moveLog=[],hitches=[],env,keys={},heading=0,zoom=1,timer,focus=new V,frames=[],switches=[],startTime=performance.now(),last=0,saveTime=0,hudTime=0,dirty=false,walking=false,ready=false,globalTime=0,fps=[]
function toast(t){$('toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2350)}
function cancel(){back25=null;delete $("modal").dataset.award;document.body.classList.remove('manual5','trading7','picker9','detail9');keys={};$('modal').hidden=true}
function btn(t,f,h=false){let b=document.createElement('button');b.textContent=t;b.onclick=()=>{b.blur();fx4('4f',.37);f()};if(h)b.className='hot';return b}
function panel(title,txt,opts=[],wide=false){
 cancel();$('modal').hidden=false;let box=$('modal').firstElementChild;box.id=wide?'wide':'';box.scrollTop=0
 $('head').textContent=title;$('tag').textContent=indoor()?env.name+(district15[s.area]?.out?'　/　户外':'　/　室内'):s.area?'沿海荒野　/　FIELD':'拉多镇　/　LADO';$('info').innerHTML='<p>'+txt+'</p>'
 $('opts').replaceChildren(...opts.map(([t,f],i)=>btn(t,f,!i)))
 if(opts.length)$('opts').firstElementChild.focus({preventScroll:true})
}
function idPoint(k){return edition22&&env===lands[s.area]?edition22.point(s.area,k):env.points.find(p=>p.id===k)}
function place(n){return n===0?'拉多镇':n===1?'沿海荒野':lands[n].name}
function refresh(){
 syncCast()
 syncWarrants24()
 if(env.crate){
  const cache=idPoint('cache');env.crate.visible=!!cache
  if(cache)openBox5(cache,!!s.flags['cache'+s.area])
 }
 $('stats').innerHTML='<div class="money"><b>◈ '+s.g.toLocaleString('en-US')+' G</b>乘降 · V / J</div>'
 s.team.forEach((u,i)=>{if(!u.joined)return
  let el=btn('',()=>mount(i))
  el.innerHTML=avatar(i)+'<div>'+ (i+1)+'　'+u.name+'<span>'+roles[i]+' · '+(!u.hp?'倒下':typeof driver25==='function'&&driver25(s.team,i)!==i?'同乘 '+s.team[driver25(s.team,i)]?.car:s.tow?.car===i?'被牵引':disabled(u)?'停驶 · 需牵引':u.ride?u.car:'徒步')+'</span></div><em>HP '+u.hp+'<span>'+(u.owned?(u.ride?'SP '+u.sp+' / '+u.maxsp:u.park?'停车 · '+(u.park.area===s.area?dist(u.park).toFixed(1)+' 格':place(u.park.area)):'车库'):'Lv '+u.lv)+'</span></em>'
  $('stats').append(el)
 })
 for(const p of env.points)p.el.textContent=p.id==='cache'&&s.flags['cache'+s.area]?'已开启':p.name
 dirty=true
}
function commit(msg){refresh();if(msg)toast(msg)}
function enter(area,x,z){
 const transferred=area!==s.area
 stopSalvo24()
 let t=performance.now()
 transitions6++;if(area!==s.area)talks6.clear();cancel();if(area===1)delete s.flags.sister_greeted;if(s.area!==area)delete s.cave;s.area=area;s.x=x;s.z=z;zoom=1;env=lands[area];if(env.district15)env.travel15=0;if(!s.visit.includes(area))s.visit.push(area);if(env.extended)areaDetail(area)
 $('title').textContent=place(area);$('area').textContent=area>=240?'北境　/　FRONTIER':area>=230?'海岸　/　TIDE':isMine()?'矿区　/　MINE':indoor()?'区域　/　LOCAL':area?'02　/　WILDLANDS':'01　/　LADO'
 $('labels').replaceChildren(...env.points.map(p=>{p.el=btn(p.name,()=>{});p.el.tabIndex=-1;return p.el}))
 heading=area===1||area===137||area===0?0:area===3&&x===2&&z===3?PI/2:PI;gl.shadowMap.needsUpdate=false
 if(!env.radar)snapshotMap(env);syncCast();settle6(transferred);x=s.x;z=s.z;morning6();gateLock=env.gates.find(p=>inGate(p,x,z,.16))||null
 assemble();refresh();follow(1);moveArt(.016,false)
 if(!director.active)arrived=performance.now();if(ready)requestAnimationFrame(()=>requestAnimationFrame(()=>switches.push(performance.now()-t)))
}
function blocked(x,z,skip){
 if(s.area===1&&typeof shoreWall25==="function"&&shoreWall25(x,z))return true
 if(env.rental18&&!env.rental18.off&&skip!==env.rental18&&abs(x-15.5)<1.24&&z>11.33&&z<13.36)return true
 if(env.district15&&wall15(x,z,skip))return true
 if(occupy6(x,z,skip))return true
 if(sealTest(x,z)||propSolid5(x,z)||barrier5(x,z))return true
 if(sealedRoad21(x,z))return true
 if(indoor())return indoorSolid(x,z)
 if(s.area)return x<67||x>243||z<149||z>249||rock(x,z)
 return x<.5||x>23||z<.5||z>14||MAP.solid[round(x)+24*round(z)]!=='0'||env.obstacles.some(o=>abs(x-o.x)<o.w+.06&&abs(z-o.z)<o.h+.041)
}
function move(dt){
 const x=Number(!!(keys.d||keys.arrowright))-Number(!!(keys.a||keys.arrowleft)),z=Number(!!(keys.s||keys.arrowdown))-Number(!!(keys.w||keys.arrowup))
 walking=false
 if(door7||director.active||!x&&!z)return
 heading=Math.atan2(x,z)
 let step=dt*(s.team.find(m=>m.joined&&m.hp)?.ride?R.drive:R.walk)
 // Substep to prevent skipping a threshold when frames are late.
 while(step>.0001){
  let d=min(.075,step);step-=d
  const moved=Journey.step(s,x,z,d,parkingEscape?escapeStep:blocked)
  if(parkingEscape&&!blocked(s.x,s.z))parkingEscape=null
  if(!moved){if(passHint21(x,z))break;if(barrier5(s.x+x*.14,s.z+z*.14))toast('止车桩 · 请先下车，按 1 / 2 / 3 分别乘降');break}
  walking=dirty=true;recordStep(moved);wander25(moved);if(s.flags.hour===7&&(s.sunSteps=(s.sunSteps||0)+moved)>72){s.flags.hour=9;morning6()}
  if(salvo24.active){if(checkLine25())return;continue}
  if(crossPortal()||travel16(moved)||env.district15&&step15(moved)||fieldEvent()||mineStep8()||encounter(moved))return
 }
}
function use(){if(salvo24.active||door7||director.active)return
 let p=env.points.filter(q=>reach6(q)).sort((a,b)=>dist(a)-dist(b))[0]
 if(!p||dist(p)>R.interact)return site8()?scanUse8():roadside25()
 return choosePoint(p)
}
function mapDraw(c,full){
 let m=env.radar,w=c.width,h=c.height,g=c.getContext('2d'),X=full?m.x:s.x,Z=full?m.z:s.z,k=full?min(w/m.w,h/m.h):w/(env.field?18:indoor()?12:17)
 g.fillStyle='#18272a';g.fillRect(0,0,w,h);g.save();g.translate(w/2,h/2);g.scale(k,k);g.translate(-X,-Z)
 g.drawImage(m.c,m.x-m.w/2,m.z-m.h/2,m.w,m.h)
 for(let u of fleet())if(env===lands[s.area]&&u.park?.area===s.area){const r=max(.24,6/k);g.fillStyle='#ffb973';g.fillRect(u.park.x-r,u.park.z-r,2*r,2*r)}
 if(env===lands[s.area])radar8(g,full,k)
 g.restore()
 let used=[]
 for(let p of env.points){
  if(p.off||p.event&&dist(p)>3.5)continue
  let x=w/2+(p.x-X)*k,z=h/2+(p.z-Z)*k
  g.fillStyle='#9aeee0';g.strokeStyle='#202924';g.lineWidth=3;g.beginPath();g.arc(x,z,full?9:7,0,7);g.fill();g.stroke()
  if(p.huntKey13&&s.flags['read25'+p.huntKey13]&&dist(p)<3.5){g.strokeStyle='#ff7951';g.beginPath();g.arc(x,z,12,0,7);g.stroke()}
  if(full&&(!p.event||dist(p)<2.5)){g.font='bold 22px system-ui';g.fillStyle='#fff3d7';g.lineWidth=5;g.textAlign='center'
   let y=z-18;while(used.some(([a,b])=>abs(a-x)<132&&abs(b-y)<27))y-=31
   y=clamp(y,24,h-9);x=clamp(x,93,w-93);let text=p.name;g.strokeText(text,x,y);g.fillText(text,x,y);used.push([x,y])}
 }
 if(env!==lands[s.area])return {X,Z,k}
 g.save();g.translate((s.x-X)*k+w/2,(s.z-Z)*k+h/2);g.rotate(-heading);g.fillStyle='white';g.strokeStyle='#15232a';g.lineWidth=4;g.beginPath();g.moveTo(0,16);g.lineTo(-12,-11);g.lineTo(0,-6);g.lineTo(12,-11);g.closePath();g.stroke();g.fill();g.restore()
 if(!full){g.font='bold 22px system-ui';g.fillStyle='#fff';g.textAlign='center';g.fillText('N',w/2,27)}
 return {X,Z,k}
}
function atlas(){
 panel(place(s.area),'白色箭头　领队　 ·　 青点　地标　 ·　 琥珀方块　停放车辆　 ·　 红圈　附近已知目标',[...(s.flags.survey16?[['北陆测绘图',atlasNorth16]]:[]),['到访城镇',townList25],['猎人电台',radio25],['关闭',cancel]],true)
 let c=canvas(1080,s.area===1||s.area===256?685:s.area?800:670);c.id='atlas';$('info').prepend(c);mapDraw(c,true)
}
function follow(k){
 let y=alt(s.x,s.z)
 if(indoor()){
  for(let o of env.blockers)if(o.o.name!=="player_tank")o.o.visible=!(o.z>=s.z&&o.z<s.z+o.h+1.6&&abs(o.x-s.x)<o.r+.26)
  focus.lerp(new V(s.x,.44,s.z-.75),k)
  let d=zoom*(s.area===256?1.55:1)*max(1,.7/cam.aspect);cam.position.copy(focus).add(new V(0,11.8*d,8.35*d));cam.lookAt(focus);cam.updateMatrixWorld();return
 }
 focus.lerp(new V(s.x,y+(s.area?1.83:MAP.camera.look_height),s.z),k)
 let b=(s.area?30:MAP.camera.village_pitch)*PI/180,d=(s.area?20.9:MAP.camera.village_dist)*zoom*max(1,.74/cam.aspect)
 cam.position.copy(focus).add(new V(0,d*sin(b),d*cos(b)));cam.lookAt(focus);cam.updateMatrixWorld()
 for(let o of env.blockers){
  let z=o.z-s.z;o.o.visible=!(z>-.18&&z<o.r+o.h*1.16&&abs(o.x-s.x)<o.r+.12)
 }
 for(let o of env.obstacles){let z=o.z-s.z;o.o.visible=!(z>0&&z<o.h+2.5&&abs(o.x-s.x)<o.w+.25)}
}
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();gl.setPixelRatio(min(devicePixelRatio,prefs6.pixels,1900/innerWidth));gl.setSize(innerWidth,innerHeight,false)}
function labels(){
 let used=[]
 for(let p of env.points){
  let b=p.el,v=new V(p.lx,alt(p.lx,p.lz)+p.h,p.lz).project(cam),x=round((1+v.x)*innerWidth/2),y=round((1-v.y)*innerHeight/2)
  b.hidden=/^(交谈|悬赏接待|沿线补给站)$/.test(p.name)&&dist(p)>1.7||!!p.off||!!p.event&&dist(p)>3.4||abs(v.x)>.96||y<36||y>innerHeight-65||x<232&&y<190||x>innerWidth-180&&y<196||!s.area&&dist(p)>5.6||env.obstacles.some(o=>o.k===p.id&&!o.o.visible)
  if(!b.hidden){
   while(y>=36&&used.some(q=>abs(q.x-x)<107&&abs(q.y-y)<29))y-=31;if(y<36){b.hidden=true;continue}
   used.push({x,y});b.style.left=x+'px';b.style.top=y+'px'
  }
 }
}
function resetZoom(z){zoom=clamp(zoom+z,.42,1.35)}
function help(){panel('指南',guide21(),[['返回',cancel]],true)}
function bind(){
 acoustics.bind()
 $('combatSave21').onclick=quickSave21
 let f={t:towMenu,1:()=>mount(0),2:()=>mount(1),3:()=>mount(2),j:seats6,v:()=>mount(),m:atlas,e:use,i:bag,'?':help,h:()=>document.body.classList.toggle('cinema'),f:()=>$('meter').hidden=!$('meter').hidden,'-':()=>resetZoom(.12),'=':()=>resetZoom(-.12)}
 onkeydown=e=>{
  let k=e.key.toLowerCase();if(e.ctrlKey||e.metaKey||e.altKey)return
  if(!$('cover').hidden)return
  if(started&&k==='f6'&&!e.repeat){e.preventDefault();quickSave21();return}
  if(salvo24.active&&/^(w|a|s|d|arrowup|arrowdown|arrowleft|arrowright)$/.test(k)){e.preventDefault();keys[k]=true;return}
  if(door7||salvo24.active){e.preventDefault();return}
  if(director.active){e.preventDefault();if(!e.repeat)sceneKey(k);return}
  if(battle){e.preventDefault();return battleKey(k,e)}
  if(!$('modal').hidden&&control25(e,k))return
  if(e.target?.type==="range")return
  if(k==='escape'&&document.body.classList.contains('picker9')){e.preventDefault();$('opts').lastElementChild.click();return}
  if(!$('modal').hidden&&menuKeys24(e,k))return
  if(!$('modal').hidden&&manualKey5(e,k))return
  if(k==='escape'||k==='m'&&!$('modal').hidden&&$('atlas'))return cancel()
  if(!$('modal').hidden){if(!e.repeat&&k==='enter'&&document.activeElement.tagName!=='BUTTON')$('opts').firstElementChild?.click();return}
  if(!started||e.repeat)return
  if(k===' '||k==='enter'){e.preventDefault();use()}else if(f[k])f[k]();else keys[k]=true
 }
 onkeyup=e=>delete keys[e.key.toLowerCase()];onblur=()=>{keys={}};onresize=()=>{resize();if(battle){fitBattle();drawCombat()}}
 $('seats21').onclick=seats6;$('quickSave21').onclick=quickSave21;$('car').onclick=()=>mount();$('map').onclick=$('atlasBtn').onclick=atlas;$('help').onclick=help;$('bag').onclick=bag;$('use').onclick=use;$('x').onclick=()=>back25?back25():cancel()
 $('modal').onclick=e=>{if(e.target===$('modal'))cancel()}
 $('view').onwheel=e=>{if(!battle)resetZoom(Math.sign(e.deltaY)*.085)}
 Array.from($('gridpad').children).forEach((el,i)=>{
  let k='wasd'[i]
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);keys[k]=true}
  el.onlostpointercapture=()=>delete keys[k]
 })
}
function tick(ms){
 if(last&&ms-last<1000/prefs6.rate-1.25){requestAnimationFrame(tick);return}
 let gap=last?ms-last:16,dt=min(.05,gap*.001);last=ms;globalTime=ms;acoustics.update(ms)
 if(walking&&document.visibilityState==='visible'){if(moveLog.length<12000)moveLog.push(gap);if(gap>50)hitches.push([ms,gap,s.area,s.x,s.z]);frames.push(gap);if(frames.length>7200)frames.splice(0,1200)}
 fps.push(gap);if(fps.length>50)fps.shift()
 if(!started&&$('modal').hidden&&$('cover').hidden)titleScreen()
 if(pendingSave21&&canSave21())quickSave21()
 if(started&&!document.hidden)s.seconds25=(s.seconds25||0)+dt
 $('queue25').hidden=!pendingSave21
 if(battle){walking=false;renderBattle(dt*speed25()*(typeof tempo25==="function"?tempo25(battle):1),ms);requestAnimationFrame(tick);return}
 if(director.active){stageTick(dt);requestAnimationFrame(tick);return}
 if(door7){door7(dt);gl.render(env.scene,cam);requestAnimationFrame(tick);return}
 if(started&&$("modal").hidden&&meetCliff()){requestAnimationFrame(tick);return}
 frame25(dt);if(env.rotors)for(let rotor of env.rotors)rotor.rotation.x=ms*.001
 if(env.core)env.core.rotation.y=ms*.00045
 showGrowth7();if(started&&$('modal').hidden)move(dt);else walking=false
 if(battle){renderBattle(dt,ms);requestAnimationFrame(tick);return}
 if(started&&$('modal').hidden&&!director.active)stroll(dt);follow(1-Math.exp(-dt*12));moveArt(dt,walking);trailFrame9(dt);fieldFrame24(dt);if(battle){renderBattle(dt,ms);requestAnimationFrame(tick);return}labels()
 if(ms-hudTime>110){
  hudTime=ms;fieldLife25(ms);mapDraw($('radar'),false);$('coord').textContent=round(s.x)+' , '+round(s.z)
  for(let g of env.gates)if(dist(g)<(s.area===1?7.2:3.4))areaDetail(g.to)
  // Routine navigation is silent. Keep persistent status only for an active tow or detector.
  const status=s.tow?'牵引 '+fleet()[s.tow.car].car:hint8()||signal25
  if($('hint').textContent!==status)$('hint').textContent=status
  if(!$('meter').hidden)$('meter').textContent=round(1000*fps.length/fps.reduce((t,x)=>t+x,0))+' FPS  ·  '+gl.info.render.calls+' calls'
 }

 gl.render(env.scene,cam);requestAnimationFrame(tick)
}
async function init(){
 acoustics.prepare()
 resize();await assets();$('loadingText').textContent='准备镇内街道与野外地形…'
 await new Promise(r=>requestAnimationFrame(r));buildTown(lands[0]);buildField(lands[1]);buildSpans(lands[1]);await buildRooms();buildCaves();await buildRegions()
 for(let [key,c] of Object.entries(contracts))if(c.map>1&&c.map<240&&(c.map<137||c.map>143)){
  const a=lands[c.map],p=a.points.find(p=>p.id==='cache');p.id='hunt';p.name=c.name
  if([148,150,152].includes(c.map)){
   const h=a.points.find(p=>p.id==='hub');h.id='cache';h.name='遗留物资';a.crate.position.set(h.x,.22,h.z)
  }
 }
 mountHunts13();await attachCast();linkGates();setup6();setupShops7();install5();await wolfSetup5();await bindWolf13(lands[8].points.find(p=>p.id==='8_3'));await warmRegions();frontier15();world16();if(typeof discovery16==="function")discovery16();if(typeof quest16==="function")quest16();if(typeof heights17==="function")heights17();if(typeof traversal17==="function")traversal17();rentalSite18();installFacilities22();installMeki22();installLandings23();installField24();installShops22();registerEdition22();await bindWolf13(lands[247].points.find(p=>p.id==="wolf15"));Journey.validate(lands,BOOK,0);await makeParty();litters6();prepareBattle();prepareCable();prepareLocals();prepareRescue();combatSetup9();outfit9();tracks9()
 $('loadingText').textContent='准备光照与材质…'
 for(let a of lands.filter(Boolean)){
  if(a.raw?.solid&&ART.meta[a.room]?.[0].length===0&&!a.authored22)industrialShell25(a)
  if(!a.radar&&!a.extended&&!a.district15)snapshotMap(a)
  if(a.extended||a.district15)continue
  a.scene.add(anim.hero,anim.car,anim.pointer,anim.shadow);cam.position.set(a.field?91:11,13,a.field?245:19);cam.lookAt(a.field?91:11,0,a.field?230:7)
  // Prepare every material and geometry at the loading screen, including out-of-view stores.
  const list=[]
  a.scene.traverse(o=>{if(o.isMesh){list.push([o,o.frustumCulled]);o.frustumCulled=false}})
  await gl.compileAsync(a.scene,cam);gl.shadowMap.needsUpdate=true;gl.render(a.scene,cam)
  for(let [o,c] of list)o.frustumCulled=c
  await new Promise(r=>requestAnimationFrame(r))
 }
 warmBattle();stowEffects();faces21()
 enter(s.area,s.x,s.z)
 for(let i=0;i<4;i++){
  await new Promise(r=>requestAnimationFrame(r));moveArt(.016,i<2);gl.render(env.scene,cam)
 }
 bind();bind6();start25()
 $('loading').hidden=true;ready=true;titleScreen();requestAnimationFrame(tick)
}
init().catch(e=>{$('loadingText').textContent=e.message;console.error(e);throw e})
