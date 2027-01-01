// Combat data keys are not mesh IDs. Resolve the encounter first and never mutate the enemy.
const uniques13={
 south:['履带炮塔',[5.3,4,3.6]],king:['重装机蟹',[4.8,6.1,3.75]],
 factory:['装配母机',[4.4,5.5,5.4]],hangar:['浮桥清障机',[5.5,4.3,3.4]],aerial:['铜巢',[4,4.8,5.15]],
 ferry:['深水拖轮',[6.8,3.9,4.2]],dike:['闸门守卫',[4,4.4,5.55]],core:['归潮中枢',[4,5.3,6.5]],
 battery0:['巨炮',[9.5,9.1,7.92]],battery1:['左导弹舱',[3.6,3.03,4.1]],battery2:['右导弹舱',[3.6,3.03,4.1]]
}
function resolve13(j,key,index){
 if(key==='sewer16')return key
 if(models15[key])return key
 if(j.battery||j.story?.id==='lookout')return 'battery'+index
 if(!index){
  const id=j.story?.id||j.contract
  if(id==='lookout')return 'battery0'
  if(Object.hasOwn(uniques13,id))return id
  if(j.boss)for(const [k,v] of Object.entries(uniques13))if(j.boss===v[0])return k
 }
 return key
}
function fauna13(k){return mineralize(k,faunaBase(k))}
function faunaBase(k){
 if(k==='sewer16')return fish16()
 if(models15[k])return sculpt15(k)
 if(old14[k])return ordinary14(k)
 return k.startsWith('battery')?battery10(+k.at(-1)):hunt14(k)
}
function previous13(k){
 if(k.startsWith('battery'))return battery10(+k.at(-1))
 return foundry10('11/fauna/'+k,(p,s,path,loft)=>{
 const dark=0x1e2429,rubber=0x14191c,steel=0x535c61,edge=0xa1937b,brass=0xb77c36,bone=0xdfcda0,red=0x963e2d,ice=0x53eaff,acid=0xbffa42,fire=0xff6821,ink=0x343940,
 pair=[-1,1],tau=2*PI
 const box=(...a)=>p('slab',...a),egg=(...a)=>p('oval',...a),dot=(...a)=>p('bolt',...a),disk=(...a)=>p('rod',...a)
 function lamp(c,x,y,z,w,h=w,d=w){dot(c,x,y,z,w,h,d,0,0,0,true)}
 function taper(c,A,B,a,b=.004,n=8){
  const v=new V(...B).sub(new V(...A)).normalize(),u=new V(v.y,-v.x,0)
  if(u.lengthSq()<.001)u.set(1,0,0)
  u.normalize();const t=new V().crossVectors(u,v)
  loft(c,[A,B].map((r,i)=>Array.from({length:n},(_,j)=>r.map((v,l)=>v+(i?b:a)*.5*(u.getComponent(l)*cos(tau*j/n)+t.getComponent(l)*sin(tau*j/n))))))
 }
 function arc(c,points,r){for(let i=1;i<points.length;i++)taper(c,points[i-1],points[i],r[i-1],r[i])}
 function lens(x,y,z,r,c=fire){
  for(let [off,w,col] of [[0,1.18,dark],[.2,1,edge],[.29,.81,rubber]])disk(col,x,y,z+off*r,w*r,w*r,.23*r,PI/2)
  lamp(c,x,y,z+.39*r,r*.62,r*.62,r*.23);lamp(0xfff8ce,x-r*.1,y+r*.1,z+r*.496,r*.136)
 }
 function panel(c,x,y,z,w,h,d,b=.12){
  const ring=(Y,t)=>[[-1+b,-1],[1-b,-1],[1,-1+b],[1,1-b],[1-b,1],[-1+b,1],[-1,1-b],[-1,-1+b]].map(([i,j])=>[x+i*w*t/2,Y,z+j*d*t/2])
  loft(c,[ring(y-h*.5,.86),ring(y-h*.28,1),ring(y+h*.21,1),ring(y+h*.5,.81)])
 }
 function barrel(x,y,z,w,l,c=steel,flame=false){
  for(const [a,b,r,col] of [[0,.31,1.64,c],[.29,.42,1.35,ink],[.39,.92,.88,c],[.81,1,1.17,steel],[.99,1.02,1.14,edge],[1.02,1.03,.84,rubber]])s(col,[x,y,z+l*a],[x,y,z+l*b],w*r,'rim')
  for(let i=0;i<4;i++)disk(i%2?ink:brass,x,y,z+l*(.076+i*.057),w*1.78,w*1.78,.018,PI/2)
  if(flame)lamp(flame===true?fire:flame,x,y,z+1.032*l,.56*w,.56*w,.01)
 }
 function shard(x,y,z,h,a=0,c=ice){
  taper(0x35545c,[x,y,z],[x+h*a*.64,y+h*.62,z-h*.18],h*.46,h*.33,5)
  p('gem',c,x+h*a*.77,y+h*.69,z-h*.19,h*.29,h*.8,h*.29,-.3,0,-a,true)
 }
 function legs(c,n,w=.55,H=.36,Z=0,span=.44){
  for(let i of pair)for(let j=0;j<n;j++){
   const f=j/(n-1)-.5,x=w*i*(1.04-abs(f)*.21),z=Z+f*span
   const a=[x*.23,H*.92,z],b=[x*.74,H*1.52,z+f*.24],d=[x,H*.153,z+f*.49],e=[x*1.1,.008,z+f*.58+.04]
   arc(dark,[a,b,d,e],[.081,.074,.034,.006])
   dot(steel,...b,.105,.099,.106)
   taper(c,b,d,.092,.021)
   taper(c,a,b,.109,.053)
   dot(brass,b[0]+.037*i,b[1],b[2],.04,.046,.046)
  }
 }
 function treads(c,wheeled=false){
  panel(ink,0,.247,0,.83,.264,1.11)
  for(let i of pair){
   let x=i*.418
   if(!wheeled)panel(rubber,x,.177,0,.204,.348,1.25,.29)
   for(let j=0;j<(wheeled?3:6);j++){
    const z=wheeled?(j-1)*.465:(j-2.5)*.192,r=wheeled?.34:.185,y=wheeled?.174:.144
    for(let [off,size,col,wd=.035] of [[0,1,rubber],[.092,.85,ink],[.11,.7,c],[.12,.38,dark],[.13,.29,edge]])disk(col,x+off*i,y,z,wd,r*size,r*size,0,0,PI/2)
    if(wheeled)for(let n=0;n<16;n++)box(ink,x,y+r*.498*sin(n*PI/8),z+r*.498*cos(n*PI/8),.17,.041,.018,-n*PI/8)
   }
   if(!wheeled)for(let j=0;j<16;j++)for(let m of pair)box(j%4?steel:ink,x,.173+m*.15,(j-7.5)*.073,.221,.047,.064)
   for(let j=-2;j<=2;j++)panel(c,x,.359,j*.234,.258,.102,.227)
   lens(x,.37,.598,.069,0xffcd74)
  }
  panel(c,0,.413,0,.798,.235,1.142)
  for(let j=-3;j<=3;j++)box(dark,j*.07,.519,-.41,.033,.012,.183)
 }
 if(['ant','mm_26','mm_2c','mm_47'].includes(k)){
  const [c,t,a]=({ant:[0x8e3723,0x42252a,ice],mm_26:[0x547330,0x254232,acid],mm_2c:[0xd6992e,0x65451e,ice],mm_47:[0x425465,0x202d38,fire]})[k]
  legs(t,3,.556,.264,0,.35)
  egg(t,0,.348,-.435,.514,.483,.597,-.32)
  for(let j=0;j<4;j++)egg(j%2?t:c,0,.405-j*.036,-.558+j*.095,.492-j*.026,.412-j*.012,.297,-.32)
  egg(t,0,.272,-.018,.305,.307,.593)
  for(let j=-1;j<2;j++)egg(c,0,.314,j*.102,.339,.282,.198)
  egg(c,0,.271,.367,.454,.37,.402)
  panel(ink,0,.406,.37,.252,.105,.308)
  for(let i of pair){
   const x=i*.153
   egg(dark,x,.314,.48,.128,.141,.164)
   lamp(a,x,.316,.531,.09,.081,.074)
   for(let j=0;j<3;j++){
    taper(j===1?brass:steel,[x*.719,.372,.411+j*.037],[x*.23,.422,.408+j*.033],.031,.013)
    taper(edge,[i*.171,.382,-.489+j*.098],[i*.126,.52,-.478+j*.104],.025,.004)
   }
   taper(bone,[x,.106,.704],[x*.22,.208,.797],.059,.004)
   arc(t,[[x,.23,.48],[x*1.5,.125,.604],[x,.106,.704],[x*.26,.18,.777]],[.11,.096,.066,.008])
   taper(bone,[x*1.3,.121,.634],[x*.46,.163,.61],.046)
   arc(ink,[[x*.68,.424,.415],[x*1.42,.611,.54],[x*2.08,.571,.669]],[.037,.025,.017]);lamp(a,x*2.08,.571,.669,.041)
   if(k==='mm_26')for(let j=0;j<3;j++)egg(0x9ac534,x*1.31,.489,-.56+j*.109,.116,.13,.146)
   if(k==='mm_47')barrel(x,.426,-.12,.061,.342,steel)
   if(k==='mm_2c')shard(x,.492,-.498,.228,i*.63,a)
  }
  if(k==='mm_2c')lens(0,.419,.526,.096,a)
 }else if(['frogman','mm_2f','water_ghost','mm_1f','fire_ape'].includes(k)){
  const big=k==='water_ghost',ape=k==='fire_ape',burn=k==='mm_1f',gun=k==='mm_2f'
  const c=big?0x336a77:ape?0x695548:gun?0x666f3b:burn?0xa14926:0x4c7665,t=big?0x1a4147:ape?0x44322b:0x303d40,a=ape||burn?fire:ice
  // Deep pressure helmet, breathing hoses and segmented reinforced suit.
  egg(t,0,.657,0,.53,.657,.398);panel(steel,0,.507,0,.492,.127,.396)
  egg(c,0,.852,0,.738,.568,.491)
  for(let j=0;j<3;j++)panel(j===0?edge:ink,0,.551+j*.094,.196,.295+j*.038,.092,.147)
  for(let i of pair){
   const x=i*.172,foot=[x*1.51,.103,.023]
   arc(t,[[x,.475,0],[x*1.35,.291,.111],foot],[.25,.212,.15])
   egg(c,x*1.37,.281,.154,.205,.207,.158)
   panel(dark,x*1.54,.078,.083,.24,.15,.36)
   for(let j=-1;j<2;j++)taper(ape?bone:c,[x*1.55+.059*j,.082,.181],[x*1.61+.09*j,.032,.383],.082,.023)
   const hand=[i*(ape?.545:.41),ape?.136:.565,.295],joint=[i*(ape?.57:.493),.736,.055]
   arc(t,[[i*.286,.962,0],joint,hand],[.286,.233,.17])
   egg(c,i*.358,.986,0,.297,.311,.387)
   taper(ape?c:steel,joint,hand,ape?.349:.24,.216)
   egg(t,...hand,.234,.238,.235)
   for(let j=-1;j<=1;j++)dot(ape?steel:edge,hand[0]+j*.059,hand[1]-.047,.391,.062,.127,.072)
   const bx=i*.166
   disk(ape?red:brass,bx,.887,-.247,.247,.669,.247)
   for(let j of [-1,1]){egg(steel,bx,.887+j*.329,-.247,.24,.159,.24);disk(dark,bx,.89+j*.217,-.247,.273,.054,.273)}
   path(ink,[[bx,.701,-.313],[i*.344,.627,-.224],[i*.362,.845,.232],[i*.142,1,.308]],.048)
   if(big){
    for(let j=0;j<3;j++)shard(i*(.269+j*.073),1.064,-.076,.407-.068*j,i*(.36+.23*j))
    for(let j=0;j<3;j++)taper(c,[i*.199,1.05+j*.068,.095],[i*(.49-j*.047),1.03+j*.148,-.06],.088)
   }
  }
  if(ape){
   egg(t,0,1.061,.186,.47,.432,.396);egg(0x967057,0,.98,.372,.369,.249,.197)
   egg(dark,0,1.051,.425,.196,.088,.075)
   for(let i of pair){lamp(fire,i*.106,1.121,.356,.071,.046,.049);taper(bone,[i*.109,.912,.451],[i*.087,1.005,.486],.035)}
   for(let j=-2;j<=2;j++)taper(t,[j*.054,1.202,.171],[j*.066,1.34-.027*abs(j),.106],.078)
  }else{
   for(let i of pair){
    // Shoulder plates, webbing and articulation rings
    panel(big?0x456371:steel,i*.362,1.01,-.023,.306,.211,.428,.34)
    for(let j=0;j<4;j++)dot(edge,i*(.261+.061*j),1.02,.179,.025,.025,.025)
    for(let j=0;j<3;j++)box(big?brass:ink,i*.36,.971+.029*j,.183,.115,.016,.014)
    panel(0x584837,i*.224,.542,.164,.139,.144,.072);box(edge,i*.224,.561,.205,.048,.03,.015)
    for(let j=0;j<4;j++)disk(j%2?ink:edge,i*.406,.637+j*.033,.254-j*.037,.215,.024,.216,.72)
    for(let j=0;j<3;j++)box(j?edge:dark,i*.243,.188+j*.025,.151,.127,.014,.024)
    if(big)arc(steel,[[i*.228,1.176,.076],[i*.311,1.242,.04],[i*.364,1.518,-.049]],[.107,.086,.004])
   }
   egg(steel,0,1.158,.074,.437,.453,.439);egg(dark,0,1.175,.159,.431,.307,.362)
   if(big){
    // Angled diving mask, shoulder pressure plates, articulated greaves and tubular feed.
    panel(0x22454b,0,1.216,.197,.471,.242,.34,.46)
    for(let i of pair){
     const q=i*.251
     taper(0x315661,[i*.203,1.286,.284],[i*.158,1.005,.339],.143,.066,5)
     taper(steel,[i*.247,1.278,.194],[i*.266,.946,.08],.089,.027,6)
     for(let j=0;j<3;j++){
      panel(j===0?steel:0x294b51,i*(.408+.024*j),1.063-j*.072,-.013,.334-j*.032,.099,.446,.29)
      panel(j===2?ink:0x37555c,q,.376-j*.091,.131,.236-j*.017,.133,.195,.27)
      box(edge,q,.393-j*.091,.228,.098,.012,.019)
      dot(brass,.17*i,1.118+j*.039,.372,.022,.022,.022)
     }
     for(let j=0;j<4;j++)box(j===3?brass:steel,i*.456,1.05-j*.027,.208,.119,.012,.021,0,0,i*.31)
     arc(ink,[[i*.13,1.041,.382],[i*.218,.964,.409],[i*.259,.857,.372],[i*.283,.803,.105]],[.062,.069,.061,.049])
     panel(0x395a62,i*.157,.86,.222,.221,.198,.237,.41)
     for(let j=0;j<3;j++)box(ink,i*.159,.815+j*.043,.34,.138,.021,.032,0,0,i*.16)
     box(dark,i*.115,1.204,.369,.211,.082,.042,0,0,i*.22)
     box(ice,i*.115,1.204,.394,.159,.014,.019,0,0,i*.22,true)
     taper(0x28444f,[i*.055,1.113,.362],[i*.065,.877,.381],.092,.012)
    }
    for(let j=0;j<4;j++)disk(j===3?brass:steel,-.417,.66,.421+j*.064,.196,.196,.028,PI/2)
    egg(ink,0,1.145,.11,.533,.521,.473);egg(c,0,1.265,.079,.522,.304,.508)
    for(let i of pair){
     box(steel,i*.103,1.149,.364,.144,.024,.029,0,i*.31,i*.23)
     taper(bone,[i*.136,1.07,.314],[i*.097,.922,.394],.066)
     for(let j=0;j<2;j++)shard(i*(.042+j*.089),1.34,.076,.23+j*.049,i*.32)
    }
    barrel(-.416,.66,.168,.157,.516,0x41646a,a)
    for(let j=-1;j<=1;j++)taper(steel,[.407+j*.041,.579,.325],[.416+j*.103,.652,.775],.068,.009)
    lens(0,.865,.259,.177,ice)
   }else{
    if(burn||gun){
     panel(burn?red:0x5c583d,0,1.286,.097,.501,.246,.493)
     box(dark,0,1.203,.336,.374,.152,.072)
     box(burn?0xffaf31:0x9ce8bf,0,1.218,.378,.298,.047,.016,0,0,0,true)
     for(let i of pair)disk(ink,i*.192,1.113,.278,.128,.122,.151,0,0,PI/2)
     if(burn){
      arc(dark,[[-.184,.673,-.332],[-.458,.34,-.171],[-.619,.41,.242],[-.427,.623,.487]],[.098,.083,.086,.073])
      barrel(-.406,.644,.367,.14,.482,red,fire)
      for(let j=0;j<4;j++)disk(ink,-.406,.644,.548+j*.051,.176,.176,.027,PI/2)
     }
    }else for(let i of pair)lens(i*.097,1.211,.303,.134,a)
    barrel(-.408,.644,.256,gun?.068:.114,gun?.671:.45,burn?red:steel,burn)
    if(!burn&&!gun){for(let i of pair)egg(c,i*.143,1.3,.117,.165,.164,.179)}
    if(gun)box(ink,-.412,.521,.53,.083,.236,.108,.25)
   }
   lens(0,1.071,.321,.116,a)
  }
 }else if(['mm_1d','mm_24','mm_1e','mm_20','slime','mm_38'].includes(k)){
  const c=k==='mm_24'?0x7d509b:k==='mm_1d'?0x9b643c:k==='mm_1e'?0x587048:0x448787
  if(k==='mm_38'){
   for(let j=0;j<13;j++){let x=sin(j*2.4),z=cos(j*2.4);egg(j%2?0x527576:0x69977c,x*.283,.163,z*.268,.374,.322+.17*sin(j*5),.38)}
   egg(c,0,.324,0,.721,.704,.728)
   for(let j=0;j<6;j++){const x=.284*sin(j*1.04),z=.249*cos(j*1.04);arc(c,[[x,.283,z],[1.56*x,.484,z],[1.32*x,.656+.143*sin(j*3.4),z*1.4]],[.174,.12,.051]);lamp(acid,1.32*x,.656+.143*sin(j*3.4),z*1.4,.072)}
   lens(0,.407,.3,.28,acid)
  }else if(k==='slime'||k==='mm_20'){
   const worm=k==='slime'
   if(!worm)legs(steel,5,.44,.21,0,.76)
   for(let j=-4;j<=4;j++){
    let y=worm?.169+max(0,j)*.09:.237
    egg(worm?0x793c3f:ink,0,y,j*.111,.398,.319,.272)
    egg(worm?0xb37048:steel,0,y+.041,j*.11,.437,.277,.196)
    for(let i of pair)taper(worm?bone:brass,[i*.173,y+.026,j*.112],[i*.269,y+.19,j*.11-.061],.071)
   }
   if(worm){egg(0x4f2533,0,.526,.509,.42,.379,.198);for(let j=0;j<14;j++)taper(bone,[.178*sin(j*.449),.526+.165*cos(j*.449),.556],[.092*sin(j*.449),.526+.088*cos(j*.449),.711],.065)}
   else for(let i of pair)lens(i*.107,.252,.52,.103,fire)
  }else if(k==='mm_1e'){
   egg(c,0,.311,0,.813,.489,.992)
   for(let i of pair)for(let j of pair){
    panel(0x4a5533,i*.361,.12,j*.29,.227,.232,.252)
    for(let q=-1;q<=1;q++)taper(bone,[i*.391+q*.052,.077,j*.29+.075],[i*.418+q*.061,.013,j*.29+.183],.053)
    disk(steel,i*.337,.189,j*.289,.222,.059,.215)
   }
   egg(c,0,.216,.54,.319,.344,.334)
   for(let i of pair)lamp(fire,i*.119,.254,.639,.066)
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)p('nut',0x807143,i*.211,.488-.051*(i*i+j*j),j*.263,.28,.127,.303)
   for(let j=0;j<12;j++)panel(0x706140,.397*sin(j*tau/12),.293,.451*cos(j*tau/12),.163,.102,.174)
   egg(rubber,0,.619,0,.36,.36,.36);disk(brass,0,.789,0,.102,.061,.102);path(edge,[[0,.805,0],[0,.893,0],[.092,.926,0]],.029);lamp(fire,.092,.926,0,.059)
  }else{
   egg(0x736353,0,.168,0,.56,.325,1.232);egg(c,0,.35,.43,.442,.546,.368,-.41)
   disk(c,0,.494,-.111,.506,.818,.818,0,0,PI/2)
   for(let i of pair){
    const path1=[]
    for(let j=0;j<42;j++){let r=.395-j*.0088;path1.push([i*.254,.498+sin(j*.341)*r,-.111+cos(j*.341)*r])}
    path(k==='mm_24'?0xcca1c0:brass,path1,.055)
    s(c,[i*.127,.534,.49],[i*.217,.836,.621],.043)
    lens(i*.217,.836,.621,.116,k==='mm_24'?acid:ice)
    if(k==='mm_24')for(let j=0;j<4;j++)dot(0xadcf45,i*.243,.192,.258-j*.168,.102,.079,.089)
   }
  }
 }else if(['mm_22','mm_25','mm_34','wasp'].includes(k)){
  const bee=k==='wasp',eagle=k==='mm_34',c=eagle?0x9f3029:bee?0xd49a39:k==='mm_25'?0x39728a:0x876747
  egg(ink,0,.497,0,.339,.427,.639,-.33)
  for(let j=0;j<5;j++)egg(bee&&j%2?dark:c,0,.432-j*.033,-.16-j*.077,.314-j*.031,.314-j*.029,.208-j*.014,-.49)
  taper(bee?brass:steel,[0,.33,-.471],[0,.193,-.709],.119)
  egg(eagle?bone:c,0,.65,.218,.347,.319,.331)
  egg(eagle?0xb95945:dark,0,.736,.347,.266,.249,.269)
  if(eagle){
   egg(0x9b4a31,0,.838,.351,.243,.417,.229);egg(0xb75335,0,1.037,.439,.277,.236,.272)
   arc(brass,[[0,1.033,.471],[0,1.008,.669],[0,.887,.672]],[.186,.094,.006])
   for(let i of pair)lens(.087*i,1.066,.513,.079,fire)
  }else if(!bee)arc(brass,[[0,.724,.417],[0,.704,.579],[0,.634,.567]],[.159,.067,.006])
  for(let i of pair){
   if(!eagle)lens(.086*i,.754,.419,.084,bee?acid:fire)
   if(bee){
    path(dark,[[i*.058,.796,.408],[i*.123,.954,.434],[i*.216,.998,.443]],.019)
    for(let j=0;j<2;j++){
     const d=.246-j*.305
     egg(j?0x658f99:0x96c6bf,i*.517,.769-j*.097,d-.184,.924,.035,.297,.23,i*(.287+j*.439),i*.228)
     for(let a of [-1,0,1])s(steel,[i*.057,.626,.123],[.91*i,.86-j*.098,d-.325+.083*a],.012)
    }
    for(let j=-1;j<=1;j++)arc(dark,[[.106*i,.386,j*.083],[i*.28,.278,.179*j],[i*.228,.161,.193*j-.076]],[.057,.039,.009])
   }else{
    const bend=[i*.461,.826,.058],end=[1.04*i,.99,-.239]
    arc(steel,[[.101*i,.613,.067],bend,end],[.186,.124,.019])
    for(let j=0;j<12;j++){
     const r=j/11
     const A=[i*(.149+.858*r),.643+.333*r,.122-.314*r],B=[i*(.219+1.063*r),.434+.44*r,-.362-.246*r+.251*r*r]
     taper(j%3?c:ink,A,B,.144,.016,6);taper(edge,A,[B[0],B[1]+.027,B[2]],.026,.004)
    }
    s(brass,[.123*i,.42,-.024],[i*.132,.238,.072],.049)
    for(let j=-1;j<=1;j++)taper(brass,[.132*i,.24,.072],[.14*i+.053*j,.165,.193],.042)
    if(k==='mm_22'){
     box(0x955431,.211*i,.434,-.057,.126,.176,.649,-.087)
     box(steel,.211*i,.466,.234,.139,.167,.407)
     box(dark,.211*i,.339,.334,.094,.232,.128,-.25)
     barrel(i*.211,.471,.334,.085,.692,ink)
    }else if(eagle){
     barrel(i*.256,.475,-.053,.091,.517,ink)
     for(let j=0;j<7;j++)taper(bone,[i*.146,.737-j*.019,.094],[i*(.263-.019*j),.812-.048*j,.231],.078)
    }else{
     for(let j=0;j<5;j++)panel(j%2?ink:c,i*(.258+.172*j),.756+j*.054,.029-j*.061,.243,.093,.251)
     for(let j=0;j<3;j++)shard(i*(.053+.075*j),.781,.269,.293-j*.039,i*.52)
     lens(i*.262,.713,.129,.127,ice)
    }
   }
  }
 }else if(k==='dog'||k==='mm_2d'||k==='mm_29'){
  const hip=k==='mm_29',c=hip?0x586268:k==='dog'?0x845338:0x494e38
  egg(ink,0,.441,0,hip?.823:.436,.484,1.124)
  for(let j=0;j<4;j++)panel(c,0,.49,(j-1.5)*.218,hip?.826:.443,.424,.268)
  for(let i of pair){
   for(let j of pair){
    let x=i*(hip?.333:.192)
    let a=[x,.486,j*.343],b=[x*1.35,.242,j*.225],d=[x*1.24,.083,j*.31]
    arc(steel,[a,b,d],[.219,.132,.103]);egg(c,...a,.259,.296,.278)
    disk(edge,b[0],b[1],b[2],.162,.124,.124,0,0,PI/2);panel(ink,...d,.184,.154,.265)
    for(let q=-1;q<=1;q++)taper(bone,[d[0]+q*.042,.069,d[2]+.076],[d[0]+q*.057,.006,d[2]+.188],.055)
   }
   for(let j=0;j<3;j++)box(steel,i*(hip?.407:.221),.539,-.373+j*.159,.049,.164,.112)
   for(let j=0;j<6;j++)dot(brass,i*(hip?.439:.251),.532,-.404+j*.082,.019,.024,.024)
   if(hip)egg(c,i*.268,.789,.494,.165,.191,.161)
   else taper(c,[i*.096,.705,.447],[i*.156,.995,.373],.139)
  }
  egg(c,0,.592,.481,hip?.761:.423,.415,.415)
  egg(ink,0,.377,.733,hip?.704:.327,.157,.336)
  egg(c,0,.541,.718,hip?.734:.322,.25,.354)
  for(let i of pair){
   const x=i*(hip?.216:.122)
   lens(x,.701,.599,.081,fire)
   egg(rubber,x*.718,.608,.854,.071,.063,.051)
   taper(bone,[x,.384,.817],[x*1.21,.548,.864],hip?.076:.038)
  }
  arc(steel,[[0,.512,-.51],[0,.634,-.76],[0,.796,-.843]],[.081,.059,.024])
  if(k==='mm_2d') {
   panel(steel,0,.824,-.209,.643,.263,.616)
   for(let i of pair){
    panel(c,i*.202,.907,.069,.379,.432,.122)
    barrel(.177*i,.94,-.199,.177,1.381,0x7d6638,fire)
    for(let j=0;j<2;j++)box(bone,.32*i,.894+.058*j,.131,.103,.029,.022)
   }
  }
  else barrel(0,.838,-.402,hip?.164:.114,1.159,steel)
 }else if(['mm_35','king','mm_2b','cupboard_alien'].includes(k)){
  const crab=k==='king'||k==='mm_35',boss=k==='king',alien=k==='cupboard_alien',c=boss?0x9b3521:alien?0x65517b:crab?0xa45331:0x48766d
  if(crab){
   legs(steel,4,.893,.31,-.121,.539)
   egg(dark,0,.389,0,.913,.384,.798)
   for(let j=0;j<3;j++)panel(j===1?ink:c,0,.408+j*.071,0,1.119-j*.128,.19,.823-j*.095,.45)
   for(let i of pair){
    const a=[i*.486,.425,0],b=[i*.786,.338,.285],d=[i*.684,.574,.518]
    arc(steel,[a,b,d],[.159,.192,.182]);egg(c,...d,.372,.311,.412)
    for(let j of pair)arc(c,[[d[0],.581+.081*j,.57],[i*.67,.591+.167*j,.804],[i*.543,.612+.041*j,.998]],[.204,.135,.012])
    for(let j=0;j<3;j++)taper(brass,[i*.445,.433,-.28+j*.21],[i*.611,.603,-.34+j*.21],.123)
    lens(.208*i,.482,.393,.11,fire)
    if(boss) {barrel(i*.194,.739,-.253,.126,.844,edge,ice);shard(i*.326,.546,-.183,.382,i*.43)}
   }
   if(!boss)lens(0,.47,.396,.157,ice)
   else for(let j=-2;j<=2;j++)taper(brass,[j*.078,.566,-.127],[j*.088,.968-.086*abs(j),-.158],.103)
  }else{
   if(!alien){
    treads(0x496358)
    egg(c,0,.979,-.173,.693,.773,.793,-.31)
    for(let i of pair)lens(i*.23,1.071,.066,.145,fire)
   }else{
    panel(0x503222,0,.819,-.509,1.24,1.612,.427)
    for(let j of pair){
     box(0x986641,0,.841+.794*j,-.413,1.391,.092,.638)
     box(0x865234,j*.584,.829,-.394,.113,1.542,.584)
     box(0x76472c,j*.837,.839,.106,.58,1.456,.084,.06,-j*.851,-j*.057)
     for(let h of pair)box(0x935e36,j*.87,.844+h*.35,.145,.496,.584,.047,.06,-j*.851,-j*.057)
     disk(brass,j*.992,.819,.372,.043,.223,.043)
    }
   }
   egg(c,0,alien?.968:.725,-.051,.759,alien?1.09:.645,.762)
   for(let j=0;j<8;j++){
    const x=sin(tau*j/8+.35),z=cos(tau*j/8+.35),h=j%2&&alien?1.251:.033
    const pts=[[x*.225,alien?.718:.67,z*.229],[x*.561,.642,z*.521],[x*.776,.229,z*.684],[x*.898,h,z*.847],[x*.937-.226*z,h+.093,z*.927+.226*x]]
    if(!alien){
     const pp=[pts[0],pts[1],[x*.694,.342,z*.642],[x*.814,.118,z*.769],[x*.981,.083,z*.851],[x*1.064-z*.097,.161,z*.918+x*.102],[x*1.03-z*.196,.273,z*.923+x*.213],[x*.907-z*.247,.343,z*.769+x*.26]]
     arc(c,pp,[.194,.173,.162,.154,.137,.098,.064,.016])
     for(let n=2;n<7;n++){const [a,b,d]=pp[n];dot(bone,a+.056*x,b,d+.053*z,.061,.054,.061)}
    }else arc(c,pts,[.21,.186,.107,.067,.009])
    for(let n=0;n<3;n++)dot(bone,x*(.565+n*.079),.586-.127*n,z*(.533+.054*n),.049,.043,.058)
   }
   if(alien){
    for(let i of pair){
     for(let j=0;j<5;j++)taper(ink,[i*.261,1.326-j*.11,-.061],[i*(.621-.042*j),1.675-.159*j,-.177],.156)
     for(let j=0;j<3;j++)lens(i*(.086+.089*j),1.038+j*.081,.286-j*.033,.107,acid)
     for(let j=0;j<4;j++)taper(bone,[i*(.043+.053*j),.89+.022*j,.315],[i*.112,.61+.03*j,.433],.071)
    }
    egg(dark,0,.809,.282,.439,.278,.206)
   }else{panel(steel,0,.728,.241,.521,.212,.497);barrel(0,.754,.318,.159,.675);for(let i of pair)lens(i*.146,.734,.278,.117,fire)}
  }
 }else if(['cactus_monster','mm_32','vulcan'].includes(k)){
  const flower=k==='cactus_monster',c=flower?0x47723c:k==='vulcan'?0x934737:0x697c29
  for(let j=0;j<9;j++){
   let x=sin(tau*j/9),z=cos(tau*j/9)
   arc(c,[[0,.407,0],[x*.287,.141,z*.254],[x*.596,.061,z*.57]],[.191,.172,.008])
   taper(0x677e42,[x*.181,.191,z*.156],[x*.568,.479+.19*sin(j*7),z*.527],.16)
  }
  arc(c,[[0,.173,0],[-.083,.551,-.12],[0,.934,.072]],[.37,.21,.267])
  egg(c,0,.873,.031,.706,.672,.643)
  if(flower){
   for(let j=0;j<13;j++){
    const x=sin(tau*j/13),y=cos(tau*j/13)
    egg(j%2?0xb03e2c:0xe27439,x*.408,.924+y*.407,.263,.237,.503,.147,0,0,-tau*j/13)
    taper(bone,[x*.263,.921+y*.263,.356],[x*.131,.921+y*.131,.482],.082)
   }
   egg(0x471d2d,0,.92,.315,.536,.536,.216);lamp(acid,0,.911,.429,.124)
  }else{
   for(let i of pair)for(let j=0;j<4;j++)egg(k==='vulcan'?red:0xb0cf47,i*.261,.678+j*.114,-.019,.247,.261,.271)
   if(k==='mm_32'){
    barrel(0,.943,.166,.157,.591,steel,acid)
    taper(edge,[0,.943,.729],[0,.943,1.237],.076,.018)
    for(let i of pair){
     egg(0x91ab23,i*.306,.937,.121,.303,.563,.361)
     for(let j=0;j<3;j++)disk(dark,i*.306,.798+.134*j,.121,.327,.039,.362)
     path(steel,[[i*.279,1.134,.169],[i*.234,1.24,.34],[i*.071,.967,.513]],.054)
    }
   }else barrel(0,.943,.166,.244,.597,steel,fire)
   for(let j=0;j<6;j++)taper(bone,[.173*sin(j*tau/6),.957+.178*cos(j*tau/6),.217],[.152*sin(j*tau/6),.957+.146*cos(j*tau/6),.493],.081)
  }
 }else if(['factory_eye','factory_guard','factory_hypno','factory','dike','core','aerial'].includes(k)){
  const mother=k==='factory',hive=k==='aerial',core=k==='core',guard=k==='dike',hyp=k==='factory_hypno',c=hive?0xb66930:core?0x3d6374:guard?0x644949:mother?0xc5822c:0x627276
  if(core||hive){
   for(let j=0;j<8;j++){
    const x=sin(tau*j/8),z=cos(tau*j/8)
    arc(ink,[[.161*x,.841,z*.161],[.448*x,.263,.448*z],[x*.551,.005,z*.551]],[.18,.143,.083])
    if(core){taper(c,[x*.399,.341,z*.399],[x*.461,1.343,z*.461],.151,.039);shard(x*.437,.526,z*.437,.354,x*.08)}
   }
   for(let j=0;j<6;j++)p('nut',j%2?c:ink,0,.256+j*.176,0,.821,.178,.821)
   if(hive){
    for(let j=0;j<6;j++)for(let n=0;n<11;n++){
     const a=(n+.5*(j%2))*tau/11,x=sin(a),z=cos(a),r=.431+.081*sin(j*.623)
     s(brass,[.265*x,.331+j*.148,.265*z],[r*x,.331+j*.148,r*z],.218,'pin')
     s(dark,[r*x,.331+j*.148,r*z],[(r+.01)*x,.331+j*.148,(r+.01)*z],.169,'pin')
     if((j+n*3)%5===0)lamp(0xffb138,(r+.017)*x,.331+j*.148,(r+.017)*z,.078)
    }
    for(let i of pair)arc(ink,[[.156*i,1.171,0],[i*.273,1.39,.043],[i*.477,1.491,.007]],[.077,.05,.013])
   }else{
    egg(0x27364f,0,.821,0,.705,.739,.705)
    for(let j=0;j<3;j++)p('tire',j===0?ice:brass,0,.808,0,1.314-j*.078,1.314-j*.078,j?.231:.093,PI/2-.3*j,0,j*.57,false)
    shard(0,1.107,0,.69);lens(0,.815,.375,.343,ice)
   }
  }else if(k==='factory_eye'||hyp){
   egg(ink,0,.497,0,.698,.698,.618)
   if(hyp){
    for(let j=0;j<4;j++)p('tire',j%2?0xab7aff:brass,0,.505,.249+j*.044,.926-j*.177,.926-j*.177,.156,0,0,0,!!(j%2))
    for(let i of pair)for(let j=0;j<4;j++)taper(c,[i*.127,.447,0],[i*(.509-j*.086),.514+j*.241,-.109],.149)
   }else{panel(c,0,.735,-.013,.711,.237,.607);for(let i of pair){disk(steel,i*.378,.506,0,.141,.296,.296,0,0,PI/2);s(ink,[i*.377,.522,0],[i*.477,.934,.025],.026);lamp(fire,i*.477,.934,.025,.066)}}
   lens(0,.50,hyp?.348:.21,hyp?.193:.403,hyp?0xea7aff:fire)
   for(let j=0;j<3;j++)disk(j===1?brass:steel,0,.211-j*.055,0,.419-j*.058,.061,.419-j*.058)
  }else{
   for(let i of pair){
    panel(steel,.267*i,.114,.046,.327,.226,.501)
    s(ink,[i*.253,.122,0],[i*.207,.567,.002],.23)
    panel(c,i*.243,.332,.116,.269,.379,.244)
   }
   panel(ink,0,.624,0,.723,.474,.483);panel(c,0,.761,0,.793,.407,.56)
   panel(steel,0,1.028,0,.382,.309,.364)
   box(dark,0,1.066,.171,.341,.099,.059);box(fire,0,1.067,.206,.221,.043,.025,0,0,0,true)
   for(let i of pair){
    panel(c,i*.443,.873,0,.317,.344,.476)
    for(let j=0;j<3;j++)box(ink,i*.441,.812+j*.064,.232,.161,.023,.019)
    const end=[i*.592,.51,.251]
    s(steel,[i*.452,.846,.002],end,.216);egg(dark,...end,.244,.261,.254)
    if(mother){
     for(let a of [-1,1]){
      let x=i*(a===1?.684:.284),y=a===1?1.471:.462
      arc(steel,[[i*.393,.763,-.06],[i*.866,y,-.132],[x,y-.109,.413]],[.176,.122,.102])
      for(let q of pair)arc(brass,[[x,y-.109,.413],[x+.086*q,y-.111,.505],[x+.061*q,y-.134,.635]],[.079,.05,.018])
     }
    }else if(guard){panel(steel,i*.624,.494,.357,.396,.977,.174);for(let j of pair)box(brass,i*.624,.506+j*.306,.45,.308,.057,.027);barrel(i*.496,.995,.173,.133,.514)}
    else barrel(end[0],.521,.208,.157,.425)
   }
   lens(0,.778,.269,.128,mother?fire:ice)
  }
 }else if(k==='ferry'){
  for(let j=0;j<3;j++)panel([dark,red,ink][j],0,.099+j*.108,0,.766+.044*j,.184,1.499+.076*j,.32)
  panel(0xa48362,0,.482,.032,.561,.348,.794);panel(steel,0,.773,.149,.499,.287,.498)
  panel(red,0,.926,.149,.548,.066,.534)
  for(let j=-1;j<2;j++)box(dark,.147*j,.781,.399,.116,.121,.015)
  for(let i of pair){
   disk(ink,.184*i,.75,-.312,.132,.696,.132);disk(red,.184*i,1.068,-.312,.137,.063,.137)
   for(let j=-2;j<3;j++)p('tire',rubber,i*.431,.296,j*.252,.227,.227,.196,0,PI/2)
   for(let j=-2;j<3;j++)s(edge,[i*.355,.343,.281*j],[i*.355,.511,.281*j],.023)
   s(edge,[i*.355,.505,-.566],[i*.355,.505,.566],.018)
   lens(i*.163,.941,.391,.087,0xffce87)
  }
  s(steel,[0,.83,0],[0,1.326,0],.029);box(steel,0,1.206,0,.488,.022,.042)
  disk(steel,0,.446,.591,.316,.153,.316);barrel(0,.526,.561,.125,.41)
 }else if(['mm_30','mm_27','mm_37','south','hangar'].includes(k)){
  const c=k==='mm_30'?0x626650:k==='south'?0x884532:k==='hangar'?0xb77b2e:k==='mm_27'?0x506459:0x4a5562
  treads(c,k==='mm_37')
  if(k==='hangar'){
   panel(steel,0,.697,-.127,.624,.393,.812)
   for(let i of pair){box(dark,i*.142,.782,.284,.253,.155,.03);s(brass,[i*.349,.36,.096],[i*.416,.296,.786],.105);lens(i*.361,.905,-.083,.104,fire)}
   for(let j=-5;j<=5;j++){box(c,j*.114,.281,.845-abs(j)*.026,.114,.43,.105,-.33);taper(steel,[j*.114,.122,.917-abs(j)*.026],[j*.114,.017,1.026-abs(j)*.026],.122)}
   barrel(0,.985,-.088,.111,.823)
  }else if(k==='mm_30'){
   panel(ink,0,.666,-.213,.868,.377,.74)
   panel(c,0,.727,-.205,.916,.438,.805)
   for(let i of pair){
    for(let j=0;j<4;j++){
     panel(steel,i*.456,.681,-.46+j*.16,.054,.213,.151)
     dot(edge,i*.481,.72,-.46+j*.16,.027,.03,.03)
    }
    disk(ink,i*.239,.95,-.342,.21,.053,.21)
    box(bone,i*.316,.721,.203,.071,.182,.033,0,0,-.26)
   }
   panel(steel,0,.707,.163,.434,.408,.281);barrel(0,.718,.237,.173,1.22,c)
   box(ink,0,.732,1.373,.279,.214,.173)
   for(let j of pair)box(rubber,j*.141,.727,1.371,.018,.123,.094)
  }else{
   const heavy=k==='south'
   disk(ink,0,.541,-.062,.682,.083,.682)
   panel(c,0,.69,-.091,.765,heavy?.421:.304,.736,.42)
   for(let i of pair){
    panel(steel,i*.353,.724,-.126,.14,.19,.473)
    for(let j=0;j<3;j++)disk(ink,i*.336,.699,.095+.039*j,.075,.075,.114,PI/2)
    if(heavy)barrel(i*.155,.731,.121,.173,.918,edge,fire)
   }
   if(!heavy)barrel(0,.726,.157,k==='mm_37'?.073:.151,k==='mm_30'?1.429:k==='mm_37'?.508:.896,c)
   panel(dark,0,heavy?.925:.865,-.041,.286,.152,.235)
   lens(0,heavy?.936:.877,.062,.106,fire)
   s(steel,[-.264,.72,-.281],[-.264,1.197,-.317],.014)
  }
 }else if(['mm_23','hopper','mm_31','mm_2e','mm_33','polytan'].includes(k)){
  const ancient=k==='mm_23',chem=k==='mm_33',hot=k==='polytan'||k==='mm_2e',c=ancient?brass:hot?red:chem?0x65783b:0x5f6458
  for(let i of pair){
   const x=i*.35
   s(steel,[x*.76,.336,.056],[x*1.21,.042,-.776],.088);panel(ink,x*1.21,.039,-.763,.125,.078,.219)
   if(ancient||k==='mm_31'){
    p('tire',ancient?0x885330:steel,x,.317,0,.637,.637,.469,0,PI/2)
    for(let j=0;j<10;j++)s(c,[x,.316,0],[x,.316+.271*sin(j*tau/10),.271*cos(j*tau/10)],.032)
   }else disk(rubber,x,.246,0,.156,.488,.488,0,0,PI/2)
   disk(steel,x,.289,0,.18,.208,.208,0,0,PI/2);disk(c,x,.29,0,.217,.121,.121,0,0,PI/2)
   if(hot){
    disk(c,x*.737,.618,-.272,.207,.652,.207);egg(edge,x*.737,.938,-.272,.193,.113,.193)
    for(let j of pair)disk(ink,x*.737,.619+.167*j,-.272,.231,.046,.231)
    path(ink,[[x*.737,.958,-.272],[x*.893,1.038,-.087],[x*.551,.541,.136]],.05)
   }else if(!ancient&&!chem)panel(c,x*.662,.526,.108,.278,.531,.119)
  }
  panel(steel,0,.371,-.062,.604,.228,.457)
  if(chem){
   egg(c,0,.654,-.261,.819,.813,.77)
   for(let j of [-1,0,1])disk(ink,0,.667+j*.157,-.261,.858-.069*abs(j),.036,.813-.061*abs(j))
   disk(steel,0,1.052,-.261,.349,.081,.349)
   for(let i of pair){
    path(brass,[[i*.086,1.053,-.25],[i*.216,1.184,-.151],[i*.328,.792,.234],[i*.118,.546,.352]],.058)
    lens(i*.224,.756,-.009,.134,acid)
   }
  }
  if(k==='polytan')for(let i of pair)barrel(.098*i,.52,.026,.109,.911,c,true)
  else barrel(0,.539,-.171,ancient?.247:k==='mm_2e'?.257:.169,ancient?.866:k==='hopper'?1.431:1.129,c,chem?acid:hot)
  if(!ancient)lens(0,.741,-.009,.101,fire)
 }else throw Error('Unmapped enemy '+k)
 })
}
function fieldEnemy13(id,width){
 const o=fauna13(id),box=new T.Box3().setFromObject(o),size=box.getSize(new V()),center=box.getCenter(new V())
 const wrap=new T.Group();wrap.add(o)
 o.position.set(-center.x,-box.min.y,-center.z);wrap.scale.setScalar(width/max(size.x,size.z))
 return wrap
}
function mountHunts13(){
 for(const [key,v] of Object.entries(contracts)){
  if(v.map===1||v.map>=240)continue
  const area=lands[v.map],pt=area.points.find(p=>p.id==='boss'||p.id==='hunt')
  if(!pt)throw Error('unplaced contract '+key)
  const id=resolve13({contract:key},v.group[0],0)
  const marker=pt.hunt13=new T.Group()
  pt.name=v.boss;pt.huntKey13=key;area.scene.add(marker);marker.position.set(pt.x,.02,pt.z)
  if(key==='north'){
   for(let j=0;j<4;j++){
    const unit=fieldEnemy13(id,.64);unit.position.set(j%2?.358:-.358,0,j<2?.362:-.362);marker.add(unit)
   }
  }else marker.add(fieldEnemy13(id,1.58))
 }
}
