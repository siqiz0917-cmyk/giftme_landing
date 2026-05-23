import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const src = path.join(__dirname, '../assets-source/logo.png')
const out = path.join(__dirname, '../public/logo.png')

const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
const { width, height, channels } = info
const pixels = new Uint8Array(data)

for (let i = 0; i < pixels.length; i += channels) {
  const r = pixels[i]
  const g = pixels[i + 1]
  const b = pixels[i + 2]
  if ((r > 248 && g > 248 && b > 248) || (r < 20 && g < 20 && b < 20)) {
    pixels[i + 3] = 0
  } else if (r > 230 && g > 230 && b > 230) {
    const whiteness = Math.min(r, g, b)
    pixels[i + 3] = Math.min(255, Math.max(0, Math.round(((255 - whiteness) / 25) * 255)))
  }
}

await sharp(pixels, { raw: { width, height, channels: 4 } }).png().toFile(out)
console.log('Wrote', out, `${width}x${height}`)
