// Local axes +Z bow, +Y up. Hull, rotating basket and recoiling guns are separate batches.
const paints11={
 medical:[0xcfc6a7,0xe9e6ce,0x77766b,0xb23b29],
 carrier:[0x556d79,0x8197a5,0x374956,0xd19334],
 ranger:[0x647445,0x8f9759,0x3b442b,0xe9dbc2],
 bastion:[0x554943,0x91755b,0x3f3733,0xe99129],
 standard:[0xa18448,0xb49a62,0x635536,0xeee1c8],
 red:[0x843934,0x9a5144,0x512827,0xe9dbbe],
 heavy:[0x55645f,0x82908a,0x303b39,0xd8a041],
 jeep:[0xa55e2d,0xd09957,0x68432b,0xf2dfae],
 loan:[0x315972,0x65889a,0x273d4b,0xffb224]}
function build11(name,key,low,make){
 return foundry10('11/'+name+'/'+key+(low?'/L':''),(p,s,line,loft)=>{
  const [base,hi,shade,mark]=paints11[key],black=0x121a21,iron=0x343f46,steel=0x768084,edge=0xa99e87,bronze=0xad7150
  const box=(...a)=>p('slab',...a),disk=(...a)=>p('rod',...a)
  function ring(x,y,z,w,d,b=.04,color){
   const r=w/2,t=d/2,h=min(b,r*.88,t*.88)
   const a=[[-r+h,-t],[r-h,-t],[r,-t+h],[r,t-h],[r-h,t],[-r+h,t],[-r,t-h],[-r,-t+h]].map(([i,j])=>[i+x,y,j+z])
   a.color=color;return a
  }
  function panel(c,x,y,z,w,h,d,b=.024,t=.009,shift=0){
   t=min(t,h*.38,w*.16,d*.16)
   loft(c,[ring(x,y-h/2,z,w,d,b),ring(x,y+h/2-t,z+shift,w,d,b),ring(x,y+h/2,z+shift,w-2*t,d-2*t,b*.79,new T.Color(c).multiplyScalar(1.35))])
  }
  function axis(c,x,y,z,w,h){p(low?'rod':'rim',c,x,y,z,w,h,h,0,0,PI/2)}
  function tube(c,x,y,z,d,len,lit=false){p(low?'rod':'rim',c,x,y,z,d,d,len,PI/2,0,0,lit)}
  function strip(c,x,y,z,w,h,d,a=0){box(c,x,y,z,w,h,d,a,0,0,true)}
  function stencil(side,x,y,z,m){
   // Painted unit digits on the vertical faces.
   if(low)return
   box(iron,x,y,z,.016,.069,.099)
   for(let j of [0,1]){
    const segs=['abcdef','bc','abdeg','abcdg','bcfg','acdfg'][j?m:0]
    const z0=z+side*(.5-j)*.041
    for(const seg of segs){
     const horizontal='adg'.includes(seg),dz=horizontal?0:'bc'.includes(seg)?-.014:.014
     const dy=seg==='a'?.023:seg==='d'?-.023:seg==='g'?0:'fb'.includes(seg)?.0115:-.0115
     box(0xe2d8bc,x+side*.009,y+dy,z0+side*dz,.003,horizontal?.007:.019,horizontal?.027:.007)
    }
   }
  }
  function louver(x,y,z,w,d,n){
   box(black,x,y,z,w,.014,d)
   for(let j=0;j<n;j++)box(j%3===0?steel:iron,x,y+.009,z+d*((j+.5)/n-.5),w*.93,.009,d*.51/n,-.35)
  }
  function bolt(x,y,z,c=edge){if(!low)disk(c,x,y,z,.012,.01,.012)}
  function rail(x,y,z,len){
   line(steel,[[x,y,z-len/2],[x,y+.026,z-len*.38],[x,y+.026,z+len*.38],[x,y,z+len/2]],.009)
  }
  make({base,hi,shade,mark,black,iron,steel,edge,bronze,p,s,line,box,disk,ring,loft,panel,axis,tube,strip,louver,bolt,rail,stencil})
 })
}
function trail11(key,low){
 const tow=key==='loan'
 return build11('rally',key,low,({base,hi,shade,mark,black,iron,steel,edge,bronze,p,s,line,box,disk,ring,loft,panel,axis,tube,strip,louver,bolt,rail,stencil})=>{
  panel(iron,0,.205,0,.431,.141,.963)
  if(!low)for(let q of [-1,1]){
   stencil(q,q*.263,.291,.034,tow?5:2)
   line(steel,[[q*.202,.46,.12],[q*.277,.482,.129],[q*.297,.519,.135]],.011)
   box(iron,q*.288,.519,.132,.048,.058,.022,0,.24*q)
   box(steel,q*.288,.519,.118,.039,.045,.009,0,.24*q)
   rail(q*.302,.396,-.308,.126)
   s(black,[q*.24,.211,-.119],[q*.223,.365,.127],.019)
   for(let a of [-1,1])bolt(q*.306,.398,.303+.061*a)
   if(tow)for(let j=0;j<4;j++)box(j%2?black:mark,q*(.042+.031*j),.194,-.486,.028,.058,.014,0,0,.35)
   for(let j=0;j<3;j++)box(j%2?black:mark,q*(.119+.031*j),.211,.53,.028,.054,.014,0,0,.35)
  }
  panel(base,0,.288,0,.49,.125,.92)
  for(let z of [-.312,.312]){
   axis(iron,0,.167,z,.664,.067)
   for(let q of [-1,1]){
    let x=q*.302
    axis(0x24252a,x,.17,z,.149,.307)
    if(!low){
     if(!parts12.has('tyre')){
      const profile=[[.095,-.084],[.121,-.082],[.144,-.076],[.158,-.061],[.161,-.051],[.161,.051],[.158,.061],[.144,.076],[.121,.082],[.095,.084]]
      parts12.set('tyre',new T.LatheGeometry(profile.map(a=>new T.Vector2(...a)),48))
      parts12.set('tyreLip',new T.TorusGeometry(.122,.0021,5,44))
      parts12.set('tyreHub',new T.TorusGeometry(.092,.004,5,38))
     }
     p(parts12.get('tyre'),0x2a2827,x,.17,z,1,1,1,0,0,PI/2)
     p(parts12.get('tyreLip'),0x4c443c,x+q*.082,.17,z,1,1,1,0,PI/2)
     p(parts12.get('tyreHub'),0x978773,x+q*.101,.17,z,1,1,1,0,PI/2)
    }
    axis(0x292929,x+q*.078,.17,z,.009,.219)
    axis(steel,x+q*.096,.17,z,.016,.191)
    axis(shade,x+q*.105,.17,z,.019,.157)
    axis(iron,x+q*.116,.17,z,.024,.072)
    axis(steel,x+q*.129,.17,z,.004,.051)
    axis(shade,x+q*.134,.17,z,.009,.034)
    if(!low)for(let i=0;i<44;i++){
     const a=i*PI/22
     for(let k of [1,-1]){
      const angle=a+k*.017
      box(0x302d2b,x+k*.036,.17+.162*cos(angle),z+.162*sin(angle),.072,.014,.016,angle,k*.24)
      if(i%2===0)box(0x393531,x+k*.069,.17+.15*cos(a),z+.15*sin(a),.018,.027,.021,a)
     }
     if(i%4===0){
      axis(black,x+q*.116,.17+.062*cos(a),z+.062*sin(a),.005,.018)
      p('nut',edge,x+q*.13,.17+.044*cos(a),z+.044*sin(a),.008,.011,.011,0,0,q*PI/2)
     }
    }
    panel(shade,q*.266,.361,z,.198,.05,.31)
    box(base,q*.293,.386,z,.153,.023,.232)
    for(let j of [-1,1])box(iron,q*.313,.34,z+.15*j,.145,.025,.092,.71*j)
   }
  }
  loft(base,[ring(0,.31,.283,.419,.399),ring(0,.412,.267,.391,.344)])
  if(tow)louver(0,.414,.285,.228,.213,7)
  else{
   panel(black,0,.436,.313,.193,.088,.216)
   for(let q of [-1,1]){
    box(steel,q*.071,.477,.305,.056,.029,.174,0,0,q*.18)
    for(let j=0;j<4;j++)tube(iron,q*.074,.495,.263+j*.039,.026,.035)
   }
   panel(shade,0,.504,.314,.119,.067,.153)
   box(black,0,.512,.39,.097,.038,.013)
  }
  box(iron,0,.319,.47,.383,.141,.034)
  for(let j=-3;j<=3;j++)box(black,j*.032,.322,.49,.017,.096,.012)
  panel(iron,0,.225,.487,.574,.096,.083)
  for(let q of [-1,1]){
   tube(steel,q*.159,.341,.487,.083,.026)
   tube(0xebe1c5,q*.159,.341,.503,.064,.009)
   tube(0xffd089,q*.159,.341,.51,.042,.005,true)
   if(!low){
    for(let j of [-1,0,1])box(iron,q*.159+j*.018,.341,.516,.003,.066,.004)
    for(let i=0;i<6;i++)box(iron,q*.216,.38,.169+.021*i,.008,.028,.009,.23)
    for(let j of [-1,1])box(steel,q*.228,.301,.028+.061*j,.015,.057,.027)
    line(rail12,[[q*.244,.365,.143],[q*.253,.353,.064],[q*.253,.343,-.116],[q*.249,.251,-.125]],.009)
    line(steel,[[q*.245,.331,-.107],[q*.256,.343,-.1],[q*.256,.343,-.031],[q*.245,.331,-.024]],.008)
    box(shade,q*.203,.32,-.022,.009,.012,.17)
    box(iron,q*.222,.254,.451,.042,.031,.085)
    p('tire',bronze,q*.211,.187,.529,.056,.063,.065)
    for(let k=0;k<4;k++)box(iron,q*.267,.399,-.272+k*.027,.059,.006,.013)
    s(iron,[q*.172,.551,-.13],[q*.187,.411,-.297],.015)
   }
   line(black,[[q*.246,.211,.528],[q*.215,.396,.528],[0,.396,.528]],.023)
   strip(0xff321a,q*.192,.283,-.464,.072,.036,.013)
   box(shade,q*.23,.292,-.011,.061,.151,.291)
   line(steel,[[q*.207,.265,-.14],[q*.321,.212,-.098],[q*.321,.212,.096],[q*.207,.265,.131]],.024)
   line(iron,[[q*.211,.332,.142],[q*.18,.581,.053],[q*.18,.578,-.168],[q*.201,.318,-.39]],.032)
   line(black,[[q*.211,.328,-.182],[q*.18,.581,-.168],[0,.581,-.168]],.028)
   if(tow)box(base,q*.201,.456,-.094,.027,.238,.112)
   else {
    box(0x593e32,q*.097,.387,-.107,.132,.183,.052,.156)
    box(iron,q*.096,.446,-.033,.017,.022,.234,-.67)
   }
  }
  box(0x243643,0,.468,.104,.383,.216,.015,-.355)
  if(!low)for(let q of [-1,1]){
   for(let j=0;j<3;j++)box(0x425761,q*.091,.518+j*.012,.098-.004*j,.151,.005,.006,-.355)
   s(black,[q*.17,.409,.147],[q*.043,.452,.134],.009)
   tube(black,q*.057,.572,.088,.06,.033)
   tube(black,q*.114,.572,.088,.06,.033)
  }
  for(let x of [-.185,0,.185])box(steel,x,.463,.114,.018,.241,.029,-.355)
  panel(tow?base:iron,0,.582,-.047,.429,.037,.275)
  for(let j=-2;j<=2;j++){
   tube(iron,j*.057,.581,.094,.049,.03)
   tube(j===0&&tow?mark:0xffe8af,j*.057,.581,.111,.035,.012,true)
  }
  disk(shade,0,.605,-.044,.214,.031,.214)
  if(tow){
   panel(iron,0,.391,-.33,.345,.119,.217)
   for(let q of [-1,1]){
    box(mark,q*.066,.479,-.401,.059,.061,.326,.435)
    s(steel,[q*.124,.41,-.32],[q*.067,.536,-.486],.027)
    box(mark,q*.135,.618,-.133,.071,.045,.065)
    strip(0xff902c,q*.135,.648,-.133,.062,.023,.052)
   }
   axis(iron,0,.548,-.537,.179,.063)
   s(black,[0,.55,-.544],[0,.333,-.544],.013)
   p('tire',mark,0,.294,-.547,.11,.11,.11)
   axis(steel,0,.236,.539,.171,.058)
   if(!low){
    for(let j=-8;j<=8;j++)axis(rail12,j*.008,.236,.539,.004,.063)
    for(let q of [-1,1]){
     axis(mark,q*.081,.236,.539,.012,.072)
     s(iron,[q*.087,.425,-.31],[q*.087,.571,-.54],.012)
     s(steel,[q*.064,.42,-.31],[q*.063,.485,-.434],.024)
     for(let j=0;j<4;j++)box(j%2?black:mark,q*.099,.466+.017*j,-.357-.042*j,.008,.032,.029,.442)
    }
   }
  }else{
   tube(black,0,.376,-.455,.272,.091)
   tube(base,0,.376,-.505,.149,.022)
   tube(iron,0,.376,-.521,.091,.022)
   for(let q of [-1,1])line(steel,[[q*.204,.217,-.223],[q*.204,.445,-.238],[q*.204,.523,-.298]],.046)
  }
 })
}
function weapon11(k,low){
 if(goods[k].slot===0)return cannon12(k,low,"heavy")
 const {kind,id,length:L,paint,tint,bores:n}=profile9(k),slot=goods[k].slot
 return build11('gun/'+k,'heavy',low,({black,iron,steel,edge,bronze,p,s,line,box,disk,ring,loft,panel,axis,tube,strip,louver,bolt,rail,stencil})=>{
  const band=(c,z,d,w)=>tube(c,0,0,L*z,d,w*L)
  if(!low&&slot){
   for(let q of [-1,1]){
    const x=(slot===1?.046:.07)*q
    box(steel,x,0,0,.009,.062,.107)
    for(let n=-2;n<=2;n++)box(black,x+q*.006,.004,n*.018,.006,.041,.009,-.32)
    axis(edge,x+q*.007,-.006,-.072,.017,.019)
   }
  }
  {
   const wide=slot===2,C=wide?.141:.093,H=wide?.106:.082
   panel(iron,0,0,.012,C,H,L*.58,.016)
   panel(paint,0,H*.36,.012,C+.005,.035,L*.49,.014)
   box(black,0,0,-L*.25,C*.78,H*.68,.022)
   for(let j=-1;j<=1;j++)box(steel,0,j*.017,-L*.285,C*.7,.008,.018)
   if(kind==='rocket'){
    panel(0x5e6766,0,0,L*.523,.159,.127,L*.779,.026)
    for(let y of [-.029,.029])for(let j=0;j<n;j++){
     const x=.103*(j/(n-1)-.5)
     tube(black,x,y,L*.923,.047,L*.075)
     tube(bronze,x,y,L*.965,.034,L*.019)
     tube(tint,x,y,L*.984,.022,L*.027)
    }
    for(let f of [.29,.76])box(iron,0,0,L*f,.167,.132,.022)
    const code={'ATM导弹':0,弹炮:1,LI旋炮:2,拉卡:3,福特:4,巨炮:5,气旋:6}[k]||0
    for(let q of [-1,1]){
     box(paint,q*.081,0,L*.507,.011,.093,L*.372)
     if(!low)for(let j=0;j<code+1;j++)box(edge,q*.087,.006,L*(.365+.046*j),.007,.063,.008,.34)
    }
    if(code===2||code===6){
     disk(iron,0,.072,L*.522,.101,.027,.101)
     disk(paint,0,.088,L*.522,.073,.013,.073)
    }else if(code>=3){
     box(steel,0,.065,L*.517,.089,.019,L*.291)
     box(iron,0,.077,L*.517,.084,.009,L*.249)
    }
   }else if(kind==='burst'){
    const m=k==='格林炮'?6:k.includes('火炮')?1:n
    if(m===1){
     band(steel,.613,.054,.769)
     band(iron,.964,.066,.077)
     band(0x131b1c,1,.046,.005)
    }
    if(m>1)for(let j=0;j<m;j++){
     const x=.024*cos(2*PI*j/m),y=.024*sin(2*PI*j/m)
     tube(steel,x,y,L*.63,.016,L*.74)
     if(!low)tube(black,x,y,L*1.001,.011,L*.006)
    }
    if(!low){
     for(let j=0;j<3+(id%4);j++)disk(bronze,-.056,.024,-.017+j*.016,.012,.041,.012)
     box(iron,0,.047,.032,.028,.015,.129)
     for(let j=0;j<7;j++)box(steel,0,.056,-.021+j*.017,.038,.006,.008)
    }
    for(let f of [.32,.67,.89])band(iron,f,.077,.08)
    box(bronze,-.059,0,.033,.043,.063,.066)
   }else{
    band(black,.61,.063,.78)
    for(let j=0;j<5;j++)band(j%2?steel:bronze,.37+.102*j,.088,.073)
    if(kind==='fire'){
     for(let q of [-1,1])tube(0xa74325,q*.059,.001,L*.23,.049,L*.65)
     band(iron,.87,.094,.19)
     for(let q of [-1,1]){
      line(bronze,[[q*.059,0,.45*L],[q*.064,-.039,.487*L],[q*.036,-.041,.928*L],[q*.027,-.023,.959*L]],.009)
      if(!low)for(let j=0;j<id%3+1;j++)tube(steel,q*.059,.001,L*(.147+j*.095),.054,.012)
     }
    }else for(let q of [-1,1]){
     box(steel,q*.047,0,L*.627,.023,.043,L*.692)
     strip(tint,q*.042,.026,L*.637,.012,.009,L*.551)
     if(kind==='arc'){
      tube(iron,q*.047,0,L*.927,.024,L*.221)
      tube(tint,q*.047,0,L*1.037,.015,.006,true)
      for(let j=0;j<id%3+2;j++)box(iron,q*.051,0,L*(.416+j*.087),.034,.056,.012)
     }else box(paint,q*.05,0,L*.506,.026,.055,.125)
    }
    tube(tint,0,0,.994*L,.048,L*.019,true)
   }
  }
 })
}
function light11(scene,renderer){
 const key=new T.DirectionalLight(0xffe5c5,4.2),rim=new T.DirectionalLight(0xd5e5ff,1.54)
 key.position.set(3.5,5,-1.45);rim.position.set(-3,2,3)
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 key.castShadow=true
 Object.assign(key.shadow.camera,{left:-1.23,right:1.23,top:1.23,bottom:-1.23,near:3,far:9})
 key.shadow.mapSize.set(1536,1536);key.shadow.normalBias=.0017;key.shadow.bias=-.00012
 scene.add(key,rim,new T.HemisphereLight(0xd6e4ff,0xdab28a,1.49))
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec2 at; void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 at;void main(){vec2 a=abs(at-.5)*2.;gl_FragColor=vec4(.017,.021,.03,.86*(1.-smoothstep(.39,1.,length(a*a))));}'})
 const ground=new T.Mesh(new T.PlaneGeometry(10,10),new T.ShadowMaterial({color:0x0b0c18,opacity:.53}))
 ground.rotation.x=-PI/2;ground.position.y=-.003;ground.receiveShadow=true;scene.add(ground)
 const contact=new T.Mesh(new T.PlaneGeometry(.84,1.27),mat);contact.rotation.x=-PI/2;scene.add(contact)
}
// Enemy identities take priority over legacy shared atlas aliases.
function visualFactory11(k){
 if(['ant','mm_26','mm_2c','mm_47'].includes(k))return ()=>ant10(k)
 if(['water_ghost','frogman','mm_2f'].includes(k))return ()=>diver10(k==='water_ghost')
 if(['mm_2e','polytan','wasp','mm_38','mm_31'].includes(k))return ()=>foundry10('beast/'+k,(p,s,line)=>{
  const shell=0x444e51,iron=0x222832,brass=0xcd8d41,eye=0xfa5531
  if(k==='wasp'){
   p('oval',shell,0,.46,0,.36,.41,.48)
   p('oval',brass,0,.443,-.335,.285,.312,.5)
   p('oval',iron,0,.488,.259,.393,.301,.273)
   for(let q of [-1,1]){
    p('oval',eye,.111*q,.507,.335,.149,.18,.142)
    line(iron,[[q*.044,.546,.326],[q*.129,.708,.39],[q*.243,.68,.43]],.016)
    for(let j=0;j<2;j++){
     p('oval',j?0x8dafa8:0x63c0c2,q*.409,.628,.087-j*.238,.653,.055,.211,-.18,q*(j?.44:-.16),q*.24)
     s(brass,[q*.135,.556,-.09],[q*.613,.699,.07-.22*j],.022)
    }
    for(let j=0;j<3;j++)line(iron,[[q*.1,.369,.14-j*.121],[q*.24,.29,.21-j*.191],[q*.24,.1,.33-j*.165]],.027)
   }
   for(let j=0;j<3;j++)p('tire',iron,0,.44,-.231-j*.103,.319,.321,.163)
   s(brass,[0,.421,-.46],[0,.226,-.724],.114,'cone')
  }else if(k==='mm_38'){
   p('oval',0x557368,0,.216,0,.85,.425,.766)
   for(let j=0;j<8;j++){
    const a=j*PI/4,x=cos(a)*.355,z=sin(a)*.331
    p('oval',j%2?0x567967:0x73977b,x,.115,z,.333,.222,.327)
    s(0x66dfc2,[x*.6,.244,z*.6],[x,.469+.077*sin(j),z],.132,'gem')
   }
   p('oval',iron,0,.291,.329,.243,.204,.141)
   p('bolt',eye,0,.299,.397,.114,.117,.079)
  }else{
   const flame=k!=='mm_31',tank=k==='polytan'
   p('bevel',shell,0,.183,0,.72,.244,.727)
   p('rim',brass,0,.306,0,.516,.035,.516)
   p('bevel',flame?0x9c4931:0x667154,0,.417,0,.558,.223,.561)
   for(let q of [-1,1]){
    p('rim',iron,q*.341,.185,.004,.153,.37,.37,0,0,PI/2)
    p('rim',shell,q*.424,.185,.004,.035,.282,.282,0,0,PI/2)
    p('rod',brass,q*.449,.185,.004,.022,.114,.114,0,0,PI/2)
    if(flame){
     p('rod',0xac4624,q*.205,.422,-.201,.141,.49,.141)
     for(let y of [.335,.553])p('rod',iron,q*.205,y,-.201,.157,.039,.157)
     line(iron,[[q*.205,.617,-.2],[q*.225,.641,.092],[q*.109,.477,.28]],.035)
    }else s(shell,[q*.163,.263,-.115],[q*.343,.071,-.489],.09)
   }
   for(let q of tank?[-1,1]:[0]){
    const x=q*.083,L=flame?.369:.599
    p('rod',iron,x,.438,.155+L*.5,.118,.118,L,PI/2)
    p('rod',shell,x,.438,.155+L,.153,.153,.158,PI/2)
    p('rod',flame?eye:0x101419,x,.438,.237+L,.105,.105,.016,PI/2,0,0,flame)
   }
   p('slab',eye,0,.551,.169,.168,.043,.074,0,0,0,true)
  }
 })
}
// Static barricades belong to the stage, never to the selectable hit volumes.
function fort11(){
 return build11('redoubt','heavy',false,({iron,steel,black,bronze,base,mark,hi,box,disk,panel,s,line,strip})=>{
  panel(iron,0,.22,-.94,19,.46,6.1,1.1)
  panel(steel,0,.462,-1.36,18.66,.093,6.4,.82)
  for(let q of [-1,1]){
   for(let j=0;j<6;j++){
    const x=(1+j*1.36)*q
    panel(j%2?0x68635c:0x7e7365,x,.65,-4.42,1.31,1.77,.88,.15)
    box(iron,x,1.36,-3.916,1.29,.216,.15)
    for(let h of [-1,1])box(black,x+h*.39,.93,-3.89,.15,.661,.15)
    box(0x8b5438,x,1.71,-4.28,.069,.78,.081)
   }
   s(steel,[q,2.055,-4.28],[q*8,2.055,-4.28],.068)
   panel(0x665b4c,q*8.53,1.545,-2.76,1.68,3.12,2.84,.34)
   for(let j=0;j<3;j++)box(iron,q*8.53,1.04+j*.68,-1.311,1.28,.385,.121)
   panel(iron,8.53*q,3.193,-2.76,2.01,.332,3,.33)
   for(let h of [-1,1])box(iron,q*8.51+.341*h,4.28,-2.82,.133,2.09,.146)
   panel(iron,8.51*q,5.29,-2.82,1.44,.81,.56)
   for(let n=-1;n<=1;n++)strip(0xffd795,8.51*q+.407*n,5.31,-2.53,.347,.47,.072)
   for(let j=0;j<4;j++){
    const x=q*(3.4+j*1.69)
    panel(0x80786a,x,.41,2.11,1.663,.805,.692,.175)
    for(let k=0;k<5;k++)box(k%2?mark:black,x-.5+.24*k,.572,2.47,.226,.268,.053,0,0,-.34)
    box(iron,x,.246,2.484,1.25,.095,.091)
   }
   for(let j=0;j<2;j++){
    const x=q*(7.8+j*1.61)
    panel(0x564e44,x,.24,3.29+j*.81,1.51,.49,1.24,.04)
    for(let h of [-1,1])box(iron,x+h*.49,.261,3.29+j*.81,.104,.524,1.266)
   }
  }
 })
}
