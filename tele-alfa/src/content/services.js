// Тексты услуг лежат в i18n: services.items.<slug>.*; icon — имя иконки Lucide (см. ServiceIcon.vue)
export const services = [
  { slug: 'stroitelstvo-bs-ams', icon: 'RadioTower' },
  { slug: 'avariyno-vosstanovitelnye-raboty', icon: 'Siren' },
  { slug: 'elektromontazh', icon: 'Zap' },
  { slug: 'remont-usilenie-ams', icon: 'HardHat' },
  { slug: 'ograzhdeniya-ams', icon: 'Fence' },
  { slug: 'proektirovanie-soglasovanie', icon: 'FileCheck2' },
]

export const serviceSlugs = services.map((s) => s.slug)
