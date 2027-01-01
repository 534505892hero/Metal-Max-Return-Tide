const attributes7=['strength','intelligence','speed','vitality'],ranks7=['combat_lv','repair_lv','driving_lv']
const captions7={strength:'强度',intelligence:'智力',speed:'速度',vitality:'体力',combat_lv:'战斗等级',repair_lv:'修理等级',driving_lv:'驾驶等级',maxhp:'生命上限',atk:'步战攻击',def:'步战防御',pp:'技能点',repairSP:'战地修理'}
const curves7=[[0,1,2,3],[1,2,0,3],[2,1,0,3]]
function birth7(i){
 const [strength,intelligence,speed,vitality]=[[10,10,20,15],[10,20,10,15],[20,10,15,20]][i]
 return {strength,intelligence,speed,vitality,combat_lv:1,repair_lv:1,driving_lv:1,seed:1+Math.floor(Math.random()*65534)}
}
function nextRoll7(r){
 const l=2*(r&255)+((r>>14)&1),lo=(l&255)+17+(l>>8)
 const h=(r>>8)+((r>>6)&255)+(lo>>8)
 return (((h&255)+55+(h>>8))&255)<<8|lo&255
}
function rank7(table,stat,vit){
 let a=0,b=0
 for(let [j,v] of table.entries()){
  a+=v>>4;b+=v&15
  if(a>stat||b>vit)return j+1
 }
 return table.length
}
const aptitude7=u=>u.ride?u.driving_lv:u.combat_lv
const patch7=u=>DB['party_skills.REPAIRS'][u.repair]+min(30,floor(u.intelligence/5)+u.repair_lv-1)+(u.specialty25==='抢修'?45:0)
const hits7=u=>1+(u.ride?u.carCount||1:u.count||1)
const burst7=u=>DB['party_skills.POWER'][u.ride?u.carSkill||1:u.skill||1]+min(10,max(0,aptitude7(u)-1))*.01+(u.ride&&u.specialty25==='狙击'||!u.ride&&u.specialty25==='强袭'?.14:0)
function skillList7(u,i){
 const a=[]
 if(i===0&&u.lv>=2)a.push('战车连击')
 if(i===1)a.push('战地修理')
 if(u.lv>=skills6[i])a.push('步战连击')
 return a
}
function stats7(u,i){
 const foot={...u,ride:false}
 return {...Object.fromEntries(['maxhp',...attributes7,...ranks7,'pp'].map(k=>[k,u[k]])),atk:weapon(foot,'gun',i).power,def:protection(foot),...(i===1?{repairSP:patch7(u)}:{})}
}
function grow7(d,i,amount,bonusPP=0,reason=""){
 const u=d.team[i]
 const rows=Progression.advance(u,amount,{
  exp:expTable.exp,limit:expTable.hp.length,values:v=>stats7(v,i),skills:v=>skillList7(v,i),
  grow(v,n){
   const weight=()=>DB['game.FC_WEIGHTS'][(v.seed>>8)&15]
   attributes7.forEach((key,j)=>{
    const base=DB['game.FC_STATS'][curves7[i][j]][n]
    v[key]=max(v[key],min(255,base+((base*weight()>>8)<<3)))
    v.seed=nextRoll7(v.seed)
   })
   const hp=expTable.hp[n],old=v.maxhp
   v.maxhp=max(old,min(9999,hp+(hp*weight()>>5)));v.seed=nextRoll7(v.seed)
   v.lv++;v.pp+=expTable.pp;v.hp+=v.maxhp-old
   ranks7.forEach((k,j)=>v[k]=max(v[k],rank7(DB['game.FC_RANKS'][j],v[attributes7[j]],v.vitality)))
   train6(v,i)
  }
 })
 if(rows.length){
  const notice={i,name:u.name,rows}
  // The caller credits non-level PP after growth. Preserve that source and
  // the settled amount once, separately from the individual level deltas.
  if(bonusPP>0)notice.bonus={source:reason,amount:bonusPP,after:u.pp+bonusPP}
  ;(d.notices??=[]).push(notice)
  ;(d.history??=[]).unshift(notice);let kept=0;d.history=d.history.filter(row=>row.i!==i||++kept<=99)
 }
 return rows.length
}
function showGrowth7(){
 if(!started||!s.notices?.length||!$('modal').hidden||battle||director.active||door7)return
 fx4('74');record7(s.notices.splice(0))
}
function traits7(u,i){
 const values=stats7(u,i)
 const tips={strength:'步战攻击',intelligence:i===1?'修理加成':'修理等级成长',speed:'行动顺序、步战防御',vitality:'防御与职业成长',combat_lv:'步战伤害与连击',repair_lv:i===1?'战地修复量':'仅机械师可修车',driving_lv:'车战伤害与连射'}
 return '<h3>人物成长　/　'+(u.lv>=expTable.hp.length?'满级':'还需 '+(expTable.exp[u.lv-1]-u.xp)+' 经验升级')+'</h3><div class="traits7">'+[...attributes7,...ranks7].map(k=>'<span>'+captions7[k]+' <b>'+values[k]+'</b><small>'+tips[k]+'</small></span>').join('')+'</div><p>'+(skillList7(u,i).map(k=>k+(k==='战地修理'?' +'+patch7(u)+' SP':' ×'+hits7({...u,ride:k==='战车连击'})+' · '+round(100*burst7({...u,ride:k==='战车连击'}))+'%')).join('　')||'战车连击 Lv 2　步战连击 Lv 3')+'</p>'
}
