const glyph18={
 gun:'M2 10V5l3-3h5m4 0h5l3 3v5m0 4v5l-3 3h-5m-4 0H5l-3-3v-5M12 5v4m0 6v4M5 12h4m6 0h4M8 12a4 4 0 1 1 8 0 4 4 0 1 1-8 0',
 guard:'M12 2 3 6v6q1 6 9 10 8-4 9-10V6ZM7 9l5-2 5 2m-5-2v10',
 skills:'M13 2 3 14h7l-1 8 12-13h-8l3-7ZM4 4h3m10 16h3',
 items:'M2 8 5 5h14l3 3v11H2ZM9 5V2h6v3M8 12h8m-4-4v8',
 inspect:'M8 3H4v18h4M16 3h4v18h-4M2 13h6l3-6 3 10 2-4h6',
 ride:'M3 12h18l2 3-3 5H4l-3-5ZM6 12l2-6h8l2 6M12 6V3h10M5 16h14',
 flee:'M3 3h10v4M3 3v18h10v-4M8 12h14m-6-6 6 6-6 6',
 mg:'M2 8h5v12H2zM10 8h4v12h-4zM17 8h5v12h-5zM4.5 3v3m7.5-3v3m7.5-3v3',
 back:'M10 5 3 12l7 7M3 12h14l4 4v4',
 burst:'M2 16 14 4l6-1-1 6-12 12M5 9l-3 3m12 7-3 3M9 12l4 4',
 next:'M3 5l7 7-7 7m10-14 7 7-7 7',
 ok:'M2 12l6 6L22 4M11 21l11-11'
}
function cmd18(name,tag,key,run,selected=false){
 const el=btn('',run),path=glyph18[key]||glyph18[({special:'burst',shell:'mg',swapgun:'gun'})[key]]||glyph18.items
 el.dataset.order=key;el.className='cmd18'+(selected?' sel':'')
 el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="'+path+'"/></svg><b>'+name+'</b>'+(tag&&!['Tab','Esc','R','护身','减伤'].includes(tag)?'<small>'+tag+'</small>':'')
 $('wheel').append(el);return el
}
function receipt18(b){
 const failed=b.loss||b.withdraw15,k=b.j.contract
 const fresh=!failed&&k&&!(s.jobs[k]>=2)
 const hunt=fresh&&huntKeys15.has(k)&&trail15[k]
 const a=failed?{pp:0}:spoils18(b),pp=a.pp
 const g=b.reward||(hunt?trail15[k][3]:0)
 const loot=[a.loot,hunt&&loot15[k]].filter(Boolean)
 const title=b.loss?'全队倒下':b.withdraw15?'目标逃脱':b.j.duel?'守住了车库':'战斗胜利'
 const counts=new Map()
 for(const m of b.enemies)counts.set(m.name,(counts.get(m.name)||0)+1)
 const defeated=[...counts].map(([name,n])=>n===1?name:name+' × '+n).join('　/　')
 const line=b.loss?'救援队正在赶来':b.withdraw15?'悬赏仍然有效':b.j.duel?'车库深处传来了轰鸣声……':defeated
 const card=document.createElement('section')
 card.className='receipt18'+(failed?' failed':'')
 const tile=(label,value)=>'<div><small>'+label+'</small><strong>+'+value+'</strong></div>'
 card.innerHTML='<header>ROUND '+String(b.round).padStart(2,'0')+'　 /　 战斗结算</header><h2>'+title+'</h2><p>'+line+'</p>'+
 (failed?'':'<main>'+tile('经验 EXP',b.xp)+(g?tile('金币 G',g):'')+(pp?tile('技能点 PP',pp):'')+'</main>'+
 loot.map(l=>'<footer>战利品 <b>'+l+'　× 1</b></footer>').join('')+
 (fresh&&contracts[k]?'<footer>办事处待领赏金 <b>'+contracts[k].money+' G</b></footer>':''))
 $('wheel').append(card)
 card.append(cmd18(b.loss?'救援回镇':b.j.duel?'回头看':'继续探索','','ok',()=>leaveBattle(),true))
}
