// All recordings come from the supplied APK. Never request external media.
const acoustics=(()=>{
 let context,bus,unlocked=false,silent=(()=>{try{return localStorage.getItem('tide-mute')==='1'}catch{return false}})(),song='',track=new Audio(),count=0,last=0,lastStep=0
 function dynamics(){
  const lim=context.createDynamicsCompressor()
  lim.threshold.value=-12;lim.knee.value=7;lim.ratio.value=10;lim.attack.value=.005;lim.release.value=.16
  lim.connect(context.destination);return lim
 }
 const effects=new Map(),playing=new Set(),recent={},stats={started:0,failed:[],heard:[]}
 track.loop=true;track.volume=.33;track.muted=silent
 const urls={}
 function prepare(){
  try{
   context=new AudioContext()
   bus=context.createGain();bus.gain.value=silent?0:.65;bus.connect(dynamics())
   
  }catch(e){stats.failed.push(String(e))}
 }
 function decode(value){
  if(Uint8Array.fromBase64)return Uint8Array.fromBase64(value)
  const raw=atob(value),a=new Uint8Array(raw.length)
  for(let i=0;i<raw.length;i++)a[i]=raw.charCodeAt(i)
  return a
 }
 function start(){
  if(unlocked&&context?.state==='running')return
  try{
   if(!context){context=new AudioContext();bus=context.createGain();bus.gain.value=silent?0:.65;bus.connect(dynamics())}
   context.resume().catch(()=>{})
   unlocked=true;sync(true)
  }catch(e){stats.failed.push(String(e))}
 }
 function select(){
  if(!started)return 'title'
  if(filmEnd)return 'dance'
  if(battle)return battle.loss?'defeat':battle.j.battery?'factory':battle.j.boss||battle.j.duel||battle.j.contract?'boss':'battle'
  if(s.area===1)return s.team.some(u=>u.ride)?'tank':'field'
  if(s.area===3)return 'home'
  if(s.area===10)return 'mingqi'
  if([8,36].includes(s.area))return 'bar'
  if(s.area>=144&&s.area<=146)return 'factory'
  if(s.area>=137&&s.area<=143)return 'cave'
  if([37,38,39].includes(s.area))return 'port'
  if(s.area===120)return 'camp'
  if(s.area===256)return 'field'
  if(env?.district15?.out)return 'town'
  if(s.area>=147)return 'ruins'
  if([2,4,9,15,23,25,32,35].includes(s.area))return 'shop'
  return 'town'
 }
 // Offline integrated loudness matching, attenuation only.
 const levels25={"bar": 0.8035, "battle": 0.8511, "boss": 0.8414, "camp": 0.912, "cave": 0.9226, "dance": 0.861, "defeat": 1.0, "factory": 0.7762, "field": 0.861, "home": 0.7943, "mingqi": 0.8511, "port": 0.8318, "ruins": 0.7852, "shop": 0.7943, "tank": 0.871, "title": 0.9016, "town": 0.8414}
 function sync(force=false){
  if(!unlocked)return
  const next=select()
  track.volume=(levels25[next]??1)*(filmEnd?.06:director.active?.21:.33)*prefs6.music/100
  if(cut?.id==='home.rest'||cut?.id==='3_1'&&$('veil').style.opacity==='1'){track.pause();return}
  if(track.paused&&!silent&&!document.hidden&&track.readyState>=2)force=true
  if(song!==next){
   
   song=next
   urls[next]??=URL.createObjectURL(new Blob([decode(SOUND.music[next])],{type:'audio/ogg'}));track.src=urls[next]
   force=true
  }
  if(force&&!silent&&!document.hidden)track.play().catch(e=>{if(e.name!=='AbortError')stats.failed.push(song+' '+e.name)})
 }
 const titles25={bar:'酒馆',battle:'荒野交锋',boss:'赏金追猎',camp:'营地',cave:'地下矿区',dance:'归途',defeat:'败北',factory:'钢铁要塞',field:'沿海荒野',home:'家',mingqi:'复苏',port:'海风',ruins:'旧城遗迹',shop:'交易',tank:'履带轰鸣',title:'余烬',town:'镇上的一天'}
 const ui25=new Set(['tick','cancel','confirm','coin','trade_coins','shop_purchase'])
 function play(id,vol=.62){
  if(!unlocked||silent||document.hidden||!SOUND.fx[id]||playing.size>=12)return
  const t=performance.now()
  const dt=t-(recent[id]??-1000),rapid=battle&&speed25()>1
  if(dt<(rapid?76:58))return
  if(rapid&&dt<200)vol*=.76
  recent[id]=t
  if(!effects.has(id))effects.set(id,context.decodeAudioData(decode(SOUND.fx[id]).buffer).catch(()=>{stats.failed.push(id);return null}))
  effects.get(id).then(buffer=>{
   if(!buffer||silent||document.hidden||playing.size>=12)return
   const node=context.createBufferSource(),g=context.createGain()
   node.buffer=buffer
   if(battle&&speed25()>1)node.playbackRate.value=min(1.6,1+.18*(speed25()-1))
   node.connect(g);g.gain.value=vol*(ui25.has(id)?prefs6.ui:prefs6.effects)/100;g.connect(bus);playing.add(node)
   node.onended=()=>{playing.delete(node);node.disconnect();g.disconnect()}
   node.start();if(battle&&speed25()>1&&buffer.duration>.38)node.stop(context.currentTime+.55/speed25()+.095);stats.started++
   if(!stats.heard.includes(id))stats.heard.push(id)
  })
 }
 let gust
 function wind25(){
  if(!context||silent||!unlocked||!bus)return
  if(!gust){
   gust=context.createBuffer(1,context.sampleRate*2,context.sampleRate)
   const out=gust.getChannelData(0);let x=1251,z=0
   for(let i=0;i<out.length;i++){
    x=(Math.imul(x,1664525)+1013904223)>>>0
    z=z*.958+.042*(x/2147483648-1);out[i]=z*Math.sin(i*Math.PI/out.length)
   }
  }
  const src=context.createBufferSource(),amp=context.createGain();src.buffer=gust
  amp.gain.value=.24*prefs6.effects/100;src.connect(amp);amp.connect(bus)
  src.onended=()=>{src.disconnect();amp.disconnect();playing.delete(src)};playing.add(src);src.start()
 }
 let nextWind=0,prior=''
 function update(ms){
  if(!unlocked||ms-last<90)return
  last=ms;sync()
  if(started&&!battle&&!director.active&&!document.hidden&&ms>nextWind){
   nextWind=ms+2100
   if(s.team.some(u=>u.ride)&&!walking)play('tank_move',.057)
   else if([37,38,39,117].includes(s.area)||isMine())play('water_0',isMine()?.086:.16)
   else if(s.area===1)wind25()
  }
  if(started&&battle){
   const alert=battle.party.filter(u=>u.joined).map(u=>u.hp?u.hp/u.maxhp<.2?'危':u.ride?faultText(u)||(u.sp===0?'破':''):'' :'倒').join('')
   if(alert&&alert!==prior)play('alarm',.3)
   prior=alert
  }else prior=''
  if(walking&&!battle&&!director.active&&ms-lastStep>(s.team[0].ride?390:256)){
   lastStep=ms
   const tileId=s.area===1?tile(s.x,s.z):-1
   play(s.team[0].ride?'step_tank':tileId===12?'wood_0':isMine()?'gravel_0':tileId===6?'sand_0':tileId===4?'grass_0':'concrete_0',.27)
  }
 }
 function toggle(){
  silent=!silent;track.muted=silent;try{localStorage.setItem('tide-mute',silent?'1':'0')}catch{toast('声音设置仅本次有效')}
  if(bus)bus.gain.value=silent?0:.65
  if(silent)track.pause();else sync(true)
  label()
 }
 function label(){$('audioSwitch').textContent=silent?'已静音 · N':'声音开 · N';$('audioSwitch').setAttribute('aria-pressed',String(!silent))}
 function bind(){
  label();$('audioSwitch').onclick=toggle
  addEventListener('pointerdown',start,true)
  addEventListener('keydown',e=>{start();if(!e.repeat&&e.key.toLowerCase()==='n'&&!e.metaKey&&!e.ctrlKey)toggle()},true)
  document.addEventListener('visibilitychange',()=>{if(document.hidden){track.pause();for(const o of playing)o.stop()}else sync(true)})
 }
 return {play,prepare,update,bind,stats,track,get title(){return titles25[song]||'等待首次互动'},get song(){return song},get silent(){return silent}}
})()
const fx4=(name,vol)=>acoustics.play(name,vol)
