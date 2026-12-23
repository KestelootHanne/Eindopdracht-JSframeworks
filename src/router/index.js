import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      // overzichtspagina met alle producten + filters
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      // detailpagina: :sku is een route-parameter (bv. /product/TT-VX30)
      path: '/product/:sku',
      name: 'detail',
      component: () => import('../views/DetailView.vue'),
    },
    {
      // winkelmandje + checkout-formulier
      path: '/winkelmandje',
      name: 'cart',
      component: () => import('../views/CartView.vue'),
    },
  ],
  // bij elke nieuwe pagina terug naar boven scrollen
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
