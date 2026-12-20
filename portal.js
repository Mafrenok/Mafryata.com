(()=>{
const $=id=>document.getElementById(id)
document.body.insertAdjacentHTML('beforeend',`
<section class="pop" id="music" hidden aria-label="Музыка">
<h3>Моя музыка<button aria-label="Закрыть" data-close>×</button></h3>
<form id="tune"><input type="url" id="track" required placeholder="Ссылка на трек или плейлист" aria-label="Ссылка на трек или плейлист"><button type="submit">Загрузить</button></form>
<div class="row"><div id="deck"><p>YouTube, Spotify, Яндекс Музыка или прямая ссылка на аудиофайл.</p></div>
<div id="level"><output id="pct" for="volume"></output><input type="range" id="volume" min="0" max="100" aria-label="Громкость" aria-orientation="vertical"><button id="mute" aria-label="Выключить звук">◖))</button></div></div>
<p id="hint" role="status"></p><label><input type="checkbox" id="autoPlay"> Запускать при входе</label>
<div class="row"><button id="stop">Остановить</button><button id="forget">Забыть ссылку</button></div></section>
<section class="pop" hidden id="account" aria-label="Регистрация"><h3>Аккаунт Mafryata<button data-close aria-label="Закрыть">×</button></h3>
<p>Регистрация и вход в лаунчер по коду из письма. Для сетевой игры нужен отдельный вход Microsoft.</p>
<form id="login"><input required type="email" id="email" placeholder="Электронная почта" aria-label="Электронная почта" autocomplete="email"><input id="pin" hidden inputmode="numeric" autocomplete="one-time-code" placeholder="Код из письма" aria-label="Код из письма"><button type="submit" id="send">Получить код</button></form><p role="status" id="result"></p></section>`)
const panels={music:'note',account:'join'}
function show(id){
 for(const [panel,button] of Object.entries(panels)){
  $(panel).hidden=panel!==id
  $(button).setAttribute('aria-expanded',String(panel===id))
 }
 if(id) $(id).querySelector('input').focus()
}
for(const [id,b] of Object.entries(panels)){
 $(b).onclick=()=>show($(id).hidden?id:null)
 $(id).querySelector('[data-close]').onclick=()=>{show();$(b).focus()}
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')show()})
document.addEventListener('click',e=>{if(!e.target.closest('.pop,#note,#join'))show()})
const get=k=>{try{return localStorage.getItem('mf.'+k)}catch{}}
const save=(k,v)=>{try{localStorage.setItem('mf.'+k,v)}catch{}}
function source(value){
 const u=new URL(value), host=u.hostname.replace(/^www\./,''), parts=u.pathname.split('/').filter(Boolean)
 if(u.protocol!=='https:'||u.username||u.password)throw Error()
 const [kind,id,sub,num]=parts
 if(['youtube.com','music.youtube.com','m.youtube.com','youtu.be'].includes(host)){
  const video=host==='youtu.be'?kind:kind==='shorts'||kind==='embed'?id:u.searchParams.get('v'), list=u.searchParams.get('list')
  const vars={playsinline:1,origin:location.origin}
  if(list&&/^[\w-]{6,100}$/.test(list))Object.assign(vars,{listType:'playlist',list})
  if(video&&/^[\w-]{11}$/.test(video))return {video,vars}
  if(vars.list)return {vars}
 }
 if(host==='open.spotify.com'){
  if(/^intl-/.test(kind))parts.shift()
  if(['track','playlist','album','artist','episode','show'].includes(parts[0])&&/^[\da-z]{22}$/i.test(parts[1]))return {frame:'https://open.spotify.com/embed/'+parts.slice(0,2).join('/')}
 }
 if(/^music\.yandex\.(ru|kz|com|by)$/.test(host)){
  const base='https://music.yandex.ru/iframe/'
  if(kind==='album'&&/^\d+$/.test(id))return {frame:base+(sub==='track'&&/^\d+$/.test(num)?'track/'+num+'/'+id:'album/'+id)}
  if(kind==='users'&&/^[\w.-]+$/.test(id)&&sub==='playlists'&&/^\d+$/.test(num))return {frame:base+'playlist/'+id+'/'+num}
  if(kind==='playlists'&&/^[\w.-]+$/.test(id))return {frame:base+'playlist/'+id}
 }
 if(/\.(mp3|m4a|ogg|wav|aac|flac|opus)$/i.test(u.pathname))return {audio:u.href}
 throw Error()
}
let player,audio,api,generation=0,muted=get('mute')==='1'
const range=$('volume'),hint=t=>$('hint').textContent=t
range.value=get('volume')??45
function volume(){
 const n=Number(range.value)
 $('pct').textContent=(muted?0:n)+'%'
 $('mute').textContent=muted||!n?'×':'◖))'
 $('mute').ariaLabel=muted||!n?'Включить звук':'Выключить звук'
 if(audio){audio.volume=n/100;audio.muted=muted}
 if(player?.setVolume){player.setVolume(n);muted?player.mute():player.unMute()}
 save('volume',n);save('mute',+muted)
}
range.oninput=()=>{muted=false;volume()}
$('mute').onclick=()=>{if(+range.value===0){range.value=45;muted=false}else muted=!muted;volume()}
volume()
function stop(){
 generation++;player?.destroy?.();player=null
 if(audio){audio.pause();audio.removeAttribute('src');audio.load();audio=null}
 $('deck').replaceChildren();$('level').hidden=false;hint('')
}
function youtube(){
 if(window.YT?.Player)return Promise.resolve()
 return api??=new Promise((ok,fail)=>{
  window.onYouTubeIframeAPIReady=ok
  const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{api=null;fail()};document.head.append(s)
 })
}
async function start(){
 let src
 try{src=source($('track').value.trim())}catch{return hint('Проверь ссылку. Нужна полная HTTPS-ссылка поддерживаемого сервиса или аудиофайла.')}
 stop();const ticket=generation
 save('track',$('track').value.trim())
 const deck=$('deck')
 if(src.frame){
  $('level').hidden=true
  const frame=document.createElement('iframe');frame.src=src.frame;frame.title='Плеер';frame.height=245;frame.allow='autoplay; encrypted-media';deck.append(frame)
  hint('Управление в плеере сервиса. Кнопка «Остановить» полностью выключает звук.')
 }else if(src.audio){
  audio=document.createElement('audio');audio.controls=true;deck.append(audio);volume()
  audio.onerror=()=>{if(ticket===generation)hint('Аудиофайл недоступен.')}
  audio.play().catch(()=>{if(ticket===generation)hint('Нажми ▶ в плеере или проверь ссылку.')})
 }else{
  try{await youtube()}catch{if(ticket===generation)hint('Не удалось загрузить YouTube.');return}
  if(ticket!==generation)return
  const el=document.createElement('div');deck.append(el)
  player=new YT.Player(el,{width:'100%',height:202,videoId:src.video,playerVars:src.vars,events:{
   onReady:e=>{if(ticket===generation){volume();e.target.playVideo()}},
   onAutoplayBlocked:()=>hint('Нажми ▶ для запуска.'),onError:()=>hint('Видео недоступно для встраивания.')
  }})
 }
}
$('tune').onsubmit=e=>{e.preventDefault();start()}
$('track').value=get('track')||''
$('autoPlay').checked=get('auto')==='1'
$('autoPlay').onchange=e=>save('auto',+e.target.checked)
$('stop').onclick=()=>{stop();save('auto',0);$('autoPlay').checked=false}
$('forget').onclick=()=>{$('stop').click();$('track').value='';save('track','')}
if($('autoPlay').checked&&$('track').value){show('music');start()}
// Only a public Supabase key belongs here.
const project='', apikey=''
if(!project||!apikey){
 $('login').hidden=true
 $('result').textContent='Регистрация пока недоступна. Сервис аккаунтов ещё не подключён.'
}
$('login').onsubmit=async e=>{
 e.preventDefault()
 if(!project||!apikey)return
 const email=$('email').value.trim(),verify=!$('pin').hidden
 $('send').disabled=true
 try{
  const res=await fetch(project+'/auth/v1/'+(verify?'verify':'otp'),{method:'POST',headers:{apikey,'Content-Type':'application/json'},body:JSON.stringify(verify?{email,token:$('pin').value.trim(),type:'email'}:{email,create_user:true})})
  if(!res.ok)throw Error()
  if(verify){
   const data=await res.json()
   if(!data.user?.id)throw Error()
   $('login').reset();$('login').hidden=true
   $('result').textContent='Почта подтверждена. Войди с этой почтой в разделе «Профиль» обновлённого лаунчера.'
  }else{
   $('email').readOnly=true;$('pin').hidden=false;$('pin').required=true;$('pin').focus()
   $('send').textContent='Подтвердить';$('result').textContent='Проверь почту и введи код.'
  }
 }catch{$('result').textContent='Проверь данные и повтори попытку позже.'}finally{$('send').disabled=false}
}
})()
