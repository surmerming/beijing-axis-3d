// @ts-nocheck -- 室内模型几何构造代码，保留原有密集写法，仅做模块化迁移
import * as T from 'three'
import stations from '../../guide.json'
const P=Math.PI,S=[-1,1]
const details={
2:['court','宫城格局','外朝三殿','内廷宫院','从午门向北，三大殿依次升起。后方的小院表示内廷，模型压缩了院落之间的距离。'],
3:['square','广场布局','国旗台','纪念碑','沿广场中轴依次布置国旗杆、纪念碑和纪念堂。模型缩短了地标之间的间距。'],
7:['monument','碑体构成','碑座','碑身','从下往上观察台阶、两层基座、碑身与顶部的衔接。'],
8:['gate','城楼上层','立柱','梁架','以城楼上层的木柱、开间和梁架为观察重点。'],
10:['gate','午门楼殿','门扇','梁架','在楼殿内观察中轴开间，远侧窗格与左右柱列围合成厅堂。'],
11:['gate','北门楼殿','槛窗','梁架','木柱在窗前排成一列，柱头上方是交错的承重构件。'],
12:['gate','端门楼殿','朱门','彩梁','从正中的通道望向朱门，比较檐柱和梁架的排列。'],
15:['garden','山亭与步道','山亭','林间步道','由林间石阶拾级而上，观察山体与亭台的高差。'],
16:['ritual','享殿','楠木柱列','木构屋架','享殿以高大的楠木柱支承屋架。这里缩减柱数，展示柱、梁和明间的关系。'],
17:['altar','社稷坛','五色土','三层台基','东青、南红、西白、北黑、中黄。俯视可看清坛面分区和外围矮墙。'],
18:['exhibit','拜殿展室','展板','梁枋','在传统殿堂中布置展板，示意中山堂作为展览空间的使用方式。'],
19:['theatre','音乐厅','演奏台','观众席','从中央通道望向演奏台，木质墙面和座席围合舞台。'],
20:['bridge','外金水桥','桥拱','石栏','观察桥面、拱券、栏杆与水面的相对位置。模型取中央桥的一跨。'],
21:['pillar','华表','云板','柱首','沿柱身向上看，横向伸展的云板和柱首承盘依次出现。'],
22:['flag','国旗台','升旗台','石栏','由台阶登上基座，旗杆位于平台中央。'],
23:['street','长安街','行道树','街道断面','以行车道、分隔线和人行道的横向关系示意长安街。'],
24:['water','滨河步道','石桥','驳岸','沿水面看桥、驳岸和树荫下的步道。'],
25:['bridge','内金水桥','拱券','望柱','桥面两侧是栏板和望柱，剖视可见石拱跨越河道。'],
26:['gate','门殿','门扇','斗拱','从门殿内部观察立柱之间的通行空间与上层构架。'],
27:['throne','中和殿','宝座','攒尖顶','方形殿堂以中央宝座为中心，梁架向屋顶中心收拢。'],
28:['exam','殿试场景','考案','殿内柱网','清代曾在此举行殿试。成排书案是对使用场景的示意。'],
29:['gate','乾清门','门扇','梁架','从中央通道比较内廷入口两侧的朱柱和门扇。'],
30:['throne','乾清宫正殿','宝座','屏风','看宝座后方的屏风和上方的“正大光明”匾。'],
31:['clock','交泰殿','大自鸣钟','铜壶滴漏','向北看，西侧的大自鸣钟在左，东侧的铜壶滴漏在右。'],
32:['bed','坤宁宫','东暖阁','西侧炕灶','东侧为暖阁，西侧用炕台、锅灶示意祭祀空间。'],
33:['garden','御花园','凉亭','假山','石径绕过假山和树丛，连接开敞的亭阁。'],
34:['study','西暖阁书房','书案','书架','以三希堂的书房功能为线索，展示案几、书架与隔扇。'],
35:['ritual','慈宁宫正殿','礼仪陈设','梁架','以中轴上的礼仪陈设为中心，两侧留出宽阔的空间。'],
36:['bed','寿康宫寝室','围屏卧榻','起居陈设','从明间进入两侧的起居空间，注意屏风如何分隔视线。'],
37:['bed','储秀宫内室','床帐','梳妆台','以床帐和梳妆台表现内廷起居空间。'],
38:['study','翊坤宫内室','桌案','多宝格','两侧木格陈设与中央起居区形成不同的空间层次。'],
39:['gallery','武英殿展厅','陶瓷展柜','殿内梁枋','在殿宇内布置陶瓷展柜。展品均为示意造型。'],
40:['exhibit','文华殿展厅','书画展板','殿内梁枋','画轴布置在展板之间，保留殿内的中央参观通道。'],
41:['clocks','钟表陈列','座钟','钟表展台','以不同体量的座钟示意陈列方式，未复原馆藏原件。'],
42:['study','宁寿宫内殿','屏风与案几','博古架','看隔扇、屏风和木架如何组织内殿的空间。'],
43:['throne','皇极殿正殿','宝座台','屏风','围绕正中的台座和屏风布置两侧柱列。'],
44:['screen','琉璃照壁','九组纹饰','墙身层次','观察琉璃壁面、墙体、台座与瓦檐。切换剖视拆看不同层次。'],
45:['stage','三层戏楼','下层舞台','上层楼台','三层戏台沿垂直方向叠置，下层留出较宽的表演空间。'],
46:['well','井台','石井口','井筒','观察井栏与石质台面。地下部分为结构示意，深度不按实测。'],
47:['gate','东华门楼','城门开间','屋架','从楼内向外看，城门两侧由柱列分出次间。'],
48:['gate','西华门楼','城门开间','屋架','以西侧城门的楼殿为例，观察门窗和梁架的关系。'],
53:['water','筒子河岸','城墙','河道','西侧河面与高起的宫墙并行，岸边的石砌驳岸分隔水陆。'],
54:['pavilion','万春亭','环形坐凳','亭顶','从亭内绕看开放的柱间和层层收起的屋顶。'],
55:['ritual','寿皇殿','中轴供案','楠木梁架','用供案、柱列和天花表现礼仪殿堂的空间层次。'],
56:['water','北海湖岸','白塔远眺','湖畔步道','以湖水为前景，隔岸眺望琼华岛上的白塔。'],
57:['tower','白塔构成','塔身','塔刹','以塔座、覆钵形塔身、层叠塔刹展示外部构成。剖面仅说明形体。'],
58:['temple','寺院大殿','供案','梁架','沿中央通道看殿内的供案、灯具与柱列。'],
59:['temple','承光殿','殿内陈设','天花','在团城的殿宇内观察居中的供台与上方彩梁。'],
60:['pavilion','五龙亭','临水栏杆','亭顶','从临水亭内看长廊和邻亭的衔接。'],
61:['temple','小西天殿堂','供台','屋架','以殿内高起的供台、木柱与顶棚示意主体空间。'],
62:['temple','阐福寺殿堂','供案','梁架','两侧木柱划分出中间的礼仪空间。'],
63:['garden','静心斋园院','池心','曲廊','池畔亭廊沿水面展开，在不同角度看园林的围合。'],
64:['temple','大高玄殿','殿内供案','木构梁架','从中央通道看供案与木构殿堂的中轴关系。'],
65:['gate','箭楼楼层','窗列','木构楼板','沿内墙观察重复的窗洞与分层木构。'],
66:['arch','前门五牌楼','牌匾','柱梁','五组檐顶从中央向两侧降低。剖视可见立柱与横梁。'],
67:['street','前门大街','轨道','沿街门面','从路面看有轨电车轨道与步行街两侧的门面。'],
68:['street','大栅栏','老店门面','巷道','两侧连续的铺面与灯笼围成狭窄商业街巷。'],
69:['street','鲜鱼口','街口牌楼','店面','从牌楼进入街巷，沿街观察餐饮店铺的门面。'],
70:['court','北京坊院落','街坊立面','内院','从街面走向院落，观察建筑之间的通道。'],
71:['tea','茶馆','茶桌','小戏台','客席面向小戏台布置。可近看桌上茶具和舞台两侧的帷幕。'],
72:['rail','铁路主题展厅','机车模型','轨道','铁轨上布置一台蒸汽机车模型，示意铁路主题展览。'],
73:['city','规划展厅','城市沙盘','中轴线','俯看沙盘，比较沿中轴排列的建筑与两侧街区。'],
74:['apothecary','药铺','百子柜','柜台','细小的抽屉组成药柜，长柜台把配药区与顾客区分开。'],
75:['silk','绸布店','布卷','货架','成排布卷按颜色排列，长案用于展开布料。'],
76:['opera','戏园','戏台','茶座','从茶座看木构戏台和两侧楼座。'],
77:['street','步行街','商业立面','街道断面','大幅橱窗与沿街树木界定步行空间。'],
78:['church','东堂中厅','拱廊','唱诗席','沿中间通道向前看，连续的圆拱与两侧座椅形成纵深。'],
79:['lobby','酒店大堂','接待台','休息区','以接待台和两侧的会客座椅表现酒店公共空间。'],
80:['street','东交民巷','拱窗立面','街巷','树荫下的街道两侧是近代建筑的窗列和门廊。'],
81:['church','教堂中厅','尖拱','彩窗','仰望拱券与彩窗，观察中厅与两侧通道。'],
82:['museum','近代建筑展厅','展柜','柱廊','用主题展板与玻璃展柜示意参观空间。'],
83:['bank','银行营业厅','柜台','柱廊','柜台沿大厅横向展开，柱列在两侧形成通道。'],
84:['garden','遗址公园','城墙遗迹','林荫道','沿着低矮的墙体和树阵，观察狭长的公园空间。'],
85:['library','红楼阅览室','阅览桌','书柜','用木桌、台灯和书柜表现阅览室的历史场景。'],
86:['art','美术展厅','画作','展墙','独立展墙把展厅划分成几个观看区域，画面为原创装饰图案。'],
87:['temple','普度寺大殿','供台','屋架','在木构大厅中观察柱网与供台布局。'],
88:['theatre','剧场','镜框舞台','观众席','成排座椅朝向镜框式舞台，左右留出通行空间。'],
89:['church','北堂中厅','尖拱','玫瑰窗','重复的尖拱向上汇合，透过中厅可见圆形花窗。'],
90:['coin','钱币陈列室','方孔钱','展柜','近看圆形方孔钱的构造，展柜按组排列。']
}
for(let id=49;id<=52;id++)details[id]=['corner','角楼木构','角柱','交叉梁架','两向梁架在转角处交叠。为了看清构件，省略了部分檩条。']
export function kind(id){return details[id]?.[0]||'hall'}
const openKinds=['court','square','monument','garden','altar','bridge','pillar','flag','street','water','screen','well','tower','arch']
export const outdoor=id=>openKinds.includes(kind(id))
const sources={31:'https://www.dpm.org.cn/explore/building/236467.html',32:'https://www.dpm.org.cn/explore/building/236487.html',45:'https://www.dpm.org.cn/explore/building/236437.html',28:'https://www.dpm.org.cn/explore/building/236434.html',17:'https://www.beijing.gov.cn/ywdt/gzdt/202408/t20240811_3771325.html',18:'https://yllhj.beijing.gov.cn/ztxx/lhysh/st/202107/t20210713_2435540.shtml',34:'https://www.dpm.org.cn/classify_detail/180922.html'}
export const extraRooms=stations.filter(([id])=>details[id]).map(([id,name])=>{
let [k,n,a,b,t]=details[id]
let pose=outdoor(id)?[[6,8,16,0,2,0],[2,3,9,0,2,0],[-8,5,7,0,2,0]]:[[0,2.3,10,0,3,-4],[-2,2.1,1,0,1.9,-6],[4,3,4,0,8,-4]]
return [id,name+' · '+n,t,sources[id],a,b,...pose]})
const cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,24),ball=new T.SphereGeometry(1,16,10),ring=new T.TorusGeometry(1,.063,9,48),cone=new T.ConeGeometry(1,1,8),oct=new T.CylinderGeometry(1,1,1,8),rock=new T.IcosahedronGeometry(1,0)
const tile=new T.CylinderGeometry(.28,1,1,4),peak=new T.ConeGeometry(1,1,4)
export function populate(id,env){
const {box,pole,orb,put,light,sign,shadow,paint,beam,grid,layer,glow,lit}=env
let k=kind(id),site=extraRooms.find(a=>a[0]===id),n=details[id][1],W=14,D=13,H=10
const R='#952b21',G='#e8af4f',B='#8c592e',TQ='#1a645f',N='#183641',A='#f2e2c2',M='#572b20',stone='#c9bda7',C='#352729',yellow='#de9024'
function view(i,...v){site[6+i]=v}
function point(i,x,y,z,dx=2,dy=1.2,dz=5){view(i,x+dx,y+dy,z+dz,x,y,z)}
function desk(x,z,w=3,d=1,y=1,c=M){
box(c,x,y,z,w,.14,d);box(B,x,y-.15,z,w-.16,.18,d-.1)
for(let a of S)for(let b of S)box(c,x+a*(w/2-.16),y*.5,z+b*(d/2-.12),.12,y,.12)
shadow(x,z,w*1.5,d*2.4)}
function chair(x,z,y=0,c=B){box(c,x,y+.58,z,.85,.16,.78);box(c,x,y+1.01,z+.37,.86,.91,.12)
for(let a of S)for(let b of S)box(M,x+.32*a,y+.26,z+.3*b,.074,.55,.074)}
function vase(x,y,z,c='#7db9af',s=1){
orb(c,x,y+.41*s,z,.3*s,.42*s,.3*s);pole(c,x,y+.81*s,z,.118*s,.34*s)
for(let a of [.07,.52,.95])pole(a===.52?G:c,x,y+a*s,z,(a===.52?.302:.166)*s,.054*s)}
function clock(x,z,h){
box('#62351c',x,h/2,z,h*.38,h,1)
for(let a of [.08,.58,.96])box(G,x,h*a,z,h*.42,.08,1.08)
orb(A,x,h*.77,z+.54,h*.154,h*.154,.07)
for(let i=0;i<12;i++)orb(C,x+Math.sin(i*P/6)*h*.124,h*.77+Math.cos(i*P/6)*h*.124,z+.62,.035,.035,.025)
box(C,x,h*.82,z+.64,.052,h*.11,.04);box(C,x+.036*h,h*.789,z+.64,h*.104,.048,.04,0,0,.46)
pole(G,x,h*.38,z+.59,.038,h*.36);orb(G,x,h*.24,z+.61,.123*h,.123*h,.07)}
function railing(x,z,w,y=0,c=stone){
for(let j=0;j<=Math.round(w/1.6);j++){let u=x-w/2+w*j/Math.round(w/1.6);pole(c,u,y+.58,z,.085,1.16);orb(c,u,y+1.19,z,.119,.165,.119)}
for(let h of [.23,.6,1])box(c,x,y+h,z,w,.096,.11)}
function roof(x,y,z,w,d,h,c=yellow,pointed=false){
put(pointed?peak:tile,c,x,y+h/2,z,w*.707,h,d*.707,0,P/4)
box(M,x,y-.09,z,w,.22,d)
if(pointed)orb(G,x,y+h,z,.19,.43,.19);else box(G,x,y+h,z,w*.32,.17,.22)}
function stair(x,z,w,d,steps=3,h=.23){for(let j=0;j<steps;j++)box(j%2?A:stone,x,(j+.5)*h,z,w-j*.56,h,d-j*.56)}
function lantern(x,y,z){pole(G,x,y+.81,z,.028,1.23);orb('#e84123',x,y,z,.41,.5,.41);pole(G,x,y-.66,z,.064,.44)}
function pavilion(x,z,y,s=1){
box(stone,x,y+.15,z,6*s,.31,6*s)
for(let a of S)for(let b of S)pole(R,x+2.54*s*a,y+2*s,z+2.54*s*b,.17*s,4*s)
box(beam,x,y+3.77*s,z,5.33*s,.52*s,5.33*s)
layer(1);roof(x,y+4.1*s,z,7.9*s,7.9*s,2.88*s,id===60?TQ:yellow,true);layer(0)}
function plant(x,z,h=5,y=0){
pole('#684634',x,y+h*.33,z,.14,h*.65)
for(let j=0;j<4;j++)put(rock,['#306247','#5b833e','#79953f','#387049'][j],x+.7*Math.sin(j*2),y+h*(.68+j*.056),z+.7*Math.cos(j*2),h*.27,h*.31,h*.25,0,x+j)
shadow(x,z,h,h,y+.04)}
function pagoda(x,z,s){
pole(A,x,s*.62,z,3.1*s,1.24*s);orb('#fffaf0',x,s*3.16,z,2.75*s,2.95*s,2.75*s)
for(let j=0;j<13;j++)pole(j%2?A:'#eed49f',x,s*(5.8+.26*j),z,s*(1.43-.071*j),.265*s)
pole(G,x,9.3*s,z,1.12*s,.24*s);orb(G,x,9.81*s,z,.24*s,.68*s,.24*s)}
function treeLine(){for(let a of S)for(let j=0;j<7;j++)plant(12*a,j*3.9-11.5,4+(j%3))}
function facade(x,z,w,h,old=false){box(old?'#95563e':'#c4ae90',x,h/2,z,w,h,4)
for(let j=0;j<4;j++)for(let b=1;b<=2;b++)box('#476271',x+w*(j-1.5)/4,b*h/3,z+2,w*.16,h*.24,.1)
box(A,x,h-.42,z,w+.27,.22,4.2)}
function column(x,z,h,c=R){pole(c,x,h*.5,z,.275,h);pole(stone,x,.19,z,.42,.38);pole(G,x,h-.75,z,.29,.14)
for(let j=0;j<3;j++)box(j===1?G:TQ,x,h-.49+.19*j,z,.81+.32*j,.18,.81+.27*j)
shadow(x,z,2.85,2.85)}
const paving=grid(3,3,outdoor(id)?'#c6bba7':'#ad9476')
if(outdoor(id)||k==='pavilion'){
env.sky();W=18;D=18
box(paving,0,-.28,0,36,.56,36)
view(0,7,9,16,0,2,0)
if([7,21,22,44,46,57,66].includes(id)){for(let a of S){for(let i=0;i<6;i++)plant(-14+i*5.5,a*15,3.4+i%3);for(let i=0;i<5;i++)plant(a*15,-12+i*5,4)}}
if(k==='street'){
let modern=[23,77,80].includes(id),w=id===23?11:6.8
box(id===23?'#787974':'#d1c2a9',0,.04,0,2*w,.07,36)
for(let a of S){
for(let j=0;j<5;j++){
let z=j*7-14,x=a*(w+2.5),h=modern?9+(j%2)*3:6.2
box(modern?'#c1ac90':'#94715a',x,h/2,z,5,h,6.9)
for(let b=-2;b<=2;b++){
box('#324754',a*(w-.02),2.07,z+b*1.25,.17,2.95,1.12)
box(modern?stone:R,a*(w-.16),1.99,z+b*1.25+.54,.19,3.8,.1)
if(modern)box('#57707c',a*(w-.02),6.45,z+b*1.25,.18,2.55,.91)}
box(modern?A:M,x,4.24,z,6,.42,7)
if(!modern){roof(x,h,z,6,7,1.1,'#4a5052');for(let b of S)lantern(a*(w-.67),3.54,z+2.61*b)}
else plant(a*(w-2.7),z,5.1)}
if(id===67)for(let b of S)box('#474548',a*1.7+b*.55,.093,0,.099,.046,36)
if(id===23)for(let j=-4;j<5;j++)box(A,a*3,.095,j*4,.14,.04,2)
}
for(let a of S)for(let j=0;j<5;j++){
 let z=j*7-14
 let t=['绸缎庄','茶庄','戏园','点心铺','书局'][j]
 if(id===69)t=['面馆','饭庄','小吃','茶楼','糕点'][j]
 if(!modern){
 let panel=paint(448,128,(c,w,h)=>{c.fillStyle='#37231c';c.fillRect(0,0,w,h);c.strokeStyle='#eac47a';c.lineWidth=7;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#ffdb8c';c.font='bold 83px Songti SC,serif';c.textAlign='center';c.fillText(t,224,93)})
 box(panel,a*(w-.22),5.13,z,4.46,1.21,.11,0,-a*P/2)}
 if(id===80)for(let m=-2;m<=2;m++)orb('#476271',a*(w-.03),3.51,z+m*1.25,.19,.64,.56)
 if(id===77)box(j%2?'#b64029':'#184542',a*(w-.3),5,z,.36,1.14,6.99)
}
if(id===69){for(let a of S)pole(R,a*4.65,3.4,-7,.24,6.8);box(M,0,6.15,-7,10,1.4,.4);sign('鲜鱼口',0,6.15,-6.77,6,1.21,C)}
if(id===68||id===67)facade(0,-16,12,6,true)
view(0,0,2.8,14,0,3,-10);point(1,-w,3,0,7,.2,1);view(2,0,15,1,0,0,0)
}else if(k==='bridge'||k==='water'){
let river='#438e91'
box(river,0,.16,0,36,.25,17)
for(let s of S){box(stone,0,.58,s*12.77,36,1.17,8.54)
for(let j=0;j<6;j++)plant(j*5.7-14,s*14,5,1.2)}
if(k==='bridge'||id===24){
for(let j=-15;j<=15;j++){
let z=j*.57,y=1.58+2.3*(1-z*z/78),t=Math.atan(z*.059)
box(j%2?stone:'#afa89b',0,y-.31,z,6.2,.61,.61,t)
for(let s of S){if(!(j%3)){pole(A,s*2.91,y+.62,z,.116,1.26);orb(A,s*2.91,y+1.31,z,.146,.21,.146)}
for(let h of [.33,.78,1.13])box(A,2.91*s,y+h,z,.16,.146,.62,t)}
if(Math.abs(j)>11)box('#aaa398',0,(y-.6)/2,z,6,y-.6,.62)}
view(0,15,7,9,0,2,0);point(1,0,2.4,0,12,-.8,1);point(2,2.91,4,1,-2,1,4)
}else{
if(id===56)pagoda(0,-12,1.2)
else {box(R,0,5,-10,36,8.4,3);box(stone,0,9.3,-10,36,.36,3.3);pavilion(0,-10,9.5)}
point(1,0,6,-11,0,1,16);point(2,0,1,9,7,3,6)}
}else if(k==='garden'||k==='pavilion'){
treeLine()
if(id===60||id===63)box('#508f92',0,.14,0,35,.16,22)
if(id===15){for(let j=0;j<14;j++)box(stone,0,.13*j,11-j*.72,4,.26*j+.17,.77)}
if(id===84){for(let i=-6;i<=6;i++)box('#847768',-3,1.2+i*.04,i*2,2.7,2.4+i*.08,2.08)}
for(let s of S){if(id===60){pavilion(s*12,-1,.82,.86);box(stone,s*6,.7,-1,10,.55,2.7)}
else for(let i=0;i<7;i++)put(rock,'#868679',s*(7+Math.sin(i)),1.2,i-7,1.54,1.8+Math.cos(i),1.28,i,i,0)}
let y=id===15?3.6:id===60?.96:.26
if(id===15)box('#658447',0,1.74,-4,10,3.48,10)
pavilion(0,-4,y,1.44);railing(0,-7.6,7,y+.31,R)
if(id===60)box(stone,0,.54,3,4,1,14)
if(id===54||id===60)for(let s of S)box(M,s*3.61,y+1,-4,.57,.39,6.65)
if(id===63){box(stone,5,.48,3,3,.71,25);for(let j=-3;j<=3;j++){pole(R,6.3,2.33,j*3,.15,4);roof(5,4.37,j*3,4.4,3.4,1.4,'#424a49')}}
point(1,0,y+1,-5,0,1,6);point(2,0,y+5.89,-4,.5,-3,1)
if(id===84)point(1,-3,1,2,5,2,6)
if(id===33)point(2,7,1.8,-4,-4,1,5)
if(id===15||id===63)point(2,4,2,3,2,2,8)
if(id===60){orb('#679052',0,.05,-15,8,1.7,2.2);for(let j=-3;j<=3;j++)plant(j*2,-15,3.5)}
if(id===54||id===60)for(let j=-1;j<=1;j++)box(id===54?'#41575c':'#42684d',0,-.4,-16+j,36,.75,2)
if(k==='pavilion'){
 if(id===54){
 for(let j=-4;j<=4;j++){box(R,j*3.3,1,-15,3,2,4);roof(j*3.3,2,-15,3.6,4,1.35)}
 view(0,1.9,y+2.17,-.7,0,y+2.8,-10)
 }else{view(0,-1,y+2,-5,10,2.3,-1);point(1,0,1.89,-6.6,2,1.05,4)}
}
if(id===84)view(0,3,3,15,-2,1,-6)
}else if(k==='altar'){
treeLine();stair(0,0,14,14,3,.52)
for(let [x,z,c] of [[1,0,'#4d8068'],[-1,0,'#f6ecd8'],[0,1,'#ac4935'],[0,-1,'#372f29']]){
for(let i=0;i<35;i++){let a=2+i*.117;box(c,x*a,1.61,z*a,x?.125:a*2,.1,z?.125:a*2)}
for(let s of S)box(c,x*10+s*z*6,.85,z*10+s*x*6,x?.43:8,1.67,z?.43:8)}
box(yellow,0,1.61,0,4,.1,4);point(1,0,1.7,0,.1,14,2);point(2,0,1,5,7,1,6)
}else if(k==='tower'){
treeLine();pagoda(0,0,1.48);point(1,0,5,0,4,2,9);point(2,0,11.7,0,-4,1,6);view(0,6,8,17,0,7,0)
}else if(k==='well'){
facade(0,-9,23,5,true);stair(0,0,6,6,2)
for(let j=0;j<36;j++){let a=P*j/18;box('#99988d',1.35*Math.sin(a),.83,1.35*Math.cos(a),.238,1.64,.33,0,a)}
pole('#181e21',0,.5,0,1.25,.03);put(ring,stone,0,1.67,0,1.43,1.43,2,P/2)
view(0,3,4,5,0,1,0);point(1,0,1,0,1.1,2.4,1.8);point(2,0,1,0,.06,4,.01)
}else if(k==='screen'){
layer(1);roof(0,5.9,0,28,2,1.23);layer(0)
box(stone,0,.49,0,28,.98,2.25);box(R,0,3.39,0,27,4.9,.85)
box('#16667a',0,3.39,.6,26.73,4.72,.27)
for(let i=-4;i<=4;i++){
let c=[G,A,'#61b8a0','#eda74f'][Math.abs(i)%4]
for(let j=0;j<50;j++){let t=j/50;orb(c,i*2.9+Math.sin(t*10),4.94-3.18*t,.76,.22-t*.11,.2-t*.08,.16)}
orb(c,i*2.9-.21,4.96,.81,.45,.3,.21);orb(N,i*2.9-.32,5,.99,.06,.06,.055)}
view(0,0,4,17,0,3,0);point(1,0,3,.6,1,0,4);point(2,12,3,0,5,3,1)
}else if(k==='arch'){
for(let j=-2;j<=2;j++){let h=9-Math.abs(j)*1.4,x=j*4.72
for(let a of S)pole(R,x+2.36*a,h/2,0,.225,h)
box(beam,x,h-.74,0,4.8,1.25,.65);layer(1);roof(x,h,0,5.84,3,1.86);layer(0)}
sign('正阳桥',0,8.29,.4,4,1,N);point(1,0,8,0,0,0,5);point(2,-4.7,7,0,2,-4,5)
}else if(k==='court'){
for(let i=-1;i<=1;i++){
if(id===2){stair(0,i*10,12,8);box(R,0,2,i*10,i?9:5,3,5);roof(0,3.55,i*10,i?12:7,7,3,yellow,!i)}
for(let s of S){facade(s*12,i*9,8,id===2?3:6,true);if(id===2)roof(s*12,3,i*9,9,5,2)}}
if(id===70)facade(0,-13,16,7,true)
view(0,7,19,17,0,1,0);point(1,0,4,id===2?8:-12,-4,7,id===2?8:14);point(2,0,4,-9,4,7,7)
}else{
const flag=(x,z,h)=>{stair(x,z,4,4);pole(stone,x,h*.5,z,.084,h);box('#da1721',x+1.51,h-.99,z,3,1.96,.042);orb(G,x+.5,h-.54,z,.19,.2,.04)}
const monument=(s)=>{stair(0,0,7*s,7*s,5,.24*s);box('#a49a8f',0,2*s,0,4*s,2*s,3*s);box(stone,0,6*s,0,2.48*s,7*s,1.76*s);roof(0,9.5*s,0,3.3*s,2.2*s,.86*s,stone)}
if(k==='flag'||k==='monument'||k==='pillar')shadow(0,0,12,9,.046)
if(k==='flag'){flag(0,0,15);railing(0,-3,7);point(1,0,1,0,3,3,4);point(2,0,1,-3,3,2,2)}
if(k==='pillar'){stair(0,0,5,5);pole(A,0,5,0,.74,9)
for(let j=0;j<108;j++)orb(stone,.74*Math.sin(j*.2),1+j*.073,.74*Math.cos(j*.2),.156,.174,.156)
for(let a of S)for(let j=0;j<12;j++)orb(stone,a*.26*j,7+.012*j*j,0,.49,.81-j*.05,.29)
pole(stone,0,9.44,0,1.18,.35);orb(A,0,10.29,0,.49,.76,.49);point(1,0,7.4,0,1,1,6);point(2,0,9.8,0,2,1,4)}
if(k==='square'){flag(0,-11,6);monument(.45);facade(0,12,8,3);for(let s of S)facade(s*13,-6,7,5)
view(0,3,21,17,0,0,0);point(1,0,2,-11,3,3,6);point(2,0,2,0,4,3,5)}
else{if(k==='monument'){monument(1);point(1,0,1,0,5,2,6);point(2,0,6,0,3,1,7)}view(0,5,6.5,14,0,id===22?7.6:5,0)}
}
return [W,D,H]}
const classic=['gate','corner','throne','ritual','clock','bed','exam','study','temple','exhibit','clocks','gallery','stage'].includes(k)
const shop=['tea','opera','silk','apothecary'].includes(k)
const church=k==='church',stage=k==='theatre'||k==='stage'||k==='opera'
if(church){W=10;H=14;D=17}
if(k==='stage')H=15
if(k==='corner'||k==='clock'||id===27){W=10;D=10}
if(k==='ritual'&&id===16){W=21;H=12}
if(k==='gate'){D=id===10?13:10;W=({8:16,10:20,11:15,12:14,26:18,29:11,47:12,48:12,65:13})[id];H=id===10||id===8?12:9}
if(k==='bed'||k==='study'||shop){W=11;D=10;H=7}
if(k==='library'||shop)H=7
const wall=classic?'#823e2a':shop?'#9e6241':church?'#e1ceaa':id===86?'#efeadf':'#c5ad92'
const flooring=grid(W/4,D/4,shop||k==='library'?'#9f6740':classic?'#574f47':'#d1c0ac')
box(flooring,0,-.2,0,2*W,.4,2*D)
box(M,0,-.5,0,W*2+.2,.2,D*2+.2)
for(let i=0;i<4;i++){
layer(i?i+1:5)
let x=i===2?-W:i===3?W:0,z=i===0?-D:i===1?D:0,w=x?.31:2*W,d=x?2*D:.31
box(wall,x,H/2,z,w,H,d)
for(let y of [.3,H-.4,1.55])box(classic?B:M,x,y,z,w+.25,.14,d+.25)
if(x)for(let j=-2;j<=2;j++){
let u=x-Math.sign(x)*.24,v=j*D*.36
if(classic||shop||k==='library'){
box('#ffe4af',u,H*.5,v,.19,H*.54,3.41)
for(let f=-5;f<=5;f++){box(M,u-Math.sign(x)*.14,H*.5,v+.33*f,.11,H*.56,.061)
box(M,u-Math.sign(x)*.14,H*.5+f*H*.049,v,.105,.068,3.5)}}
else{box('#9fbdca',u,H*.5,v,.21,H*.56,3);for(let f=-2;f<=2;f++)box(A,u-Math.sign(x)*.15,H*.5,v+f*.67,.16,H*.59,.074)
for(let f of S)box(A,u-Math.sign(x)*.15,H*.5+f*1.24,v,.16,.13,3)}}
}
const wood=id===16?'#89502a':R
layer(1)
box(classic?N:shop?B:'#f5e5ce',0,H+.17,0,W*2,.31,D*2)
for(let j=-2;j<=2;j++){
let z=D*j*.383
box(classic?beam:shop?M:A,0,H-.53,z,W*2,classic?.87:.36,.42)
if(classic)box(G,0,H-1,z,W*2,.065,.47)
for(let a=-2;a<=2;a++){
let x=a*W*.38
if(classic){
box(beam,x,H-.26,z+.25,W*.36,.44,D*.34)
put(ring,G,x,H-.54,z+.65,.69,.69,.76,P/2)
}else if(!church)box(glow,x,H-.19,z+1,1.8,.12,.58)
}}
if(classic||shop)for(let s of S)for(let j of [-1,0,1]){
let x=s*W*.42
pole(G,x,H-1.27,j*6,.036,1.7);put(oct,glow,x,H-2.11,j*6,.46,.93,.46)
for(let a of S)put(oct,B,x,H-2.11+a*.48,j*6,.55,.094,.55)}
layer(0)
if(classic||shop){
for(let s of S)for(let j=-2;j<=2;j++){
let z=j*D*.383
column(s*W*.72,z,H-.93,wood)
if(!shop&&k!=='bed'&&k!=='study'&&k!=='stage'&&!(k==='exam'&&Math.abs(j)<2))column(s*W*.34,z,H-.93,wood)}
if(!['gate','corner','stage'].includes(k))sign(n,0,H-2.1,-D+.23,Math.min(8,n.length*1.36),1.36,N)
for(let j=-3;j<=3;j++)for(let h of [1.1,4.9]){
let x=j*W*.25
if(j===0&&h>3&&k==='stage')continue
box(M,x,h,-D+.28,W*.239,1.68,.16);box(wood,x,h,-D+.396,W*.223,1.48,.14)
}
}
view(0,0,2.37,D-1.37,0,3.21,-D*.45)
function throne(x,z){
stair(x,z,7.8,4.83,3)
for(let i=-2;i<=2;i++){
let h=4.57-Math.abs(i)*.48
box(B,x+i*1.17,h/2+.69,z-1,1.15,h,.28)
box('#915022',x+i*1.17,h/2+.69,z-.83,.97,h-.25,.16)
for(let j=0;j<5;j++)put(ring,G,x+i*1.17,h/2+.69+.46*(j-2),z-.71,.36,.26,.43)}
box(G,x,1.38,z+.21,2.27,.39,1.24);box(G,x,2.1,z-.29,2.3,1.67,.27)
box('#ac5327',x,2.25,z-.13,2,.98,.089)
for(let a of S){
box(G,x+a,1.88,z+.29,.19,.63,1.26);for(let b of S)pole(B,x+a,1,z+.32+b*.47,.085,.64)
vase(x+a*2.64,.69,z+.49,bronzeColor,1.75)}
for(let j=0;j<11;j++)orb(G,x-1+.2*j,3+.1*Math.cos(j),z-.22,.14,.17,.13)
shadow(x,z,11,7)}
const bronzeColor='#997038'
if(k==='gate'||k==='corner'){
let wallZ=-D+.57
if(id===8||id===65){
for(let j=0;j<3;j++){
 box(B,-4.7+j*4.7,1.38,2.42,3.36,2.74,.34)
 box(N,-4.7+j*4.7,1.62,2.65,3.16,1.86,.12)
 for(let t=-3;t<=3;t++)box(t%2?G:stone,-4.7+j*4.7+t*.39,1.51,2.74,.22,1.1+.47*Math.sin(t+j),.08)}
 view(0,2.8,3.3,8.81,0,2.41,-1)
}
if(id===12||id===10){for(let a of S)for(let j=-1;j<=1;j++)lantern(a*4,5.1,5*j)}
if(id===26||id===29){for(let a of S)for(let j=-1;j<=1;j++)box(B,a*W*.26,1.16,j*3,.11,2.29,.12)}

sign(stations.find(a=>a[0]===id)[1],0,H-1.96,wallZ+.54,5.34,1.21,N)
if([8,10,26,29].includes(id))for(let a of S)railing(a*W*.46,1.3,4.45,.02,M)
if(id===12||id===10||id===26)box('#963024',0,.025,0,W*.35,.04,D*1.96)
if(k==='corner'){
 for(let j=0;j<3;j++){layer(1);box(beam,0,H-1.45-j*.58,0,W*(1.75-j*.32),.46,.48,0,P*.25*(j+1));layer(0)}
 let a=id%2?-1:1
 view(1,4*a,2,3,0,3,-8)
}
if([11,47,48].includes(id)){
 for(let a of S)for(let i=0;i<4;i++){let x=(i+1.2)*W/6*a
 box(B,x,1.7,1.38,.084,3.4,.14);box(M,x,3.4,1.38,.65,.22,.22)}
}
if(id===65)for(let j=0;j<5;j++)box(M,W*.62,j*.52,-j*.59,2.28,.25,.83)

for(let j=-2;j<=2;j++){
let x=j*W*.35;box(M,x,3.35,wallZ,W*.348,6.66,.26)
if(id===65||k==='corner'){
for(let h of [2,5]){box('#a7d4e9',x,h,wallZ+.16,1.13,1.43,.17);box(A,x,h-.7,wallZ+.26,1.44,.12,.35)}
}else{
for(let s of S){let u=x+s*W*.079
box(R,u,3.21,wallZ+.14,W*.154,6.26,.19)
for(let a=-2;a<=2;a++)for(let b=0;b<9;b++)orb(G,u+a*W*.026,1+b*.57,wallZ+.28,.078,.078,.073)
put(ring,G,u,2.9,wallZ+.31,.246,.27,.51)}}
}
for(let s of S)box(beam,s*W*.34,H-1,0,.66,.77,D*2)
if(k==='corner')for(let s of S)box(TQ,0,H-1.62,0,.39,.55,W*2.43,0,s*P/4)
point(1,0,3,-D+1,1,0,6);point(2,W*.34,H-1,0,-2,-3.7,3.48)
if(k==='corner'){
 let x=id%2?2:-2
 view(0,x,2.8,id<51?8.2:5.5,0,id<51?5:6,-6)
 point(1,3.4,4,0,-3,0,5)
}
if(id===47||id===48)view(0,id===47?3:-3,2.7,8,0,3,-7)
}else if(k==='throne'||k==='clock'||k==='exam'){
throne(0,-D*.61)
light(0,5,-D*.53+2,39)
if(id===30)sign('正大光明',0,6.34,-D*.61-.44,4.42,1.12,N)
if(k==='exam')for(let j=-1;j<=2;j++)for(let a of [-3,-1,1,3]){
let x=a*2.67,z=j*3.53;desk(x,z,2.6,1.19);chair(x,z+.92);box(A,x,1.1,z,1.45,.024,.77)}
if(k==='clock'){
clock(-5.24,-3,4.41)
for(let j=0;j<4;j++){
let x=4.17+j*.66,y=1+j*.89
pole(B,x,y/2,-3,.11,y);pole(bronzeColor,x,y,-3,.474,.58);pole(G,x,y+.26,-3,.5,.06)}
point(1,-5.24,2.4,-3,.35,.11,4.6);point(2,5.18,2.26,-3,-.32,.1,4.69)
}else{
point(1,0,2.59,-D*.61,-1,1,6)
point(2,W*.34,6,0,-4,-2,6)
if(id===27){layer(1);for(let j=0;j<6;j++)put(oct,j%2?G:TQ,0,H-1.7-j*.15,0,3.44-j*.44,.21,3.44-j*.44)
layer(0);point(2,0,8.7,0,1,-5,1)}
if(id===30||id===43)point(2,0,4.15,-D*.61,2,.2,6)
if(id===28)point(1,-2.67,1,0,1,1.4,3.75)}
}else if(k==='ritual'||k==='temple'){
for(let j=-1;j<=1;j++){let x=j*5.1;desk(x,-6.1,4.6,1.81,1.21)
for(let s of S)vase(x+1.51*s,1.28,-6.1,j===0?G:'#668880',1.39)
pole(B,x,1.54,-5.9,.48,.46);pole(G,x,1.81,-5.9,.56,.074)
box(N,x,3.36,-8.11,3.56,5.32,.34)
for(let i=0;i<5;i++)put(ring,G,x,3.6,-7.92,.44+i*.19,.44+i*.19,.42)
if(k==='temple')orb(G,x,3.37,-7.49,.78,1.09,.72)}
if(id===16)for(let a of S)for(let j=0;j<4;j++){desk(a*6,j*2.64-2,3.5,1.33);vase(a*6,1.08,j*2.64-2,G)}
if(k==='temple'){
 for(let a of S)for(let j=0;j<3;j++){
 let x=a*(j+1)*1.56
 pole(id===61?G:'#bc8a35',x,.19,-.7,.52,.38)
 if(id===58||id===87)pole('#915037',x,.19,1.03,.5,.39)
 }
 if(id===62||id===64)for(let a of S)for(let j=-1;j<=1;j++)lantern(a*3.7,5.92,j*4)
 if(id===59||id===61)for(let a of S){pole(B,3.23*a,1.49,-3,.19,2.95);put(oct,glow,3.23*a,3.03,-3,.51,1,.51)}
}
if(id===35){for(let a of S){box('#446982',a*9.3,2.61,-6,2.16,5.22,.31);vase(a*9.3,.2,-4,A,2.51)}}
if(id===55||id===35)for(let a of S){desk(a*6,1,3,1);vase(a*6,1.1,1,id===55?R:TQ,1.36)}
if(id===16)for(let s of S)for(let j=-2;j<=2;j++)column(s*11.1,j*4,H-1,B)
box('#9d3224',0,.02,3,4.54,.03,15)
point(1,0,2,-6,1,.69,5);point(2,W*.34,H-1,1,-2,-3.9,4)
if(id===16)point(1,10,4,-6,-1,-2,14)
}else if(k==='study'||k==='bed'||k==='library'||k==='silk'||k==='apothecary'){
let silk=k==='silk',med=k==='apothecary',bed=k==='bed'
function shelves(x,z,w){
box(M,x,2.58,z,w,5.1,.74)
for(let j=0;j<6;j++){
let y=.54+j*.75
box(B,x,y,z+.38,w,.096,.56)
for(let i=0;i<9;i++){
let u=x+w*(i-4)/9
if(med){box('#985735',u,y+.39,z+.42,w/9-.063,.65,.16);orb(G,u,y+.34,z+.54,.068,.069,.06);box(A,u,y+.55,z+.52,.32,.135,.042)}
else if(silk){let c=['#45998c','#d8a354','#ba413c','#ece5ce','#5d79a0','#925481'][(j+i)%6]
put(cyl,c,u,y+.36,z+.52,.26,1.11,.26,P/2);orb(A,u,y+.36,z+1.09,.083,.083,.045)}
else {box([N,'#913c27','#837458',B][i%4],u,y+.31,z+.43,w/9-.04,.49+.13*Math.sin(i),.4)
box(A,u,y+.41,z+.65,.116,.25,.034)}}}}
if(bed){
for(let j of S)for(let i of S)box(M,4.6+j*2.1,2.26,-4+i*1.65,.12,4.52,.12)
box(R,4.6,4.42,-4,4.57,.35,3.64);box(B,4.6,.54,-4,4.27,1,3.36)
box(id===32?'#d43323':'#95bcaf',4.6,1.14,-4,4.21,.18,3.25)
for(let s of S){box(R,4.6+1.87*s,2.7,-4,.5,3.3,3.19);box(G,4.6+1.87*s,2.7,-2.39,.083,3.3,.07)}
box(A,4.6,1.43,-5,2.69,.41,.66)
desk(-4.8,-4,4,1.44)
 if(id===37||id===36){
for(let a of S){box(B,a*3.21,2.22,-2.81,.09,4.42,.11);lantern(a*3.22,3.44,-2.54)}
 for(let j=-1;j<=1;j++){box(j===0?N:'#985841',j*1.17,1.78,-7,1.16,3.5,.2);put(ring,G,j*1.17,1.95,-6.85,.48,1.24,.36)}
 if(id===37){desk(0,1);chair(0,2);vase(0,1.08,1,TQ)}
 }
 if(id===32)for(let s of S)box(B,s*2.4,2.86,-4,.19,5.74,4.24)
if(id===32){box('#ab7b58',-5,.53,-5,7,1.05,2.78)
for(let x of [-6,-4]){pole(C,x,1.23,-5,.75,.43);orb(B,x,1.54,-5,.76,.26,.76)}}
else {orb(B,-4.8,2.17,-4.5,1.06,1.09,.14);orb('#9fb2b0',-4.8,2.17,-4.42,.92,.96,.14);vase(-6.2,1.1,-4,TQ)}
point(1,4.6,2.3,-4,-1.15,.13,6);point(2,-4.9,1.71,-4,1.15,1.2,5)
}else{
for(let s of S)shelves(s*5.2,-D+1.13,8.73)
if(id===38||id===42)for(let i=0;i<6;i++)vase((i-2.5)*1.74,1.35,-3.53,i%2?G:TQ,.9)
if(id===34){for(let s of S){box('#dfc385',s*4,1.93,-3.66,.082,3.86,4.66);for(let j=-4;j<=4;j++)box(M,s*4,1.93,-3.66+j*.52,.14,4,.056)}
desk(-4,1.5,2,1.15);vase(-4,1.11,1.5,'#c0e3da')}
if(id===42)for(let x of S)chair(x*3.4,1.9)
if(k==='library')for(let x of [-5,0,5])for(let z of [-5,1,6]){desk(x,z,3.4,1.77);chair(x,z+1.3);box(A,x,1.1,z,1.29,.062,.98)
pole(B,x+.96,1.47,z,.062,.84);put(cone,greenTone(),x+.96,1.91,z,.52,.58,.52)}
else{
desk(0,-3.6,shop?12:5,1.88,1.27)
if(silk)for(let i=-2;i<=2;i++)put(cyl,[G,A,R,TQ,N][i+2],i*1.98,1.62,-3.57,.23,1.85,.23,0,0,P/2)
else if(med){for(let i=-3;i<=3;i++)vase(i*1.56,1.35,-3.69,i%2?A:TQ,.85)}
else{box(A,0,1.36,-3.58,2.22,.041,1.12);chair(0,-2.1);pole(C,.96,1.41,-3.7,.24,.1);vase(-1.84,1.33,-3.5,TQ)}}
point(1,0,1.6,k==='library'?1:-3.6,-1.1,1.13,4.3)
point(2,-5.22,2.76,-D+1.8,2,.35,4.86)
if(med){let a=site[7];site[7]=site[8];site[8]=a}
}
}else if(church){
box('#94292a',0,.024,0,3.28,.04,31)
for(let a of S)for(let j=-3;j<=3;j++){
let z=j*4.15
pole(stone,a*5.65,4.24,z,.43,8.48);pole(A,a*5.65,8.21,z,.63,.53)
for(let i=0;i<20;i++){
let t=i/19*P/2,xx=id===78?5.65*Math.cos(t):5.65*(1-Math.sin(t*.82)/Math.sin(P*.41)),yy=8.3+(id===78?Math.sin(t)*4:5.38*Math.sin(t*.76)/Math.sin(P*.38))
orb(A,a*xx,yy,z,.39,.35,.32)}
if(j<3)for(let i=0;i<20;i++){let t=i/19*P;orb(A,a*5.65,8.44+Math.sin(t)*2.75,z+2.075-2.075*Math.cos(t),.29,.31,.34)}
if(j>-3)for(let u of [-1,1]){box(B,a*3.59,.57,z+u,3.26,.25,.66);box(M,a*3.59,1,z+u+.32,3.29,.96,.16)}}
if(id===89)for(let a of S)for(let j=-2;j<=2;j++)put(oct,glow,a*4,6.3,j*6,.3,.68,.3)
if(id===81)for(let a of S)box('#44749a',a*4,6.38,-16.56,1.55,8,.2)
stair(0,-13,9,6,4);desk(0,-12,4,1.42,1.8)
box(B,0,4.37,-15,.18,4,.2);box(B,0,5.22,-15,2.27,.18,.2)
for(let i=0;i<24;i++){let a=i*P/12
orb(i%3?'#407898':'#b43832',Math.cos(a)*1.66,9.2+Math.sin(a)*1.66,-16.64,.38,.38,.16)
box(G,Math.cos(a),9.2+Math.sin(a),-16.48,1.95,.07,.11,0,0,a)}
put(ring,M,0,9.2,-16.52,2.06,2.06,1)
view(0,0,2.87,13,0,5,-11);point(1,4.4,8.3,0,-4,-3,7);point(2,0,id===78?3:9,-15,1,1,7)
}else if(k==='tea'||stage){
let opera=k==='stage',music=id===19
for(let j=0;j<(opera?3:1);j++){
let y=1+j*4.43
box(B,0,y-.33,-8,15,.62,7)
for(let s of S){pole(R,s*6.7,y+1.94,-5,.24,4.42)
for(let i=0;i<9;i++)pole(i%2?R:'#741e1d',s*(5.26+i*.18),y+2.01,-5,.22,4.1)}
box(beam,0,y+4.09,-5,14,.56,.64)
sign(opera?['寿台','禄台','福台'][j]:n,0,y+4.11,-4.62,3.53,.69,N)
for(let i=-14;i<=14;i++)pole(i%2?'#82221d':R,i*.47,y+2,-10,.29,4.23)}
if(music){box(C,0,2,-7,3.04,.39,2.78);for(let a of S)for(let b of S)pole(C,a*1.36,1.5,-7+b*1.1,.07,1)
box(C,0,2.68,-7,3,.1,2.97,.45);box(A,0,2,-5.52,2.7,.12,.4)}
if(k==='tea'||k==='opera')for(let x of [-5,0,5])for(let z of [-1,3.3,7.2]){
desk(x,z,2.6,1.48);chair(x-.76,z+1.22);chair(x+.75,z+1.22)
for(let a of S)pole(A,x+a*.61,1.19,z,.14,.22)
orb('#45847d',x,1.35,z,.29,.3,.29);pole(G,x,1.65,z,.22,.086)}
if(k==='theatre')for(let j=0;j<11;j++)for(let i=-9;i<=9;i++)if(i)chair(i*1.21,j*1.24-2.4,0,R)
if(k==='opera')for(let s of S){box(B,s*9.67,3.78,2,2.51,.34,15);box(R,s*8.53,4.24,2,.27,1.01,15)}
view(0,0,opera?5:2.6,D-1,0,opera?6:2.6,-7);if(opera)view(0,0,6.8,12,0,7.05,-8)
point(1,0,2,-7,2,1,7);point(2,3,1,6,-3,3,-7);if(k==="opera")point(2,0,1.4,3.3,2,1.3,4)
if(opera)point(2,0,10.47,-7,3,1.3,8)
if(k==='tea'){point(1,0,1.42,3.3,1.55,1.26,2.37);point(2,0,2.81,-7,-2,.62,8)}
}else{
function panel(x,z,i){
let m=paint(448,320,(c,w,h)=>{
c.fillStyle=['#f0e1bb','#d5e2d9','#edc592'][i%3];c.fillRect(0,0,w,h)
c.fillStyle='#cb6939';c.beginPath();c.arc(112+i*25,82,39,0,2*P);c.fill()
for(let j=0;j<5;j++){c.beginPath();c.moveTo(0,h);for(let u=0;u<=w;u+=2)c.lineTo(u,134+j*38+30*Math.sin(.023*u+j+i)+10*Math.cos(.05*u+j));c.lineTo(w,h);c.fillStyle=['#9cab93','#7d9284','#667778','#374e55','#183940'][j];c.fill()}})
box(M,x,3,z,4.31,3.22,.25);box(m,x,3,z+.14,4.05,2.96,.05)}
if(k==='lobby'||k==='bank'){
 sign(id===79?'北京饭店':'营业大厅',0,5.7,-D+.41,6,1.63,N)
 if(id===79){for(let i=0;i<10;i++){let a=i*P/5;pole(G,Math.sin(a)*1.4,8,Math.cos(a)*1.4,.032,3.5);orb(glow,Math.sin(a)*1.4,6.34,Math.cos(a)*1.4,.22,.42,.22)}}
 if(id===83)for(let j=-2;j<=2;j++)box(B,j*2.2,.5,-1,.16,1,.16)

box(B,0,.81,-6,15,1.6,1.6);box(stone,0,1.66,-6,15.4,.17,1.87)
for(let i=-3;i<=3;i++){box(M,i*2.1,2.19,-6,.94,.76,.12);if(k==='bank')for(let j=-4;j<=4;j++)pole(G,i*2.1+j*.21,2.77,-5.14,.034,2.14)}
for(let s of S)for(let z of [-7,0,7])column(s*9.6,z,H-.52,stone)
if(k==='lobby')for(let s of S){box('#6b4142',s*6,.56,3,3.6,.9,1.69);box('#784c45',s*6,1.14,3.82,3.68,1.38,.27);desk(s*6,1,2.4,1.27,.64)}
point(2,k==='lobby'?6:9.6,2,2,-3,1.12,5)
}else if(k==='rail'){
for(let x of S)box('#5c5b58',x*1.53,.22,0,.14,.29,16)
for(let j=-7;j<=7;j++)box(B,0,.09,j,4,.16,.27)
put(cyl,'#243237',0,2.85,0,1.47,8.78,1.47,P/2)
box(N,0,3.1,-5,3.6,4.5,3.23);box(C,0,5.54,-5,4,.35,3.54)
pole(C,0,4.92,2.51,.49,1.7);pole(C,0,5.79,2.51,.75,.25)
for(let s of S)for(let j=-2;j<=2;j++){put(cyl,R,s*1.56,1.37,j*2.39,1,.31,1,0,0,P/2);orb(A,s*1.78,1.37,j*2.39,.08,.34,.34)}
view(0,9,4,10,0,2.75,-1);point(1,0,2.7,2,6,1,6);point(2,1.7,1,0,4,1,2)
}else if(k==='city'){
box(stone,0,.73,0,15,1.36,16);box('#80a37a',0,1.47,0,15,.17,16)
for(let j=-3;j<=3;j++){box(R,0,1.84,2*j,1.53,.56,.74);roof(0,2.14,j*2,2,.95,.36)
for(let s of S)for(let i=2;i<=6;i++){let h=.3+Math.abs(Math.sin(i*j))*.77;box(A,s*i,1.56+h/2,j*2,.8,h,1.39)}}
view(0,8,7.5,11,0,1.54,0);point(1,0,1.6,0,1,7,6);point(2,0,2,0,.01,7,2)
}else{
for(let j=-1;j<=1;j++)panel(j*5,-D+.67,j+1)
if(k==='art'||k==='exhibit')for(let s of S)for(let j of [-5,3]){box(A,s*5,2.7,j,5.47,5.4,.48);panel(s*5,j+.25,j+6)}
else for(let i of S)for(let j=-1;j<=1;j++){
let x=i*4.63,z=j*6
box(N,x,.5,z,3,1,2.86);box(A,x,1.03,z,2.91,.07,2.77)
for(let a of S)for(let b of S)pole(B,x+a*1.43,2.32,z+b*1.36,.029,2.6)
box(M,x,3.62,z,3,.17,2.86);box(glow,x,3.52,z,2.8,.04,2.71)
if(k==='coin'){
let shape=new T.Shape();shape.absarc(0,0,.84,0,P*2)
let hole=new T.Path();hole.moveTo(-.2,-.2);hole.lineTo(.2,-.2);hole.lineTo(.2,.2);hole.lineTo(-.2,.2);hole.closePath();shape.holes.push(hole)
put(new T.ExtrudeGeometry(shape,{depth:.1,bevelEnabled:false}),j?bronzeColor:'#508573',x,1.99,z,1,1,1)
put(ring,G,x,1.99,z+.12,.79,.79,.49)}
else if(k==='clocks')clock(x,z,3.15)
else if(k==='museum'){box(stone,x,1.64,z,1.8,1.1,1.17);box(N,x,1.72,z+.61,1.49,.49,.057);for(let l=-2;l<=2;l++)pole(A,x+l*.34,1.71,z+.66,.044,.41)}
else vase(x,1.08,z,j?TQ:'#e9cfb5',1.94)
}
point(1,-4.63,2,k==='art'||k==='exhibit'?3:0,1.2,.31,4)
point(2,4.63,2,0,-1.4,.74,4)
if(k==='exhibit'||k==='gallery')point(2,0,H-.75,0,1,-4,3)
if(k==='art')point(2,5,3,3,2,1,5)
}}
function greenTone(){return '#257058'}
if(id===88||id===19)for(let a of S)for(let j=-2;j<=2;j++){box('#916644',a*13.65,4,j*5,.2,7.86,4.67);box(glow,a*13.5,5.42,j*5,.22,3,.08)}
if(id===71||id===76){for(let a of S)for(let i=-1;i<=1;i++)lantern(a*6,4.32,i*4)}
if(id===85){for(let a of S)for(let j=-1;j<=1;j++)box(B,8.1*a,2.2,j*6,1,4.4,5.4)}
if(id===90||id===82||id===86||id===73||id===72)sign(n,0,6.17,-D+.39,6,1.28,N)
light(0,5,1,26)
return [W,D,H]
}
