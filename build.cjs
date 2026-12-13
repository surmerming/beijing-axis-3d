const fs=require('fs'),js=require('esbuild').buildSync({entryPoints:['city.js'],loader:{'.png':'dataurl'},bundle:true,minify:true,write:false}).outputFiles[0].text
fs.writeFileSync('北京中轴线.html',fs.readFileSync('ui.html','utf8')+'<script>'+js+'</script></body></html>')
