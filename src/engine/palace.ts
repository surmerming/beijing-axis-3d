import * as T from 'three'

type Brush = CanvasRenderingContext2D
type Paint = (width: number, height: number, draw: (c: Brush) => void) => T.MeshLambertMaterial
const tau = Math.PI * 2

// Reuse the same painted motifs on the exterior, the ceiling and the throne screen.
export function rosette(c: Brush, x: number, y: number, r: number, petals = 12) {
  c.save()
  c.translate(x,y)
  c.scale(r,r)
  c.lineWidth = .042
  c.strokeStyle = '#ffda79'
  for (let i=0;i<petals;i++) {
    c.rotate(tau/petals)
    c.fillStyle = i%2 ? '#187970' : '#236086'
    c.beginPath()
    c.ellipse(.55,0,.44,.125,0,0,tau)
    c.fill()
    c.stroke()
  }
  c.fillStyle = '#c44621'
  c.beginPath()
  c.arc(0,0,.22,0,tau)
  c.fill()
  c.stroke()
  c.restore()
}

export function palatialFinishes(paint: Paint) {
  const beam = paint(1024,192,c=>{
    c.fillStyle='#103251'
    c.fillRect(0,0,1024,192)
    for (const y of [0,154]) {
      c.fillStyle='#0d7166'
      c.fillRect(0,y,1024,38)
      c.fillStyle='#ecad46'
      for (const dy of [1,34]) c.fillRect(0,y+dy,1024,3)
      for (let x=16;x<1024;x+=32) rosette(c,x,y+19,14,8)
    }
    for(let x=0;x<1024;x+=256) {
      c.lineWidth=5
      c.strokeStyle='#edb557'
      c.strokeRect(x+3,43,250,106)
      for(let i=0;i<5;i++) rosette(c,x+28+i*50,96,i===2?50:i%2?28:22)
    }
  })
  const doors = paint(768,768,c=>{
    c.fillStyle='#611b15'
    c.fillRect(0,0,768,768)
    for (let x=0;x<768;x+=128) {
      c.fillStyle='#ad3420'
      c.fillRect(x+3,0,122,768)
      c.fillStyle='#301922'
      c.fillRect(x+13,48,102,442)
      c.save()
      c.beginPath()
      c.rect(x+13,48,102,442)
      c.clip()
      c.strokeStyle='#b47840'
      c.lineWidth=3
      for(let y=0;y<560;y+=25) for(let i=-1;i<=4;i++){
        c.strokeRect(x+i*25,y,18,18)
        c.strokeRect(x+i*25+12,y+12,18,18)
      }
      c.restore()
      c.lineWidth=4
      c.strokeStyle='#f5ba52'
      c.strokeRect(x+11,44,106,450)
      for(const y of [511,622]){
        c.fillStyle='#842419'
        c.fillRect(x+13,y,102,99)
        c.strokeRect(x+13,y,102,99)
        rosette(c,x+64,y+50,40)
      }
      for(const y of [24,747]) for(let j=0;j<4;j++){
        c.fillStyle='#ffd578'
        c.beginPath(); c.arc(x+20+29*j,y,5,0,tau); c.fill()
      }
    }
    const g=c.createLinearGradient(0,0,0,768)
    g.addColorStop(0,'#190703aa'); g.addColorStop(.42,'#2a090600');g.addColorStop(1,'#24040755')
    c.fillStyle=g;c.fillRect(0,0,768,768)
  })
  doors.emissive.set('#441c0d')
  const glaze=paint(128,256,c=>{
    const g=c.createLinearGradient(0,0,128,0)
    for(const [p,v] of ['#a94b0c','#ff9c15','#ffdb6b','#ffb323','#ce6109','#a24c0b','#e79012','#faba3f','#a94b0c'].entries())
      g.addColorStop(p/8,v)
    c.fillStyle=g;c.fillRect(0,0,128,256)
    for(let i=0;i<4;i++){
      c.fillStyle='#933b0c77';c.fillRect(0,i*64,128,4)
      c.fillStyle='#ffed9077';c.fillRect(0,i*64+4,128,3)
    }
  })
  const tiles=new T.MeshPhongMaterial({map:glaze.map,side:T.DoubleSide,specular:0xffc05a,shininess:32})
  const relief=paint(256,1024,c=>{
    c.fillStyle='#cdbfae';c.fillRect(0,0,256,1024)
    for(const [offset,color] of [[3,'#968879'],[0,'#fff3da']] as const){
      c.save();c.translate(offset,offset)
      c.strokeStyle=color;c.lineWidth=5;c.strokeRect(9,8,238,1008)
      for(let j=0;j<12;j++)for(const x of [45,211]){
        c.beginPath();c.arc(x,41+j*84,18,0,tau);c.stroke()
      }
      for(let j=0;j<5;j++){
        c.save()
        c.translate(128,112+j*198)
        for(let i=0;i<12;i++){
          c.rotate(tau/12)
          c.beginPath(); c.ellipse(0,45,10,33,0,0,tau);c.stroke()
        }
        c.beginPath(); c.arc(0,0,84,0,tau);c.stroke()
        c.restore()
      }
      c.restore()
    }
  })
  return {tiles,beam,doors,relief}
}

type Solid = (color:string|T.Material,x:number,y:number,z:number,w:number,h:number,d:number,rx?:number,ry?:number)=>void

// Local coordinates in metres. Each flight connects adjacent landings.
export function marbleCourt(box:Solid, cap:Solid, relief:T.Material, paving:T.Material) {
  const white='#eee3d1', ash='#c6b6a5', cream='#fff3dd'
  function rail(x:number,y:number,z:number,length:number,side=false){
    const count=Math.ceil(length/2.6)
    const block=(at:number,h:number,l:number,height:number,width:number,tint:string)=>{
      box(tint,x+(side?0:at),y+h,z+(side?at:0),side?width:l,height,side?l:width)
    }
    block(0,.15,length,.3,.59,ash)
    block(0,.99,length,.15,.29,cream)
    block(0,.58,length,.46,.16,white)
    for(let j=0;j<=count;j++){
      const t=(j/count-.5)*length
      block(t,.71,.36,1.42,.36,white)
      block(t,1.27,.49,.14,.49,cream)
      cap(cream,x+(side?0:t),y+1.57,z+(side?t:0),.21,.31,.21)
    }
  }
  for(let i=0;i<3;i++){
    const y=2.5*(i+1),front=-900-7*i,back=-1118+7*i,w=130-12*i
    const d=front-back,z=(front+back)/2
    box('#c6b4a3',0,y-1.29,z,w,2.42,d)
    for(const h of [.17,.58,2.24])box(h===.58?ash:white,0,y-h,z,w+.76,.25,d+.76)
    box(paving,0,y-.05,z,w+.9,.1,d+.9)
    for(const sign of [-1,1]){
      rail(sign*19,y,front-.51,21)
      const end=w/2-.6
      rail(sign*(end+42)/2,y,front-.51,end-42)
      rail(sign*end,y,z,d-1,true)
      rail(sign*(end+8)/2,y,back+.51,end-8)
    }
    for(const dir of [1,-1])for(const x of dir===1?[-36,0,36]:[0]){
      const edge=dir>0?front:back,span=x?12:16
      for(let j=0;j<12;j++){
        const h=(12-j)*2.5/12
        box(white,x,y-2.5+h/2,edge+dir*(j+.5)*.5,span,h,.51)
      }
      const angle=Math.atan2(2.5,6)*dir
      for(const s of [-1,1]){
        const X=x+s*(span/2-.25)
        box(white,X,y-.78,edge+3*dir,.54,.96,6.5,angle)
        box(cream,X,y-.24,edge+3*dir,.68,.17,6.5,angle)
        for(let j=0;j<=3;j++)box(white,X,y+.68-j*2.5/3,edge+dir*j*2,.5,1.43,.5)
      }
      if(!x)box(relief,x,y-1.08,edge+3*dir,4,.19,6.53,angle)
    }
  }
}

// Gold filigree laid over a blue-green ground. Draw once, then mipmap at distance.
export function medallion(c: Brush, size:number) {
  c.translate(size/2,size/2)
  c.scale(size/1024,size/1024)
  const circle=(r:number,color:string,width:number)=>{
    c.strokeStyle=color;c.lineWidth=width
    c.beginPath();c.arc(0,0,r,0,tau);c.stroke()
  }
  c.fillStyle='#103749';c.fillRect(-512,-512,1024,1024)
  for(const [r,n] of [[448,32],[338,24]]){
    circle(r,'#216f68',106)
    for(let i=0;i<n;i++){
      c.rotate(tau/n)
      c.fillStyle=i%2?'#183d64':'#9c3517'
      c.fillRect(-38,r-45,76,90)
      c.strokeStyle='#e3a64e';c.lineWidth=4;c.strokeRect(-38,r-45,76,90)
      rosette(c,0,r,34,8)
    }
    for(const delta of [-51,51])circle(r+delta,'#ffce61',9)
  }
  circle(271,'#af4d1b',17);circle(260,'#ffdf82',5)
  for(let j=0;j<12;j++){
    c.rotate(tau/12)
    rosette(c,0,224,27,8)
  }
  // A spiral of overlapping gilded scales around the central pearl.
  for(let i=0;i<=165;i++){
    const t=i/165,a=t*tau*1.4,r=73+t*97
    c.save();c.rotate(a);c.translate(r,0)
    c.fillStyle=i%2?'#ec9e29':'#ffc953'
    c.strokeStyle='#884018';c.lineWidth=3
    c.beginPath();c.ellipse(0,0,13+t*18,18,0,0,tau);c.fill();c.stroke()
    c.restore()
  }
  rosette(c,0,0,62)
  c.save()
  c.rotate(tau*1.4)
  c.translate(170,2)
  c.lineCap='round'
  for(const s of [-1,1]){
    c.lineWidth=6
    c.strokeStyle='#f9c65a'
    c.beginPath();c.moveTo(s*21,3);c.lineTo(s*42,-32);c.lineTo(s*37,-54);c.stroke()
    c.beginPath();c.moveTo(s*42,-32);c.lineTo(s*52,-37);c.stroke()
    c.lineWidth=3
    c.beginPath();c.moveTo(s*15,43);c.bezierCurveTo(s*72,84,s*66,5,s*80,11);c.stroke()
  }
  for(const [x,y,rx,ry] of [[0,7,36,30],[0,29,21,22],[0,45,25,11]]){
    c.fillStyle='#ffce64';c.strokeStyle='#9b4915';c.lineWidth=3
    c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);c.fill();c.stroke()
  }
  for(const s of [-1,1]){
    c.fillStyle='#4b1d14'
    c.beginPath();c.ellipse(18*s,14,7,4,-s*.6,0,tau);c.fill()
    c.beginPath();c.arc(s*10,44,3,0,tau);c.fill()
  }
  c.restore()
}

export function silkCarpet(c:Brush) {
  c.fillStyle='#851820';c.fillRect(0,0,512,1024)
  for(const n of [5,13,48,54]){
    c.strokeStyle='#efb258';c.lineWidth=3;c.strokeRect(n,n,512-2*n,1024-2*n)
  }
  for(let i=0;i<24;i++)for(const x of [31,481])rosette(c,x,28+i*42,14,8)
  for(let i=0;i<3;i++){
    const y=205+i*307
    rosette(c,256,y,118,16)
    rosette(c,256,y,57,8)
    for(let j=0;j<16;j++){
      const angle=j*tau/16
      rosette(c,256+137*Math.sin(angle),y+137*Math.cos(angle),12,6)
    }
    for(const x of [95,417])for(const dy of [-94,94])rosette(c,x,y+dy,31)
  }
}
