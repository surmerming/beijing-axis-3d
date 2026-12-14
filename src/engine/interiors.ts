// @ts-nocheck -- 室内场景控制器，保留原有密集写法，仅做模块化迁移
import {medallion,silkCarpet} from './palace'
import stations from '../../guide.json'
import {extraRooms,outdoor} from './detail'
import {populate} from './detail'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
const V=T.Vector3,P=Math.PI,S=[-1,1]
const rooms=[
[1,'天安门 · 城楼大殿','两列辅灯围绕中央八面主灯。抬头看，彩绘梁枋交织成规整的天花格。','https://jjglc.zut.edu.cn/info/1096/1634.htm','宫灯','梁枋彩绘',[0,2.1,10,0,5.1,-5],[-1.85,5.9,4.1,0,7.65,0],[5.3,6.8,5,5.6,11.65,0]],
[9,'故宫 · 太和殿','沿中轴线看台基上的宝座和屏风。六根金色大柱分列两侧，藻井位于宝座上方。','https://www.dpm.org.cn/explore/building/236465.html','宝座','藻井',[0,2.4,11,0,4,-6],[-3,3.3,1.7,0,2.85,-5],[1,3,-1,0,11,-6]],
[4,'人民大会堂 · 万人大礼堂','从阶梯座席望向主席台。抬头看，以红星为中心的灯带向外扩展。座位数量已缩减。','https://www.yantian.gov.cn/ytdayszxxw/lsjt/content/post_11735110.html','主席台','穹顶灯饰',[0,5.8,17,0,5,-13],[-6,6,1,0,6,-16],[0,3,9,0,18,0]],
[5,'中国国家博物馆 · 展厅','沿中间通道观察两侧展柜。这里借用“古代中国”的展陈主题，器物与展柜布局均为示意。','https://www.chnmuseum.cn/portals/0/web/zt/gudai/default.html','青铜器','陶器',[0,2,11,0,2.6,-6],[-1,1.8,1.8,-4.8,1.6,0],[1,1.8,1.8,4.8,1.6,0]],
[6,'毛主席纪念堂 · 北大厅','大厅中轴线上是汉白玉坐像，背后悬挂《祖国大地》绒绣壁毯。这里用简化雕塑和山河图案表现空间关系。','https://cpc.people.com.cn/GB/143527/143528/10412112.html','坐像台基','柱廊',[0,2,12,0,3.5,-6],[-4,2.2,0,0,3,-6],[7,2,11,10,4,-2]],
[14,'国家大剧院 · 音乐厅','舞台背后排列着长短不一的管风琴音管。上方起伏的白色天花呼应音乐厅的浮雕设计。座席为缩略示意。','https://www.chncpa.org/cgylx/jyjg/','管风琴','声学天花',[0,6,17,0,5,-12],[7,4,-5,0,7,-18],[1,4,8,0,17,-4]]
]
rooms.push(...extraRooms)
const ceilingDisc=new T.CircleGeometry(3.56,96),bead=new T.SphereGeometry(1,8,5)
const cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,28),ball=new T.SphereGeometry(1,24,16),ring=new T.TorusGeometry(1,.028,8,64),oct=new T.CylinderGeometry(1,1,1,8)
const red='#98271c',gold='#edb451',bronze='#a16425',wood='#5a2c22',white='#fff6da',black='#242729',green='#16766d',ink='#0c3542'
function make(id,paint,grid,beam,tex){
const scene=new T.Scene(),batches=new Map(),o=new T.Object3D(),cut=[],materials=new Set(),palace=id===1||id===9,theater=id===4||id===14
const gilt=id===9?new T.MeshStandardMaterial({color:'#ffbe4d',metalness:.36,roughness:.39}):null
let layer=0,W=theater?25:palace?26:16,D=theater?22:15,H=theater?19:12
scene.background=new T.Color('#263f48')
const glow=new T.MeshBasicMaterial({color:'#fff0bb'}),lit=new T.MeshBasicMaterial({color:'#fffdf0'})
const sun=new T.DirectionalLight('#ffefdb',1.85);sun.position.set(-10,19,13);scene.add(sun,new T.HemisphereLight('#fff5eb','#dfb297',1.42))
function put(g,c,x,y,z,w,h,d,a=0,b=0,f=0){
if(gilt&&c===gold)c=gilt
let key=layer+g.uuid+(c.uuid||'')
if(!batches.has(key))batches.set(key,[g,c.uuid?c:new T.MeshStandardMaterial({roughness:.61}),[],layer])
o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(a,b,f);o.updateMatrix()
batches.get(key)[2].push([o.matrix.clone(),new T.Color(c.uuid?'white':c)])}
const box=(...a)=>put(cube,...a),pole=(c,x,y,z,r,h)=>put(cyl,c,x,y,z,r,h,r),orb=(c,x,y,z,w,h,d,...angles)=>put(Math.max(w,h,d)<.15?bead:ball,c,x,y,z,w,h,d,...angles)
function light(x,y,z,p=34,dist=16,color='#ffcf89'){let l=new T.PointLight(color,p,dist);l.position.set(x,y,z);scene.add(l)}
function sign(text,x,y,z,w,h,bg,fg='#ffe096'){
let m=paint(1024,192,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.strokeStyle=fg;c.lineWidth=7;c.strokeRect(7,7,w-14,h-14);c.font='bold 108px Songti SC,serif';c.textAlign='center';c.fillStyle=fg;[...text].forEach((t,j)=>c.fillText(t,(j+.5)*w/text.length,132))})
box(m,x,y,z,w,h,.06)}
const shade=paint(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#180b02ad');g.addColorStop(.55,'#180b023a');g.addColorStop(1,'#180b0200');c.fillStyle=g;c.fillRect(0,0,128,128)})
const sm=new T.MeshBasicMaterial({map:shade.map,transparent:true,depthWrite:false}),plane=new T.PlaneGeometry()
function shadow(x,z,w,d,y=.014){put(plane,sm,x,y,z,w,d,1,-P/2)}
if(extraRooms.some(a=>a[0]===id)){
;[W,D,H]=populate(id,{box,pole,orb,put,light,sign,shadow,paint,beam,grid,glow,lit,layer:i=>layer=i,sky:()=>{scene.background=new T.Color('#b9d9ed')}})
}else{
const floor=grid(W/5,D/5,palace?(id===1?'#ae4133':'#57534a'):theater?'#b78556':id===5?'#655548':'#ded2b6')
box(floor,0,-.22,0,W*2,.44,D*2)
box('#876541',0,-.58,0,W*2+.28,.3,D*2+.28)
const wall=palace?wood:id===5?'#303034':id===14?'#c4996e':'#e2c6a2'
for(let i=0;i<4;i++){
layer=i===0?0:i+1
let x=i===2?-W:i===3?W:0,z=i===0?-D:i===1?D:0,w=x?.24:W*2,d=x?D*2:.24
box(wall,x,H/2,z,w,H,d)
for(let y of [.32,H-1.2,H-.8])box(palace?gold:bronze,x,y,z,w+.15,.12,d+.15)}
layer=1
box(palace?ink:theater?'#dec29a':'#d1c3aa',0,H+.18,0,W*2,.36,D*2)
layer=0
if(palace){
const pattern=paint(512,512,(c,w,h)=>{
c.fillStyle='#143d52';c.fillRect(0,0,w,h)
for(let i=0;i<5;i++){c.strokeStyle=['#d39b41','#187775','#ddaa59','#0a526d','#dea851'][i];c.lineWidth=10;c.strokeRect(8+i*15,8+i*15,w-16-i*30,w-16-i*30)}
c.translate(256,256);for(let i=0;i<24;i++){c.rotate(P/12);c.beginPath();c.ellipse(99,0,81,23,.22,0,2*P);c.lineWidth=5;c.strokeStyle='#efc371';c.stroke()}
c.beginPath();c.arc(0,0,50,0,2*P);c.fillStyle='#db9940';c.fill()})
const ornament=id===9?paint(1024,1024,c=>medallion(c,1024)):pattern
layer=1
for(let i=-4;i<=4;i++)for(let j=-2;j<=2;j++){
box(pattern,i*5.6,11.89,j*5.6,5.5,.14,5.5)
box(beam,i*5.6,11.1,j*5.6-2.8,5.57,1.1,.52)
box(gold,i*5.6,10.53,j*5.6-2.8,5.59,.08,.54)}
for(let i=-4.5;i<=4.5;i++)box(green,i*5.6,11.35,0,.42,1.03,30)
for(let j=-2;j<=2;j++)for(let i=-4;i<=4;i++)if(id===1&&(i===0&&j===0||Math.abs(j)===1&&i!==0)){
let x=i*5.6,z=j*5.6,r=i?.86:1.24,y=i?8.2:7.7
pole(gold,x,10.24,z,.052,3.3)
put(oct,glow,x,y,z,r,1.95,r)
for(let s of S){put(oct,wood,x,y+s,z,r*1.17,.21,r*1.17);put(oct,gold,x,y+1.16*s,z,r*.94,.12,r*.94)}
for(let k=0;k<8;k++){let a=k*P/4,u=x+r*Math.sin(a),v=z+r*Math.cos(a);pole(bronze,u,y,v,.048,2.05);pole(red,u,y-1.68,v,.055,1.19);pole(gold,u,y-1.29,v,.086,.23)}
if(!i)light(0,6,0,48)}
layer=0
for(let i=-4.5;i<=4.5;i++)for(let j=-2.5;j<=2.5;j++){
let x=i*5.6,z=j*5.6,g=id===9&&Math.abs(i)===.5&&j<1&&j>-2.5
if(g)x*=1.65
shadow(x,z,3.4,3.4);pole(g?gold:red,x,5.4,z,.47,10.8);pole('#b7a894',x,.26,z,.66,.52)
for(let y of [.6,.76,9.44,9.62,10])pole(g?bronze:gold,x,y,z,.49,.08)
if(g){
  for(const y of [1.04,9.15]){
    pole(bronze,x,y,z,.477,.28)
    for(let j=0;j<16;j++)orb(gold,x+.478*Math.cos(j*P/8),y,z+.478*Math.sin(j*P/8),.05,.09,.05)
  }
  for(let k=0;k<236;k++){
    let a=k*.116,px=x+.473*Math.cos(a),pz=z+.473*Math.sin(a),py=1.25+k*.032
    orb(k%5?gold:bronze,px,py,pz,.082,.088,.082)
    if(k%3===0)orb(gold,px,py+.105,pz,.042,.077,.042)
  }
}
for(let a=0;a<3;a++)box(a%2?gold:green,x,10.1+a*.27,z,1.1+a*.41,.26,1.1+a*.41)}
for(let s of S){layer=s===1?2:0
for(let i=-4;i<=4;i++){let x=i*5.6
box('#f2d7a1',x,5.4,s*14.8,5.27,5.5,.14)
for(let j=-9;j<=9;j++)box(wood,x+j*.28,5.4,s*14.65,.062,5.6,.11)
for(let j=-9;j<=9;j++)box(wood,x,5.4+j*.28,s*14.65,5.35,.06,.12)
for(let j=-2;j<=2;j++)box(red,x+j*1.04,1.36,s*14.65,.95,2.27,.15)
box(beam,x,9,s*14.62,5.34,1.16,.23)}}
layer=0
if(id===9){
const brocade=paint(512,1024,silkCarpet)
box(brocade,0,.015,5.85,4.85,.025,17.55)
shadow(0,-6,19,11,.04)
shadow(0,-5.5,6,4,1.363)
for(const s of S)shadow(s*3.5,-4.8,2.6,2.6,1.362)
light(-3,7,3,33,18,'#ffdcac')
light(3,6,-4,21,10,'#fff3cb')
light(0,7,-5.8,12,7,'#ffebb1')

for(let j=0;j<6;j++){box(wood,0,.112+j*.22,-6,11-j*.47,.23,6-j*.34);box(gold,0,.22+j*.22,-6,11.04-j*.47,.036,6.04-j*.34)}
for(let j=-3;j<=3;j++){let x=j*1.07,h=4.15-.19*Math.abs(j),z=-7.84+.12*j*j
box(bronze,x,1.34+h/2,z,1.05,h,.25);box(pattern,x,1.34+h/2,z+.14,.9,h-.25,.06)
for(const py of [2.09,1.34+h-.74])box(ornament,x,py,z+.18,.9,.93,.04)
for(const py of [1.5,1.34+h-.12,2.63,1.34+h-1.23])box(gold,x,py,z+.19,1,.086,.08)
pole(gold,x+.49,1.38+h/2,z+.17,.065,h+.33);orb(gold,x,1.39+h,z,.18,.18,.18)}
box(gold,0,2.08,-5.45,2.56,.37,1.56);box(gold,0,2.9,-6.09,2.42,1.77,.34)
box(ornament,0,2.97,-5.89,1.86,1.28,.1)
box(brocade,0,2.29,-5.31,2,.09,1.07)
for(const y of [1.88,2.12,2.22])box(bronze,0,y,-5.45,2.61,.04,1.59)
for(let j=0;j<6;j++){
  const y=.136+j*.22
  box(beam,0,y,-2.989-j*.17,10.8-j*.47,.165,.034)
}

for(let k=-6;k<=6;k++)pole(bronze,k*.18,1.92,-4.72,.037,.25)
for(let s of S){box(gold,s*1.09,2.6,-5.48,.21,.8,1.45)
for(let j of S)pole(bronze,s*1.09,1.65,-5.48+j*.58,.11,.69)
for(let j=0;j<8;j++)orb(gold,s*(1.1-j*.14),3.82+.23*Math.sin(j*.9),-6,.17,.18,.2)
pole(gold,s*3.5,2,-4.8,.11,1.45)
for(const [y,r] of [[1.47,.45],[1.63,.3],[2.49,.36],[2.6,.54],[3.14,.51],[3.31,.29]])pole(gold,s*3.5,y,-4.8,r,.13)
orb(bronze,s*3.5,2.89,-4.8,.49,.48,.49)
orb(gold,s*3.5,3.53,-4.8,.1,.17,.1)
for(let k=0;k<16;k++)orb(gold,s*3.5+.47*Math.cos(k*P/8),2.89,-4.8+.47*Math.sin(k*P/8),.045,.22,.045)}
layer=1
// Recessed octagonal brackets and a gilded central boss.
for(let j=0;j<4;j++){
  const r=3.94-j*.17
  put(oct,j%2?gold:ink,0,9.82+j*.16,-5.8,r,.17,r)
}
put(ceilingDisc,ornament,0,9.722,-5.8,1,1,1,P/2)
for(const r of [3.55,2.75,1.82,.44])put(ring,gold,0,9.69,-5.8,r,r,1.9,P/2)
for(let j=0;j<48;j++){
  const a=j*P/24
  box(j%2?gold:green,3.59*Math.sin(a),9.68,-5.8+3.59*Math.cos(a),.29,.15,.27,0,a)
}
orb(gold,0,9.61,-5.8,.33,.29,.33)
layer=0;light(0,5,-3,22)
}else{
box('#a42220',0,.022,0,4.9,.04,29)
for(let s of S)box(gold,2.33*s,.048,0,.057,.024,29)
sign('天 安 门',0,6,-13.32,7,1.8,'#173c52')
}
}
if(theater){
const opera=id===14,cloth=opera?'#8f4343':'#b82727'
for(let j=0;j<22;j++){
let z=-6+j*1.23,y=j*.22
box(opera?'#b98455':'#a45640',0,y/2,z,46,y+.07,1.24)
for(let i=-19;i<=19;i++)if(i&&Math.abs(i)!==10){
let x=i*1.08
box(cloth,x,y+.52,z,.87,.21,.63)
box(cloth,x,y+.91,z+.34,.91,.96,.19,.11)
box('#522f24',x,y+.27,z,.56,.51,.39)
for(let s of S)box(wood,x+s*.47,y+.66,z,.075,.19,.7)
}}
for(let s of S){
layer=s===1?4:3
for(let j=0;j<33;j++){let z=j*1.32-21
box(opera?'#fff4d9':'#d2a978',24.7*s,9,z,.45+Math.cos(j)*.2,18,1.19,0,Math.sin(j)*.18)
if(!(j%3))box(glow,24.24*s,11,z,.07,5,.16)}
for(let y of [7.4,11.6]){
box(wood,22*s,y,5,5,.55,31);box(opera?white:'#f4d4a3',19.5*s,y+.59,5,.29,1.34,31)
box(gold,19.34*s,y+1.25,5,.09,.15,31)
for(let j=0;j<25;j++)box(cloth,21*s,y+1,j*1.17-9,1,1.4,.86)}
}
layer=0
for(let j=0;j<6;j++)box(opera?'#c38e64':'#af3525',0,.14+j*.24,-14.65-j*.22,38-j*.47,.28,15-j*.45)
if(opera){
box('#64442b',0,8.7,-21.64,29,14,.45)
for(let i=-37;i<=37;i++){
let h=6+4*Math.pow(Math.cos(i*.165),2)+Math.abs(i)*.115,x=i*.36
pole('#d9d4c3',x,2.2+h/2,-21+.52*Math.sin(i*.22),.162,h)
box(black,x,4.1+Math.abs(i)*.076,-20.83+.52*Math.sin(i*.22),.19,.31,.05)}
for(let j=0;j<3;j++)for(let i=-5;i<=5;i++){
let x=i*2.45,z=-11-j*2.45-.066*i*i
box(wood,x,2,z,.94,.14,.92);box(wood,x,2.47,z-.4,.92,.86,.12)
for(let s of S)pole(black,x+s*.38,1.72,z,.046,.52)
pole(black,x,2.12,z+.81,.032,1.4);box(black,x,2.84,z+.81,.85,.53,.06,-.44)}
layer=1
for(let i=-26;i<=26;i++){let x=i*.92;for(let j=-5;j<=5;j++){
box(white,x,18.12+.5*Math.cos(x*.52+j*.64),j*4,.91,.68,4.05,0,0,-.21*Math.sin(x*.52+j*.64))
if(!(i%3))box(lit,x,17.16,j*4,.13,.06,3.42)}}
}else{
for(let j=-48;j<=48;j++)pole(j%2?'#98221e':'#c73622',j*.46,9,-21,.32,16)
for(let s of S)for(let j=0;j<5;j++){
let x=s*(4+j*2.15)
pole(gold,x,6.5,-19,.06,10);orb(gold,x,11.65,-19,.18,.23,.18)
box('#ec2518',x+s*.84,7.65,-19,1.63,7,.13,0,0,s*.11)}
const emblem=new T.CircleGeometry(1.98,48),uv=emblem.attributes.uv
for(let i=0;i<uv.count;i++){let a=uv.getX(i),b=uv.getY(i);uv.setXY(i,(81+a*36)/128,1-(45+a-44*b)/144)}
put(emblem,new T.MeshBasicMaterial({map:tex}),0,10.09,-19.5,1,1,1)
orb(gold,0,10.09,-19.69,2.09,2.09,.17)
for(let j=0;j<3;j++){box('#754132',0,2+j*.52,-11-j*2.63,26,1.19+j*.98,1.2)
for(let i=-8;i<=8;i++){box(red,i*1.5,2.78+j*.98,-12-j*2.63,1.05,1.53,.32);pole(white,i*1.5,2.72+j,-10.89-j*2.63,.066,.21)}}
layer=1
for(let i=0;i<9;i++){let a=4+i*1.94;put(ring,i%2?glow:'#d0a05a',0,18.56-i*.22,0,a,a,a,P/2)}
for(let i=0;i<400;i++){let a=i*2.4,r=4+15*Math.sqrt(i/400);orb(lit,r*Math.cos(a),18.21-(r-4)*.114,r*Math.sin(a),.095,.095,.095)}
for(let i=0;i<70;i++){let a=i*P/35;box(glow,Math.sin(a)*5.6,17.7,Math.cos(a)*5.6,.072,.14,4.9,0,a)}
let star=new T.Shape()
for(let i=0;i<10;i++){let a=i*P/5,r=i%2?1.39:3.38;star[i?'lineTo':'moveTo'](Math.sin(a)*r,Math.cos(a)*r)}
put(new T.ExtrudeGeometry(star,{depth:.22,bevelEnabled:false}),new T.MeshBasicMaterial({color:'#ed241a'}),0,17.66,0,1,1,1,P/2)
}
layer=0;light(0,10,-12,100,28)
}
if(id===5||id===6){
for(let s of S)for(let j=-2;j<=2;j++){
let x=s*11,z=j*5.9
box(id===5?'#695447':'#dfc7a4',x,5.92,z,1.3,11.84,1.3)
for(let y of [.33,10.9,11.32])box(bronze,x,y,z,1.55,.27,1.55)}
layer=1
for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
box(id===5?'#433533':white,i*4.4,11.77,j*4,4.31,.29,3.88)
box(glow,i*4.4,11.57,j*4,id===5?.15:3,.1,2.7)}
layer=0
}
if(id===5){
sign('古代中国',0,5.7,-14.6,10,2,'#251e1d')
const pane=new T.MeshPhysicalMaterial({color:'#bfedff',opacity:.085,transparent:true,depthWrite:false})
for(let s of S)for(let j=-1;j<=1;j++){
let x=4.8*s,z=j*7
shadow(x,z,6.7,6.7);shadow(x,z,2.75,2.75,.89);box('#241b1a',x,.4,z,3.05,.8,3.05);box('#dfc79f',x,.84,z,3,.086,3)
box(pane,x,2.07,z,2.96,2.38,2.96)
box('#292323',x,3.34,z,3,.14,3);box(glow,x,3.25,z,2.15,.05,2.15)
for(let a of S)for(let b of S)box(bronze,x+a*1.47,2.05,z+b*1.47,.026,2.41,.026)
if(s===-1){
let c='#477467'
if(j===0)box(c,x,1.79,z,1.33,.84,1.02)
else orb(c,x,1.74,z,.72,.52,.72)
for(let a of S)for(let b of S)pole(c,x+a*.49,1.19,z+b*.36,.094,.59)
for(let a of S)put(ring,c,x+.48*a,2.32,z,.24,.28,.95,0,P/2)
for(let y of [1.57,1.98,2.18])box('#bd9557',x,y,z,1.39,.047,1.08)
for(let i=-4;i<=4;i++)put(ring,bronze,x+i*.136,1.81,z+.53,.064,.117,.29)
}else{
let c=['#96b9a8','#c47543','#bfd4d1'][j+1]
let g=new T.LatheGeometry([[0,.9],[.37,.9],[.42,1.04],[.59,1.42],[.62,1.74],[.48,1.95],[.23,2.13],[.21,2.53],[.34,2.62],[.28,2.68],[.17,2.57],[.16,2.19]].map(a=>new T.Vector2(...a)),36)
put(g,c,x,0,z,1,1,1)
for(let y of [1.46,1.64,1.76])put(ring,j?'#254f7b':wood,x,y,z,.62,.62,.62,P/2)}
if(!j){light(x,3,z,8,4);sign(s<0?'青铜方鼎':'彩陶器',x,.55,z+1.54,1.44,.29,'#352924')}
}
for(let s of S)for(let i=-2;i<=2;i++){box('#624733',15.68*s,3.4,i*5.5,.17,5.7,4.9);box(glow,15.52*s,6.35,i*5.5,.1,.06,4.9)}
}
if(id===6){
let tapestry=paint(1536,600,(c,w,h)=>{
let bg=c.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#bbcab3');bg.addColorStop(.52,'#ffda83');bg.addColorStop(1,'#9a5025');c.fillStyle=bg;c.fillRect(0,0,w,h)
c.fillStyle='#ff9d40';c.beginPath();c.arc(950,130,76,0,P*2);c.fill()
for(let j=0;j<12;j++){c.fillStyle='hsl('+(29+j*6)+',39%,'+(75-j*4)+'%)';c.beginPath();c.moveTo(0,h)
for(let i=0;i<w;i+=2)c.lineTo(i,236+j*30+52*Math.sin(i*.009+j*3)+17*Math.sin(i*.031+j)+7*Math.cos(i*.13)+27*Math.cos(.016*i-j))
c.lineTo(w,h);c.fill()}})
box(gold,0,5.48,-14.67,20.2,8.2,.15);box(tapestry,0,5.48,-14.55,20,8,.15)
box('#963127',0,.03,5,4.8,.05,19)
for(let j=0;j<5;j++)box('#ebdfc8',0,.12+j*.23,-6,8-j*.81,.24,6-j*.58)
shadow(0,-6,13,9);let c='#dedbd3'
box(c,0,2.83,-6.95,3.54,3.4,.68);box(c,0,2,-6,3.56,1.7,2)
orb(c,0,3.51,-6,1.29,1.65,.83)
pole(c,0,5,-6,.36,.63);orb(c,0,5.55,-6,.61,.79,.67);orb('#e1dbc9',0,5.86,-6.15,.66,.57,.65)
orb(c,0,5.5,-5.37,.1,.17,.12)
for(let s of S){
box(c,s*1.55,2.38,-6,.55,2.3,2.1)
orb(c,s*1.17,3.93,-5.91,.39,.95,.44,0,0,s*.29)
orb(c,s*1.24,3.42,-5.31,.32,.31,.79,-.1);orb(c,s*.6,2.74,-5.1,.53,.48,1.1)
orb(c,s*.65,2.04,-4.44,.42,.89,.44,-.14)
orb(c,s*.65,1.38,-4.09,.45,.24,.69)
for(let j=0;j<12;j++){let x=s*(2.3+j*.47);orb('#3c623e',x,.66,-3,.45,.38,.47);orb(j%3?'#ffda67':'#ef542c',x,.99,-3,.28,.21,.24)}}
light(0,6,-1,16,16,'#fff8ee')}
}
for(let [g,m,items,k] of batches.values()){
let obj=new T.InstancedMesh(g,m,items.length);items.forEach(([a,c],i)=>{obj.setMatrixAt(i,a);obj.setColorAt(i,c)});scene.add(obj);if(k)cut.push([obj,k]);materials.add(m)}
return {scene,cut,W,D,H,dispose(){scene.traverse(a=>{if(a.isInstancedMesh){a.dispose();if(a.material!==beam){if(a.material.map!==tex)a.material.map?.dispose();a.material.dispose()}}})}}}
export function interiors({r,ctl,paint,grid,beam,tex,$,refresh,getIndex,listen,closeDirectory=()=>{}}){
const cam=new T.PerspectiveCamera(70,1,.045,360),el=r.domElement,orbit=new OrbitControls(cam,el)
orbit.enabled=false;orbit.enablePan=false;orbit.maxPolarAngle=1.36;orbit.minPolarAngle=.04
const cache=new Map(),bar=$('#roomBar'),select=$('#buildings'),enter=$('#enter'),audio=$('#audio')
let active=false,room,site,mode=0,yaw=0,pitch=0,dirty=true,pointer=null,zoom=1
function find(i){return rooms.find(a=>a[0]===i)}
function offer(i){let a=find(i);enter.hidden=!a;enter.textContent=a?(outdoor(i)?'看结构 · ':'进入 · ')+a[1].split(' · ').at(-1)+'  →':''}
function open(id){
site=find(+id)||rooms[0];id=site[0];select.value=id
if(!cache.has(id)){
if(cache.size>=6){let oldest=cache.keys().next().value;cache.get(oldest).dispose();cache.delete(oldest)}
cache.set(id,make(id,paint,grid,beam,tex))}
closeDirectory()
if(+$('#places').value!==id||$('#guide').hidden)listen(id,false,false)
$('#continuous').checked=false
room=cache.get(id);active=true;ctl.enabled=false;document.body.classList.add('inroom')
$('#modelType').textContent=site[1].split(' · ').at(-1)
$('#roomText').textContent=site[2];$('#refLink').hidden=!site[3];$('#refLink').href=site[3]||'#';$('#roomTip details').open=innerWidth>940
bar.replaceChildren()
;[outdoor(id)?'景观全景':'室内全景',site[4],site[5],outdoor(id)?'结构俯视':'剖开查看','复位'].forEach((n,i)=>{let b=document.createElement('button');b.textContent=n;b.onclick=()=>preset(i===4?mode:i);bar.append(b)})
preset(0)}
function close(){if(!active)return;active=false;orbit.enabled=false;ctl.enabled=true;pointer=null;document.body.classList.remove('inroom');refresh()}
function aim(){cam.rotation.order='YXZ';cam.rotation.set(pitch,yaw,0,'YXZ');dirty=true}
function preset(i){
mode=i;pointer=null;zoom=1
Array.from(bar.children).forEach((b,j)=>b.classList.toggle('on',i===j))
cam.aspect=innerWidth/innerHeight;orbit.enabled=i===3
for(let [obj,k] of room.cut)obj.visible=mode!==3
if(i===3){
cam.fov=48;let d=Math.max(room.W*3.04,room.W*2.95/cam.aspect)
cam.far=d*4;orbit.minDistance=12;orbit.maxDistance=d*1.8
orbit.target.set(0,room.H*.28,0);cam.position.set(d*.32,d*.64,d*.77);orbit.update()
}else{
cam.far=260;cam.fov=innerWidth<700?85:68
const [x,y,z,a,b,c]=site[6+i];cam.position.set(x,y,z)
yaw=Math.atan2(x-a,z-c);pitch=Math.atan2(b-y,Math.hypot(x-a,z-c));aim()}
$('#roomHint').textContent=i===3?'拖动旋转剖面 · 双指或滚轮缩放':(innerWidth<700?'单指环顾 · 双指前进后退':'拖动环顾 · 滚轮前进后退 · 方向键移动')
cam.updateProjectionMatrix();dirty=true}
function walk(step,side=0){
let v=cam.position
v.x=T.MathUtils.clamp(v.x-step*Math.sin(yaw)+side*Math.cos(yaw),-room.W+1,room.W-1)
v.z=T.MathUtils.clamp(v.z-step*Math.cos(yaw)-side*Math.sin(yaw),-room.D+1,room.D-1)
if(site[0]===4||site[0]===14) v.y=Math.max(3.3,2.1+(v.z+6)*.18)
dirty=true}
let gap=0
el.addEventListener('touchstart',e=>{if(active&&mode!==3&&e.touches.length===2){pointer=null;gap=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)}},{passive:true})
el.addEventListener('touchmove',e=>{if(active&&mode!==3&&e.touches.length===2){let d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);walk((d-gap)*.029);gap=d}},{passive:true})
el.addEventListener('pointerdown',e=>{if(active&&mode!==3){pointer=[e.clientX,e.clientY,e.pointerId];el.setPointerCapture(e.pointerId)}})
el.addEventListener('pointermove',e=>{if(!active||!pointer||pointer[2]!==e.pointerId)return
yaw+=(e.clientX-pointer[0])*.004;pitch=T.MathUtils.clamp(pitch+(e.clientY-pointer[1])*.004,-1.48,1.52);pointer=[e.clientX,e.clientY,e.pointerId];aim()})
for(let n of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(n,()=>pointer=null)
el.addEventListener('wheel',e=>{if(active&&mode!==3){e.preventDefault();walk(T.MathUtils.clamp(-e.deltaY*.009,-1.3,1.3))}},{passive:false})
window.addEventListener('keydown',e=>{if(!active)return
if(e.key==='Escape'){close();return}
if(mode===3||e.target===select)return
let d={ArrowUp:[.6],ArrowDown:[-.6],ArrowLeft:[0,-.6],ArrowRight:[0,.6],w:[.6],s:[-.6],a:[0,-.6],d:[0,.6]}[e.key]
if(d){e.preventDefault();walk(...d)}})
orbit.addEventListener('change',()=>dirty=true)
$('#outside').onclick=close;select.onchange=()=>{open(select.value);select.blur()}
window.addEventListener('resize',()=>{if(active){preset(mode);$("#roomTip details").open=innerWidth>940}})
$('#roomBack').onclick=()=>open(+select.options[(select.selectedIndex+select.length-1)%select.length].value)
$('#roomForward').onclick=()=>open(+select.options[(select.selectedIndex+1)%select.length].value)
$('#roomPlay').onclick=()=>$('#read').click()
function audioStatus(){$('#roomPlay').textContent=audio.ended?'↻ 重听讲解':audio.paused?'▷ 本站讲解':'Ⅱ 暂停讲解'}
for(let e of ['play','pause','ended','loadedmetadata'])audio.addEventListener(e,audioStatus)
audio.addEventListener('timeupdate',()=>$('#roomMeter').value=audio.currentTime/(audio.duration||1))
audio.addEventListener('loadstart',()=>$('#roomMeter').value=0)
audioStatus()
return {offer,open,draw(){if(!active)return false
if(dirty){if(mode===3)for(let [obj,k] of room.cut)obj.visible=k===2?cam.position.z<0:k===3?cam.position.x>0:k===4?cam.position.x<0:k===5?cam.position.z>0:false
r.render(room.scene,cam);dirty=false}return true}}}
