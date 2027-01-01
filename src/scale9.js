// Web art direction in metres, distinct from the raw local model bounds.
const actors9=[[.54,.76,1.79],[.56,.79,1.73],[.51,.72,1.76]]
const fleet9={standard:[4.4,2.46,2.16],jeep:[3.33,1.58,1.83],red:[5.15,2.82,2.39],heavy:[6.2,2.7,3.3],loan:[3.62,1.85,1.91]}
Object.assign(fleet9,{medical:[4.35,2.23,2.52],carrier:[5.72,2.78,2.51],ranger:[5.51,2.86,2.53],bastion:[6.89,3.66,3.28]})
const signature17={'救护车':'medical','04 装甲车':'carrier','05 野战坦克':'ranger','M1':'heavy','红狼号':'red','08 重型坦克':'bastion','02 号吉普':'jeep'}
function chassis9(u){return u.loan?'loan':signature17[u.car]||(u.kit[4]==='buggy'?'jeep':u.kit[4]==='red'?'red':'standard')}
const sizes9={
 ant:[2.26,1.75,1.16],cactus_monster:[1.6,2.1,2.4],cupboard_alien:[3,3.6,4.8],dog:[2.4,1.4,1.68],
 factory_eye:[1.4,1.6,1.7],factory_guard:[2.3,2,2.5],factory_hypno:[1.4,1.8,2.3],fire_ape:[2,2,2.65],frogman:[1.5,1.78,1.97],hopper:[2.65,1.86,1.8],
 mm_1d:[2.4,1.6,1.6],mm_1e:[1.86,1.61,1.23],mm_1f:[1.75,1.3,1.6],mm_20:[1.47,1.21,1.2],mm_22:[1.5,2.7,1.55],mm_23:[3,2.15,1.8],mm_24:[2.18,1.56,1.52],mm_25:[1.6,2.8,1.6],
 mm_26:[1.65,1.42,1.28],mm_27:[4.3,2.5,2.3],mm_29:[3.4,2.5,2.45],mm_2b:[3.95,3.3,2.9],mm_2c:[1.94,1.64,1.4],mm_2d:[3.5,2.5,1.95],mm_2e:[2.2,1.84,1.85],mm_2f:[1.35,1.7,1.91],
 mm_30:[4.4,2.6,2.1],mm_31:[3,2.25,1.85],mm_32:[2.61,1.94,1.85],mm_33:[2.7,2.17,2.22],mm_34:[2.1,3.3,1.91],mm_35:[3.4,4.1,2.35],mm_37:[4.4,2.53,2.2],mm_38:[2.4,2.5,1.7],mm_47:[2.7,2,1.6],
 polytan:[1.65,1.41,1.67],slime:[1.58,1.52,1.22],vulcan:[2.3,2,2.2],wasp:[1.8,2.4,1.4],water_ghost:[2.6,2.5,3.1],core:[4,5.3,6.5]
}
const models15={"muscle": [1.65, 2.2, 2.68], "muscleCar": [4.35, 2.53, 1.88], "mammoth": [7.9, 5.1, 4.7], "runner": [2.98, 1.65, 1.95], "centipede": [6.7, 5.1, 3.36], "gomez": [6.3, 3.6, 3.28], "gomezFoot": [1.48, 1.45, 2.16], "dust": [2.9, 3.4, 3.75], "founder": [2.75, 3.24, 3.13], "rommel": [7.6, 4.11, 3.2], "valdes": [1.52, 1.77, 2.39]}
Object.assign(sizes9,models15)
const bounty9={south:[5.3,4,3.6],north:[2.3,2.6,3.2],alien:[3.7,4.3,5.6],ape:[3.1,3.9,4.45],king:[4.8,6.1,3.75]}
// A warrant only affects the marked quarry. Escorts and ordinary encounters
// keep their own footprint, even when reusing the same visual prototype.
function quarry16(b,i){
 return !!b.j.contract&&(i===3||(i>=3&&b.j.contract==='north'))
}
function dimensions9(b,m,i){
 const size=standardSize16(b,m,i)
 return quarry16(b,i)?size.map(x=>x*5):size
}
function standardSize16(b,m,i){
 if(i<3)return m.ride?fleet9[chassis9(m)]:actors9[i]
 if(b.j.battery)return i===3?[9.5,9.1,7.92]:[3.6,3.03,4.1]
 if(models15[m.key])return models15[m.key]
 const spec=uniques13[resolve13(b.j,m.key,i-3)]
 if(spec)return spec[1]
 const size=sizes9[m.key]||[2,2,2]
 if((i===3||b.j.contract==='north')&&bounty9[b.j.contract])return bounty9[b.j.contract]
 return i===3&&b.j.boss?size.map(n=>n*1.28):size
}
