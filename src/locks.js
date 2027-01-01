// Door pivots follow the walkable corridors of the browser maps.
const seals={
 152:{x:4.48,z:3.5,axis:'x',width:4},
 153:{x:15.5,z:10,axis:'x',width:1},
 216:{x:9,z:11,axis:'z',width:1}
}
function sealTest(x,z){
 const g=seals[s.area]
 if(!g||s.flags['lock'+s.area])return false
 const dx=abs(x-g.x),dz=abs(z-g.z)
 return g.axis==='x'?dx<.23&&dz<g.width/2+.07:dz<.23&&dx<g.width/2+.07
}
function makeGate4(area,p,a){
 const g=seals[area],frame=new T.Group(),leaf=new T.Group()
 p.x=p.lx=g.x;p.z=p.lz=g.z
 frame.position.set(g.x,0,g.z);frame.rotation.y=g.axis==='x'?PI/2:0;a.scene.add(frame)
 frame.add(leaf);leaf.position.x=-g.width/2;p.actor=leaf
 const bronze=new T.MeshStandardMaterial({color:0xae7645}),steel=new T.MeshStandardMaterial({color:0x40505a})
 for(let x of [-g.width/2,g.width/2])node(frame,new T.BoxGeometry(.11,1.9,.18),steel,x,.95,0)
 for(let x=.1;x<g.width;x+=.22)node(leaf,new T.BoxGeometry(.07,1.57,.08),steel,x,.82,0)
 for(let y of [.26,1.28])node(leaf,new T.BoxGeometry(g.width,.125,.15),bronze,g.width/2,y,0)
 node(leaf,new T.BoxGeometry(.28,.35,.19),bronze,g.width/2,.89,0)
}
function gatePosition(p,t){
 if(seals[s.area].width>1)p.actor.scale.x=max(.015,1-t)
 else p.actor.rotation.y=1.52*t
}
