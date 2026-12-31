// Для ширины до 800 px берёт уменьшенную копию из public/img (их делает scripts/images.mjs), для большей — исходный файл.
// ?w= на выбор файла не влияет: без него Next пишет в консоль, что загрузчик не учитывает ширину
export default function imageLoader({ src, width }: { src: string; width: number }) {
  // Фото статей сразу указаны как /img/NAME-800.webp
  if (src.startsWith('/img/')) return width <= 400 ? src.replace('-800.webp', '-400.webp') : `${src}?w=${width}`
  const name = src.match(/\/_next\/static\/media\/(.+)\.[^.]+\.webp$/)?.[1]
  if (!name || width > 800) return `${src}?w=${width}`
  return `/img/${name}-${width <= 400 ? 400 : 800}.webp`
}
