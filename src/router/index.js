import { createMemoryHistory, createRouter } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import SharedView from '@/views/SharedView.vue'

const routes = [
  { name: 'main', path: '/', component: HomeView },
  {
    name: 'shared',
    path: '/shared',
    component: () => SharedView
  }
]

const router = createRouter({
  history: createMemoryHistory(),
  routes
})

export default router
