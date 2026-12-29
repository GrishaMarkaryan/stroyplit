// Для ширины до 800 px берёт уменьшенную копию из public/img (их делает scripts/images.mjs), для большей — исходный файл
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const name = src.match(/\/_next\/static\/media\/(.+)\.[^.]+\.webp$/)?.[1]
  if (!name || width > 800) return src
  return `/img/${name}-${width <= 400 ? 400 : 800}.webp`
}
