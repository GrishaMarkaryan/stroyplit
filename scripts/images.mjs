// Готовит уменьшенные копии фото из app/_images в public/img, чтобы телефон не скачивал большие файлы.
// Запускается сам перед npm run dev и npm run build. Вручную: npm run images
import fs from 'node:fs'
import path from 'node:path'

const WIDTHS = [400, 800] // те же числа, что deviceSizes в next.config.mjs
const src = 'app/_images'
const out = 'public/img'

const files = fs.readdirSync(src, { recursive: true }).filter((f) => f.endsWith('.webp'))
const names = files.map((f) => path.basename(f))
const twins = names.filter((n, i) => names.indexOf(n) !== i)
if (twins.length) throw new Error(`Фото с одинаковыми именами, переименуйте: ${twins.join(', ')}`)

let sharp
try {
  sharp = (await import('sharp')).default
} catch (e) {
  // Готовые копии лежат в репозитории, поэтому сборку не останавливаем
  console.warn('sharp недоступен, используются готовые фото из public/img:', e.message)
}

if (sharp) {
  fs.mkdirSync(out, { recursive: true })
  await Promise.all(files.flatMap((file) => WIDTHS.map(async (width) => {
    const target = path.join(out, `${path.basename(file, '.webp')}-${width}.webp`)
    const data = await sharp(path.join(src, file)).resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer()
    if (!fs.existsSync(target) || !fs.readFileSync(target).equals(data)) fs.writeFileSync(target, data)
  })))
}
