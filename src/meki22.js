// Mekki. Positions are in world tiles. Bake each room's static fittings once.
// Gameplay ids are kept verbatim so the current save flags still address them.
function installMeki22(){
 const at=(a,id)=>a.points.find(p=>p.id===id)
 function move(a,id,x,z){
  const p=at(a,id);if(!p)return
  const chest=a.obstacles.find(k=>k.kind==='chest'&&k.x===p.x&&k.z===p.z)
  if(chest)Object.assign(chest,{x,z})
  p.x=p.lx=x;p.z=p.lz=z
  if(p.base){p.base[0]=x;p.base[1]=z}
  if(p.actor){p.actor.position.x=x;p.actor.position.z=z}
 }
 function landing(from,to,x,z){lands[from].gates.find(g=>g.to===to).landing=[x,z]}
 const wood=0x77442b,oak=0xb07440,steel=0x444440,ink=0x252321,sand=0xc49b67,brass=0xd29444,ivory=0xddd3ad,red=0x9e3827,green=0x487561
 function obstacle(a,x,z,w,d,kind='furniture22'){a.obstacles.push({kind,x,z,w:w*.5+.09,h:d*.5+.09})}
 function board(a,label,x,y,z,w,colour='#f6cc82'){
  const c=canvas(256,64),q=c.getContext('2d')
  q.fillStyle='#252826';q.fillRect(0,0,256,64)
  q.strokeStyle='#ad854c';q.lineWidth=4;q.strokeRect(2,2,252,60)
  q.font='bold 42px system-ui';q.fillStyle=colour;q.textAlign='center';q.fillText(label,128,48,228)
  const text=node(a.scene,new T.PlaneGeometry(w,w*.25),new T.MeshBasicMaterial({map:ctex(c)}),x,y,z)
  text.rotation.x=-.41
 }
 // Preserve animated pivots, share static vertices across the five chests.
 function bakeFixture(group,key){
  const parts=group.children.filter(o=>o.isMesh&&o.geometry===box5)
  if(!parts.length)return
  const mesh=foundry10('mekki22/'+key,part=>{
   for(const o of parts)part('slab',o.material.color,...o.position,...o.scale,o.quaternion,0,0,!!o.material.isMeshBasicMaterial)
  })
  group.remove(...parts);group.add(mesh)
 }
 const village=lands[12]
 // The actual potato rows in the town mesh are east of the central house.
 move(village,'garden',16.5,10)
 move(village,'12_1',10.22,6.5)
 const signs=foundry10('mekki22/fields',(p,l)=>{
  const b=(...a)=>p('slab',...a)
  for(let i=-4;i<=4;i++)b(i%2?0x81452c:0x9e5c36,8.8,1.04+i*.205,2.61,3.27,.2,.46)
  for(const x of [7.17,10.43]){
   b(wood,x,1.02,1.69,.27,1.99,2.24)
   for(let y=.21;y<2.01;y+=.22)p('rod',oak,x,y,2.77,.21,.21,.24,PI/2)
  }
  for(const x of [7.38,8.62])b(ink,x,.8,2.89,.12,1.62,.14)
  for(let i=0;i<5;i++)b(i%2?wood:0x68402c,7.55+i*.224,.76,2.89,.22,1.43,.08)
  for(const y of [.22,1.31])b(steel,8,y,2.96,1.1,.09,.08)
  b(steel,9.52,1.16,2.87,1.1,.92,.09)
  for(let x of [9.28,9.76])for(let y of [.98,1.37])b(0xc49554,x,y,2.94,.437,.34,.05)
  for(const z of [1.14,2.46]){
   const angle=z<2?.35:-.35
   b(ink,8.8,2.13,z,3.85,.16,1.57,angle)
   for(let j=-8;j<=8;j++)b(j%3?0x675446:0x84543b,8.8+.22*j,2.215,z,.209,.046,1.565,angle)
  }
  b(steel,8.8,2.51,1.8,3.94,.16,.19)
  b(steel,9.94,2.58,1.19,.32,.98,.25);b(ink,9.94,3.07,1.19,.42,.11,.32)
  for(const [x,z] of [[8,3],[15,2],[17,7],[12,9]]){
   b(wood,x,z===3?.03:.076,z,1.21,.087,.47)
   for(let i of [-1,1])b(0xffb65a,x+i*.61,1.33,z-.21,.095,.16,.09,0,0,0,true)
  }
  for(let i of [-1,1])b(wood,13+i*1.1,.405,14.95,.16,.81,.16)
  for(let i=0;i<4;i++)b(i%2?brass:ink,12.56+.3*i,.009,14.95,.266,.035,.3)
 })
 village.scene.add(signs)
 obstacle(village,8.8,1.81,3.39,1.88)
 for(const [x,z] of [[15.43,1.16],[16.6,6.1],[12.4,8.1]])obstacle(village,x,z,2.01,1.37)
 for(const [x,z] of [[6.6,5.78],[5.68,5.5],[17.8,4],[18.43,3.31],[20.56,10.24],[21.66,11.28],[7.85,13.25],[14,9]])obstacle(village,x,z,.72,.75)
 for(const [id,x,z] of [[13,12,9],[14,17,7],[15,15,2],[221,8,3]]){
  landing(id,12,x,z+1.24)
  landing(12,id,id===221?21:id===14?4:id===13?3:2,id===221?9.76:8.78)
 }
 landing(15,16,8.81,3.26);landing(16,15,6,8.25)
 const plans={
  13:{box:[1,9,1,10],people:[['13_0',4.8,7.3],['13_1',2.2,4.45],['13_2',5.94,3.94],['box8_7',8.6,7.36],['box8_8',7.04,7.36]]},
  14:{box:[1,11,1,10],people:[['14_0',5.61,4.47],['14_1',1.58,7.31],['14_2',9.53,7.7]]},
  15:{box:[0,8,1,10],people:[['15_0',4.64,3.82],['15_1',1.62,3.82],['15_2',.6,6.8],['15_3',4.11,8.62],['15_4',7.38,5.72],['15_5',7.36,2.54]]},
  16:{box:[1,9,1,9],people:[['16_0',5.65,6.6],['box1_6',1.51,5.78],['box2_6',3.05,5.78],['box3_6',4.59,5.78]]},
  221:{box:[18,25,2,11],people:[]}
 }
 for(const [key,{box,people}] of Object.entries(plans)){
  const id=+key,a=lands[id],[L,R,U,D]=box,mid=(L+R)/2,depth=(U+D)/2,N=R-L+1,M=D-U+1
  const back=U-.44,front=D-.1,door=a.gates[0].x
  // Replace the collision and art together; keep NPCs, stairs and interactive chests.
  a.authored22=true;a.box=[L+.28,R-.28,U+.28,D-.4]
  a.raw={...a.raw,solid:'0'.repeat(a.raw.w*a.raw.h)}
  FURNITURE[id]=''
  const old=resident.get(id)
  if(old){old.removeFromParent();resident.delete(id);old.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}
  for(const obj of a.scene.children.slice())if(obj.geometry?.type==='PlaneGeometry'&&obj.position.y<0)obj.removeFromParent()
  for(const args of people)move(a,...args)
  for(const point of a.points){
   if(['14_0','15_0','15_1','15_5'].includes(point.id))point.counter22=true
   if(point.lid){
    bakeFixture(point.actor,'chest');bakeFixture(point.lid,'lid')
   }
  }
  a.scene.background=new T.Color(0x181817)
  const shop=id===15,bay=id===221,mat=bay?steel:wood
  const fit=foundry10('house22/'+id,(p,l)=>{
   const b=(...v)=>p('slab',...v),rod=(...v)=>p('rod',...v)
   function solid(x,z,w,d){obstacle(a,x,z,w,d)}
   function feet(x,z,w,d,h,c=wood){for(const i of [-1,1])for(const j of [-1,1])b(c,x+i*(w-.14)/2,h*.5,z+j*(d-.14)/2,.09,h,.09)}
   function beam(x,z,h){b(wood,x,h/2,z,.16,h,.17);for(const y of [.12,h-.1])b(ink,x,y,z,.17,.17,.18)}
   function pane(x){
    b(ink,x,1.21,back+.17,1.31,1.14,.095)
    for(const i of [-1,1])for(const j of [-1,1])b(j===1?0xb2c3b6:0x8a998b,x+i*.29,1.21+j*.248,back+.22,.524,.459,.05)
    b(oak,x,.64,back+.24,1.43,.1,.24)
   }
   function lantern(x,z,y){
    b(ink,x,y+.15,z,.32,.11,.29)
    p('bevel',brass,x,y+.075,z,.38,.13,.36)
    p('pin',0xffce73,x,y-.069,z,.18,.21,.18,0,0,0,true)
    b(steel,x,y-.18,z,.24,.05,.19)
   }
   function crate(x,z,y=0){
    b(wood,x,y+.37,z,.81,.74,.75)
    for(let i=-2;i<=2;i++)b(i%2?0xa77144:0xb38051,x+i*.158,y+.38,z+.38,.151,.67,.025)
    for(let i of [-1,1]){
     b(ink,x+i*.31,y+.371,z,.072,.76,.83)
     b(steel,x,y+.37+i*.31,z+.4,.84,.069,.038)
    }
    b(0xd1b279,x,y+.37,z+.413,.27,.16,.031)
    if(!y)solid(x,z,.85,.81)
   }
   function shelf(x,z,w,mode){
    solid(x,z,w,.55)
    b(0x423026,x,.85,z,w,1.7,.46)
    for(const s of [-1,1])b(ink,x+s*(w-.077)/2,.91,z+.12,.078,1.82,.59)
    for(let i=0;i<4;i++){
     b(oak,x,.13+.545*i,z+.12,w,.081,.62)
     if(i===3)break
     for(let j=0;j<floor((w-.15)/.34);j++){
      const X=x-w/2+.25+j*.34,Y=.17+i*.545
      if(mode==='med'){
       const c=[0x679c95,0xbb6039,0xc09648,0x526262][(j+3*i)%4]
       rod(c,X,Y+.17,z+.24,.224,.34,.22);rod(ivory,X,Y+.18,z+.24,.227,.126,.23);rod(ink,X,Y+.36,z+.24,.171,.066,.17)
      }else{
       b((i+j)%2?green:0x875b3c,X,Y+.176,z+.2,.293,.35,.38)
       b((i+j)%2?brass:sand,X,Y+.192,z+.392,.207,.065,.028)
      }
     }
    }
   }
   function bed(x,z,c){
    solid(x,z,1.15,1.98)
    feet(x,z,1.1,1.98,.33);b(wood,x,.32,z,1.18,.17,2)
    b(oak,x,.52,z-.98,1.25,.86,.1)
    b(ivory,x,.49,z,1.08,.225,1.9)
    p('oval',0xffedd0,x,.629,z-.66,.86,.188,.43)
    b(c,x,.6,z+.29,1.105,.119,1.35)
    for(let k of [-1,1])b(sand,x,.665,z+.29+k*.508,1.095,.026,.05)
    for(let i of [-1,1])for(let j of [-1,1])rod(oak,x+i*.56,.442,z+j*.943,.104,.77,.104)
   }
   function rug(x,z,w,d,c){
    b(ink,x,.009,z,w,.016,d)
    b(sand,x,.02,z,w-.083,.017,d-.082)
    b(c,x,.03,z,w-.204,.012,d-.2)
    for(let i=-1;i<=1;i++)b(ivory,x+i*w*.235,.043,z,.28,.012,.28,0,.8)
   }
   function table(x,z,w,d){
    solid(x,z,w,d);feet(x,z,w,d,.63)
    b(wood,x,.627,z,w,.155,d)
    for(let i of [-1,0,1])b(i?0xb0814e:0xab744b,x,.733,z+d*.322*i,w+.06,.061,d*.31)
    b(ivory,x+.04,.777,z,.42,.026,.29,0,-.22)
    rod(brass,x-.34,.858,z-.023,.15,.175,.15)
   }
   function desk(x,z,w){
    solid(x,z,w,.44)
    b(ink,x,.347,z,w,.677,.44)
    for(let j=1;j<=floor(w/.28);j++)b(j%2?wood:0x774f34,x-w*.5+(j-.5)*w/floor(w/.28),.34,z+.226,w/floor(w/.28)-.012,.51,.025)
    b(oak,x,.686,z,w+.04,.103,.508)
    b(brass,x,.656,z+.263,w,.032,.028)
    for(let i of [-1,1])b(steel,x+i*(w-.12)*.5,.3,z+.25,.103,.588,.052)
   }
   function tv(x,z){
    b(0x434840,x,.988,z,.579,.473,.407)
    b(ink,x,.99,z+.216,.507,.37,.087)
    b(0x6daba1,x,.998,z+.262,.433,.302,.024)
    for(let i=0;i<3;i++)b(0xa9d2a1,x-.033,.933+i*.072,z+.278,.23+i*.04,.022,.016)
   }
   function wall(x,z,w,d,h){
    solid(x,z,w,d)
    b(mat,x,h/2,z,w,h,d)
    b(0xac8b64,x,h*.57,z,w+.02,h*.74,d+.02)
    b(0x574231,x,h,z,w+.035,.092,d+.035)
   }
   b(0x322920,mid,-.19,depth,N+.31,.32,M+.18)
   for(let i=0;i<M*2;i++){
    const c=bay?[0x605b50,0x5d5d54,0x585751]:[0x845e45,0x79513c,0x8b6247,0x885b3e]
    const W=N*(.29+.32*(i%5)/4)
    for(const [X,w] of [[L-.5+W/2,W],[R+.5-(N-W)/2,N-W]])b(c[(i*3+floor(X))%c.length],X,-.048,U-.25+i*.5,w-.014,.084,.487)
   }
   b(wood,mid,1,back,N,.01+2,.24)
   for(let i=0;i<6;i++)b(bay?(i%2?0x6b4530:wood):(i%2?0xb8a17e:0xb19a78),mid,.17+.337*i,back+.01,N,.33,.264)
   for(let i=0;i<=4;i++)beam(L-.35+i*(N-.3)/4,back+.104,2.12)
   b(ink,mid,2.07,back,N+.16,.162,.363)
   b(wood,mid,.197,back+.166,N,.32,.092)
   for(let i of [-1,1]){
    const X=mid+i*(N*.5-.059)
    b(wood,X,.566,depth,.207,1.141,M-.024)
    b(sand,X,.667,depth,.232,.801,M-.1)
    b(steel,X,1.103,depth,.246,.15,M)
    for(let j=0;j<4;j++)beam(X,U+.15+j*(M-.51)/3,1.224)
   }
   for(const [l,r] of id===16?[[L-.5,R+.5]]:[[L-.5,door-(bay?1.12:.74)],[door+(bay?1.12:.74),R+.5]]){
    b(wood,(l+r)/2,.255,front+.226,r-l,.51,.26)
    b(brass,(l+r)/2,.52,front+.226,r-l,.058,.285)
   }
   if(!bay){
    for(let i of [-1,1])lantern(mid+i*N*.34,back+.45,1.87)
    if(id!==16)rug(door,8.88,1.42,1.57,0x82412e)
   }
   if(id===13){
    pane(3.3);pane(7.95)
    shelf(1.72,1.19,1.69,'stock')
    desk(4.01,1.38,2.39)
    b(steel,3.68,.787,1.36,.74,.105,.387)
    for(let x of [4.41,4.87])rod(ink,x,.748,1.33,.28,.048,.28)
    rod(red,4.864,.94,1.32,.28,.215,.28);p('tire',ink,4.86,1.07,1.33,.2,.21,.16)
    wall(5.17,2.84,.19,4.21,1.36)
    wall(6.23,4.93,2.31,.18,.78);wall(9.01,4.93,.73,.18,.78)
    bed(6.43,2,0x905347);bed(8.48,2,0x86514d)
    rug(2.72,5.72,3.01,1.84,0x49635c);table(2.71,5.7,1.41,.85)
    rug(7.8,7.65,3.01,1.73,0x75422d)
    crate(8.83,5.98)
   }else if(id===14){
    pane(2.46);pane(9.61)
    for(let i of [-1,1]){
     for(let j of [-1,1])bed(6+i*3.62+j*.975,2.13,i===1?0x9c503d:green)
     wall(6+i*2.1,2.82,.19,4.02,1.23)
     wall(6+i*3.97,4.88,2.25,.18,.74)
    }
    shelf(6,1.24,2.83,'stock')
    rug(5.71,5.74,2.32,1.07,0x8e402d)
    desk(5.65,4.97,2.93)
    p('bevel',brass,6.43,.879,4.94,.24,.26,.25)
    bed(2.89,7.57,0x548082);table(9.37,6.57,1.64,.89)
   }else if(shop){
    shelf(1.56,1.13,2.83,'stock');shelf(4.66,1.13,2.9,'med')
    desk(1.62,4.32,2.49);desk(4.64,4.32,2.49)
    for(const x of [1.62,4.64]){
     rug(x,5.035,1.97,.96,x<3?0x87402b:0x37594b)
     rod(brass,x-.88,.864,4.31,.21,.258,.21)
     b(ivory,x+.8,.76,4.3,.438,.04,.311)
    }
    desk(7.34,3.03,1.77);tv(7.94,3.05)
    pane(7.37)
    b(green,4.65,.443,4.584,.55,.409,.029)
    for(let j of [0,1])b(ivory,4.65,.443,4.609,.117+j*.258,.383-j*.261,.041)
    for(let j of [-1,1])b(brass,1.66,.424,4.616,.07,.52,.058,0,0,j*.74)
    crate(7.61,8.95);crate(7.62,8.96,.75)
    table(.48,8.355,.904,.721)
   }else if(id===16){
    pane(7)
    shelf(2.73,1.18,3.72,'stock')
    for(let i=1;i<=3;i++)crate(i+.362,2.31)
    crate(2.36,2.311,.75);crate(4.54,2.37)
    wall(2.54,4.56,3.91,.177,.74)
    wall(5.41,2.63,.21,3.63,1.56)
    rug(3.08,6.01,4.62,1.43,0x436755)
    table(7.56,6.18,2.25,.93);crate(8.44,7.66)
    for(let i=0;i<3;i++)rod(i%2?red:steel,6.92+i*.24,.94,6.32,.17,.36,.17)
   }else{
    pane(19.26);pane(23.5)
    for(const x of [18.46,24.51]){
     for(let i=0;i<2;i++)crate(x,2.58+i*.924)
     for(let i=0;i<4;i++)p('tire',ink,x,.172+i*.26,5.19,1.13,1.13,1.26,PI/2)
     solid(x,5.19,1.14,1.1)
     lantern(x,back+.42,1.82)
    }
    shelf(21,2.14,2.81,'stock')
    for(let x of [19.6,22.5]){
     b(steel,x,.044,7.64,.19,.107,5.67)
     for(let j=0;j<10;j++)b(brass,x,.106,5.11+j*.56,.19,.025,.33)
    }
    for(const x of [20.54,21.54])for(let j=0;j<7;j++)b(0x473a33,x,.013,5.28+j*.74,.34,.041,.54)
    table(24.17,7.31,1.92,.893)
    for(let i=0;i<2;i++){
     const x=24.64-i*.715
     rod(i?red:green,x,.513,9.79,.663,1.011,.663)
     for(let y of [.14,.79])rod(steel,x,y,9.79,.69,.048,.69)
     solid(x,9.79,.68,.68)
    }
   }
  })
  a.scene.add(fit)
  if(shop){board(a,'装  备',1.58,1.947,1.3,1.84);board(a,'药  品',4.62,1.947,1.3,1.84,'#9ddcc4')}
  if(id===14)board(a,'I N N',5.93,1.99,1.38,1.89)
  if(bay)board(a,'麦 基  /  01',21,1.982,2.31,2.19)
  // Fresh minimap is taken after all fixtures in this scene have been installed.
  a.radar=null
 }
 village.radar=null
}
