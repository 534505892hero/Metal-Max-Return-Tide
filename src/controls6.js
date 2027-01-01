const prefs6={music:65,effects:75,ui:65,pixels:1.25,rate:60}
try{Object.assign(prefs6,JSON.parse(localStorage.getItem('tide.6.settings')))}catch{}
function update6(){
 try{localStorage.setItem('tide.6.settings',JSON.stringify(prefs6))}catch{}
 resize();if(battle)fitBattle()
}
function settings6(sel=0){
 const change=(key,index)=>{prefs6[key]=!prefs6[key];accessibility25();update6();settings6(index)}
 panel('设置','调整后立即生效。',[
 ['战斗速度 ×'+speed25(),()=>{s.speed25=speed25()%4+1;s.turbo=s.speed25>1;settings6(0)}],['保存与读取',()=>saves(()=>settings6(1))],
 ['画质 · '+(prefs6.pixels===1?'轻量':prefs6.pixels===1.25?'均衡':'精细'),()=>{prefs6.pixels=prefs6.pixels===1?1.25:prefs6.pixels===1.25?1.5:1;update6();settings6(2)}],
 ['帧率上限 · '+prefs6.rate,()=>{prefs6.rate=prefs6.rate===60?30:60;update6();settings6(3)}],
 ['减弱闪烁和震动 · '+(prefs6.quiet?'开':'关'),()=>change('quiet',4)],
 ['高对比 · '+(prefs6.contrast?'开':'关'),()=>change('contrast',5)],
 ['大字号 · '+(prefs6.big?'开':'关'),()=>change('big',6)],['猎人电台 · K',radio25],['返回',cancel]])
 aimMenu24($('opts').children[sel])
 const music=document.createElement('small')
 music.textContent='正在播放　'+(acoustics.silent?'已静音':acoustics.title)+'　·　随场景切换'
 $('info').append(music)
 for(let [key,label] of [['music','音乐'],['effects','战斗与环境'],['ui','界面提示']]){
  const a=document.createElement('label'),bar=document.createElement('input'),v=document.createElement('span')
  a.className='range6';a.append(label,bar,v);bar.type='range';bar.setAttribute('aria-label',label);bar.value=prefs6[key];v.textContent=bar.value+'%'
  bar.oninput=()=>{prefs6[key]=Number(bar.value);v.textContent=bar.value+'%'}
  bar.onchange=()=>{update6();if(key!=='music')fx4(key==='ui'?'tick':'repair',.32)};$('info').append(a)
 }
}
function bind6(){
 $('help').onclick=settings6
 const pad=$('pad6'),stick=pad.firstElementChild
 function stop(){
  for(let k of 'wasd')delete keys[k]
  stick.style.transform=''
 }
 function drag(e){
  if(!pad.hasPointerCapture(e.pointerId)||director.active||battle||!$('modal').hidden)return stop()
  let rect=pad.getBoundingClientRect(),x=e.clientX-rect.left-rect.width/2,z=e.clientY-rect.top-rect.height/2
  let len=hypot(x,z),scale=min(1,36/(len||1))
  stop();stick.style.transform='translate('+x*scale+'px,'+z*scale+'px)'
  if(len<10)return
  if(abs(x)>len*.38)keys[x<0?'a':'d']=true
  if(abs(z)>len*.38)keys[z<0?'w':'s']=true
 }
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);drag(e)}
 pad.onpointermove=drag;pad.onlostpointercapture=pad.onpointercancel=stop
 for(const [label,key] of [['◀','arrowleft'],['▶','arrowright'],['返回','escape'],['确认','enter']]){
  $('quick6').append(btn(label,()=>{if(battle)battleKey(key,{preventDefault(){}})}))
 }
}
