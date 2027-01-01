// File editions share the stable namespace. Legacy slots and their backups
// remain read-only. No changes to a slot just because a new build was opened.
let back25=null,storageProblem25=false
const mirror25=Archive25.mirror()
const io21={getItem:k=>{try{return localStorage.getItem(k)}catch{storageProblem25=true;return null}},setItem:(k,v)=>localStorage.setItem(k,v),removeItem:k=>localStorage.removeItem(k)}
const recordObject21=v=>!!v&&typeof v==='object'&&!Array.isArray(v)
function validParty21(team){
 return Array.isArray(team)&&team.length===3&&team.every(u=>u&&typeof u.name==='string'&&
  ['hp','maxhp','lv','xp','pp','sp','maxsp'].every(k=>Number.isFinite(u[k]))&&u.lv>=1&&
  Array.isArray(u.kit)&&u.kit.length>=7&&Array.isArray(u.reserveGuns)&&recordObject21(u.armor))
}
function validSave21(d){
 return !!d&&!!lands[d.area]&&Number.isInteger(d.area)&&Number.isFinite(d.x)&&Number.isFinite(d.z)&&Number.isFinite(d.g)&&
  Array.isArray(d.completed)&&d.chapter===d.completed.length&&Number.isInteger(d.chapter)&&d.chapter>=0&&d.chapter<=BOOK.length&&[d.flags,d.loot,d.jobs,d.choices].every(recordObject21)&&Array.isArray(d.visit)&&Array.isArray(d.spares)&&
  validParty21(d.team)&&Archive25.valid(d,lands,BOOK,DB["game.MAX_SHELLS"],seCap25)&&
  (!d.encounter21||validBattle21(d.encounter21))
}
const main25=Journey.storage(io21,'return-tide.main',9,validSave21)
const store={...main25,save(i,d){
 if(!main25.save(i,d))return false
 const raw=io21.getItem('return-tide.main.'+i)
 if(raw)mirror25.put(String(i),raw)
 return true
}}
function restore(d){
 if(!validSave21(d)){toast('进度或车辆数据异常，当前游戏已保留');return false}
 const old=s,was=started
 try{cancel();applyRun25(structuredClone(d));return true}
 catch(err){
  battle=null;document.body.classList.remove('combat');$('combat').hidden=true
  s=old;started=was
  if(was)enter(old.area,old.x,old.z);else titleScreen()
  toast('恢复失败，已退回原进度');console.warn(err);return false
 }
}
const slots21=['quick',1,2,3]
function legacy21(){
 const rows=[]
 for(let v=20;v>=15;v--){
  const old=Journey.storage(io21,'return-tide.'+v,9,validSave21)
  for(const i of [1,2,3]){
   const data=old.load(i)
   if(data)rows.push({data,name:'第 '+v+' 版 · 槽 '+i+(old.recovered(i)?' 备份':''),backup:old.backup(i)})
  }
 }
 return rows.sort((a,b)=>(b.data.recorded||0)-(a.data.recorded||0))
}
function latest21(){
 const rows=slots21.map(i=>({i,data:store.load(i)})).filter(x=>x.data)
 return [...rows,...legacy21()].sort((a,b)=>(b.data.recorded||0)-(a.data.recorded||0))[0]
}
function snapshot21(){
 const d={...s,recorded:Date.now(),facing21:heading}
 if(battle)d.encounter21=battleSnapshot21()
 try{
  const c=canvas(136,76)
  if(!battle)gl.render(env.scene,cam)
  c.getContext('2d').drawImage($('view'),0,0,136,76)
  d.thumb25=c.toDataURL('image/jpeg',.54)
 }catch{}
 return structuredClone(d)
}
function restoreFrame21(){
 if(Number.isFinite(s.facing21)){heading=s.facing21;delete s.facing21;assemble();moveArt(.016,false)}
 const found=s.encounter21
 if(found){delete s.encounter21;resumeBattle21(found)}
}
let pendingSave21=false,backupTip25=-1
const canSave21=()=>started&&!salvo24.active&&!director.active&&!door7&&(!battle||['plan','aim','ally'].includes(battle.phase))
function quickSave21(){
 if(!started)return
 if(!canSave21()){
  pendingSave21=true
  toast('已预约保存，当前动作结束后写入')
  if(battle)$('combatSave21').textContent='待保存'
  return
 }
 pendingSave21=false
 const ok=store.save('quick',snapshot21())
 const advise=ok&&s.chapter>0&&backupTip25!==s.chapter
 if(advise)backupTip25=s.chapter
 const note=ok?'快速保存成功'+(advise?' · 换版本前请导出存档':''):'保存失败，请检查浏览器存储空间'
 if(ok)fx4('confirm')
 if(battle){
  const el=$('combatSave21');el.textContent=ok?'已保存':'保存失败'
  clearTimeout(el.timer21);el.timer21=setTimeout(()=>el.textContent='保存',1450)
 }else toast(note)
}
const slotName21=i=>i==='quick'?'快速存档':'存档 0'+i
const saveInfo21=d=>place(d.area)+'　第 '+d.chapter+' 章　讨伐 '+Object.values(d.jobs).filter(v=>v>=2).length+'　均级 '+round(d.team.filter(u=>u.joined).reduce((v,u)=>v+u.lv,0)/max(1,d.team.filter(u=>u.joined).length))+'　战车 '+fleet(d).filter(u=>u.owned).length+' 辆　'+(d.seconds25?floor(d.seconds25/60)+' 分钟':'') +'　Lv '+d.team[0].lv+'　'+d.g+' G'+(d.encounter21?'　战斗中':'')+'　'+(d.recorded?new Date(d.recorded).toLocaleString():'')
function download21(d){
 const url=URL.createObjectURL(new Blob([JSON.stringify({format:'return-tide',version:9,data:d})],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download='归潮-'+(d.recorded||Date.now())+'.json';a.click()
 setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function readConfirm21(name,data,back){
 panel('读取存档',name+'\n'+saveInfo21(data)+(started?'\n未保存的进度将丢失。':''),[['取消',back],['确认读取',()=>restore(structuredClone(data))]])
 back25=back
}
function import21(back){
 const file=document.createElement('input');file.type='file';file.accept='.json,application/json'
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return
  try{
   if(f.size>2*1024*1024)throw Error()
   const raw=JSON.parse(await f.text(),(k,v)=>{
    if(['__proto__','constructor','prototype'].includes(k)||/[<>]/.test(k)||typeof v==='string'&&/[<>]/.test(v))throw Error()
    return v
   })
   if(raw.format!=null&&raw.format!=='return-tide'||raw.version!==9||!validSave21(raw.data))throw Error()
   readConfirm21('导入文件 · 读取后请保存到本机',raw.data,back)
  }catch{panel('无法导入','文件无效或存档结构不兼容，原有进度未改动。',[['返回',back]])}
 }
 file.click()
}
function saves(p,old=false){
 const back=()=>saves(p,old),close=()=>{cancel();if(!started)titleScreen();else if(typeof p==='function')p()}
 const legacy=legacy21(),entries=old?legacy:slots21.map(i=>({i,name:slotName21(i)+(store.recovered(i)?' · 已恢复备份':''),data:store.load(i),backup:store.backup(i)}))
 const actions=[]
 if(!old&&legacy.length)actions.push(['旧版存档 ('+legacy.length+')',()=>saves(p,true)])
 if(old)actions.push(['当前存档',()=>saves(p)])
 if(started)actions.push(['导出当前进度',()=>download21(snapshot21())])
 actions.push(['恢复备份',async()=>{
   const choices=[]
   for(const i of slots21){
    try{const raw=JSON.parse(await mirror25.load(String(i)));if(raw?.version===9&&validSave21(raw.data))choices.push([slotName21(i)+' · '+saveInfo21(raw.data),()=>readConfirm21('独立备份',raw.data,back)])}catch{}
   }
   panel('本机独立备份',choices.length?'本机最后一次成功写入的副本。':'此浏览器暂无独立备份。',[['返回',back],...choices],true);back25=back
 }])
 actions.push(['导入文件',()=>import21(back)],['返回',close])
 panel(old?'旧版存档 · 只读':started?'保存与读取':'读取存档','',actions,true)
 const box=document.createElement('div');box.className='archive21'
 for(const {i,name,data,backup} of entries){
  const row=document.createElement('div'),label=document.createElement('span'),details=document.createElement('small')
  label.textContent=name;details.textContent=data?saveInfo21(data):'空'
  if(!data)details.className='empty21'
  if(data?.thumb25?.startsWith?.('data:image/jpeg;base64,')){const img=new Image();img.width=84;img.height=47;img.src=data.thumb25;img.style.cssText='float:left;margin-right:10px;object-fit:cover';label.append(img)}
  label.append(details);row.append(label)
  if(started&&!old)row.append(btn('保存',()=>{panel(data?'覆盖'+name+'？':'写入'+name+'？',data?saveInfo21(data):'将保留当前位置和队伍状态。',[
   ['取消',back],['确认保存',()=>{
    const ok=store.save(i,snapshot21());if(ok)fx4('confirm')
    back();toast(ok?'已写入'+name:'未能写入，原存档已保留')
   }]]);back25=back}))
  if(data)row.append(btn('读取',()=>readConfirm21(name,data,back)),btn('导出',()=>download21(data)))
  if(backup&&backup.recorded!==data?.recorded)row.append(btn('上一份',()=>readConfirm21(name+' · 上一份',backup,back)))
  box.append(row)
 }
 $('info').replaceChildren(box);back25=old?()=>saves(p):close;aimMenu24(box.querySelector('button')||$('opts').firstElementChild)
}
function validBattle21(b){
 return ['plan','aim','ally'].includes(b.phase)&&validParty21(b.party)&&b.party[b.actor]?.joined&&Number.isInteger(b.round)&&b.round>=0&&
   (b.j?.assaultStage21==null||[0,1,2,3].includes(b.j.assaultStage21))&&(!b.j?.storyId||BOOK.some(q=>q.id===b.j.storyId))&&
   Array.isArray(b.enemies)&&b.enemies.length>0&&b.enemies.length<=6&&b.enemies.length===b.j?.group?.length&&
   b.enemies.every((m,i)=>!!m&&typeof m.key==='string'&&(m.key===b.j.group[i]||!i&&({muscle:'muscleCar',gomez:'gomezFoot'})[b.j.group[i]]===m.key)&&Number.isFinite(m.hp))&&Array.isArray(b.orders)
}
function battleSnapshot21(){
 // Only the decision phase is serializable. Recreate 3D and story hooks on load.
 const {j,party,enemies,event,pending,time,lock14,...rest}=battle
 // The telegraphed target references live actors. Windup rebuilds it from the saved round.
 const {story,onWin,...job}=j
 return JSON.parse(JSON.stringify({...rest,j:{...job,storyId:story?.id},party,enemies:enemies.map(({obj,...m})=>m)}))
}
function resumeBattle21(saved){
 const j=saved.j
 if(j.storyId!=null)j.story=BOOK.find(q=>q.id===j.storyId)
 if(j.assaultStage21!=null)return assault16(j.assaultStage21,saved)
 if(j.winFlag21)j.onWin=()=>finishFlag21(j.winFlag21)
 fight(j,saved)
}
function finishFlag21(flag){
 s.flags[flag]=true
 if(['police16','ferry16','guard16'].includes(flag)||/^gun[0-3]$/.test(flag))sync15()
 commit(({fish16:'水道畅通',dogs15:'警卫已解除',police16:'警卫停机',guard16:'地下守卫已解除',ferry16:'渡口开放'})[flag]||(/^gun/.test(flag)?'炮座失效':'警戒解除'))
}
