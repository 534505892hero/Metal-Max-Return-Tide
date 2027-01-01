// The through-road and the rental yard are independent. Never add a portal to the yard.
function rentalSite18(){
 const a=lands[0],x=15.5,z=12.3
 const p=site16(0,'rental18','战车租还',x,13.05,()=>sequence('rental18',()=>{
  const u=s.team[0]
  return rental(!!u.loan&&(!disabled(u)||s.firstLoanSlot!=null))
 }),'clerk')
 a.rental18=p;p.h=2.05
 p.tent=foundry10('yard18',part=>{
  const bar=(...args)=>part('slab',...args)
  for(const side of [-1,1]){
   for(const dz of [-.73,.73])bar(0x463425,1.06*side,.83,dz,.082,1.66,.082)
   for(let j=-4;j<=4;j++){
    const c=j%2?0x41645e:0xe8c787
    bar(c,j*.27,1.74,side*.48,.272,.065,1.08,side*.38)
    if(side===1)bar(c,j*.27,1.48,.966,.272,.17,.05)
   }
   bar(0x425548,side*.89,.39,.26,.4,.78,1.38)
   bar(0x9c6839,side*.89,.82,.26,.46,.1,1.42)
  }
  bar(0x394034,0,.65,-.79,2.17,1.3,.09)
  bar(0x302a20,0,1.54,.82,2.31,.14,.11)
  bar(0x255460,0,1.47,.99,.84,.24,.05)
  for(let i=-1;i<=1;i++)bar(0xffd064,i*.21,1.47,1.03,.117,.17,.02,0,0,-.34,true)
 })
 p.tent.position.set(x,0,z);a.scene.add(p.tent)
 const paint=foundry10('exit18',part=>{
  for(const side of [-1,1])for(const dz of [0,.22])
   part('slab',0xffca67,side*.22,.029,dz,.53,.018,.083,0,side*.48,0,true)
 })
 paint.position.set(12.15,0,13.73);a.scene.add(paint)
}
function syncRental18(){
 const p=env.rental18
 if(!p)return
 const open=!!s.flags.fox_claimed&&s.visit.includes(12)
 p.tent.visible=p.actor.visible=open;p.off=!open
 p.name=s.team[0].loan?'还车柜台':'战车租赁'
 if(p.el)p.el.hidden=!open
}
function lot18(){
 for(const x of [18.2,20,21.8]) {
  const z=13.77
  if(!blocked(x,z)&&!onGate6(x,z)&&hypot(s.x-x,s.z-z)>1.5&&!env.points.some(p=>!p.off&&hypot(x-p.x,z-p.z)<1.46)&&!fleet().some(u=>u.park?.area===0&&hypot(u.park.x-x,u.park.z-z)<1.65))return {area:0,x,z,dir:-PI/2}
 }
}
