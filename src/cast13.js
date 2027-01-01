// Gallery assets are independent instances, never move a live actor or share its mixer.
const castList13={lead:'雷班纳',tech:'克里夫',fighter:'英格丽特',wolf5:'红狼',apprentice:'学徒',aunt:'大婶',bartender:'酒保',biker:'骑手',boy:'男孩',clerk:'店员',clerk_blue:'蓝制服店员',coastal_family:'海边居民',dancer:'舞者',doctor:'博士',drifter:'流浪者',elder:'长者',foreman:'工头',girl:'女孩',grandma:'婆婆',guard:'守卫',hostess:'接待员',hunter:'猎人',inn:'旅店老板',local:'镇民',mechanic:'修车师傅',mechanic_blue:'修车工',miner:'矿工',nurse:'护士',optician:'眼镜商',patron:'酒客',punk:'街头青年',pupil:'学生',ranger:'巡猎者',robot:'巡逻机',robot_red:'红色巡逻机',scout:'侦察员',sentry:'哨兵',shop:'道具商',thug_boss:'匪首',thug_slim:'瘦匪',thug_stout:'壮匪',trader:'商贩',veteran:'老兵',worker:'工人'}
const skinMaps13=new Map()
async function skin13(name,src){
 if(!skinMaps13.has(name))skinMaps13.set(name,new T.TextureLoader().loadAsync('data:image/webp;base64,'+src).then(t=>{
  t.colorSpace=T.SRGBColorSpace;t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
 }))
 return skinMaps13.get(name)
}
async function figure13(id){
 const i=['lead','tech','fighter','wolf5'].indexOf(id)
 if(i!==-1){
  const a=await new GLTFLoader().parseAsync(bytes(i===3?WOLF_BODY:i?CREW[i-1]:HERO).buffer,'')
  const root=a.scene,mixer=new T.AnimationMixer(root)
  const n=['hero_c','crew_mechanic_c','crew_fighter_c'][i]
  const mat=i===3?null:new T.MeshStandardMaterial({map:await skin13(n,TEX[n]),roughness:.78})
  root.traverse(o=>{if(o.isMesh){if(mat)o.material=mat;else o.material.vertexColors=false;o.frustumCulled=false}})
  const idle=a.animations.find(c=>c.name==='Idle')
  mixer.clipAction(idle).play();mixer.update(.33);root.updateMatrixWorld(true)
  dress13(root,i,true)
  return root
 }
 const group=preparePerson(id,null)
 gait(group,0,0)
 return group
}
// Headgear, coat, hair, trousers and occupation. Each civilian uses one merged skinned draw.
const citizens13={
 apprentice:['cap',0xc28037,0x472b1c,0x334252,'spanner'],
 aunt:['bun',0x456e7c,0x6b3522,0x4c4037,'apron'],
 bartender:['wave',0x273649,0x211d21,0x252329,'tie'],
 biker:['goggle',0x703326,0x49332a,0x272832,'rider'],
 boy:['cap',0xe09c43,0x844321,0x38637a,'sling'],
 clerk:['cap',0xa83c2b,0x7a4228,0x554236,'apron'],
 clerk_blue:['cap',0x305179,0x36241b,0x423936,'apron'],
 coastal_family:['bob',0x3e746e,0x905634,0x5e4c39,'sling'],
 dancer:['plume',0x863445,0x272130,0x3d2738,'sash'],
 doctor:['bald',0xd7ddd8,0xc8ccca,0x2f465f,'med'],
 drifter:['hood',0x575535,0x261d18,0x503831,'sling'],
 elder:['bald',0x48634c,0xb5ae9d,0x3b3026,'beard'],
 foreman:['crop',0x4e5736,0x2e2928,0x5b4533,'sling'],
 girl:['bob',0x3b7d90,0x533228,0x424655,'bow'],
 grandma:['bun',0x795971,0xbab5b3,0x4d373f,'apron'],
 guard:['beret',0x455335,0x3c2923,0x373a2c,'armor'],
 hostess:['bob',0x41537a,0x222333,0x313142,'bow'],
 hunter:['wide',0x865334,0x3e261a,0x4d4234,'ammo'],
 inn:['bun',0x34578a,0x5a3624,0x3f3544,'apron'],
 local:['wave',0x445d79,0x28232c,0x423332,'sling'],
 mechanic:['cap',0x8d3027,0x40271a,0x40362b,'spanner'],
 mechanic_blue:['goggle',0x294972,0x67432f,0x3c3630,'spanner'],
 miner:['lamp',0x43516a,0x754537,0x66432f,'miner'],
 nurse:['nurse',0xad6262,0x744430,0xe1d3bc,'med'],
 optician:['bald',0x375778,0x928375,0x38261c,'glasses'],
 patron:['band',0x606937,0x302419,0x59402a,'beard'],
 punk:['hawk',0x272a38,0xbf3b26,0x332735,'rider'],
 pupil:['twins',0x41716b,0x29202a,0x343945,'bow'],
 ranger:['visor',0x2a425b,0x1c202c,0x262d38,'armor'],
 robot:['droid',0x487a9b,0x31343d,0x423e37,'robot'],
 robot_red:['droid',0x9e3022,0x342622,0x423d36,'robot'],
 scout:['goggle',0x4e6250,0x6d4c28,0x373f3d,'ammo'],
 sentry:['visor',0x833327,0x241d1a,0x2b2c2e,'armor'],
 shop:['band',0x405e8c,0xd3c3a0,0x614836,'sling'],
 thug_boss:['hawk',0x452729,0x253760,0x544529,'armor'],
 thug_slim:['hawk',0x28232d,0x384272,0x21232c,'rider'],
 thug_stout:['crop',0x423640,0x253a6d,0x4b4736,'beard'],
 trader:['wide',0x956f43,0x683e22,0x484135,'sling'],
 veteran:['beret',0x4f5440,0x938578,0x39342e,'beard'],
 worker:['lamp',0x295571,0x5c4b36,0x655738,'spanner']
}
const civilCache13=new Map()
function citizen13(role){
 if(civilCache13.has(role))return civilCache13.get(role)
 const [cap,coat,hair,pants,job]=citizens13[role]
 const brown=0x543325,steel=0x899198,black=0x211d1d,brass=0xc49052,ivory=0xe5d4b3,red=0xa63a2b
 const tint=['guard','hunter','patron','foreman','thug_boss','thug_stout','thug_slim','miner','drifter','mechanic','worker'].includes(role)?0xbe7851:0xecab7d
 const mask=cap==='visor'||cap==='droid',goggles=cap==='goggle',dress=['aunt','girl','grandma','hostess','pupil','nurse','dancer','inn'].includes(role)
 const strong=['thug_boss','thug_stout','mechanic','foreman','biker','guard','veteran','hunter'].includes(role),w=strong?.285:dress?.219:.25
 const ids=[]
 const obj=foundry10('npc13/'+role,(part,shaft)=>{
  let j=1
 
  const shape=(t,c,x,y,z,a,b,d,q=0,u=0,v=0)=>{part(t,c,x,y,z,a,b,d,q,u,v);ids.push([j,t])}
  const ball=(...a)=>shape('bolt',...a),box=(...a)=>shape('slab',...a),cyl=(...a)=>shape('pin',...a),line=(c,a,b,d)=>{shaft(c,a,b,d,'pin');ids.push([j,'pin'])}
  j=0
  ball(pants,0,.373,0,w,.12,.178)
  if(dress)shape('bevel',coat,0,.344,0,.327,.17,.258)
  for(let d of [1,-1]){
   const x=.079*d
   j=d===1?8:11;cyl(pants,x,.292,0,.113,.176,.124)
   if(!dress){
    box(0x67422a,x+d*.028,.312,.049,.069,.074,.03,0,.22*d)
    box(0x8e6441,x+d*.029,.334,.068,.072,.023,.012,0,.22*d);box(brass,x+d*.029,.325,.075,.01,.01,.005)
   }
   j++;cyl(pants,x,.16,0,.097,.149,.106)
   cyl(brown,x,.105,0,.117,.116,.121)
   cyl(strong?brass:0x826449,x,.155,0,.12,.017,.136)
   if(!dress)ball(job==='robot'?steel:brown,x,.22,.041,.109,.109,.066)
   j++;ball(brown,x,.054,.034,.138,.124,.21);box(black,x,.015,.03,.116,.029,.17)
   box(0x372921,x,.033,.112,.099,.019,.022)
   for(let a=0;a<3;a++)box(0xb49367,x,.084-a*.008,.069+.014*a,.059,.007,.01,0,.19*d*(a%2?1:-1))
   j=d===1?4:6
   ball(coat,.155*d,.558,0,.124,.136,.148)
   line(coat,[.155*d,.553,0],[.193*d,.457,.01],.101)
   if(job==='armor'||job==='robot'||job==='rider')ball(pants,.164*d,.585,0,.143,.104,.162)
   j++;line(dress?tint:coat,[.193*d,.478,.012],[.225*d,.378,.016],.078)
   cyl(strong?brown:ivory,.218*d,.404,.018,.092,.03,.093)
   cyl(0x664426,.211*d,.425,.016,.096,.013,.101)
   box(brass,.226*d,.418,.062,.021,.022,.014)
   ball(strong||mask?brown:tint,.229*d,.355,.017,.092,.113,.097)
  }
  j=1
  shape('bevel',coat,0,.516,0,w,.237,.195,0,0,PI)
  ball(coat,0,.583,0,w*1.16,.124,.198)
  cyl(brown,0,.417,0,w*1.01,.042,.209)
  box(brass,0,.417,.099,.054,.036,.009)
  box(brown,-.091,.401,.071,.067,.076,.045)
  box(0x8c5e38,-.091,.421,.093,.07,.027,.009)
  cyl(tint,0,.655,0,.113,.102,.116)
  cyl(job==='rider'||job==='ammo'?red:brown,0,.634,0,w*.84,.056,.202)
  for(let d of [-1,1]){
   box(dress?ivory:0x81543a,.045*d,.606,.096,.042,.085,.014,.04,.12*d,-d*.73)
   box(brass,.061*d,.607,.105,.012,.012,.006)
  }
  if(role==='girl'){
   for(let d of [-1,1])box(ivory,d*.087,.462,.086,.012,.191,.014,0,.17*d,.11*d)
   box(ivory,0,.344,.119,.184,.133,.026,.061)
   box(0x7397a0,0,.336,.14,.127,.052,.015)
  }
  if(role==='doctor'){
   for(let d of [-1,1]){
    box(ivory,.09*d,.473,.073,.071,.267,.031,.02,.21*d,-d*.12)
    box(steel,.091*d,.48,.097,.055,.018,.008)
   }
   for(let a of [-1,0,1])cyl(a===0?red:0x347789,.093+.016*a,.512,.098,.011,.067,.012)
  }
  if(job==='rider'||job==='ammo'||job==='armor'||job==='spanner'||job==='miner'||job==='med'||job==='sling'){
   const bag=job==='med'?ivory:job==='armor'?0x3b4037:brown
   box(bag,0,.494,-.116,.203,.194,.107)
   ball(bag,0,.56,-.153,.221,.067,.072)
   for(let x of [-.061,.061]){box(black,x,.494,-.177,.017,.178,.014);box(brass,x,.523,-.186,.028,.025,.011)}
   if(job==='spanner'){line(steel,[-.09,.399,-.184],[-.095,.611,-.19],.024);shape('tire',steel,-.095,.619,-.19,.062,.062,.06)}
   else if(job==='med'){box(red,0,.489,-.185,.018,.084,.012);box(red,0,.489,-.184,.083,.018,.012)}
  }
  if(job==='apron'||job==='spanner'||job==='med'){
   const c=job==='spanner'?pants:ivory
   box(c,0,.488,.102,.149,.159,.017)
   for(let d of [-1,1]){box(c,d*.062,.581,.09,.024,.083,.018,.26);ball(brass,d*.062,.56,.116,.018,.018,.015)}
   if(job==='apron')box(c,0,.367,.125,.199,.14,.015,.02)
   if(job==='spanner'){
    box(steel,.062,.509,.122,.023,.108,.014,0,0,-.3);cyl(steel,.077,.564,.121,.048,.018,.045,PI/2)
    box(brown,0,.476,.137,.119,.045,.012)
   }
   if(job==='med'){box(red,0,.524,.115,.019,.073,.009);box(red,0,.524,.116,.069,.019,.009)}
  }else if(job==='armor'||job==='robot'){
   box(pants,0,.525,.089,.216,.148,.043);box(coat,0,.553,.112,.198,.069,.018)
   for(let i=-2;i<=2;i++)box(steel,i*.038,.482,.118,.026,.057,.016)
   box(brass,0,.555,.123,.095,.016,.01)
  }else if(job==='bow'||job==='tie'||job==='sash'){
   for(let d of [-1,1])ball(ivory,.036*d,.576,.102,.075,.049,.044,0,0,.32*d)
   box(red,0,.555,.123,.025,.083,.021)
  }else{
   box(brown,0,.519,.107,.043,.315,.022,.05,0,.78)
   box(0x855335,.102,.417,.092,.115,.109,.061)
   box(brown,.102,.451,.126,.12,.042,.023)
   ball(brass,.102,.435,.143,.019,.019,.014)
   if(job==='ammo')for(let n=-2;n<=2;n++)cyl(brass,n*.028,.513-n*.028,.136,.025,.074,.024,0,0,.75)
  }
  j=2
  if(mask){
   shape('oval',coat,0,.819,0,.363,.341,.364)
   box(0x575456,0,.824,.124,.318,.156,.103)
   box(black,0,.824,.13,.301,.139,.098)
   for(let a=-2;a<=2;a++)box(steel,.022*a,.733,.145,.01,.032,.008)
   for(let a of [-1,1]){
    box(brass,a*.139,.824,.181,.009,.097,.009)
    box(0x363537,a*.126,.743,.095,.041,.108,.074,.13,.32*a,.31*a)
   }
   for(let d of [-1,1]){
    box(0x64cacf,.065*d,.826,.18,cap==='visor'?.133:.041,cap==='visor'?.024:.066,.01)
    cyl(steel,.17*d,.823,0,.039,.111,.113,0,0,PI/2)
   }
   if(job==='robot'){cyl(black,0,1,0,.016,.095,.018);ball(brass,0,1.046,0,.047,.047,.047)}
   return
  }
  const young=['pupil','girl','boy','apprentice'].includes(role)
  const stern=strong||job==='rider'||job==='ammo'
  shape('oval',tint,0,.829,0,.32,.346,.31)
  ball(tint,0,.761,.065,.23,.168,.165)
  shape('oval',hair,0,.891,-.042,.36,.313,.319)
  for(let d of [-1,1]){
   ball(tint,.154*d,.812,.004,.059,.081,.053)
   const iris=young||dress?.039:.032,eyeh=young||dress?.05:.039
   ball(0xf2e6d7,.059*d,.83,.142,.062,eyeh,.022,0,.29*d,.1*d)
   ball(hair===0x222333?0x443021:0x674233,.056*d,.83,.15,iris,eyeh,.016,0,.28*d)
   ball(black,.056*d,.834,.156,iris*.76,eyeh*.83,.013,0,.28*d)
   ball(0xfff2dc,.056*d-.006,.84,.164,.011,.012,.006)
   box(black,.059*d,.831+eyeh*.43,.151,.06,.008,.01,0,.29*d,(stern?.26:.093)*d)
   box(hair,.062*d,.873,.145,.064,strong?.016:.011,.012,0,.27*d,(stern?.31:.052)*d)
   if(!['bald','band','hawk'].includes(cap))ball(hair,.133*d,.891,.058,.073,.16,.087,0,0,d*.23)
   if(cap==='bob'||cap==='twins'||cap==='hood')ball(cap==='hood'?coat:hair,.161*d,.802,-.048,.114,.336,.224,0,0,d*.15)
   if(job==='med'&&role==='doctor'||job==='glasses'){
    shape('tire',0x5c4a38,.064*d,.828,.16,.112,.112,.046)
    box(steel,0,.831,.161,.034,.009,.013)
   }
  }
  ball(0xc97d56,0,.8,.148,.029,.036,.035)
  for(const d of [-1,1])box(0x74382a,.012*d,.756,.148,.024,.008,.009,0,0,(stern?-.13:.21)*d)
  if(cap!=='bald'&&cap!=='hawk')for(let k=-2;k<=2;k++)shape('gem',hair,k*.05,.917,.129-.009*k*k,.082,.106+.029*sin(k+1),.061,PI+.11,-.056*k,-.28)
  if(job==='beard'||job==='miner')ball(hair,0,.728,.083,.248,.138,.154)
  if(role==='mechanic'||role==='veteran'||role==='foreman')for(let d of [-1,1])ball(hair,d*.034,.769,.145,.087,.031,.025,0,0,-.20*d)
  if(role==='mechanic'){
   for(let a of [-1,1])box(0x372922,.052*a,.955,.198,.014,.051,.012,0,.07*a,.37) 
   for(let d of [-1,1]){
    box(0x43312b,d*.137,.838,.051,.072,.126,.03,.14,.92*d)
    box(steel,d*.154,.816,.063,.026,.021,.025)
   }
  }
  if(role==='doctor'){
   for(let d of [-1,1])for(let k=0;k<3;k++)shape('gem',hair,d*.151,.893+k*.047,-.01,.094,.195,.11,0,0,-d*(1.12+k*.21))
   box(steel,0,.955,.143,.23,.036,.026);shape('rod',steel,0,.964,.164,.084,.044,.084,PI/2)
   shape('rod',0x7cb7c9,0,.964,.19,.06,.019,.06,PI/2)
  }
  if(role==='girl'||role==='pupil'){
   for(let d of [-1,1]){
    ball(hair,d*.16,.77,-.063,.105,.33,.136,.23,-.13,-.2*d)
    ball(0x973723,d*.163,.845,-.001,.105,.044,.113)
   }
  }
  if(cap==='bun')ball(hair,0,1,-.106,.158,.146,.143)
  if(cap==='hawk'||cap==='plume')for(let i=-2;i<=2;i++)shape('gem',cap==='hawk'?hair:red,.017*i,1.036,.055*i,.089,.223-.026*abs(i),.115,.41*i)
  if(['cap','wide','beret','lamp','nurse','goggle','hood'].includes(cap)){
   const c=cap==='lamp'?0xcf8425:cap==='nurse'?ivory:cap==='goggle'?brown:coat
   shape('oval',c,0,.964,-.019,.389,.199,.391)
   shape('rod',brown,0,.95,-.018,.381,.04,.388)
   if(cap==='wide')shape('rod',0x966535,0,.946,0,.546,.027,.53)
   if(cap==='cap'||cap==='lamp')ball(c,0,.937,.144,.342,.034,.22)
   if(cap==='beret')box(brass,.077,.963,.158,.049,.047,.03)
   if(cap==='lamp'){shape('rod',black,0,.987,.187,.084,.053,.084,PI/2);shape('rod',ivory,0,.987,.217,.065,.014,.065,PI/2)}
   if(cap==='nurse'){box(red,0,.986,.173,.062,.018,.012);box(red,0,.986,.174,.018,.06,.012)}
   if(goggles)for(let d of [-1,1]){shape('rod',brass,.068*d,.969,.188,.115,.048,.115,PI/2);shape('rod',0x548397,.068*d,.969,.216,.091,.009,.091,PI/2)}
  }else if(cap==='band')shape('rod',coat,0,.942,-.012,.355,.038,.355)
  else if(!['bald','hawk'].includes(cap))for(let k=-2;k<=2;k++)ball(hair,k*.06,.946,.111-.013*k*k,.077,.124,.068,.13,.05,-.38)
 })
 const g=obj.children[0].geometry,count=g.attributes.position.count
 const skinIndex=new Uint8Array(count*4),weight=new Uint8Array(count*4)
 let at=0
 for(const [idx,t] of ids){
  const n=counts13[t]
  for(let k=0;k<n;k++){skinIndex[at*4]=idx;weight[at*4]=255;at++}
 }
 if(at!==count)throw Error('NPC vertex groups '+role+' '+at+'/'+count)
 // Proportion, jawline and textile weathering baked once. No per-frame CPU work.
 const pos=g.attributes.position,color=g.attributes.color
 const age=['girl','boy','pupil','apprentice'].includes(role),aged=['doctor','grandma','elder','optician','veteran'].includes(role)
 const scaleX=role==='thug_stout'?1.19:role==='thug_slim'?.81:role==='mechanic'||role==='foreman'?1.135:dress?.953:1
 const scaleY=age&&role!=='girl'?.895:role==='doctor'||role==='thug_slim'?1.125:role==='hunter'||role==='thug_boss'?1.061:1
 for(let n=0;n<count;n++){
  let x=pos.getX(n),y=pos.getY(n),z=pos.getZ(n)
  const skull=skinIndex[n*4]===2
  if(skull){
   const jaw=clamp((.848-y)*6,0,1)
   x*=scaleX*(1-jaw*(strong?.042:dress?.255:.13))
   y=.665+(y-.665)*scaleY
   if(aged&&y<.8)z+=.08*(.8-y)
  }else if(skinIndex[n*4]<8)x*=Math.sqrt(scaleX)
  pos.setXYZ(n,x,y,z)
  const scuff=abs(sin(183*x+275*y+713*z)),fade=skull?1:(.88+.12*scuff)*(.95+.08*cos(98*y))
  color.setXYZ(n,color.getX(n)*fade,color.getY(n)*fade,color.getZ(n)*fade)
 }
 g.computeBoundingSphere()
 g.setAttribute('skinIndex',new T.Uint8BufferAttribute(skinIndex,4))
 g.setAttribute('skinWeight',new T.Uint8BufferAttribute(weight,4,true))
 const model=obj.children[0]
 model.material=townMat13
 civilCache13.set(role,model);return model
}
// Keep a matte cloth finish at map scales, no metallic scratch noise on skin.
const townMat13=new T.MeshStandardMaterial({roughness:.88,metalness:.025,vertexColors:true})
townMat13.userData.forge11=true
townMat13.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 seam13;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nseam13=position;')
 shader.fragmentShader='varying vec3 seam13;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float thread = fract(dot(floor(seam13*vec3(256.,430.,115.)),vec3(.234,.728,.576)));
  float textile=1.-smoothstep(.646,.685,seam13.y);
  float dust=1.-smoothstep(.04,.37,seam13.y);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.174,.097),dust*(.027+.067*thread)+.074*step(.977,thread)*textile);
  diffuseColor.rgb*=1.+(.1*thread-.046)*textile;
 `)
}
const counts13=Object.fromEntries(Object.entries({
 bolt:new T.SphereGeometry(.5,7,5),oval:new T.SphereGeometry(.5,14,10),slab:new T.BoxGeometry(),
 pin:new T.CylinderGeometry(.5,.5,1,6),bevel:new T.CylinderGeometry(.39,.5,1,12),rod:new T.CylinderGeometry(.5,.5,1,12),gem:new T.CylinderGeometry(.08,.5,1,5),tire:new T.TorusGeometry(.4,.1,7,24)
}).map(([k,g])=>[k,g.attributes.position.count]))
// Attach to the animated thorax using a local bind frame. Sockets stay below the chin even during sprinting.
function dress13(root,i,album=false){
 const bone=root.getObjectByName('mixamorig_Spine2')
 if(!bone)return
 root.traverse(o=>{
  if(!o.isMesh||!o.material||o.material.userData.tailored13)return
  const m=o.material=o.material.clone()
  m.userData.forge11=m.userData.tailored13=true
  m.roughness=.74
  m.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec3 al=diffuseColor.rgb;
    float cloth=smoothstep(.0,.125,al.b-al.r*.74);
    float skin=smoothstep(.11,.58,al.r)*smoothstep(.1,.35,al.g)*(1.-cloth);
    float ink=dot(al,vec3(.265,.65,.085));
    al=mix(al,vec3(ink),.19-.13*skin);
    al=mix(al,al*vec3(.49,.65,.72),cloth);
    diffuseColor.rgb=max(vec3(.006,.004,.003),al*(.88+skin*.18) + (al-vec3(.21))*.044);
   `)
  };m.customProgramCacheKey=()=> 'cast-cloth-v13'
 })
 const mount=foundry10('rig13/'+i+'/'+album,(p,s,line,loft)=>{
  const dark=0x332720,leather=0x65402a,edge=0x95633f,gold=0xb48951,steel=0x737773,iron=0x34373b,linen=0xd6c09a
  const c=[0x254361,0x975627,0x752d25,0x792321][i]
  const box=(...a)=>p('slab',...a),rivet=(...a)=>p('bolt',...a)
  const strap=(a,b,d,shade=leather)=>{
   const [x,y,z]=a,[u,v,w]=b,l=Math.hypot(u-x,v-y,w-z)
   box(shade,(u+x)/2,(y+v)/2,(z+w)/2,d,l,.009,Math.atan2(w-z,v-y),0,-Math.atan2(u-x,v-y))
  }
  const buckle=(x,y,z,w)=>{
   box(gold,x,y,z,w,.019,.006)
   box(dark,x,y,z+.003,w*.67,.012,.003)
   box(edge,x,y,z+.005,w*.48,.015,.002)
  }
  function pocket(x,y,z,w,h,d,side=1){
   p('oval',dark,x,y,z,w*1.13,h*1.1,d*1.33)
   box(leather,x,y,z,w,h,d)
   box(edge,x,y+h*.25,z+side*d*.5,w*1.02,h*.39,d*.18,.09)
   box(dark,x,y,z+side*d*.59,w*.17,h*.93,.006)
   rivet(gold,x,y,z+side*d*.66,.008,.008,.004)
  }
  // Soft collar built in asymmetric tiers, then a stitched harness.
  if(i===0||i===3){
   p('oval',i===0?0x192c41:0x4d1917,0,.029,-.004,.16,.043,.14)
   p('oval',c,0,.034,.005,.169,.036,.143,.08,0,.083)
   p('oval',i===0?0x314d65:0x933525,0,.047,0,.162,.018,.125,0,0,-.09)
   p('oval',c,.054,.028,-.055,.066,.043,.046)
   if(i===0){
    loft(c,[[[.035,.038,-.057],[.067,.044,-.055],[.067,.035,-.053],[.035,.03,-.051]],[[.09,-.03,-.136],[.131,-.017,-.117],[.131,-.022,-.117],[.09,-.035,-.136]],[[.113,-.087,-.143],[.142,-.106,-.128],[.142,-.111,-.128],[.113,-.092,-.143]]])
   }
  }
  for(const d of [-1,1]){
   strap([d*.036,-.081,.062],[d*.047,.016,.043],.017)
   buckle(d*.041,-.024,.06,.022)
   rivet(steel,d*.039,-.047,.063,.006,.006,.004)
   if(i===0){
    p('oval',dark,.07*d,.003,-.001,.074,.051,.102)
    p('oval',i===0?0x4c514c:0x866342,.07*d,.009,0,.07,.042,.099)
    for(let a=0;a<3;a++)rivet(gold,d*(.049+a*.013),.012,.049-.003*a,.006,.006,.006)
   }
  }
  if(i===3){
   // Crimson rescue captain. A split, travel-worn cloak for the neutral viewer only.
   for(let k=-3;k<=3;k++){
    p('rod',dark,.014*k,-.033+.007*k,.084,.012,.033,.012,0,0,.46)
    p('rod',gold,.014*k-.008,-.016+.007*k,.084,.011,.011,.011,0,0,.46)
   }
   buckle(.065,-.006,.084,.022)
   if(album){
    for(let k=-8;k<8;k++){
     const panel=(t,x)=>[x*(.011+.011*t),.023-t*(.257+.012*sin(x*.9)),-.063-.091*t-.012*cos(x*1.4)]
     const row=t=>[panel(t,k),panel(t,k+1),panel(t,k+1).map((v,l)=>l===2?v+.004:v),panel(t,k).map((v,l)=>l===2?v+.004:v)]
     loft(k===-8||k===7?gold:k%2?0x751d21:0x8d2426,[row(0),row(.53),row(1)])
    }
   }
   return
  }
  if(i===0){
   strap([-.059,-.068,.069],[.055,.016,.063],.023,dark)
   pocket(-.022,-.06,.071,.043,.043,.016)
   buckle(.019,-.012,.073,.025)
  }else if(i===1){
   pocket(0,-.048,.066,.054,.047,.022)
   for(let a=-1;a<=1;a++)p('rod',a===1?gold:steel,.013*a,-.014,.074,.009,.031+.008*a,.009)
  }else{
   for(let a=-2;a<=2;a++){
    p('rod',gold,.014*a,-.045,.072,.012,.044,.012)
    p('rod',dark,.014*a,-.05,.072,.013,.018,.013)
    p('cone',0x995c36,.014*a,-.017,.072,.012,.014,.012)
   }
  }

  p('oval',dark,0,-.046,-.074,.16,.152,.106)
  box(i===0?0x66553f:i===1?0x765237:0x494734,0,-.043,-.086,.144,.137,.079)
  p('oval',edge,0,-.008,-.107,.162,.055,.061)
  for(let d of [-1,1]){
   box(dark,.044*d,-.046,-.127,.014,.125,.008)
   box(gold,.044*d,-.014,-.137,.019,.017,.005)
   box(leather,.044*d,-.014,-.141,.012,.012,.004)
   pocket(d*.077,-.065,-.085,.032,.063,.053,-1)
  }
  if(i!==2){
   p('rim',i===0?0x927550:0x584633,0,.018,-.095,.16,.052,.052,0,0,PI/2)
   for(let d of [-1,1]){
    p('rim',dark,d*.049,.018,-.095,.013,.054,.054,0,0,PI/2)
    p('rim',0xaf8855,d*.081,.018,-.095,.003,.036,.036,0,0,PI/2)
   }
  }
  if(i===0){
   pocket(0,-.063,-.139,.069,.068,.026,-1)
   s(iron,[-.072,-.105,-.135],[-.072,.079,-.134],.004)
   box(iron,-.072,-.033,-.132,.029,.068,.023)
   for(let k=0;k<4;k++)box(steel,-.072,-.019-k*.008,-.146,.023,.003,.004)
  }
  if(i===1){
   box(iron,0,-.052,-.132,.095,.057,.013)
   for(let j=-2;j<=2;j++)box(0xc88426,.017*j,-.052,-.142,.009,.041,.005,.02,0,.33)
   line(steel,[[-.067,-.113,-.137],[-.079,.023,-.139]],.013)
   p('tire',steel,-.08,.033,-.139,.042,.042,.04)
   for(let x of [-.075,-.059])box(dark,x,-.078,-.137,.008,.025,.013)
  }
  if(i===2)for(let a=-3;a<=3;a++){
   const x=a*.017
   p('rod',gold,x,-.061,-.135,.014,.072,.014)
   p('cone',0x995c36,x,-.015,-.135,.014,.023,.014)
   p('rod',dark,x,-.053,-.135,.015,.027,.015)
  }
 })
 // The GLTF rigs have individual bind orientations. Cancel only the bind transform.
 root.updateMatrixWorld(true)
 const pivot=new T.Group(),bind=new T.Matrix4().copy(root.matrixWorld).invert().multiply(bone.matrixWorld)
 const origin=new V().setFromMatrixPosition(bind)
 pivot.matrix.copy(bind).invert().multiply(new T.Matrix4().makeTranslation(...origin.toArray()))
 pivot.matrixAutoUpdate=false
 if(i===3)mount.scale.setScalar(1.92)
 pivot.add(mount);bone.add(pivot)
}
// Swap the anonymous tavern stand-in without touching its interaction or collision data.
async function bindWolf13(point){
 const old=point?.actor
 if(!old?.parent)return
 // When available, clone the ready rescue actor, including its posed cape and rig.
 // Separate bones for conversation, shared GPU buffers and albedo.
 let wolf
 if(typeof wolfBody5!=='undefined'&&wolfBody5){
  drape5()
  wolf=wolfBody5.clone()
  const copies=new Map(),list=[]
  wolfBody5.traverse(o=>list.push(o))
  let j=0;wolf.traverse(o=>copies.set(list[j++],o))
  for(const [src,dst] of copies)if(src.isSkinnedMesh){
   const sk=src.skeleton
   dst.bind(new T.Skeleton(sk.bones.map(b=>copies.get(b)),sk.boneInverses),src.bindMatrix)
  }
  wolf.scale.setScalar(.82)
 }else{
  wolf=await figure13('wolf5')
  wolf.scale.setScalar(1.18)
 }
 wolf.position.copy(old.position);wolf.quaternion.copy(old.quaternion);wolf.visible=old.visible
 old.parent.add(wolf);old.removeFromParent();walkers.get(old)?.skeleton.dispose();point.actor=wolf
}
