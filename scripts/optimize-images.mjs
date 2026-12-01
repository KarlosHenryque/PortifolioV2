// Gera public/img/{nome}-{largura}.{avif,webp} a partir de src-images/, mais og-image.png e ícones.
// Rode com: npm run images
import sharp from 'sharp'
import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'

const SRC = 'src-images'
const OUT = 'public/img'
const WIDTHS = [480, 960]

await mkdir(OUT, { recursive: true })

for (const file of await readdir(SRC)) {
  if (file.startsWith('PersonaDev.')) continue // usada só para o favicon
  const name = path.parse(file).name
  const input = path.join(SRC, file)
  const { width } = await sharp(input).metadata()
  for (const w of WIDTHS) {
    const img = sharp(input).resize({ width: Math.min(w, width), withoutEnlargement: true })
    await img.clone().avif({ quality: 55 }).toFile(`${OUT}/${name}-${w}.avif`)
    await img.clone().webp({ quality: 78 }).toFile(`${OUT}/${name}-${w}.webp`)
  }
  console.log('ok', name)
}

// Favicon: círculo da ilustração PersonaDev (src-images/PersonaDev.png)
const iconBase = sharp(path.join(SRC, 'PersonaDev.png'))
  .extract({ left: 170, top: 115, width: 480, height: 480 })
  .composite([
    { input: Buffer.from('<svg><circle cx="240" cy="240" r="240"/></svg>'), blend: 'dest-in' },
  ])
  .png()
const icon = await iconBase.toBuffer()
await sharp(icon).resize(32).png().toFile('public/favicon-32.png')
await sharp(icon).resize(192).png().toFile('public/favicon-192.png')
// Apple não aceita transparência: fundo da marca
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#050810' } })
  .composite([{ input: await sharp(icon).resize(160).toBuffer(), left: 10, top: 10 }])
  .png()
  .toFile('public/apple-touch-icon.png')

// Imagem de compartilhamento 1200x630
const persona = await sharp(path.join(SRC, 'FotoPerfil.jpeg'))
  .extract({ left: 230, top: 300, width: 680, height: 850 }) // recorte no rosto/tronco da foto atual
  .resize({ width: 400, height: 500, fit: 'cover' })
  .composite([
    { input: Buffer.from('<svg><rect width="400" height="500" rx="24"/></svg>'), blend: 'dest-in' },
  ])
  .png()
  .toBuffer()
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <radialGradient id="a" cx=".85" cy=".2" r=".6"><stop offset="0" stop-color="#7c5cfc" stop-opacity=".45"/><stop offset="1" stop-color="#050810" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx=".1" cy=".95" r=".55"><stop offset="0" stop-color="#00e5c8" stop-opacity=".28"/><stop offset="1" stop-color="#050810" stop-opacity="0"/></radialGradient>
    <linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#7c5cfc"/><stop offset="1" stop-color="#00e5c8"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#050810"/>
  <rect width="1200" height="630" fill="url(#a)"/><rect width="1200" height="630" fill="url(#b)"/>
  <text x="80" y="190" font-family="Arial, sans-serif" font-size="24" fill="#00e5c8">Desenvolvedor Junior · Java · JavaScript · Web</text>
  <text x="80" y="300" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="96" fill="#e8eaf0">Karlos</text>
  <text x="80" y="400" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="96" fill="url(#t)">Henryque</text>
  <text x="80" y="490" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="96" fill="#e8eaf0">Pereira</text>
  <rect x="80" y="540" width="220" height="4" rx="2" fill="url(#t)"/>
</svg>`
await sharp(Buffer.from(og))
  .composite([{ input: persona, left: 720, top: 65 }])
  .png({ compressionLevel: 9 })
  .toFile('public/og-image.png')
console.log('ok og-image + ícones')
