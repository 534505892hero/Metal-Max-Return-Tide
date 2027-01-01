// Sector-local caches. The detector, fleet and player inventory remain the only sources of state.
function fish16(){
 return foundry10('sewer16',(p,s)=>{
  const fin=0x25777a,scale=0x304751,rust=0xab6932,bone=0xffdd97
  p('oval',fin,0,.86,0,1.28,1.51,2.26)
  p('oval',scale,0,.67,.45,1.33,1.05,1.47)
  p('oval',0x310e18,0,.6,1.02,1.13,.76,.46)
  for(const sign of [-1,1]){
   p('gem',fin,sign*.95,.58,-.05,1.14,.13,.86,0,sign*.53,sign*.25)
   p('gem',rust,0,.83+sign*.37,-1.26,.26,.66,.96,sign*.81)
   for(let i=0;i<4;i++)p('rim',rust,sign*.49,.8,.28-i*.19,.25,.89,.25,.2,0,.13*sign)
   p('oval',scale,sign*.47,1.23,.67,.41,.36,.4)
   p('oval',0xff5625,sign*.5,1.24,.78,.33,.23,.29,0,0,0,true)
   for(let i=-3;i<=3;i++)p('gem',bone,i*.131,.595+sign*(.226-i*i*.009),1.23-i*i*.008,.093,.295,.082)
   s(rust,[0,1.34,.36],[sign*.21,1.94,.84],.058)
   p('oval',0x58fff2,sign*.21,1.95,.86,.162,.17,.162,0,0,0,true)
  }
  for(let i=0;i<5;i++)p('gem',rust,0,1.48-i*.079,.25-i*.24,.134,.74,.378,-.45)
 })
}
function discovery16(){
 Object.assign(goods,{
  '220炮':{...goods['205加农炮'],id:16220,mass:1120,power:845,unique:true,note:'火场掩体出土，超重型单体主炮。'},
  '195加农炮':{...goods['205加农炮'],id:16195,mass:920,power:714,unique:true},
  '台风':{...goods['气旋'],id:16191,mass:710,power:576,unique:true}
 })
 DB.ENEMIES.sewer16={...DB.ENEMIES.mm_38,name:'异形鱼',hp:525,atk:73,def:48,weak:'电磁',boss:true,exp:172}
 sizes9.sewer16=[3.24,2.27,2.1]
 for(const i of [150,152,154]){
  let c=lands[i]?.points.find(p=>p.id==='cache');if(c)c.name=c.originalTitle='遗留物资'
 }
 const rooms=['弗里东海岸 · 潮洞入口','海岸洞 · B1 断桥','海岸洞 · B2 机库','海岸洞 · B3 埋车层','索鲁水道 · 泵房','索鲁水道 · 集污池','幽灵兵工厂 · 装配车间','幽灵兵工厂 · 地下回廊','幽灵兵工厂 · 输送台','幽灵兵工厂 · 重装库','焦土兵工厂 · B2 光学库','焦土兵工厂 · B3 火炮库','弗里补给站 · 后洞']
 rooms.forEach((name,j)=>{
  const i=280+j,type=i<284||i===292?'mine':i<286?'water':'interior'
  const a=makeDistrict15(i,district15[i]={name,type,foot:i===284||i===285})
  const wall=(x,z,w,d,h=1.05,c=0x525353,flag)=>{
   const mesh=block5(a.scene,c,w,h,d,x,h/2,z);a.bulk15.push({mesh,x,z,w:w/2+.1,h:d/2+.1,flag})
  }
  const art=foundry10('depot16/'+i,(p,s)=>{
   const slab=(...v)=>p('slab',...v),iron=0x344146,stain=0xb66d32,paint=0xf3c258
   if(type==='mine'){
    for(let t=0;t<3;t++){
     const x=6+t*8,z=((i+t)%2)?6:15
     wall(x,z,2.4,6,.75,0x514943)
     for(let k=0;k<10;k++)p('bolt',k%4?0x746856:0x8a7354,x+.6*sin(k*2),.53,z-2.54+k*.56,1.45,1+.81*abs(sin(k+i)),1.64,.2,k)
     s(stain,[x-1.4,.14,z-3],[x-1.4,.14,z+3],.12)
    }
    for(let x of [3,25])for(let z of [7,15]){
     s(iron,[x,0,z],[x,1.45,z],.085);slab(paint,x,1.45,z,.23,.41,.23,0,0,0,true)
    }
   }else if(type==='water'){
    for(let z of [9,14]){
     wall(7,z,12,.6);wall(21,z,12,.6)
     for(let x of [1,27])s(stain,[x,1.2,1],[x,1.2,21],.45)
    }
    for(let x of [12.25,15.75])s(iron,[x,.12,1],[x,.12,21],.26)
    for(let z=1;z<=21;z++)slab(iron,14,.01,z,3.5,.025,.16)
    if(i===284)wall(14,10.9,3.5,6,.56,0x376e78,'drain16')
    else for(let t=0;t<6;t++)wall(14,9+t*.42,2.6,.2,.54,0x427d73,'fish16')
   }else{
    for(let x of [6,22])for(let z of [7,16]){
     wall(x,z,3.1,2.6,.98,iron)
     for(let t=-2;t<=2;t++)slab(t%2?stain:iron,x+t*.55,1.094,z,.37,.23,2.45)
     for(let k=0;k<6;k++)slab(paint,x-1.2+k*.45,.68,z+1.31,.2,.54,.04,0,0,.41)
    }
    if(i===288)for(let t=0;t<43;t++)s(t%5?iron:paint,[12.83,.081,3+t*.301],[15.17,.081,3+t*.301],.26)
    if(i===289){wall(5,9,10,.48,1.21);wall(10,3,.48,6,1.21);wall(10,7.5,.36,3,1.61,stain,'depotOpen16')}
   }
  });a.scene.add(art)
 })
 const road=(i,x,z,j,u,v,lock,hint)=>road16(i,x,z,j,u,v,'steps',lock,hint)
 road(257,4,3,280,14,20);road(280,24,3,281,24,20);road(281,4,3,282,4,20);road(282,24,3,283,14,20)
 road(257,24,3,292,14,20)
 road(258,4,3,284,14,20);road(284,14,3,285,14,20,()=>s.flags.drain16,'操作泵房电脑，排空污水')
 road(260,4,3,286,14,20);road(286,3,3,287,4,3);road(287,24,18,288,22,19);road(288,14,3,289,22,19)
 road(252,24,3,290,14,20);road(290,24,3,291,14,20)
 const site=(i,id,name,x,z,fn,role,when)=>{
  const a=lands[i],p={...point(id,name,x,z),handle15:fn,when15:when}
  if(role){p.actor=makeActor(role,x,z,a,1.1);p.radius15=.38}
  a.points.push(p);return p
 }
 const chest=(i,x,z,k,label=k,allowed,id='crate16_'+i+'_'+x)=>{
  const p=site(i,id,'调查箱子',x,z,()=>{
   if(s.flags[id])return toast('已经取走')
   if(allowed&&!allowed())return toast('尚未解锁，请先检查本区终端')
   if(typeof k==='string'&&stock6(k)>=99)return toast('背包已满')
   s.flags[id]=true
   if(!lensSet.includes(k))give(k)
   else if(!s.flags.laser&&!itemCount(k)){give(k);s.lenses=min(4,s.lenses+1)}
   fx4('chest_open');commit('获得 '+label)
  })
  p.label15='调查箱子';p.radius15=.54;treasure5(lands[i],p)
 }
 const hide=(area,x,z,loot,extra={})=>{
  if(area===1&&rock(x,z)){
   const pts=[];for(let u=-6;u<=6;u++)for(let v=-6;v<=6;v++)if(!rock(x+u,z+v)&&!rock(x+u+1,z+v)&&!rock(x+u,z+v+1))pts.push([x+u,z+v,abs(u)+abs(v)])
   if(pts.length)[x,z]=pts.sort((a,b)=>a[2]-b[2])[0]
  }
  sites8.push({area,x,z,loot,key:'buried16.'+area+'.'+x+'.'+z,device:loot?'探测仪':'探雷器',...extra})
 }
 hide(1,115,193,2000);hide(1,144,231,'长枪',{check:()=>!driving5(),hint:'林中埋着一杆枪，下车挖掘'})
 hide(1,131,210,'机枪',{check:()=>sin(heading)>.5,hint:'树根有挖过的痕迹，面朝东调查'})
 hide(256,92,76,5000)
 hide(256,119,50,5000,{check:()=>cos(heading)<-.5,hint:'朝北面的海岸调查'})
 hide(256,63,65,5000,{check:()=>cos(heading)>.5,hint:'低头查看南面的草丛'})
 hide(256,16,64,'闪电',{check:()=>driving5()&&cos(heading)>.5,hint:'驾驶战车向南调查'})
 hide(256,49,80,'V48');hide(292,18,5,'105加农炮')
 hide(280,3,9,'尼克');hide(282,3,4,'V24')
 hide(283,3,5,'钢盔');hide(283,23,16,'PAG80')
 hide(281,17,12);hide(282,12,9);hide(283,12,12)
 hide(251,24,5,'220炮',{check:()=>s.flags.fire15,hint:'等山火扑灭再掘开封土'})
 chest(284,23,5,'钢靴');chest(285,24,4,'眼镜','眼镜 · 博士镜片',()=>s.flags.fish16)
 chest(247,8,5,3000,'金棒折价 3000 G');chest(247,11,5,820,'钱包 820 G')
 chest(250,24,14,'火焰炮');chest(250,7,5,'背心');chest(250,8,15,'喷雾剂')
 chest(288,6,3,'台风');chest(286,24,12,'金甲')
 chest(290,3,3,'光镜','光镜 · 博士镜片',()=>s.flags.optics15,'lens15')
 chest(290,23,12,'激光');chest(291,4,4,'175加农炮');chest(291,14,4,'195加农炮');chest(291,24,4,'165T型炮')
 const terminal=(i,k,name,x,z,key,tip)=>site(i,k,name,x,z,()=>{
  if(s.flags[key])return toast(tip)
  panel(name,'设备在线，等待人工授权。',[[key==='drain16'?'排水':'OPEN',()=>{
   if(s.flags[key])return cancel()
   cancel();s.flags[key]=true;fx4('door');commit(tip)
  }],['取消',cancel]])
 },'robot')
 terminal(284,'pump16','排水电脑',8,17,'drain16','水位归零，沿中路进入集污池')
 terminal(289,'depot16','装甲库电脑',15,6,'depotOpen16','西北库门已开启')
 const fish=site(285,'fish16','异形鱼',14,12.4,()=>fight({boss:'异形鱼',group:['sewer16'],hp:525,winFlag21:'fish16',onWin:()=>{
  s.flags.fish16=true;commit('水道畅通，东北角可搜查。返回索鲁找守车人。')
 }}),null,()=>!s.flags.fish16)
 fish.actor=fieldEnemy13('sewer16',1.65);fish.actor.position.set(fish.x,.54,fish.z);lands[285].scene.add(fish.actor);fish.radius15=.49
 const roster={
  4:['04 装甲车',['80高炮','11机关炮','empty','HAL900','mosquito','empty','SOL1']],
  5:['05 野战坦克',['105加农炮','格林炮','empty','尼克','mosquito','empty','V24']],
  8:['08 重型坦克',['175加农炮','20火炮','ATM导弹','艾米','red','empty','V48']]
 }
 function receive(n){
  const id='hull16_'+n
  if(s.flags[id])return toast('已交付车库')
  if(n===4&&!s.flags.permit16)return toast('先找旁边的守车人')
  if(n===8&&!s.flags.depotOpen16)return toast('启动重装库电脑')
  const [name,kit]=roster[n],ok=()=>['尼克','V24'].every(k=>stock6(k)>0)
  const enroll=()=>{
   if(s.flags[id])return cancel()
   if(n===5&&!ok())return toast('零件不足，检查零件库，先卸下借用的零件')
   if(n===5){give('尼克',-1);give('V24',-1)}
   const u=newChassis(name,0,500)
   u.kit=kit.slice();u.maxsp=u.sp=equipment(u).sp;u.ride=false;u.waiting=false;u.park=null
   s.spares.push(u);s.flags[id]=true
   if(n===5)s.flags['buried16.283.9.10']=true
   cancel();fx4('41');commit(name+' 已入库')
   panel(name,'可用装甲 '+u.sp+' SP。现有车组与原车均保留。',[['调度车辆',()=>fleetDesk(true)],['稍后调度',cancel]])
  }
  const hitch=()=>{
   if(s.flags[id]||n!==5)return cancel()
   const driver=s.team.findLastIndex(u=>u.ride&&u.hp)
   if(driver<0||s.tow)return toast('请先驾驶一辆没有牵引任务的战车')
   const u=newChassis(name,0,500)
   u.kit=kit.slice();u.kit[3]=u.kit[6]='empty';u.sp=0;u.ride=u.waiting=false;u.park=null
   s.tow={driver,car:fleet().length};s.spares.push(u);s.flags[id]=true;s.flags['buried16.283.9.10']=true
   cancel();commit('已挂接 05 号车架。回城后在车库调度中安装尼克和 V24。')
  }
  const desc=n===5?'发动机与控制器都被拆走了。\n尼克 × '+stock6('尼克')+'　V24 × '+stock6('V24')+'\n入口层西侧与 B2 西北各埋着一个部件。也可从军需商处补买。':'随车装备　'+kit.filter(k=>k!=='empty').map(cleanName).join(' · ')
  panel(name,desc,[[n===5?'安装尼克与 V24':'接收车辆',enroll],...(n===5?[[ '牵引车架回城',hitch]]:[]),['暂不领取',cancel]])
 }
 function parked(i,n,x,z){
  const [car,kit]=roster[n],p=site(i,'take'+n,car,x,z,()=>receive(n),null,()=>!s.flags['hull16_'+n])
  p.actor=vehicle9({car,kit},true);p.actor.position.set(x,.03,z);p.radius15=.69;lands[i].scene.add(p.actor)
 }
 site(258,'watch16','守车人',12,11,()=>{
  if(s.flags.hull16_4)return toast('井盖都封好了。那辆装甲车开着还顺手吧？')
  if(!s.flags.fish16)return panel('守车人','西北井口又堵了。下车后进井，找泵房电脑排水，解决集污池里的异形鱼。那辆车就归你。',[['明白了',cancel]])
  s.flags.permit16=true;commit('守车人递来钥匙。去旁边接收装甲车。')
 },'worker')
 parked(258,4,14,11);parked(289,8,5,4)
 hide(283,9,10,'野战坦克',{handle16:()=>receive(5)})
 site(257,'parts16','打捞商',11,15,()=>{
  const shop=()=>panel('海岸打捞','持有 '+s.g+' G。打开背包中的探测仪，青色标记处按 E。西北通往海岸洞，东北补给站后洞还有一门炮。',['探测仪','探雷器','尼克','V24'].map(k=>[k+' '+goods[k].price+' G',()=>{
   if(stock6(k)>=99||s.g<goods[k].price)return toast('余额不足或已满')
   s.g-=goods[k].price;give(k);commit('购入 '+k);shop()
  }]).concat([['离开',cancel]]))
  shop()
 },'worker')
 site(257,'cachetip16','老猎人',18,15,()=>panel('寻宝笔记','弗里东北，面北调查；罗克向东南走；伊甸南郊，面南翻草。塔镇向东南找旧发动机，卡拉南边得坐车向南拖开铁板。下车搜波布西北林地。焦土工厂的东南有个新弹坑。',[['收好笔记',cancel]]),'hunter')
 site(286,'log16','转运记录',13,15,()=>panel('装甲转运记录','从西北下到回廊，向东南转入输送台。沿滚筒北上，抵达重装库后在中央电脑授权。',[['关闭',cancel]]),'robot')
}

function completeHull16(u,i){
 if(fleet()[i]!==u||!atService(u)||!mayDrive(s.area)||u.kit[6]!=='empty')return toast('请将车架带到室外车库')
 if(!stock6('尼克')||!stock6('V24'))return toast('零件库需有尼克和 V24 各一件，弗里打捞商可以补购')
 give('尼克',-1);give('V24',-1);u.kit[3]='尼克';u.kit[6]='V24'
 u.maxsp=equipment(u).sp;u.park=null
 if(s.tow?.car===i){delete s.tow;cable.visible=false}
 commit('装配完成，战车已收入备用车库。');fleetDesk(true)
}
