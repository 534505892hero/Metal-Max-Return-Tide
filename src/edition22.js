let edition22
function registerEdition22(){
 const maps=[]
 lands.forEach((a,id)=>{if(a)maps.push({id,get points(){return a.points},get exits(){return a.gates.map(g=>g.to)}})})
 edition22=GameKit22.create({maps,actors:roles.map((role,id)=>({id,role,name:partyNames22[id]})),quests:BOOK,items:goods,enemies:DB.ENEMIES,shops:shelves22.list})
}
