// Field workshop. Local +Z is the firing direction. Static parts share the vehicle finish and batching.
function gearAngle13(k){
 if(['弹弓','弩','回旋镖'].includes(k))return [.28,1.03]
 if(k==='面具'||k==='口罩')return [.32,.19]
 if(k==='迫击炮'||k==='排炮'||k==='飞龙火')return [.82,.42]
 if(['战斧','宝刀','军刀','钢刀','触手鞭'].includes(k))return [1.2,.16]
 const v=goods[k]||{}
 return v.type==='gear'||v.type==='tank'&&v.slot<3?[v.slot===2?.92:1.17,.32]:[.53,.32]
}
function gear13(k,low=false){
 const g=goods[k]||{}
 if(g.type==='tank'&&g.slot<3)return weapon11(k,low)
 const o=build11('gun/kit/'+k,'heavy',low,a=>{
  if(g.type==='gear')return handKit13(k,a,low)
  if(g.type==='armor')return outfitKit13(k,a,low)
  if(g.slot===3||g.slot===6||k==='MOT1')return motorKit13(k,a,low)
  return fieldKit13(k,a,low)
 })
 o.name=k;o.userData.item13=k
 return o
}
function handKit13(k,a,low){
 const {p,s,line,loft,box,disk,ring,axis,tube,panel,black,iron,steel,edge,bronze,strip}=a
 const {length:L,tint,kind,id}=profile9(k)
 const wood=0x75442f,hide=0x422920,bone=0xe1cd9f,red=0xa5422d,brass=0xc18f4a
 const blade=(c,pts,w,x=0)=>loft(c,[-1,1].map(r=>pts.map(([y,z])=>[x+r*w*.5,y,z])))
 const grip=(c,x,z,len,d)=>{
  tube(c,0,0,z,d,len)
  for(let q of [-1,1])tube(brass,0,0,z+q*len*.48,d*1.14,.006)
  if(!low)for(let j=-3;j<=3;j++)tube(hide,0,0,z+j*len*.11,d*1.045,.002)
 }
 if(k==='弹弓'){
  grip(wood,0,.024,.086,.024)
  for(let q of [-1,1]){
   line(wood,[[0,0,.06],[q*.045,0,.11],[q*.056,0,.154]],.016)
   tube(brass,q*.056,0,.153,.019,.014)
   s(bone,[q*.055,0,.15],[q*.012,.022,.019],.004)
  }
  p('oval',hide,0,.022,.017,.036,.013,.019)
  return
 }
 if(k==='弩'){
  panel(wood,0,0,L*.31,.033,.028,L*.94,.005)
  box(iron,0,-.02,.02,.022,.041,.024,-.37)
  for(let q of [-1,1]){
   const x=q*L*.54
   line(iron,[[0,0,L*.79],[x*.67,.003,L*.69],[x,0,L*.46]],[.017,.009])
   s(bone,[x,0,L*.46],[0,.022,-.007],.002)
   box(brass,q*.014,.015,L*.38,.005,.008,L*.6)
  }
  tube(wood,0,.022,L*.44,.006,L*.89);p('cone',steel,0,.022,L*.943,.018,.018,.036,PI/2)
  return
 }
 if(k==='回旋镖'){
  for(let q of [-1,1]){
   const B=[q*L*.19,0,L*.28],C=[q*L*.395,0,L*.43]
   line(bronze,[[0,0,0],B,C,[q*L*.53,0,L*.43]],[.03,.026,.02])
   s(iron,B,C,.028);disk(brass,...B,.02,.032,.02)
   s(steel,[q*L*.033,.006,-.004],[q*L*.26,.006,L*.30],.006)
  }
  disk(iron,0,0,0,.041,.032,.041);return
 }
 if(k==='触手鞭'){
  grip(iron,0,.036,.09,.022)
  let prev=[0,0,.079]
  for(let j=1;j<=21;j++){
   const end=[.036*sin(j*.36),.042*sin(j*.51),.079+j*.021],d=.027-j*.00096
   s(j%4===1?bronze:0x824541,prev,end,d)
   if(j%2===0)p('bevel',0xdacbbf,end[0],end[1]+d*.35,end[2],d*.62,d*.75,d*.62)
   if(j%4===3)p('gem',0x3dd9d0,end[0],end[1]-d*.3,end[2],d*.67,d*.93,d*.67,PI)
   prev=end
  }
  return
 }
 if(kind==='blade'){
  grip(k==='宝刀'?red:wood,0,.016,.073,.017)
  if(k==='战斧'){
   tube(wood,0,0,L*.55,.015,L*.87)
   for(let z of [.25,.68,.87,.97])tube(iron,0,0,L*z,.022,.012)
   blade(iron,[[.054,L*.68],[.036,L*.86],[.048,L],[-.029,L*.97],[-.046,L*.86],[.002,L*.78]],.014)
   blade(steel,[[.054,L*.68],[.067,L*.8],[.056,L],[.043,L*.98],[.038,L*.85]],.008)
   axis(brass,0,0,L*.86,.024,.017)
   for(let q of [-1,1])s(brass,[q*.008,.021,L*.82],[q*.008,.029,L*.945],.004)
   return
  }
  const c=k==='宝刀'?brass:steel,Y=k==='军刀'?.022:k==='钢刀'?.013:.029
  panel(c,0,0,.055,.028,.059,.011,.005)
  blade(steel,[[-.013,.058],[-.014,L*.74],[Y,L],[.014,L*.68],[.009,.058]],.008)
  blade(0xe5e4d7,[[-.013,.058],[-.014,L*.74],[Y,L],[-.008,L*.735],[-.007,.058]],.009)
  for(let q of [-1,1])s(iron,[q*.004,.004,.062],[q*.004,.004,L*.74],.002)
  if(k==='钢刀')for(let j=0;j<4;j++)axis(iron,0,.004,.068+j*.017,.01,.004)
  if(k==='宝刀'){
   tube(brass,0,0,-.024,.02,.012)
   for(let q of [-1,1])line(brass,[[q*.005,0,.057],[q*.005,.008,L*.69],[q*.005,.02,L*.86]],.002)
  }
  if(k==='军刀')line(brass,[[0,-.02,.053],[0,-.032,.032],[0,-.023,-.019],[0,0,-.027]],.005)
  if(k==='宝刀')for(let j=0;j<4;j++)axis(0x47bcb3,0,0,-.013+.017*j,.021,.006)
  return
 }
 const short=k==='短枪',thick=['rocket','wave','beam','fire'].includes(kind),D=thick?.051:.034
 const C=({短枪:bronze,来福枪:wood,火枪:wood,机枪:0x606648,长枪:0x644537,排炮:0x865039,声纳枪:0x4c9295,音波枪:0x596586,激光炮:0x427579,中子炮:0xe0c8a2,迫击炮:0x596343,弹筒:0x947047,穿甲炮:0xb17235,火箭炮:0x707e65})[k]||red
 const n=k==='排炮'?4:k==='火枪'||k==='火焰炮'?2:k==='飞龙火'?3:1
 // Receiver, trigger guard, pistol grip.
 panel(iron,0,0,L*.17,D,.041,L*.46,.008,.003)
 box(hide,0,-.032,.014,.022,.063,.029,-.36)
 line(steel,[[0,-.014,.061],[0,-.038,.053],[0,-.038,.014]],.004)
 box(brass,0,-.024,.034,.004,.016,.005,.34)
 if(thick&&!low){
  const heavy=k==='飞龙火'||k==='穿甲炮'||k==='迫击炮'||k==='中子炮'
  const shoulder=kind==='rocket'||heavy
  if(shoulder){
   tube(steel,0,0,-.031,.024,.049)
   tube(iron,0,0,-.045,.029,.012)
   blade(iron,[[.016,-.043],[-.017,-.035],[-.057,-.057],[-.057,-.073],[.007,-.077]],.022)
   box(black,0,-.026,-.077,.035,.074,.011)
   axis(brass,0,-.021,-.057,.026,.013)
  }
  if(kind==='wave'||kind==='beam'){
   const Y=kind==='wave'?.047:-.046
   for(let q of [-1,1]){
    line(C,[[q*.019,0,L*.139],[q*.046,Y,L*.319],[q*.046,Y,L*.639],[q*.026,0,L*.829]],.009)
    s(tint,[q*.046,Y,L*.336],[q*.046,Y,L*.617],.004,'pin',true)
   }
  }
  if(kind==='fire'){
   box(iron,0,.037,L*.29,.029,.013,L*.323)
   for(let j=0;j<5;j++)box(steel,0,.045,L*(.172+j*.059),.031,.006,.007)
   for(let q of [-1,1])line(brass,[[q*.019,-.029,L*.23],[q*.031,-.042,L*.309],[q*.031,-.04,L*.548],[q*.018,-.039,L*.615]],.006)
  }
  if(k==='火箭炮'||k==='迫击炮'){
   line(iron,[[0,.029,L*.225],[0,.071,L*.225],[0,.071,L*.291]],.007)
   p('tire',steel,0,.071,L*.295,.032,.032,.032)
   box(iron,0,.036,L*.798,.005,.031,.006)
  }
 }
 if(!short&&!thick){
  blade(wood,[[-.01,0],[.01,0],[.009,-.053],[-.008,-.093],[-.044,-.093]],.025)
  box(black,0,-.026,-.094,.028,.043,.009)
 }
 for(let q of [-1,1]){
  const x=q*D*.49
  box(C,x,.002,L*.16,.006,.028,L*.37)
  for(let z of [.06,.28])axis(edge,x,0,L*z,.009,.005)
 }
 if(!low)for(let q of [-1,1]){
  for(let j=0;j<5;j++)box(q===1?black:wood,q*.011,-.029-j*.005,.016-j*.002,.003,.002,.022,-.36)
  for(let j=0;j<5;j++)box(iron,q*(.49*D+.003),.004,(.112+j*.026)*L,.004,.019,.003,.24)
 }
 if(short){
  tube(steel,0,0,L*.22,.054,L*.27)
  for(let q of [-1,1])for(let j=-1;j<=1;j++)tube(iron,q*.019,j*.012,L*.22,.013,L*.2)
  box(iron,0,.013,-.018,.008,.021,.015,-.42)
 }
 if(k==='机枪'){
  box(black,0,-.043,L*.31,.023,.064,.046,.23)
  for(let j=-1;j<=1;j++)box(steel,0,-.043,L*.31+j*.011,.025,.047,.004,.23)
 }
 if(/来福|穿甲|激光/.test(k)){
  box(steel,0,.028,L*.19,.016,.02,.044)
  tube(black,0,.043,L*.21,.017,L*.44)
  for(let z of [.02,.42])tube(iron,0,.043,L*z,.026,.026)
  tube(0x5bb8dc,0,.043,L*.42+.014,.018,.003,true)
 }
 const d=thick?.046/n**.65:n>1?.016:.015
 for(let j=0;j<n;j++){
  const x=(j-(n-1)/2)*d*1.1
  tube(iron,x,0,L*.648,d,L*.69)
  for(let r of [.41,.88,.974])tube(r===.88?C:steel,x,0,L*r,d*1.19,L*.046)
  tube(black,x,0,L*.998,d*.78,.004)
 }
 if(thick){
  tube(C,0,0,L*.23,.064,L*.56)
  for(let z of [.033,.427])tube(black,0,0,L*z,.067,.009)
  if(!low){
   for(let q of [-1,1]){
    box(iron,q*.031,.003,L*.22,.009,.029,L*.265)
    for(let j=0;j<4;j++)box(steel,q*.036,.003,L*(.133+j*.049),.004,.018,.005,-.25)
   }
   if(kind==='rocket')for(let q of [-1,1]){
    tube(iron,q*.022,0,L*.69,.009,L*.39)
    tube(brass,q*.022,0,L*.55,.013,.017)
   }
  }
  if(kind==='fire'){
   const tanks=k==='飞龙火'?2:1
   for(let j=0;j<tanks;j++){
    const x=(j-(tanks-1)/2)*.031
    tube(red,x,-.039,L*.44,.03,L*.46)
    for(let z of [.25,.63])tube(brass,x,-.039,L*z,.032,.011)
    line(brass,[[x,-.039,L*.65],[x,-.043,L*.71],[x,-.008,L*.89]],.004)
   }
  }else if(kind==='wave'||kind==='beam'){
   const count=k==='声纳枪'?4:k==='音波枪'?7:k==='中子炮'?5:3
   for(let j=0;j<count;j++){
    const z=L*(.54+.4*j/count),r=kind==='wave'?.056+j*.006:.069
    tube(iron,0,0,z,r,.009);tube(tint,0,0,z+.006,r*.88,.003,true)
   }
   if(kind==='beam')for(let q of [-1,1])box(C,q*.035,0,L*.69,.009,.021,L*.57)
   tube(tint,0,0,L,.024,.004,true)
  }else{
   tube(steel,0,0,-.025,.049,.032)
   if(k==='弹筒')for(let j=0;j<3;j++)tube(iron,0,0,L*(.65+.04*j),.052,.006)
   if(k==='迫击炮')for(let q of [-1,1]){
    s(iron,[0,0,L*.59],[q*.064,-.09,L*.38],.011)
    panel(black,q*.064,-.09,L*.38,.027,.006,.042,.004)
   }
   if(k==='火箭炮')p('cone',red,0,0,L*.964,.039,.039,.066,PI/2)
   if(k==='穿甲炮')for(let j=0;j<4;j++)tube(brass,0,0,L*(.59+j*.072),.052,.011)
  }
 }else if(!short){
  panel(C,0,-.012,L*.484,.032,.027,L*.36,.006,.004)
  for(let j=0;j<5;j++)box(iron,0,-.009,L*(.39+j*.052),.034,.026,.003)
  box(iron,0,.012,L*.93,.005,.014,.009)
  if(k==='长枪')for(let j=0;j<2;j++)tube(brass,0,0,L*(.684+j*.041),.021,.005)
  if(k==='火枪')tube(bronze,0,0,L*.901,.032,.019)
  if(k==='排炮'){
   panel(iron,0,0,L*.754,.082,.024,.029,.005)
   box(steel,0,.014,L*.754,.067,.005,.009)
  }
 }
}
function outfitKit13(k,a,low){
 const {p,s,line,loft,ring,box,panel,axis,tube,disk,iron,black,steel,bronze,edge}=a
 const slot=goods[k].slot
 const c=({布:0x59716e,皮:0x854f32,铁:0x545a5c,铜:0xb86e40,钢:0x8497a0,银:0xc1cdd2,金:0xd69d48,草:0xb99a53,披:0x92382a,背:0x616843})[k[0]]
 const hide=0x432d22,cream=0xd9bc8e,brass=0xb99556,m=/^[铁铜钢银金]/.test(k),q=m?iron:hide
 if(slot==='头部'){
  const crown=k==='金冠',flat=k==='草帽'
  if(crown){
   for(let j=0;j<12;j++){
    const t=PI*j/6,x=.126*sin(t),z=.126*cos(t)
    box(c,x,.026,z,.073,.053,.017,0,t)
    p('gem',c,x,.056,z,.065,j%2?.066:.127,.031,0,t)
    p('oval',j%2?brass:0x198680,x*1.08,.033,z*1.08,.024,.03,.019,0,t)
   }
   return
  }
  if(!low)for(let q of [-1,1])line(k==='布帽'?hide:iron,[[q*.106,.073,-.032],[q*.097,.004,-.006],[q*.057,-.039,.077],[0,-.048,.083]],.009)
  const top=flat?.086:.119
  loft(c,[0,.25,.52,.75,.92,1].map(f=>Array.from({length:20},(_,j)=>{
   const A=PI*j/10,R=Math.sqrt(1-.97*f*f)
   return [sin(A)*R*.123,.061+f*top,cos(A)*R*.141]
  })))
  disk(q,0,.066,0,.252,.023,.289)
  if(flat){
   disk(c,0,.055,0,.446,.014,.469)
   for(let j=0;j<5;j++)disk(j%2?0xa28444:c,0,.064+j*.002,0,.439-.03*j,.008,.462-.03*j)
  }else{
   if(!low)for(let n=0;n<4;n++){
    const radial=[]
    for(let j=0;j<=5;j++)radial.push([.123*sin(n*PI/2)*cos(j*.31),.061+top*sin(j*.31),.141*cos(n*PI/2)*cos(j*.31)])
    line(k==='布帽'?cream:q,radial,.003)
   }
   panel(c,0,.067,.136,.173,.017,k==='布帽'?.119:.069)
   for(let t of [-1,1]){
    if(k!=='布帽')axis(c,.107*t,.034,-.002,.044,.11)
    if(k!=='布帽')axis(q,.129*t,.034,-.002,.012,.063)
    if(m)for(let j=-2;j<=2;j++)axis(brass,t*.126*cos(j*.32),.065,sin(j*.32)*.145,.012,.011)
    if(k==='钢盔'||k==='银盔'){
     box(c,t*.083,.01,.081,.047,.094,.053,-.17,t*.54)
     for(let j=0;j<3;j++)box(iron,t*.084,.031-j*.017,.109,.027,.006,.009,0,t*.54)
    }
   }
   if(k==='银盔')for(let j=-3;j<=3;j++)box(0x8a3227,0,.176*cos(j*.29),.16*sin(j*.29),.029,.086,.051,j*.29)
   if(k==='皮帽')for(let t of [-1,1]){
    tube(hide,t*.049,.105,.121,.084,.038);tube(brass,t*.049,.105,.141,.072,.013);tube(0x263d47,t*.049,.105,.148,.057,.004)
   }
  }
 }else if(slot==='身体'||slot==='护甲'){
  const cape=k==='披风',vest=slot==='护甲',size=vest?.82:1
  loft(c,[ring(0,0,0,cape?.469:.287,.204,.058),ring(0,.137,0,.262,.189,.056),ring(0,.31*size,0,.359,.222,.071),ring(0,.369*size,0,.324,.188,.063),ring(0,.387*size,0,.185,.164)])
  disk(q,0,.387*size,0,.183,.03,.156);disk(black,0,.403*size,0,.151,.006,.124)
  if(cape){
   for(let j=-4;j<=4;j++)s(j%2?0x75291e:c,[j*.037,.36,-.066],[j*.061,-.204,-.178+.018*cos(j*3)],.074)
   for(let t of [-1,1])line(brass,[[t*.18,.35,.014],[t*.12,.328,.104],[0,.317,.124]],.013)
   tube(brass,0,.316,.124,.042,.016);return
  }
  for(let t of [-1,1]){
   if(!vest){
    s(q,[t*.14,.304,0],[t*.234,.144,0],.114)
    s(c,[t*.14,.32,0],[t*.234,.17,0],.122)
    if(m)for(let j=0;j<(k==='铁衣'?2:3);j++)p('bevel',j===0?c:q,t*(.19+j*.023),.329-j*.04,0,.148,.071,.175,0,0,t*.33)
   }else box(q,t*.091,.298,.065,.057,.063,.091)
   if(m){
    panel(c,t*.079,.255*size,.097,.153,.126*size,.065,.024,.013)
    for(let j=0;j<3;j++)tube(brass,t*.119,(.22+.033*j)*size,.133,.011,.009)
    if(/银|金/.test(k))for(let j=0;j<3;j++)box(k[0]==='金'?0xffd48a:cream,t*.047,(.258+j*.021)*size,.133,.078,.011,.008,0,0,t*.37)
   }else if(k!=='布衣'){
    panel(q,t*.084,.193,.109,.089,.105,.046,.011)
    box(c,t*.084,.222,.135,.089,.047,.014)
    tube(brass,t*.084,.216,.146,.011,.005)
   }
  }
  if(!m)for(let j=1;j<=6;j++)tube(brass,0,j*.047*size,.097+.016*sin(j*.33),.011,.012)
  else for(let j=0;j<3;j++)panel(j===1?q:c,0,.114+j*.03,.09,.226,.036,.051,.024,.008)
  panel(q,0,.064,0,.301,.056,.222,.047)
  panel(brass,0,.064,.119,.066,.045,.025,.007)
  box(q,0,.064,.134,.046,.026,.009)
 }else if(slot==='足部'){
  const tall=k.includes('靴'),sand=k==='草鞋'
  for(let t of [-1,1]){
   const x=t*.077
   panel(sand?c:black,x,.016,.033,.134,.031,.297,.049)
   if(sand){
    for(let j=-3;j<=3;j++)box(cream,x,.034,.039+j*.033,.117,.009,.014)
    for(let u of [-1,1])line(hide,[[x+u*.059,.024,-.037],[x,.089,.034],[x-u*.059,.024,.11]],.013)
    continue
   }
   loft(c,[ring(x,.027,.033,.133,.289,.042),ring(x,.072,.039,.133,.265,.043),ring(x,.107,-.019,.119,.164,.038),ring(x,tall?.232:.121,-.037,.123,.144,.035)])
   disk(hide,x,tall?.233:.124,-.039,.129,.019,.151)
   disk(black,x,tall?.244:.135,-.039,.107,.006,.124)
   for(let j=0;j<4;j++)box(k==='布鞋'?cream:q,x,.086+j*.008,.085-j*.017,.077,.008,.009,-.36,0,.05)
   if(!low)for(let u of [-1,1]){
    for(let j=0;j<4;j++)s(k==='布鞋'?cream:edge,[x+u*.032,.09+j*.005,.119-j*.012],[x-u*.032,.097+j*.004,.109-j*.012],.006)
    for(let j=-3;j<=3;j++)box(iron,x+u*.065,.016,.029+j*.033,.006,.019,.022)
   }
   if(m)panel(steel,x,.069,.126,.134,.049,.096,.032)
   if(tall)for(let j=0;j<2;j++){
    panel(q,x,.158+j*.046,-.037,.132,.025,.156,.027)
    box(edge,x+t*.055,.158+j*.046,.026,.026,.026,.022)
   }
  }
 }else{
  for(let t of [-1,1]){
   const x=t*.09
   panel(q,x,.031,0,.123,.066,.087,.02)
   panel(c,x,.103,.009,.116,.113,.072,.02)
   s(q,[x+t*.056,.066,.002],[x+t*.081,.134,.044],.033)
   for(let j=0;j<4;j++){
    const dx=x+(j-1.5)*.028,H=.196+.027*sin(j*.98)
    s(c,[dx,.133,.013],[dx,H,.032],.031)
    p('oval',q,dx,.163,.034,.029,.028,.024)
    if(m)line(c,[[dx,H,.032],[dx,H+.037,.048],[dx,H+.059,.113]],[.022,.011])
   }
   panel(q,x,.027,.047,.061,.023,.012)
   for(let u of [-1,1])tube(brass,x+u*.031,.028,.056,.01,.007)
  }
 }
}
function motorKit13(k,a,low){
 const {p,s,line,box,panel,disk,tube,axis,iron,black,steel,bronze,edge}=a
 if(goods[k]?.slot===3){
  const id=['HAL900','尼克','艾米','会心芯片','追击芯片','拦截芯片','副炮双发'].indexOf(k)
  const C=[0xc24b3a,0xeab747,0x4ed7b3,0xf38e59,0xb19bfb,0x5099cf,0xf7d456][id]
  panel(iron,0,0,0,.238,.175,.068,.019,.01)
  box(0x284a42,0,0,.039,.21,.155,.012)
  panel(black,0,0,.052,.107,.108,.024,.007)
  for(let q of [-1,1]){
   for(let j=-4;j<=4;j++){
    box(0xd1a262,q*.064,j*.011,.054,.021,.005,.009)
    if(j%2)box(steel,q*.09,j*.015,.047,.013,.021,.018)
   }
   for(let y of [-.071,.071])tube(edge,q*.102,y,.047,.013,.008)
  }
  for(let j=-6;j<=6;j++)box(0xdeb365,j*.014,-.092,0,.009,.029,.013)
  if(id===0){
   tube(steel,0,0,.067,.082,.021)
   tube(black,0,0,.078,.068,.009)
   p('oval',C,0,0,.083,.047,.047,.02,0,0,0,true)
  }else{
   for(let j=0;j<=id;j++)box(C,(j-id*.5)*.013,0,.068,.009,.049+.023*cos(j*2),.009,0,0,0,true)
   for(let u of [-1,1])box(steel,0,u*.047,.067,.09,.007,.008)
  }
  return
 }
 const family=k.slice(0,3),C=({MOT:0x9b6742,SOL:0x507977,BUL:0x9b462d,HUN:0xc58c3b,V24:0x6f8292,V48:0x4d6a97,SIL:0x9dacae,OHC:0x886246})[family]
 const count=({MOT1:2,MOT2:3,MOT3:4,SOL0:3,SOL1:4,BUL:4,BUL1:5,HUN0:4,HUN2:6,V24:6,V48:8,SIL0:5,OHC:3})[k],L=count*.047
 panel(iron,0,.091,0,.181,.166,L+.069,.023)
 for(let q of [-1,1]){
  for(let j=0;j<count;j++){
   const z=.047*(j-(count-1)/2)
   s(steel,[q*.046,.146,z],[q*.104,.243,z],.046)
   line(bronze,[[q*.083,.188,z],[q*.149,.168,z],[q*.152,.102,z]],.019)
   disk(edge,q*.103,.251,z,.012,.027,.012)
  }
  panel(C,q*.1,.231,0,.086,.045,L+.021,.015)
  tube(iron,q*.153,.102,-.016,.046,L+.075)
  if(/BUL|HUN|V/.test(k))axis(steel,q*.124,.125,.017,.061,.102)
 }
 if(!low){
  for(let q of [-1,1]){
   for(let j=0;j<count;j++)disk(iron,q*.1,.261,(j-(count-1)/2)*.047,.018,.009,.018)
   tube(black,q*.153,.102,L*.5+.024,.031,.008)
   line(iron,[[q*.097,.179,-L*.51],[q*.139,.147,-L*.56],[q*.149,.102,-L*.53]],.019)
  }
  if(/BUL|V|HUN/.test(k))for(let t of [-1,1]){
   tube(steel,t*.044,.281,0,.064,L*.853)
   tube(black,t*.044,.281,L*.419,.044,.013)
   for(let q of [-1,1])box(C,t*.044,.256,q*L*.286,.071,.065,.019)
  }
  if(/SOL|SIL/.test(k)){
   panel(iron,0,.249,0,.177,.056,.112)
   for(let j=-3;j<=3;j++)box(steel,.021*j,.279,0,.009,.019,.091)
  }
 }
 panel(C,0,.196,0,.079,.084,L+.036,.016)
 tube(black,0,.105,L*.5+.046,.145,.043)
 tube(steel,0,.105,L*.5+.069,.13,.011)
 for(let j=0;j<7;j++)box(iron,0,.105,L*.5+.077,.115,.016,.009,0,0,j*PI/7)
 tube(C,0,.105,L*.5+.083,.051,.019)
 for(let j=0;j<4;j++)box(steel,0,.241,.021*(j-1.5),.064,.013,.012)
}
function fieldKit13(k,a,low){
 const {p,s,line,box,panel,disk,tube,axis,iron,black,steel,bronze,edge}=a
 const cream=0xe6d7b4,red=0xb43d2b,gold=0xc7994c,teal=0x387875,leaf=0x63704e,blue=0x5587a2
 const med=/药箱|回复药|急救箱/.test(k),shell=k.startsWith('炮弹·')
 function cross(x,y,z,r,c=red){
  box(c,x,y,z,r*.31,r,.006);box(c,x,y,z,r,r*.31,.006)
 }
 function fan(x,y,z,r){
  tube(black,x,y,z,r,.023)
  for(let j=0;j<7;j++){
   let t=2*PI*j/7
   p('oval',steel,x+sin(t)*r*.24,y+cos(t)*r*.24,z+.011,r*.18,r*.45,.022,0,0,.36-t)
  }
  tube(bronze,x,y,z+.021,r*.25,.024)
 }
 if(k==='面具'||k==='口罩'){
  const gas=k==='面具'
  p('oval',gas?iron:cream,0,.083,0,.188,.145,.112)
  for(let t of [-1,1]){
   line(black,[[t*.068,.051,0],[t*.115,.031,-.044],[t*.105,.117,-.068],[t*.071,.116,0]],.008)
   if(gas){
    tube(steel,t*.043,.106,.054,.069,.036)
    tube(0x304044,t*.043,.106,.076,.056,.012)
    tube(black,t*.069,.053,.041,.046,.045)
   }
  }
  if(gas)fan(0,.051,.075,.062)
  else for(let j=-1;j<=1;j++)box(0x9caba2,0,.078+j*.016,.054,.111,.006,.004)
 }else if(k==='卡通兔'){
  p('oval',cream,0,.124,0,.159,.139,.144)
  p('oval',cream,0,.049,0,.129,.117,.106)
  for(let q of [-1,1]){
   p('oval',cream,q*.041,.219,0,.044,.116,.031,0,0,-q*.21)
   p('oval',0xce8270,q*.044,.23,.011,.026,.077,.016,0,0,-q*.21)
   p('oval',black,q*.027,.127,.067,.012,.019,.012)
   p('oval',cream,q*.052,.016,.051,.057,.053,.064)
  }
  p('oval',red,0,.11,.074,.017,.012,.011)
  disk(red,0,.073,0,.14,.02,.129)
 }else if(k==='花扳'){
  box(steel,0,.118,0,.041,.196,.022)
  box(iron,0,.123,.012,.023,.141,.004)
  for(let q of [-1,1]){
   line(steel,[[0,.118+q*.085,0],[q*.038,.118+q*.11,0],[q*.022,.118+q*.151,0]],.03)
   s(steel,[0,.118+q*.085,0],[-q*.043,.118+q*.116,0],.031)
  }
 }else if(['撞击板','迷彩条'].includes(k)||k.startsWith('PAG')){
  if(k==='迷彩条'){
   for(let j=0;j<3;j++){
    axis([leaf,black,bronze][j],0,.032+j*.062,0,.245,.064)
    axis(iron,.124,.032+j*.062,0,.003,.04)
   }
   return
  }
  const n=['撞击板','PAG40','PAG80','PAGL','PAGLL'].indexOf(k)+1
  for(let j=0;j<n;j++)panel(j%2?iron:steel,0,j*.034,0,.296,.034,.174,.028,.007)
  for(let t of [-1,1]){
   box(k==='撞击板'?black:bronze,t*.091,(n-1)*.017,0,.033,n*.034+.011,.182)
   if(n===1)for(let j=0;j<3;j++)p('cone',iron,t*(.035+j*.039),.044,0,.044,.064,.044)
  }
  if(n===1)for(let j=-2;j<=2;j++)box(gold,j*.028,0,.089,.016,.034,.007,0,0,.33)
 }else if(['空调','冷风机','暖风机','气扇','护屏'].includes(k)){
  const c=({空调:cream,冷风机:blue,暖风机:red,气扇:steel,护屏:teal})[k]
  panel(c,0,.091,0,.272,.182,.133,.023)
  panel(iron,0,.092,.065,.243,.146,.027,.012)
  if(k==='护屏')for(let j=-4;j<=4;j++)box(0x8fe9eb,j*.025,.092,.079,.011,.124,.004,0,0,0,true)
  else if(k==='气扇')for(let t of [-1,1])fan(t*.059,.089,.081,.109)
  else{
   fan(-.046,.088,.082,.126)
   for(let j=-3;j<=3;j++)box(c,.068,.092+.017*j,.086,.086,.011,.021,-.34)
  }
  for(let t of [-1,1])box(black,t*.099,.013,0,.051,.036,.151)
 }else if(k==='传真'||k==='游戏机'||k==='传送器'||k==='探雷器'||k==='探测仪'){
  const c=({传真:cream,游戏机:red,传送器:teal,探测仪:blue,探雷器:leaf})[k]
  panel(c,0,.107,0,.178,.214,.061,.015)
  panel(black,0,.139,.034,.153,.11,.012,.018)
  box(0x2c484e,0,.139,.041,.137,.089,.006)
  for(let j=0;j<6;j++)box(0x6eecbf,-.049+.019*j,.139,.046,.008,.041+.025*sin(j),.006,0,0,0,true)
  cross(-.044,.04,.032,.049,iron)
  for(let j=0;j<2;j++)tube(j?black:gold,.031+j*.026,.037+j*.009,.032,.022,.017)
  if(k==='传真'){
   box(cream,0,.235,0,.136,.115,.006,-.36)
   for(let j=0;j<4;j++)box(iron,0,.23+j*.012,.006-j*.004,.088,.003,.005)
  }
  if(k==='传送器'){
   p('tire',iron,0,.209,-.014,.206,.206,.206)
   p('tire',teal,0,.209,-.014,.156,.156,.156)
   disk(gold,0,.259,0,.041,.041,.041)
  }
  if(k==='探雷器')p('tire',black,0,-.093,.114,.221,.221,.192,PI/2)
  if(k==='探雷器')s(steel,[0,.022,0],[0,-.093,.048],.021)
  if(k==='探测仪'||k==='传送器')for(let t of [-1,1])disk(steel,t*.067,.251,0,.008,.091,.008)
 }else if(k==='手雷'||k==='烟雾'){
  const smoke=k==='烟雾'
  p(smoke?'rod':'oval',smoke?steel:leaf,0,.079,0,.104,.158,.104)
  for(let j=-1;j<=1;j++)disk(smoke?cream:iron,0,.078+.03*j,0,j&&!smoke?.104:.109,.009,j&&!smoke?.104:.109)
  disk(iron,0,.151,0,.053,.033,.053)
  box(steel,.027,.171,0,.094,.009,.025);box(steel,.058,.124,0,.013,.092,.025,.04,0,.15)
  p('tire',edge,-.032,.173,.016,.046,.046,.046)
 }else if(shell||['榴弹','穿甲弹','导弹'].includes(k)){
  const order=['臭弹','流弹','榴弹','炸弹','散弹','汽油弹','冰弹','焰幕弹','催眠弹','毒气弹','铁弹','钢弹','榴弹','穿甲弹','导弹']
  const j=shell?order.indexOf(k.slice(3)):order.lastIndexOf(k)
  const C=[0x9c9556,bronze,leaf,black,gold,red,blue,0xed7c41,0xae7dbe,teal,iron,steel,0x7c8247,0x4e6363,cream][j]
  disk(j===14?cream:gold,0,.085,0,.073,.17,.073)
  disk(iron,0,.013,0,.081,.008,.081)
  disk(C,0,.19,0,.07,.092,.07)
  p('cone',C,0,.265,0,.07,.086,.07)
  for(let r=0;r<=j%3;r++)disk(j===14?red:cream,0,.157+.013*r,0,.076,.006,.076)
  if(shell&&!low){
   for(let t of [-1,1])box(iron,t*.036,.069,0,.003,.079,.013)
   if([0,4,6,8,9].includes(j)){
    disk(iron,0,.223,0,.073,.014,.073)
    for(let n=0;n<5;n++)box(j===6?cream:C,.032*sin(n*PI*.4),.227,.032*cos(n*PI*.4),.011,.022,.009,0,n*PI*.4)
   }
  }
  if(j===14)for(let t of [-1,1])box(iron,t*.039,.041,0,.039,.074,.009,0,0,-.17*t)
 }else if(k==='灭火器'||k==='消火栓'){
  const h=k==='消火栓'
  disk(red,0,.11,0,.113,.22,.113)
  disk(iron,0,.016,0,.126,.028,.126)
  if(h){
   p('oval',red,0,.214,0,.122,.097,.122)
   axis(iron,0,.144,0,.225,.059)
   axis(red,0,.144,0,.209,.086)
   disk(steel,0,.264,0,.03,.017,.03)
  }else{
   disk(black,0,.225,0,.051,.029,.051)
   box(black,0,.245,0,.121,.014,.022)
   line(iron,[[0,.23,0],[.091,.217,0],[.092,.065,0]],.014)
   cross(0,.111,.058,.061,cream)
  }
 }else if(k==='党参'||k==='人参'){
  const c=k==='人参'?cream:gold
  p('oval',c,0,.154,0,.064,.156,.062,0,0,.21)
  for(let q of [-1,1]){
   line(c,[[0,.123,0],[.03*q,.047,.004],[.06*q,0,.019],[.063*q,-.021,0]],[.028,.012,.006])
   line(c,[[0,.166,0],[.064*q,.138,0],[.079*q,.103,.016]],[.012,.005])
   if(k==='人参')p('oval',leaf,q*.036,.236,0,.094,.038,.026,0,0,q*.53)
  }
 }else if(k==='修理包'||k==='回复药'){
  if(med){
   disk(cream,0,.077,0,.094,.143,.094)
   disk(red,0,.151,0,.099,.039,.099)
   cross(0,.073,.049,.056)
  }else{
   panel(0x8c643b,0,.053,0,.172,.106,.093,.024)
   panel(0x523421,0,.093,.031,.172,.036,.049,.016)
   for(let q of [-1,1]){
    box(iron,q*.048,.057,0,.021,.121,.104)
    box(edge,q*.048,.061,.054,.026,.022,.009)
   }
  }
 }else if(['修理箱','药箱','急救箱'].includes(k)){
  panel(med?cream:leaf,0,.081,0,.259,.162,.135,.023)
  box(iron,0,.116,0,.263,.009,.126)
  for(let q of [-1,1])box(steel,q*.078,.118,.067,.025,.04,.017)
  line(black,[[-.047,.16,0],[-.047,.198,0],[.047,.198,0],[.047,.16,0]],.014)
  if(med)cross(0,.069,.069,.076,k==='急救箱'?teal:red)
  else for(let j=-1;j<=1;j++)box(gold,j*.027,.068,.07,.016,.05,.008,0,0,.36)
 }else{
  const c=({石蜡:cream,火瓶:red,酸瓶:leaf,参丸:0x813c34,灵丹:0xae7b3f,喷雾剂:blue,醉药:0x754f7c,解药:teal})[k]||bronze
  const wax=k==='石蜡',fire=k==='火瓶',d=wax?.158:.092,h=wax?.066:fire?.169:.115
  disk(c,0,h/2,0,d,h,d)
  disk(cream,0,h*.51,0,d+.002,.048,d+.002)
  disk(iron,0,h+.012,0,wax?d:.053,.029,wax?d:.053)
  if(fire||k==='酸瓶'){
   for(let t of [-1,1])box(black,0,h*.51,d*.51,.009,.041,.005,0,0,t*.72)
   disk(iron,0,h*.82,0,d+.004,.008,d+.004)
  }else if(!wax)cross(0,h*.52,d*.51,.036,c)
  if(fire)line(cream,[[0,h,0],[.009,h+.064,0],[.024,h+.084,.02]],.011)
  if(k==='喷雾剂')box(cream,.019,h+.037,0,.061,.019,.022)
 }
}
