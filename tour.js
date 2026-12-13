import stations from './guide.json'
import tracks from './tracks.json'
export function addTour({$,go,btn,aside}){
const panel=$('#guide'),player=$('#audio'),places=$('#places'),auto=$('#continuous'),play=$('#read'),prev=$('#prev'),next=$('#next'),seek=$('#seek'),clock=$('#clock')
let current=-1,serial=0
const entry=btn(aside,'语音导览',()=>{if(panel.hidden)visit(stations[0][0],true);else close()},'M3 14v-3a9 9 0 0 1 18 0v3M3 13h4v8H5a2 2 0 0 1-2-2zM21 13h-4v8h2a2 2 0 0 0 2-2z')
entry.id='tour'
stations.forEach(([id,name],j)=>places.add(new Option(String(j+1).padStart(2,'0')+' / '+stations.length+'　'+name,id)))
function close(){serial++;player.pause();panel.hidden=true;entry.querySelector('span').textContent='语音导览';auto.checked=false}
function visit(id,continuous=false,autoplay=true){
$('#directory').hidden=true
if(id===0||id===13){close();go(id);return}
const j=stations.findIndex(s=>s[0]===id)
if(j<0)return
current=j;serial++;player.pause()
$('#note').hidden=true;panel.hidden=false;auto.checked=continuous
entry.querySelector('span').textContent='结束导览'
places.value=id;$('#scriptText').textContent=stations[j][2]
prev.disabled=!j;next.textContent='下一站 ›';next.disabled=j===stations.length-1
player.src='data:audio/mpeg;base64,'+tracks[id]
seek.value=0;clock.textContent='正在加载';go(id);if(autoplay)start();else update()
}
function start(){const n=serial;player.play().catch(()=>{if(n===serial){play.textContent='播放讲解';clock.textContent='点击播放讲解'}})}
function format(s){return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')}
function update(){
let d=player.duration
if(Number.isFinite(d)&&d>0){seek.max=d;seek.value=player.currentTime;clock.textContent=format(player.currentTime)+' / '+format(d)}
play.textContent=player.ended?'再听一次':player.paused?'继续播放':'暂停讲解'
}
player.ontimeupdate=player.onloadedmetadata=player.onplay=player.onpause=update
player.onended=()=>{
if(panel.hidden)return
if(auto.checked&&current<stations.length-1)visit(stations[current+1][0],true)
else{update();if(current===stations.length-1){clock.textContent='导览结束';auto.checked=false;next.disabled=false;next.textContent='回到首站'}}
}
seek.oninput=()=>{if(isFinite(player.duration))player.currentTime=Number(seek.value)}
play.onclick=()=>player.paused?start():player.pause()
prev.onclick=()=>visit(stations[current-1][0],auto.checked)
next.onclick=()=>visit(stations[(current+1)%stations.length][0],auto.checked)
places.onchange=()=>visit(+places.value,auto.checked)
$('#dismiss').onclick=close
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.body.classList.contains('inroom')&&!panel.hidden)close()})
return (id,continuous=!panel.hidden&&auto.checked,autoplay=true)=>visit(id,continuous,autoplay)
}
