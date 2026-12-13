const fs=require('fs'),a=require('./ways.json'),data={palace:[],city:[],roads:[],green:[],walls:[]}
let round=x=>Math.round(x*10)/10
for(let [n,,,W,D,t,p] of a){
p=p.map(([x,z])=>[round(.99928*x-.038*z+5),round(.99928*z+.038*x)])
let X=p.map(q=>q[0]),Z=p.map(q=>q[1]),l=Math.min(...X),r=Math.max(...X),u=Math.min(...Z),b=Math.max(...Z)
let [x,z,w,d]=[(l+r)/2,(u+b)/2,r-l,b-u].map(round)
if(W===256&&D===262&&p.length===74)data.lake=p; if(Math.abs(x)>1080||z< -1740||z>1150)continue
let inside=Math.abs(x)<380&&z< -550&&z> -1510,park=z< -32&&z> -495&&Math.abs(x)<460
if(t.highway&&/^(trunk|primary|secondary|tertiary|residential|unclassified|pedestrian)$/.test(t.highway)&&!t.tunnel&&!inside&&!park&&!(Math.abs(x)<500&&z<915&&z>40))data.roads.push([t.highway,p])
if((t.landuse==='grass'||t.leisure==='garden')&&w*d>40&&w<270&&d<320&&!inside)data.green.push(p)
if(!t.building||w<1||d<1)continue
if(inside||park){
if(t.building==='wall'){if(w<310)data.walls.push(p);continue}
if((inside&&Math.abs(x)<81&&z> -1390)||(park&&Math.abs(x)<64)||w>160||d>160||w*d>3600||Math.abs(x)>365&&inside)continue
data.palace.push([x,z,w,d])
}else if((Math.abs(x)>490||z>951&&Math.abs(x)>85||z< -1580&&Math.abs(x)>250||z>640&&z<895&&Math.abs(x)>157)&&w<200&&d<210&&w*d>66)data.city.push([x,z,w,d,parseFloat(t.height)||parseFloat(t['building:levels'])*3||0])
}
for(let k in data)console.log(k,data[k].length)
fs.writeFileSync('map.json',JSON.stringify(data))
