// Local +Z. Castings, cylinders and plumbing are batched once for each prototype.
function sculpt15(k){
 const model=foundry10('11/fauna/r15/'+k,(p,s,line,loft)=>{
 const coal=0x171b20,oil=0x292e31,steel=0x4b5961,iron=0x7a8383,wear=0xc4b79a,bronze=0xb07942,rust=0x873926,
 red=0xac4429,oxide=0x614337,clay=0xb98b55,ivory=0xf3dca3,cyan=0x67e7ff,lava=0xff7528,side=[-1,1]
 const block=(...a)=>p('slab',...a),egg=(...a)=>p('oval',...a),disc=(...a)=>p('rim',...a)
 function shell(c,x,y,z,w,h,d,t=.74,shift=0){
  const ring=(dy,r,z0)=>[[-.69,1],[.69,1],[1,.49],[1,-.63],[.57,-1],[-.57,-1],[-1,-.63],[-1,.49]].map(([u,v])=>[x+u*w*r/2,y+dy*h,z+z0+v*d*r/2])
  loft(c,[ring(-.5,.78,0),ring(-.26,1,0),ring(.21,.98,0),ring(.5,t,shift)])
 }
 function curve(c,nodes,rs,count=11,sides=8){
  const path=new T.CatmullRomCurve3(nodes.map(v=>new V(...v))),frames=path.computeFrenetFrames(count,false),rings=[]
  for(let j=0;j<=count;j++){
   const t=j/count,f=t*(rs.length-1),h=floor(f),r=(rs[h]+((rs[h+1]??rs[h])-rs[h])*(f-h))*.5
   const o=path.getPointAt(t)
   rings.push(Array.from({length:sides},(_,a)=>o.clone().addScaledVector(frames.normals[j],r*cos(2*PI*a/sides)).addScaledVector(frames.binormals[j],r*sin(2*PI*a/sides)).toArray()))
  }
  // Index each wall by its own tangent so bent tendrils never turn inside out.
  const g=new T.BufferGeometry(),idx=[]
  g.setAttribute('position',new T.Float32BufferAttribute(rings.flat(2),3))
  for(let j=0;j<count;j++)for(let i=0;i<sides;i++){
   const a=j*sides+i,b=j*sides+(i+1)%sides
   idx.push(a,b,b+sides,a,b+sides,a+sides)
  }
  g.setIndex(idx);g.computeVertexNormals();p(g,c,0,0,0,1,1,1)
  return path
 }
 function pin(x,y,z,r=.023,c=wear){p('pin',c,x,y,z,r,r,r*.7,PI/2)}
 function port(x,y,z,d,l,col=cyan){
  for(const [a,w,t,c] of [[0,1,.43,coal],[.22,.94,.24,bronze],[.36,.78,.15,steel],[.44,.65,.14,coal]])disc(c,x,y,z+a*d,w*d,w*d,t*d,PI/2)
  p('bolt',col,x,y,z+.51*d,d*.54,l||d*.54,d*.19,0,0,0,true)
 }
 function barrel(...args){recordBarrel(k,...args)}
 function ram(A,B,r,c){
  const pt=t=>A.map((v,i)=>v+(B[i]-v)*t)
  s(iron,A,B,r*.62);s(c,A,pt(.62),r)
  for(const t of [.06,.52,.8])s(t===.8?bronze:oil,pt(t),pt(t+.072),r*1.15)
  for(const P of [A,B])egg(oil,...P,r*1.4,r*1.38,r*1.4)
 }
 function bottle(x,y,z,r,h,c){
  disc(c,x,y,z,r,h,r)
  for(let j of side){
   egg(c,x,y+j*h*.5,z,r,r*.76,r)
   disc(coal,x,y+j*h*.35,z,r*1.05,h*.085,r*1.05)
   disc(iron,x,y+j*h*.35,z,r*1.08,h*.028,r*1.08)
  }
  disc(bronze,x,y+h*.5+r*.32,z,r*.43,.097,r*.43)
 }
 const brass=0xb59157,teal=0x456b74,slate=0x263945,russet=0x732b20,cream=0xd6cdb0,pale=0x89a7aa,amber=0xffb530
 const bolt=(c,...a)=>p('bolt',c,...a)
 const lamp=(c,x,y,z,w,h,d)=>p('bolt',c,x,y,z,w,h,d,0,0,0,true)
 const strip=(c,a,b,r)=>s(c,a,b,r,'pin')
 // Repeated chamfered tiles are built in local axes, then baked once.
 function tile(c,x,y,z,w,h,d,yaw=0,pitch=0){
  const mat=new T.Euler(pitch,yaw,0,'YXZ')
  const ring=(v,u)=>[[-.68,1],[.68,1],[1,.51],[1,-.54],[.68,-1],[-.68,-1],[-1,-.54],[-1,.51]].map(([a,b])=>new V(a*u*w/2,v*h,b*u*d/2).applyEuler(mat).add(new V(x,y,z)).toArray())
  loft(c,[ring(-.5,.79),ring(-.13,1),ring(.21,1),ring(.5,.76)])
 }
 function ribbed(c,points,r,n){
  const pipe=curve(c,points,[r,r*.81],n+2)
  for(let j=0;j<n;j++)s(j%3?oil:bronze,pipe.getPointAt(j/n).toArray(),pipe.getPointAt((j+.46)/n).toArray(),r*(1.14-.145*j/n))
 }
 if(k==='mammoth'){
  // Cryogenic dredger. Its intake is articulated and its ears are cooling ducts.
  shell(slate,0,.408,-.082,.713,.292,.847)
  for(let j=0;j<5;j++){
   const z=-.406+j*.142
   tile(j%2?pale:teal,0,.572+.046*sin(j*.781),z,.672,.185,.191,0,-.072)
   for(let i of side)block(steel,.322*i,.514,z,.042,.163,.126)
  }
  shell(oil,0,.535,.315,.507,.492,.406)
  shell(teal,0,.652,.359,.462,.328,.362,.68,-.036)
  for(let i of side){
   const x=i*.297
   bottle(x,.689,-.221,.124,.309,teal)
   bottle(x,.707,-.064,.098,.251,steel)
   curve(brass,[[x,.893,-.221],[x,.929,-.162],[x,.891,-.045],[x,.831,-.064]],[.024,.025],8)
   ribbed(oil,[[x,.698,-.217],[i*.437,.611,.054],[i*.327,.528,.219],[i*.215,.505,.361]],.039,11)
   for(let j=0;j<5;j++){
    const a=j*.015
    tile(j===4?steel:pale,.311*i,.476+j*.071,.311-a,.258+.028*sin(j),.088,.101,-i*.521,.033)
    block(coal,.343*i,.488+j*.071,.352-a,.138,.011,.029,.182,-i*.521)
    pin(i*.412,.471+.071*j,.302-a,.014)
   }
   port(i*.134,.621,.527,.086,null,cyan)
   block(slate,.13*i,.671,.561,.168,.034,.042,.021,0,-i*.22)
   curve(cream,[[i*.139,.471,.436],[i*.231,.362,.628],[i*.312,.389,.829],[i*.344,.524,.909],[i*.316,.632,.964]],[.126,.096,.058,.033,.002],18,11)
   s(brass,[i*.153,.448,.467],[i*.203,.381,.546],.134,'rim')
   s(iron,[i*.176,.416,.505],[i*.193,.397,.526],.139,'rim')
   for(let j=0;j<3;j++)block(bronze,i*.152,.727-.038*j,.465+.033*j,.076,.018,.035)
   barrel(.36*i,.343,.035,.068,.521,slate)
   port(.36*i,.343,.557,.044,null,cyan)
  }
  const path=curve(oil,[[0,.566,.471],[0,.471,.636],[.012,.256,.711],[.069,.206,.823],[.074,.365,.957]],[.179,.152,.134,.117,.112],17,12)
  for(let j=0;j<11;j++){
   const a=j/11
   s(j%3?teal:pale,path.getPointAt(a).toArray(),path.getPointAt(a+.066).toArray(),.185-.058*a,'rim')
  }
  port(.074,.365,.956,.119,null,cyan)
  for(let j=0;j<4;j++)tile(j===2?brass:pale,0,.763-j*.049,.488+.046*j,.211-j*.028,.039,.116,0,-.54)
 }else if(k==='rommel'||k==='gomez'){
  const ghost=k==='rommel',c=ghost?0x3a545e:0x832a1e,b=ghost?pale:clay
  disc(oil,0,.291,0,.488,.054,.488)
  shell(c,0,.389,-.06,.636,.184,.681,.716,-.037)
  shell(steel,0,.413,.196,.291,.136,.231)
  barrel(0,.411,.212,ghost?.071:.101,ghost?.832:.613,c)
  for(let q of side){
   const x=q*.263
   for(let j=0;j<6;j++){
    const z=j*.147-.372
    block(j%2?c:steel,.333*q,.208,z,.043,.176,.139,0,0,q*.148)
    block(b,.353*q,.274,z,.014,.014,.105,0,0,q*.148)
    if(j<4){
     tile(c,q*.311,.397,.109-j*.129,.088,.131,.127,.077*q,.041)
     s(brass,[x,.407,-.119+j*.042],[q*.356,.514,-.093+j*.042],.034)
    }
   }
   for(let j=0;j<3;j++){
    const x=q*(.126+j*.071)
    block(c,x,.305,.362-j*.014,.068,.068,.178,.528,q*.148)
    pin(x,.279,.446-j*.014,.012)
   }
   port(q*.209,.361,.245,.055,null,ghost?cyan:lava)
   shell(coal,q*.16,.482,-.013,.151,.099,.182)
   if(ghost){
    barrel(.168*q,.498,.037,.039,.412,teal)
    s(iron,[.226*q,.439,-.199],[.241*q,.711+q*.029,-.253],.008)
    for(let j=0;j<3;j++)block(wear,.243*q,.398,.183-.024*j,.072,.022,.012,0,q*.758,.319)
   }else{
    for(let j=-1;j<=1;j++)barrel(.176*q+j*.046,.491,.026,.027,.314,oxide)
    bottle(q*.206,.457,-.292,.092,.231,oxide)
    curve(iron,[[q*.12,.201,.452],[q*.161,.194,.559],[q*.221,.249,.674],[q*.248,.32,.737]],[.094,.074,.042,.001])
    for(let j=0;j<4;j++){
     block(steel,q*(.036+.075*j),.172,.501-j*.014,.07,.106,.074,-.298,q*.218)
     p('gem',wear,q*(.036+.075*j),.144,.556-j*.014,.051,.137,.051,1.96)
    }
   }
  }
  disc(c,0,.488,-.171,.211,.063,.211)
  if(ghost){
   disc(iron,0,.542,-.166,.109,.092,.113)
   tile(slate,0,.589,-.154,.278,.076,.118)
   for(let j=-2;j<=2;j++)port(j*.043,.587,-.096,.033,null,cyan)
   for(let j=-2;j<=2;j++)block(steel,.053*j,.622,-.177,.017,.029,.059)
   for(let j=-3;j<=3;j++)pin(.043*j,.215,.477,.013)
  }else{
   shell(russet,0,.551,-.161,.172,.115,.186)
   port(0,.546,-.073,.084,null,lava)
   s(iron,[-.074,.537,-.243],[-.085,.823,-.271],.011)
   for(let j=0;j<4;j++)block(red,.026+.057*j,.766-.007*j,-.265-j*.027,.068,.095-.014*j,.012,0,.451,-.088)
   block(rust,-.044,.764,-.256,.109,.093,.012)
   for(let j=-1;j<=1;j++)s(bronze,[j*.046,.426,-.354],[j*.058,.588,-.392],.033)
  }
 }else if(k==='muscleCar'){
  // A stolen emergency transporter converted into a sprinting recovery pod.
  const bone=0xbbb59a
  shell(oil,0,.145,0,.484,.124,.967)
  shell(bone,0,.236,0,.539,.144,.974,.84,-.019)
  shell(0x263e43,0,.334,-.06,.435,.163,.517,.715,-.051)
  shell(bone,0,.421,-.107,.364,.033,.352,.81)
  for(let i of side){
   for(let j of side){
    let z=.331*j
    p('rod',coal,.261*i,.137,z,.121,.274,.274,0,0,PI/2)
    for(let l=0;l<18;l++){
     const a=l*PI/9
     block(oil,.26*i,.137+.131*sin(a),z+.131*cos(a),.116,.038,.019,-a,0,.069*i)
    }
    for(let l=0;l<4;l++)p('rod',[iron,rust,oil,brass][l],(.323+.009*l)*i,.137,z,.017,.176-.041*l,.176-.041*l,0,0,PI/2)
    for(let l=0;l<6;l++)s(wear,[i*.332,.137+.061*sin(l*PI/3),z+.061*cos(l*PI/3)],[i*.345,.137+.061*sin(l*PI/3),z+.061*cos(l*PI/3)],.015,'pin')
    s(bone,[i*.211,.276,-.061+.267*j],[i*.162,.415,-.113+.159*j],.025)
   }
   s(rust,[i*.27,.246,-.421],[i*.27,.246,.424],.042,'pin')
   port(.193*i,.224,.469,.063,null,ivory)
   block(steel,i*.209,.302,.12,.033,.06,.04)
   bottle(i*.106,.34,-.368,.081,.119,red)
   disc(iron,i*.112,.44,-.067,.045,.032,.045)
   lamp(i>0?cyan:lava,i*.112,.461,-.067,.059,.031,.059)
   for(let j=0;j<4;j++)block(steel,i*.116,.303,.237+j*.042,.071,.033,.016,-.33)
  }
  for(let i of side){
   for(let j=0;j<2;j++)block(steel,i*.247,.216,-.064+.121*j,.021,.019,.074)
   block(rust,i*.255,.311,-.246,.048,.126,.081,-.441)
   for(let j=0;j<5;j++)block(oil,i*.169,.268,.381-.043*j,.042,.078,.016,-.245)
   s(iron,[.146*i,.286,-.392],[.158*i,.436,-.271],.021)
  }
  block(steel,0,.172,.493,.468,.037,.029)
  for(let j=-4;j<=4;j++)block(coal,j*.029,.236,.493,.016,.081,.011)
  for(let a of [0,PI*.5])block(red,0,.311,.339,.026,.012,.117,0,a)
 }else if(k==='centipede'){
  const c=0x894424,a=0xc48236
  // S-shaped dune runner with exposed hydraulic tendons. Keep segments separate in silhouette.
  const back=t=>[.644*sin(t*.669),.411+.719*Math.exp(-t*t*.173)+.922*Math.exp(-((t-10.7)**2)*.512),1.985-.389*t]
  const controls=Array.from({length:12},(_,j)=>back(j))
  curve(oil,controls,[.508,.375,.453,.181],36)
  for(let j=0;j<=11;j++){
   const [x,y,z]=controls[j],Y=-Math.atan2(.414*cos(j*.669),.389),pitch=j<3?-.433:j>8?.531:.022
   const d=1.03-.032*j
   tile(j%2?c:oxide,x,y,z,.849*d,.584*d,.574,Y,pitch)
   tile(a,x,y+.152*d,z,.766*d,.387*d,.49,Y,pitch)
   const pt=(u,v,w)=>[x+d*(u*cos(Y)+w*sin(Y)),y+d*v,z+d*(w*cos(Y)-u*sin(Y))]
   s(rust,pt(0,.24,.017),pt(0,.561,-.154),.156*d,'gem')
   for(let i of side){
    const knee=pt(.585*i,.16,-.022),tip=pt(.99*i,-.331,-.162)
    tip[1]=j<2?y*.46:j>=10?y*.57:.016
    const claw=[tip[0],tip[1]+.198,tip[2]+.094]
    strip(iron,pt(.271*i,-.054,.008),knee,.114*d)
    strip(oil,knee,claw,.132*d)
    s(c,knee,pt(.828*i,.128,-.097),.119*d,'gem')
    s(brass,claw,tip,.097*d,'gem')
    bolt(rust,...knee,.154*d,.144*d,.156*d)
    s(steel,pt(.326*i,.224,-.017),pt(.567*i,.354,-.187),.127*d,'gem')
    pin(...pt(.202*i,.306,.109),.043)
   }
  }
  shell(oxide,0,1.147,2.243,.826,.517,.721)
  tile(c,0,1.329,2.33,.789,.266,.511,0,.113)
  for(let i of side){
   for(let j=0;j<3;j++)port(i*(.119+j*.097),1.212+j*.024,2.581-.052*j,.121-.022*j,null,amber)
   curve(bronze,[[i*.31,1.132,2.451],[i*.526,.994,2.651],[i*.447,.939,2.873],[i*.113,.979,2.966]],[.187,.129,.079,.006])
   curve(coal,[[i*.243,1.362,2.245],[i*.418,1.697,2.431],[i*.724,1.741,2.528],[i*.878,1.679,2.698]],[.061,.042,.027,.006])
   for(let j=0;j<3;j++)s(ivory,[i*(.413-.034*j),.968,2.644+j*.084],[i*(.281-.023*j),.971,2.681+j*.092],.061,'gem')
   const [x,y,z]=back(11)
   curve(rust,[[x+.112*i,y,z],[x+.369*i,y+.326,z-.219],[x+.311*i,y+.611,z-.149],[x+.179*i,y+.714,z+.191]],[.184,.145,.091,.008])
  }
 }else if(k==='runner'){
  // Rocket-assisted salt-flat hare in a forward leap.
  const ochre=0xb36b23
  egg(oil,0,.609,.011,.467,.483,1.076,-.167)
  for(let j=0;j<6;j++)tile(j%2?ochre:clay,0,.584+j*.039,.348-.138*j,.576-j*.021,.443,.224,0,.286)
  for(let i of side){
   for(let j=0;j<4;j++)tile(j===3?steel:oxide,i*.226,.629-.031*j,.226-.115*j,.114,.165,.093,.17*i,-.152)
   curve(steel,[[i*.184,.478,.659],[i*.229,.629,.467],[i*.211,.728,.346],[i*.164,.866,.126]],[.038,.063,.05,.044])
  }
  shell(ochre,0,.654,.559,.489,.378,.539,.696,-.044)
  shell(steel,0,.559,.782,.324,.139,.219)
  for(let i of side){
   const lt=i<0
   curve(ochre,[[.112*i,.784,.451],[.179*i,.928,.31],[.219*i,1.057,.061],[i*.31,1.083,-.132]],[.082,.107,.079,.004])
   port(i*.144,.664,.794,.104,null,lava)
   tile(oil,i*.137,.729,.763,.211,.041,.159,-.127*i,.221)
   const hip=[.27*i,.713,-.286],knee=[.36*i,.476,lt?-.08:-.296],ankle=[.427*i,.154,lt?-.521:-.969]
   ram(hip,knee,.195,ochre);ram(knee,ankle,.101,steel)
   tile(ochre,...hip,.338,.545,.353,0,-.39)
   tile(steel,ankle[0],.064,ankle[2]+.042,.168,.118,.399,0,-.112)
   const heel=[i*.347,.098,lt?.32:.721],elbow=[i*.338,.383,lt?.139:.301]
   ram([i*.184,.589,.317],elbow,.119,steel);ram(elbow,heel,.074,ochre)
   tile(steel,...heel,.144,.093,.268)
   const X=i*.263
   for(let j=0;j<9;j++){
    const r=[.214,.199,.239,.218,.231,.222,.239,.176,.142][j]
    disc([iron,coal,steel,red,iron,rust,steel,clay,ochre][j],X,.816,-.791+.087*j,r,r,.089,PI/2)
   }
   port(X,.816,-.064,.134,null,amber)
   lamp(lava,X,.816,-.846,.145,.145,.039)
   for(let j=-1;j<=1;j++)strip(iron,[heel[0]+j*.041,.086,heel[2]+.083],[heel[0]+j*.041,.016,heel[2]+.216],.031)
  }
  curve(steel,[[0,.731,-.373],[0,.832,-.681],[.078,.813,-.987],[.14,.911,-1.294]],[.103,.077,.032,.006])
  lamp(amber,0,.651,.832,.079,.031,.031)
 }else if(k==='founder'){
  // Cast iron ape, elevated compressor, crown of exhaust flutes.
  for(let i of side){
   bottle(.498*i,1.296,-.431,.396,1.127,0x6d6843)
   for(let j=0;j<3;j++){
    const x=(.124+.145*j)*i,y=2.271-.147*j
    s(iron,[x,1.282,-.326],[x,y,-.428],.101)
    s(bronze,[x,y-.047,-.424],[x,y+.063,-.441],.133)
    s(coal,[x,y+.062,-.442],[x,y+.066,-.445],.096)
   }
   for(let j=0;j<4;j++){
    const y=1.05+.122*j
    tile(j?0x64604a:bronze,i*(.926-j*.045),y,.021,.648-.037*j,.157,.724-.049*j,0,.071)
    for(let l=-1;l<=1;l++)pin(i*(.951-j*.045)+l*.123,y,.372-.026*j,.044)
   }
   ribbed(steel,[[.485*i,1.937,-.42],[.971*i,1.79,-.264],[1.196*i,1.26,-.069],[1.093*i,.543,.408]],.087,14)
   tile(bronze,i*.958,.409,.522,.475,.292,.531,0,.409)
   for(let j=0;j<3;j++)block(steel,i*.961,.43+j*.074,.811-.041*j,.398,.045,.097,.24)
   curve(cream,[[.181*i,1.022,.747],[.221*i,1.103,.887],[.234*i,1.292,.923]],[.092,.071,.003])
  }
  shell(oil,0,1.663,-.289,1.177,.492,.497)
  for(let j=0;j<6;j++)block(0x605842,0,1.497+.077*j,-.041,.817,.055,.123,.233)
  for(let i of side)curve(bronze,[[i*.483,1.258,-.316],[i*.427,1.711,.03],[i*.231,1.869,.113],[i*.171,1.851,.372]],[.069,.067,.038,.078])
  for(let j=0;j<4;j++)tile(j%2?steel:0x6d6843,0,.518+j*.109,.311,.783+.056*j,.171,.343,0,.032)
  tile(0x635b37,0,1.536,.383,.742,.217,.639)
  port(0,1.527,.659,.156,null,amber)
  for(let j=-2;j<=2;j++)s(brass,[.122*j,1.572,.432],[.173*j,1.878-.077*abs(j),.524],.106,'gem')
 }else if(['gomezFoot','valdes','muscle','dust'].includes(k)){
  const brute=k==='muscle',waste=k==='dust',chief=k==='valdes',giant=brute||waste
  const cloth=chief?0x24353e:waste?0x524339:brute?0x7f3f2d:0x573621
  const skin=brute?0xbd8054:waste?0x83775b:0xa96c4d,trim=chief?brass:waste?0x918244:brute?0xb5aa91:russet
  const width=giant?.469:.292,faceY=giant?1.716:1.763,faceZ=giant?.249:.076
  // Canted spine, separate boot sole, calf, knee, thigh, belt and scapular masses.
  curve(cloth,[[0,.74,-.096],[0,1.038,-.061],[0,1.384,.047],[0,1.546,faceZ*.61]],[width*1.45,width*1.24,width*1.844,width*.91],12,14)
  shell(oil,0,.862,-.051,width*1.51,.293,width*1.07)
  egg(skin,0,faceY,faceZ,.678*width,.366,.697*width,-.168)
  shell(skin,0,faceY-.091,faceZ+.075,.604*width,.175,.532*width)
  for(let i of side){
   const x=i*width*.62,z=.094*i
   const ankle=[x*1.26,.146,z],knee=[x*1.116,.481,z+.108],hip=[x*.604,.884,-.074]
   curve(cloth,[hip,knee,ankle],[width*.681,width*.625,width*.406],10,10)
   shell(coal,ankle[0],.057,z+.083,.179,.079,.327)
   shell(oil,ankle[0],.117,z+.09,.194,.131,.301)
   tile(steel,ankle[0],.138,z+.173,.178,.078,.131,0,.068)
   for(let j=0;j<3;j++)tile(j===1?cloth:steel,ankle[0],.189+j*.083,z+.03*j,.185+.017*j,.112,.166+.019*j)
   tile(waste?rust:steel,knee[0],.461,knee[2]+.055,.189,.173,.135)
   for(let j of side)pin(knee[0]+.041*j,.47,knee[2]+.116,.021)
   for(let j=0;j<3;j++){
    const dx=i*(width*.313+j*.062)
    tile(j%2?oxide:oil,dx,.927,.154-j*.012,.059,.119,.077)
    pin(dx,.955,.194-j*.012,.011)
   }
   const x0=i*width,raised=i===-1
   const shoulder=[x0,1.438,.026],elbow=[x0*1.482,1.011,giant?(raised?.338:.011):.042]
   const wrist=giant?[x0*1.395,raised?1.173:.758,raised?.721:.388]:[x0*1.472,raised?1.231:.792,raised?.369:.211]
   const D=width*(giant?.85:.71)
   curve(brute?skin:cloth,[shoulder,elbow,wrist],[D*.95,D*1.064,D*.743,D*.81,D*.51],11,11)
   egg(brute?skin:cloth,...shoulder,D*1.239,D*1.117,D*1.16)
   egg(coal,...elbow,D*.771,D*.833,D*.831)
   const f=(t)=>elbow.map((v,j)=>v+(wrist[j]-v)*t)
   for(let j=0;j<4;j++)s([steel,trim,cloth,iron][j],f(.182+j*.18),f(.348+j*.18),D*(.959-j*.091))
   shell(giant?steel:oil,...wrist,D*.946,D*.82,D*.972)
   for(let j=-1;j<=1;j++)tile(giant?trim:oxide,wrist[0]+D*.237*j,wrist[1],wrist[2]+D*.392,D*.218,D*.416,D*.284)
   if(giant){
    tile(brute?0x874231:0x6f634d,i*.197,1.396,.355,.393,.269,.166,i*.201,.128)
    for(let l=0;l<4;l++){
     tile(brute?0xa96143:steel,i*.121,1.025+.072*l,.279+.014*l,.217+.014*l,.091,.148,i*.14,.032)
     pin(i*.214,1.021+.073*l,.357+.013*l,.018)
    }
    curve(brute?oxide:coal,[[.339*i,1.561,.111],[i*.321,1.502,.398],[i*.164,1.341,.472],[0,1.263,.401]],[.066,.082,.041,.039],8,6)
    tile(iron,knee[0],.481,knee[2]+.152,.229,.189,.123)
    tile(steel,ankle[0],.102,z+.143,.267,.187,.392)
    for(let a=0;a<4;a++)block(oil,ankle[0],.207+a*.051,z+.134+.016*a,.18,.041,.051)
    shell(oil,i*.207,.918,.198,.351,.157,.241)
    pin(i*.206,.913,.334,.061)
    for(let j=0;j<3;j++)egg(waste?oxide:skin,i*.114,1.057+.09*j,.223+.023*j,.207,.102,.145)
    if(brute){
     for(let j=-1;j<=1;j++)s(steel,[wrist[0]+j*.094,wrist[1]+.027,wrist[2]+.117],[wrist[0]+j*.094,wrist[1]+.027,wrist[2]+.255],.082,'nut')
     ribbed(oil,[[i*.232,1.272,-.213],[x0*1.408,1.466,-.122],[x0*1.775,1.196,.061],[elbow[0]*1.136,elbow[1],elbow[2]]],.059,9)
     bottle(i*.229,1.391,-.338,.124,.501,red)
     for(let j=-1;j<=1;j++)tile(j===0?rust:cloth,x0,1.528+j*.064,.007,.443-.034*j,.074,.441)
    }else{
     for(let j=0;j<5;j++){
      const dx=.38*i+j*.097*i
      block(j%2?rust:trim,dx,1.407+.051*j,.083,.112,.371-.026*j,.401,.092*j,i*.13*j,-i*.303)
      pin(dx,1.428+.066*j,.313,.033)
     }
     for(let j=0;j<6;j++)s(oil,[.192*i,1.295+j*.028,.419],[.273*i,1.267+j*.029,.435],.014)
    }
   }else{
    for(let j=0;j<3;j++)tile(j===2?trim:steel,x0+i*(.056-.022*j),1.404+.061*j,.01,.281-.022*j,.078,.301-j*.015)
    for(let j=0;j<4;j++)tile(j%2?cloth:steel,.117*i,1.064+j*.099,.153+.017*j,.208+.015*j,.115,.126)
    curve(trim,[[x0,1.548,.041],[x0*.735,1.452,.212],[.172*i,1.375,.273],[.139*i,1.061,.202]],[.048,.031,.042,.033])
    if(raised){
     if(chief){
      s(brass,wrist,[wrist[0]-.211,1.271,.388],.033)
      s(iron,[wrist[0]-.141,1.208,.377],[wrist[0]-.104,1.348,.377],.029)
      curve(pale,[[wrist[0]-.124,1.251,.378],[-.618,1.57,.374],[-.698,1.989,.287],[-.711,2.117,.231]],[.077,.067,.048,.002],11,5)
     }else{
      barrel(wrist[0],1.307,.397,.066,.401,steel)
      block(oil,wrist[0],1.279,.396,.112,.113,.312)
      block(iron,wrist[0],1.354,.428,.073,.044,.287)
     }
    }
   }
  }
  shell(iron,0,.94,giant?.32:.198,.163,.099,.069)
  if(chief){
   for(let i of side){
    tile(slate,i*.237,.786,-.017,.157,.432,.289,0,-.182)
    for(let j=0;j<4;j++)block(0x664634,i*.234,.927-.091*j,.111,.162,.014,.113)
    tile(steel,i*.114,1.43,.223,.241,.144,.159)
    for(let j=0;j<3;j++)block(brass,i*.1,1.157+.079*j,.278,.172,.019,.018,0,0,.176*i)
   }
   port(0,1.441,.31,.083,null,cyan)
  }
  if(waste){
   // One side is a salvaged rotor, the opposite side a five-jaw grab.
   const cx=-.661,cy=1.18
   for(let j=0;j<4;j++)disc([iron,coal,rust,steel][j],cx,cy,.928+j*.029,.67-.152*j,.67-.152*j,.041,PI/2)
   for(let j=0;j<16;j++){
    const a=PI*j/8
    block(j%2?steel:wear,cx+.342*sin(a),cy+.342*cos(a),.926,.067,.151,.044,0,0,.441-a)
    pin(cx+.261*sin(a),cy+.261*cos(a),.956,.032)
   }
   for(let j=-2;j<=2;j++)curve(iron,[[.65+.065*j,.787,.511],[.679+.093*j,.751,.748],[.714+.082*j,.472,.816],[.711+.053*j,.344,.723]],[.081,.067,.044,.008])
   for(let j=-2;j<=2;j++){
    const x=.15*j
    bottle(x,1.577,-.276,.111,.781-.113*j,j%2?rust:steel)
    s(oil,[x,1.957-.056*j,-.281],[x+.045,2.199-.062*j,-.394],.098)
   }
   tile(oxide,0,1.712,.371,.328,.34,.156)
   for(let j=0;j<5;j++)block(steel,0,1.628+.029*j,.462,.183,.011,.022)
   port(-.067,1.783,.451,.119,null,amber);port(.074,1.804,.441,.069,null,lava)
  }else if(brute){
   tile(oil,0,1.79,.315,.368,.151,.158)
   for(let i of side)block(iron,i*.085,1.845,.419,.183,.046,.051,.05,0,i*.256)
   port(0,1.317,.441,.123,null,lava)
   for(let i of side)for(let j=0;j<4;j++){const t=j*.039;block(iron,i*(.543+.059*j),1.399-.068*j,.221+t,.084,.074,.042,.139,0,-i*.511)}
   tile(iron,0,1.676,.405,.287,.163,.131)
   for(let j=-2;j<=2;j++)block(coal,.039*j,1.672,.474,.016,.084,.013)
   for(let i of side){
    port(.083*i,1.789,.368,.118,null,lava)
    curve(oil,[[i*.104,1.677,.438],[i*.212,1.611,.369],[i*.217,1.467,.092],[i*.23,1.602,-.287]],[.045,.05])
   }
   for(let j=-2;j<=2;j++)p('gem',russet,0,1.92,.227+j*.052,.096,.183-.016*j,.078,-.141)
  }else if(chief){
   // Partial sweep coat, raised collar, gilded officer's helmet.
   const row=(y,r,z)=>Array.from({length:10},(_,j)=>{const a=-2.41+4.82*j/9;return [sin(a)*r,y,z-cos(a)*r*.876]})
   for(let j=0;j<9;j++){
    const panel=[row(.164+.026*(j%3),.587,-.248),row(.672,.39,-.137),row(1.513,.387,-.103)].map(r=>r.slice(j,j+2))
    loft(j%2?0x40191a:russet,panel.map(c=>[...c,...c.slice().reverse().map(([x,y,z])=>[x*.966,y,z+.023])]))
   }
   shell(steel,0,1.847,.078,.327,.247,.361,.622,-.026)
   tile(oil,0,1.774,.176,.243,.189,.195)
   lamp(amber,0,1.799,.277,.194,.032,.021)
   for(let i of side){
    block(brass,i*.093,1.761,.26,.021,.184,.017,0,0,-.213*i)
    curve(brass,[[.119*i,1.837,.066],[.196*i,1.946,-.061],[.202*i,2.065,-.176]],[.079,.059,.003])
   }
   tile(russet,0,1.589,.071,.473,.096,.427)
  }else{
   // Torn leather cowl and matching red visor.
   for(let i of side){
    for(let j=0;j<3;j++)curve(oil,[[i*.085,1.84,.065-j*.026],[i*.131,1.749,.033-j*.041],[i*(.155+j*.043),1.627,-.148-j*.056]],[.077,.068,.006])
    block(rust,i*.103,1.752,.101,.024,.116,.081)
    for(let j=0;j<5;j++)block(iron,i*(.061+j*.031),1.265+j*.025,.277,.024,.084,.021,0,0,.428*i)
    port(.06*i,1.789,.181,.068,null,amber)
    bottle(.225*i,1.191,-.174,.086,.278,oxide)
   }
   for(let j=0;j<3;j++)tile(j===1?rust:russet,0,1.559+.046*j,.095,.474-.094*j,.086,.352)
   block(coal,0,1.791,.164,.233,.074,.063)
   tile(0x372a21,0,1.882,.057,.339,.148,.349)
   tile(oxide,0,1.841,.083,.476,.035,.443)
   tile(rust,0,1.854,.051,.338,.044,.363)
   tile(steel,0,1.693,.199,.186,.086,.067)
   for(let j=-2;j<3;j++)block(coal,.029*j,1.688,.235,.015,.055,.02)
   for(let i of side){
    tile(oxide,i*.241,.712,-.033,.182,.504,.296,.026,-.224)
    block(0x996735,.257*i,.779,.132,.105,.063,.087)
   }
  }
 }else throw Error('Unknown quarry '+k)
 })
 if(['gomez','rommel','mammoth'].includes(k)){
  const key=k==='gomez'?'red':'heavy'
  model.add(deck12(key,1),track12(key,1))
 }
 if(k==='founder')model.add(hunt14('fire_ape'))
 return articulated(k,model)
}
