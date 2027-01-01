const plates9=new Map()
function icon9(k){
 if(Object.hasOwn(parts11,k))return '<img class="art9" alt="" src="'+parts11[k]+'">' 
 if(plates9.has(k))return plates9.get(k)
 const v=goods[k]||{},q=profile9(k),n=q.id,a='#'+q.paint.toString(16).padStart(6,'0'),lit='#'+q.tint.toString(16).padStart(6,'0')
 const path=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>',rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="1" fill="'+c+'"/>'
 const ink='#142027',metal='#b6c5bf',gold='#ffb551'
 let art=''
 if(k==='empty')art=path('M32 11h6v10h10v6H38v10h-6V27H22v-6h10Z','#576571')
 else if(v.type==='gear'||v.type==='tank'&&v.slot<3){
  const end=52+n%12
  art=rect(20,19,end-21,7,metal)+rect(4,18,16,10,a)+path('M14 16h19l6 6-2 7H26l-4 9h-8l3-10-4-1Z',a)
  for(let i=0;i<q.bores;i++)art+=rect(39,18+5*i,end-33,5,i%2?ink:metal)+rect(end+2,18+5*i,4,5,lit)
  art+=rect(21,10,12,5,metal)+rect(23,15,5,3,ink)+rect(19,19,11,3,lit)
  if(q.kind==='blade')art=path(k==='战斧'?'M26 18L43 4 56 7 63 24 50 32 40 21Z':'M15 22L64 14 56 23 16 29Z',metal)+rect(6,22,21,6,a)+rect(19,16,4,19,gold)
  if(q.kind==='bow')art+=path('M42 3L54 23 42 44 46 23Z',gold)
  if(q.kind==='rocket')art+=path('M34 18H57L66 24 57 29H34Z',a)
  if(q.kind==='fire')art+=rect(29,29,13,9,'#e9662b')
  if(q.kind==='arc'||q.kind==='beam')for(let i=0;i<4;i++)art+=rect(34+5*i,15,3,14,lit)
  if(v.slot===0)art+=rect(12,24,24,10,a)+rect(9,34,31,4,metal)
  art='<g transform="rotate(-18 36 24)">'+art+'</g>'
 }else if(v.type==='armor'){
  const d=({头部:'M14 27Q13 4 34 4Q56 3 56 25L51 41H38L34 32H18Z',身体:'M17 7L26 4Q34 17 43 4L54 7 63 19 51 24 48 42H21L18 24 8 18Z',手部:'M17 19V8L24 6 25 19 28 3H34L35 17 40 4 46 6 45 20 51 9 56 14 50 35 43 43 24 41 12 26 11 19Z',脚部:'M16 5H39L41 24 58 30 61 40H12L14 30Z'})[v.slot]||'M20 5L34 10 49 5 55 26 46 40H23L14 25Z'
  art=path(d,a)+rect(21,20,29,7,ink)+rect(23,20,22,3,lit)+rect(26,31,14,4,metal)
 }else if(v.slot===3){
  art=rect(14,5,42,38,'#396062')+rect(23,11,24,24,ink)+rect(28,16,14,14,a)
  for(let i=0;i<6;i++)for(let x of [10,50])art+=rect(x,8+i*6,10,3,gold)
 }else if(v.slot===6){
  art=rect(10,17,50,21,a)+rect(18,8,32,9,metal)
  for(let j=0;j<4;j++)art+=rect(16+10*j,13,6,20,ink)+rect(16+10*j,16,6,10,steelColor9(j))
 }else if(v.type==='shells'||ammo6[k])art=path('M28 7L36 1 44 9V37H28Z',a)+rect(24,37,24,6,gold)+rect(27,15,18,6,lit)
 else if(['mosquito','red','buggy'].includes(k))art=path('M12 21L24 9H44L54 21 62 24V35H8V24Z',a)+rect(13,30,44,10,ink)+rect(17,33,34,4,metal)
 else art=rect(15,9,40,33,a)+rect(22,5,26,6,metal)+rect(18,18,34,15,ink)+(hp6[k]||cures8[k]?rect(32,16,6,19,lit)+rect(25,22,20,6,lit):rect(21,21,15,8,lit)+rect(41,21,7,8,gold))
 if(k!=='empty'){
  for(let j=0;j<n%5;j++)art+=rect(49+4*j,41,3,4,gold)
  if(v.type==='armor'){
   for(let j=0;j<1+n%3;j++)art+=rect(25+j*7,11,4,6,j%2?metal:gold)
  }
  const tag=v.slot===0?parseInt(k):null
  if(tag)art+='<text x="3" y="46" fill="#fff4d6" stroke-width=".5" font-size="11" font-weight="bold">'+tag+'</text>'
 }
 const tag='<svg aria-hidden="true" class="art9" viewBox="0 0 72 48" stroke="#10181f" stroke-width="1.15" stroke-linejoin="round">'+art+'</svg>'
 plates9.set(k,tag);return tag
}
const steelColor9=i=>i%2?'#d59f45':'#70838e'
let viewer9
function viewer13(){
 if(!viewer9){
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true}),scene=new T.Scene(),camera=new T.PerspectiveCamera(22,1,.04,32)
  renderer.setSize(920,752,false)
  light11(scene,renderer)
  viewer9={renderer,camera,scene,yaw:.88}
 }
 return viewer9
}
function showCar9(u){
 const mount=$('bay9');if(!mount)return
 const v=viewer13(),o=vehicle9(u),el=v.renderer.domElement
 repaint25(o,u)
 for(let j=0;j<3;j++){
  const gun=o.getObjectByName('gun'+j)
  if(!gun||!u.faults?.[j])continue
  gun.rotation.x=broken(u,j)?.25:.09
  repaint25(gun,{finish25:broken(u,j)?'铁锈红':'沙漠黄'})
 }
 if(typeof damageLook25==='function'){
  const frame=v.damageFrame25??={}
  frame.car=o;frame.guns9=[o.getObjectByName('gun0')]
  damageLook25(frame,u,520)
 }
 v.renderer.setSize(920,752,false)
 v.scene.children.find(c=>c.material?.isShaderMaterial)?.scale.set(1,1,1)
 if(v.o)v.scene.remove(v.o)
 v.o=o;v.scene.add(o);mount.replaceChildren(el)
 const paint=()=>{
  const c=v.camera
  // Fit only the hull and guns. Pooled plume meshes have regular BufferAttributes.
  const plume=v.damageFrame25?.plume25
  plume?.removeFromParent()
  lens12(c,v.o,v.yaw,.262,920/752,1.044)
  if(plume?.visible)v.o.add(plume)
  v.renderer.render(v.scene,c)
 }
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);v.x=e.clientX}
 el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId)){v.yaw-=(e.clientX-v.x)*.014;v.x=e.clientX;paint()}}
 mount.parentElement.querySelectorAll('[data-turn]').forEach(btn=>btn.onclick=()=>{v.yaw+=Number(btn.dataset.turn)*PI/6;paint()})
 paint()
}
function plate9(u,idx,car){
 const size=car?fleet9[chassis9(u)]:actors9[idx]
 const turn='<div class="turn21"><button data-turn="-1" aria-label="向左旋转">‹</button><span>旋转 · A / D</span><button data-turn="1" aria-label="向右旋转">›</button></div>'
 const id=car?'id="bay9"':'class="figure9"'
 return '<div class="plate9 model21"><div class="modelMeta21"><span>'+(car?carLabel25(u):u.name)+'</span><small>'+(car?'长宽高 '+size.join(' × ')+' m':roles[idx]+'　'+round(size[2]*100)+' cm')+'</small></div><div '+id+'></div>'+turn+'</div>'
}
function chooseGear9(i,type,label,slot,old,opts,ids,back){
 const u=s.team[i],car=type==='tank',root=$('wide')
 if(!document.body.classList.contains('manual5')||!$('bay9')&&car||!root?.querySelector('.plate9'))book5(type,i)
 document.body.classList.add('picker9')
 const box=$('opts')
 const reserve=!car&&label==='武器'&&(u.reserveGuns?.length??0)<2
 box.replaceChildren()
 box.dataset.label='更换'+label
 const diff=document.createElement('div');diff.className='diff9'
 const sample=k=>{
  const copy=structuredClone(u),v=goods[k]
  if(!v)return
  if(car)copy.kit[slot]=k
  else if(v.type==='gear')copy.gun=k
  else copy.armor[slot]=k
  const stats=m=>{
   const e=equipment(m),w={...m,ride:car}
   return car?{'武器威力':weapon(w,slot===1?'mg':slot===2?'special':'gun').power,'总重':e.mass,'余量':e.cap-e.mass,'装甲上限':e.sp,'装甲损失':max(0,m.sp-e.sp)}:{'攻击':weapon(w).power,'防御':protection(w)}
  }
  const a=stats(u),b=stats(copy);if(car)a.装甲损失=0
  diff.innerHTML='<b>'+k+'</b><p>'+explain7(k)+'　'+weaponNote25(k)+'</p>'+Object.keys(a).map(t=>'<div>'+t+'<span class="'+(a[t]===b[t]?'':(b[t]>a[t])!==['总重','装甲损失'].includes(t)?'up9':'down9')+'">'+a[t]+' → '+b[t]+'</span></div>').join('')+(b.余量<0?'<b class="down9">超重，无法装配</b>':'')
  if(car&&v.type==='tank'&&v.slot<3)showCar9(copy)
  else if(car)inspect13(i,k,true)
  else if(v.type==='gear')inspect13(i,k)
 }
 const showColumns=!car&&label==='武器'||car&&slot<3
 if(showColumns&&ids.length){
  const header=document.createElement('div');header.className='compare25'
  header.innerHTML='<b>库存 / 当前 '+cleanName(old)+'</b><span>属性</span><span>范围</span><span>威力</span><span>耗弹</span>'
  box.append(header)
 }
 for(const [j,[text,fn]] of opts.entries()){
  const k=ids[j],o=btn(text,fn)
  if(k){
   if(showColumns){
    const staged=structuredClone(u)
    staged.ride=car
    if(car)staged.kit[slot]=k
    else staged.gun=k
    const w=weapon(staged,car?keysFleet25[slot]:'gun'),target=car?(slot===0?'单体':'全体'):aimText8(k).replace('普通攻击','').replace('命中','').replace('波及相邻目标','溅射')
    const attr=profile9(k).kind==='blade'?'斩击':!car&&w.attr==='炮弹'?'物理':w.attr
    o.innerHTML='<span class="compare25"><span>'+k+' ×'+s.loot[k]+'</span><span>'+attr+'</span><span>'+target+'</span><span>'+w.power+'</span><span>'+(car?(slot===2?seCost25(staged)+' S-E':slot===0?'1 发':'∞'):'—')+'</span></span>'
   }
   o.dataset.gear=k;o.insertAdjacentHTML('afterbegin',icon9(k));o.onfocus=()=>{if(!o.classList.contains('chosen9'))o.click()}
   o.onclick=()=>{sample(k);for(let el of box.querySelectorAll('button'))el.classList.remove('chosen9');o.classList.add('chosen9');confirm.hidden=false;confirm.disabled=!!diff.querySelector('b.down9');confirm.onclick=fn;if(reserve){stow.hidden=false;stow.onclick=()=>carry21(i,k)}}
  }
  box.append(o)
 }
 const held=car?fleet().flatMap(m=>m.owned&&m.kit[slot]!=='empty'?[cleanName(m.kit[slot])+' · '+carLabel25(m)]:[]):label==='武器'?crew().flatMap(m=>[m.gun,...m.reserveGuns].map((v,n)=>v+' · '+m.name+' / '+(n?'备用 '+n:'主手'))):[]
 if(held.length){const tags=document.createElement('small');tags.textContent='已装备　'+held.join('　');box.append(tags)}
 const confirm=btn('确认装配',()=>{},true);confirm.hidden=true;confirm.id='apply9'
 const stow=btn('携为备用',()=>{})
 stow.id='stow21';stow.hidden=true
 box.append(diff,confirm,stow,btn('返回装备',back))
 if(ids.length)box.querySelector('[data-gear]').click()
 else {
  if(goods[old])diff.innerHTML='<b>当前 · '+old+'</b><p>'+explain7(old)+'</p>'
  diff.insertAdjacentHTML('beforeend','<p>库存中暂无可以替换的'+label+'。</p>')
 }
 box.scrollTop=0;box.querySelector('button:not([hidden])')?.focus({preventScroll:true})
}
// Reuse the garage context. No live party object, mixer or save is touched.
const portraits13=new Map()
async function inspect13(i,item,car=false){
 const mount=car?$('bay9'):document.querySelector('.figure9');if(!mount)return
 const token=mount.token13={}
 const hand=(!car&&goods[item]?.type==='gear')?item:(!car&&!item?s.team[i].gun:null)
 if((hand||!item)&&!portraits13.has(i))portraits13.set(i,figure13(['lead','tech','fighter'][i]))
 const o=hand||!item?await portraits13.get(i):gear13(item)
 if(!mount.isConnected||mount.token13!==token)return
 const v=viewer13(),el=v.renderer.domElement
 if(v.o)v.scene.remove(v.o)
 o.removeFromParent()
 if(hand){
  o.getObjectByName('held25')?.removeFromParent()
  const model=barrel9(hand)
  model.name='held25';o.add(model)
  o.position.set(0,0,0);o.rotation.set(0,0,0)
  poseCrew19(o,{hero:o,hand9:model},{gun:hand,ride:false},i,{ms:0,time:.105,attacking:true,kind:profile9(hand).kind})
  o.position.set(0,0,0);o.rotation.set(0,0,0)
 }
 o.updateMatrixWorld(true)
 const b=new T.Box3().setFromObject(o,true),d=b.getSize(new V()),c=b.getCenter(new V()),scale=1/max(d.x,d.y,d.z)
 const wrap=v.o=new T.Group();wrap.add(o);wrap.scale.setScalar(scale);wrap.position.set(-scale*c.x,-scale*b.min.y,-scale*c.z)
 v.scene.add(wrap);mount.replaceChildren(el)
 const ratio=max(.3,mount.clientWidth/max(1,mount.clientHeight))
 const cam=v.camera
 const r=clamp(ratio,.33,1.8)
 v.renderer.setSize(round(756*r),756,false)
 v.scene.children.find(c=>c.material?.isShaderMaterial)?.scale.set(d.x*scale,d.z*scale*.76,1)
 let [yaw,pitch]=hand?[-.89,.10]:item?gearAngle13(item):[.28,.117]
 function draw(){
  const H=scale*d.y/2,axis=abs(cos(yaw))*d.x+abs(sin(yaw))*d.z
  const len=(max(axis*scale/r,d.y*scale+sin(pitch)*scale*(d.x+d.z)*.55)*.53/Math.tan(PI*11/180)+.36)
  cam.fov=22;cam.aspect=r;cam.position.set(len*sin(yaw)*cos(pitch),H+len*sin(pitch),len*cos(yaw)*cos(pitch))
  cam.lookAt(0,H,0);cam.updateProjectionMatrix();v.renderer.render(v.scene,cam)
 }
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);v.x=e.clientX}
 el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId)){yaw-=(e.clientX-v.x)*.013;v.x=e.clientX;draw()}}
 mount.parentElement.querySelectorAll('[data-turn]').forEach(btn=>btn.onclick=()=>{yaw+=Number(btn.dataset.turn)*PI/6;draw()})
 draw()
}
