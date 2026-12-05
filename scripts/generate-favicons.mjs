import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const publicDir = path.join(rootDir, 'public')
const svgPath = path.join(publicDir, 'favicon.svg')

const svgSource = fs.readFileSync(svgPath, 'utf8')
// Full-bleed square variant for Apple Touch Icon (iOS applies its own mask)
const fullBleedSvg = svgSource.replace('rx="14"', 'rx="0"')

async function renderPng(svgContent, size, outFile) {
  const buf = await sharp(Buffer.from(svgContent), { density: 384 })
    .resize(size, size)
    .png()
    .toBuffer()
  if (outFile) {
    fs.writeFileSync(path.join(publicDir, outFile), buf)
    console.log(`Generated ${outFile} (${size}x${size})`)
  }
  return buf
}

function buildIco(entries) {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0) // Reserved
  header.writeUInt16LE(1, 2) // ICO type
  header.writeUInt16LE(entries.length, 4)

  let offset = 6 + entries.length * 16
  const dirEntries = []
  const payloads = []

  for (const { size, buffer } of entries) {
    const dir = Buffer.alloc(16)
    dir.writeUInt8(size >= 256 ? 0 : size, 0)
    dir.writeUInt8(size >= 256 ? 0 : size, 1)
    dir.writeUInt8(0, 2) // Palette
    dir.writeUInt8(0, 3) // Reserved
    dir.writeUInt16LE(1, 4) // Color planes
    dir.writeUInt16LE(32, 6) // Bits per pixel
    dir.writeUInt32LE(buffer.length, 8)
    dir.writeUInt32LE(offset, 12)
    dirEntries.push(dir)
    payloads.push(buffer)
    offset += buffer.length
  }

  return Buffer.concat([header, ...dirEntries, ...payloads])
}

const png16 = await renderPng(svgSource, 16)
const png32 = await renderPng(svgSource, 32)
const png48 = await renderPng(svgSource, 48, 'favicon-48x48.png')
await renderPng(svgSource, 96, 'favicon-96x96.png')
await renderPng(fullBleedSvg, 180, 'apple-touch-icon.png')
await renderPng(fullBleedSvg, 192, 'icon-192x192.png')
await renderPng(fullBleedSvg, 512, 'icon-512x512.png')

const icoBuffer = buildIco([
  { size: 16, buffer: png16 },
  { size: 32, buffer: png32 },
  { size: 48, buffer: png48 }
])
fs.writeFileSync(path.join(publicDir, 'favicon.ico'), icoBuffer)
console.log('Generated favicon.ico (16x16, 32x32, 48x48)')
