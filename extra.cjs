const fs=require('fs'),parser=require('osm-pbf-parser'),nodes=new Map(),ways=[],poi=[]
fs.createReadStream('bj.pbf').pipe(parser()).on('data',batch=>{for(let {type,id,lat,lon,tags:t,refs} of batch){
if(type==='node'&&lat>39.889&&lat<39.934&&lon>116.368&&lon<116.414){
let p=[Math.round((lon-116.3913)*85530*10)/10,Math.round((39.90735-lat)*111034*10)/10]
nodes.set(id,p);if(t.name)poi.push([t.name,...p])}
if(type==="way"){
let a=refs.map(x=>nodes.get(x)).filter(Boolean);if(a.length<2)continue
let x=a.map(p=>p[0]),z=a.map(p=>p[1]),l=Math.min(...x),r=Math.max(...x),u=Math.min(...z),b=Math.max(...z)
if(l>1830||r< -1830||u>1820||b< -2800)continue
ways.push([t.name||'',Math.round((l+r)/2),Math.round((u+b)/2),Math.round(r-l),Math.round(b-u),t,a])}
}}).on('end',()=>{fs.writeFileSync('extra-ways.json',JSON.stringify(ways));fs.writeFileSync('extra-poi.json',JSON.stringify(poi));console.log(ways.length)})
