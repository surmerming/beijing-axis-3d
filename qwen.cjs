const fs=require('fs'),run=require('child_process').execFileSync,stations=require('./guide.json')
const root='http://127.0.0.1:8101/gradio_api/',api=root+'call/run_instruct'
const voice='Serena',instruction='请像一位亲切、专业的北京博物馆女讲解员，用清晰标准的普通话娓娓道来，语速适中，语气自然沉稳，句间适当停顿。'
const dir='Qwen3-TTS'
fs.mkdirSync(dir,{recursive:true})
async function get(url,options={}){
if(new URL(url).origin!==new URL(root).origin)throw Error('unexpected origin')
let res=await fetch(url,{...options,redirect:'error',signal:AbortSignal.timeout(600000)})
if(!res.ok)throw Error(res.status+': '+(await res.text()).slice(0,200))
return res}
async function generate(id,name,text){
let file=dir+'/'+String(stations.findIndex(s=>s[0]===id)+1).padStart(2,'0')+'-'+name
if(fs.existsSync(file+'.mp3'))return
let start=Date.now()
console.log('开始',name)
let {event_id}=await (await get(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({data:[name.replaceAll(' · ','，').replace('大栅栏','大石烂儿')+'。'+text.replaceAll('大栅栏','大石烂儿'),'Chinese',voice,instruction]})})).json()
let response=await (await get(api+'/'+event_id)).text()
if(!response.includes('event: complete'))throw Error(response.slice(-400))
let [audio,status]=JSON.parse(response.split('event: complete').pop().split('data: ')[1].split('\n')[0])
if(!audio)throw Error(status)
const wav=Buffer.from(await (await get(audio.url||root+'file='+audio.path)).arrayBuffer())
fs.writeFileSync(file+'.wav',wav)
const d=+run('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',file+'.wav'])
if(!(d>2.7&&d<36))throw Error(name+' 时长异常 '+d)
run('ffmpeg',['-y','-v','error','-i',file+'.wav','-af','loudnorm=I=-17:TP=-1.5:LRA=9','-ar','24000','-ac','1','-b:a','96k',file+'.mp3'])
console.log('完成',name,d.toFixed(1)+'秒，用时',Math.round((Date.now()-start)/1000)+'秒')}
;(async()=>{for(let station of stations){for(let attempt=0;attempt<3;attempt++){try{await generate(...station);break}catch(e){console.log(station[1],e.message);await new Promise(r=>setTimeout(r,3000))}}}})().catch(e=>{console.error(e);process.exitCode=1})
