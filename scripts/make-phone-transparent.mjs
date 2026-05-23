import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const src = path.join(
  __dirname,
  '../assets-source/phone_component.png',
)
const out = path.join(__dirname, '../public/phone.png')

const { data, info } = await sharp(src)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })

const { width, height, channels } = info
const pixels = new Uint8Array(data)

for (let i = 0; i < pixels.length; i += channels) {
  const r = pixels[i]
  const g = pixels[i + 1]
  const b = pixels[i + 2]
  // Remove near-white background; keep soft fade pixels partially transparent
  const whiteness = Math.min(r, g, b)
  if (r > 248 && g > 248 && b > 248) {
    pixels[i + 3] = 0
  } else if (r > 235 && g > 235 && b > 235) {
    const alpha = Math.round(((255 - whiteness) / 20) * 255)
    pixels[i + 3] = Math.min(255, Math.max(0, alpha))
  }
}

await sharp(pixels, { raw: { width, height, channels: 4 } })
  .png()
  .toFile(out)

console.log('Wrote', out, `${width}x${height}`)
