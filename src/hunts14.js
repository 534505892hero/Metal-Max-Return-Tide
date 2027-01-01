// Local +Z. Castings, cylinders and plumbing are batched once for each prototype.
function hunt14(k){
 const model=foundry10('11/fauna/r14/'+k,(p,s,line,loft)=>{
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
 if(k==='south'){
  // Recovered assault chassis with a remote twin naval mount and stereoscopic sight.
  for(let j=0;j<4;j++)disc([coal,steel,rust,oil][j],0,.316+j*.025,0,.52-j*.014,.028,.52-j*.014)
  shell(rust,0,.462,-.035,.704,.195,.578,.68,-.034)
  shell(oil,0,.563,-.063,.47,.057,.456);shell(steel,0,.599,-.067,.433,.057,.426)
  for(let i of side){
   const x=i*.159
   shell(oxide,x,.465,.206,.256,.187,.197)
   barrel(x,.47,.236,.09,.579,rust)
   for(let j=0;j<3;j++){
    block(steel,i*.347,.469,.117-j*.13,.045,.132,.113,0,0,i*.13)
    s(oil,[i*.272,.529,-.133+j*.056],[i*.391,.64,-.096+j*.056],.041)
   }
   for(let j=0;j<5;j++)pin(x+(j-2)*.036,.415,.306,.011)
   port(i*.102,.602,.132,.058,null,lava)
   block(clay,i*.287,.345,.312,.096,.058,.096)
   for(let j=0;j<3;j++)block(coal,i*.287,.329+.016*j,.361,.089,.009,.006)
   line(coal,[[x,.444,-.26],[i*.204,.393,-.367],[i*.179,.313,-.408]],.026)
   s(iron,[i*.179,.602,-.17],[i*.211,.785+i*.057,-.198],.006)
  }
  disc(rust,0,.645,-.091,.196,.051,.196);port(0,.49,.276,.094)
 }else if(k==='king'){
  const carmine=0x95351e
  egg(coal,0,.505,0,1.61,.598,1.282)
  for(let j=0;j<4;j++)shell(j===0?oxide:j===2?red:carmine,0,.51+j*.115,-.049*j,1.86-.155*j,.278,1.361-.151*j,.8,-.073)
  for(let i of side){
   for(let j=0;j<4;j++){
    const z=.312-.302*j,x=1.16+.14*sin(j*1.08),q=.267-.419*j
    const a=[.574*i,.51,z],b=[x*i,.681-.042*j,q],d=[(x+.33)*i,.241,q-.157],e=[(x+.41)*i,.01,q-.22]
    ram(a,b,.144,steel);ram(b,d,.108,oxide)
    curve(carmine,[b,[(x+.23)*i,.547-.042*j,q-.067],d,e],[.175,.143,.087,.006],7)
    port(...b,.108,null,j===0?lava:bronze)
    curve(red,[[.633*i,.68,z],[.897*i,.776,z-.027],[1.015*i,.842,z-.108]],[.232,.14,.005],5)
    for(let h=0;h<3;h++)pin(i*(.279+.145*h),.515+j*.102,.677-j*.119,.036)
   }
   const a=[i*.586,.526,.367],b=[i*1.066,.419,.799],d=[i*.966,.746,1.096]
   ram(a,b,.297,oxide);ram(b,d,.27,red)
   curve(coal,[a,[1.221*i,.565,.673],[1.174*i,.761,.982],d],[.062,.054],7)
   shell(red,...d,.666,.523,.639,.72,-.021)
   for(let j of side){
    curve(j>0?red:oxide,[[i*.937,.75+j*.131,1.166],[i*.914,.82+j*.276,1.449],[i*.726,.83+j*.183,1.696],[i*.652,.804+j*.064,1.767]],[.309,.188,.091,.009])
    for(let h=0;h<4;h++)p('gem',ivory,i*(.936-h*.051),.831+j*(.155-.016*h),1.37+.084*h,.062,.139,.074,j>0?PI:0)
   }
   port(i*.993,.746,1.367,.154,null,lava)
   s(oil,[.38*i,.61,.251],[.44*i,.896,.569],.118);port(.44*i,.905,.551,.19,null,lava)
   shell(steel,.304*i,1.009,-.153,.524,.38,.786)
   barrel(.304*i,1.041,.064,.151,.814,steel)
   for(let h=0;h<4;h++)block(bronze,i*.313,1.21,-.358+h*.102,.279,.036,.045)
   for(let j=0;j<3;j++)curve(0x469498,[[i*(.134+.101*j),.826,-.335],[i*(.181+.114*j),1.303-.084*j,-.49],[i*(.225+.133*j),1.512-.107*j,-.641]],[.154,.081,.007],5,5)
  }
  for(let j=-3;j<=3;j++)block(iron,j*.069,.509,.681,.032,.185-.019*abs(j),.055,.35)
 }else if(k==='cupboard_alien'){
  const oak=0x683622,sinew=0x682e3e,meat=0x983d42,scale=0x382637
  block(coal,0,.927,-.62,1.42,1.716,.19)
  for(let i of side){
   block(oak,0,.95+.868*i,-.393,1.603,.119,.749)
   block(clay,0,.943+.823*i,-.026,1.56,.022,.033)
   block(oxide,.693*i,.925,-.36,.118,1.682,.665)
   const a=-i*(i>0?.841:1.114)
   function plank(c,x,y,z,w,h,d){block(c,.716*i+i*x*cos(a)+z*sin(a),y,-i*x*sin(a)+z*cos(a),w,h,d,0,a)}
   plank(oak,.334,.926,0,.681,1.55,.073)
   for(let j of side){
    plank(oxide,.331,.931+j*.361,.035,.552,.63,.043)
    for(let h of side){
     plank(clay,.339+.272*h,.92+j*.363,.059,.022,.717,.011)
     plank(clay,.339,.92+j*.363+.311*h,.059,.556,.021,.011)
    }
    disc(bronze,.706*i,.928+.609*j,.02,.042,.15,.042)
   }
   plank(bronze,.604,.939,.082,.039,.283,.061)
   for(let j=0;j<10;j++)plank(0x542f20,.038+.065*j,.887,.058,.006,.915+.35*sin(j),.006)
   for(let j=0;j<3;j++){
    const n=j*1.07+i,a=.87-j*.121
    const route=curve(j%2?scale:sinew,[[.2*i,.794,-.173],[a*i,.418+.31*j,.357],[(1.14+.21*cos(n))*i,.128+.58*j,.724],[(.836+.33*sin(n))*i,.091+.692*j,1.21],[i*(.511+.371*sin(n)),.159+.67*j+.23*cos(n),1.244+.233*sin(n)]],[.301,.249,.199,.113,.008],19)
    for(let u=1;u<8;u++){
     const v=route.getPointAt(.29+.061*u)
     port(v.x-.051*i,v.y+.024,v.z+.042,.087-.006*u,null,meat)
    }
   }
   for(let j=0;j<5;j++)curve(0x584039,[[.44*i,1.226,-.196],[.514*i,1.407,.116],[i*(.327+.081*j),1.814-.061*j,.146+.034*j]],[.128,.068,.005],5,5)
  }
  egg(scale,0,1.04,-.014,1.042,1.331,.943,-.434)
  for(let j=0;j<5;j++)shell(j%2?scale:0x4b3940,0,1.196+.092*j,.026-j*.063,1.039-.099*j,.235,.981-.112*j,.703,-.061)
  egg(sinew,0,.875,.427,.841,.928,.446);egg(coal,0,.876,.529,.715,.776,.348)
  for(let j=0;j<26;j++){
   const a=j*PI/13,x=sin(a),y=cos(a)
   curve(j%2?ivory:clay,[[.36*x,.87+.382*y,.551],[.29*x,.87+.312*y,.744],[.19*x,.87+(.195+.068*sin(j*5))*y,.767]],[.092,.054,.003],5,6)
  }
  for(let i of side)for(let j=0;j<3;j++)port(i*(.105+.136*j),1.349-.049*j,.452-.031*j,.161-.024*j,null,0xd5fc55)
 }else if(k==='water_ghost'||k==='fire_ape'){
  const ape=k==='fire_ape',hide=ape?0x392420:0x213b3d,carapace=ape?0x673727:0x266064,trim=ape?0xaa5a2c:0x668579,light=ape?lava:cyan
  // Diving salvage suit and a knuckle-walking fuel carrier share hydraulic joints only.
  const y=ape?1.246:1.634,z=ape?.536:.287
  egg(hide,0,y-.469,-.048,ape?1.23:.911,1.164,.759,.257)
  shell(oil,0,.607,-.106,.754,.338,.631)
  for(let j=0;j<4;j++)shell(j===3?carapace:steel,0,y-.678+.123*j,.012,.777+.102*j,.158,.628+.056*j,.896,.038)
  for(let i of side){
   const x=i*(ape?.319:.273)
   const knee=[x*1.19,.388,.138],heel=[x,.154,-.056]
   ram([x*.718,.736,-.097],knee,.274,hide);ram(knee,heel,.192,steel)
   shell(carapace,...knee,.269,.258,.254);pin(x*1.19,.386,.268,.068)
   shell(oil,x,.134,.079,.332,.241,.553)
   for(let j=-1;j<=1;j++)curve(ape?clay:trim,[[x+.092*j,.144,.199],[x+.099*j,.102,.341],[x+.117*j,.017,.447-.039*abs(j)]],[.12,.091,.006],5,6)
   bottle(i*.302,y-.184,-.406,ape?.321:.236,ape?.759:.966,ape?red:bronze)
   const shoulder=[i*(ape?.699:.546),y-.206,.024],elbow=[i*(ape?.964:.769),y-.598,.115],hand=[i*(ape?.929:.674),ape?.21:.778,ape?.604:.514]
   ram(shoulder,elbow,ape?.352:.275,hide);ram(elbow,hand,.205,iron)
   egg(hide,...shoulder,ape?.68:.482,.546,.519)
   for(let j=0;j<3;j++){
    shell(j===2?trim:carapace,shoulder[0]+i*(.105-.051*j),y-.314+.131*j,.014,(ape?.688:.493)-.038*j,.204,.571-.046*j,.762,-.028)
    for(let n=-1;n<=1;n++)pin(shoulder[0]+i*(.101-.051*j)+.105*n,y-.325+.131*j,.303-j*.023,.024)
   }
   for(let j=0;j<4;j++){
    if(ape)curve(j%2?hide:carapace,[[.683*i,y-.272,.044],[(.821+.078*j)*i,y-.369,.161],[(.86+.08*j)*i,y-.53,.232]],[.184,.125,.003],6,6)
    else curve(j%2?steel:0x459198,[[.332*i,y-.23,-.247],[(.421+.111*j)*i,y+.169-.041*j,-.36],[(.61+.154*j)*i,y+.397-.083*j,-.486]],[.182,.096,.004],7,6)
   }
   const [X,H,Z]=hand
   if(ape){
    curve(hide,[elbow,[X,.456,.407],hand],[.378,.424,.332],9)
    shell(carapace,X,.369,.46,.429,.378,.491);shell(oil,X,.167,Z,.412,.296,.358)
    for(let n=-1;n<=2;n++){egg(oxide,X+.092*(n-.5),.135,Z+.101,.119,.242,.214,.339);pin(X+.092*(n-.5),.16,Z+.193,.041)}
    barrel(X,.512,.236,.141,.538,iron,true)
   }else if(i<0){
    shell(carapace,X,H,.446,.411,.41,.641)
    barrel(X,H,.459,.242,.792,trim)
    for(let j of side)s(bronze,[X+.119*j,H+.128,.529],[X+.119*j,H+.128,1.04],.038)
    port(X,H+.192,.774,.101)
   }else{
    shell(carapace,X,H,Z,.315,.363,.366)
    for(let j=-1;j<=1;j++)curve(iron,[[X+.091*j,H,.565],[X+.13*j,H-.095,.849],[X+.133*j,H-.331,.965],[X+.115*j,H-.446,.889]],[.119,.077,.045,.005])
   }
   curve(coal,[[i*.302,y+.141,-.45],[i*.57,y+.14,-.256],[shoulder[0]*1.3,y-.058,.017],[elbow[0]*1.19,y-.519,.177],[X,H+.087,Z]],[.056,.052],14)
   curve(oil,[[i*.222,y-.088,z+.132],[i*.458,y-.267,z+.091],[i*.432,y-.42,z-.103],[i*.351,y-.449,-.419]],[.084,.071],12)
  }
  if(ape){
   egg(hide,0,y-.02,z-.15,.693,.735,.572,-.256)
   egg(0x6b4636,0,y-.185,z+.061,.515,.436,.393)
   egg(coal,0,y-.213,z+.186,.482,.329,.193)
   for(let i of side){
    block(hide,i*.139,y+.096,z+.121,.324,.127,.136,0,0,i*.325)
    port(i*.151,y+.021,z+.148,.084,null,lava)
    curve(ivory,[[i*.189,y-.112,z+.181],[i*.197,y-.225,z+.289],[i*.144,y-.336,z+.326]],[.092,.069,.006],7)
    for(let j=0;j<4;j++)curve(j%2?hide:oxide,[[.208*i,y+.17-j*.113,z-.109],[.349*i,y+.095-j*.126,z-.088],[.457*i,y-.131-j*.114,z-.152]],[.178,.131,.005],7)
   }
   egg(oil,0,y-.065,z+.245,.265,.129,.129)
   for(let j=-2;j<=2;j++)p('gem',wear,.052*j,y-.32,z+.246,.043,.088,.055)
  }else{
   for(let i of side){
    for(let j=0;j<4;j++)pin(.23*i,y-.671+j*.119,.36+.029*j,.046,bronze)
    line(bronze,[[.381*i,y-.211,.254],[.397*i,y-.391,.421],[.274*i,y-.654,.384]],.031)
   }
   egg(bronze,0,y,z-.065,.652,.691,.602)
   disc(oil,0,y-.263,z-.042,.688,.085,.679)
   port(0,y+.045,z+.175,.448,null,0x44bdbc)
   for(let j=-2;j<=2;j++)block(oil,j*.058,y+.045,z+.439,.017,.266-.037*abs(j),.026)
   for(let i of side){
    block(oil,0,y+.045+i*.056,z+.445,.256,.017,.019)
    port(i*.217,y-.149,z+.169,.145,null,iron)
    for(let j=0;j<6;j++)pin(.186*sin(i*(j+.5)*PI/6),y+.045+.186*cos((j+.5)*PI/6),z+.348,.027)
   }
   port(0,y-.448,.404,.163)
  }
 }else if(k==='dog'){
  egg(oxide,0,.571,-.061,.523,.496,.993)
  for(let j=0;j<6;j++)shell(j%2?oxide:steel,0,.62,.304-j*.14,.628-.03*j,.382,.191)
  for(let i of side){
   for(let j of side){
    const a=[.194*i,.572,j*.334],b=[i*.287,.319,j*.334-.09],c=[i*.294,.096,j*.44]
    ram(a,b,.173,steel);ram(b,c,.113,bronze)
    shell(oxide,...a,.24,.265,.273);port(...b,.103,null,bronze)
    shell(oil,...c,.181,.153,.227)
    for(let n=-1;n<=1;n++)p('gem',wear,c[0]+.053*n,.065,c[2]+.141,.049,.147,.051,1.96)
   }
   p('gem',oxide,i*.178,.95,.39,.131,.337,.168,-.431,0,-i*.24)
   curve(oil,[[i*.171,.683,.554],[i*.345,.66,.278],[i*.339,.662,-.121],[i*.214,.539,-.432]],[.061,.037])
  }
  shell(steel,0,.766,.478,.501,.405,.49,.579,-.071)
  shell(oxide,0,.697,.716,.315,.151,.412);shell(oil,0,.539,.749,.261,.081,.315)
  for(let i of side){
   port(i*.125,.811,.677,.092,null,lava)
   for(let j=0;j<5;j++)p('gem',ivory,i*.099,.628,.647+j*.049,.044,j===4?.148:.083,.047,PI)
  }
  shell(oil,0,.871,-.158,.374,.246,.451);barrel(0,1.008,-.207,.153,.625,steel)
  curve(steel,[[0,.568,-.54],[.176,.741,-.786],[.244,.937,-.841],[.233,1.088,-.72]],[.097,.081,.041,.009])
 }else if(k==='dike'||k==='factory'){
  const c=k==='dike'?oxide:0xc18839
  for(let i of side){
   bottle(.257*i,.732,-.29,.129,.617,c)
   for(let j=0;j<5;j++){
    const y=.29+j*.109,x=(k==='dike'?.48:.24)*i
    block(j===4?c:steel,x,y,k==='dike'?.413:.299,.294,.085,.047,.31)
    for(let n of side)pin(x+n*.101,y,k==='dike'?.447:.326)
   }
   ram([.277*i,.755,-.196],[.583*i,1.013,-.103],.111,c)
   if(k==='dike')barrel(.431*i,1.024,.141,.125,.514,iron)
   else curve(oil,[[.223*i,.811,.127],[.534*i,.987,.215],[.521*i,.468,.133],[.398*i,.45,.007]],[.049,.037])
  }
  for(let j=-3;j<4;j++)block(iron,.038*j,.91,.318,.017,.083,.054)
 }else if(k==='ferry'){
  for(let i of side){
   for(let j=-3;j<=3;j++)pin(i*.271,.339,.811,.029)
   bottle(i*.311,.566,-.243,.114,.315,bronze)
   port(i*.167,.567,.443,.107,null,ivory)
   curve(oxide,[[i*.26,.527,.236],[i*.31,.414,.415],[i*.199,.484,.613]],[.045,.036])
   s(oil,[i*.341,.39,-.635],[0,1.233,0],.012)
  }
  for(let j=0;j<5;j++)block(iron,0,.141+j*.052,.84,.398,.018,.039)
 }else if(k==='aerial'||k==='core'){
  for(let j=0;j<8;j++){
   const a=j*PI/4,x=sin(a),z=cos(a),c=k==='core'?steel:bronze
   ram([.371*x,.479,.371*z],[.547*x,.142,.547*z],.076,c)
   curve(c,[[.386*x,.377,.386*z],[.657*x,.287,.657*z],[.764*x,.122,.764*z],[.733*x,.016,.733*z]],[.117,.074,.014],8)
   if(k==='core'){
    p('gem',0x44889e,x*.462,1.314+.113*(j%3),z*.462,.101,.465,.115,z*.306,0,-x*.306)
    for(let n=0;n<4;n++)s(iron,[x*.325,.486+n*.104,z*.325],[x*.488,.449+n*.104,z*.488],.056)
   }else{
    s(steel,[x*.184,1.16,z*.184],[x*.324,1.317,z*.324],.073)
    egg(c,x*.338,1.323,z*.338,.081,.081,.081)
   }
  }
 }else if(k==='hangar'){
  for(let i of side){
   ram([.368*i,.278,.027],[.369*i,.611,.564],.121,bronze)
   bottle(.316*i,.677,-.309,.15,.441,oxide)
   for(let j=0;j<6;j++)for(let h of side)pin(i*(.047+.096*j),.325+h*.165,.752,.031)
   port(i*.26,.647,.219,.128,null,ivory)
  }
 }
 })
 if(k==='south')model.add(deck12('heavy',1),track12('heavy',1))
 else if(!['dog','king','cupboard_alien','fire_ape','water_ghost'].includes(k))model.add(previous13(k))
 return articulated(k,model)
}
