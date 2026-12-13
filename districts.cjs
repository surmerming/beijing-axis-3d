const a=require('./extra-ways.json'),out={roads:[],blocks:[]}
for(let [name,x0,z0,w,d,t,p] of a){
p=p.map(([x,z])=>[Math.round(x*.99928-.038*z+5),Math.round(z*.99928+.038*x)])
if(w===579&&d===1176)out.water=p
if(name==='琼华岛')out.isle=p
let X=p.map(q=>q[0]),Z=p.map(q=>q[1]),l=Math.min(...X),r=Math.max(...X),u=Math.min(...Z),b=Math.max(...Z)
let x=Math.round((l+r)/2),z=Math.round((u+b)/2)
if(Math.abs(x)>1650||z>1680||z< -2700||Math.abs(x)<1070&&z<1140&&z> -1730)continue
if(t.highway&&/^(primary|secondary|tertiary|residential|unclassified|trunk|pedestrian)$/.test(t.highway)&&!t.tunnel&&w+d>15)out.roads.push([t.highway==='trunk'?22:t.highway==='primary'?17:8,p])
if(t.building&&w*d>120&&w<175&&d<175)out.blocks.push([x,z,r-l,b-u,parseFloat(t.height)||parseFloat(t['building:levels'])*3||0])
}
console.log(out.blocks.length,out.roads.length)
require('fs').writeFileSync('districts.json',JSON.stringify(out))
