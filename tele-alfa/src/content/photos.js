// Фото объектов от клиента (2026-11-28 и 2026-12-11). При конвертации в WebP срезан верх кадра со служебной плашкой
// (ФИО, ID площадки, координаты) — исходники с плашкой на сайт не класть.
const urls = import.meta.glob('../assets/images/*.webp', { eager: true, import: 'default' })
const sizes = {
  'roof-city': [1200, 800],
  'crane-lift': [675, 648],
  'mast-fog': [675, 648],
  'monopole-container': [675, 648],
  'roof-mast-trees': [525, 504],
  'roof-tripod': [525, 504],
  'dish-sunset': [525, 504],
  'roof-pole-shed': [525, 470],
  'rack-wrench': [525, 470],
  'batteries-work': [525, 470],
}

// Пропсы для AppImage: v-bind="photo('roof-city')"
export function photo(name) {
  const src = urls[`../assets/images/${name}.webp`]
  if (!src) throw new Error(`Нет фото ${name}.webp`)
  const [width, height] = sizes[name] ?? [960, 922]
  return { src, width, height }
}
