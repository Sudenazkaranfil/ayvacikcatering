/**
 * Görselleri doğru boyutlarda AVIF + WebP olarak üretir (sharp).
 * Kullanım: npm run images
 * Kaynak: public/img/logo-yesil.webp (900×900) → logo-400/800.{avif,webp}
 * Galeri fotoğrafları geldiğinde public/img/kaynak/ içine koyun; 640/1280 genişlikte üretilir.
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve(import.meta.dirname, '..')
const img = path.join(root, 'public/img')

async function variants(src, base, widths) {
  for (const w of widths) {
    const pipe = sharp(src).resize({ width: w, withoutEnlargement: true })
    await pipe.clone().avif({ quality: 55, effort: 6 }).toFile(path.join(img, `${base}-${w}.avif`))
    await pipe.clone().webp({ quality: 78 }).toFile(path.join(img, `${base}-${w}.webp`))
    console.log('✓', `${base}-${w}.{avif,webp}`)
  }
}

await variants(path.join(img, 'logo-yesil.webp'), 'logo', [400, 800])

const srcDir = path.join(img, 'kaynak')
if (fs.existsSync(srcDir)) {
  fs.mkdirSync(path.join(img, 'galeri'), { recursive: true })
  for (const f of fs.readdirSync(srcDir).filter(f => /\.(jpe?g|png|webp|heic)$/i.test(f))) {
    const base = path.join('galeri', f.replace(/\.[^.]+$/, ''))
    await variants(path.join(srcDir, f), base, [640, 1280])
  }
}
