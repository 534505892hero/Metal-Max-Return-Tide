// Source IDs are from the project's original local meshes. Rotation in quarter turns from bind pose to +Z.
const old14={
 ant:['0x18',-1],cactus_monster:['0x21',0],factory_eye:['factory_eye',-1],factory_guard:['factory_guard',-1],factory_hypno:['factory_hypno',-1],
 frogman:['0x02',0],hopper:['0x1c',-1],mm_1d:['0x1d',-.64],mm_1e:['0x1e',1.27],mm_1f:['0x01',0],mm_20:['0x20',-1],mm_22:['0x22',-1],mm_23:['0x23',0],
 mm_24:['0x1d',-.64,0x98d692],mm_25:['0x25',-1],mm_26:['0x18',-1,0x8ae576],mm_27:['0x27',0],mm_29:['0x29',.56],mm_2b:['0x2b',-1],
 mm_2c:['0x18',-1,0xffda7b],mm_2d:['0x0d',-1],mm_2e:['0x1a',-1],mm_2f:['0x02',0,0x7dc8ea],mm_30:['0x30',0],mm_31:['0x51',-1],mm_32:['0x32',-.71],
 mm_33:['0x32',-.71,0x9dba67],mm_34:['0x34',-.67],mm_35:['0x35',-.63],mm_37:['0x37',-1],mm_38:['v12',0],mm_47:['0x18',-1,0x8192b6],
 polytan:['v12',0],slime:['0x19',0],vulcan:['0x1b',-1],wasp:['0x28',-1]
}
const oldCache14=new Map()
function ordinary14(k){
 if(oldCache14.has(k))return oldCache14.get(k).clone()
 const [id,turn,tint]=old14[k],o=id==='v12'?visualFactory11(k)():monsters[id].clone()
 o.rotation.set(0,turn*PI/2,0);o.scale.setScalar(1);o.position.set(0,0,0);o.visible=true
 const root=new T.Group();root.add(o)
 const box=new T.Box3().setFromObject(root),c=box.getCenter(new V()),d=box.getSize(new V()),scale=1/max(d.x,d.y,d.z)
 o.scale.setScalar(scale);o.position.set(-c.x*scale,-box.min.y*scale,-c.z*scale)
 if(tint)o.traverse(q=>{if(q.isMesh){q.material=q.material.clone();q.material.color.setHex(tint)}})
 if(k==='mm_2c'||k==='mm_47'||k==='mm_26'||k==='mm_24'||k==='mm_33'||k==='mm_2f'||k==='mm_1f'||k==='frogman'){
  const mount=foundry10('legacytrim/'+k,(p,s,line)=>{
   const h=d.y*scale,w=d.x*scale,l=d.z*scale
   const iron=0x3d3c37,bronze=0xb48647
   if(k==='mm_47'||k==='mm_2c'){
    for(let i of [-1,1]){
     const x=i*.053
     if(k==='mm_47'){
      s(iron,[x,h*.757,.007],[x,h*.757,.228],.056)
      s(bronze,[x,h*.757,.174],[x,h*.757,.224],.062)
      p('slab',iron,x,h*.663,.041,.051,h*.222,.125)
     }else for(let j=0;j<3;j++)s(0xf7af34,[x,h*.777,-.32+j*.071],[1.46*x,h*1.122,-.364+j*.07],.073,'gem')
    }
   }else if(k==='mm_24'||k==='mm_26'||k==='mm_33'){
    for(let i of [-1,1]){
     const x=i*w*.221,z=-.196*l
     if(k==='mm_33'){
      p('rod',0x869b36,x,h*.628,z,.124,.362,.124)
      for(let y of [-.123,.123])p('rod',iron,x,h*.628+y,z,.135,.023,.135)
     }else for(let n=0;n<3;n++)p('oval',0x9bcb35,x,h*(.7+.124*sin(n*1.45)),z+(n-1)*.07,.081,.094,.104)
    }
   }else{
    const short=k==='frogman',gun=k==='mm_2f',x=w*.224,y=h*.745
    const len=short?.39:gun?.54:.432,r=short?.079:gun?.043:.076
    s(iron,[x,y,-.112],[x,y,len],r)
    for(let n=0;n<4;n++)s(n%2?bronze:iron,[x,y,len-.031*n],[x,y,len+.016-.031*n],r*1.36)
    p('slab',iron,x,y-.058,.032,.116,.146,.216)
    if(!gun)line(0x422e26,[[x,y,-.09],[x+.061,y-.132,-.218],[.026,y-.215,-.081]],.026)
    if(!short&&!gun)p('bolt',0xff7a2d,x,y,len+.021,.046,.046,.022,0,0,0,true)
   }
  })
  root.add(mount)
 }
 root.userData.legacy=id;oldCache14.set(k,root);return root.clone()
}
