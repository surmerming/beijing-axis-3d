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
require('./build.cjs')
for(const dest of ['北京中轴线·全景导览.html','北京中轴线·室内探访.html','北京中轴线·周边景点.html','北京中轴线·语音导览.html','北京中轴线·Qwen3语音导览.html'])fs.copyFileSync('北京中轴线.html',dest)
console.log('total',total)
