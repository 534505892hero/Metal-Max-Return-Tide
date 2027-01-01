// Save requests wait until the active story transaction commits or rolls back.
let cut=null,answer=null,filmEnd=null,castModels={},arrived=0
const tween=(time,draw)=>director.tween(time,draw),pause=t=>tween(t),smooth=t=>t*t*(3-2*t)
const blend=(a,b,t)=>a+(b-a)*t
const director=JourneyEvents.director({
 begin(id){
  cancel();walking=false;keys={}
  cut={snapshot:structuredClone(s),clean:[],id}
  document.body.classList.add('directing');$('stageUI').hidden=false;$('lines').hidden=true
  if(started)moveArt(.016,false)
 },
 end(id,ok){
  answer=null;filmEnd=null
  for(let reset of cut.clean.reverse())reset()
  if(!ok)s=cut.snapshot
  for(let id of ['veil','flare'])$(id).style.opacity=0
  $('stageUI').hidden=true;$('lines').hidden=true;document.body.classList.remove('directing')
  for(let r of rigs){r.hero.rotation.x=0;r.hero.rotation.z=0}
  keys={};cut=null
  enter(s.area,s.x,s.z)
 },
 commit(){}
})
function sequence(id,script){return director.run(id,script).catch(e=>{console.error(e);toast('事件未完成，可再次互动')})}
function stageTick(dt){
 if(wolfBody5?.parent&&wolfBody5.visible&&cut?.id==="wolf.rescue"){wolfMixer5.update(dt);drape5()}
 director.frame(dt)
 const hero=rigs[0]
 if(cut?.walk){hero.mixer.update(dt);hero.Running.weight=1;hero.Idle.weight=0}
 if(cut?.quake)cam.position.x+=Math.sin(globalTime*.083)*cut.quake
 gl.render(cut.scene||env.scene,cut.camera||cam)
}
function say(name,text,opts=[],ref=''){
 fx4('4f',.27)
 return new Promise(resolve=>{
  const choices=opts.length?opts:['继续　▾']
  $('speaker').textContent=name||'调查';$('lineText').textContent=text;$('lines').dataset.ref=ref
  $('lines').hidden=false;$('lines').scrollTop=0
  const a=answer={idx:0,branch:opts.length>0,choose(i){
   if(answer!==a)return
   answer=null;$('lines').hidden=true;resolve(i)
  }}
  $('answers').replaceChildren(...choices.map((n,i)=>btn(n,()=>a.choose(i))))
  selectLine(0)
 })
}
function selectLine(d){
 let all=$('answers').children;answer.idx=(answer.idx+d+all.length)%all.length
 Array.from(all).forEach((el,i)=>el.classList.toggle('sel',i===answer.idx))
 all[answer.idx].scrollIntoView({block:'nearest'})
}
function sceneKey(k){
 if(cut?.machineKey)return cut.machineKey(k)
 if(filmEnd){if(k==='escape')filmEnd();return}
 if(!answer)return
 if(['enter','e',' ','z'].includes(k))answer.choose(answer.idx)
 else if(['arrowright','arrowdown','s','d'].includes(k))selectLine(1)
 else if(['arrowup','arrowleft','a','w'].includes(k))selectLine(-1)
 else if(k==='escape'&&answer.branch)answer.choose($('answers').children.length-1)
}
$('stageUI').onclick=e=>{if(!e.target.closest('button')&&answer&&!answer.branch)answer.choose(0)}
function line(k,values={}){
 const fields={主角:s.team[0].name,同伴1:s.team[1].joined?s.team[1].name:'',同伴2:s.team[2].joined?s.team[2].name:'',数字:s.g,人数:crew().length,物品:s.team[0].car,...values}
 return (DB.talk[k]||'').replace(/\{([^}]+)\}/g,(_,x)=>fields[x]??'…')
}
const speak=(who,id,values={},branch=true)=>JourneyEvents.dialogue(who,id,k=>line(k,values),branch?EVENTS.choices:{},say)
function fade(out,t=.4){return tween(t,k=>$('veil').style.opacity=out?k:1-k)}
function flash(t=.35){return tween(t,k=>$('flare').style.opacity=(1-k)*.8)}
function shake(t,strength=.065){
 if(prefs6.quiet)return pause(t)
 const x=cam.position.x
 return tween(t,k=>cam.position.x=x+Math.sin(k*38)*strength*(1-k))
}
function cameraTo(target,offset,time){
 const start=cam.position.clone(),rot=cam.quaternion.clone(),end=new V(...target).add(new V(...offset))
 cam.position.copy(end);cam.lookAt(...target);let q=cam.quaternion.clone()
 cam.position.copy(start);cam.quaternion.copy(rot)
 return tween(time,k=>{cam.position.lerpVectors(start,end,smooth(k));cam.quaternion.slerpQuaternions(rot,q,smooth(k))})
}
function restoreCamera(t=.66){
 const start=cam.position.clone(),rot=cam.quaternion.clone();follow(1)
 const end=cam.position.clone(),q=cam.quaternion.clone()
 return tween(t,k=>{cam.position.lerpVectors(start,end,smooth(k));cam.quaternion.slerpQuaternions(rot,q,smooth(k))})
}
function walkActor(o,x,z,t,bounce=.048){
 const a=o.position.clone();o.rotation.y=Math.atan2(x-a.x,z-a.z)
 return tween(t,k=>{const red=o===wolfBody5,skinned=red||strideActor(o,k,hypot(x-a.x,z-a.z));if(red){wolfRun5.weight=min(1,(1-k)*6);wolfRest5.weight=1-wolfRun5.weight}o.position.set(blend(a.x,x,k),a.y+(skinned?0:bounce*abs(sin(k*PI*4))),blend(a.z,z,k))})
}
function makeActor(role,x,z,a=env,size=1.22){
 const o=preparePerson(castModels[role]?role:'local',castModels[role]?.clone()||castModels.local.clone())
 o.scale.setScalar(size);o.position.set(x,.01,z);a.scene.add(o);return o
}
function temp(o){cut.clean.push(()=>{walkers.get(o)?.skeleton.dispose();o.removeFromParent()});return o}
function onStage(){
 for(let r of rigs){r.pointer.visible=false;r.shadow.visible=false;r.car.visible=false;r.hero.visible=false}
 rigs[0].hero.visible=true
 return rigs[0].hero
}
function newStory(){
 talks6.clear();s=createRun();s.flags.passVersion21=1;started=true;$('cover').hidden=true
 enter(3,2.73,9)
 return opening()
}
function opening(){
 return sequence('home.depart',async()=>{
  const hero=onStage(),dad=temp(makeActor('mechanic',4.32,9,env,1.02)),sis=idPoint('home').actor
  const before=sis.position.clone();cut.clean.push(()=>{sis.position.copy(before);sis.rotation.y=0})
  sis.position.set(7.76,0,8.75);sis.rotation.y=dad.rotation.y=-Math.PI/2;hero.rotation.y=Math.PI/2
  await cameraTo([5.12,.16,9.12],[.44,3.72,6.93],.95)
  await speak('爸爸','0F:00');await speak('姐姐','0F:01')
  await walkActor(dad,3.77,9,.26);await shake(.18)
  for(let n of ['02','03','04'])await speak('爸爸','0F:'+n)
  await pause(.19);fx4('5f');await walkActor(dad,3.29,9,.17)
  await tween(.25,k=>{dad.position.x=blend(3.29,2.64,k);hero.position.x=blend(2.73,2,k);hero.rotation.z=.18*k})
  await fade(true,.16)
  enter(0,8,13);onStage();hero.position.set(8,.12,11.4);hero.rotation.set(0,0,0)
  cam.position.set(8,4.1,18.2);cam.lookAt(8,.65,12)
  await fade(false,.14)
  await tween(.4,k=>{hero.position.set(8,.014+.49*Math.sin(Math.PI*k),11.4+1.6*k);hero.rotation.x=.38*Math.sin(Math.PI*k)})
  await shake(.32,.095);await pause(.38);hero.rotation.y=Math.PI
  await speak('爸爸','0F:05');hero.rotation.y=0
  s.flags.home_departed=true;heading=0;await restoreCamera(.7)
  return
 })
}
async function sleepAtHome(){
 if(s.flags.sister_towel_taken&&!s.flags.towelJoke25){
  await say('姐姐','我还以为毛巾长腿了。下次要擦机油，用老爹那条！')
  s.flags.towelJoke25=true
 }
 const again=s.flags.sister_greeted;s.flags.sister_greeted=true
 const ref=again?'05:1C':'05:1A'
 if(await say('姐姐',line(ref)+(again?'\n要在家睡一觉吗？':''),['睡一觉（免费）','先不了'],ref))return
 await fade(true,.4)
 for(let m of crew())if(m.hp)m.hp=m.maxhp
 s.sunSteps=0;s.flags.hour=7;s.flags.mornings=(s.flags.mornings||0)+1
 enter(3,2,3);heading=Math.PI/2
 const hero=onStage()
 hero.rotation.order='YXZ'
 const rise=k=>{
  const r=smooth(min(1,k/.47)),turn=smooth(clamp((k-.2)/.4,0,1)),step=smooth(clamp((k-.65)/.35,0,1))
  const tilt=-(1-r)*Math.PI/2-.12*Math.sin(step*Math.PI)
  hero.rotation.set(tilt,turn*Math.PI/2,0,'YXZ')
  const pivot=new V(0,.56,0).applyQuaternion(hero.quaternion)
  hero.position.set(blend(1.12,1.46,turn),.65,blend(2.51,2.84,turn))
  hero.position.lerp(new V(s.x,.58,s.z),step).sub(pivot)
  hero.position.y+=.08*Math.sin(step*Math.PI)
 }
 rise(0)
 cam.position.set(3.55,4.32,6.52);cam.lookAt(1.58,.63,2.82)
 await pause(1.62);await fade(false,.45);await pause(.55)
 await tween(1.22,rise);hero.rotation.set(0,Math.PI/2,0)
 fx4('74');await restoreCamera(.72)
}
async function film(id){
 const v=$('clip'),sub=$('sub'),rows=EVENTS.cg[id]
 await fade(true,.25)
 const blob=URL.createObjectURL(new Blob([bytes(CLIPS[id])],{type:'video/mp4'}))
 try{
  $('veil').style.opacity=0;v.hidden=$('skipClip').hidden=false
  v.ontimeupdate=()=>{let l=rows.find(r=>v.currentTime>=r[0]&&v.currentTime<r[1]);sub.textContent=l?l[2]+'　'+l[3]:''}
  await new Promise((resolve,reject)=>{
   filmEnd=v.onended=$('skipClip').onclick=()=>resolve()
   v.onerror=()=>reject();v.src=blob;v.play().catch(reject)
  })
 }catch{v.hidden=true;filmEnd=null;for(let [,,who,t] of rows)await say(who,t)}
 finally{filmEnd=v.onended=v.ontimeupdate=v.onerror=$('skipClip').onclick=null;v.pause();v.removeAttribute('src');v.load();URL.revokeObjectURL(blob);v.hidden=$('skipClip').hidden=true;sub.textContent=''}
}
