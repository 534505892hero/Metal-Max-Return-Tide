const skills6=[3,4,1],ammo6={手雷:86,火瓶:92,榴弹:120,酸瓶:115,穿甲弹:190,导弹:240},hp6={参丸:30,党参:80,人参:150,急救箱:150,药箱:150,灵丹:9999},sp6={PAG40:40,PAG80:80,PAGL:150,PAGLL:250,修理箱:9999}
function train6(u,i){
 if(i===0&&u.lv>=2){u.carCount||=1;u.carSkill||=1}
 if(u.lv>=skills6[i]){u.count||=1;u.skill||=1}
}
function chain6(u,i){return u.ride?i===0&&u.lv>=2:u.lv>=skills6[i]}
const chance6=j=>j.duel?0:j.story||j.boss||j.contract?.5:.8
function roadEvent6(){
 const x=round(s.x),z=round(s.z)
 const inRange=range25(s.x,s.z)
 if(inRange&&current()?.id==='lookout'&&driving5()&&!s.flags.avoidBattery){
  battery6();return true
 }
 if(!inRange)delete s.flags.avoidBattery
 const coast=x>=175&&x<=202&&z>=231&&z<=232
 if(!coast)delete s.flags.coastCross
 if(coast&&x===188&&!s.flags.coastCross&&!(s.jobs.ape>=2)){
  s.flags.coastCross=true;return encounter15('ape')
 }
 return false
}
function battery6(){
 const ch=BOOK[3]
 if(!driving5())return toast('请驾驶战车进入巨炮射界')
 if(!salvo24.active&&!battle&&!batteryDown21())startSalvo24(ch)
}
function region6(x,z){
 if(x>=175&&x<=202&&z>=231&&z<=232)return '3C'
 if(z<177&&x<144||hypot(x-87,z-202)<=6)return ''
 return dungeonTable.world[(z>>4)-9]?.[x>>4]||''
}
function wild6(d){
 const x=round(s.x),z=round(s.z),t=tile(x,z),zone=region6(x,z)
 if(!dungeonTable.zones[zone]||zone!=='3C'&&(![4,5,6,7,8].includes(t)||marchOnBridge())||env.gates.some(p=>dist(p)<2.5))return false
 if(!Journey.encounter(s,d*(t===5?2:1)*camouflage8(),R.encounter.min,R.encounter.max))return false
 const group=caveGroup5(zone)
 if(!group.length)return false
 if(group.includes('water_ghost')&&!(s.jobs.ape>=2))return encounter15('ape')
 fight({random:true,group,zone});return true
}
function terrain6(){
 if(isMine()||indoor())return txt.mine
 const t=tile(s.x,s.z),type=({5:'林地',3:'海岸',12:'海岸',11:'道路',6:'荒漠',7:'荒漠'})[t]||'草原'
 if(!terrain6[type]){
  const c=canvas(1024,576),ctx=c.getContext('2d')
  ctx.drawImage(txt.arena.image,0,0,1024,576)
  ctx.fillStyle=({林地:'#17422769',海岸:'#4789ba69',道路:'#52494047',荒漠:'#cc7e4066'})[type]||'#91ae4212'
  ctx.fillRect(0,0,1024,576)
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;terrain6[type]=tex
 }
 return terrain6[type]
}
function kitMenu6(b,u){
 const left=(a,n)=>n-b.orders.filter(o=>o.a===a).length
 let rows=[['回复药','× '+left('heal',b.med),'heal','恢复 50 HP']]
 if(b.party.some(m=>m.vehicle))rows.push(['修理包','× '+left('fix',b.parts),'fix','补充 60 SP'])
 for(const [k,n] of Object.entries(b.items))if(n&&(hp6[k]||sp6[k]&&b.party.some(m=>m.vehicle)||ammo6[k]&&!u.ride||cures8[k]||k==='烟雾'||k==='醉药')){
  rows.push([k,'× '+left('item:'+k,n),'item:'+k,note8[k]|| (ammo6[k]?explain7(k):hp6[k]?'恢复 '+hp6[k]+' HP':'补充 '+sp6[k]+' SP')])
 }
 let start=(b.page6||0)*4
 if(start>=rows.length)start=b.page6=0
 return [...rows.slice(start,start+4),...(rows.length>4?[['翻页','›','next','查看更多物品']]:[]),['返回','Esc','back','返回指令']]
}
const pierce6=k=>k==='穿甲弹'||k==='导弹'
function enemyAction6(b,e,m){
 if(b.j.duel||b.j.battery||b.j.story&&!b.j.factory)return false
 const r=b.round,k=m.key
 let text=''
 if(k==='frogman'&&b.j.contract==='ape'){
  // All five escorts share one repair charge per even round. Do not undo a successful break.
  const chief=b.enemies[0]
  if(!chief.hp||chief.hp>=chief.cap||r%2||b.relay14===r||chief.broken14===r)return false
  const n=min(chief.cap-chief.hp,round(chief.cap*.18))
  chief.hp+=n;b.relay14=r;text='接通供液管 · '+chief.name+' +'+n
 }else if((k==='factory_hypno'||k==='frogman'||k==='mm_34')&&b.enemies.some(v=>v.hp&&v.hp<v.cap)&&r%2===0){
  const v=b.enemies.find(v=>v.hp&&v.hp<v.cap)
  v.hp=min(v.cap,v.hp+max(15,round(v.cap*.3)));text='治疗 '+v.name
 }else if(['factory_eye','mm_1e'].includes(k)&&!m.called&&b.enemies.length<6&&r===2){
  m.called=true
  const key=k==='factory_eye'?'factory_guard':'ant',v=DB.ENEMIES[key],obj=new T.Group()
  stage.add(obj);obj.userData.transient=true;obj.visible=true
  b.enemies.push({...v,key,obj,cap:v.hp,damage:v.atk,lv:m.lv});text='呼叫 '+v.name
 }else if(b.j.random&&k==='polytan'&&r>1){e.bomb=true;return false}
 else if(b.j.random&&['wasp','hopper'].includes(k)&&m.hp<m.cap*.35){m.hp=0;m.escaped=true;m.exp=m.gold=0;text='逃走了'}
 else if(k==='mm_35'&&!m.elite14&&r%3===1){m.hidden=r+1;text='缩进甲壳'}
 else if((k==='factory_guard'||k==='mm_30')&&r%3===1){m.aimed=true;text='瞄准中'}
 if(!text)return false
 b.message=m.name+' · '+text;e.support=e.enemySkill=true;e.to=e.from;return true
}
function spoils18(b){
 const id=b.j.duel?'dog':b.j.battery?'coastal_battery':b.j.story?.id||b.j.contract||''
 const key=({north:'fire_ape',ape:'water_ghost',alien:'cupboard_alien'})[id]||id
 if(key==='factory'||key&&s.flags['prize.'+key])return {pp:0}
 if(key)return {key,pp:DB['party_skills.BOSS_PP'][key]??20,loot:prize14[key]}
 const u=s.team[0],span=expTable.exp[u.lv-1]-(expTable.exp[u.lv-2]||0)
 return {pp:b.xp<.01*span||!b.xp?0:b.enemies.filter(m=>!m.escaped).length>=4?2:1}
}
function award6(b){
 const {key,pp,loot}=spoils18(b)
 if(key)s.flags['prize.'+key]=true
 if(loot)give(loot)
 return pp
}
// The three breakable sections use separate meshes and target slots.
const batteryUnits6=[]
function buildBattery6(){
 for(let i=0;i<3;i++){
  const g=new T.Group()
  const plate=0x456062,rim=0x243337,rust=0xb04e2f
  const cylinder=(x,y,z,r,len,color,barrel=false)=>{
   const v=node(g,new T.CylinderGeometry(r,r,len,12),new T.MeshStandardMaterial({color,metalness:.45,roughness:.47}),x,y,z)
   if(barrel)v.rotation.z=PI/2
  }
  if(i){
   block5(g,rim,1.7,.4,1.62,0,.23,0);block5(g,plate,1.25,1.3,1.76,0,1.02,0)
   for(const y of [.77,1.26])for(const z of [-.54,0,.54]){
    cylinder(.65,y,z,.219,.22,rim,true);cylinder(.78,y,z,.14,.085,rust,true)
   }
   block5(g,0xf0bf61,1.28,.12,1.8,0,1.64,0)
   for(let x of [-.48,.48])block5(g,rim,.11,1.24,1.81,x,1,0)
   for(let n=0;n<5;n++)block5(g,rim,.55,.042,.04,0,.68+.11*n,.89)
  }else{
   cylinder(0,.24,0,1.82,.42,rim);cylinder(0,.57,0,1.5,.28,rust);cylinder(0,.79,0,1.46,.21,rim)
   block5(g,plate,2.64,1.15,2.24,0,1.28,0)
   block5(g,rim,2.33,.16,2.02,-.12,1.91,0)
   cylinder(-.41,2.09,0,.61,.3,plate)
   for(let z of [-.69,.69]){
    cylinder(1.58,1.37,z,.32,1.19,rim,true);cylinder(2.51,1.37,z,.224,1.34,plate,true)
    cylinder(3.16,1.37,z,.29,.42,rim,true);cylinder(3.29,1.37,z,.296,.1,rust,true)
   }
   for(let n=0;n<5;n++)block5(g,rim,.12,.52,.08,-1+n*.28,1.4,1.14)
  }
  g.rotation.y=-.48;g.visible=false;stage.add(g);batteryUnits6.push(g)
 }
}
function setStage6(j){
 const source=j.battery?[[-6.22,-.36],[-7.55,3.52],[-3.98,4.43]]:[[-3.25,.8],[-8.95,-.9],[-5.65,4.3]]
 for(let i=0;i<3;i++)hostile[i]=source[i]
}
