/**
 * generate-art.mjs
 * Creates original, generated placeholder artwork (SVG) for the demo catalogue.
 * No third-party imagery, no downloads — every file is produced locally from
 * plain gradients, filled drape panels, soft shadows and a woven-line pattern.
 *
 * Run: npm run art
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public', 'art')
mkdirSync(outDir, { recursive: true })

/** deterministic pseudo random from a string seed */
function rng(seed) {
  let h = 2166136261
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return () => {
    h ^= h << 13
    h ^= h >>> 17
    h ^= h << 5
    return ((h >>> 0) % 10000) / 10000
  }
}

/** a fabric panel: two offset S-curves closed into a shape running the full height */
function panel(x, w, height, lean) {
  const a = x + lean
  const b = x + w + lean * 0.6
  return [
    `M ${a.toFixed(0)} -60`,
    `C ${(a + 70).toFixed(0)} ${(height * 0.28).toFixed(0)}, ${(a - 60).toFixed(0)} ${(height * 0.68).toFixed(0)}, ${(a + 30).toFixed(0)} ${(height + 60).toFixed(0)}`,
    `L ${(b + 30).toFixed(0)} ${(height + 60).toFixed(0)}`,
    `C ${(b - 60).toFixed(0)} ${(height * 0.68).toFixed(0)}, ${(b + 70).toFixed(0)} ${(height * 0.28).toFixed(0)}, ${b.toFixed(0)} -60 Z`,
  ].join(' ')
}

function drapeBands(rand, width, height, index) {
  const count = 4 + Math.floor(rand() * 3)
  const out = []
  let cursor = -width * 0.12
  for (let i = 0; i < count; i += 1) {
    const w = width * (0.14 + rand() * 0.22)
    const lean = (rand() - 0.5) * width * 0.14
    const light = i % 2 === 0
    const opacity = light ? (0.34 + rand() * 0.22).toFixed(2) : (0.2 + rand() * 0.2).toFixed(2)
    out.push(
      `<path d="${panel(cursor, w, height, lean)}" fill="${light ? '#fff6e9' : '#3a2a1e'}" opacity="${opacity}" filter="url(#blur${index})"/>`,
    )
    cursor += w * (0.7 + rand() * 0.22)
  }
  return out.join('')
}

function foldLines(rand, width, height) {
  const count = 3 + Math.floor(rand() * 3)
  const out = []
  for (let i = 0; i < count; i += 1) {
    const x = (width / (count + 1)) * (i + 1) + (rand() - 0.5) * width * 0.1
    const dir = i % 2 === 0 ? 1 : -1
    const wobble = 30 + rand() * 70
    const d = `M ${x.toFixed(0)} -40 C ${(x + wobble * dir).toFixed(0)} ${(height * 0.32).toFixed(0)}, ${(x - wobble * dir).toFixed(0)} ${(height * 0.66).toFixed(0)}, ${(x + wobble * 0.5 * dir).toFixed(0)} ${(height + 40).toFixed(0)}`
    const light = rand() > 0.35
    out.push(
      `<path d="${d}" fill="none" stroke="${light ? '#fffaf2' : '#2c2018'}" stroke-opacity="${(light ? 0.45 : 0.26).toFixed(2)}" stroke-width="${(3 + rand() * 10).toFixed(1)}" stroke-linecap="round"/>`,
    )
  }
  return out.join('')
}

function art({ seed, palette, width = 1200, height = 1500, variant = 1 }) {
  const rand = rng(`${seed}-${variant}`)
  const [c1, c2, c3, ink] = palette
  const lightX = (0.15 + rand() * 0.7).toFixed(2)
  const midStop = (34 + rand() * 14).toFixed(0)

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Generated abstract textile artwork">
  <defs>
    <linearGradient id="bg" x1="0.05" y1="0" x2="0.95" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="${midStop}%" stop-color="${c2}"/>
      <stop offset="100%" stop-color="${c3}"/>
    </linearGradient>
    <radialGradient id="light" cx="${lightX}" cy="0.12" r="0.95">
      <stop offset="0%" stop-color="#fff8ee" stop-opacity="0.5"/>
      <stop offset="55%" stop-color="#fff8ee" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#fff8ee" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="vig" cx="0.5" cy="0.45" r="0.8">
      <stop offset="50%" stop-color="${ink}" stop-opacity="0"/>
      <stop offset="100%" stop-color="${ink}" stop-opacity="0.38"/>
    </radialGradient>
    <linearGradient id="depth" x1="0" y1="0.6" x2="0" y2="1">
      <stop offset="0%" stop-color="${ink}" stop-opacity="0"/>
      <stop offset="100%" stop-color="${ink}" stop-opacity="0.28"/>
    </linearGradient>
    <pattern id="weave" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
      <rect width="7" height="7" fill="none"/>
      <line x1="0" y1="0" x2="0" y2="7" stroke="${ink}" stroke-opacity="0.06" stroke-width="1.2"/>
    </pattern>
    <filter id="blur${variant}" x="-30%" y="-10%" width="160%" height="120%">
      <feGaussianBlur stdDeviation="${(14 + rand() * 22).toFixed(1)}"/>
    </filter>
  </defs>

  <rect width="${width}" height="${height}" fill="url(#bg)"/>
  <rect width="${width}" height="${height}" fill="url(#light)"/>
  ${drapeBands(rand, width, height, variant)}
  ${foldLines(rand, width, height)}
  <path d="M 0 ${(height * 0.72).toFixed(0)} C ${(width * 0.28).toFixed(0)} ${(height * 0.62).toFixed(0)}, ${(width * 0.62).toFixed(0)} ${(height * 0.88).toFixed(0)}, ${width} ${(height * 0.66).toFixed(0)} L ${width} ${height} L 0 ${height} Z" fill="${ink}" opacity="0.2"/>
  <rect width="${width}" height="${height}" fill="url(#depth)"/>
  <rect width="${width}" height="${height}" fill="url(#vig)"/>
  <rect width="${width}" height="${height}" fill="url(#weave)"/>
  <rect x="0.5" y="0.5" width="${width - 1}" height="${height - 1}" fill="none" stroke="${ink}" stroke-opacity="0.1"/>
</svg>`
}

const palettes = {
  sandstone: ['#f5e7d6', '#dfbb95', '#b98862', '#4a3220'],
  olive: ['#e9ecdd', '#bcc4a4', '#7c8766', '#313828'],
  ink: ['#5a5650', '#302d29', '#151412', '#000000'],
  espresso: ['#e6d6c7', '#a07153', '#59392a', '#28170f'],
  clay: ['#fae3d8', '#dda894', '#ad6a53', '#4e2a1f'],
  storm: ['#eaedf0', '#adb5bc', '#69737b', '#22282c'],
  dune: ['#faf0dc', '#e2c294', '#b08a55', '#4a321a'],
  leaf: ['#f6e7d7', '#d7b596', '#9a674b', '#3c2317'],
  bloom: ['#ebe7f1', '#b2a8c7', '#6e6287', '#272336'],
  sandCover: ['#faf3e8', '#e6d1b4', '#c39f74', '#3b2b1e'],
}

const items = [
  // collection covers (landscape)
  ['cover-everyday-modal', 'sandCover', 1600, 1000],
  ['cover-bamboo-jersey', 'olive', 1600, 1000],
  ['cover-printed-chiffon', 'dune', 1600, 1000],
  ['cover-atelier', 'espresso', 1600, 1000],
  // products get three frames each
  ['modal-sandstone', 'sandstone'],
  ['modal-olive', 'olive'],
  ['modal-ink', 'ink'],
  ['jersey-espresso', 'espresso'],
  ['jersey-clay', 'clay'],
  ['jersey-storm', 'storm'],
  ['print-dune', 'dune'],
  ['print-leaf', 'leaf'],
  ['print-bloom', 'bloom'],
  // journal covers
  ['journal-drape', 'espresso', 1600, 1000],
  ['journal-capsule', 'olive', 1600, 1000],
  // misc (portrait so the 4:5 hero frame is not over-cropped)
  ['hero', 'sandCover', 1400, 1750],
]

let count = 0
for (const [slug, paletteKey, w, h] of items) {
  const palette = palettes[paletteKey]
  const frames = w ? 1 : 3
  for (let v = 1; v <= frames; v += 1) {
    const file = join(outDir, `${slug}${frames === 1 ? '' : `-${v}`}.svg`)
    writeFileSync(file, art({ seed: slug, palette, width: w || 1200, height: h || 1500, variant: v }), 'utf8')
    count += 1
  }
}

console.log(`Generated ${count} placeholder SVG artworks in public/art`)
