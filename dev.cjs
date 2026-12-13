const esbuild = require('esbuild')
const fs = require('node:fs')
const path = require('node:path')

async function main() {
  const port = Number(process.env.PORT || 5173)
  const out = path.join(__dirname, '.dev')
  const html = path.join(__dirname, 'ui.html')
  fs.mkdirSync(out, { recursive: true })
  const ctx = await esbuild.context({
    entryPoints: ['city.js'],
    bundle: true,
    loader: { '.png': 'dataurl' },
    outfile: path.join(out, 'app.js'),
    plugins: [{
      name: 'page',
      setup(build) {
        build.onLoad({filter:/city\.js$/}, ({path: entry}) => {
          const template = fs.readFileSync(html, 'utf8')
          fs.writeFileSync(path.join(out, 'index.html'), template +
            '<script>new EventSource("/esbuild").addEventListener("change",()=>location.reload())</script>' +
            '<script src="/app.js"></script></body></html>')
          return {contents:fs.readFileSync(entry, 'utf8') + '\n//! UI ' + require('node:crypto').createHash('sha256').update(template).digest('hex'),
            loader:'js', resolveDir:__dirname, watchFiles:[html]}
        })
      }
    }]
  })
  try {
    await ctx.rebuild()
    await ctx.watch()
    const server = await ctx.serve({host:'127.0.0.1', port, servedir:out})
    console.log('北京中轴线 3D  http://127.0.0.1:' + server.port + '/')
  } catch (err) {
    await ctx.dispose()
    throw err
  }
}
main().catch(err => { console.error(err); process.exitCode = 1 })
