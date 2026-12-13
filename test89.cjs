const {chromium}=require('playwright-core'),fs=require('fs'),assert=require('assert')
;(async()=>{let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
let p=await b.newPage({viewport:{width:1040,height:688},deviceScaleFactor:.38})
p.setDefaultTimeout(9000)
let errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message,e.stack?.slice(0,240))})
await p.goto(process.env.URL||'http://127.0.0.1:4173/')
await p.click('#browse')
let indices=await p.locator('[data-model]').evaluateAll(a=>a.map(b=>Number(b.dataset.model)).sort((a,b)=>a-b))
assert.equal(indices.length,89)
await p.locator('[data-model="1"]').click()
await p.addStyleTag({content:'body>*:not(canvas){visibility:hidden!important}'})
fs.mkdirSync('preview89',{recursive:true})
for(let i of indices){
if(process.argv[2]&&!process.argv.slice(2).includes(String(i)))continue
await p.evaluate(i=>{let el=document.querySelector('#buildings');el.value=i;el.dispatchEvent(new Event('change'))},i)
for(let j of [0,1,2,3]){
await p.evaluate(j=>{if(j)document.querySelectorAll('#roomBar button')[j].click();return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},j)
if(errors.length)throw Error(errors.join(' | '))
await p.screenshot({path:'preview89/'+j+'-'+i+'.jpg',quality:74})}
if(i%10===0)console.log(i)}
console.log('validated',indices.length,errors)
}finally{await b.close()}})()
