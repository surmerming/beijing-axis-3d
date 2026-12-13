const fs=require('fs'),run=require('child_process').execFileSync,stations=require('./guide.json'),tracks={}
let total=0
stations.forEach(([id,name],i)=>{
 const path='Qwen3-TTS/'+String(i+1).padStart(2,'0')+'-'+name+'.mp3'
 const d=+run('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',path])
 if(!(d>2.6&&d<45))throw Error(name)
 tracks[id]=fs.readFileSync(path).toString('base64')
 total+=d
})
if(Object.keys(tracks).length!==stations.length)throw Error('missing station')
fs.writeFileSync('tracks.json',JSON.stringify(tracks))
console.log('total',total)
