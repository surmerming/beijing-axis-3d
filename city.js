import {outdoor} from './detail.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import data from './map.json'
import src from './atlas.png'
import extra from './districts.json'
import {sites,groups,original} from './sights.js'
const coreHalls=[[215,-308,69,32],[215,-352,61,20],[215,-401,61,19],[-216,-351,40,21],[-108,-1227,33,15],[-222,-1154,38,22],[-289,-1181,25,14],[-95,-1384,24,12],[-94,-1333,24,12],[-220,-764,34,21],[186,-764,34,21],[182,-1203,48,26],[294,-1269,45,17],[293,-1237,46,21]]
const reserves=[[-690,-2150,680,1150],[-300,-1752,79,212],[0,-1920,435,560],[0,1410,673,62],[0,1419,70,552],[-166,1184,224,176],[838,-1234,48,1230],[1199,-630,35,1460],[830,735,1160,23],...sites.flat().filter(a=>[742,1054,1102,602,812,1306,633,1293,1222,-1529,211,297,-246,-379].includes(a[1])).map(([,x,z,w])=>[x,z,w*.72,w*.57])]
function reserved(x,z,w=0,d=0){return reserves.some(([a,b,u,v])=>Math.abs(x-a)<(w+u)/2&&Math.abs(z-b)<(d+v)/2)}
const scene=new T.Scene(),cam=new T.PerspectiveCamera(43,1,1,8500),r=new T.WebGLRenderer({antialias:true}),V=T.Vector3,pi=Math.PI,S=[-1,1]
document.body.append(r.domElement)
const ctl=new OrbitControls(cam,r.domElement)
ctl.mouseButtons.LEFT=T.MOUSE.PAN
ctl.mouseButtons.RIGHT=T.MOUSE.ROTATE
ctl.maxPolarAngle=pi*.495;ctl.minDistance=16;ctl.maxDistance=3600;ctl.screenSpacePanning=false
let dirty=true,seed=594,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
scene.background=new T.Color('#aed5ec');scene.fog=new T.FogExp2('#e0e9eb',.00026)
const light=new T.DirectionalLight(0xffeed5,2.35)
light.castShadow=true;light.shadow.mapSize.set(4096,4096);light.shadow.normalBias=.18;light.shadow.bias=-.00015
scene.add(new T.HemisphereLight('#fffaff','#efd7c6',1.28),light,light.target)
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.shadowMap.autoUpdate=false
const batches=new Map(),cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,16),ball=new T.SphereGeometry(1,12,9),leaf=new T.IcosahedronGeometry(1,0),o=new T.Object3D()
function part(g,c,x,y,z,w,h,d,a=0,b=0,f=0){
let key=g.uuid+(c.uuid||'')
if(!batches.has(key))batches.set(key,[g,c.uuid?c:new T.MeshLambertMaterial({side:g===cube?T.FrontSide:T.DoubleSide}),[]])
o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(a,b,f);o.updateMatrix()
batches.get(key)[2].push([o.matrix.clone(),new T.Color(c.uuid?'white':c)])}
const box=(...args)=>part(cube,...args),pole=(c,x,y,z,q,h)=>part(cyl,c,x,y,z,q,h,q),orb=(...args)=>part(ball,...args)
function link(c,x,z,X,Z,y,h,w){box(c,(x+X)/2,y,(z+Z)/2,w,h,Math.hypot(X-x,Z-z)+.08,0,Math.atan2(X-x,Z-z))}
function mesh(g,c,x,y,z){let m=new T.Mesh(g,c.uuid?c:new T.MeshLambertMaterial({color:c,side:T.DoubleSide}));m.position.set(x,y,z);m.receiveShadow=m.castShadow=true;scene.add(m);return m}
function paint(w,h,fn,rx=1,ry=1){let a=document.createElement('canvas');a.width=w;a.height=h;fn(a.getContext('2d'),w,h)
let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return new T.MeshLambertMaterial({map:t,side:T.DoubleSide})}
function grid(rx,ry,col){return paint(256,256,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.fillStyle='rgba(70,45,35,'+rand()*.085+')';c.fillRect(i*32,j*32,32,32);c.strokeStyle='#64564755';c.strokeRect(i*32,j*32,32,32)}},rx,ry)}
let red='#ae3c27',wine='#792823',tile='#e2992c',gold='#f9bf50',jade='#19635e',ivory='#fff2d9',stone='#e1d9c8',grey='#7b8180',pave='#d1c6b6',grass='#86a35a',river='#559994',road='#787d7d',glass='#415361'
function poly(p,c,y){if(p.length<3)return
let g=new T.ShapeGeometry(new T.Shape(p.map(([x,z])=>new T.Vector2(x,-z))));g.rotateX(-pi/2);mesh(g,c,0,y,0).castShadow=false}
box('#c4c3ad',0,-3.06,0,9500,6,9500)
box(grid(39,78,'#ddd0bc'),0,.015,523,296,.09,724)
for(let [kind,p] of data.roads)for(let j=1;j<p.length;j++)link(road,...p[j-1],...p[j],.015,.045,{trunk:23,primary:17,secondary:14,tertiary:11,residential:6,pedestrian:4}[kind]||7)
for(let p of data.green)poly(p,grass,.17)
for(let z of [125,958]){box(road,0,.083,z,2170,.09,z===125?54:42)
for(let j=-5;j<=5;j++)for(let i=-70;i<=70;i++)box('#e4e0cb',i*14,.145,z+j*4.4,6,.02,.17)
box('#ffc464',0,.15,z,2100,.03,.31)}
function tree(x,z,h=8+rand()*6){pole('#725637',x,h*.29,z,.38,h*.58);part(leaf,['#56733c','#376044','#749344','#4a773b','#70934e'][Math.floor(rand()*5)],x,h*.72,z,h*.41,h*.51,h*.4,0,rand()*6)}
for(let s of S){
box(road,159*s,.066,520,23,.088,787)
for(let j=-2;j<=2;j++)for(let i=0;i<66;i++)box('#e1dcc9',159*s+j*4,.12,159+i*12,.16,.02,5)
for(let x of [139,179,211,476])for(let z=175;z<887;z+=11)if(!(z>370&&z<470))tree(x*s,z,8+rand()*4)
for(let z of [84,164])for(let i=27;i<119;i++)tree(i*9*s,z)
for(let j=0;j<1600;j++){let x=rand()*1040,z=rand()*2820-1700
if(reserved(s*x,z))continue;if(x>510&&x<835&&z>240&&z<570&&s<0)continue;if(x>510||z< -1590||x>145&&z>900)tree(s*x,z)}
box(grass,s*265,.02,-255,398,.1,446)
for(let j=0;j<710;j++){let x=78+rand()*381,z=-465+rand()*418
if(s===1&&x<298&&x>107&&z< -160||s<0&&x<302&&x>173&&z< -150)continue
tree(x*s,z)}
}
for(let [x,z,w,d,H] of [...data.city,...extra.blocks]){if(reserved(x,z,w,d))continue;if(x< -538&&x> -811&&z>260&&z<548)continue;let h=Math.min(54,H||Math.min(w,d)*.33+rand()*8+3)
box('#c9bda9',x,h/2,z,w,h,d);box(rand()<.5?'#a7a5a0':'#979c98',x,h+.3,z,w+.4,.7,d+.4)}
const roofGeo=(ridge,steps)=>{
let pos=[],idx=[],uv=[]
for(let s of S)for(let a of [0,1]){
let m=steps*3
for(let i=0;i<=steps;i++)for(let j=0;j<=m;j++){
let t=i/steps,u=2*j/m-1,x=(ridge+(1-ridge)*t)*.5,z=t*.5,k=pos.length/3
pos.push(a?s*x:u*x,(1-t)**1.58+.18*t**3*u**8,a?u*z:s*z);uv.push((a?u*z:u*x)*148,t*16)
if(i*j)idx.push(k-m-2,k-1,k,k,k-m-1,k-m-2)
}}
let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
const small=roofGeo(.7,3),large=roofGeo(.72,12),peak=roofGeo(.001,7)
const tiles=paint(64,64,c=>{let g=c.createLinearGradient(0,0,64,0);['#a55012','#f59f23','#ffd069','#dd811d','#a55012'].forEach((s,i)=>g.addColorStop(i/4,s));c.fillStyle=g;c.fillRect(0,0,64,64);c.fillStyle='#87431577';c.fillRect(0,0,64,3)})
const beam=paint(512,80,c=>{c.fillStyle='#15526a';c.fillRect(0,0,512,80);c.strokeStyle='#eab765';c.lineWidth=2;c.strokeRect(3,3,506,74);for(let i=0;i<8;i++){c.save();c.translate(i*64+32,40);for(let j=0;j<8;j++){c.rotate(pi/4);c.beginPath();c.ellipse(12,0,13,5,0,0,2*pi);c.stroke()}c.restore()}})
function roof(x,y,z,w,h,d,detail=false,point=false){
let a=d>w?pi/2:0,W=Math.max(w,d),D=Math.min(w,d),g=point?peak:detail?large:small
part(g,detail?tiles:tile,x,y,z,W,h,D,0,a)
if(!point)box(gold,x,y+h,z,W*.74,detail?.45:.27,.48,0,a)
if(detail){part(g,wine,x,y-.36,z,W,h,D,0,a)
for(let s of S){if(!point)orb(gold,x+s*W*.36,y+h+.4,z,.46,.91,.48)
for(let j of S)for(let k=0;k<13;k++){
let t=k/12;orb(gold,x+s*w*.5*(point?t:.72+.28*t),y+h*((1-t)**1.58+.18*t**3)+.12,z+j*d*.5*t,.24,.26,.24)}}}}
for(let [x,z,w,d] of data.palace){
if(coreHalls.some(([a,b])=>Math.abs(x-a)<7&&Math.abs(z-b)<7||Math.abs(x-a)<w/2&&Math.abs(z-b)<d/2)||Math.hypot(x+217,z+280)<33||Math.hypot(x-336,z+1315)<11||Math.abs(x)>342&&Math.abs(z+693)<35)continue
let h=Math.min(8,Math.min(w,d)*.38+1.25)
box(rand()<.7?red:'#9c5841',x,h/2,z,w,h,d);roof(x,h,z,w+1.5,h*.72,d+1.5)}
for(let p of data.walls)for(let i=1;i<p.length;i++)link(red,...p[i-1],...p[i],1.85,3.7,1.4)
function terrace(x,z,w,d,y,h,N=3){for(let i=0;i<N;i++)box(i%2?stone:ivory,x,y+h*(i+.5)/N,z,w-i*2,h/N,d-i*2)}
function hall(x,z,w,d,y,h,two=true,lantern=false){
box(wine,x,y+h*.47,z,w-4,h*.94,d-4)
let n=Math.max(3,w===60?9:Math.round(w/6)|1)
for(let s of S){
for(let j=0;j<=n;j++){let a=x+(j/n-.5)*w
pole(red,a,y+h/2,z+s*d/2,.43,h);pole(stone,a,y+.23,z+s*d/2,.56,.46)
if(j<n){let X=a+w/n/2;box(beam,X,y+h-.88,z+s*d/2,w/n-.05,1.12,1)
for(let l=-5;l<=5;l++)box('#ba542e',X+l*w/n/12,y+h*.49,z+s*(d/2-1.94),.08,h*.79,.15)
if(lantern&&s===1&&j!==(n-1)/2){let Z=z+d/2+.41
orb('#f10f19',X,y+h-3.21,Z,1.55,1.28,1.55)
for(let a of S)pole(gold,X,y+h-3.21+a*1.22,Z,.5,.17)
pole(gold,X,y+h-4.98,Z,.14,1.03)}}}
for(let j=1;j<6;j++)pole(red,x+s*w/2,y+h/2,z+(j/6-.5)*d,.43,h)
for(let j=0;j<w;j++)for(let i=0;i<3;i++)box(i===1?jade:'#247777',x+j-w/2,y+h-.22+i*.26,z+s*(d/2+i*.48),.65+.15*i,.24,2.1)
}
if(two){roof(x,y+h+.52,z,w+9,4.3,d+9,true)
box(red,x,y+h+2.87,z,w-1,3.2,d-1)
for(let s of S)for(let j=0;j<n;j++)box(beam,x+((j+.5)/n-.5)*w,y+h+3.1,z+s*(d/2-.4),w/n-.19,1.68,1)}
roof(x,y+h+(two?5:.45),z,w+5,Math.min(9,d*.35),d+5,true,w===d)}
function plaque(str,x,y,z,w,h,bg='#922933',rot=0,vertical=false){
let m=paint(vertical?128:2048,vertical?1024:256,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle='#ffda86';c.lineWidth=9;c.strokeRect(5,5,W-10,H-10);c.font='bold '+(vertical?94:165)+'px Songti SC,serif';c.fillStyle='#ffe8a2';c.textAlign='center'
;[...str].forEach((v,i)=>c.fillText(v,vertical?64:(i+.5)*W/str.length,vertical?(i+.8)*H/str.length:184))})
mesh(new T.PlaneGeometry(w,h),m,x,y,z).rotation.y=rot}
const tex=new T.TextureLoader().load(src,()=>dirty=true);tex.colorSpace=T.SRGBColorSpace
function image(x,y,z,w,h,emblem=false,b=0){let g=emblem?new T.CircleGeometry(w/2,40):new T.PlaneGeometry(w,h),uv=g.attributes.uv
for(let i=0;i<uv.count;i++){let a=uv.getX(i),v=uv.getY(i);uv.setXY(i,(emblem?81+a*36:1+a*74)/128,1-(emblem?45+a-44*v:140+2*a-139*v)/144)}
mesh(g,new T.MeshBasicMaterial({map:tex}),x,y,z).rotation.y=b}
function flag(x,z,y,h,w){
pole('#b7b9af',x,y+h/2,z,.105,h);orb(gold,x,y+h,z,.18,.18,.18)
let g=new T.PlaneGeometry(w,w*.667,18,3),p=g.attributes.position
for(let i=0;i<p.count;i++){let a=p.getX(i)+w/2;p.setXYZ(i,-a,p.getY(i)-.08*a,.13*a*Math.sin(a*2))}
g.computeVertexNormals()
mesh(g,flagMat,x,y+h-w*.38,z)}
const flagMat=paint(300,200,c=>{c.fillStyle='#e90b18';c.fillRect(0,0,300,200);c.fillStyle='#ffda31'
for(let [x,y,r] of [[50,50,30],[100,20,10],[120,40,10],[120,70,10],[100,90,10]]){c.beginPath();for(let j=0;j<10;j++){let a=pi*j/5,R=j%2?.4*r:r;c.lineTo(x+R*Math.sin(a),y-R*Math.cos(a))}c.fill()}})
function gate(z,w,d,h,main=false){
let sh=new T.Shape();sh.moveTo(-w/2,0)
for(let i=-2;i<=2;i++){
let x=i*w*.108,q=i?2.65:3.3,k=i?3.4:4
sh.lineTo(x-q,0);sh.lineTo(x-q,k);sh.absarc(x,k,q,pi,0,true);sh.lineTo(x+q,0)
for(let s of S){box('#5d1a13',x+s*(q-.58),2.45,z+d/2-5,1.18,4.9,.23)
if(main)for(let a=0;a<4;a++)for(let j=0;j<12;j++)orb(gold,x+s*(q-.19-a*.26),.25+j*.39,z+d/2-4.85,.08,.08,.08)}}
sh.lineTo(w/2,0);sh.lineTo(w/2-1,h);sh.lineTo(-w/2+1,h);sh.closePath()
mesh(new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false}),'#aa3931',0,0,z-d/2)
box(stone,0,h+.3,z,w,.62,d+.5);box('#9a9086',0,h+.83,z,w-.45,.5,d)
box(ivory,0,h+1.17,z,w,.21,d+.4)
hall(0,z,60,20,h+1.25,7.55,true,main)
if(main){
for(let s of S){box(wine,s*26,11.47,17.26,34,4.13,.54)
plaque(s<0?'中华人民共和国万岁':'世界人民大团结万岁',s*26,11.47,17.55,34,4.13)
for(let i=0;i<4;i++)flag(s*(38+i*5.9),12,15.5,6,3.45)}
box(gold,0,11.16,17.31,5.45,7.32,.65);image(0,11.15,17.66,5.1,6.9);image(0,26.3,10.4,2.28,2.28,true)}}
gate(0,118,34,14.5,true);gate(-183,118,34,13);gate(-563,158,39,13);gate(-1508,105,24,10);gate(907,106,25,19)
for(let s of S){
for(let z of [0,-183]){box(red,270*s,2.8,z,425,5.6,2.8);box(tile,270*s,5.79,z,425,.48,3.3)}
box(red,s*62,2.3,-280,2,4.6,512);box(tile,s*62,4.68,-280,2.45,.25,512)
box(red,s*81,6.5,-523,23,13,92);roof(81*s,18,-523,19,4,93)
for(let z of [-560,-490])hall(s*81,z,17,17,13,5)
box(red,s*376,5,-1033,12,10,961);box(stone,s*376,10.14,-1033,13,.3,961)
box(river,s*415,.075,-1033,54,.1,1082)
box(stone,s*414,.42,-693,75,.64,21)
let z=-1033+s*480
box(red,0,5,z,753,10,12);box(stone,0,10.16,z,754,.35,13)
box(river,0,.075,z+s*39,832,.1,54)
box(stone,0,.26,z+s*39,43,.4,60)
for(let a of S){hall(a*376,z,19,19,10,6);roof(a*376,24,z,14,5,14,true,true)}
box(grass,170*s,.17,30,212,.23,20)
for(let i=0;i<92;i++)tree(s*(63+i*2.23),34,2.3+rand())
let x=s*47
terrace(x,31,5,5,0,1.4);pole(stone,x,6,31,.76,10)
for(let i=0;i<100;i++)orb(ivory,x+.75*Math.cos(i*.24),2+i*.08,31+.75*Math.sin(i*.24),.14,.18,.14)
for(let i of S)for(let j=0;j<10;j++)orb(stone,x+i*.3*j,9+.018*j*j,31,.54,.77-j*.05,.24)
pole(ivory,x,11.05,31,1,.53);orb(stone,x,11.98,31,.57,.78,.5)}
for(let z of [52,-655]){
box(river,0,.114,z,z>0?485:217,.07,23)
for(let s of S)box(stone,0,.26,z+s*11.6,z>0?486:218,.33,.7)
for(let j=z>0?-3:-2;j<=(z>0?3:2);j++){
let x=j*14,w=j===0?10:6
for(let i=-6;i<=6;i++){let h=1.55-.038*i*i
box(stone,x,h*.5,z+i*2,w,h,2.07)
for(let s of S){
box(ivory,x+s*w/2,h+.65,z+i*2,.26,1.4,.26);orb(stone,x+s*w/2,h+1.46,z+i*2,.2,.23,.2)
if(i<6)for(let k of [.3,.68,1.09])box(stone,x+s*w/2,h+k-.038*(i+.5),z+i*2+1,.19,.15,2.16,Math.atan(.038*(i+.5)))}}}}
box(grid(13,132,'#d3c5b2'),0,.015,-270,121,.1,535)
box(grid(81,101,'#c7b29a'),0,.01,-1030,745,.08,950)
hall(0,-735,60,26,3,7);terrace(0,-735,83,51,0,3)
terrace(0,-997,135,236,0,7.5)
for(let [z,w,d] of [[-950,65,37],[-1018,21,21],[-1074,56,28]])hall(0,z,w,d,7.5,w===21?6:10,w!==21)
for(let i=0;i<21;i++)for(let x of [-39,0,39])box(stone,x,3.75-i*.175,-880+i*1.15,13,7.5-i*.35,1.3)
for(let [z,w,d] of [[-1164,34,18],[-1266,49,24],[-1305,17,17],[-1336,45,21]]){terrace(0,z,w+15,d+15,0,2.8);hall(0,z,w,d,2.8,7,w!==d)}
for(let i=0;i<90;i++)tree(rand()*148-74,-1390-rand()*92)
hall(0,-1430,19,16,1,6)
box('#8b8a80',0,10,1042,61,20,34);hall(0,1042,48,21,20,8)
for(let j=0;j<3;j++)for(let i=-6;i<=6;i++)box('#242c30',i*4,6+j*4,1059.1,1.4,1.8,.3)
terrace(0,197,16,16,0,1.5);flag(0,197,1.5,28,5)
for(let s of S)for(let z=225;z<551;z+=45){let x=s*121;pole('#bdb7a4',x,7,z,.27,14)
for(let i=-2;i<=2;i++){orb(ivory,x+i*.83,15-Math.abs(i)*.6,z,.56,.58,.56);pole(gold,x+i*.83,13,z,.07,2.4)}}
terrace(0,462,52,58,.1,2.4,6);terrace(0,462,30,30,2.5,2.6,5)
box('#b8afa1',0,8,462,15,6,13);box(stone,0,11.4,462,16,.98,13.7)
box('#b6b0a7',0,23.6,462,9.1,24,6);box(stone,0,35.6,462,10.7,1.2,7.5);roof(0,36.2,462,10.2,1.8,7)
plaque('人民英雄永垂不朽',0,23.6,458.93,3.8,20,'#948d7f',pi,true)
for(let s of S){
box(grass,78*s,.1,694,67,.12,266)
for(let i=0;i<3;i++)for(let j=0;j<20;j++)tree(s*(59+i*20),575+j*12,7+4*rand())
for(let a of S)for(let j=0;j<12;j++)tree(s*(39+j*6),694+a*123,8)}
terrace(0,694,100,100,.18,4,9)
box('#ad9070',0,16,694,64,24,64)
for(let s of S)for(let j=0;j<12;j++){
let a=(j-5.5)*7
for(let [x,z] of [[a,694+s*38.5],[s*38.5,694+a]]){
box('#dfc59b',x,15.4,z,2.65,22.8,2.65);box(ivory,x,26.35,z,3.2,1,3.2)}
box(glass,a*.77,15.5,694+s*32.1,4,18,.24)}
for(let [y,w,h,c] of [[27,84,1.3,ivory],[29.3,81,3.3,'#ddc098'],[31.3,85,.94,gold],[32.4,82,1.4,'#b97931'],[33.5,84,.79,gold],[34,78,.51,'#e9b44d']])box(c,0,y,694,w,h,w)
plaque('毛主席纪念堂',0,28.95,653.23,19,3.15,'#932b1a',pi)
for(let s of S){
let west=s<0,x=s*350,z=419,col=west?'#e3cfa9':'#e4d5bb',D=west?336:326
function block(x,z,w,d,h){
box(col,x,h/2,z,w,h,d)
box(stone,x,1.35,z,w+1,2.7,d+1);box('#bd9d66',x,h-1.8,z,w+1,1,d+1);box(ivory,x,h,z,w+3,1.4,d+3)
box('#a79b89',x,h+.75,z,w-5,.44,d-5)
for(let a of S){
for(let j=0;j<Math.floor(d/6);j++)for(let k=0;k<3;k++)box(glass,x+a*(w/2+.04),6.5+k*6.8,z-d/2+3+j*6,.2,4.7,2.6)
for(let j=0;j<Math.floor(w/6);j++)for(let k=0;k<3;k++)box(glass,x-w/2+3+j*6,6.5+k*6.8,z+a*(d/2+.04),2.6,4.7,.2)
}}
if(west){
block(-381,z,138,229,32);block(-348,z,155,139,35)
block(-356,z,104,100,44);box('#8e988c',-356,45.6,z,97,1.8,93)
}else{
block(417,z,70,280,29);block(306,z,68,148,27)
for(let i=0;i<6;i++)box('#9db7b8',411+i*5,29.98,z,4,.7,202)
}
for(let a of S){
block(x,z+a*(D/2-41),west?178:187,82,west?27:26)
for(let i=0;i<21;i++)box(ivory,x-80+i*8,13,z+a*(D/2+.64),1.9,23,1.7)
}
terrace(s*259,z,40,138,.18,3.8,8)
box(glass,s*273,14,z,2,21,107)
let N=west?12:24
for(let j=0;j<N;j++){
let a=z+(j-(N-1)/2)*(west?9:4.83)
if(west){pole('#e5c99f',-253,16,a,1.48,24);pole(ivory,-253,27.3,a,1.93,1.6);pole(ivory,-253,4.55,a,1.81,1.15)}
else box(ivory,253,15.2,a,4,23,2.12)
}
for(let [y,h,w,c] of [[27.6,1.2,33,ivory],[30,4,31,col],[32.2,.8,34,'#ae7841'],[33,1.1,36,ivory]])box(c,s*264,y,z,w,h,125)
if(west){orb(gold,-245.8,30,z,.74,4.4,4.4);image(-244.95,30,z,8.25,8.25,true,pi/2)}
else plaque('中国国家博物馆',248.36,30,z,30,3.95,'#a0804f',-pi/2)
for(let a of S)for(let j=0;j<7;j++)flag(s*249,z+a*(18+j*6),33.6,6.9,3.9)
}
const dome=new T.SphereGeometry(1,80,32,0,pi*2,0,pi/2)
const cladding=paint(1024,512,(c,w,h)=>{
for(let i=0;i<160;i++){
let glass=Math.abs(i-40)<10||Math.abs(i-120)<10
c.fillStyle=glass?'#608799':'#adbfc1';c.fillRect(i*6.4,0,6.5,h)
c.strokeStyle=glass?'#a7d4dc':'#809392';c.lineWidth=.8;c.strokeRect(i*6.4,0,6.4,h)}
for(let i=0;i<29;i++){c.fillStyle='#354a5160';c.fillRect(0,i*18,w,1)}})
poly(data.lake,'#508d95',.26)
part(dome,cladding,-674,.32,419,111,46,77)
for(let s of S){
box('#d3c6b0',s*155,.11,24,189,.16,28)
for(let j=0;j<6;j++){box('#c37a52',s*155,1.74-.28*j,22+j*1.3,178,3.4-.55*j,1.31);box(stone,s*155,3.49-.55*j,22+j*1.3,178,.1,1.31)}
box(grass,86*s,.14,34,63,.25,5)
for(let i=0;i<132;i++)part(leaf,i%2?'#72943c':'#567937',s*(54+i*.48),.65,35+rand()*2,.65,.62,.66)
for(let i=0;i<160;i++){let x=(46+i*.46)*s
pole('#b88a30',x,.71,39.2,.034,1.26)
if(i%4===0)orb(gold,x,1.41,39.2,.085,.13,.085)}
for(let y of [.31,1.18,1.31])box(gold,s*82.5,y,39.2,73,.06,.06)
for(let z of [0,-183])for(let x of [6.4,19.1,44]){
box(stone,s*x,.49,z+17, x===44?28.7:7,1,.34)}
for(let x of [33,59])for(let a of S)box(stone,s*x,2,694+a*66,1,4,1)
}
box(grid(43,6,'#cdc6bc'),0,.033,29,350,.093,23)
box(grid(43,4,'#cec7bc'),0,.033,78,350,.094,27)
box(grass,0,.07,-1850,452,.12,438)
for(let i=-2;i<=2;i++){let h=43-8*Math.abs(i),x=[-146,-76,4,83,152][i+2],summit=[-1761,-1779,-1797,-1778,-1766][i+2]
orb('#577f3e',x,-4,summit,119,h,119)
for(let j=0;j<140;j++){let a=rand()*pi*2,b=Math.sqrt(rand())*110
part(leaf,j%2?'#55783c':'#719347',x+Math.cos(a)*b,h*Math.sqrt(1-(b/119)**2)-4,summit+Math.sin(a)*b,8,8,8)}
hall(x,summit,i?14:21,i?14:21,h,8)}
// Additional neighborhoods, in the same projected grid as the original scene
function mansion(x,z,w,d,h,color='#d1b58e',kind=0){
box(color,x,h/2,z,w,h,d)
for(let i of [.54,1])box(ivory,x,h*i,z,w+1,.75,d+1)
box('#85817b',x,h+.52,z,w-.9,.42,d-.9)
for(let s of S)for(let i=0;i<2;i++){
let L=i?d:w,n=Math.max(2,Math.floor(L/5.5)),m=Math.round(h/4.7)
for(let j=0;j<n;j++)for(let k=0;k<m;k++){
let a=(j+.5)*L/n-L/2
box('#43515a',x+(i?s*w/2:a),h*(k+.53)/m,z+(i?a:s*d/2),i?.32:2.18,h/m*.53,i?2.18:.32)}}
if(kind){
terrace(x,z+d/2+2,w*.62,9,.15,1.15,4)
for(let i=0;i<8;i++)pole(stone,x+(i-3.5)*w*.068,h*.45,z+d/2+3,.68,h*.89)
box(ivory,x,h*.9,z+d/2+2,w*.58,1.27,6)
if(kind===2)roof(x,h+1,z,w*.56,7,d*.67,true)
}}
function yard(x,z,w,d){
box(pave,x,.14,z,w,.25,d)
for(let s of S){box(red,x+s*w/2,2,z,1.5,4,d);box(red,x,2,z+s*d/2,w,4,1.5)
box(tile,x+s*w/2,4.1,z,2,.3,d);box(tile,x,4.1,z+s*d/2,w,.3,2)
for(let i=-3;i<=3;i++)tree(x+s*w*.39,z+i*d*.11,7+rand()*5)}
terrace(x,z-d*.14,w*.65,d*.36,.25,2.1)
hall(x,z-d*.14,w*.55,d*.24,2.3,6,false);hall(x,z+d*.44,18,9,.3,4,false)}
for(let [width,p] of extra.roads)for(let j=1;j<p.length;j++)link(road,...p[j-1],...p[j],.013,.045,width)
for(let [x,z,w,d] of coreHalls){terrace(x,z,w+5,d+5,.16,1.85);hall(x,z,w,d,2,Math.min(8,d*.33+1.3),w>=47)}
box(pave,215,.13,-282,200,.12,253)
box('#bbb8aa',-217,.14,-280,103,.19,103)
terrace(-217,-280,21,21,.26,1.52)
for(let [i,k,c] of [[1,0,'#548770'],[-1,0,'#eee6d1'],[0,1,'#b6492f'],[0,-1,'#322c24']]){
let a=8,b=3;poly([[i*a-k*a,k*a+i*a],[i*a+k*a,k*a-i*a],[i*b+k*b,k*b-i*b],[i*b-k*b,k*b+i*b]].map(([x,z])=>[x-217,z-280]),c,1.8)
for(let s of S){
let x=-217+i*44+k*s*25,z=-280+k*44+i*s*25
box(stone,x,1.14,z,i?1:38,1.83,i?38:1);box(c,x,2.16,z,i?1.32:38,.34,i?38:1.32)
for(let q of [2,5])pole(ivory,-217+i*44+k*s*q,2.64,-280+k*44+i*s*q,.26,5.3)}
for(let h of [3.8,4.48])box(ivory,-217+i*44,h,-280+k*44,i?.4:11,.42,i?11:.4)}
box('#e3ad49',-217,1.8,-280,6,.05,6)
mansion(-147,-227,43,58,13,'#a34329',2)
box(river,565,.21,37,560,.17,13)
for(let s of S)for(let j=0;j<50;j++)tree(293+j*11,37+s*10,6+rand()*5)
for(let x of [400,534,728])box(stone,x,.61,37,7,.87,22)
for(let s of S){
let x=374*s
box(red,x,5,-693,25,10,57)
for(let i=-1;i<=1;i++){box(wine,x+s*12.5,2,-693+i*11,.45,4,5);orb(wine,x+s*12.5,4,-693+i*11,.25,2.5,2.5)}
box(red,x,13,-693,11,6,36);roof(x,16,-693,20,4,44);roof(x,19,-693,17,6,39)
for(let j=0;j<16;j++)pole(red,x+s*7.2,13,-711+j*2.4,.27,6)}
// Glazed screen and theater
box('#116579',295,3,-1073,30,5.5,.86);box(stone,295,.47,-1073,31,.86,1.3)
roof(295,5.66,-1073,31,.83,2)

for(let i=-4;i<=4;i++){
let c=[gold,'#f2e8c9','#53bba0','#d5904e'][Math.abs(i)%4],x=295+i*3.24
for(let j=0;j<74;j++){let t=j/73,r=.23-t*.11
let a=x+1.04*Math.sin(9*t),b=4.37-t*2.96
orb(c,a,b,-1073.53,r,r,.17)
if(j%3===0)orb(gold,a-.18,b+.09,-1073.6,.09,.09,.09)}
orb(c,x-.17,4.49,-1073.57,.43,.33,.22);orb(c,x-.55,4.35,-1073.56,.27,.15,.18)
orb('#212124',x-.34,4.56,-1073.79,.058,.058,.035)
for(let a of S)box(gold,x+.07+a*.12,4.9,-1073.62,.064,.5,.063,0,0,a*.44)}

for(let j=0;j<3;j++){box(red,336,3+5*j,-1315,17-j*2,5,14-j);roof(336,5.4+j*5,-1315,22-j*2,4,18-j)}
pole(stone,274,.68,-1454,1.26,1.31);pole('#333232',274,1.36,-1454,.79,.05)
// Jingshan and Beihai
box(grass,0,.06,-2092,442,.1,198);yard(3,-2116,152,126)
yard(-300,-1752,76,187)
poly(extra.water,'#4c969e',.27);poly(extra.isle,grass,.39)
orb('#74944d',-643,-7,-1901,108,42,122)
for(let i=0;i<700;i++){
let t=rand()*2*pi,u=Math.sqrt(rand()),x=-643+102*Math.sin(t)*u,z=-1901+115*Math.cos(t)*u
if(Math.abs(x+635)<26&&z> -1952)continue
part(leaf,i%2?'#4a7a3b':'#729641',x,Math.max(2,42*Math.sqrt(1-u*u)-6),z,5,7,5)}
for(let [x,z,y,w] of [[-655,-1764,1,26],[-649,-1804,21,29],[-644,-1845,31,28],[-634,-1881,35,18]]){
box(stone,x,y/2,z,w+7,y,25);hall(x,z,w,14,y,5,false)}
let bx=-630,bz=-1922
terrace(bx,bz,29,29,33,3)
for(let [y,r,h,c] of [[37,11,2,ivory],[39,10,2,stone],[41,9,2,ivory],[55,5,1,gold],[69,4.3,.8,gold],[70,3,.9,gold]])pole(c,bx,y,bz,r,h)
orb('#fffdf5',bx,47.8,bz,9.5,9.6,9.5)
for(let i=0;i<13;i++){pole(ivory,bx,55.8+i,bz,4.8-i*.24,1.1);pole('#c6a976',bx,56.15+i,bz,4.85-i*.24,.18)}
orb(gold,bx,71.5,bz,.95,2,.95)
link(stone,-656,-1648,-657,-1747,.82,1.26,10)
for(let s of S)for(let j=0;j<27;j++)pole(ivory,-656+5*s,2,-1648-j*3.8,.23,1.22)
pole('#98877a',-657,3,-1609,42,6);pole(stone,-657,6.18,-1609,42.5,.5);hall(-656,-1599,26,15,6.42,6)
for(let j=-2;j<=2;j++){let x=-888+j*21,z=-2378-3*j*j
pole(stone,x,1,z,9,1.7)
for(let i=0;i<8;i++)pole(red,x+5*Math.cos(i*pi/4),5,z+5*Math.sin(i*pi/4),.35,6.4)
roof(x,8,z,15,5,15,true,true);if(!j)roof(x,11,z,12,5,12,true,true)
if(j<2)link(stone,x,z,x+21,-2378-3*(j+1)**2,1.18,1,4)}
yard(-987,-2411,69,70);yard(-892,-2475,75,68);yard(-596,-2672,120,99);box(river,-596,.31,-2651,52,.1,23)

function within(x,z,polygon){let yes=false
for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
let [a,b]=polygon[i],[c,d]=polygon[j]
if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)yes=!yes}
return yes}
box(grass,-705,.029,-2146,709,.104,1104)
for(let i=0;i<4350;i++){
let x=-1044+rand()*675,z=-2689+rand()*1095
if(within(x,z,extra.water)||Math.hypot(x+657,z+1609)<56||Math.abs(x+660)<14&&z> -1775||x> -440&&z> -1590)continue
if([[-987,-2411,48],[-892,-2475,53],[-596,-2672,80],[-888,-2378,50]].some(([a,b,r])=>Math.hypot(a-x,b-z)<r))continue
tree(x,z,6+rand()*8)}
for(let i=0;i<extra.water.length-1;i++)link('#bdb29b',...extra.water[i],...extra.water[i+1],.36,.21,3.7)
for(let j=0;j<7;j++)for(let a of S)tree(a*(88+j*11),-2090,10)

// Street frontages around Qianmen
function storefront(x,z,w,h,name='',rot=0){
const X=Math.cos(rot),Z=-Math.sin(rot)
function b(c,a,y,v,l,t,d){box(c,x+a*X-v*Z,y,z+a*Z+v*X,l,t,d,0,rot)}
b('#9b8571',0,h/2,0,w,h,13)
for(let s of S){
b('#454849',0,h+.97,3.5*s,w+.9,.53,7.6)
for(let i=-2;i<=2;i++){b('#543323',i*w/5,2.6,6.54*s,w*.184,4.9,.19)
b('#759297',i*w/5,3,6.68*s,w*.137,2.96,.15);b(wine,i*w/5,3,6.79*s,.1,3,.11)}
b(red,0,5.36,s*6.84,w,.32,.56)
if(name)plaque(name,x-Z*6.96*s,6.45,z+X*6.96*s,w*.7,1.84,'#292321',rot+(s===1?0:pi))
for(let i of S){orb('#dc251d',x+i*w*.37*X-Z*7.3*s,4.24,z+i*w*.37*Z+X*7.3*s,.51,.66,.51)}}
b('#393e41',0,h+1.37,0,w+.95,.37,1)}
box(pave,0,.17,1422,34,.19,551);box(pave,0,.19,1412,682,.18,24)
for(let s of S){
for(let j=0;j<30;j++){let z=1199+j*16;if(Math.abs(z-1413)>28)storefront(s*23,z,15.8,8+rand()*6,'',pi/2)}
for(let i=0;i<19;i++)for(let a of S){let x=s*(41+i*15);if(s<0&&i>=3&&i<=9)continue;storefront(x,1412+a*18,14.8,8+rand()*4)}
for(let i=0;i<22;i++)tree(s*13,1204+i*22,6)}
for(let [x,z,n] of [[-98,1397,'瑞蚨祥'],[-118,1430,'三庆园'],[-157,1433,'同仁堂'],[-379,992,'老舍茶馆']])storefront(x,z,22,11,n)
for(let i=-2;i<=2;i++){
let x=i*7,h=14-2*Math.abs(i)
box(beam,x,h-2,1186,7,2,1.4);roof(x,h-1,1186,9,2.8,4,true)
for(let s of S){pole(red,x+3.5*s,h/2,1186,.37,h);pole(stone,x+3.5*s,.88,1186,.7,1.67)}}
plaque('正阳桥',0,12,1186.74,5,1.57,'#175473')
for(let i=0;i<5;i++)for(let j=0;j<3;j++)mansion(-82-41*i,1141+j*45,34,33,9+rand()*11,'#a78972',j%2)
mansion(211,995,55,33,13,'#cc994f',1);mansion(195,985,12,12,23,'#bc8344')
for(let s of S){orb(ivory,195,20,985+6.2*s,2.25,2.25,.24);box('#262626',195,20.7,985+6.5*s,.22,1.69,.13);box('#262626',195.52,20,985+6.5*s,1.29,.22,.13)}
part(new T.ConeGeometry(9,8,4),'#49756d',195,27,985,1,1,1,0,.785)
mansion(297,1011,94,64,23,'#a39982',1);mansion(-246,728,29,22,14,'#c69f78',1)
// Eastern and western landmarks
for(let [x,z,w,d,h,c,k] of [[742,-1748,110,36,19,'#ad4a39',0],[1054,-1792,136,66,23,'#e9c88c',2],[1102,7,126,44,35,'#e6c693',1],[602,767,36,28,16,'#ceb397',1],[812,694,29,45,18,'#dad3c2',1],[1306,-1373,110,41,19,'#b78569',1]])mansion(x,z,w,d,h,c,k)
yard(633,-497,92,112)
box(road,1199,.12,-655,24,.13,1504);box(road,829,.12,735,1140,.14,15)
for(let s of S)for(let j=0;j<100;j++){tree(1199+s*16,83-j*14);tree(292+j*11,735+s*11,7)}
for(let i=0;i<93;i++){let z=-645-i*13;box(grass,838,.11,z,42,.08,13)
for(let s of S)tree(838+s*(6+rand()*11),z,9+rand()*6)}
function church(x,z,a,gothic){
let c=gothic?'#947965':'#baa385',X=Math.cos(a),Z=-Math.sin(a)
function pt(u,v){return [x+u*X-v*Z,z+u*Z+v*X]}
function b(col,u,y,v,w,h,d){let [p,q]=pt(u,v);box(col,p,y,q,w,h,d,0,a)}
b(c,0,8,0,26,16,56);b('#5c6367',0,16,0,27,1,55)
for(let j of [-1,0,1]){
let [u,v]=pt(j*10,24),h=j?26:22
b(c,j*10,h/2,24,8,h,9)
for(let y of [8,15,h-1])b(stone,j*10,y,24,8.6,.7,9.6)
if(gothic)part(new T.ConeGeometry(5.65,14,8),'#44616a',u,h+7,v,1,1,1)
else orb('#55706e',u,h,v,4.18,5.8,4.18)
let t=h+(gothic?14:6);pole(gold,u,t+.9,v,.16,3.4);b(gold,j*10,t+1.3,24,2.4,.25,.25)
for(let k of [4,12,19]){b('#3a414b',j*10,k,28.58,3.2,5,.41);let [p,q]=pt(j*10,28.58);orb('#3a414b',p,k+2.42,q,1.6,1.64,.23,0,a)}}
for(let s of S)for(let j=0;j<8;j++){b('#364856',s*13,8,j*5.5-23,.27,8,2.8);b(stone,s*13,7,j*5.5-25,1.4,14,.48)}}
church(1293,-907,-pi/2,false);church(1222,683,0,true);church(-1529,-1899,0,true)

for(let [x,z,w,d] of [[-108,-1227,33,15],[-222,-1154,38,22],[-289,-1181,25,14],[-95,-1384,24,12],[-94,-1333,24,12]]){
for(let i of S)tree(x+i*(w*.44),z+d/2+7,5.5)}
for(let [x,z] of [[-220,-764],[186,-764]]){terrace(x,z-21,33,19,.1,1.5);hall(x,z-21,28,12,1.6,5,false)}
// Smaller street blocks, streetlights and tram tracks
for(let i=-1;i<=1;i+=2){
for(let a of S)box('#686969',i*3+a*.76,.296,1430,.11,.042,482)
for(let j=0;j<17;j++){let z=1200+28*j
pole('#4d3f35',i*9,3.3,z,.1,6.2);orb(ivory,i*9,6.46,z,.38,.55,.38)}
for(let j=0;j<24;j++){
let x=-338+j*28
if(Math.abs(x)<38)continue
box('#847564',x,3,1412+55*i,26,6,19);box('#484b4c',x,6.2,1412+55*i,26,.65,20)}
for(let x of [-243,-199,82,125,201])tree(x,1412+9*i,6)}
for(let j=0;j<4;j++){
let x=-62-j*17
if(j!==2)storefront(x,1397,15,10)
if(j<3)storefront(x,1431,15,9)}
for(let x of [-140,-159,-177])storefront(x,1397,16,10)
for(let x of [-138,-178])storefront(x,1431,15,9)
for(let j=0;j<4;j++){let x=49+j*6;pole(red,x,4,1412+9,.27,8);pole(stone,x,.71,1421,.47,1.4)}
for(let z of [1403,1421])pole(red,38,4,z,.38,8)
box(wine,38,7.45,1412,1.1,1.95,20);plaque('鲜鱼口',37.35,7.4,1412,9,1.75,'#302222',-pi/2)

const sky=new T.Mesh(new T.SphereGeometry(6800,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
varying vec3 v;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
void main(){vec3 d=normalize(v);float h=max(0.,d.y);vec2 p=d.xz/(h+.08)*2.;float f=0.,a=.53;for(int i=0;i<6;i++){f+=a*n(p);p=p*2.03+4.;a*=.5;}
vec3 c=mix(vec3(.8,.89,.94),vec3(.064,.29,.68),smoothstep(0.,.57,h));gl_FragColor=vec4(mix(c,vec3(1.),smoothstep(.49,.77,f)*smoothstep(.0,.08,h)*.92),1.);
#include <colorspace_fragment>
}`}))
scene.add(sky)

for(let [g,m,items] of batches.values()){let obj=new T.InstancedMesh(g,m,items.length);items.forEach(([a,c],i)=>{obj.setMatrixAt(i,a);obj.setColorAt(i,c)});obj.receiveShadow=obj.castShadow=true;scene.add(obj)}
const views=[
['全域总览',[530,2420,2790],[0,0,-15]],
['天安门',[-61,12,96],[0,14,6]],
['故宫',[301,733,21],[0,0,-1035]],
['天安门广场',[259,606,1119],[0,0,393]],
['人民大会堂',[15,95,548],[-336,13,421]],
['中国国家博物馆',[1,94,567],[328,12,418]],
['毛主席纪念堂',[-74,49,551],[0,14,694]],
['人民英雄纪念碑',[50,31,366],[0,16,462]],
['正阳门',[99,62,778],[0,16,907]],
['太和殿',[-62,33,-851],[0,19,-950]],
['午门',[29,54,-353],[0,15,-550]],
['神武门',[-70,59,-1681],[0,12,-1508]],
['端门',[58,31,-54],[0,15,-183]],
['正北俯视',[0,3650,-225],[0,0,-480]]]
const $=s=>document.querySelector(s),nav=$('nav'),aside=$('aside'),tags=$('#tags'),tools=$('#tools')
// Keep browser pinch zoom off the fixed UI. Ordinary scrolling still works in panels.
document.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey)e.preventDefault()
},{capture:true,passive:false})
// Labels belong to the map, even though they sit above the canvas.
tags.addEventListener('wheel',e=>{
  e.preventDefault()
  r.domElement.dispatchEvent(new WheelEvent('wheel',e))
},{passive:false})
// Desktop Safari reports trackpad pinches as gesture events.
let pinchScale=null
document.addEventListener('gesturestart',e=>{
  e.preventDefault()
  pinchScale=e.target===r.domElement||tags.contains(e.target)?e.scale:null
},{passive:false})
document.addEventListener('gesturechange',e=>{
  e.preventDefault()
  if(pinchScale===null||navigator.maxTouchPoints>0||e.scale<=0)return
  const deltaY=100*Math.log(pinchScale/e.scale)
  pinchScale=e.scale
  r.domElement.dispatchEvent(new WheelEvent('wheel',{deltaY,clientX:e.clientX,clientY:e.clientY}))
},{passive:false})
function btn(parent,name,fn,path='',icon=false){
let el=document.createElement('button');el.title=name;el.setAttribute('aria-label',name);el.innerHTML=(path?'<svg viewBox="0 0 24 24"><path d="'+path+'"/></svg>':'')+(icon?'':'<span>'+name+'</span>');el.onclick=()=>fn(el);parent.append(el);return el}
let move,index=0,show=true,zoom=0
function shadow(q,dist){
let a=Math.min(1830,Math.max(90,dist*.83))
light.target.position.copy(q);light.position.copy(q).add(new V(-1400,2250,1250))
Object.assign(light.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:2,far:5400});light.shadow.camera.updateProjectionMatrix()
light.shadow.normalBias=Math.max(.025,a/3900);r.shadowMap.needsUpdate=true}
function fly(p,q,instant=false){
let v=p.clone().sub(q),a=cam.position.clone().sub(ctl.target)
move={a:new T.Spherical().setFromVector3(a),b:new T.Spherical().setFromVector3(v),q,start:performance.now(),at:ctl.target.clone(),instant}
shadow(q,v.length());dirty=true}
function go(i,instant=false){index=i;interior.offer(i);updateSpot(i);let [,A,B]=views[i],q=new V(...B),p=new V(...A)
if(i===13)p.set(0.00038,5220,-479.99)
if(cam.aspect<1.15){
let factor=Math.min(2.4,1.12/cam.aspect)
if(i===0||i===2||i===3){p.x*=.065;p.y*=i===0?Math.max(1.32,.72/cam.aspect):1.46}
else if(i>=16&&['同仁堂','三庆园','瑞蚨祥','故宫九龙壁','珍妃井','大栅栏','鲜鱼口'].includes(views[i][0]))p.y+=2;else if(i!==13)p.sub(q).multiplyScalar(factor).add(q)}
fly(p,q,instant)
Array.from(nav.children).forEach((e,j)=>e.classList.toggle('on',i===j))
aside.children[0].classList.toggle('on',i===13)}
views.splice(14,0,["国家大剧院",[-479,121,669],[-674,15,419]],["景山公园",[119,159,-1485],[0,20,-1825]])
const more=sites.flat(),featured=new Set()
const catalogue=groups.map((g,j)=>({g,ids:original.flatMap((v,i)=>v===j&&i&&i!==13?[i]:[])}))
let k=16
for(let [j,area] of sites.entries())for(let [name,x,z,d,h,description,a=.35] of area){
if(['太庙 · 劳动人民文化宫','中山公园 · 社稷坛','北海公园','前门大街','东交民巷','王府井大街','西什库教堂 · 北堂','中国美术馆','琼华岛 · 白塔','大栅栏'].includes(name))featured.add(k)
if(name==='故宫九龙壁')a=3.04
if(name==='珍妃井')d=7
if(name==='国旗杆'||name==='广场国旗杆')d=49
if(name==='前门大街')d=232
if(name==='大栅栏'||name==='鲜鱼口')d=135
if(name==='瑞蚨祥'||name==='同仁堂'||name==='三庆园')d=20
if(name==='前门五牌楼')d=50
if(name==='琼华岛 · 白塔')d=158
if(name==='大栅栏'||name==='鲜鱼口'){a=name==='大栅栏'?1.59:-1.51;d=92}
let lift=name==='珍妃井'?1.55:name==='大栅栏'||name==='鲜鱼口'?.046:name==='故宫九龙壁'||name==='前门五牌楼'||name==='前门大街'?.22:d<65?.47:.63
views.push([name,[x+Math.sin(a)*d,h+d*lift,z+Math.cos(a)*d],[x,h,z]])
catalogue[j].ids.push(k++)}
const flat=catalogue.flatMap(v=>v.ids),drawer=$('#directory'),filter=$('#searchPlace'),list=$('#results'),spot=$('#spot')
let category=-1
function updateSpot(i){
spot.hidden=true
if(i>=16){$('#spotTitle').textContent=views[i][0];$('#spotBody').textContent=more[i-16][5];$('#spotArea').textContent=catalogue.find(v=>v.ids.includes(i)).g}
document.querySelectorAll('#results button').forEach(b=>b.classList.toggle('on',Number(b.dataset.place)===i))}
function jump(i){
drawer.hidden=true;$('#note').hidden=true
visit(i,false)
}
function fill(){
list.replaceChildren();let q=filter.value.trim().toLowerCase(),count=0
catalogue.forEach(({g,ids},j)=>{
if(category!==-1&&category!==j)return
let matches=ids.filter(i=>(views[i][0]+g+({2:'紫禁城',4:'大会堂',5:'国博',8:'前门',14:'大剧院'}[i]||'')+(views[i][0].includes('北京大学')?'北大红楼':'')).toLowerCase().includes(q))
if(!matches.length)return
let title=document.createElement('h4');title.textContent=g+'  ·  '+matches.length;list.append(title)
for(let i of matches){

let line=document.createElement('div');line.className='placeRow';list.append(line)
let b=btn(line,views[i][0],()=>jump(i),'M3 15v-4a9 9 0 0 1 18 0v4M3 13h4v8H5a2 2 0 0 1-2-2zM21 13h-4v8h2a2 2 0 0 0 2-2z')
b.dataset.place=i;b.classList.toggle('on',i===index);b.title='听讲解 · '+views[i][0]
let button=btn(line,outdoor(i)?'结构':'室内',()=>{drawer.hidden=true;interior.open(i)})
button.title='查看模型 · '+views[i][0];button.setAttribute('aria-label',button.title);button.dataset.model=i
count++}
})
if(!count)list.textContent='没有匹配的景点，试试其他名称。'
list.scrollTop=0
$('#count').textContent=count+' 处'}
function choose(i){category=i;Array.from($('#regions').children).forEach((b,j)=>b.classList.toggle('on',j===i+1));fill()}
;['全部',...groups].forEach((g,j)=>btn($('#regions'),g,()=>{filter.value='';choose(j-1)}))
filter.oninput=()=>choose(-1)
filter.onkeydown=e=>{if(e.key==='Enter')list.querySelector('button')?.click()}
$('#browse').textContent='景点目录 · '+flat.length
$('#browse').onclick=()=>{drawer.hidden=!drawer.hidden;if(!drawer.hidden){$('#note').hidden=true;updateSpot(index)}}
$('#hideDir').onclick=()=>drawer.hidden=true
$('#hideSpot').onclick=()=>spot.hidden=true
$('#lastSpot').onclick=()=>jump(flat[(flat.indexOf(index)+flat.length-1)%flat.length])
$('#nextSpot').onclick=()=>jump(flat[(flat.indexOf(index)+1)%flat.length])
document.addEventListener('keydown',e=>{if(e.key==='Escape')drawer.hidden=true})
choose(-1)

views.slice(0,9).forEach(([n],i)=>btn(nav,n,()=>visit(i),i===0?'M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5':''))
btn(aside,'正北俯视',()=>visit(13),'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16')
btn(aside,'地标',b=>{show=!show;tags.hidden=!show;b.classList.toggle('on',show);dirty=true},'M12 22S4 14 4 9a8 8 0 0 1 16 0q0 5-8 13M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0').className='on'
btn(aside,'说明',()=>{if(!$('#guide').hidden)$('#dismiss').click();$('#note').hidden=!$('#note').hidden},'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 11v6M12 7v.3',true)
btn(aside,'全屏',()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6',true)
let north=btn(tools,'朝北',()=>{let s=new T.Spherical().setFromVector3(cam.position.clone().sub(ctl.target));s.theta=.038;fly(new V().setFromSpherical(s).add(ctl.target),ctl.target.clone())},'M12 1L4 22l8-5 8 5zM12 1v16',true);north.id='north';north.prepend('北')
for(let [t,k] of [['+',.65],['−',1.5]])btn(tools,t,()=>fly(cam.position.clone().sub(ctl.target).multiplyScalar(k).add(ctl.target),ctl.target.clone()))
let pins=[[1,0,36,0],[2,0,40,-1030],[4,-350,45,419],[5,350,35,419],[6,0,35,694],[7,0,38,462],[3,0,1,252],[8,0,40,907],[10,0,36,-563],[11,0,37,-1508],[9,0,40,-950],[14,-674,49,419],[15,0,60,-1825],[12,0,36,-183],...more.map(([n,x,z,d,h],k)=>[k+16,x,h+4,z])].map(([i,x,y,z])=>[btn(tags,views[i][0],()=>jump(i)),new V(x,y,z),i])
function labels(){
let rects=[],w=innerWidth,h=innerHeight,dist=cam.position.distanceTo(ctl.target)
for(let [el,p,i] of pins){
el.style.display='none'
if(i>=16&&(index===i||dist>1300&&!featured.has(i)||dist<225||Math.abs(p.z-ctl.target.z)>dist*1.3))continue
if((i===14||i===15)&&dist>3200||dist<200||i===2&&dist<1600||i===9&&dist>1600||i===12&&dist>1700)continue
let v=p.clone().project(cam),x=w*(1+v.x)/2,y=h*(1-v.y)/2-23,l=views[i][0].length*(w<820?5.6:6.6)+11
if(Math.abs(v.z)>1||x<l||x>w-l||y<(x<260||x>w-340?127:44)||y>h-99||rects.some(([u,t,k])=>Math.abs(u-x)<k+l+6&&Math.abs(t-y)<42))continue
rects.push([x,y,l]);el.style.display='flex';el.style.left=x+'px';el.style.top=y+'px';el.classList.toggle('on',index===i)
}}
ctl.addEventListener('start',()=>move=null)
ctl.addEventListener('change',()=>dirty=true)
ctl.addEventListener('end',()=>{shadow(ctl.target,cam.position.distanceTo(ctl.target));dirty=true})
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setPixelRatio(Math.min(devicePixelRatio,1.6));r.setSize(innerWidth,innerHeight);go(index,true)}
import {interiors} from "./room.js"
const interior=interiors({r,ctl,paint,grid,beam,tex,$,getIndex:()=>index,listen:(...args)=>visit(...args),refresh:()=>{dirty=true;r.shadowMap.needsUpdate=true}})
window.onresize=resize;ctl.maxDistance=5400;resize()
function draw(now){
requestAnimationFrame(draw)
if(interior.draw())return
if(move){let {a,b,q,start,at,instant}=move,t=instant?1:T.MathUtils.smoothstep(now-start,0,1100)
let theta=a.theta+Math.atan2(Math.sin(b.theta-a.theta),Math.cos(b.theta-a.theta))*t
ctl.target.lerpVectors(at,q,t)
cam.position.setFromSphericalCoords(a.radius*(1-t)+b.radius*t,a.phi*(1-t)+b.phi*t,theta).add(ctl.target)
dirty=true;if(t===1)move=null}
ctl.target.y=Math.max(0,ctl.target.y);ctl.update()
if(!dirty)return
let dist=cam.position.distanceTo(ctl.target)
cam.near=Math.max(.32,dist*.004);cam.updateProjectionMatrix()
scene.fog.density=.48/(dist+850)
sky.position.copy(cam.position);r.render(scene,cam);dirty=false
north.querySelector('svg').style.transform='rotate('+(ctl.getAzimuthalAngle()-.038)+'rad)'
if(show)labels()}
requestAnimationFrame(draw)
import {addTour} from './tour.js'
const visit=addTour({$,go,btn,aside})
