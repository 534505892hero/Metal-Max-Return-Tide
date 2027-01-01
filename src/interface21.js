function guide21(){
 return '<div class="basics21">'+[
  ['地面行动','WASD 或方向键移动，走到入口自动进出。E、空格或回车可交谈和调查。M 查看地图。'],
  ['小队与车辆','V 乘降领队的车，1 / 2 / 3 分别乘降。J 打开乘降编队，在附近的车辆间换座。T 挂接或解开牵引索。'],
  ['整备与强度','I 打开整备。点击装备槽可查看库存和备用武器。技能培养消耗技能点，成长记录按队员查看。强度页显示能力和装备后的数值。'],
  ['战斗','左右按画面位置切换目标。回车确认，Esc 撤回，Tab 选择技能，R 尝试逃跑。战斗速度在设置中切换。'],
  ['保存与读取','右下角保存或 F6 写入快速档。演出和攻击期间按 F6，会在下一次可操作时写入。设置中可管理三个手动档、读取备份或导出存档。更换浏览器前请先导出。'],
  ['战车生存','装甲归零后仍可行驶，部件可能受损。引擎、底盘或控制器大破后，可牵引或在车库召回。S-E 弹药需单独补充。'],
  ['猎人电台','按 K 查阅已读通缉令和荒野图鉴，回到拉多可收养巡路犬。见闻中可选开关风闻。探测仪响得越快，埋藏物就越近。'],
  ['遭遇战','T 重复一轮，Y 开关普通战自动出招，Esc 暂停。共享弹药按车扣减。剧情及悬赏手动操作。'],
  ['世界规则','本作采用《归潮》的成长和战斗平衡。归潮篇与北境线可分别完成。返回修车厂后可自由选择隐退。'],
  ['其他操作','N 切换声音，H 隐藏或显示界面，F 查看帧率。']
 ].map(([a,b])=>'<div><strong>'+a+'</strong><p>'+b+'</p></div>').join('')+'</div>'
}
// One thumbnail per crew member, taken directly from the loaded field rig.
// Reuse the main context and restore the pose before entering the first room.
function faces21(){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,80)
 scene.background=new T.Color(0x394340)
 scene.add(new T.HemisphereLight(0xfff5e6,0x99918a,1.8))
 const key=new T.DirectionalLight(0xfff1d5,2.1)
 key.position.set(3,4,4);scene.add(key)
 const viewport=gl.getViewport(new T.Vector4()),edge=144
 const sheet=document.createElement('style')
 gl.setViewport(0,0,edge/gl.getPixelRatio(),edge/gl.getPixelRatio())
 for(const [i,r] of rigs.entries()){
  const hero=r.hero,prev=hero.parent,vis=hero.visible,rot=hero.quaternion.clone()
  try{
   scene.add(hero);hero.visible=true;hero.quaternion.identity();hero.updateMatrixWorld(true)
   const bounds=new T.Box3().setFromObject(hero,true),h=bounds.max.y-bounds.min.y
   const t=hero.getWorldPosition(new V());t.y=bounds.max.y-h*.24
   const rad=h*.275
   Object.assign(camera,{left:-rad,right:rad,bottom:-rad,top:rad})
   camera.position.copy(t).add(new V(.35*h,.08*h,1.65*h));camera.lookAt(t);camera.updateProjectionMatrix()
   gl.render(scene,camera)
   const a=canvas(edge);a.getContext('2d').drawImage(gl.domElement,0,gl.domElement.height-edge,edge,edge,0,0,edge,edge)
   sheet.textContent+='body #stats i.artFace9.port'+i+',body #combat #cards i.artFace9.port'+i+'{background:url('+a.toDataURL('image/webp',.92)+') center / cover!important}'
  }finally{hero.visible=vis;hero.quaternion.copy(rot);hero.removeFromParent();if(prev)prev.add(hero)}
 }
 gl.setViewport(viewport);document.head.append(sheet)
}
