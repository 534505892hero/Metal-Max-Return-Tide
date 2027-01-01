// Retain the authored joint pivots. New clothing pieces carry explicit bone weights.
const walkers=new WeakMap()
function preparePerson(role,group){
 const data=BODY_RIG[role]
 if(!data)return group
 const [pose]=data,bones=[],joints={}
 for(const [name,parent,x,y,z] of pose){
  const b=new T.Bone(),origin=pose[parent]
  b.position.set(x-(origin?.[2]||0),y-(origin?.[3]||0),z-(origin?.[4]||0));b.name=name
  bones.push(b);joints[name]=b;if(parent>=0)bones[parent].add(b)
 }
 bones[0].updateMatrixWorld(true)
 const skeleton=new T.Skeleton(bones)
 const root=new T.Group()
 root.add(bones[0])
 const body=citizen13(role)
 const mesh=new T.SkinnedMesh(body.geometry,body.material)
 mesh.bind(skeleton,new T.Matrix4());mesh.frustumCulled=false
 root.add(mesh)
 walkers.set(root,{j:joints,y:joints.Hips.position.y,skeleton})
 return root
}
function gait(root,phase,w){
 const rig=walkers.get(root);if(!rig)return
 const {j,y}=rig,vertical=(.016-.042*cos(phase*2+.55))*w
 j.Hips.position.y=y+vertical
 j.Hips.rotation.y=.14*sin(phase)*w;j.Torso.rotation.set(.085*w,-.22*w*sin(phase),.052*w*cos(phase))
 j.Head.rotation.set(-.065*w,.08*w*sin(phase),-.035*w*cos(phase))
 for(const side of ['L','R']){
  const sign=side==='L'?1:-1,stride=sign*sin(phase),swing=max(0,sign*cos(phase))
  const arm=j['Arm'+side],elbow=j['Forearm'+side],leg=j['Leg'+side],shin=j['Shin'+side],ankle=j['Foot'+side]
  if(!ankle||!elbow)continue
  const tuck=clamp(Math.atan2(abs(elbow.position.x),abs(elbow.position.y))*(.62+.14*w),.18,.48)
  arm.rotation.set(-.06+.74*stride*w,-.14*sign*max(stride,0)*w,-sign*tuck)
  elbow.rotation.x=-.2-(.78-.28*stride+.14*swing)*w
  const a=abs(shin.position.y),b=abs(ankle.position.y),scale=(a+b)/.3511
  const reach=-.215*scale*Math.asin(.95*stride)/Math.asin(.95)*w
  const toe=.34*smooth(clamp((stride-.55)/.45,0,1))*w
  const pitch=toe-.22*smooth(clamp((-stride-.55)/.45,0,1))*(1-swing)*w-swing*swing*(.48+.58*stride)*w
  const lift=.131*sin(toe)+(y-a-b)*(cos(toe)-1)+.152*scale*swing**1.65*(1-.35*stride)*w
  const down=max(.08*scale,a+b+min(0,vertical)-lift)
  const d=clamp(hypot(down,reach),abs(a-b)+.015,(a+b)*.992)
  const knee=Math.acos(clamp((d*d-a*a-b*b)/(2*a*b),-1,1))
  const thigh=-Math.atan2(reach,down)-Math.atan2(b*sin(knee),a+b*cos(knee))
  leg.rotation.set(thigh,-j.Hips.rotation.y,0);shin.rotation.x=knee;ankle.rotation.x=pitch-thigh-knee
 }
}
function strideActor(o,k,d){
 if(recruitStride(o,k,d))return true
 if(!walkers.has(o))return false
 gait(o,k*d*PI/.72,min(1,k*7,(1-k)*7));return true
}
function marchOnBridge(){
 if(s.area===256)return env.bridges16.has(round(s.x)+132*round(s.z))||trail.some(p=>stride-p.d<5&&env.bridges16.has(round(p.x)+132*round(p.z)))
 if(s.area!==1)return false
 if(tile(s.x,s.z)===12)return true
 const tail=(s.tow?1.8:0)+s.team.reduce((n,m,i)=>i&&m.joined&&m.hp?n+(m.ride?1.56:1.18):n,0)
 return tail>0&&trail.some(p=>stride-p.d<tail&&tile(p.x,p.z)===12)
}
function spanCenter(x,z){
 if(s.area!==1||tile(x,z)!==12)return
 const horizontal=tile(x-1,z)===12||tile(x+1,z)===12
 const vertical=tile(x,z-1)===12||tile(x,z+1)===12
 if(horizontal===vertical)return
 const u=vertical?x:z,v=vertical?z:x
 const edge=tile(x-(horizontal?1:0),z-(vertical?1:0))!==12?clamp(v-round(v)+.5,0,1):tile(x+(horizontal?1:0),z+(vertical?1:0))!==12?clamp(.5-v+round(v),0,1):1
 const center=blend(u,round(u),smooth(edge)*bridgeBlend)
 return vertical?[center,z]:[x,center]
}
// Geometry and passability share tile 12. Planks, posts and rails form one draw call.
function buildSpans(a){
 const blocks=[],obj=new T.Object3D()
 for(let x=66;x<=244;x++)for(let z=148;z<=250;z++)if(tile(x,z)===12){
  const hor=tile(x-1,z)===12||tile(x+1,z)===12
  const vert=tile(x,z-1)===12||tile(x,z+1)===12
  function part(u,v,y,w,h,d,c){
   obj.position.set(x+(hor?v:u),y,z+(hor?u:v));obj.scale.set(hor?d:w,h,hor?w:d);obj.updateMatrix()
   blocks.push([obj.matrix.clone(),new T.Color(c)])
  }
  part(0,0,.012,1.26,.16,1,0x493627)
  for(let i=0;i<5;i++)part(0,.2*i-.4,.112,1.36,.064,.188,[0xb89061,0x967857,0xa17c55][(i+x+z)%3])
  if(hor&&vert)continue
  for(const side of [-.633,.633]){
   part(side,0,.302,.064,.07,1,0x675545)
   part(side,.35,.025,.113,.8,.104,0x584237)
   part(side,.35,.427,.12,.06,.123,0xf6b43c)
  }
 }
 const span=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),blocks.length)
 blocks.forEach(([m,c],i)=>{span.setMatrixAt(i,m);span.setColorAt(i,c)})
 span.name='river decks';span.receiveShadow=true;a.scene.add(span)
}
