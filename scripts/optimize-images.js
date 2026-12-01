/*
 * Converts every image in public/projects into a resized WebP copy under public/opt,
 * and records whether each logo is light-coloured (so it can sit on a dark tile).
 *
 * Usage: node scripts/optimize-images.js   (requires `sharp` to be resolvable)
 */
const fs = require('fs')
const path = require('path')
const sharp = require(process.env.SHARP_PATH || 'sharp')

const root = path.join(__dirname, '..')
const srcDir = path.join(root, 'public', 'projects')
const outDir = path.join(root, 'public', 'opt')
const metaFile = path.join(root, 'src', 'data', 'imageMeta.json')
const exts = new Set(['.png', '.jpg', '.jpeg', '.webp', '.jfif'])

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name)
    return d.isDirectory() ? walk(p) : exts.has(path.extname(d.name).toLowerCase()) ? [p] : []
  })
}

const isLogo = (name) => /logo|icon/i.test(name)

async function main() {
  const meta = {}
  for (const file of walk(srcDir)) {
    const rel = '/projects/' + path.relative(srcDir, file).split(path.sep).join('/')
    const outRel = '/opt' + rel.slice('/projects'.length).replace(/\.[^.]+$/, '.webp')
    const out = path.join(root, 'public', outRel)
    fs.mkdirSync(path.dirname(out), { recursive: true })

    const name = path.basename(file)
    const src = await sharp(file).metadata()
    const landscape = (src.width || 0) > (src.height || 0) * 1.2
    const width = isLogo(name) ? 240 : landscape ? 1280 : 720
    await sharp(file).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out)

    // Luminance of opaque pixels: tells us if a logo is mostly white
    const { data, info } = await sharp(file).resize(48, 48, { fit: 'inside' }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    let lum = 0, n = 0
    for (let i = 0; i < data.length; i += info.channels) {
      if (data[i + 3] < 40) continue
      lum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]
      n++
    }
    const avg = n ? lum / n : 255
    const coverage = n / (data.length / info.channels)
    const { width: w, height: h } = await sharp(file).rotate().metadata().then((m) =>
      (m.orientation || 1) >= 5 ? { width: m.height, height: m.width } : m
    )
    meta[rel] = { src: outRel, light: avg > 200 && coverage < 0.97, w, h }
  }
  fs.writeFileSync(metaFile, JSON.stringify(meta, null, 2))
  console.log(`Optimized ${Object.keys(meta).length} images`)
  console.log('Light logos:', Object.keys(meta).filter((k) => meta[k].light))
}

main()
