// Injeta o HTML pré-renderizado em dist/index.html para o conteúdo aparecer antes do JS.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const file = 'dist/index.html'
const html = await readFile(file, 'utf8')
const marker = '<div id="root"></div>'
if (!html.includes(marker)) throw new Error('marcador #root não encontrado em dist/index.html')
await writeFile(file, html.replace(marker, `<div id="root">${render()}</div>`))
await rm('dist-ssr', { recursive: true, force: true })
console.log('prerender ok')
