const pages = [
  { path: '', name: 'home', component: () => import('../pages/HomePage.vue') },
  { path: 'about', name: 'about', component: () => import('../pages/AboutPage.vue') },
  { path: 'services', name: 'services', component: () => import('../pages/ServicesPage.vue') },
  { path: 'services/:slug', name: 'service', component: () => import('../pages/ServicePage.vue') },
  { path: 'projects', name: 'projects', component: () => import('../pages/ProjectsPage.vue') },
  { path: 'contacts', name: 'contacts', component: () => import('../pages/ContactsPage.vue') },
  { path: 'privacy', name: 'privacy', component: () => import('../pages/PrivacyPage.vue') },
]

export const routes = [
  ...pages.map((p) => ({ ...p, path: `/${p.path}` })),
  ...pages.map((p) => ({ ...p, name: `${p.name}-kz`, path: p.path ? `/kz/${p.path}` : '/kz' })),
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../pages/NotFoundPage.vue') },
]
