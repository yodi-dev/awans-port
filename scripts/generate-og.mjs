import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { createJiti } from 'jiti'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const outDir = path.join(rootDir, 'public', 'images', 'og')

const jiti = createJiti(import.meta.url)
const { projects } = await jiti.import(path.join(rootDir, 'data', 'projects.ts'))

fs.mkdirSync(outDir, { recursive: true })

function escapeXml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function wrapText(text, maxCharsPerLine, maxLines) {
  const words = String(text || '').split(/\s+/).filter(Boolean)
  const lines = []
  let current = ''

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (candidate.length <= maxCharsPerLine) {
      current = candidate
    } else {
      if (current) lines.push(current)
      current = word
      if (lines.length === maxLines) break
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current)
  }
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
    lines[maxLines - 1] = lines[maxLines - 1].replace(/\s+\S*$/, '') + '...'
  }
  return lines
}

for (const project of projects) {
  const previewSource =
    (project.banner && !project.banner.startsWith('/images/og/') ? project.banner : null) ||
    project.screenshots?.[0] ||
    null
  const hasBanner = Boolean(previewSource && fs.existsSync(path.join(rootDir, 'public', previewSource)))
  const titleLines = wrapText(project.title, hasBanner ? 22 : 34, 2)
  const subtitleLines = wrapText(project.subtitle, hasBanner ? 38 : 58, 3)

  const titleStartY = 215
  const titleLineHeight = 58
  const subtitleStartY = titleStartY + titleLines.length * titleLineHeight + 24

  const statusColor =
    project.status === 'Segera Hadir'
      ? { bg: '#F59E0B', text: '#0E1724' }
      : { bg: '#10B981', text: '#052E16' }

  const svg = `
  <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0B111A" />
        <stop offset="100%" stop-color="#162438" />
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)" />
    <rect x="28" y="28" width="1144" height="574" rx="24" fill="none" stroke="#23395A" stroke-width="2" />

    <!-- Brand & Category -->
    <text x="72" y="96" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#F8F4F3" letter-spacing="2">AWANBEO</text>
    <text x="206" y="96" font-family="Consolas, monospace" font-size="18" fill="#92B1D3">/ ${escapeXml(project.category.toUpperCase())}</text>

    <!-- Status Pill -->
    <rect x="72" y="128" width="188" height="32" rx="16" fill="${statusColor.bg}" />
    <text x="166" y="149" text-anchor="middle" font-family="Consolas, monospace" font-size="14" font-weight="700" fill="${statusColor.text}">${escapeXml(project.status.toUpperCase())}</text>

    <!-- Title -->
    ${titleLines
      .map(
        (line, i) =>
          `<text x="72" y="${titleStartY + i * titleLineHeight}" font-family="Segoe UI, Arial, sans-serif" font-size="48" font-weight="800" fill="#FFFFFF">${escapeXml(line)}</text>`
      )
      .join('\n')}

    <!-- Subtitle -->
    ${subtitleLines
      .map(
        (line, i) =>
          `<text x="72" y="${subtitleStartY + i * 32}" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#BDCFE4">${escapeXml(line)}</text>`
      )
      .join('\n')}

    <!-- Footer URL -->
    <line x1="72" y1="530" x2="${hasBanner ? '660' : '1128'}" y2="530" stroke="#23395A" stroke-width="1.5" />
    <text x="72" y="566" font-family="Consolas, monospace" font-size="18" fill="#92B1D3">awanbeo.my.id/projects/${escapeXml(project.id)}</text>
  </svg>`

  let pipeline = sharp(Buffer.from(svg))

  if (hasBanner) {
    const bannerPath = path.join(rootDir, 'public', previewSource)
    const maxThumbWidth = 460
    const maxThumbHeight = 320

    const resizedRaw = await sharp(bannerPath)
      .resize(maxThumbWidth, maxThumbHeight, { fit: 'inside' })
      .png()
      .toBuffer()

    const meta = await sharp(resizedRaw).metadata()
    const w = meta.width || maxThumbWidth
    const h = meta.height || maxThumbHeight

    const roundedMask = Buffer.from(
      `<svg width="${w}" height="${h}"><rect x="0" y="0" width="${w}" height="${h}" rx="16" ry="16" fill="#fff"/></svg>`
    )

    const thumbBuffer = await sharp(resizedRaw)
      .composite([{ input: roundedMask, blend: 'dest-in' }])
      .png()
      .toBuffer()

    pipeline = pipeline.composite([
      {
        input: thumbBuffer,
        top: Math.round((630 - h) / 2),
        left: 684 + Math.round((maxThumbWidth - w) / 2)
      }
    ])
  }

  const outPath = path.join(outDir, `${project.id}.png`)
  await pipeline.png({ quality: 90 }).toFile(outPath)
  console.log(`Generated: public/images/og/${project.id}.png`)
}
