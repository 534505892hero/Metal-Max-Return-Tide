const {abs,floor,round,min,max,sin,cos,sqrt,PI,hypot}=Math,clamp=(v,a,b)=>min(b,max(a,v)),$=id=>document.getElementById(id),V=T.Vector3
// The grid describes surfaces. Mesh heights and alternating diagonals come from the source.
const bytes=s=>Uint8Array.fromBase64?Uint8Array.fromBase64(s):Uint8Array.from(atob(s),c=>c.charCodeAt(0)),cells=bytes(WORLD.cells)
for(let [x,z] of REG.roads)cells[x-65+(z-147)*181]=12
// Seaside porch occupies the former central path. Give the turn and exit
// landing two continuous columns in the same mask read by radar and collisions.
for(let z=241;z<=244;z++)for(let x=145;x<=146;x++)cells[x-65+(z-147)*181]=6
const tile=(x,z)=>{x=round(x)-65;z=round(z)-147;return x<0||z<0||x>=181||z>=105?0:cells[x+z*181]}
const rock=(x,z)=>{let k=tile(x,z);return k<3||k===9}
const chunks=WORLD.chunks.map(([x,z,w,h,n,m,data,b])=>({x,z,w,h,n,m,Y:new Float32Array(bytes(data).buffer),diag:bytes(b)}))
grade24(chunks)
const diagonal=(q,i)=>q.diag[i>>3]>>(7-i%8)&1
function landY(x,z){
 if(tile(x,z)===12)return .145
 let q=chunks[clamp(floor((x-64.5)/32),0,5)+6*clamp(floor((z-146.5)/32),0,3)]
 let {x:X,z:Z,n,m,Y}=q,u=clamp((x-X)*2,0,n-1.00001),v=clamp((z-Z)*2,0,m-1.00001),i=floor(u),j=floor(v),l=i+j*n
 u-=i;v-=j;let a=Y[l],b=Y[l+1],c=Y[l+n],d=Y[l+n+1]
 return diagonal(q,i+j*(n-1))?(u+v<=1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v)):(u>v?a+(b-a)*u+(d-b)*v:a+(d-c)*u+(c-a)*v)
}
const palette=['#285b76','#399caa','#61b9bd','#d9bc82','#95ad56','#4a844c','#e2b15f','#bd8e58','#927552','#816143','#747162','#eed591','#ffd28b']
let mini=document.createElement('canvas');mini.width=181;mini.height=105
