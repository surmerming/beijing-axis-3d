const fs=require('fs'),run=require('child_process').execFileSync,stations=require('./guide.json'),crypto=require('crypto')
let seen=new Set(),total=0,out=[]
for(let [i,[id,name,text]] of stations.entries()){
let file='Qwen3-TTS/'+String(i+1).padStart(2,'0')+'-'+name+'.mp3'
let buffer=fs.readFileSync(file),hash=crypto.createHash('sha256').update(buffer).digest('hex')
if(seen.has(hash))throw Error(name+' duplicate')
seen.add(hash)
let pcm=run('ffmpeg',['-v','error','-xerror','-i',file,'-ar','8000','-ac','1','-f','s16le','pipe:1'])
let sample=new Int16Array(pcm.buffer,pcm.byteOffset,pcm.byteLength/2),d=sample.length/8000,power=sample.reduce((acc,v)=>acc+v*v,0)/sample.length
if(power<24000||d<2.6||d>42)throw Error(name+' abnormal volume or duration')
out.push([id,name,d.toFixed(2),text]);total+=d}
console.log(seen.size,total)
fs.writeFileSync('语音目录.tsv','序号\t景点\t时长（秒）\t讲解词\n'+out.map(([id,...r],i)=>[i+1,...r].join('\t')).join('\n'))
