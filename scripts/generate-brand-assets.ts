import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

// Brand colors
const BG_COLOR = '#09090b'
const BORDER_COLOR = '#27272a'
const WHITE = '#fafafa'
const LIME_ACCENT = '#a7f432'

// SVG Icon definition (512x512 canvas for high-DPI scaling)
const iconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <rect width="512" height="512" rx="128" fill="${BG_COLOR}" stroke="${BORDER_COLOR}" stroke-width="16"/>
  <!-- T Horizontal Bar -->
  <path d="M80 136C80 122.745 90.745 112 104 112H408C421.255 112 432 122.745 432 136V184C432 192.837 424.837 200 416 200H96C87.163 200 80 192.837 80 184V136Z" fill="${WHITE}"/>
  <!-- T Vertical Stem -->
  <path d="M216 216C216 207.163 223.163 200 232 200H280C288.837 200 296 207.163 296 216V376C296 389.255 285.255 400 272 400H240C226.745 400 216 389.255 216 376V216Z" fill="${WHITE}"/>
  <!-- Tech Accent Dot (Lime glow) -->
  <rect x="328" y="224" width="48" height="48" rx="14" fill="${LIME_ACCENT}"/>
</svg>
`.trim()

// SVG Wide Logo (1200x630 canvas with wordmark)
const logoWideSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <rect width="1200" height="630" fill="${BG_COLOR}"/>
  <!-- Icon Badge on Left -->
  <g transform="translate(180, 155)">
    <rect width="320" height="320" rx="80" fill="${BG_COLOR}" stroke="${BORDER_COLOR}" stroke-width="10"/>
    <path d="M50 85C50 76.716 56.716 70 65 70H255C263.284 70 270 76.716 270 85V115C270 120.523 265.523 125 260 125H60C54.477 125 50 120.523 50 115V85Z" fill="${WHITE}"/>
    <path d="M135 135C135 129.477 139.477 125 145 125H175C180.523 125 185 129.477 185 135V235C185 243.284 178.284 250 170 250H150C141.716 250 135 243.284 135 235V135Z" fill="${WHITE}"/>
    <rect x="205" y="140" width="30" height="30" rx="9" fill="${LIME_ACCENT}"/>
  </g>
  <!-- Brand Wordmark -->
  <text x="560" y="325" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="140" font-weight="800" fill="${WHITE}" letter-spacing="-2">TTech</text>
  <text x="565" y="390" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="36" font-weight="500" fill="#a1a1aa" letter-spacing="1">Free Online Tools &amp; Calculators</text>
  <rect x="990" y="240" width="24" height="24" rx="6" fill="${LIME_ACCENT}"/>
</svg>
`.trim()

// Builds a multi-resolution ICO file containing PNG streams
function buildIco(pngBuffers: { width: number; height: number; buffer: Buffer }[]): Buffer {
  const count = pngBuffers.length
  const headerSize = 6
  const dirEntrySize = 16
  const dirSize = count * dirEntrySize
  let currentOffset = headerSize + dirSize

  const header = Buffer.alloc(headerSize)
  header.writeUInt16LE(0, 0) // Reserved
  header.writeUInt16LE(1, 2) // Type: 1 = ICO
  header.writeUInt16LE(count, 4) // Count of images

  const dirEntries: Buffer[] = []
  const imageBuffers: Buffer[] = []

  for (const item of pngBuffers) {
    const entry = Buffer.alloc(dirEntrySize)
    entry.writeUInt8(item.width >= 256 ? 0 : item.width, 0) // Width (0 means 256)
    entry.writeUInt8(item.height >= 256 ? 0 : item.height, 1) // Height
    entry.writeUInt8(0, 2) // Color count (0 = >= 8bpp)
    entry.writeUInt8(0, 3) // Reserved
    entry.writeUInt16LE(1, 4) // Color planes
    entry.writeUInt16LE(32, 6) // Bits per pixel
    entry.writeUInt32LE(item.buffer.length, 8) // Image data length
    entry.writeUInt32LE(currentOffset, 12) // Image data offset

    dirEntries.push(entry)
    imageBuffers.push(item.buffer)
    currentOffset += item.buffer.length
  }

  return Buffer.concat([header, ...dirEntries, ...imageBuffers])
}

async function main() {
  const publicDir = path.resolve(process.cwd(), 'public')
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true })
  }

  console.log('Generating crisp vector & PNG brand assets for Google indexation...')

  // 1. Write public/icon.svg
  fs.writeFileSync(path.join(publicDir, 'icon.svg'), iconSvg, 'utf8')
  fs.writeFileSync(path.join(publicDir, 'logo.svg'), iconSvg, 'utf8')
  fs.writeFileSync(path.join(publicDir, 'logo-wide.svg'), logoWideSvg, 'utf8')
  console.log('Created vector SVG assets: icon.svg, logo.svg, logo-wide.svg')

  // 2. Generate PNG sizes for Google Favicon multiples (48, 96, 144, 192, 512) and standard sizes (16, 32, 180)
  const sizes = [16, 32, 48, 96, 144, 180, 192, 512]
  const pngs: Record<number, Buffer> = {}

  for (const s of sizes) {
    const buf = await sharp(Buffer.from(iconSvg))
      .resize(s, s)
      .png({ compressionLevel: 9 })
      .toBuffer()
    pngs[s] = buf

    // Save individual PNGs
    if ([48, 96, 144, 192, 512].includes(s)) {
      fs.writeFileSync(path.join(publicDir, `icon-${s}.png`), buf)
      console.log(`Created Google multiple favicon: icon-${s}.png (${s}x${s})`)
    }
    if (s === 180) {
      fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), buf)
      console.log(`Created iOS icon: apple-touch-icon.png (180x180)`)
    }
    if (s === 512) {
      fs.writeFileSync(path.join(publicDir, 'icon.png'), buf)
      fs.writeFileSync(path.join(publicDir, 'logo.png'), buf)
      console.log(`Created primary logo: logo.png & icon.png (512x512)`)
    }
  }

  // 3. Generate multi-resolution favicon.ico containing 16x16, 32x32, and 48x48
  const icoBuffer = buildIco([
    { width: 16, height: 16, buffer: pngs[16] },
    { width: 32, height: 32, buffer: pngs[32] },
    { width: 48, height: 48, buffer: pngs[48] }
  ])
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), icoBuffer)
  console.log(`Created binary multi-resolution favicon.ico (${icoBuffer.length} bytes)`)

  // 4. Generate wide logo PNG for search cards and Knowledge Graph
  const wideBuf = await sharp(Buffer.from(logoWideSvg))
    .resize(1200, 630)
    .png({ compressionLevel: 9 })
    .toBuffer()
  fs.writeFileSync(path.join(publicDir, 'logo-wide.png'), wideBuf)
  console.log(`Created Knowledge Graph banner: logo-wide.png (1200x630)`)

  // 5. Generate site.webmanifest for PWA and Googlebot Mobile indexing
  const manifest = {
    name: "TTech - Free Online Tools for Everyday Tasks",
    short_name: "TTech",
    description: "434 fast, private online tools for calculations, conversions, and document processing running 100% locally in your browser.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      {
        src: "/icon-48.png",
        sizes: "48x48",
        type: "image/png",
        purpose: "any"
      },
      {
        src: "/icon-96.png",
        sizes: "96x96",
        type: "image/png",
        purpose: "any"
      },
      {
        src: "/icon-144.png",
        sizes: "144x144",
        type: "image/png",
        purpose: "any"
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any maskable"
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable"
      }
    ]
  }
  fs.writeFileSync(path.join(publicDir, 'site.webmanifest'), JSON.stringify(manifest, null, 2), 'utf8')
  fs.writeFileSync(path.join(publicDir, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8')
  console.log('Created PWA manifests: site.webmanifest and manifest.json')

  console.log('SUCCESS: All Google Favicon and Logo assets generated cleanly!')
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
