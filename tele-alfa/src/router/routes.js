const home = () => import('../pages/HomePage.vue')

export const routes = [
  { path: '/', name: 'home', component: home },
  { path: '/kz', name: 'home-kz', component: home },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../pages/NotFoundPage.vue') },
]
