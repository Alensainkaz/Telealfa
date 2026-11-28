// Тексты услуг лежат в i18n: services.items.<slug>.*; icon — имя иконки Lucide (см. ServiceIcon.vue); photo — см. content/photos.js
export const services = [
  { slug: 'stroitelstvo-bs-ams', icon: 'RadioTower', photo: 'lattice-antennas' },
  { slug: 'avariyno-vosstanovitelnye-raboty', icon: 'Siren', photo: 'tower-below' },
  { slug: 'elektromontazh', icon: 'Zap', photo: 'rru-dish' },
  { slug: 'remont-usilenie-ams', icon: 'HardHat', photo: 'tower-container' },
  { slug: 'ograzhdeniya-ams', icon: 'Fence' }, // TODO(real-data): нет фото ограждений АМС, пока плейсхолдер
  { slug: 'proektirovanie-soglasovanie', icon: 'FileCheck2', photo: 'roof-site-snow' },
]

export const serviceSlugs = services.map((s) => s.slug)
